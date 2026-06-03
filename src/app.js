import React from 'react';
import { Box, Text } from 'ink';
import { Layout, Header } from './layout.js';

export default function App() {
  return React.createElement(
    Layout,
    null,
    React.createElement(Header),
    React.createElement(Box, { marginY: 1 },
      React.createElement(Text, null, 'Loading marketplace...')
    )
  );
}
