import { useState, useEffect } from 'react';
import { getAvailableSlots, createAppointment } from '../../api/appointment.api';
import { getTodayString } from '../../utils/dateFormat';
import { useLanguage } from '../../context/LanguageContext';

const AppointmentForm = ({ worker, franchiseId, onSuccess, onCancel }) => {
  const [date, setDate] = useState(getTodayString());
  const [time, setTime] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { t } = useLanguage();

  useEffect(() => {
    if (worker && date) {
      loadSlots();
    }
  }, [worker, date]);

  const loadSlots = async () => {
    try {
      setLoading(true);
      const { data } = await getAvailableSlots(worker._id, date);
      setAvailableSlots(data);
      setTime('');
    } catch (err) {
      console.error('Error loading slots:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!date || !time) {
      setError('Por favor selecciona fecha y hora');
      return;
    }

    try {
      await createAppointment({
        workerId: worker._id,
        franchiseId,
        date,
        time,
        service: 'Corte de cabello'
      });
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Error al agendar cita');
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-xl font-semibold text-gray-800 dark:text-white">{t('bookAppointment')}</h3>
      </div>

      <div className="p-6">
        <div className="flex items-start space-x-4 mb-6 bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
          {worker.photo ? (
            <img src={worker.photo} alt={worker.userId?.name} className="w-24 h-24 rounded-full object-cover" />
          ) : (
            <div className="w-24 h-24 rounded-full bg-amber-100 dark:bg-amber-900 flex items-center justify-center">
              <span className="text-3xl font-bold text-amber-600 dark:text-amber-400">
                {worker.userId?.name?.charAt(0) || '?'}
              </span>
            </div>
          )}
          <div className="flex-1">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
              {worker.userId?.name || 'Barbero'}
            </h4>
            {worker.specialties && worker.specialties.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-1">
                {worker.specialties.map((specialty, index) => (
                  <span key={index} className="px-2 py-0.5 bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200 rounded text-xs">
                    {specialty}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {worker.studies && (
          <div className="mb-4">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Estudios:</p>
            <p className="text-gray-600 dark:text-gray-400">{worker.studies}</p>
          </div>
        )}

        {worker.experience && (
          <div className="mb-6">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Experiencia:</p>
            <p className="text-gray-600 dark:text-gray-400">{worker.experience}</p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('date')}:</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={getTodayString()}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('availableTimes')}:</label>
            {loading ? (
              <p className="text-gray-500 dark:text-gray-400">Cargando horarios...</p>
            ) : availableSlots.length === 0 ? (
              <p className="text-red-500">No hay horarios disponibles</p>
            ) : (
              <div className="grid grid-cols-4 gap-2">
                {availableSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTime(slot)}
                    className={`py-2 px-1 text-sm rounded transition ${
                      time === slot
                        ? 'bg-amber-500 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            )}
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-md text-sm">
              {error}
            </div>
          )}

          <div className="mb-4 p-3 bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-700 rounded-md text-sm text-amber-800 dark:text-amber-200">
            <p className="font-medium">{t('cancelPolicy')}:</p>
            <p>{t('cancelPolicyText')}</p>
          </div>

          <div className="flex space-x-3">
            <button
              type="submit"
              disabled={!time}
              className="flex-1 bg-amber-600 hover:bg-amber-700 disabled:bg-gray-300 dark:disabled:bg-gray-600 text-white py-2 px-4 rounded-md transition"
            >
              {t('confirm')}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 dark:text-gray-300 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition"
            >
              {t('cancel')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AppointmentForm;
