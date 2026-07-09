import { boot } from 'quasar/wrappers';

export default boot(() => {
  function setFavicon() {
    const { hostname, port } = window.location;

    const iconMap = {
      'serafima.dl.irkutskoil.ru': {
        icon: '/favicon.ico',
        color: '#fff',
      },
      'dev-serafima.dl.irkutskoil.ru': {
        icon: '/favicon/favicon-dev.ico',
        color: '#ff2121',
      },
      'preprod-serafima.dl.irkutskoil.ru': {
        icon: '/favicon/favicon-preprod.ico',
        color: '#34c3f7',
      },
      localhost: {
        icon: '/favicon/favicon-develop.ico',
        color: '#ccf',
      },
    };

    const favicon =
      hostname in iconMap
        ? iconMap[hostname]
        : port === '9111'
          ? iconMap.localhost
          : null;

    const link = document.getElementById('favicon');

    if (link && favicon) {
      link.href = favicon.icon;
      document.documentElement.style.setProperty(
        '--main-logo-color',
        favicon.color ?? '#fff',
      );
    }
  }

  setFavicon();
});
