import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import WorkerProfile from '../components/worker/WorkerProfile';
import WorkerSchedule from '../components/worker/WorkerSchedule';
import Loader from '../components/common/Loader';

const WorkerDashboard = () => {
  const { user, worker, loading } = useAuth();
  const { t } = useLanguage();

  if (loading) {
    return <Loader />;
  }

  if (!worker) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center transition-colors">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('accessDenied')}</h2>
          <p className="text-gray-600 dark:text-gray-400">{t('noAccess')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          {t('workerDashboard')}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <WorkerProfile worker={worker} />
          <WorkerSchedule worker={worker} />
        </div>
      </div>
    </div>
  );
};

export default WorkerDashboard;
