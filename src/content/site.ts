export type NavItem = {
  label: string
  href: string
}

export const navItems: NavItem[] = [
  { label: 'HOME', href: '#home' },
  { label: 'ENSEÑANZAS', href: '#ensenanzas' },
  { label: 'TRAYECTORIA', href: '#trayectoria' },
  { label: 'GALERIA', href: '#galeria' },
  { label: 'CONTACTO', href: '#contacto' },
]

export const site = {
  name: 'Micaela Annen Muñoz',
  shortName: 'Micaela',
  eyebrow: 'Bienvenida',
  title: 'Micaela Annen Muñoz',
  description: 'Un espacio para compartir lo que me mueve.',
  primaryCta: 'Conocé mi trayectoria',
  secondaryCta: 'Contacto',
  scrollHint: 'Deslizá para explorar',
}
