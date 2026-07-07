import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/common/Layout';
import LeadsList from './pages/LeadsList';
import AddLead from './pages/AddLead';
import EditLead from './pages/EditLead';
import LeadDetails from './pages/LeadDetails';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<LeadsList />} />
          <Route path="/leads/add" element={<AddLead />} />
          <Route path="/leads/:id" element={<LeadDetails />} />
          <Route path="/leads/:id/edit" element={<EditLead />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;