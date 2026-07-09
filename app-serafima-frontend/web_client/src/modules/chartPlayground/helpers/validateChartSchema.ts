interface ValidationResult {
  ok: boolean;
  error?: string;
}

/**
 * Проверяет соответствие данных интерфейсу CustomizeChartSchema.
 * @param input Неизвестные данные для проверки.
 * @returns { ok: true } если данные валидны, иначе { ok: false, error: string }.
 */
export function validateChartSchema(input: unknown): ValidationResult {
  // Проверяем, что input является объектом
  if (typeof input !== 'object' || input === null) {
    return { ok: false, error: 'Входные данные должны быть объектом' };
  }

  // Проверяем наличие поля data
  if (!('data' in input)) {
    return {
      ok: false,
      error: 'Входные данные должны содержать свойство "data"',
    };
  }

  // Проверяем, что data является массивом
  const schema = input as { data: unknown };
  if (!Array.isArray(schema.data)) {
    return { ok: false, error: 'Свойство "data" должно быть массивом' };
  }

  // Проверяем каждый элемент массива data
  for (let i = 0; i < schema.data.length; i++) {
    const item = schema.data[i];

    // Проверяем, что элемент является объектом
    if (typeof item !== 'object' || item === null) {
      return { ok: false, error: `data[${i}] должно быть объектом` };
    }

    // Проверяем наличие обязательных полей
    if (!('dataset' in item)) {
      return {
        ok: false,
        error: `data[${i}] должно содержать свойство "dataset"`,
      };
    }
    if (!('label' in item)) {
      return {
        ok: false,
        error: `data[${i}] должно содержать свойство "label"`,
      };
    }
    if (!('data' in item)) {
      return {
        ok: false,
        error: `data[${i}] должно содержать свойство "data"`,
      };
    }

    // Проверяем типы полей
    const chartData = item as {
      dataset: unknown;
      label: unknown;
      data: unknown;
    };
    if (typeof chartData.dataset !== 'string') {
      return { ok: false, error: `data[${i}].dataset должно быть строкой` };
    }
    if (typeof chartData.label !== 'string') {
      return { ok: false, error: `data[${i}].label должно быть строкой` };
    }
    if (!Array.isArray(chartData.data)) {
      return { ok: false, error: `data[${i}].data должно быть массивом` };
    }

    // Проверяем элементы внутри data
    for (let j = 0; j < chartData.data.length; j++) {
      const dataPoint = chartData.data[j];

      // Проверяем, что dataPoint является объектом
      if (typeof dataPoint !== 'object' || dataPoint === null) {
        return {
          ok: false,
          error: `data[${i}].data[${j}] должно быть объектом`,
        };
      }

      // Проверяем наличие обязательных полей
      if (!('value' in dataPoint)) {
        return {
          ok: false,
          error: `data[${i}].data[${j}] должно содержать свойство "value"`,
        };
      }
      if (!('axis' in dataPoint)) {
        return {
          ok: false,
          error: `data[${i}].data[${j}] должно содержать свойство "axis"`,
        };
      }

      // Проверяем типы полей
      const point = dataPoint as { value: unknown; axis: unknown };
      if (
        typeof point.value !== 'number' &&
        point.value !== null &&
        !(
          Array.isArray(point.value) &&
          point.value.length === 2 &&
          typeof point.value[0] === 'number' &&
          typeof point.value[1] === 'number'
        )
      ) {
        return {
          ok: false,
          error: `data[${i}].data[${j}].value должно быть числом, null или массивом из двух чисел`,
        };
      }
      if (typeof point.axis !== 'string') {
        return {
          ok: false,
          error: `data[${i}].data[${j}].axis должно быть строкой`,
        };
      }
    }
  }

  return { ok: true };
}
