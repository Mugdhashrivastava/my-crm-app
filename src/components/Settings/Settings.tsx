import React, { useState } from 'react';
import { Download, Upload, Trash2, AlertTriangle, CheckCircle } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

export const Settings: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const exportData = () => {
    try {
      const data = {
        contacts: localStorage.getItem('crm_contacts') || '[]',
        companies: localStorage.getItem('crm_companies') || '[]',
        deals: localStorage.getItem('crm_deals') || '[]',
        activities: localStorage.getItem('crm_activities') || '[]',
        exportDate: new Date().toISOString(),
      };

      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `crm-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setNotification({ type: 'success', message: 'Data exported successfully!' });
      setTimeout(() => setNotification(null), 3000);
    } catch (error) {
      setNotification({ type: 'error', message: 'Failed to export data. Please try again.' });
      setTimeout(() => setNotification(null), 3000);
    }
  };

  const importData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target?.result as string);
        
        if (importedData.contacts) localStorage.setItem('crm_contacts', importedData.contacts);
        if (importedData.companies) localStorage.setItem('crm_companies', importedData.companies);
        if (importedData.deals) localStorage.setItem('crm_deals', importedData.deals);
        if (importedData.activities) localStorage.setItem('crm_activities', importedData.activities);

        setNotification({ type: 'success', message: 'Data imported successfully! Please refresh to see changes.' });
        setTimeout(() => setNotification(null), 5000);
      } catch (error) {
        setNotification({ type: 'error', message: 'Invalid file format. Please select a valid backup file.' });
        setTimeout(() => setNotification(null), 3000);
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const clearAllData = () => {
    localStorage.removeItem('crm_contacts');
    localStorage.removeItem('crm_companies');
    localStorage.removeItem('crm_deals');
    localStorage.removeItem('crm_activities');
    setShowClearConfirm(false);
    setNotification({ type: 'success', message: 'All data cleared successfully! Please refresh to see changes.' });
    setTimeout(() => setNotification(null), 5000);
  };

  const getStorageSize = () => {
    let total = 0;
    for (const key in localStorage) {
      if (key.startsWith('crm_')) {
        total += localStorage[key].length;
      }
    }
    return (total / 1024).toFixed(2); // Convert to KB
  };

  const getRecordCounts = () => {
    const contacts = JSON.parse(localStorage.getItem('crm_contacts') || '[]').length;
    const companies = JSON.parse(localStorage.getItem('crm_companies') || '[]').length;
    const deals = JSON.parse(localStorage.getItem('crm_deals') || '[]').length;
    const activities = JSON.parse(localStorage.getItem('crm_activities') || '[]').length;
    return { contacts, companies, deals, activities };
  };

  const counts = getRecordCounts();

  return (
    <div className="p-6 space-y-6">
      {notification && (
        <div className={`p-4 rounded-lg border flex items-center space-x-2 ${
          notification.type === 'success' 
            ? 'bg-green-50 border-green-200 text-green-800 dark:bg-green-900 dark:border-green-800 dark:text-green-200'
            : 'bg-red-50 border-red-200 text-red-800 dark:bg-red-900 dark:border-red-800 dark:text-red-200'
        }`}>
          {notification.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
          <span>{notification.message}</span>
        </div>
      )}

      {/* Appearance */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Appearance</h2>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-medium text-gray-900 dark:text-white">Theme</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Choose between light and dark theme</p>
          </div>
          <button
            onClick={toggleTheme}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
          >
            Switch to {isDark ? 'Light' : 'Dark'} Mode
          </button>
        </div>
      </div>

      {/* Data Management */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Data Management</h2>
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{counts.contacts}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Contacts</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">{counts.companies}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Companies</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{counts.deals}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Deals</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{counts.activities}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Activities</div>
            </div>
          </div>

          <div className="flex items-center justify-between py-3">
            <div>
              <h3 className="text-sm font-medium text-gray-900 dark:text-white">Export Data</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Download all your CRM data as a JSON file</p>
            </div>
            <button
              onClick={exportData}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>

          <div className="flex items-center justify-between py-3">
            <div>
              <h3 className="text-sm font-medium text-gray-900 dark:text-white">Import Data</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Upload a previously exported JSON file</p>
            </div>
            <label className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition-colors cursor-pointer">
              <Upload className="w-4 h-4" />
              <span>Import</span>
              <input
                type="file"
                accept=".json"
                onChange={importData}
                className="hidden"
              />
            </label>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-600 pt-4">
            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">Clear All Data</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Permanently delete all contacts, companies, deals, and activities
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  Storage used: {getStorageSize()} KB
                </p>
              </div>
              <button
                onClick={() => setShowClearConfirm(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear All</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">About</h2>
        <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
          <p><strong>Version:</strong> 1.0.0</p>
          <p><strong>Built with:</strong> React, TypeScript, Tailwind CSS</p>
          <p><strong>Storage:</strong> Local Browser Storage</p>
          <p><strong>Features:</strong> Contact Management, Deal Pipeline, Activity Tracking</p>
        </div>
      </div>

      {/* Confirm Clear Dialog */}
      {showClearConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center space-x-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-red-600" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Clear All Data</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              This action cannot be undone. All your contacts, companies, deals, and activities will be permanently deleted.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={clearAllData}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors"
              >
                Clear All Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};