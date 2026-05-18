import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import FloatingActions from './components/layout/FloatingActions'
import ScrollToTop from './components/shared/ScrollToTop'

// Pages
import Home from './pages/Home'
import About from './pages/About'
import TourPackages from './pages/TourPackages'
import DiscoverMaharashtra from './pages/DiscoverMaharashtra'
import IncredibleIndia from './pages/IncredibleIndia'
import GlobalGateways from './pages/GlobalGateways'
import CustomizedTours from './pages/CustomizedTours'
import CorporateTravel from './pages/CorporateTravel'
import Gallery from './pages/Gallery'
import FAQ from './pages/FAQ'
import Contact from './pages/Contact'

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-[var(--color-background)] text-slate-900 font-sans">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/packages" element={<TourPackages />} />
            <Route path="/maharashtra" element={<DiscoverMaharashtra />} />
            <Route path="/incredible-india" element={<IncredibleIndia />} />
            <Route path="/global" element={<GlobalGateways />} />
            <Route path="/customized-tours" element={<CustomizedTours />} />
            <Route path="/corporate" element={<CorporateTravel />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <FloatingActions />
      </div>
    </Router>
  )
}

export default App
