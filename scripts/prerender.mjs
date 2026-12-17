import { readFile, writeFile } from 'node:fs/promises'
import { render, routeMetadata } from '../.prerender/entry-server.js'

const template = await readFile('dist/index.html', 'utf8')
for (const [route, file] of [['/', 'index'], ['/franquia', 'franquia'], ['/404', '404']]) {
  const html = template
    .replace('<!--route-meta-->', () => routeMetadata(route))
    .replace('<!--route-content-->', () => render(route))
  await writeFile('dist/' + file + '.html', html)
}
