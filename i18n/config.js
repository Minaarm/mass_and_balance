const i18n = require('i18next');
const Backend = require('i18next-http-backend');

const i18nConfig = {
  fallbackLng: 'en',
  ns: ['common', 'aircraft', 'units'],
  defaultNS: 'common',
  backend: {
    loadPath: '/i18n/{{lng}}/{{ns}}.json',
  },
};

i18n
  .use(Backend)
  .init(i18nConfig);

module.exports = i18n;
