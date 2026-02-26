import { useLanguage } from '../../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold text-amber-500 mb-3">{t('Barberia')}</h3>
            <p className="text-gray-400 text-sm">
              {t('footerTagline')}
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">{t('footerHours')}</h3>
            <p className="text-gray-400 text-sm">{t('weekdayHours')}</p>
            <p className="text-gray-400 text-sm">{t('saturdayHours')}</p>
            <p className="text-gray-400 text-sm">{t('sundayHours')}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">{t('footerContact')}</h3>
            <p className="text-gray-400 text-sm">{t('footerWhatsapp')}</p>
            <p className="text-gray-400 text-sm">{t('footerEmail')}</p>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-6 pt-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} {t('Barberia')}. {t('footerRights')}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
