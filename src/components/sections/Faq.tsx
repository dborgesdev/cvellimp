import { ChevronDown } from 'lucide-react'
import { body, container, heading, spacing } from '../ui'

const rentalQuestions = [
  ['Quais itens posso limpar?', 'Com a extratora, você pode higienizar sofás, colchões, tapetes, cadeiras, poltronas e bancos de carro, conforme as instruções e a compatibilidade do material.'],
  ['Preciso saber usar a máquina?', 'Consulte nossa equipe sobre o funcionamento e as orientações de uso antes de alugar.'],
  ['Como consultar disponibilidade?', 'Fale com nossa equipe pelo WhatsApp para consultar datas, condições e detalhes da locação.'],
  ['Vocês realizam a higienização?', 'Não. A CVEL’LIMP aluga os equipamentos para que você realize sua própria limpeza.'],
]
const franchiseQuestions = [
  ['Preciso de loja física?', 'O modelo proposto é Home Based, com espaço adequado à operação e aos equipamentos. Consulte as condições com a equipe de expansão.'],
  ['Preciso de experiência?', 'Experiência prévia não é obrigatória; o modelo prevê treinamento inicial e orientação.'],
  ['Preciso executar a limpeza?', 'Não. O foco é a locação dos equipamentos para que os clientes realizem a própria limpeza.'],
  ['Como consultar minha cidade?', 'Preencha o cadastro para conversar com a equipe de expansão e verificar a disponibilidade da região.'],
]
export default function Faq({ franchise = false }: { franchise?: boolean }) {
  return <section className={container + ' ' + spacing + ' grid items-center gap-7 md:grid-cols-[.62fr_1fr] xl:gap-12'}>
    <h2 className={heading}>{franchise ? <>Conheça os <span className="text-cyan-dark">detalhes.</span></> : <>Dúvidas sobre a <span className="text-cyan-dark">locação?</span></>}</h2>
    <div className="grid gap-3">
      {(franchise ? franchiseQuestions : rentalQuestions).map(([question, answer]) => <details name="perguntas" key={question} className="group rounded-xl border border-line-light bg-ice">
        <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 text-lg font-extrabold marker:hidden [&::-webkit-details-marker]:hidden md:px-6">
          {question}<ChevronDown className="shrink-0 text-blue transition-transform duration-[220ms] group-open:rotate-180" aria-hidden="true" />
        </summary>
        <p className={body + ' px-4 pb-4 text-body md:px-6'}>{answer}</p>
      </details>)}
    </div>
  </section>
}
