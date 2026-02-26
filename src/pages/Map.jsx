import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { useNavigate } from 'react-router-dom';
import { getAllFranchises } from '../api/franchise.api';
import { useLanguage } from '../context/LanguageContext';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const Map = () => {
  const [franchises, setFranchises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedInfo, setSelectedInfo] = useState(null);
  const navigate = useNavigate();
  const { t, language } = useLanguage();

  useEffect(() => {
    loadFranchises();
  }, []);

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

  const handleSelectFranchise = (franchiseId) => {
    navigate(`/?franchise=${franchiseId}`);
  };

  const getDayName = (day) => {
    const days = language === 'es' 
      ? { monday: 'Lunes', tuesday: 'Martes', wednesday: 'Miércoles', thursday: 'Jueves', friday: 'Viernes', saturday: 'Sábado', sunday: 'Domingo' }
      : { monday: 'Monday', tuesday: 'Tuesday', wednesday: 'Wednesday', thursday: 'Thursday', friday: 'Friday', saturday: 'Saturday', sunday: 'Sunday' };
    return days[day] || day;
  };

  const defaultCenter = [19.4326, -99.1332];
  const defaultZoom = 11;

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
          {t('ourFranchises')}
        </h1>

        <p className="text-gray-600 dark:text-gray-400 text-center mb-6">
          {t('mapSubtitle')}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="h-[500px] rounded-lg overflow-hidden shadow-lg">
              <MapContainer
                center={defaultCenter}
                zoom={defaultZoom}
                style={{ height: '100%', width: '100%' }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {franchises.map((franchise) => (
                  <Marker
                    key={franchise._id}
                    position={[franchise.location.lat, franchise.location.lng]}
                  >
                    <Popup>
                      <div className="text-center">
                        <p className="font-semibold">{franchise.name}</p>
                        <p className="text-sm text-gray-600">{franchise.address}</p>
                        <button
                          onClick={() => handleSelectFranchise(franchise._id)}
                          className="mt-2 bg-amber-600 text-white px-3 py-1 rounded text-sm hover:bg-amber-700"
                        >
                          {t('selectBarber').split(' ')[0]}
                        </button>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">{t('locationsList')}</h3>
            {franchises.map((franchise) => (
              <div
                key={franchise._id}
                onClick={() => setSelectedInfo(franchise)}
                className="w-full p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition text-left cursor-pointer"
              >
                <p className="font-semibold text-gray-900 dark:text-white">{franchise.name}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{franchise.address}</p>
                {franchise.phone && (
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{t('phone')}: {franchise.phone}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedInfo && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-[9999]">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{selectedInfo.name}</h2>
              <button
                onClick={() => setSelectedInfo(null)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 text-2xl"
              >
                &times;
              </button>
            </div>
            
            <div className="p-6">
              {selectedInfo.images && selectedInfo.images.length > 0 && (
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {selectedInfo.images.map((img, index) => (
                    <img
                      key={index}
                      src={img}
                      alt={`${selectedInfo.name} - Imagen ${index + 1}`}
                      className="w-full h-40 object-cover rounded-lg"
                    />
                  ))}
                </div>
              )}

              {selectedInfo.description && (
                <p className="text-gray-600 dark:text-gray-300 mb-4">{selectedInfo.description}</p>
              )}

              <div className="mb-4">
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">{t('address')}:</h4>
                <p className="text-gray-600 dark:text-gray-300">{selectedInfo.address}</p>
              </div>

              {selectedInfo.phone && (
                <div className="mb-4">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">{t('phone')}:</h4>
                  <p className="text-gray-600 dark:text-gray-300">{selectedInfo.phone}</p>
                </div>
              )}

              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">{t('openingHours')}:</h4>
                <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                  {selectedInfo.openingHours && Object.entries(selectedInfo.openingHours).map(([day, hours]) => (
                    <div key={day} className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">{getDayName(day)}:</span>
                      <span className="text-gray-900 dark:text-white">
                        {hours.start === '00:00' && hours.end === '00:00' 
                          ? t('closed') 
                          : `${hours.start} - ${hours.end}`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={() => {
                  handleSelectFranchise(selectedInfo._id);
                  setSelectedInfo(null);
                }}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white py-2 px-4 rounded-lg transition"
              >
                {t('selectThisFranchise')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Map;
