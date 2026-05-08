import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Clients from './components/Clients'
import Features from './components/Features'
import Stats from './components/Stats'
import Benefits from './components/Benefits'
import Blog from './components/Blog'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Clients />
        <Features />
        <Stats />
        <Benefits />
        <Blog />
      </main>
      <Footer />
    </div>
  )
}
