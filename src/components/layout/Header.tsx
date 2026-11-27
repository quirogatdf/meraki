import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navItems, site } from '../../content/site'
import { cn } from '../../lib/cn'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        isScrolled
          ? 'border-b border-cream/10 bg-ink/90 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <a
          href="#home"
          className="flex flex-col leading-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <span className="font-display text-2xl tracking-wide text-cream">
            {site.shortName}
          </span>
          <span className="mt-1 text-[9px] uppercase tracking-[0.34em] text-gold">
            Annen Muñoz
          </span>
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="group relative text-[11px] font-medium uppercase tracking-[0.22em] text-cream/75 transition-colors hover:text-gold focus-visible:text-gold focus-visible:outline-none"
              >
                {item.label}
                <span className="absolute -bottom-2 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsOpen((open) => !open)}
          className="inline-flex size-11 items-center justify-center border border-cream/20 text-cream transition-colors hover:border-gold hover:text-gold focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold lg:hidden"
        >
          {isOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </button>
      </nav>

      {isOpen && (
        <div
          id="mobile-nav"
          className="border-t border-cream/10 bg-ink/95 backdrop-blur-lg lg:hidden"
        >
          <ul className="mx-auto flex max-w-7xl flex-col px-5 py-6 sm:px-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block border-b border-cream/10 py-4 font-display text-2xl tracking-wide text-cream/90 transition-colors hover:text-gold"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
