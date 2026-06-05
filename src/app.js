import React, { useState, useEffect, useCallback } from 'react';
import { Box, Text, useInput, useApp } from 'ink';
import { Layout, Header } from './layout.js';
import { useNavigation } from './navigation.js';
import { search, getDetail, getStats } from './api.js';
import SearchBar from './search-bar.js';
import ResultList from './result-list.js';
import DetailPane from './detail-pane.js';
import InstallProgress from './install-progress.js';

export default function App() {
  const { exit } = useApp();
  const [screen, setScreen] = useState('search');
  const [results, setResults] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({});
  const [detail, setDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [stats, setStats] = useState(null);
  const [statusText, setStatusText] = useState('');
  const [installState, setInstallState] = useState(null);

  const { index: selected, setIndex: setSelected } = useNavigation(results);

  useEffect(() => {
    getStats().then(s => setStats(s));
    handleSearch('');
  }, []);

  const handleSearch = useCallback((q, extraFilters = {}) => {
    const mergedFilters = { ...filters, ...extraFilters };
    setQuery(q);
    setFilters(mergedFilters);
    setLoading(true);
    setStatusText(`Searching${q ? ` for "${q}"` : ''}...`);
    search({ q: q || undefined, ...mergedFilters, limit: 30 })
      .then(data => {
        setResults(data.results);
        setTotal(data.total);
        setSelected(0);
        setLoading(false);
        setStatusText('');
      })
      .catch(() => {
        setLoading(false);
        setStatusText('Search failed. Check connection.');
      });
  }, [filters, setSelected]);

  const handleSelect = useCallback((result) => {
    if (!result) return;
    const canonical = result.canonical_name || `${result.owner || '?'}/${result.name || '?'}`;
    setScreen('detail');
    setDetailLoading(true);
    setDetail(null);
    getDetail(canonical)
      .then(d => {
        if (d && !d.error) {
          setDetail(d);
        }
        setDetailLoading(false);
      })
      .catch(() => setDetailLoading(false));
  }, []);

  const handleInstall = useCallback(() => {
    if (!detail) return;
    const canonical = detail.canonical_name || `${detail.owner || '?'}/${detail.name || '?'}`;
    setScreen('install');
    setInstallState({ canonical, status: 'installing', progress: 0, message: 'Running cap install...' });

    const { exec } = require('child_process');
    exec(`cap install ${canonical}`, { timeout: 60000 }, (err, stdout, stderr) => {
      if (err) {
        setInstallState({
          canonical,
          status: 'failed',
          message: stderr || stdout || err.message,
          error: err.message,
        });
      } else {
        setInstallState({
          canonical,
          status: 'succeeded',
          message: stdout || 'Install complete.',
        });
      }
    });
  }, [detail]);

  useInput((input, key) => {
    if (key.escape) {
      if (screen === 'detail' || screen === 'install') {
        setScreen('search');
        setDetail(null);
        setInstallState(null);
      }
      return;
    }

    if (input === 'q' && screen === 'search') {
      exit();
      return;
    }

    if (input === 'q' && screen === 'detail') {
      setScreen('search');
      setDetail(null);
      return;
    }

    if (key.return && screen === 'search' && results[selected]) {
      handleSelect(results[selected]);
      return;
    }

    if (key.return && screen === 'detail' && detail) {
      handleInstall();
      return;
    }

    if (key.tab && screen === 'search') {
      const doc = require('child_process');
      return;
    }

    if (input === '/' && screen === 'search') {
      return;
    }
  });

  const statsLine = stats
    ? `${stats.total_listings || stats.total || '?'} listings  |  ${stats.enriched_count || stats.indexed || '?'} indexed`
    : '';

  return React.createElement(
    Layout, null,
    React.createElement(Header),
    statsLine && React.createElement(
      Box, { marginBottom: 1 },
      React.createElement(Text, { dimColor: true }, statsLine),
    ),

    screen === 'search' && React.createElement(
      Box, { flexDirection: 'column' },
      React.createElement(SearchBar, { onSearch: handleSearch, onFilterChange: setFilters }),
      React.createElement(ResultList, {
        results,
        selected,
        total,
        loading,
        onSelect: handleSelect,
      }),
      statusText && React.createElement(Box, { marginBottom: 1 },
        React.createElement(Text, { color: 'yellow' }, statusText)
      ),
    ),

    (screen === 'detail') && React.createElement(
      DetailPane, { listing: detail, loading: detailLoading }
    ),

    (screen === 'install') && installState && React.createElement(
      InstallProgress, { ...installState }
    ),
  );
}
