import React from 'react';
import { Box, Text } from 'ink';

export function Layout({ children }) {
  return React.createElement(
    Box,
    { flexDirection: 'column', padding: 1 },
    children
  );
}

export function Header() {
  return React.createElement(
    Box,
    { borderStyle: 'round', paddingX: 1, marginBottom: 1 },
    React.createElement(Text, { bold: true, color: 'cyan' }, 'Capacium Marketplace')
  );
}
