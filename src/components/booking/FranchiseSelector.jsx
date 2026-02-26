import { useEffect, useState } from 'react';
import { getAllFranchises } from '../../api/franchise.api';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

const FranchiseSelector = ({ onSelect, selectedFranchise }) => {
  const [franchises, setFranchises] = useState([]);
  const navigate = useNavigate();
  const { t } = useLanguage();

  useEffect(() => {
    loadFranchises();
  }, []);

  const loadFranchises = async () => {
    try {
      const { data } = await getAllFranchises();
      setFranchises(data);
    } catch (error) {
      console.error('Error loading franchises:', error);
    }
  };

  const handleSelect = (franchiseId) => {
    onSelect(franchiseId);
    navigate(`/?franchise=${franchiseId}`);
  };

  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200">{t('selectFranchise')}:</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {franchises.map((franchise) => (
          <button
            key={franchise._id}
            onClick={() => handleSelect(franchise._id)}
            className={`p-4 rounded-lg border-2 transition-all bg-white dark:bg-gray-800 ${
              selectedFranchise === franchise._id
                ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/30'
                : 'border-gray-200 dark:border-gray-700 hover:border-amber-300'
            }`}
          >
            <p className="font-medium text-gray-900 dark:text-white">{franchise.name}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{franchise.address}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default FranchiseSelector;
