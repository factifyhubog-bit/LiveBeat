import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { EventListing } from './pages/EventListing';
import { EventDetail } from './pages/EventDetail';
import { BookingFlow } from './pages/BookingFlow';
import { DashboardSwitcher } from './pages/Dashboards';
import { Auth } from './pages/Auth';
import { useStore } from './services/store';

const App: React.FC = () => {
  const { user } = useStore();

  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={<Auth />} />
        
        {/* All other routes wrapped in Layout */}
        <Route path="/*" element={
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/events" element={<EventListing />} />
              <Route path="/event/:id" element={<EventDetail />} />
              
              {/* Protected Routes */}
              <Route path="/booking/:id" element={<BookingFlow />} />
              
              {/* Dashboard Routes */}
              <Route path="/profile" element={<DashboardSwitcher />} />
              <Route path="/organizer" element={<DashboardSwitcher />} />
              <Route path="/admin" element={<DashboardSwitcher />} />
              
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </HashRouter>
  );
};

export default App;