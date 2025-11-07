import { createInstance } from '@module-federation/enhanced/runtime';
import React from 'react';

const mf = createInstance({
  name: 'host',
  remotes: [
    {
      name: 'remote',
      entry: 'http://localhost:4174/remoteEntry.js',
      type: 'module',
    },
  ],
  shared: {
    react: {
      version: React.version, // REQUIRED FOR REACT
      // scope: "default",
      lib: () => React,
      shareConfig: {
        singleton: true,
        requiredVersion: false, // ^18.0.0
      }
    },
  }
});

export { mf }