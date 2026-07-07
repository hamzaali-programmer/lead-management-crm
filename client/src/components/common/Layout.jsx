import { NavLink } from 'react-router-dom';

function Layout({ children }) {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="logo">
          <span className="logo-mark">⚡</span>
          LeadCRM
        </div>
        <div className="nav-label">Menu</div>
        <NavLink to="/" end>📋 Leads</NavLink>
        <NavLink to="/leads/add">➕ Add Lead</NavLink>
      </aside>
      <main className="main-content">{children}</main>
    </div>
  );
}

export default Layout;