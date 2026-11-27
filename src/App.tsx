import { Header } from './components/layout/Header'
import { Hero } from './components/sections/Hero'

export default function App() {
  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
      >
        Saltar al contenido
      </a>
      <Header />
      <main>
        <Hero />
      </main>
    </>
  )
}
