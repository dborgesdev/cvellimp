import { useEffect, useState, type FormEvent } from 'react'
import { whatsapp } from '../../data/site'
import { button, container, heading, Photo, spacing, WhatsAppIcon } from '../ui'

const fields = [
  { name: 'nome', label: 'Nome completo', type: 'text', autoComplete: 'name' },
  { name: 'telefone', label: 'WhatsApp', type: 'tel', autoComplete: 'tel-national' },
  { name: 'email', label: 'E-mail', type: 'email', autoComplete: 'email' },
  { name: 'cidade', label: 'Cidade / UF', type: 'text', autoComplete: 'off' },
  { name: 'capital', label: 'Capital disponível', options: ['Até R$ 40 mil', 'R$ 40 a 60 mil', 'Acima de R$ 60 mil'] },
  { name: 'inicio', label: 'Quando pretende iniciar?', options: ['Imediatamente', 'Em até 3 meses', 'Em até 6 meses', 'Estou pesquisando'] },
] as const

type Field = typeof fields[number]['name']

function validate(field: Field, value: string) {
  if (!value) return 'Preencha este campo.'
  if (field === 'nome' && !/\p{L}.+\s+\p{L}/u.test(value)) return 'Informe seu nome completo.'
  if (field === 'telefone' && !/^[1-9]\d\d{8,9}$/.test(value.replace(/\D/g, ''))) return 'Informe um telefone com DDD.'
  if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Informe um e-mail válido.'
  if (field === 'cidade' && (!/\p{L}{2}/u.test(value) || value.length < 4)) return 'Informe sua cidade e UF.'
}

export default function Lead() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const values = new FormData(form)
    const nextErrors: Partial<Record<Field, string>> = {}
    const lines = fields.map(({ name, label }) => {
      const value = String(values.get(name) ?? '').trim()
      const error = validate(name, value)
      if (error) nextErrors[name] = error
      return label + ': ' + value.replace(/[\r\n]+/g, ' ')
    })
    setErrors(nextErrors)
    const invalid = fields.find(({ name }) => nextErrors[name])
    if (invalid) {
      requestAnimationFrame(() => (form.elements.namedItem(invalid.name) as HTMLElement | null)?.focus())
      return
    }
    window.location.assign(whatsapp('Olá! Gostaria de conhecer a franquia CVEL’LIMP.\n\n' + lines.join('\n')))
  }
  return <section id="contato" className="relative isolate overflow-hidden bg-linear-to-r from-navy-deep to-blue text-white">
    <Photo src="franchise/captacao" className="absolute inset-0 -z-20 hidden size-full object-[left_68%] md:block"/>
    <div className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-1/2 bg-linear-to-b from-navy-deep/85 via-navy-deep/10 to-transparent md:block" />
    <div className={container + ' ' + spacing + ' grid items-start gap-7 md:grid-cols-[.75fr_1fr] xl:gap-12'}>
      <h2 className={heading + ' max-w-[15ch]'}>Leve a <br className="hidden md:block" />CVEL’LIMP <br className="hidden md:block" />para <span className="text-cyan">sua cidade.</span></h2>
      <form noValidate onSubmit={submit} className="grid gap-x-4 gap-y-4 rounded-[20px] bg-white p-5 text-ink lg:grid-cols-2 lg:p-7" aria-describedby="aviso-whatsapp">
        {fields.map(field => {
          const error = errors[field.name]
          const attributes = {
            id: 'lead-' + field.name,
            name: field.name,
            required: true,
            'aria-invalid': error ? true : undefined,
            'aria-describedby': error ? 'erro-' + field.name : undefined,
            className: 'mt-1 h-12 w-full min-w-0 rounded-[10px] border bg-ice px-3 text-base ' + (error ? 'border-red-700' : 'border-[#97a9c2]'),
          }
          return <div key={field.name} className="min-w-0">
            <label htmlFor={attributes.id} className="block text-sm font-bold">{field.label}</label>
            {'options' in field ? <select {...attributes} defaultValue=""><option value="" disabled>Selecione</option>{field.options.map(option => <option key={option}>{option}</option>)}</select>
              : <input {...attributes} type={field.type} autoComplete={field.autoComplete} maxLength={field.type === 'tel' ? 22 : 120} />}
            {error && <p id={'erro-' + field.name} role="alert" className="mt-1 text-sm text-red-800">{error}</p>}
          </div>
        })}
        <p id="aviso-whatsapp" className="text-sm leading-relaxed text-body lg:col-span-2">Ao continuar, você abrirá o WhatsApp com seus dados preenchidos para conversar com a equipe de expansão. Revise e envie a mensagem por lá.</p>
        <button type="submit" disabled={!ready} className={button + ' w-full cursor-pointer disabled:cursor-default lg:col-span-2'}><WhatsAppIcon />Enviar pelo WhatsApp</button>
      </form>
    </div>
  </section>
}
