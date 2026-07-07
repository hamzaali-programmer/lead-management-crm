import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getLeads, deleteLead } from '../services/api';
import LeadTable from '../components/leads/LeadTable';
import LeadFilters from '../components/leads/LeadFilters';
import Modal from '../components/common/Modal';
import Toast from '../components/common/Toast';

const PAGE_SIZE = 10;

const emptyFilters = {
  lead_status: '', stage: '', priority: '', specialty: '',
  lead_source: '', sales_rep: '', state: '', service_type: '',
};

function LeadsList() {
  const [leads, setLeads] = useState([]);        // saara data
  const [loading, setLoading] = useState(true);  // loading state
  const [filters, setFilters] = useState(emptyFilters);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState(null); // kis lead ko delete karna hai
  const location = useLocation();
  const [toast, setToast] = useState(
    location.state?.toast ? { message: location.state.toast, type: 'success' } : null
  );

  // Page load hote hi leads fetch karo
  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      const res = await getLeads();
      setLeads(res.data);
    } catch (err) {
      setToast({ message: 'Failed to load leads', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  // ===== Filtering + Search (frontend pe) =====
  const filtered = leads.filter((lead) => {
    // Har active filter check karo — agar filter set hai aur match nahi to reject
    for (const key of Object.keys(filters)) {
      if (filters[key] && lead[key] !== filters[key]) return false;
    }
    // Search: practice name, contact person, email, phone
    if (search.trim()) {
      const q = search.toLowerCase();
      const match =
        lead.practice_name?.toLowerCase().includes(q) ||
        lead.contact_person?.toLowerCase().includes(q) ||
        lead.email?.toLowerCase().includes(q) ||
        lead.phone?.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  // ===== Pagination =====
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  // Filter/search change hone par page 1 par wapis jao
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  // ===== Delete =====
  const confirmDelete = async () => {
    try {
      await deleteLead(deleteTarget.id);
      setLeads(leads.filter((l) => l.id !== deleteTarget.id));
      setToast({ message: 'Lead deleted successfully', type: 'success' });
    } catch (err) {
      setToast({ message: 'Failed to delete lead', type: 'error' });
    } finally {
      setDeleteTarget(null);
    }
  };

  // ===== Stats =====
  const stats = {
    total: leads.length,
    open: leads.filter((l) => l.lead_status === 'Open').length,
    won: leads.filter((l) => l.lead_status === 'Won').length,
    high: leads.filter((l) => l.priority === 'High').length,
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Leads</h1>
          <div className="subtitle">Manage and track all your practice leads</div>
        </div>
        <Link to="/leads/add" className="btn btn-primary">+ Add Lead</Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">📋</div>
          <div>
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Leads</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon yellow">⏳</div>
          <div>
            <div className="stat-value">{stats.open}</div>
            <div className="stat-label">Open</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green">🏆</div>
          <div>
            <div className="stat-value">{stats.won}</div>
            <div className="stat-label">Won</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon red">🔥</div>
          <div>
            <div className="stat-value">{stats.high}</div>
            <div className="stat-label">High Priority</div>
          </div>
        </div>
      </div>

      <LeadFilters filters={filters} onChange={handleFilterChange} onClear={() => handleFilterChange(emptyFilters)} />

      <div className="card">
        <div className="table-toolbar">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search by practice, contact, email or phone..."
              value={search}
              onChange={handleSearchChange}
            />
          </div>
          <div className="result-count">{filtered.length} lead{filtered.length !== 1 ? 's' : ''} found</div>
        </div>

        {loading ? (
          <div className="loading">Loading leads...</div>
        ) : (
          <>
            <LeadTable leads={paginated} onDelete={setDeleteTarget} />

            {filtered.length > PAGE_SIZE && (
              <div className="pagination">
                <button
                  className="btn btn-secondary btn-sm"
                  disabled={currentPage === 1}
                  onClick={() => setPage(currentPage - 1)}
                >
                  ← Previous
                </button>
                <span>Page {currentPage} of {totalPages}</span>
                <button
                  className="btn btn-secondary btn-sm"
                  disabled={currentPage === totalPages}
                  onClick={() => setPage(currentPage + 1)}
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {deleteTarget && (
        <Modal
          title="Delete Lead?"
          message={`Are you sure you want to delete "${deleteTarget.practice_name}" (${deleteTarget.lead_id})? This cannot be undone.`}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

export default LeadsList;