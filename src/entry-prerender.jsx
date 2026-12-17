if (typeof globalThis.localStorage === 'undefined') {
  globalThis.localStorage = {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {},
    clear: () => {},
  };
}

import React from 'react';
import { Writable } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import App from './App.jsx';

export function renderRoute(routePath) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    const writable = new Writable({
      write(chunk, _encoding, callback) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
        callback();
      }
    });

    writable.on('finish', () => {
      resolve(Buffer.concat(chunks).toString('utf8'));
    });
    writable.on('error', reject);

    let didError = false;
    const { pipe } = renderToPipeableStream(<App initialPath={routePath} />, {
      onAllReady() {
        if (!didError) {
          pipe(writable);
        }
      },
      onShellError(err) {
        didError = true;
        reject(err);
      },
      onError(err) {
        console.error(`[prerender ${routePath}]`, err?.message || err);
      }
    });
  });
}
