import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

describe('API Client', () => {
  it('search returns array', async () => {
    const { search } = await import('./api.js');
    const data = await search({ q: 'skill', limit: 5 });
    assert.ok(Array.isArray(data.results), 'results should be array');
    assert.ok(typeof data.total === 'number', 'total should be number');
  });

  it('getDetail returns object or null', async () => {
    const { getDetail } = await import('./api.js');
    const data = await getDetail('unknown/nonexistent');
    assert.ok(data === null || typeof data === 'object', 'detail should be object or null');
  });

  it('getStats returns object', async () => {
    const { getStats } = await import('./api.js');
    const data = await getStats();
    assert.ok(typeof data === 'object', 'stats should be object');
  });
});
