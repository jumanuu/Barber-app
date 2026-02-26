import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

const WorkerProfile = ({ worker }) => {
  const { user } = useAuth();
  const { t, language } = useLanguage();

  const getDayName = (day) => {
    const days = language === 'es' 
      ? { monday: 'Lunes', tuesday: 'Martes', wednesday: 'Miércoles', thursday: 'Jueves', friday: 'Viernes', saturday: 'Sábado', sunday: 'Domingo' }
      : { monday: 'Monday', tuesday: 'Tuesday', wednesday: 'Wednesday', thursday: 'Thursday', friday: 'Friday', saturday: 'Saturday', sunday: 'Sunday' };
    return days[day] || day;
  };

  const todaySchedule = worker?.schedule ? Object.entries(worker.schedule).filter(([_, value]) => value?.enabled) : [];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <div className="flex items-center space-x-4 mb-6">
        <div className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-900 flex items-center justify-center text-3xl font-bold text-amber-600 dark:text-amber-400">
          {user?.name?.charAt(0) || '?'}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{user?.name}</h2>
          <p className="text-gray-500 dark:text-gray-400">{worker?.franchiseName || 'Sin franquicia asignada'}</p>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-200">{t('contactInfo')}</h3>
        <div className="space-y-2 text-gray-600 dark:text-gray-300">
          <p>Email: {user?.email}</p>
          <p>{t('phone')}: {user?.phone}</p>
        </div>
      </div>

      {worker?.specialties && worker.specialties.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-200">{t('specialties')}</h3>
          <div className="flex flex-wrap gap-2">
            {worker.specialties.map((specialty, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-300 rounded-full text-sm"
              >
                {specialty}
              </span>
            ))}
          </div>
        </div>
      )}

      {todaySchedule.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-200">{t('schedule')}</h3>
          <div className="space-y-1 text-gray-600 dark:text-gray-300">
            {todaySchedule.map(([day, schedule]) => (
              <div key={day} className="flex justify-between">
                <span>{getDayName(day)}:</span>
                <span>{schedule.start} - {schedule.end}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkerProfile;
