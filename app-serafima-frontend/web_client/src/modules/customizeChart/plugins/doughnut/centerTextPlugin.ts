import { Chart } from 'chart.js';

// Плагин для добавления текста в центр круга
export const centerTextPlugin = {
  id: 'centerText',
  beforeDraw(
    chart: Chart<'doughnut', number[], string> & {
      options: { plugins: { centerTextPlugin: { total: boolean } } };
    },
  ) {
    const { ctx, chartArea, data } = chart;
    if (!chartArea) return;
    ctx.save();

    if (!chart.options?.plugins?.centerTextPlugin?.total) return;

    let total = 0;
    data.datasets.forEach((dataset) => {
      dataset.data.forEach((value, index) => {
        if (chart.getDataVisibility(index)) {
          total += value;
        }
      });
    });

    // Вычисление центра области диаграммы
    const centerX = (chartArea.left + chartArea.right) / 2;
    const centerY = (chartArea.top + chartArea.bottom) / 2;

    // Настройки шрифта
    const fontSize = ((chartArea.bottom - chartArea.top) / 400).toFixed(2);
    ctx.font = `bold ${fontSize}em Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#666'; // Цвет текста

    // Текст для отображения
    const text = `Итого: ${total}`;

    // Отрисовка текста
    ctx.fillText(text, centerX, centerY);
    ctx.restore();
  },
};
