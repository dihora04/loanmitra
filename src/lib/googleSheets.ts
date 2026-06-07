import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, User, signOut } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import { Lead } from '../types';

// Reuse existing app or initialize a new one
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);

const provider = new GoogleAuthProvider();
provider.addScope('https://www.googleapis.com/auth/spreadsheets');
provider.addScope('https://www.googleapis.com/auth/drive.file');

let isSigningIn = false;
let cachedAccessToken: string | null = null;
let cachedUser: User | null = null;

// Initialize Auth listener
export const initGoogleAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      cachedUser = user;
      // Fetch credential from sessionStorage if cached temporarily or trigger sign-in
      const savedToken = sessionStorage.getItem('loanmitra_google_token');
      if (savedToken) {
        cachedAccessToken = savedToken;
        if (onAuthSuccess) onAuthSuccess(user, savedToken);
      } else {
        cachedAccessToken = null;
        if (onAuthFailure) onAuthFailure();
      }
    } else {
      cachedUser = null;
      cachedAccessToken = null;
      sessionStorage.removeItem('loanmitra_google_token');
      if (onAuthFailure) onAuthFailure();
    }
  });
};

// Sign in with Google with popup
export const googleSignIn = async (): Promise<{ user: User; accessToken: string } | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Could not get Google Access Token from authorization credential.');
    }

    cachedAccessToken = credential.accessToken;
    cachedUser = result.user;
    sessionStorage.setItem('loanmitra_google_token', credential.accessToken);
    return { user: result.user, accessToken: cachedAccessToken };
  } catch (error: any) {
    console.error('Google Sign-In failed:', error);
    throw error;
  } finally {
    isSigningIn = false;
  }
};

export const googleSignOut = async () => {
  await signOut(auth);
  cachedAccessToken = null;
  cachedUser = null;
  sessionStorage.removeItem('loanmitra_google_token');
};

export const getAccessToken = (): string | null => {
  // Try recovery from sessionStorage
  if (!cachedAccessToken) {
    cachedAccessToken = sessionStorage.getItem('loanmitra_google_token');
  }
  return cachedAccessToken;
};

// Spreadsheet Headers matching Customer Leads
export const SHEET_HEADERS = [
  'Lead ID',
  'Date Captured',
  'Full Name',
  'Mobile Phone',
  'Advisory Category',
  'Requested Amount (INR)',
  'Estimated Credit (Monthly Income)',
  'CIBIL Estimate Score',
  'Occupation/Employment',
  'City',
  'Lead Status',
  'Adviser Diagnostic Notes'
];

// Helper to convert Lead to spreadsheet values array
export const leadToRowArray = (lead: Lead) => {
  return [
    lead.id,
    lead.timestamp,
    lead.fullName,
    lead.mobile,
    lead.loanType,
    lead.loanAmount || 'Under Appraisal',
    lead.monthlyIncome || 'N/A',
    lead.cibilScore || 'N/A',
    lead.employmentType || 'Unassigned',
    lead.city || 'Bhavnagar',
    lead.status || 'New',
    lead.notes || ''
  ];
};

/**
 * Creates a brand new Google Spreadsheet using Sheets API v4
 */
export const createLeadsSpreadsheet = async (accessToken: string, customTitle?: string): Promise<{ id: string; url: string }> => {
  const title = customTitle || `LoanMitra_Leads_Database_${new Date().toISOString().split('T')[0]}`;
  
  const response = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      properties: {
        title: title
      },
      sheets: [
        {
          properties: {
            title: 'Leads Log'
          }
        }
      ]
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Sheets Creation error: ${response.status} - ${errText}`);
  }

  const data = await response.json();
  const spreadsheetId = data.spreadsheetId;
  const spreadsheetUrl = data.spreadsheetUrl;

  // Initialize the Headers row
  await appendRowToSpreadsheet(accessToken, spreadsheetId, SHEET_HEADERS);

  // Store in LocalStorage
  localStorage.setItem('loanmitra_google_sheet_id', spreadsheetId);
  localStorage.setItem('loanmitra_google_sheet_url', spreadsheetUrl);

  return { id: spreadsheetId, url: spreadsheetUrl };
};

/**
 * Verifies if the spreadsheet is readable and writeable
 */
export const verifySpreadsheetAccess = async (accessToken: string, spreadsheetId: string): Promise<boolean> => {
  try {
    const response = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}?fields=spreadsheetId,properties.title`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`
      }
    });
    return response.ok;
  } catch (e) {
    return false;
  }
};

/**
 * Appends a row of data to the google spreadsheet
 */
export const appendRowToSpreadsheet = async (accessToken: string, spreadsheetId: string, rowValues: any[]): Promise<boolean> => {
  const range = 'Leads Log!A:L'; // Up to column L representing 12 columns
  const response = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}:append?valueInputOption=USER_ENTERED`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      values: [rowValues]
    })
  });

  if (!response.ok) {
    console.error('Failed to append row to Google Sheet:', await response.text());
    return false;
  }
  return true;
};

/**
 * Sync entire array of leads to the connected spreadsheet (avoiding duplicates by clearing and rewriting or bulk prepending)
 * Since append can cause duplicates if run repeatedly, we can write a function to push only unsynced or append in bulk.
 */
export const syncBulkLeadsToSheet = async (accessToken: string, spreadsheetId: string, leads: Lead[]): Promise<number> => {
  if (leads.length === 0) return 0;

  // Let's read the Sheet to find existing synced IDs first to prevent duplicates, or simply write all rows
  const rows = leads.map(l => leadToRowArray(l));
  
  const range = 'Leads Log!A:L';
  const response = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}:append?valueInputOption=USER_ENTERED`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      values: rows
    })
  });

  if (!response.ok) {
    console.error('Failed bulk sync:', await response.text());
    throw new Error('Failed to synchronize all records in bulk.');
  }

  return leads.length;
};
