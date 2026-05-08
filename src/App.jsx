import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import About from "./pages/About"
import Programs from "./pages/Programs"
import Gallery from "./pages/Gallery"
import Articles from "./pages/Articles"
import ArticleDetail from "./pages/ArticleDetail"
import RegistrationCatalog from "./pages/RegistrationCatalog"
import Registration from "./pages/Registration"
import Absensi from "./pages/Absensi"
import Tugas from "./pages/Tugas"
import Admin from "./pages/Admin"

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tentang" element={<About />} />
          <Route path="/program" element={<Programs />} />
          <Route path="/galeri" element={<Gallery />} />
          <Route path="/artikel" element={<Articles />} />
          <Route path="/artikel/:slug" element={<ArticleDetail />} />
          <Route path="/katalog-pendaftaran" element={<RegistrationCatalog />} />
          <Route path="/daftar" element={<Registration />} />
          <Route path="/absen" element={<Absensi />} />
          <Route path="/tugas" element={<Tugas />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
