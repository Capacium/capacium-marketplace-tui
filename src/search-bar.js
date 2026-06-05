import React, { useState, useCallback } from 'react';
import { Box, Text } from 'ink';
import TextInput from 'ink-text-input';

export default function SearchBar({ onSearch, onFilterChange }) {
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [kind, setKind] = useState('');
  const [trust, setTrust] = useState('');

  const kinds = ['', 'skill', 'tool', 'prompt', 'mcp-server', 'template', 'bundle', 'workflow', 'connector-pack'];
  const trusts = ['', 'discovered', 'pending_review', 'verified', 'signed', 'deprecated'];

  const handleSubmit = useCallback(() => {
    onSearch(query);
  }, [query, onSearch]);

  const toggleFilters = useCallback(() => {
    setShowFilters(prev => !prev);
  }, []);

  const setKindFilter = useCallback((k) => {
    setKind(k);
    onSearch(query, { kind: k, trust });
  }, [query, trust, onSearch]);

  const setTrustFilter = useCallback((t) => {
    setTrust(t);
    onSearch(query, { kind, trust: t });
  }, [query, kind, onSearch]);

  return React.createElement(
    Box, { flexDirection: 'column' },
    React.createElement(
      Box, { marginBottom: 1 },
      React.createElement(Text, { color: 'cyan', bold: true }, 'search '),
      React.createElement(TextInput, {
        value: query,
        onChange: setQuery,
        onSubmit: handleSubmit,
        placeholder: 'Type to search...',
      }),
      React.createElement(Text, { dimColor: true }, '  [Enter] search  [Tab] filters  [j/k] navigate')
    ),
    showFilters && React.createElement(
      Box, { flexDirection: 'column', marginBottom: 1, paddingLeft: 2 },
      React.createElement(
        Box, { marginBottom: 1 },
        React.createElement(Text, { bold: true }, 'Kind: '),
        ...kinds.map(k => {
          const label = k || 'all';
          const isActive = kind === k;
          return React.createElement(
            Box, { key: k, marginRight: 1 },
            React.createElement(Text, {
              color: isActive ? 'green' : undefined,
              dimColor: !isActive,
            }, `[${label}]`)
          );
        })
      ),
      React.createElement(
        Box, {},
        React.createElement(Text, { bold: true }, 'Trust: '),
        ...trusts.map(t => {
          const label = t || 'all';
          const isActive = trust === t;
          return React.createElement(
            Box, { key: t, marginRight: 1 },
            React.createElement(Text, {
              color: isActive ? 'green' : undefined,
              dimColor: !isActive,
            }, `[${label}]`)
          );
        })
      ),
      React.createElement(
        Box, { marginTop: 1 },
        React.createElement(Text, { dimColor: true }, '1-9=kind  a-f=trust  esc=close'),
      ),
    )
  );
}
