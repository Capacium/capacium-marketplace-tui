import React from 'react';
import { Box, Text } from 'ink';

const TRUST_BADGES = {
  discovered: { symbol: '○', color: 'grey', label: 'Discovered' },
  pending_review: { symbol: '◉', color: 'yellow', label: 'Pending Review' },
  verified: { symbol: '✓', color: 'green', label: 'Verified' },
  signed: { symbol: '✦', color: 'blue', label: 'Signed' },
  deprecated: { symbol: '✗', color: 'red', label: 'Deprecated' },
};

function Section({ title, children }) {
  return React.createElement(
    Box, { flexDirection: 'column', marginBottom: 1 },
    React.createElement(Text, { bold: true, color: 'cyan' }, title),
    ...children
  );
}

function ScoreLine({ factor, weight, score, hint }) {
  const bar = '█'.repeat(Math.round(score / weight * 10)) + '░'.repeat(Math.round(10 - score / weight * 10));
  const color = score >= weight * 0.7 ? 'green' : score >= weight * 0.4 ? 'yellow' : 'red';
  return React.createElement(
    Box, { paddingLeft: 2 },
    React.createElement(Text, {}, factor.padEnd(16) + ' '),
    React.createElement(Text, { color }, bar + ` ${score}/${weight}`),
    hint && React.createElement(Text, { dimColor: true }, `  ← ${hint}`)
  );
}

export default function DetailPane({ listing, loading }) {
  if (loading) {
    return React.createElement(
      Box, { padding: 2 },
      React.createElement(Text, { dimColor: true }, 'Loading detail...')
    );
  }

  if (!listing) {
    return React.createElement(
      Box, { padding: 2 },
      React.createElement(Text, { dimColor: true }, 'Select a capability to view details [Enter]')
    );
  }

  const canonical = listing.canonical_name || `${listing.owner || '?'}/${listing.name || '?'}`;
  const trustState = listing.trust_state || 'discovered';
  const badge = TRUST_BADGES[trustState] || TRUST_BADGES.discovered;
  const score = listing.quality_score || listing.composite_score || 0;
  const desc = listing.long_description || listing.short_description || listing.description || 'No description.';
  const frameworks = listing.frameworks || [];
  const runtimes = listing.runtimes || {};
  const tags = listing.tags || [];
  const personas = listing.target_personas || [];
  const valueProps = listing.value_propositions || [];
  const pricing = listing.pricing;
  const repo = listing.canonical_source_url || listing.repository || '';
  const license = listing.github_license || listing.license || '';
  const version = listing.version || '';
  const installs = listing.installs || listing.install_count || 0;
  const screenshots = listing.screenshots || [];
  const breakdown = listing.score_breakdown || null;

  return React.createElement(
    Box, {
      flexDirection: 'column',
      borderStyle: 'single',
      borderColor: 'cyan',
      padding: 1,
    },
    React.createElement(
      Box, { marginBottom: 1 },
      React.createElement(Text, { bold: true, color: 'white' }, canonical),
      React.createElement(Text, {}, ' '),
      React.createElement(Text, { color: badge.color }, badge.symbol + ' ' + badge.label),
      React.createElement(Text, { dimColor: true }, `  v${version || '?'}  ${installs} installs`),
    ),

    React.createElement(
      Section, { title: 'Description' },
      React.createElement(Box, { paddingLeft: 2 },
        React.createElement(Text, {}, desc.slice(0, 200) + (desc.length > 200 ? '...' : ''))
      ),
    ),

    breakdown && React.createElement(
      Section, { title: `Quality Score: ${score}/100` },
      ...breakdown.map(b => React.createElement(ScoreLine, {
        key: b.factor,
        factor: b.factor,
        weight: b.weight,
        score: b.score,
        hint: b.score < b.weight * 0.6 ? b.hint : null,
      }))
    ),

    frameworks.length > 0 && React.createElement(
      Section, { title: 'Frameworks' },
      React.createElement(Box, { paddingLeft: 2 },
        React.createElement(Text, { dimColor: true }, frameworks.join(', '))
      ),
    ),

    Object.keys(runtimes).length > 0 && React.createElement(
      Section, { title: 'Runtimes' },
      React.createElement(Box, { paddingLeft: 2 },
        React.createElement(Text, { dimColor: true },
          Object.entries(runtimes).map(([k, v]) => `${k}: ${v}`).join(', '))
      ),
    ),

    tags.length > 0 && React.createElement(
      Section, { title: 'Tags' },
      React.createElement(Box, { paddingLeft: 2 },
        React.createElement(Text, { dimColor: true }, tags.join(', '))
      ),
    ),

    personas.length > 0 && React.createElement(
      Section, { title: 'Target Personas' },
      React.createElement(Box, { paddingLeft: 2 },
        React.createElement(Text, { dimColor: true }, personas.join(', '))
      ),
    ),

    valueProps.length > 0 && React.createElement(
      Section, { title: 'Value Propositions' },
      ...valueProps.map((vp, i) => React.createElement(
        Box, { key: i, paddingLeft: 2 },
        React.createElement(Text, {}, `• ${vp}`)
      ))
    ),

    pricing && React.createElement(
      Section, { title: 'Pricing' },
      React.createElement(Box, { paddingLeft: 2 },
        React.createElement(Text, {},
          `${pricing.model || pricing.type || '?'} ${pricing.price_usd ? `$${pricing.price_usd}` : ''}`
        ),
      ),
    ),

    repo && React.createElement(
      Section, { title: 'Repository' },
      React.createElement(Box, { paddingLeft: 2 },
        React.createElement(Text, { dimColor: true }, repo)
      ),
    ),

    license && React.createElement(
      Section, { title: 'License' },
      React.createElement(Box, { paddingLeft: 2 },
        React.createElement(Text, { dimColor: true }, license)
      ),
    ),

    screenshots.length > 0 && React.createElement(
      Section, { title: `Screenshots (${screenshots.length})` },
      ...screenshots.map((s, i) => React.createElement(
        Box, { key: i, paddingLeft: 2 },
        React.createElement(Text, { dimColor: true }, typeof s === 'string' ? s.slice(0, 80) : s.url || JSON.stringify(s).slice(0, 80))
      ))
    ),

    React.createElement(
      Box, { marginTop: 1, borderStyle: 'single', borderColor: 'green', paddingX: 2, paddingY: 1 },
      React.createElement(Text, { color: 'green', bold: true }, '[Enter] Install   [Esc] Back   [q] Quit')
    ),
  );
}
