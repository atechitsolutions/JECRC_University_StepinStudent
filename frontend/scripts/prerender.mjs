import {readFile, writeFile} from 'node:fs/promises';
import {createElement} from 'react';
import {renderToString} from 'react-dom/server';
import {createServer} from 'vite';

const server = await createServer({
  optimizeDeps: {noDiscovery: true, include: []},
  server: {middlewareMode: true},
  appType: 'custom'
});

try {
  const {default: App} = await server.ssrLoadModule('/src/App.jsx');
  const appHtml = renderToString(createElement(App));
  const indexPath = new URL('../dist/index.html', import.meta.url);
  const html = await readFile(indexPath, 'utf8');

  if (!html.includes('<div id="root">')) {
    throw new Error('The built HTML is missing the React root element.');
  }

  await writeFile(indexPath, html.replace(
    /<div id="root">[\s\S]*?<\/div>/,
    `<div id="root">${appHtml}</div>`
  ));
} finally {
  await server.close();
}
