"use client"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, Clock, CheckCircle, AlertCircle, Phone, Mail } from "lucide-react"

const RegistrationCatalog = () => {
  const benefits = [
    "Belajar teknologi pertanian terdepan",
    "Akses ke greenhouse dan laboratorium modern",
    "Bimbingan dari pembina berpengalaman",
    "Kesempatan mengikuti kompetisi nasional",
    "Sertifikat keahlian pertanian modern",
    "Jaringan komunitas petani muda",
  ]

  const schedule = [
    { day: "Senin", time: "15:30-17:00", activity: "Hidroponik Modern" },
    { day: "Selasa", time: "15:30-17:00", activity: "Urban Farming" },
    { day: "Rabu", time: "15:30-17:00", activity: "Hidroponik Modern" },
    { day: "Kamis", time: "15:30-17:00", activity: "Urban Farming" },
    { day: "Jumat", time: "15:30-17:30", activity: "Smart Agriculture" },
    { day: "Sabtu", time: "08:00-10:00", activity: "Aquaponik" },
  ]

  const testimonials = [
    {
      name: "Sarah Putri",
      class: "XI IPA 2",
      text: "Bergabung dengan Pertanian Milenial mengubah cara pandang saya tentang pertanian. Sekarang saya bisa menanam sayuran sendiri di rumah!",
      image: "/placeholder.svg?height=60&width=60",
    },
    {
      name: "Ahmad Rizki",
      class: "XII IPA 1",
      text: "Ekstrakurikuler ini sangat keren! Saya belajar banyak tentang teknologi IoT untuk pertanian dan berencana kuliah di bidang ini.",
      image: "/placeholder.svg?height=60&width=60",
    },
    {
      name: "Dina Maharani",
      class: "X IPA 3",
      text: "Awalnya saya pikir pertanian itu kuno, tapi ternyata bisa sangat modern dan menarik. Sekarang saya jadi tertarik jadi entrepreneur pertanian.",
      image: "/placeholder.svg?height=60&width=60",
    },
  ]

  const faqs = [
    {
      question: "Apakah ada biaya untuk bergabung?",
      answer: "Tidak ada biaya pendaftaran. Semua kegiatan dan fasilitas disediakan gratis oleh sekolah.",
    },
    {
      question: "Apakah harus punya pengalaman pertanian sebelumnya?",
      answer:
        "Tidak perlu! Kami menerima semua siswa dari berbagai latar belakang. Yang penting adalah minat dan semangat belajar.",
    },
    {
      question: "Berapa lama durasi keanggotaan?",
      answer:
        "Keanggotaan berlaku selama masih menjadi siswa aktif di sekolah. Biasanya siswa bergabung dari kelas X hingga XII.",
    },
    {
      question: "Apakah bisa ikut meski sudah ada ekstrakurikuler lain?",
      answer:
        "Bisa, asalkan jadwal tidak bentrok. Kami sangat fleksibel dan mendukung siswa yang aktif di berbagai kegiatan.",
    },
    {
      question: "Apa saja yang akan dipelajari?",
      answer:
        "Hidroponik, aquaponik, urban farming, smart agriculture dengan IoT, nutrisi tanaman, dan teknologi pertanian modern lainnya.",
    },
  ]

  const instructors = [
    {
      name: "Pak Budi Santoso, S.P.",
      role: "Pembina Ekstrakurikuler",
      expertise: "Ahli Hidroponik & Urban Farming",
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "Bu Sari Indrawati, M.Si.",
      role: "Co-Pembina",
      expertise: "Spesialis Nutrisi Tanaman",
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "Rizky Pratama",
      role: "Ketua Ekstrakurikuler",
      expertise: "Mahasiswa Pertanian IPB",
      image: "/placeholder.svg?height=80&width=80",
    },
  ]

  const isRegistrationOpen = true // This would be dynamic in real implementation

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-emerald-100 section-padding relative overflow-hidden">
        {/* Decorative Grid */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#10b981 1px, transparent 1px), linear-gradient(90deg, #10b981 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="flex items-center justify-center mb-8">
                {isRegistrationOpen ? (
                  <div className="inline-flex items-center gap-2 bg-emerald-100/80 backdrop-blur-sm text-emerald-800 px-5 py-2.5 rounded-full border border-emerald-200 shadow-sm">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                    </span>
                    <span className="font-semibold text-sm tracking-wide uppercase">Pendaftaran Dibuka</span>
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-2 bg-red-100/80 backdrop-blur-sm text-red-800 px-5 py-2.5 rounded-full border border-red-200 shadow-sm">
                    <AlertCircle className="h-5 w-5" />
                    <span className="font-semibold text-sm tracking-wide uppercase">Pendaftaran Ditutup</span>
                  </div>
                )}
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
                Bergabung dengan <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-emerald-400">Pertanian Milenial</span>
              </h1>

              <p className="text-xl text-gray-600 mb-10 leading-relaxed font-light max-w-3xl mx-auto">
                Wujudkan impian menjadi petani modern yang inovatif dan berdampak. Pelajari teknologi pertanian terdepan
                bersama komunitas siswa yang passionate.
              </p>

              {isRegistrationOpen && (
                <Link to="/daftar" className="btn-primary text-lg px-8 py-4 shadow-primary-500/30">
                  Daftar Sekarang
                  <ArrowRight className="h-5 w-5" />
                </Link>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-white relative">
        <div className="container-custom">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight"
            >
              Mengapa Bergabung dengan Kami?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600 font-light"
            >
              Keuntungan yang akan Anda dapatkan sebagai anggota
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-start space-x-4 p-6 bg-emerald-50/50 hover:bg-emerald-50 rounded-2xl border border-emerald-100 transition-colors duration-300"
              >
                <div className="bg-white p-2 rounded-xl shadow-sm text-primary-600 flex-shrink-0 mt-1">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <span className="text-gray-800 font-medium leading-relaxed">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              Jadwal Kegiatan Rutin
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600"
            >
              Jadwal kegiatan ekstrakurikuler setiap minggu
            </motion.p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-primary-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Hari</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Waktu</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Kegiatan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {schedule.map((item, index) => (
                      <motion.tr
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="hover:bg-gray-50"
                      >
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.day}</td>
                        <td className="px-6 py-4 text-sm text-gray-600 flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          {item.time}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">{item.activity}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-gray-50 relative">
        <div className="container-custom">
          <div className="text-center mb-20">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight"
            >
              Testimoni Anggota
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600 font-light"
            >
              Apa kata mereka yang sudah bergabung
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1, type: "spring" }}
                className="card group hover:-translate-y-2 relative pt-12"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg group-hover:border-primary-100 transition-colors duration-300"
                  />
                </div>

                <div className="text-center">
                  <p className="text-gray-600 mb-6 italic leading-relaxed text-lg text-center mx-auto relative px-4">
                    <span className="text-5xl text-emerald-200 absolute -top-4 -left-2 opacity-50 font-serif">"</span>
                    {testimonial.text}
                    <span className="text-5xl text-emerald-200 absolute -bottom-8 -right-2 opacity-50 font-serif">"</span>
                  </p>
                  <div className="mt-4">
                    <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                    <p className="text-sm font-medium text-primary-600">{testimonial.class}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instructors Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              Pembina & Pengurus
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600"
            >
              Tim berpengalaman yang akan membimbing perjalanan Anda
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {instructors.map((instructor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card text-center"
              >
                <img
                  src={instructor.image || "/placeholder.svg"}
                  alt={instructor.name}
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{instructor.name}</h3>
                <p className="text-primary-600 font-medium mb-2">{instructor.role}</p>
                <p className="text-sm text-gray-600">{instructor.expertise}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              Pertanyaan yang Sering Diajukan
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600"
            >
              Jawaban untuk pertanyaan umum seputar pendaftaran
            </motion.p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 text-white section-padding">
        <div className="container-custom text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            {isRegistrationOpen ? "Siap Bergabung?" : "Nantikan Pendaftaran Selanjutnya"}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl mb-8 max-w-2xl mx-auto opacity-90"
          >
            {isRegistrationOpen
              ? "Jangan lewatkan kesempatan emas ini! Daftarkan diri Anda sekarang dan mulai perjalanan menjadi petani milenial."
              : "Ikuti media sosial kami untuk mendapatkan informasi terbaru tentang pembukaan pendaftaran."}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            {isRegistrationOpen ? (
              <Link
                to="/daftar"
                className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-colors duration-200 inline-flex items-center justify-center gap-2 text-lg"
              >
                Daftar Sekarang
                <ArrowRight className="h-5 w-5" />
              </Link>
            ) : (
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#"
                  className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-colors duration-200 inline-flex items-center justify-center gap-2"
                >
                  <Phone className="h-5 w-5" />
                  Hubungi Kami
                </a>
                <a
                  href="#"
                  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-4 px-8 rounded-lg transition-colors duration-200 inline-flex items-center justify-center gap-2"
                >
                  <Mail className="h-5 w-5" />
                  Email Info
                </a>
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default RegistrationCatalog
