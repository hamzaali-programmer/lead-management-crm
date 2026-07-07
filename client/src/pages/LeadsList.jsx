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

  return (
    <div>
      <div className="page-header">
        <h1>Leads</h1>
        <Link to="/leads/add" className="btn btn-primary">+ Add Lead</Link>
      </div>

      <LeadFilters filters={filters} onChange={handleFilterChange} onClear={() => handleFilterChange(emptyFilters)} />

      <div className="card">
        <div style={{ marginBottom: 14, maxWidth: 360 }}>
          <div className="form-group">
            <input
              type="text"
              placeholder="Search by practice, contact, email or phone..."
              value={search}
              onChange={handleSearchChange}
            />
          </div>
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
                  Previous
                </button>
                <span>Page {currentPage} of {totalPages}</span>
                <button
                  className="btn btn-secondary btn-sm"
                  disabled={currentPage === totalPages}
                  onClick={() => setPage(currentPage + 1)}
                >
                  Next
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