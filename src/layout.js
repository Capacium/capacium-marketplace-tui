import React from 'react';
import { Box, Text } from 'ink';

export function Layout({ children }) {
  return React.createElement(
    Box, { flexDirection: 'column', padding: 1, width: '100%' },
    ...(Array.isArray(children) ? children : [children])
  );
}

export function Header() {
  return React.createElement(
    Box, {
      borderStyle: 'round',
      borderColor: 'cyan',
      paddingX: 1,
      marginBottom: 1,
    },
    React.createElement(
      Box, { flexDirection: 'row', width: '100%' },
      React.createElement(Text, { bold: true, color: 'cyan' }, ' Capacium Marketplace '),
      React.createElement(Text, { dimColor: true }, '  [/] search  [j/k] navigate  [Enter] detail  [Esc] back  [q] quit'),
    )
  );
}
