export const defaultOptions = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    mode: 'index', // Обеспечивает захват по оси X
    intersect: false, // Тултип будет показываться при наведении на любой участок по X
  },
  elements: {
    line: {
      spanGaps: false, // Пропуск null для линий
    },
  },
  scales: {
    x: {
      title: {
        display: false,
      },
    },
    y: {
      title: {
        display: false,
        text: '',
      },
      grid: {
        drawOnChartArea: true,
      },
      // stacked: true,
    },
  },
  plugins: {
    legend: {
      display: true,
      position: 'bottom',
      title: {
        display: false,
        text: '',
        padding: 10,
      },
    },
    datalabels: {
      display: false,
    },
    tooltip: {
      bodyFont: {
        size: 13,
      },
      boxPadding: 8,
      padding: 8,
      bodySpacing: 6,
    },
  },
  layout: {
    padding: {
      left: 8,
      right: 8,
      top: 8,
      bottom: 0,
    },
  },
};
