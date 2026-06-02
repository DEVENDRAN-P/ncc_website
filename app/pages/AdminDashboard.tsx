import { useEffect, useState } from 'react';
import { LogOut, Users, MessageSquare, UserPlus, Trash2, Check, X, Loader2, LayoutDashboard, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/context/AuthContext';
import {
  getCadetRegistrations,
  getContactSubmissions,
  getAlumniRegistrations,
  deleteDocument,
  updateDocument,
  type CadetRegistration,
  type ContactSubmission,
  type AlumniRegistration,
} from '@/lib/firestoreService';

type Tab = 'cadets' | 'contacts' | 'alumni-regs';

interface StatCard {
  label: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}

export default function AdminDashboard() {
  const { userData, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('cadets');
  const [cadets, setCadets] = useState<CadetRegistration[]>([]);
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [alumniRegs, setAlumniRegs] = useState<AlumniRegistration[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [c, ct, a] = await Promise.all([
        getCadetRegistrations(),
        getContactSubmissions(),
        getAlumniRegistrations(),
      ]);
      setCadets(c);
      setContacts(ct);
      setAlumniRegs(a);
    } catch (err) {
      console.error('Failed to load data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleDelete = async (collection: string, id: string) => {
    if (!confirm('Are you sure you want to delete this record?')) return;
    setDeleting(id);
    try {
      await deleteDocument(collection, id);
      fetchAll();
    } catch (err) {
      console.error('Delete failed', err);
    } finally {
      setDeleting(null);
    }
  };

  const handleApprove = async (id: string, collection: string) => {
    try {
      await updateDocument(collection, id, { status: 'approved' });
      fetchAll();
    } catch (err) {
      console.error('Approve failed', err);
    }
  };

  const handleReject = async (id: string, collection: string) => {
    try {
      await updateDocument(collection, id, { status: 'rejected' });
      fetchAll();
    } catch (err) {
      console.error('Reject failed', err);
    }
  };

  const stats: StatCard[] = [
    { label: 'Cadet Registrations', value: cadets.length, icon: <Users className="w-5 h-5" />, color: '#D4A017' },
    { label: 'Contact Messages', value: contacts.length, icon: <MessageSquare className="w-5 h-5" />, color: '#D32F2F' },
    { label: 'Alumni Registrations', value: alumniRegs.length, icon: <UserPlus className="w-5 h-5" />, color: '#2d5a27' },
    { label: 'Pending Approvals', value: [...cadets, ...alumniRegs].filter((r) => r.status === 'pending').length, icon: <FileText className="w-5 h-5" />, color: '#5b3fa6' },
  ];

  const tabs: { key: Tab; label: string; icon: React.ReactNode; count: number }[] = [
    { key: 'cadets', label: 'Cadets', icon: <Users className="w-4 h-4" />, count: cadets.length },
    { key: 'contacts', label: 'Messages', icon: <MessageSquare className="w-4 h-4" />, count: contacts.length },
    { key: 'alumni-regs', label: 'Alumni Regs', icon: <UserPlus className="w-4 h-4" />, count: alumniRegs.length },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="bg-[#0B2E59] border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full flex items-center justify-center overflow-hidden">
                <img src="/cit-logo.png" alt="CIT" className="w-6 h-6 object-contain" />
              </div>
              <div className="w-7 h-7 rounded-full flex items-center justify-center overflow-hidden">
                <img src="/ncc-logo-.png" alt="NCC" className="w-6 h-6 object-contain" />
              </div>
            </div>
            <div>
              <h1 className="text-white font-bold text-sm">Admin Dashboard</h1>
              <p className="text-white/40 text-[10px]">{userData?.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="text-white/50 hover:text-white text-xs font-medium transition-colors"
            >
              View Site
            </button>
            <button
              onClick={logout}
              className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-white rounded-2xl p-5 shadow-sm border border-[#0B2E59]/8 flex items-center gap-4"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${s.color}15`, color: s.color }}
              >
                {s.icon}
              </div>
              <div>
                <p className="text-2xl font-black text-[#0B2E59]">{s.value}</p>
                <p className="text-[#0B2E59]/50 text-xs">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                tab === t.key
                  ? 'bg-[#0B2E59] text-white shadow-md'
                  : 'bg-white text-[#0B2E59]/70 hover:bg-[#0B2E59]/5 border border-[#0B2E59]/10'
              }`}
            >
              {t.icon}
              {t.label}
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${tab === t.key ? 'bg-white/20 text-white' : 'bg-[#0B2E59]/10 text-[#0B2E59]/60'}`}>
                {t.count}
              </span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white rounded-3xl shadow-sm border border-[#0B2E59]/8 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-[#D4A017] animate-spin" />
            </div>
          ) : tab === 'cadets' ? (
            <Table
              headers={['Name', 'Reg No', 'Dept', 'Year', 'Email', 'Mobile', 'Wing', 'Status', 'Actions']}
              rows={cadets.map((c) => ({
                id: c.id!,
                cells: [c.name, c.regno, c.dept, c.year, c.email, c.mobile, c.wing, c.status],
                status: c.status,
              }))}
              collection="cadets"
              onDelete={handleDelete}
              onApprove={handleApprove}
              onReject={handleReject}
              deleting={deleting}
            />
          ) : tab === 'contacts' ? (
            <Table
              headers={['Name', 'Email', 'Message', 'Date', 'Actions']}
              rows={contacts.map((c) => ({
                id: c.id!,
                cells: [c.name, c.email, c.message.length > 60 ? c.message.slice(0, 60) + '...' : c.message, new Date(c.createdAt.seconds * 1000).toLocaleDateString()],
              }))}
              collection="contacts"
              onDelete={handleDelete}
              deleting={deleting}
            />
          ) : (
            <Table
              headers={['Name', 'Batch', 'Dept', 'Email', 'Phone', 'Status', 'Actions']}
              rows={alumniRegs.map((a) => ({
                id: a.id!,
                cells: [a.name, a.batch, a.dept, a.email, a.phone, a.status],
                status: a.status,
              }))}
              collection="alumni_registrations"
              onDelete={handleDelete}
              onApprove={handleApprove}
              onReject={handleReject}
              deleting={deleting}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function Table({
  headers,
  rows,
  collection,
  onDelete,
  onApprove,
  onReject,
  deleting,
}: {
  headers: string[];
  rows: { id: string; cells: string[]; status?: string }[];
  collection: string;
  onDelete: (col: string, id: string) => void;
  onApprove?: (id: string, col: string) => void;
  onReject?: (id: string, col: string) => void;
  deleting: string | null;
}) {
  if (rows.length === 0) {
    return (
      <div className="text-center py-16 text-[#0B2E59]/40 text-sm">
        <LayoutDashboard className="w-10 h-10 mx-auto mb-3 opacity-30" />
        No records found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[#0B2E59]/8 bg-[#0B2E59]/5">
            {headers.map((h) => (
              <th key={h} className="text-left px-4 py-3 text-[#0B2E59]/50 text-xs font-bold uppercase tracking-wider">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-[#0B2E59]/5 hover:bg-[#0B2E59]/5 transition-colors">
              {row.cells.map((cell, i) => (
                <td key={i} className="px-4 py-3 text-[#0B2E59]/80">
                  {i === row.cells.length - 2 && cell ? (
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${
                        cell === 'approved' ? 'bg-green-100 text-green-700' :
                        cell === 'rejected' ? 'bg-red-100 text-red-700' :
                        cell === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-[#0B2E59]/10 text-[#0B2E59]/60'
                      }`}
                    >
                      {cell}
                    </span>
                  ) : (
                    cell
                  )}
                </td>
              ))}
              <td className="px-4 py-3">
                <div className="flex items-center gap-1">
                  {onApprove && row.status === 'pending' && (
                    <button
                      onClick={() => onApprove(row.id, collection)}
                      className="p-1.5 rounded-lg bg-green-100 text-green-600 hover:bg-green-200 transition-colors"
                      title="Approve"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  )}
                  {onReject && row.status === 'pending' && (
                    <button
                      onClick={() => onReject(row.id, collection)}
                      className="p-1.5 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
                      title="Reject"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    onClick={() => onDelete(collection, row.id)}
                    disabled={deleting === row.id}
                    className="p-1.5 rounded-lg bg-[#0B2E59]/10 text-[#0B2E59]/50 hover:bg-red-100 hover:text-red-600 transition-colors disabled:opacity-50"
                    title="Delete"
                  >
                    {deleting === row.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
