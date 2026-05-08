"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const galleryImages = [
    {
      id: 1,
      src: "/placeholder.svg?height=400&width=600",
      title: "Greenhouse Hidroponik",
      category: "Fasilitas",
      description: "Greenhouse modern dengan sistem hidroponik NFT",
    },
    {
      id: 2,
      src: "/placeholder.svg?height=400&width=600",
      title: "Workshop Pembuatan Nutrisi",
      category: "Kegiatan",
      description: "Siswa belajar membuat larutan nutrisi hidroponik",
    },
    {
      id: 3,
      src: "/placeholder.svg?height=400&width=600",
      title: "Urban Farming Project",
      category: "Proyek",
      description: "Implementasi vertical farming di area sekolah",
    },
    {
      id: 4,
      src: "/placeholder.svg?height=400&width=600",
      title: "Kompetisi Nasional",
      category: "Prestasi",
      description: "Tim Pertanian Milenial meraih juara 1 nasional",
    },
    {
      id: 5,
      src: "/placeholder.svg?height=400&width=600",
      title: "Smart Agriculture Lab",
      category: "Fasilitas",
      description: "Laboratorium dengan teknologi IoT dan sensor",
    },
    {
      id: 6,
      src: "/placeholder.svg?height=400&width=600",
      title: "Panen Perdana",
      category: "Kegiatan",
      description: "Momen panen sayuran hidroponik pertama",
    },
    {
      id: 7,
      src: "/placeholder.svg?height=400&width=600",
      title: "Aquaponik System",
      category: "Proyek",
      description: "Sistem aquaponik dengan budidaya ikan lele",
    },
    {
      id: 8,
      src: "/placeholder.svg?height=400&width=600",
      title: "Field Trip Agro Park",
      category: "Kegiatan",
      description: "Kunjungan edukasi ke Agro Techno Park",
    },
    {
      id: 9,
      src: "/placeholder.svg?height=400&width=600",
      title: "Rooftop Garden",
      category: "Fasilitas",
      description: "Kebun atap dengan berbagai tanaman organik",
    },
  ]

  const categories = ["Semua", "Fasilitas", "Kegiatan", "Proyek", "Prestasi"]
  const [activeCategory, setActiveCategory] = useState("Semua")

  const filteredImages =
    activeCategory === "Semua" ? galleryImages : galleryImages.filter((img) => img.category === activeCategory)

  const openModal = (image, index) => {
    setSelectedImage(image)
    setCurrentIndex(index)
  }

  const closeModal = () => {
    setSelectedImage(null)
  }

  const nextImage = () => {
    const nextIndex = (currentIndex + 1) % filteredImages.length
    setSelectedImage(filteredImages[nextIndex])
    setCurrentIndex(nextIndex)
  }

  const prevImage = () => {
    const prevIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length
    setSelectedImage(filteredImages[prevIndex])
    setCurrentIndex(prevIndex)
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-green-50 section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              Galeri Kegiatan
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              Dokumentasi perjalanan dan pencapaian Ekstrakurikuler Pertanian Milenial
            </motion.p>
          </div>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="bg-white py-8">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-colors duration-200 ${
                  activeCategory === category
                    ? "bg-primary-500 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-primary-100 hover:text-primary-600"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="group cursor-pointer"
                  onClick={() => openModal(image, index)}
                >
                  <div className="card p-0 overflow-hidden hover:shadow-xl transition-shadow duration-300">
                    <div className="relative overflow-hidden">
                      <img
                        src={image.src || "/placeholder.svg"}
                        alt={image.title}
                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                        <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <span className="text-sm font-medium">Klik untuk memperbesar</span>
                        </div>
                      </div>
                      <div className="absolute top-4 right-4">
                        <span className="bg-primary-500 text-white text-xs px-2 py-1 rounded-full">
                          {image.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{image.title}</h3>
                      <p className="text-gray-600 text-sm">{image.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
              >
                <X className="h-8 w-8" />
              </button>

              {/* Navigation Buttons */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors bg-black bg-opacity-50 rounded-full p-2"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors bg-black bg-opacity-50 rounded-full p-2"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              {/* Image */}
              <img
                src={selectedImage.src || "/placeholder.svg"}
                alt={selectedImage.title}
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
              />

              {/* Image Info */}
              <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-75 text-white p-4 rounded-b-lg">
                <h3 className="text-lg font-semibold mb-1">{selectedImage.title}</h3>
                <p className="text-sm text-gray-300">{selectedImage.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Gallery
