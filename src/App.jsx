import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Layout/Sidebar';
import { Header } from './components/Layout/Header';
import { Dashboard } from './components/Dashboard/Dashboard';
import { ContactList } from './components/Contacts/ContactList';
import { CompanyList } from './components/Companies/CompanyList';
import { DealList } from './components/Deals/DealList';
import { ActivityList } from './components/Activities/ActivityList';
import { Settings } from './components/Settings/Settings';
import { useTheme } from './hooks/useTheme';

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const { isDark } = useTheme();

  useEffect(() => {
    // Initialize dark mode class on document
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const getPageTitle = () => {
    switch (activeView) {
      case 'dashboard': return 'Dashboard';
      case 'contacts': return 'Contacts';
      case 'companies': return 'Companies';
      case 'deals': return 'Deals';
      case 'activities': return 'Activities';
      case 'settings': return 'Settings';
      default: return 'CRM Pro';
    }
  };

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard': return <Dashboard />;
      case 'contacts': return <ContactList />;
      case 'companies': return <CompanyList />;
      case 'deals': return <DealList />;
      case 'activities': return <ActivityList />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      <div className="flex-1 flex flex-col">
        <Header title={getPageTitle()} />
        <main className="flex-1 overflow-y-auto">
          {renderActiveView()}
        </main>
      </div>
    </div>
  );
}

export default App;