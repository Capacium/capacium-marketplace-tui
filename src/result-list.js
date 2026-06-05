import React from 'react';
import { Box, Text } from 'ink';

const TRUST_BADGES = {
  discovered: { symbol: '○', color: 'grey' },
  pending_review: { symbol: '◉', color: 'yellow' },
  verified: { symbol: '✓', color: 'green' },
  signed: { symbol: '✦', color: 'blue' },
  deprecated: { symbol: '✗', color: 'red' },
};

function trustBadge(state) {
  const badge = TRUST_BADGES[state] || TRUST_BADGES.discovered;
  return badge;
}

function ScoreBar({ score }) {
  const filled = Math.round((score || 0) / 10);
  const blocks = [];
  for (let i = 0; i < 10; i++) {
    blocks.push(i < filled ? '█' : '░');
  }
  const color = score >= 70 ? 'green' : score >= 40 ? 'yellow' : 'red';
  return React.createElement(Text, { color }, blocks.join('') + ` ${score || 0}`);
}

export default function ResultList({ results, selected, total, loading, onSelect }) {
  if (loading) {
    return React.createElement(
      Box, { marginY: 1 },
      React.createElement(Text, { dimColor: true }, 'Searching...')
    );
  }

  if (!results || results.length === 0) {
    return React.createElement(
      Box, { marginY: 1 },
      React.createElement(Text, { dimColor: true }, 'No results found.')
    );
  }

  return React.createElement(
    Box, { flexDirection: 'column' },
    React.createElement(
      Box, { marginBottom: 1 },
      React.createElement(Text, { dimColor: true }, `${total || results.length} results`)
    ),
    ...results.map((r, i) => {
      const canonical = r.canonical_name || `${r.owner || '?'}/${r.name || '?'}`;
      const owner = r.owner || canonical.split('/')[0];
      const name = r.name || canonical.split('/')[1] || canonical;
      const desc = (r.short_description || r.description || '').slice(0, 80);
      const kind = r.kind || r.package_type || 'skill';
      const trustState = r.trust_state || 'discovered';
      const badge = trustBadge(trustState);
      const score = r.quality_score || r.composite_score || 0;
      const isSelected = i === selected;

      return React.createElement(
        Box, {
          key: canonical,
          flexDirection: 'column',
          paddingLeft: 1,
          borderStyle: isSelected ? 'single' : undefined,
          borderColor: isSelected ? 'cyan' : undefined,
          marginBottom: 1,
        },
        React.createElement(
          Box, {},
          React.createElement(Text, { bold: true, color: isSelected ? 'cyan' : undefined },
            `${i + 1}. ${owner}/${name}`
          ),
          React.createElement(Text, {}, ' '),
          React.createElement(Text, { color: badge.color }, badge.symbol + ' ' + trustState),
          React.createElement(Text, { dimColor: true }, `  [${kind}]`),
          React.createElement(Text, {}, '  '),
          React.createElement(ScoreBar, { score })
        ),
        desc && React.createElement(
          Box, { paddingLeft: 3 },
          React.createElement(Text, { dimColor: true }, desc)
        ),
      );
    })
  );
}
