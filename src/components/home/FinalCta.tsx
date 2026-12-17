import { rental, whatsapp } from '../../data/site'
import { container, heading, WhatsAppIcon } from '../ui'

export default function FinalCta() {
  return <section className="bg-blue text-white">
    <div className={container + ' flex flex-wrap items-center justify-between gap-6 py-9 lg:py-11'}>
      <h2 className={heading + ' max-w-[15ch]'}>Pronto para renovar seus espaços?</h2>
      <a href={whatsapp(rental)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-white px-5 py-3 text-center text-lg font-extrabold text-blue transition hover:bg-blue-light sm:w-auto lg:min-w-88 lg:px-8"><WhatsAppIcon />Alugue pelo WhatsApp</a>
    </div>
  </section>
}
