const apiBase = 'https://covid19.mathdro.id/api';

async function getData(path = '') {
  const response = await fetch(`${apiBase}${path}`);
  if (!response.ok) {
    throw new Error('The COVID-19 data service is unavailable.');
  }
  return response.json();
}

export function fetchData(country) {
  return getData(country ? `/countries/${encodeURIComponent(country)}` : '');
}

export async function fetchDailyData() {
  const data = await getData('/daily');
  return data.map(({ confirmed, deaths, reportDate: date }) => ({
    confirmed: confirmed.total, deaths: deaths.total, date,
  }));
}

export async function fetchCountries() {
  const { countries } = await getData('/countries');
  return countries.map(({ name }) => name);
}
