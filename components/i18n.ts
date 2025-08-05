import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../public/locales/en/common.json';
import ph from '../public/locales/ph/common.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { common: en },
      ph: { common: ph },
    },
    lng: 'en',
    fallbackLng: 'en',
    ns: ['common'],
    defaultNS: 'common',
    interpolation: { escapeValue: false },
  });

export default i18n; 