import { renderToString } from 'react-dom/server'
import App from './App'
import { metadata, schema, site, type Route } from './data/site'

export const render = (path: string) => renderToString(<App initialPath={path} />)

export function routeMetadata(path: string) {
  const data = metadata[path as Route]
  if (!data) return '<title>Página não encontrada | CVEL’LIMP</title>'
  const url = site + path
  const image = site + data.image
  return [
    '<title>' + data.title + '</title>',
    '<link rel="canonical" href="' + url + '">',
    '<meta name="description" content="' + data.description + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:locale" content="pt_BR">',
    '<meta property="og:site_name" content="CVEL’LIMP">',
    ...Object.entries({ title: data.title, description: data.description, image, url }).map(([key, value]) => '<meta property="og:' + key + '" content="' + value + '">'),
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    ...Object.entries({ card: 'summary_large_image', title: data.title, description: data.description, image }).map(([key, value]) => '<meta name="twitter:' + key + '" content="' + value + '">'),
    '<script type="application/ld+json">' + JSON.stringify(schema) + '</script>',
  ].join('\n')
}
