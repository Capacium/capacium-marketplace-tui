import https from 'https';

const EXCHANGE_URL = process.env.CAPACIUM_EXCHANGE_URL || 'https://api.capacium.xyz';
const API_TOKEN = process.env.CAPACIUM_API_TOKEN || '';

function request(path, params = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(EXCHANGE_URL + path);
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, v);
    });

    const options = {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'capacium-marketplace-tui/0.1.0',
      },
    };
    if (API_TOKEN) {
      options.headers['Authorization'] = `Bearer ${API_TOKEN}`;
    }

    https.get(url, options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(body));
        } catch {
          resolve({ error: 'Invalid JSON response', raw: body.slice(0, 200) });
        }
      });
    }).on('error', (err) => {
      resolve({ error: err.message });
    });
  });
}

export async function search({ q, kind, trust_state, category, limit = 20, page = 1 }) {
  const data = await request('/v2/listings', {
    search: q,
    kind,
    trust_state,
    category,
    limit,
    page,
    sort: 'score',
  });
  const listings = data.listings || data.results || [];
  return {
    results: Array.isArray(listings) ? listings : [],
    total: data.total || 0,
    page,
  };
}

export async function getDetail(canonical) {
  const data = await request(`/v2/capabilities/${encodeURIComponent(canonical)}`);
  if (data.error) return null;
  return data;
}

export async function getStats() {
  return request('/v2/stats');
}

export async function getCategories() {
  const data = await request('/v2/taxonomy');
  return data.categories || data || [];
}
