export async function fetchCalendarData(month: number, year: number) {
  const response = await fetch(
    'https://dl-data.dl.irkutskoil.ru/serafima/calendar',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ month, year }),
    },
  );

  if (!response.ok) {
    throw new Error(`${response.status}`);
  }

  if (response.ok) {
    const data = await response.json();
    return data;
  }

  return {};
}
