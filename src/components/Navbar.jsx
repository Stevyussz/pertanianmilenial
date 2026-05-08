"use client"

import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { Menu, X, Sprout } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const navigation = [
    { name: "Beranda", href: "/" },
    { name: "Tentang", href: "/tentang" },
    { name: "Program", href: "/program" },
    { name: "Galeri", href: "/galeri" },
    { name: "Artikel", href: "/artikel" },
    { name: "Pendaftaran", href: "/katalog-pendaftaran" },
    { name: "Absen Online", href: "/absen" },
    { name: "Kumpul Tugas", href: "/tugas" },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <nav className="glass-nav sticky top-0 z-50 transition-all duration-300">
      <div className="container-custom">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group w-auto md:w-1/4">
            <div className="bg-gradient-to-br from-primary-400 to-primary-600 p-2 rounded-xl shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:-translate-y-0.5">
              <img src="/logo.ico" alt="Logo MAN 3 Jember" className="h-8 w-8 object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gray-900 leading-none">Pertanian Milenial</span>
              <span className="text-xs font-bold text-primary-600 uppercase tracking-widest mt-1">MAN 3 Jember</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-center space-x-1 flex-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${isActive(item.href)
                  ? "bg-primary-50 text-primary-600"
                  : "text-gray-600 hover:text-primary-600 hover:bg-gray-50"
                  }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center justify-end w-auto md:w-1/4">
            <Link to="/daftar" className="btn-primary text-sm shadow-primary-500/30">
              Gabung Sekarang
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-gray-600 hover:text-primary-600 hover:bg-gray-50 focus:outline-none transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-gray-100 overflow-hidden bg-white/95 backdrop-blur-md"
            >
              <div className="py-4 px-2 space-y-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-3 text-base font-medium rounded-xl transition-colors duration-200 ${isActive(item.href)
                      ? "text-primary-600 bg-primary-50"
                      : "text-gray-600 hover:text-primary-600 hover:bg-gray-50"
                      }`}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="px-4 pt-4 pb-2">
                  <Link
                    to="/daftar"
                    onClick={() => setIsOpen(false)}
                    className="btn-primary w-full justify-center text-base py-3 shadow-primary-500/30"
                  >
                    Gabung Sekarang
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}

export default Navbar
