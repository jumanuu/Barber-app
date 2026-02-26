import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getAppointmentsByWorker } from '../api/appointment.api';
import { getTodayString } from '../utils/dateFormat';
import Loader from '../components/common/Loader';

const Agenda = () => {
  const { user, worker, loading: authLoading } = useAuth();
  const { t, language } = useLanguage();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(getTodayString());

  useEffect(() => {
    if (worker) {
      loadAppointments();
    }
  }, [worker, selectedDate]);

  const loadAppointments = async () => {
    try {
      setLoading(true);
      const { data } = await getAppointmentsByWorker(worker._id, selectedDate);
      setAppointments(data);
    } catch (error) {
      console.error('Error loading appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 dark:bg-yellow-900/30 border-yellow-400 text-yellow-800 dark:text-yellow-200',
      confirmed: 'bg-green-100 dark:bg-green-900/30 border-green-400 text-green-800 dark:text-green-200',
      completed: 'bg-gray-100 dark:bg-gray-700 border-gray-400 text-gray-800 dark:text-gray-200',
      cancelled: 'bg-red-100 dark:bg-red-900/30 border-red-400 text-red-800 dark:text-red-200'
    };
    return colors[status] || 'bg-gray-100 dark:bg-gray-700 border-gray-400 text-gray-800';
  };

  const hours = [];
  for (let h = 9; h <= 20; h++) {
    hours.push(`${h.toString().padStart(2, '0')}:00`);
    hours.push(`${h.toString().padStart(2, '0')}:30`);
  }

  const getAppointmentAtTime = (time) => {
    return appointments.find(apt => apt.time === time);
  };

  if (authLoading) {
    return <Loader />;
  }

  if (!worker) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{language === 'es' ? 'Acceso Denegado' : 'Access Denied'}</h2>
          <p className="text-gray-600 dark:text-gray-400">{language === 'es' ? 'No tienes acceso a esta página' : "You don't have access to this page"}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          {t('dailySchedule')}
        </h1>

        <div className="mb-6 flex justify-center">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
            <div className="grid grid-cols-12 bg-amber-600 text-white font-semibold">
              <div className="col-span-2 p-3">{t('time')}</div>
              <div className="col-span-10 p-3">{t('appointments')}</div>
            </div>

            {hours.map((hour) => {
              const apt = getAppointmentAtTime(hour);
              return (
                <div key={hour} className="grid grid-cols-12 border-b border-gray-200 dark:border-gray-700">
                  <div className="col-span-2 p-3 text-gray-600 dark:text-gray-400 font-medium border-r border-gray-200 dark:border-gray-700">
                    {hour}
                  </div>
                  <div className="col-span-10 p-3">
                    {apt ? (
                      <div className={`p-3 rounded-lg border-l-4 ${getStatusColor(apt.status)}`}>
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-semibold">{apt.userId?.name || t('client')}</p>
                            <p className="text-sm">{apt.userId?.phone || (language === 'es' ? 'Sin teléfono' : 'No phone')}</p>
                            <p className="text-sm mt-1">{apt.service || 'Corte de cabello'}</p>
                          </div>
                          <span className="px-2 py-1 rounded text-xs font-medium">
                            {t(apt.status)}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-400 dark:text-gray-500 text-sm">-</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {appointments.length === 0 && !loading && (
          <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <p className="text-gray-500 dark:text-gray-400 text-lg">{t('noAppointments')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Agenda;
