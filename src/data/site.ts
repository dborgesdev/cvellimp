export const phone = '5545998264154'
export const instagram = 'https://www.instagram.com/cvel_limp/'
export const email = 'cvellimp@gmail.com'
export const site = 'https://cvellimp.com.br'
export const whatsapp = (message: string) => 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message)
export const rental = 'Olá! Gostaria de informações sobre a locação de uma máquina da CVEL’LIMP.'
export const franchise = 'Olá! Gostaria de conhecer o modelo de franquia CVEL’LIMP e a disponibilidade para minha cidade.'
export const metadata = {
  '/': {
    title: 'Locação de máquinas de limpeza em Cascavel | CVEL’LIMP',
    description: 'Alugue máquinas extratoras e lavadoras de alta pressão com a CVEL’LIMP em Cascavel, PR. Consulte a disponibilidade e as condições pelo WhatsApp.',
    image: '/images/og/home.webp',
  },
  '/franquia': {
    title: 'Seja franqueado CVEL’LIMP | Locação de máquinas de limpeza',
    description: 'Conheça o modelo de franquia CVEL’LIMP, baseado na locação de máquinas de limpeza, operação Home Based, treinamento e suporte. Converse com a equipe de expansão.',
    image: '/images/og/franquia.webp',
  },
}
export type Route = keyof typeof metadata
export const schema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'CVEL’LIMP',
  url: site,
  telephone: '+55 45 99826-4154',
  email,
  sameAs: [instagram],
  areaServed: { '@type': 'City', name: 'Cascavel' },
}
