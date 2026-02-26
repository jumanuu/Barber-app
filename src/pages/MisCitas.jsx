import { useState, useEffect } from 'react';
import { getAppointmentsByUser } from '../api/appointment.api';
import { formatDate, formatTime } from '../utils/dateFormat';
import { useLanguage } from '../context/LanguageContext';

const MisCitas = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const { t } = useLanguage();

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      if (user) {
        const { data } = await getAppointmentsByUser(user.id);
        setAppointments(data);
      }
    } catch (error) {
      console.error('Error loading appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200',
      confirmed: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200',
      completed: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200',
      cancelled: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200'
    };
    return colors[status] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const filteredAppointments = appointments.filter(apt => {
    if (filter === 'all') return true;
    if (filter === 'upcoming') {
      const aptDate = new Date(apt.date);
      aptDate.setHours(0, 0, 0, 0);
      return aptDate >= today && apt.status !== 'cancelled';
    }
    if (filter === 'past') {
      const aptDate = new Date(apt.date);
      aptDate.setHours(0, 0, 0, 0);
      return aptDate < today || apt.status === 'completed';
    }
    return true;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          {t('myAppointments')}
        </h1>

        <div className="flex justify-center space-x-4 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg transition ${
              filter === 'all' ? 'bg-amber-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            {t('all')}
          </button>
          <button
            onClick={() => setFilter('upcoming')}
            className={`px-4 py-2 rounded-lg transition ${
              filter === 'upcoming' ? 'bg-amber-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            {t('upcoming')}
          </button>
          <button
            onClick={() => setFilter('past')}
            className={`px-4 py-2 rounded-lg transition ${
              filter === 'past' ? 'bg-amber-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            {t('past')}
          </button>
        </div>

        {filteredAppointments.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-500 dark:text-gray-400 text-lg">{t('noAppointments')}</p>
            <a href="/" className="inline-block mt-4 text-amber-600 hover:text-amber-700 font-medium">
              {language === 'es' ? 'Agendar una cita' : 'Book an appointment'}
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAppointments.map((appointment) => (
              <div
                key={appointment._id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {appointment.service || 'Corte de cabello'}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {t('worker')}: {appointment.workerId?.userId?.name || 'No disponible'}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      {t('franchise')}: {appointment.franchiseId?.name || 'No disponible'}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      {t('address')}: {appointment.franchiseId?.address || 'No disponible'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-medium text-amber-600">
                      {formatDate(appointment.date)}
                    </p>
                    <p className="text-lg font-medium text-amber-600">
                      {formatTime(appointment.time)}
                    </p>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium mt-2 ${getStatusColor(appointment.status)}`}>
                      {t(appointment.status)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MisCitas;
