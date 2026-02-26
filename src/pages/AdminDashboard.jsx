import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getAllFranchises } from '../api/franchise.api';
import DashboardStats from '../components/admin/DashboardStats';
import UsersTable from '../components/admin/UsersTable';
import WorkersTable from '../components/admin/WorkersTable';
import Loader from '../components/common/Loader';

const AdminDashboard = () => {
  const { user, loading } = useAuth();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('stats');
  const [franchises, setFranchises] = useState([]);
  const [selectedFranchise, setSelectedFranchise] = useState('');

  useEffect(() => {
    loadFranchises();
  }, []);

  const loadFranchises = async () => {
    try {
      const { data } = await getAllFranchises();
      setFranchises(data);
      if (data.length > 0) {
        setSelectedFranchise(data[0]._id);
      }
    } catch (error) {
      console.error('Error loading franchises:', error);
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center transition-colors">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('accessDenied')}</h2>
          <p className="text-gray-600 dark:text-gray-400">{t('noAccess')}</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'stats', label: t('statistics') },
    { id: 'users', label: t('users') },
    { id: 'workers', label: t('workers') }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          {t('adminDashboard')}
        </h1>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {t('selectFranchise')}:
          </label>
          <select
            value={selectedFranchise}
            onChange={(e) => setSelectedFranchise(e.target.value)}
            className="w-full md:w-64 px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="">{t('allFranchises')}</option>
            {franchises.map((franchise) => (
              <option key={franchise._id} value={franchise._id}>
                {franchise.name}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-6">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition ${
                    activeTab === tab.id
                      ? 'border-amber-500 text-amber-600 dark:text-amber-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-6">
          {activeTab === 'stats' && <DashboardStats franchiseId={selectedFranchise} />}
          {activeTab === 'users' && <UsersTable franchiseId={selectedFranchise} />}
          {activeTab === 'workers' && <WorkersTable franchiseId={selectedFranchise} />}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
