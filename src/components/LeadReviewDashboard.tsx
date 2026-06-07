import { useState, useEffect } from 'react';
import { X, Database, Download, Trash2, Check, RefreshCw, Filter, Phone, MessageSquare, Building, Info, ExternalLink } from 'lucide-react';
import { Lead } from '../types';
import { 
  initGoogleAuth, 
  googleSignIn, 
  googleSignOut, 
  createLeadsSpreadsheet, 
  getAccessToken, 
  syncBulkLeadsToSheet 
} from '../lib/googleSheets';
import { User } from 'firebase/auth';

interface LeadReviewDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  leads: Lead[];
  onUpdateStatus: (id: string, newStatus: Lead['status']) => void;
  onClearLeads: () => void;
  onDeleteSingle: (id: string) => void;
}

export default function LeadReviewDashboard({
  isOpen,
  onClose,
  leads,
  onUpdateStatus,
  onClearLeads,
  onDeleteSingle
}: LeadReviewDashboardProps) {
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [syncSuccessMsg, setSyncSuccessMsg] = useState<string | null>(null);

  // Google Sync UI States
  const [googleUser, setGoogleUser] = useState<User | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [sheetId, setSheetId] = useState<string | null>(localStorage.getItem('loanmitra_google_sheet_id'));
  const [sheetUrl, setSheetUrl] = useState<string | null>(localStorage.getItem('loanmitra_google_sheet_url'));
  const [sheetSyncErr, setSheetSyncErr] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const unsubscribe = initGoogleAuth(
      (user, token) => {
        setGoogleUser(user);
        setSheetSyncErr(null);
      },
      () => {
        setGoogleUser(null);
      }
    );
    return () => unsubscribe();
  }, [isOpen]);

  const handleGoogleLogin = async () => {
    try {
      setSheetSyncErr(null);
      const res = await googleSignIn();
      if (res) {
        setGoogleUser(res.user);
      }
    } catch (err: any) {
      console.error(err);
      setSheetSyncErr(err.displayName || err.message || 'Google Auth authorization rejected.');
    }
  };

  const handleGoogleLogout = async () => {
    try {
      await googleSignOut();
      setGoogleUser(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateSheet = async () => {
    const token = getAccessToken();
    if (!token) {
      setSheetSyncErr('Google Auth token expired or unavailable. Please authorize again.');
      return;
    }
    try {
      setIsSyncing(true);
      setSheetSyncErr(null);
      setSyncSuccessMsg(null);
      const res = await createLeadsSpreadsheet(token, 'LoanMitra Leads Database');
      setSheetId(res.id);
      setSheetUrl(res.url);
      
      // Auto-bulk sync current leads right away!
      if (leads.length > 0) {
        await syncBulkLeadsToSheet(token, res.id, leads);
      }
      setSyncSuccessMsg('નવી ગુગલ સીટ બની ગઈ છે! Google Sheet successfully created and synced.');
      setTimeout(() => setSyncSuccessMsg(null), 8000);
    } catch (err: any) {
      console.error(err);
      setSheetSyncErr('Failed to establish sheet. Check Google Drive permissions.');
    } finally {
      setIsSyncing(false);
    }
  };

  const handleBulkSync = async () => {
    const token = getAccessToken();
    if (!token || !sheetId) {
      setSheetSyncErr('Missing connection details. Please re-authorize Google Sheets.');
      return;
    }
    try {
      setIsSyncing(true);
      setSheetSyncErr(null);
      setSyncSuccessMsg(null);
      await syncBulkLeadsToSheet(token, sheetId, leads);
      setSyncSuccessMsg(`તાજી માહિતી સફળતાપૂર્વક સિંક થઈ ગઈ છે! Synchronized all ${leads.length} leads directly to Google Sheets.`);
      setTimeout(() => setSyncSuccessMsg(null), 8000);
    } catch (err: any) {
      console.error(err);
      setSheetSyncErr('Bulk sync write failed. Reconnect or verify API scopes.');
    } finally {
      setIsSyncing(false);
    }
  };

  if (!isOpen) return null;

  // Filter computation
  const filteredLeads = leads.filter((lead) => {
    const matchType = filterType === 'all' || lead.loanType === filterType;
    const matchStatus = filterStatus === 'all' || lead.status === filterStatus;
    return matchType && matchStatus;
  });

  // Export CSV function
  const handleExportCSV = () => {
    if (leads.length === 0) return;
    
    // CSV Header row
    const headers = ['ID', 'Date', 'Full Name', 'Mobile', 'Loan Assistance Type', 'Status', 'Employment', 'Income', 'Loan Requested', 'CIBIL Self-Estimate', 'City', 'Internal Notes'];
    
    const rows = leads.map(lead => [
      lead.id,
      lead.timestamp,
      `"${lead.fullName.replace(/"/g, '""')}"`,
      `"${lead.mobile}"`,
      `"${lead.loanType}"`,
      lead.status,
      lead.employmentType || '',
      lead.monthlyIncome || '',
      lead.loanAmount || '',
      lead.cibilScore || '',
      lead.city || 'Bhavnagar',
      `"${(lead.notes || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    // Create temporary download element link
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `LoanMitra_Leads_Report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="leads-crm-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-blue/90 backdrop-blur-md">
      
      {/* Modal Container */}
      <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[85vh] relative z-10 shadow-2xl border border-slate-200/60 overflow-hidden flex flex-col">
        
        {/* CRM Header */}
        <div className="bg-slate-900 text-white p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-white/5 gap-4">
          <div className="flex items-center space-x-3">
            <div className="bg-trust-green/20 p-2.5 rounded-2xl text-trust-green">
              <Database className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="font-display font-extrabold text-lg sm:text-xl tracking-tight flex items-center gap-2">
                LoanMitra Lead Manager Panel
                <span className="bg-trust-green text-white text-[10px] font-bold py-0.5 px-2 rounded-full uppercase">
                  Local Dev CRM
                </span>
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                LocalStorage Database • Perfect for verifying Meta & Google Ads conversion submissions
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3.5 self-end sm:self-auto">
            {leads.length > 0 && (
              <button
                id="btn-crm-export"
                onClick={handleExportCSV}
                className="flex items-center space-x-1.5 bg-trust-green hover:bg-trust-green-hover text-white text-xs font-bold py-2 px-4 rounded-xl shadow-md transition-all cursor-pointer"
                title="Download leads to Excel/CSV"
              >
                <Download className="w-4 h-4" />
                <span>Export CSV Report</span>
              </button>
            )}

            <button
              id="btn-crm-close"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer border border-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {syncSuccessMsg && (
          <div className="bg-emerald-600 text-white p-3.5 px-6 font-semibold text-xs flex items-center justify-between shadow-inner animate-fade-in select-none">
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 shrink-0 bg-white/20 p-0.5 rounded-full" />
              <span>{syncSuccessMsg}</span>
            </span>
            <button
              onClick={() => setSyncSuccessMsg(null)}
              className="text-white hover:text-emerald-100 text-[10px] uppercase font-black"
            >
              Close
            </button>
          </div>
        )}

        {/* Google Sheets Sync Controller Dashboard bar */}
        <div className="bg-emerald-50 border-b border-emerald-100 p-5 px-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className={`w-2.5 h-2.5 rounded-full ${sheetId && googleUser ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'}`}></span>
              <h4 className="text-sm font-extrabold text-slate-800 flex items-center gap-1.5 font-display">
                Google Sheets Lead Mirroring
                {sheetId && googleUser && (
                  <span className="text-[9px] bg-emerald-600 text-white font-black px-1.5 py-0.5 rounded uppercase">
                    Connected
                  </span>
                )}
              </h4>
            </div>
            <p className="text-[11px] text-slate-600 font-medium">
              Authorize Sheets connection so that each customer application automatically posts a new record to your real-time spreadsheet.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {!googleUser ? (
              <button
                id="btn-google-sheets-signin"
                onClick={handleGoogleLogin}
                className="bg-white hover:bg-slate-100 border border-slate-200 text-xs text-slate-700 font-semibold py-2 px-3.5 rounded-xl flex items-center justify-center space-x-2 cursor-pointer shadow-sm shadow-slate-100 transition-all"
              >
                {/* Embedded Google Logo icon */}
                <svg className="w-4 h-4 mr-0.5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <span>Authorize & Sync Sheet</span>
              </button>
            ) : (
              <div className="flex items-center gap-2.5">
                {/* Active user credentials details */}
                <div className="flex items-center space-x-2 text-xs bg-emerald-100/50 border border-emerald-200/50 py-1.5 px-3 rounded-xl select-none">
                  {googleUser.photoURL && (
                    <img src={googleUser.photoURL} alt="profile" className="w-4 h-4 rounded-full" referrerPolicy="no-referrer" />
                  )}
                  <span className="text-emerald-900 font-bold max-w-[120px] truncate">
                    {googleUser.displayName || googleUser.email}
                  </span>
                </div>

                {!sheetId ? (
                  <button
                    id="btn-google-sheets-create"
                    onClick={handleCreateSheet}
                    disabled={isSyncing}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold py-2 px-3.5 rounded-xl shadow-md cursor-pointer transition-all disabled:opacity-50 flex items-center space-x-1"
                  >
                    {isSyncing ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <span>✨ Auto-Create & Link Sheet</span>
                    )}
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <a
                      id="link-google-sheet-viewer"
                      href={sheetUrl || `https://docs.google.com/spreadsheets/d/${sheetId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white border border-emerald-300 hover:bg-emerald-150 text-emerald-800 text-xs font-extrabold py-2 px-3.5 rounded-xl shadow-sm cursor-pointer transition-all flex items-center"
                    >
                      <ExternalLink className="w-3.5 h-3.5 mr-1" />
                      <span>Open Sheet</span>
                    </a>

                    <button
                      id="btn-google-sheets-bulksync"
                      onClick={handleBulkSync}
                      disabled={isSyncing}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black py-2 px-3.5 rounded-xl shadow-sm cursor-pointer transition-all disabled:opacity-50"
                      title="Sync existing LocalStorage entries to Google Sheet"
                    >
                      {isSyncing ? 'Syncing...' : `Bulk Sync leads (${leads.length})`}
                    </button>
                  </div>
                )}

                <button
                  id="btn-google-sheets-unlink"
                  onClick={handleGoogleLogout}
                  className="text-slate-400 hover:text-slate-755 text-[11px] font-bold py-1 px-2 hover:bg-slate-200/50 rounded-lg cursor-pointer"
                >
                  Unlink
                </button>
              </div>
            )}
          </div>
        </div>

        {sheetSyncErr && (
          <div className="bg-red-50 border-b border-red-200 p-2.5 text-center text-xs text-red-700 font-semibold select-none">
            ⚠️ {sheetSyncErr}
          </div>
        )}

        {/* CRM Filter bar */}
        <div className="bg-slate-50 border-b border-slate-200/80 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 font-semibold text-xs text-slate-600">
          <div className="flex items-center space-x-2.5">
            <Filter className="w-4 h-4 text-slate-400" />
            <span>Filters:</span>
          </div>

          <div className="flex items-center space-x-3 flex-wrap gap-2">
            {/* Filter by Category */}
            <select
              id="crm-filter-type"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-white border border-slate-200 py-1.5 px-3 rounded-lg text-slate-700 outline-none"
            >
              <option value="all">All Services</option>
              <option value="Home Loan Assistance">Home Loan Advisory</option>
              <option value="Business Loan Assistance">Business Loan MSME</option>
              <option value="Mudra Loan Assistance">Mudra startup</option>
              <option value="Personal Loan Assistance">Personal Guidance</option>
            </select>

            {/* Filter by Status */}
            <select
              id="crm-filter-status"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-white border border-slate-200 py-1.5 px-3 rounded-lg text-slate-700 outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Qualified">Qualified</option>
              <option value="In Progress">In Progress</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        </div>

        {/* CRM Table / List viewport */}
        <div className="overflow-auto flex-grow p-4 sm:p-6 bg-slate-50">
          {filteredLeads.length === 0 ? (
            <div className="text-center py-16 bg-white border border-slate-200/60 rounded-3xl p-8 max-w-sm mx-auto space-y-4">
              <Database className="w-12 h-12 text-slate-300 mx-auto" />
              <h4 className="font-display font-bold text-slate-800">No Match Submissions Found</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                {leads.length === 0 
                  ? "Form leads are stored on your local browser's LocalStorage. Submit details on the landing page or Eligibility Wizard to view captured records." 
                  : "Try clearing selected filters to locate records."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredLeads.map((lead) => {
                const isNew = lead.status === 'New';
                return (
                  <div
                    key={lead.id}
                    id={`lead-record-${lead.id}`}
                    className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    {/* Header: Date, ID badge, delete action */}
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3 flex-wrap gap-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] text-slate-400 font-bold uppercase">
                          ID: {lead.id.slice(0, 8)}
                        </span>
                        <span className="text-slate-300">•</span>
                        <span className="text-[10px] text-slate-500 font-bold">
                          {lead.timestamp}
                        </span>
                      </div>

                      <div className="flex items-center space-x-2.5">
                        {/* Status tag select */}
                        <select
                          id={`select-status-${lead.id}`}
                          value={lead.status}
                          onChange={(e) => onUpdateStatus(lead.id, e.target.value as Lead['status'])}
                          className={`text-[10px] font-black py-1 px-2.5 rounded-full border cursor-pointer uppercase ${
                            lead.status === 'New' ? 'bg-indigo-50 border-indigo-200 text-indigo-700' :
                            lead.status === 'Contacted' ? 'bg-amber-50 border-amber-200 text-amber-700' :
                            lead.status === 'Qualified' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' :
                            lead.status === 'In Progress' ? 'bg-sky-50 border-sky-200 text-sky-700' :
                            'bg-slate-100 border-slate-300 text-slate-600'
                          }`}
                        >
                          <option value="New">New Contact</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Qualified">Qualified</option>
                          <option value="In Progress">Appraisal File</option>
                          <option value="Closed">Deal Disbursed</option>
                        </select>

                        {/* Delete Single Lead */}
                        <button
                          id={`btn-delete-${lead.id}`}
                          onClick={() => onDeleteSingle(lead.id)}
                          className="p-1 px-1.5 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition-colors cursor-pointer"
                          title="Delete record"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Customer Core Contact */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 items-start">
                      
                      {/* Name/Phone */}
                      <div className="space-y-1">
                        <h4 className="font-display font-extrabold text-sm sm:text-base text-slate-900">
                          {lead.fullName}
                        </h4>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 mt-1 px-0.5">
                          <a
                            id={`call-crm-lead-${lead.id}`}
                            href={`tel:${lead.mobile}`}
                            className="flex items-center text-xs text-slate-600 font-bold hover:underline hover:text-brand-blue"
                          >
                            <Phone className="w-3.5 h-3.5 mr-1" />
                            <span>+91 {lead.mobile}</span>
                          </a>
                          
                          <button
                            onClick={() => {
                              const phone = '91' + lead.mobile;
                              const msg = `નમસ્તે ${lead.fullName}! 👋\nહું LoanMitra (ભાવનગર) થી વાત કરું છું. અમે તમારી ${lead.loanType} માટેની પૂછપરછ જોઈ. અમે તમને આ અંગે આગળ માહિતી પૂરી પાડી શકીએ?\n\n(Hello ${lead.fullName}! This is LoanMitra Bhavnagar. We received your business lead concerning ${lead.loanType}. Shall we discuss your file details & bank requirements?)`;
                              window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank', 'noreferrer,noopener');
                            }}
                            className="flex items-center space-x-1 justify-center bg-[#25D366] hover:bg-[#20ba56] text-white text-[9px] font-black py-1 px-2 rounded-lg cursor-pointer transition-all shadow-sm shadow-[#25D366]/20"
                            title="Chat with customer on WhatsApp"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                            <span>WhatsApp Chat</span>
                          </button>
                        </div>
                      </div>

                      {/* Loan Request */}
                      <div className="space-y-1">
                        <span className="text-[10px] bg-slate-100 text-slate-700 py-0.5 px-2.5 rounded-full font-bold">
                          {lead.loanType}
                        </span>
                        
                        {(lead.loanAmount || lead.monthlyIncome) && (
                          <p className="text-xs text-slate-500 mt-1">
                            {lead.loanAmount && (
                              <span>Requested: <strong>₹{Number(lead.loanAmount).toLocaleString('en-IN')}</strong></span>
                            )}
                            {lead.monthlyIncome && (
                              <span className="block">Income: <strong>₹{Number(lead.monthlyIncome).toLocaleString('en-IN')}/mo</strong></span>
                            )}
                          </p>
                        )}
                      </div>

                      {/* Employment & Cibil */}
                      <div className="space-y-1 text-xs text-slate-500">
                        {lead.employmentType && (
                          <p>Employment: <strong>{lead.employmentType}</strong></p>
                        )}
                        {lead.cibilScore && (
                          <p>Self CIBIL Estimate: <strong className="text-trust-green">{lead.cibilScore}</strong></p>
                        )}
                        <p>Origin Location: <strong>{lead.city || 'Bhavnagar'}</strong></p>
                      </div>

                    </div>

                    {/* Internal description / diagnostic notes */}
                    {lead.notes && (
                      <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs text-slate-500 font-semibold italic flex items-start space-x-2">
                        <Info className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                        <span>{lead.notes}</span>
                      </div>
                    )}

                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Database Stats footer & clear command */}
        <div className="bg-white border-t border-slate-100 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="text-xs text-slate-500">
            💼 Displaying <strong>{filteredLeads.length}</strong> metrics of <strong>{leads.length}</strong> total records captured.
          </div>

          {leads.length > 0 && (
            <button
              id="btn-crm-clear-all"
              onClick={onClearLeads}
              className="text-xs text-rose-500 hover:text-rose-700 font-bold transition-all py-1.5 px-3 border border-rose-100 hover:border-rose-200 rounded-xl hover:bg-rose-50 cursor-pointer self-start sm:self-auto flex items-center space-x-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Entire Database</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
