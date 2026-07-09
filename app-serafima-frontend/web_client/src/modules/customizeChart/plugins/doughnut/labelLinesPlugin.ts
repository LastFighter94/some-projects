import { Chart, ArcElement } from 'chart.js';

const renderLabel = (
  labelTemplate: string,
  label: string,
  value: number,
  percentage: string,
): string =>
  labelTemplate
    .replace('{label}', label)
    .replace('{value}', value.toString())
    .replace('{percentage}', percentage);

const QUADRANT = {
  TOP_RIGHT: 1,
  TOP_LEFT: 2,
  BOTTOM_LEFT: 3,
  BOTTOM_RIGHT: 4,
} as const;

type TQuadrant = (typeof QUADRANT)[keyof typeof QUADRANT];

const RIGHT: Array<TQuadrant> = [QUADRANT.TOP_RIGHT, QUADRANT.BOTTOM_RIGHT];

const getQuadrant = (angle: number): TQuadrant => {
  const normalizedAngle =
    ((angle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);

  if (normalizedAngle >= 0 && normalizedAngle < Math.PI / 2) {
    return QUADRANT.BOTTOM_RIGHT;
  }
  if (normalizedAngle >= Math.PI / 2 && normalizedAngle < Math.PI) {
    return QUADRANT.BOTTOM_LEFT;
  }
  if (normalizedAngle >= Math.PI && normalizedAngle < (3 * Math.PI) / 2) {
    return QUADRANT.TOP_LEFT;
  }
  return QUADRANT.TOP_RIGHT;
};

// Плагин для линий и подписей (сносок)
export const labelLinesPlugin = {
  id: 'labelLines',
  afterDraw(chart: Chart<'doughnut', number[], string>) {
    const { ctx, chartArea, data } = chart;
    if (!chartArea || !data?.datasets?.[0]?.data?.length) {
      return;
    }

    const plugins = chart.options?.plugins as {
      labelLinesPlugin: { view: string };
    };
    if (!plugins?.labelLinesPlugin?.view) {
      return;
    }
    const labelTemplate = plugins.labelLinesPlugin.view;

    const total =
      data?.datasets?.[0]?.data?.reduce((sum, value) => sum + value, 0) ?? 0;

    const centerX = (chartArea.left + chartArea.right) / 2;
    const centerY = (chartArea.top + chartArea.bottom) / 2;
    const radius =
      Math.min(
        chartArea.right - chartArea.left,
        chartArea.bottom - chartArea.top,
      ) / 2;
    const outerRadius = radius * 0.95;

    const segmentColors = data.datasets[0].backgroundColor as string[];

    const padding = 8;

    const archivePosition: Array<{ y: number; right: boolean }> = [];
    const datasetLength = data.datasets[0].data.length;

    data.datasets[0].data.forEach((value, i) => {
      if (!chart.getDataVisibility(i)) {
        return;
      }

      const meta = chart.getDatasetMeta(0).data[i] as ArcElement;
      if (!meta) {
        return;
      }

      const textHeight = 12;

      const angle = (meta.startAngle + meta.endAngle) / 2;
      const quadrant = getQuadrant(angle);
      const isRight = RIGHT.includes(quadrant);
      const label = data.labels?.[i] ?? '';
      const percentage = ((value / total) * 100).toFixed(2);
      const color = segmentColors[i] || '#666';

      const x = centerX + outerRadius * Math.cos(angle);
      const y = centerY + outerRadius * Math.sin(angle);

      const lineStartX = x;
      let lineStartY = y;

      // расчет конечной точки линии
      let lineEndX = x + 20 * Math.cos(angle);
      let lineEndY = y + 20 * Math.sin(angle);

      if (lineEndY < chartArea.top + padding + textHeight) {
        lineEndY = y;
        lineEndX = RIGHT.includes(quadrant) ? x + 50 : x - 50;
        lineStartY = y + 10;
      } else if (lineEndY > chartArea.bottom - padding - textHeight) {
        lineEndY = y;
        lineEndX = RIGHT.includes(quadrant) ? x + 50 : x - 50;
        lineStartY = y - 10;
      }

      // Избегаем наложение текста
      const gapSize = textHeight * 1.2;
      for (let attempt = 0; attempt < datasetLength; attempt++) {
        const valueY = lineEndY + gapSize * attempt;
        if (
          !archivePosition.some(
            (pos) =>
              Math.abs(pos.y - valueY) <= gapSize && isRight === pos.right,
          )
        ) {
          lineEndY = valueY;
          break;
        }
      }
      archivePosition.push({ right: isRight, y: lineEndY });

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(lineStartX, lineStartY);
      ctx.lineTo(lineEndX, lineEndY);
      ctx.strokeStyle = '#ffffff33';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(lineStartX, lineStartY);
      ctx.lineTo(lineEndX, lineEndY);
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.stroke();

      // подпись
      ctx.font = `${textHeight}px Arial`;
      const text = renderLabel(labelTemplate, label, value, percentage);
      const textWidth = ctx.measureText(text).width;
      const textY = lineEndY;

      let textX = isRight ? lineEndX + padding : lineEndX - padding - textWidth;

      if (textX + textWidth > chartArea.right - padding) {
        textX = chartArea.right - textWidth - padding; // Ограничение справа
      } else if (textX < padding) {
        textX = padding; // Ограничение слева
      }

      // Рисуем белый фон для текста
      ctx.fillStyle = '#ffffffcc';
      ctx.fillRect(
        textX - 2,
        textY - textHeight + 2,
        textWidth + 4,
        textHeight + 6,
      );

      ctx.fillStyle = '#333';
      ctx.fillText(text, textX, textY);
      ctx.restore();
    });
  },
};
