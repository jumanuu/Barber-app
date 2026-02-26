import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getAllFranchises } from '../api/franchise.api';
import { updateMyProfile } from '../api/worker.api';
import Loader from '../components/common/Loader';

const Perfil = () => {
  const { user, worker, fetchUser } = useAuth();
  const { t } = useLanguage();
  const [franchises, setFranchises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    photo: '',
    studies: '',
    experience: ''
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const { data } = await getAllFranchises();
      setFranchises(data);
      
      if (user) {
        setFormData({
          photo: worker?.photo || '',
          studies: worker?.studies || '',
          experience: worker?.experience || ''
        });
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      if (worker) {
        await updateMyProfile({
          photo: formData.photo,
          studies: formData.studies,
          experience: formData.experience
        });
      }
      
      await fetchUser();
      setEditing(false);
      alert(t('profileUpdated'));
    } catch (error) {
      alert(t('profileError'));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  const currentFranchise = franchises.find(f => f._id === worker?.franchiseId);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <div className="bg-amber-600 h-32"></div>
          
          <div className="px-6 pb-6">
            <div className="relative -mt-16 mb-4">
              {formData.photo ? (
                <img
                  src={formData.photo}
                  alt={user?.name}
                  className="w-32 h-32 rounded-full object-cover border-4 border-white dark:border-gray-800"
                />
              ) : (
                <div className="w-32 h-32 rounded-full bg-amber-100 dark:bg-amber-900 flex items-center justify-center border-4 border-white dark:border-gray-800">
                  <span className="text-4xl font-bold text-amber-600 dark:text-amber-400">
                    {user?.name?.charAt(0) || '?'}
                  </span>
                </div>
              )}
            </div>

            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{user?.name}</h1>
                <p className="text-gray-500 dark:text-gray-400">{user?.email}</p>
                <p className="text-gray-500 dark:text-gray-400">{user?.phone}</p>
              </div>
              {worker && (
                <button
                  onClick={() => setEditing(true)}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg transition"
                >
                  {t('edit')}
                </button>
              )}
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t('information')}</h2>
            </div>

            <div className="space-y-6">
              {worker ? (
                <>
                  {formData.studies ? (
                    <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">{t('studies')}</h3>
                      <p className="text-gray-900 dark:text-white whitespace-pre-line">{formData.studies}</p>
                    </div>
                  ) : (
                    <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                      <p className="text-gray-500 dark:text-gray-400 text-sm">{t('noStudies')}</p>
                    </div>
                  )}

                  {formData.experience ? (
                    <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">{t('experience')}</h3>
                      <p className="text-gray-900 dark:text-white whitespace-pre-line">{formData.experience}</p>
                    </div>
                  ) : (
                    <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                      <p className="text-gray-500 dark:text-gray-400 text-sm">{t('noExperience')}</p>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 dark:text-gray-400">{t('professionalInfoOnly')}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {editing && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{t('edit')} {t('information')}</h2>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                {worker && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">URL de Foto</label>
                      <input
                        type="url"
                        name="photo"
                        value={formData.photo}
                        onChange={handleChange}
                        placeholder="https://..."
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                      {formData.photo && (
                        <div className="mt-2">
                          <img
                            src={formData.photo}
                            alt="Preview"
                            className="w-16 h-16 rounded-full object-cover border-2 border-gray-300 dark:border-gray-600"
                            onError={(e) => {
                              e.target.style.display = 'none';
                            }}
                          />
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('studies')}</label>
                      <textarea
                        name="studies"
                        value={formData.studies}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Ej: Escuela de Barbería Profesional - 5 años..."
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('experience')}</label>
                      <textarea
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Ej: Más de 10 años de experiencia en cortes clásicos..."
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>
                  </>
                )}

                <div className="flex space-x-3 pt-4">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex-1 bg-amber-600 hover:bg-amber-700 disabled:bg-gray-400 text-white py-2 px-4 rounded-lg transition"
                  >
                    {saving ? t('saving') : t('save')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700 rounded-lg hover:bg-gray-50 transition"
                  >
                    {t('cancel')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Perfil;
