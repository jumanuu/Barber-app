import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getAllFranchises } from '../api/franchise.api';
import { getWorkersByFranchise } from '../api/worker.api';
import FranchiseSelector from '../components/booking/FranchiseSelector';
import BarberCard from '../components/booking/BarberCard';
import AppointmentForm from '../components/booking/AppointmentForm';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

const Home = () => {
  const [searchParams] = useSearchParams();
  const [franchises, setFranchises] = useState([]);
  const [selectedFranchise, setSelectedFranchise] = useState(null);
  const [workers, setWorkers] = useState([]);
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const { user, worker } = useAuth();
  const { t } = useLanguage();

  const isClient = user && !worker;

  useEffect(() => {
    loadFranchises();
  }, []);

  useEffect(() => {
    const franchiseId = searchParams.get('franchise');
    if (franchiseId) {
      setSelectedFranchise(franchiseId);
    } else if (franchises.length > 0 && !selectedFranchise) {
      setSelectedFranchise(franchises[0]._id);
    }
  }, [franchises, searchParams]);

  useEffect(() => {
    if (selectedFranchise) {
      loadWorkers(selectedFranchise);
    }
  }, [selectedFranchise]);

  const loadFranchises = async () => {
    try {
      const { data } = await getAllFranchises();
      setFranchises(data);
    } catch (error) {
      console.error('Error loading franchises:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadWorkers = async (franchiseId) => {
    try {
      const { data } = await getWorkersByFranchise(franchiseId);
      setWorkers(data);
    } catch (error) {
      console.error('Error loading workers:', error);
    }
  };

  const handleFranchiseSelect = (franchiseId) => {
    setSelectedFranchise(franchiseId);
    setSelectedWorker(null);
    setShowForm(false);
  };

  const handleWorkerSelect = (worker) => {
    setSelectedWorker(worker);
    if (isClient) {
      setShowForm(true);
    }
  };

  const handleAppointmentSuccess = () => {
    setShowForm(false);
    setSelectedWorker(null);
    alert(t('appointmentSuccess') || '¡Cita agendada exitosamente!');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Barbería - {t('bookAppointment')}
        </h1>

        <FranchiseSelector
          selectedFranchise={selectedFranchise}
          onSelect={handleFranchiseSelect}
        />

        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200">
            {t('selectBarber')}:
          </h3>
          {workers.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400">{t('noBarbersAvailable')}</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {workers.map((workerItem) => (
                <BarberCard
                  key={workerItem._id}
                  worker={workerItem}
                  selected={selectedWorker?._id === workerItem._id}
                  onSelect={handleWorkerSelect}
                />
              ))}
            </div>
          )}
        </div>

        {showForm && selectedWorker && isClient && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <AppointmentForm
              worker={selectedWorker}
              franchiseId={selectedFranchise}
              onSuccess={handleAppointmentSuccess}
              onCancel={() => setShowForm(false)}
            />
          </div>
        )}

        {!isClient && selectedWorker && worker && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{t('barberInfo')}</h2>
                <button
                  onClick={() => setSelectedWorker(null)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                >
                  ✕
                </button>
              </div>
              <div className="p-6">
                <div className="flex items-start space-x-4 mb-6">
                  {selectedWorker.photo ? (
                    <img
                      src={selectedWorker.photo}
                      alt={selectedWorker.userId?.name}
                      className="w-24 h-24 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-amber-100 dark:bg-amber-900 flex items-center justify-center">
                      <span className="text-3xl font-bold text-amber-600 dark:text-amber-400">
                        {selectedWorker.userId?.name?.charAt(0) || '?'}
                      </span>
                    </div>
                  )}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {selectedWorker.userId?.name || t('worker')}
                    </h3>
                    {selectedWorker.specialties && selectedWorker.specialties.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {selectedWorker.specialties.map((specialty, index) => (
                          <span
                            key={index}
                            className="px-2 py-0.5 bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-300 rounded text-xs"
                          >
                            {specialty}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {selectedWorker.studies && (
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('studies')}:</p>
                    <p className="text-gray-600 dark:text-gray-400">{selectedWorker.studies}</p>
                  </div>
                )}

                {selectedWorker.experience && (
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('experience')}:</p>
                    <p className="text-gray-600 dark:text-gray-400">{selectedWorker.experience}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {!user && selectedWorker && (
          <div className="bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-700 rounded-lg p-4 text-center">
            <p className="text-amber-800 dark:text-amber-200">
              {t('loginToBook')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
