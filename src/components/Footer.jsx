import { Link } from "react-router-dom"
import { Sprout, Mail, Phone, MapPin, Instagram, Youtube } from "lucide-react"

const Footer = () => {
  return (
    <footer className="bg-emerald-950 text-white border-t border-emerald-900">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="md:col-span-5 lg:col-span-4">
            <Link to="/" className="flex items-center space-x-3 mb-6 group">
              <div className="bg-gradient-to-br from-primary-400 to-primary-600 p-2 rounded-xl shadow-lg">
                <img src="/logo.ico" alt="Logo MAN 3 Jember" className="h-8 w-8 object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white leading-tight">Pertanian Milenial</span>
                <span className="text-sm font-bold text-primary-400 tracking-widest uppercase mt-1">MAN 3 Jember</span>
              </div>
            </Link>
            <p className="text-emerald-100/70 mb-8 max-w-md leading-relaxed">
              Ekstrakurikuler MAN 3 Jember yang berfokus pada edukasi pertanian modern seperti hidroponik, urban farming, dan
              teknologi digital untuk menciptakan generasi petani masa depan yang tangguh dan inovatif. Berdiri sejak 2022.
            </p>
            <div className="flex space-x-5">
              <a href="#" className="bg-emerald-900/50 p-3 rounded-full text-emerald-300 hover:text-white hover:bg-primary-600 hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-300">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-emerald-900/50 p-3 rounded-full text-emerald-300 hover:text-white hover:bg-primary-600 hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-300">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 lg:col-span-3 lg:col-start-6">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center">
              <span className="bg-primary-500 w-2 h-2 rounded-full mr-3"></span>
              Menu Utama
            </h3>
            <ul className="space-y-4">
              {['Tentang Kami', 'Program', 'Galeri', 'Artikel', 'Pendaftaran', 'Kumpul Tugas'].map((item, index) => {
                const paths = ['/tentang', '/program', '/galeri', '/artikel', '/katalog-pendaftaran', '/tugas'];
                return (
                  <li key={item}>
                    <Link
                      to={paths[index]}
                      className="text-emerald-100/70 hover:text-primary-400 transition-colors duration-200 flex items-center group"
                    >
                      <span className="w-0 h-0.5 bg-primary-500 mr-0 transition-all duration-300 group-hover:w-3 group-hover:mr-2"></span>
                      {item}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 lg:col-span-4">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center">
              <span className="bg-primary-500 w-2 h-2 rounded-full mr-3"></span>
              Hubungi Kami
            </h3>
            <ul className="space-y-5">
              <li className="flex items-start">
                <div className="bg-emerald-900/50 p-2.5 rounded-lg mt-1 mr-4">
                  <MapPin className="h-5 w-5 text-primary-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Lokasi</h4>
                  <span className="text-emerald-100/70 text-sm leading-relaxed">MAN 3 Jember<br />Jombang, Jember, Jawa Timur</span>
                </div>
              </li>
              <li className="flex items-start">
                <div className="bg-emerald-900/50 p-2.5 rounded-lg mt-1 mr-4">
                  <Phone className="h-5 w-5 text-primary-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Telepon</h4>
                  <span className="text-emerald-100/70 text-sm leading-relaxed">Belum Tersedia</span>
                </div>
              </li>
              <li className="flex items-start">
                <div className="bg-emerald-900/50 p-2.5 rounded-lg mt-1 mr-4">
                  <Mail className="h-5 w-5 text-primary-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Email</h4>
                  <span className="text-emerald-100/70 text-sm leading-relaxed">info@man3jember.sch.id</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-emerald-900/50 mt-16 pt-8 text-center flex flex-col md:flex-row justify-between items-center">
          <p className="text-emerald-100/50 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} Pertanian Milenial. Semua hak cipta dilindungi.
          </p>
          <div className="flex space-x-6 text-sm text-emerald-100/50">
            <a href="#" className="hover:text-primary-400 transition-colors">Kebijakan Privasi</a>
            <a href="#" className="hover:text-primary-400 transition-colors">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
