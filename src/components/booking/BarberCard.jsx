import { useLanguage } from '../../context/LanguageContext';

const BarberCard = ({ worker, selected, onSelect }) => {
  const { t } = useLanguage();

  return (
    <button
      onClick={() => onSelect(worker)}
      className={`p-4 rounded-lg border-2 transition-all text-left ${
        selected
          ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/30 shadow-md'
          : 'border-gray-200 dark:border-gray-700 hover:border-amber-300 bg-white dark:bg-gray-800'
      }`}
    >
      <div className="flex items-center space-x-3">
        {worker.photo ? (
          <img src={worker.photo} alt={worker.userId?.name} className="w-12 h-12 rounded-full object-cover" />
        ) : (
          <div className="w-12 h-12 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center text-xl font-bold text-gray-600 dark:text-gray-300">
            {worker.userId?.name?.charAt(0) || '?'}
          </div>
        )}
        <div>
          <p className="font-semibold text-gray-900 dark:text-white">
            {worker.userId?.name || t('worker')}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {worker.specialties?.join(', ') || t('generalServices')}
          </p>
        </div>
      </div>
    </button>
  );
};

export default BarberCard;
