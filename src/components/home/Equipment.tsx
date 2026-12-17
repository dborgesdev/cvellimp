import { whatsapp } from '../../data/site'
import { body, button, container, heading, Photo, spacing } from '../ui'

const items = [
  ['extratora', 'Máquinas extratoras', 'Ideais para higienizar estofados, tapetes, colchões e carpetes.', 'uma máquina extratora'],
  ['lavadora', 'Lavadoras de alta pressão', 'Para limpar quintais, calçadas, muros e áreas externas compatíveis.', 'uma lavadora de alta pressão'],
]
export default function Equipment() {
  return <section id="equipamentos" className={container + ' ' + spacing + ' pb-6 xl:pb-9'}>
    <h2 className={heading + ' mb-7 text-center xl:mb-10'}>O equipamento certo para cada limpeza.</h2>
    <div className="grid gap-5 md:grid-cols-2 lg:gap-7">
      {items.map(([image, name, description, category]) => <article key={image} className="group flex flex-col overflow-hidden rounded-[20px] bg-ice">
        <div className="overflow-hidden rounded-[20px]"><Photo src={'home/' + image} alt={image === 'extratora' ? 'Extratora conceitual azul e cinza com mangueira e bocal transparente' : 'Lavadora conceitual azul e cinza com carretel e lança'} className="aspect-[1.56] transition-transform duration-250 group-hover:scale-[1.035] group-focus-within:scale-[1.035]" srcSet={'/images/home/' + image + '-480.webp 480w, /images/home/' + image + '.webp 960w'} sizes="(min-width: 768px) 46vw, 94vw" /></div>
        <div className="flex flex-1 flex-col px-5 pb-6 pt-4 xl:px-8">
          <h3 className="text-[clamp(1.3rem,2.35vw,1.95rem)] font-extrabold leading-tight tracking-tight">{name}</h3>
          <p className={body + ' mb-5 mt-2 flex-1 text-body'}>{description}</p>
          <a className={button + ' w-full'} href={whatsapp('Olá! Gostaria de consultar a disponibilidade e as condições de locação de ' + category + ' da CVEL’LIMP.')} target="_blank" rel="noopener noreferrer" aria-label={'Consultar disponibilidade — ' + name}>Consultar disponibilidade</a>
        </div>
      </article>)}
    </div>
    <p className="mt-3 text-sm text-body">Imagens ilustrativas dos tipos de equipamento.</p>
  </section>
}
