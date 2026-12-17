import Header from './components/sections/Header'
import Footer from './components/sections/Footer'
import Home from './pages/Home'
import Franchise from './pages/Franchise'
import { button, container, heading, spacing } from './components/ui'
import useSiteRoute from './hooks/useSiteRoute'

export default function App({ initialPath }: { initialPath: string }) {
  const { route, navigate } = useSiteRoute(initialPath)
  return <div onClick={navigate}>
    <Header key={route} route={route} />
    <main id="conteudo" tabIndex={-1}>
      {route === '/' ? <Home /> : route === '/franquia' ? <Franchise /> : <section className={container + ' ' + spacing}><h1 className={heading}>Página não encontrada.</h1><a href="/" className={button + ' mt-6'}>Voltar ao início</a></section>}
    </main>
    <Footer route={route === '/franquia' ? '/franquia' : '/'} />
  </div>
}

