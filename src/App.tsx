import { useEffect } from 'react'
import { Navbar } from './components/Navbar'
import { CommandPalette } from './components/CommandPalette'
import { installSpotlight } from './lib/spotlight'
import { ClickSpark } from './components/ui/ClickSpark'
import { Hero } from './components/Hero'
import { Pathways } from './components/Pathways'
import { Cases } from './components/Cases'
import { About } from './components/About'
import { Products } from './components/Products'
import { Services } from './components/Services'
import { Writes } from './components/Writes'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  useEffect(() => installSpotlight(), [])
  return (
    <div className="relative">
      <ClickSpark />
      <Navbar />
      <CommandPalette />
      <main>
        <Hero />
        <Pathways />
        <About />
        <Products />
        <Services />
        <Cases />
        <Writes />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
