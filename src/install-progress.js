import React from 'react';
import { Box, Text } from 'ink';
import Spinner from 'ink-spinner';

export default function InstallProgress({ canonical, status, progress, message, error }) {
  const showSpinner = status === 'installing' || status === 'downloading' || status === 'pending';

  return React.createElement(
    Box, {
      flexDirection: 'column',
      borderStyle: 'single',
      borderColor: 'yellow',
      padding: 1,
      marginTop: 1,
    },
    React.createElement(
      Box, { marginBottom: 1 },
      showSpinner && React.createElement(Spinner, { type: 'dots' }),
      showSpinner && React.createElement(Text, {}, ' '),
      React.createElement(Text, { bold: true, color: 'yellow' },
        status === 'installing' ? `Installing ${canonical}...` :
        status === 'succeeded' ? `Installed ${canonical}` :
        status === 'failed' ? `Failed to install ${canonical}` :
        `Preparing to install ${canonical}...`
      ),
    ),

    message && React.createElement(
      Box, { paddingLeft: 2 },
      React.createElement(Text, { dimColor: true }, message)
    ),

    error && React.createElement(
      Box, { paddingLeft: 2 },
      React.createElement(Text, { color: 'red' }, `Error: ${error}`)
    ),

    status === 'succeeded' && React.createElement(
      Box, { marginTop: 1 },
      React.createElement(Text, { color: 'green' }, `✓ ${canonical} installed successfully.`),
    ),

    (status === 'succeeded' || status === 'failed') && React.createElement(
      Box, { marginTop: 1 },
      React.createElement(Text, { dimColor: true }, '[Esc] Back to search'),
    ),
  );
}
