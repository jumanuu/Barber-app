import { useState, useEffect } from 'react';
import { getAppointmentsByWorker } from '../../api/appointment.api';
import { formatDate, formatTime, getTodayString } from '../../utils/dateFormat';
import { useLanguage } from '../../context/LanguageContext';

const WorkerSchedule = ({ worker }) => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(getTodayString());
  const { t } = useLanguage();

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
      pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      confirmed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      completed: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
      cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    };
    return colors[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">{t('todaysAppointments')}</h3>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('date')}:</label>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
      </div>

      {loading ? (
        <p className="text-gray-500 dark:text-gray-400">{t('loadingAppointments')}</p>
      ) : appointments.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 text-center py-8">{t('noAppointmentsDay')}</p>
      ) : (
        <div className="space-y-3">
          {appointments.map((appointment) => (
            <div
              key={appointment._id}
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {appointment.userId?.name || t('client')}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {t('phone')}: {appointment.userId?.phone || 'No disponible'}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    {t('service')}: {appointment.service}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-amber-600 dark:text-amber-400">{formatTime(appointment.time)}</p>
                  <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${getStatusColor(appointment.status)}`}>
                    {t(appointment.status)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WorkerSchedule;
