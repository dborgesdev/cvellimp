import { ArrowUpRight } from 'lucide-react'
import { instagram } from '../../data/site'
import { body, container, heading, Photo, spacing } from '../ui'

export default function About() {
  return <section id="sobre" className={container + ' ' + spacing + ' grid items-center gap-7 md:grid-cols-[.83fr_1fr] xl:gap-12'}>
    <div>
      <h2 className={heading}>Cuidado com a sua casa. Liberdade <span className="text-cyan-dark">para escolher.</span></h2>
      <p className={body + ' mt-4 text-body'}>A CVEL’LIMP atua com locação de máquinas de limpeza em Cascavel, PR.</p>
      <a href={instagram} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-12 items-center gap-2 font-extrabold text-blue underline underline-offset-[7px]">Conheça nosso Instagram <ArrowUpRight size={20} aria-hidden="true" /></a>
    </div>
    <Photo src="home/sobre" alt="Sala com sofá bege, mesa de centro e luz natural" className="aspect-[4/3] rounded-[20px] md:aspect-[1.6]" />
  </section>
}
