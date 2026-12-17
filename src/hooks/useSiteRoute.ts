import { useEffect, useState, type MouseEvent } from 'react'
import { metadata, site, type Route } from '../data/site'

function scrollToLocation() {
  const hash = window.location.hash.slice(1)
  if (hash) document.getElementById(hash)?.scrollIntoView()
  else window.scrollTo(0, 0)
}
function setMeta(attribute: 'name' | 'property', key: string, value: string) {
  let element = document.head.querySelector<HTMLMetaElement>('meta[' + attribute + '="' + key + '"]')
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.append(element)
  }
  element.content = value
}

export default function useSiteRoute(initialPath: string) {
  const [path, setPath] = useState(initialPath)
  const route: Route | undefined = path === '/' ? '/' : path === '/franquia' || path === '/franquia/' ? '/franquia' : undefined
  const data = route ? metadata[route] : undefined

  useEffect(() => {
    function onPop() { setPath(window.location.pathname) }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    document.title = data?.title ?? 'Página não encontrada | CVEL’LIMP'
    if (data) {
      const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]') ?? document.createElement('link')
      canonical.rel = 'canonical'
      canonical.href = site + route
      if (!canonical.isConnected) document.head.append(canonical)
      setMeta('name', 'description', data.description)
      setMeta('property', 'og:url', site + route)
      for (const [key, value] of Object.entries({ title: data.title, description: data.description, image: site + data.image })) {
        setMeta('property', 'og:' + key, value)
        setMeta('name', 'twitter:' + key, value)
      }
    }
    scrollToLocation()
  }, [data, route])

  function navigate(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const anchor = (event.target as Element).closest<HTMLAnchorElement>('a[href]')
    if (!anchor || anchor.target || anchor.hasAttribute('download')) return
    const next = new URL(anchor.href)
    if (next.origin !== window.location.origin || !metadata[next.pathname as Route]) return
    if (next.pathname === path && next.hash) return
    event.preventDefault()
    if (next.href !== window.location.href) history.pushState(null, '', next)
    if (next.pathname === path) scrollToLocation()
    else {
      setPath(next.pathname)
      requestAnimationFrame(() => document.getElementById(next.hash.slice(1) || 'conteudo')?.focus({ preventScroll: true }))
    }
  }

  return { route, navigate }
}
