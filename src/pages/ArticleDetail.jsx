"use client"

import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Calendar, User, Tag, ArrowLeft, Facebook, Twitter, Copy, Check } from "lucide-react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

const ArticleDetail = () => {
  const { slug } = useParams()
  const [article, setArticle] = useState(null)
  const [relatedArticles, setRelatedArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  // Mock article data (in real implementation, this would come from Netlify CMS)
  const mockArticle = {
    id: 1,
    title: "Panduan Lengkap Memulai Hidroponik untuk Pemula",
    slug: "panduan-hidroponik-pemula",
    excerpt: "Pelajari dasar-dasar hidroponik dari persiapan alat hingga perawatan tanaman untuk hasil optimal.",
    content: `# Panduan Lengkap Memulai Hidroponik untuk Pemula

Hidroponik adalah metode bercocok tanam tanpa menggunakan tanah sebagai media tanam. Sebagai gantinya, akar tanaman akan mendapatkan nutrisi dari larutan air yang kaya akan mineral dan unsur hara yang dibutuhkan tanaman.

## Mengapa Memilih Hidroponik?

Hidroponik memiliki banyak keunggulan dibandingkan dengan metode bercocok tanam konvensional:

- **Hemat Air**: Sistem hidroponik menggunakan air 90% lebih sedikit dibandingkan pertanian konvensional
- **Pertumbuhan Lebih Cepat**: Tanaman tumbuh 30-50% lebih cepat karena mendapat nutrisi optimal
- **Hasil Panen Lebih Besar**: Produktivitas dapat meningkat hingga 3-10 kali lipat
- **Bebas Pestisida**: Risiko hama dan penyakit lebih rendah
- **Dapat Dilakukan Dimana Saja**: Tidak memerlukan lahan yang luas

## Alat dan Bahan yang Dibutuhkan

### Peralatan Dasar:
1. **Reservoir** - Wadah untuk menampung larutan nutrisi
2. **Pompa Air** - Untuk mengalirkan larutan nutrisi
3. **Selang dan Fitting** - Sistem distribusi air
4. **Net Pot** - Wadah untuk tanaman
5. **Growing Medium** - Media tanam seperti rockwool, perlite, atau hidroton
6. **pH Meter** - Untuk mengukur tingkat keasaman
7. **TDS Meter** - Untuk mengukur konsentrasi nutrisi

### Bahan Nutrisi:
- Nutrisi AB Mix (A dan B)
- pH Up dan pH Down
- Air bersih (sebaiknya air RO atau air suling)

## Langkah-langkah Memulai

### 1. Persiapan Sistem
Siapkan sistem hidroponik sesuai dengan jenis yang dipilih. Untuk pemula, disarankan menggunakan sistem **Deep Water Culture (DWC)** karena lebih sederhana.

### 2. Persiapan Larutan Nutrisi
- Campurkan nutrisi A dan B sesuai dengan dosis yang dianjurkan
- Atur pH larutan antara 5.5-6.5
- Pastikan TDS/EC sesuai dengan kebutuhan tanaman

### 3. Penanaman Bibit
- Gunakan bibit yang sudah berumur 2-3 minggu
- Pindahkan bibit ke net pot dengan hati-hati
- Pastikan akar menyentuh larutan nutrisi

### 4. Perawatan Rutin
- Cek pH dan TDS setiap hari
- Ganti larutan nutrisi setiap 1-2 minggu
- Pantau pertumbuhan tanaman secara berkala

## Tips Sukses untuk Pemula

> **Pro Tip**: Mulailah dengan tanaman yang mudah seperti selada, kangkung, atau bayam sebelum mencoba tanaman yang lebih kompleks.

### Pencahayaan
Pastikan tanaman mendapat cahaya yang cukup. Jika menanam di dalam ruangan, gunakan **LED grow light** dengan spektrum yang sesuai.

### Sirkulasi Udara
Sirkulasi udara yang baik sangat penting untuk mencegah jamur dan penyakit. Gunakan kipas kecil untuk menjaga aliran udara.

### Monitoring Rutin
- **pH**: Cek setiap hari, idealnya 5.5-6.5
- **TDS/EC**: Pantau konsentrasi nutrisi
- **Suhu Air**: Jaga suhu air antara 18-22°C
- **Kebersihan**: Bersihkan sistem secara berkala

## Troubleshooting Masalah Umum

### Daun Menguning
- **Penyebab**: Kekurangan nitrogen atau pH terlalu tinggi
- **Solusi**: Tambah nutrisi atau turunkan pH

### Pertumbuhan Lambat
- **Penyebab**: Kurang cahaya atau nutrisi tidak seimbang
- **Solusi**: Tambah pencahayaan atau sesuaikan nutrisi

### Akar Busuk
- **Penyebab**: Suhu air terlalu tinggi atau kurang oksigen
- **Solusi**: Turunkan suhu air dan tambah aerasi

## Kesimpulan

Hidroponik adalah metode bercocok tanam yang sangat menjanjikan untuk masa depan. Dengan mengikuti panduan ini, Anda sudah bisa memulai perjalanan menjadi petani hidroponik yang sukses.

Ingat, kunci sukses dalam hidroponik adalah **konsistensi** dalam perawatan dan **kesabaran** dalam belajar. Jangan takut untuk bereksperimen dan terus belajar dari pengalaman.

---

*Artikel ini ditulis berdasarkan pengalaman praktis tim Pertanian Milenial. Untuk pertanyaan lebih lanjut, silakan hubungi kami melalui media sosial atau email.*`,
    author: "Admin Pertanian Milenial",
    date: "2024-01-15",
    category: "Tutorial",
    tags: ["hidroponik", "pemula", "tutorial"],
    image: "/placeholder.svg?height=400&width=800",
    featured: true,
  }

  const mockRelatedArticles = [
    {
      id: 2,
      title: "Tips Sukses Urban Farming di Lahan Sempit",
      slug: "tips-urban-farming-lahan-sempit",
      image: "/placeholder.svg?height=200&width=300",
      date: "2023-12-28",
      category: "Tutorial",
    },
    {
      id: 3,
      title: "Workshop Nutrisi Hidroponik: Resep Sukses Tanaman Sehat",
      slug: "workshop-nutrisi-hidroponik",
      image: "/placeholder.svg?height=200&width=300",
      date: "2023-12-15",
      category: "Tutorial",
    },
  ]

  useEffect(() => {
    // Simulate loading from Netlify CMS
    setTimeout(() => {
      setArticle(mockArticle)
      setRelatedArticles(mockRelatedArticles)
      setLoading(false)
    }, 1000)
  }, [slug])

  const shareUrl = window.location.href
  const shareTitle = article?.title || ""

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy: ", err)
    }
  }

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

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Artikel Tidak Ditemukan</h1>
          <p className="text-gray-600 mb-8">Artikel yang Anda cari tidak tersedia.</p>
          <Link to="/artikel" className="btn-primary">
            Kembali ke Artikel
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Back Button */}
      <section className="bg-white py-4 border-b border-gray-100">
        <div className="container-custom">
          <Link
            to="/artikel"
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Artikel
          </Link>
        </div>
      </section>

      {/* Article Header */}
      <section className="bg-gradient-to-br from-primary-50 to-green-50 section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
              <div className="flex items-center justify-center gap-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {new Date(article.date).toLocaleDateString("id-ID", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  {article.author}
                </div>
                <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-xs font-medium">
                  {article.category}
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">{article.title}</h1>

              <p className="text-xl text-gray-600 mb-8">{article.excerpt}</p>

              <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 text-sm text-primary-600 bg-primary-50 px-3 py-1 rounded-full"
                  >
                    <Tag className="h-3 w-3" />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Share Buttons */}
              <div className="flex items-center justify-center gap-4">
                <span className="text-gray-600 font-medium">Bagikan:</span>
                <div className="flex gap-2">
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Facebook className="h-4 w-4" />
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                  </a>
                  <button
                    onClick={copyToClipboard}
                    className="p-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <img
                src={article.image || "/placeholder.svg"}
                alt={article.title}
                className="w-full h-64 md:h-96 object-cover rounded-xl shadow-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-strong:text-gray-900 prose-blockquote:border-primary-500 prose-blockquote:bg-primary-50 prose-blockquote:p-4 prose-blockquote:rounded-lg prose-code:bg-gray-100 prose-code:px-2 prose-code:py-1 prose-code:rounded prose-pre:bg-gray-900 prose-pre:text-gray-100"
            >
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.content}</ReactMarkdown>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Artikel Terkait</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedArticles.map((relatedArticle, index) => (
                  <motion.article
                    key={relatedArticle.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="card p-0 overflow-hidden hover:shadow-lg transition-shadow duration-300"
                  >
                    <img
                      src={relatedArticle.image || "/placeholder.svg"}
                      alt={relatedArticle.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6">
                      <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {new Date(relatedArticle.date).toLocaleDateString("id-ID")}
                        </div>
                        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                          {relatedArticle.category}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 hover:text-primary-600 transition-colors">
                        <Link to={`/artikel/${relatedArticle.slug}`}>{relatedArticle.title}</Link>
                      </h3>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

export default ArticleDetail
