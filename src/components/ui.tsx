import type { ComponentProps } from 'react'

export const container = 'mx-auto w-full max-w-[1392px] px-4 min-[360px]:px-5 md:px-6 lg:px-8 xl:px-14'
export const spacing = 'py-11 md:py-14 xl:py-[68px]'
export const heading = 'text-[clamp(1.85rem,4vw,3.375rem)] leading-[1.08] font-extrabold tracking-[-0.042em]'
export const body = 'text-base leading-[1.55] md:text-lg xl:text-[19px]'
export const button = 'inline-flex min-h-13 items-center justify-center gap-3 rounded-[10px] bg-linear-to-r from-[#0647b7] to-blue px-5 py-3 text-center font-extrabold text-white transition hover:brightness-110 active:scale-[.98] sm:px-7 md:text-lg'

export function Photo({ src, alt = '', className = '', ...props }: ComponentProps<'img'> & {src: string}) {
  return <img src={'/images/' + src + '.webp'} alt={alt} className={'block w-full object-cover ' + className} loading="lazy" decoding="async" {...props} />
}

export function WhatsAppIcon({ className = 'size-7' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M16 3.5a12.4 12.4 0 0 0-10.8 18.6L3.5 28.5l6.6-1.7A12.4 12.4 0 1 0 16 3.5Z" stroke="currentColor" strokeWidth="2"/>
    <path d="M11.4 9.8c-.5-.1-1 .1-1.3.5-.9 1-1.4 2.7-.3 4.7 1.7 3.2 4.5 5.5 8.1 6.7 2.1.7 3.8.1 4.4-1.2.4-.7.6-1.5.1-1.8l-3-1.5c-.4-.2-.7-.1-.9.2l-1 1.2c-.2.2-.4.2-.8 0-2-1-3.1-2-4.1-3.7-.2-.4 0-.6.3-.9l.6-.8c.2-.3.1-.5 0-.8l-1.2-2.3c-.2-.3-.5-.3-.9-.3Z" fill="currentColor"/>
  </svg>
}
