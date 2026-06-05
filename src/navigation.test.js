import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

describe('Design Tokens', () => {
  it('COLORS has required entries', async () => {
    const { COLORS } = await import('./design-tokens.js');
    assert.ok(COLORS.primary, 'primary color');
    assert.ok(COLORS.secondary, 'secondary color');
    assert.ok(COLORS.success, 'success color');
    assert.ok(COLORS.danger, 'danger color');
  });

  it('TRUST_COLORS has 5 states', async () => {
    const { TRUST_COLORS } = await import('./design-tokens.js');
    const states = ['discovered', 'pending_review', 'verified', 'signed', 'deprecated'];
    states.forEach(s => assert.ok(TRUST_COLORS[s], `trust color for ${s}`));
  });
});

describe('IPC Contract', () => {
  it('ipc-contract.md exists and mentions methods', async () => {
    const fs = await import('fs');
    const content = fs.readFileSync('docs/ipc-contract.md', 'utf8');
    assert.ok(content.includes('search'), 'search method');
    assert.ok(content.includes('get_detail'), 'get_detail method');
    assert.ok(content.includes('install'), 'install method');
    assert.ok(content.includes('get_score_breakdown'), 'get_score_breakdown method');
    assert.ok(content.includes('get_trust_badges'), 'get_trust_badges method');
  });
});
