"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Search, Calendar, User, Tag, ArrowRight } from "lucide-react"

const Articles = () => {
  const [articles, setArticles] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("Semua")
  const [loading, setLoading] = useState(true)

  // Mock articles data (in real implementation, this would come from Netlify CMS)
  const mockArticles = [
    {
      id: 1,
      title: "Panduan Lengkap Memulai Hidroponik untuk Pemula",
      slug: "panduan-hidroponik-pemula",
      excerpt: "Pelajari dasar-dasar hidroponik dari persiapan alat hingga perawatan tanaman untuk hasil optimal.",
      content: "Konten artikel lengkap...",
      author: "Admin Pertanian Milenial",
      date: "2024-01-15",
      category: "Tutorial",
      tags: ["hidroponik", "pemula", "tutorial"],
      image: "/placeholder.svg?height=300&width=500",
      featured: true,
    },
    {
      id: 2,
      title: "Inovasi Smart Farming dengan IoT di Sekolah",
      slug: "smart-farming-iot-sekolah",
      excerpt: "Bagaimana teknologi IoT mengubah cara kita bercocok tanam di lingkungan sekolah.",
      content: "Konten artikel lengkap...",
      author: "Tim Teknologi",
      date: "2024-01-10",
      category: "Teknologi",
      tags: ["iot", "smart farming", "teknologi"],
      image: "/placeholder.svg?height=300&width=500",
      featured: false,
    },
    {
      id: 3,
      title: "Prestasi Gemilang di Kompetisi Pertanian Nasional 2024",
      slug: "prestasi-kompetisi-nasional-2024",
      excerpt: "Tim Pertanian Milenial meraih juara 1 dalam kompetisi inovasi pertanian tingkat nasional.",
      content: "Konten artikel lengkap...",
      author: "Humas Ekskul",
      date: "2024-01-05",
      category: "Berita",
      tags: ["prestasi", "kompetisi", "nasional"],
      image: "/placeholder.svg?height=300&width=500",
      featured: true,
    },
    {
      id: 4,
      title: "Tips Sukses Urban Farming di Lahan Sempit",
      slug: "tips-urban-farming-lahan-sempit",
      excerpt: "Strategi efektif untuk memaksimalkan hasil panen di area terbatas dengan teknik urban farming.",
      content: "Konten artikel lengkap...",
      author: "Pembina Ekskul",
      date: "2023-12-28",
      category: "Tutorial",
      tags: ["urban farming", "tips", "lahan sempit"],
      image: "/placeholder.svg?height=300&width=500",
      featured: false,
    },
    {
      id: 5,
      title: "Aquaponik: Solusi Berkelanjutan untuk Pertanian Masa Depan",
      slug: "aquaponik-solusi-berkelanjutan",
      excerpt: "Mengenal sistem aquaponik sebagai metode pertanian ramah lingkungan dan berkelanjutan.",
      content: "Konten artikel lengkap...",
      author: "Tim Penelitian",
      date: "2023-12-20",
      category: "Edukasi",
      tags: ["aquaponik", "berkelanjutan", "ramah lingkungan"],
      image: "/placeholder.svg?height=300&width=500",
      featured: false,
    },
    {
      id: 6,
      title: "Workshop Nutrisi Hidroponik: Resep Sukses Tanaman Sehat",
      slug: "workshop-nutrisi-hidroponik",
      excerpt: "Panduan membuat larutan nutrisi yang tepat untuk berbagai jenis tanaman hidroponik.",
      content: "Konten artikel lengkap...",
      author: "Ahli Nutrisi",
      date: "2023-12-15",
      category: "Tutorial",
      tags: ["nutrisi", "hidroponik", "workshop"],
      image: "/placeholder.svg?height=300&width=500",
      featured: false,
    },
  ]

  const categories = ["Semua", "Tutorial", "Teknologi", "Berita", "Edukasi"]

  useEffect(() => {
    // Simulate loading from Netlify CMS
    setTimeout(() => {
      setArticles(mockArticles)
      setLoading(false)
    }, 1000)
  }, [])

  const filteredArticles = articles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === "Semua" || article.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const featuredArticles = articles.filter((article) => article.featured)
  const regularArticles = filteredArticles.filter((article) => !article.featured)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat artikel...</p>
        </div>
      </div>
    )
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
              Artikel & Berita
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              Temukan artikel edukatif, tips praktis, dan berita terbaru seputar pertanian modern
            </motion.p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="bg-white py-8 border-b border-gray-100">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Cari artikel..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                    selectedCategory === category
                      ? "bg-primary-500 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-primary-100 hover:text-primary-600"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && searchTerm === "" && selectedCategory === "Semua" && (
        <section className="section-padding bg-white">
          <div className="container-custom">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Artikel Unggulan</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredArticles.map((article, index) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card p-0 overflow-hidden hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="relative">
                    <img
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary-500 text-white text-xs px-2 py-1 rounded-full">Unggulan</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {new Date(article.date).toLocaleDateString("id-ID")}
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        {article.author}
                      </div>
                      <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">{article.category}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3 hover:text-primary-600 transition-colors">
                      <Link to={`/artikel/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">{article.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {article.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 text-xs text-primary-600 bg-primary-50 px-2 py-1 rounded"
                          >
                            <Tag className="h-3 w-3" />
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link
                        to={`/artikel/${article.slug}`}
                        className="text-primary-600 hover:text-primary-700 font-medium text-sm inline-flex items-center gap-1"
                      >
                        Baca Selengkapnya
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Regular Articles */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              {searchTerm || selectedCategory !== "Semua" ? "Hasil Pencarian" : "Semua Artikel"}
            </h2>
            <span className="text-gray-600">{filteredArticles.length} artikel ditemukan</span>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Tidak ada artikel ditemukan</h3>
              <p className="text-gray-600">Coba ubah kata kunci pencarian atau pilih kategori lain</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularArticles.map((article, index) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card p-0 overflow-hidden hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="relative">
                    <img
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <span className="bg-white text-gray-700 text-xs px-2 py-1 rounded-full shadow">
                        {article.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {new Date(article.date).toLocaleDateString("id-ID")}
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        {article.author}
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 hover:text-primary-600 transition-colors">
                      <Link to={`/artikel/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">{article.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {article.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 text-xs text-primary-600 bg-primary-50 px-2 py-1 rounded"
                          >
                            <Tag className="h-3 w-3" />
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link
                        to={`/artikel/${article.slug}`}
                        className="text-primary-600 hover:text-primary-700 font-medium text-sm inline-flex items-center gap-1"
                      >
                        Baca
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Articles
