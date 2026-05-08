"use client"
import { motion } from "framer-motion"
import { Target, Eye, Heart, Users, Award, Calendar } from "lucide-react"

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Inovasi",
      description: "Selalu menggunakan teknologi terdepan dalam pertanian modern",
    },
    {
      icon: Heart,
      title: "Berkelanjutan",
      description: "Berkomitmen pada praktik pertanian yang ramah lingkungan",
    },
    {
      icon: Users,
      title: "Kolaborasi",
      description: "Membangun komunitas yang saling mendukung dan berbagi ilmu",
    },
    {
      icon: Award,
      title: "Prestasi",
      description: "Mengutamakan kualitas dan pencapaian dalam setiap kegiatan",
    },
  ]

  const timeline = [
    {
      year: "2022",
      title: "Gagasan Awal & Berdiri",
      description: "Berdiri di MAN 3 Jember yang digagas langsung oleh Arman Maulana sebagai wadah siswa.",
    },
    {
      year: "2023",
      title: "Perkembangan Awal",
      description: "Di bawah bimbingan Pembina Bpk. M. Shodiq, ekstrakurikuler mulai merintis area tanam percontohan.",
    },
    {
      year: "2024",
      title: "Fokus Teknologi Modern",
      description: "Mulai mengadopsi metode smart farming dan hidroponik skala kecil sebagai media pembelajaran.",
    },
    {
      year: "Sekarang",
      title: "Tahap Pengembangan",
      description: "Terus berproses, belajar, dan bereksperimen menuju pertanian modern. Kami belum meraih juara, tapi kami terus berjuang meraih masa depan!",
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-primary-50 section-padding relative overflow-hidden">
        {/* Decorative circle */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-50"></div>
        <div className="container-custom relative z-10">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center p-2 bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl shadow-lg mb-6 relative"
            >
              <img src="/logo.ico" alt="Logo MAN 3 Jember" className="h-10 w-10 object-contain relative z-10 brightness-0 invert" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 tracking-tight"
            >
              Tentang <span className="text-primary-600">Pertanian Milenial</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto font-light leading-relaxed"
            >
              Ekstrakurikuler yang menggabungkan passion terhadap pertanian dengan teknologi modern untuk menciptakan
              generasi petani masa depan yang tangguh dan adaptif
            </motion.p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-white relative">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="card group">
              <div className="flex items-center mb-6">
                <div className="bg-primary-50 p-4 rounded-xl mr-5 group-hover:bg-primary-500 transition-colors duration-300">
                  <Eye className="h-8 w-8 text-primary-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Visi Kami</h2>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed font-light">
                Menjadi ekstrakurikuler terdepan dalam mengembangkan generasi muda yang inovatif, kreatif, dan
                berkomitmen terhadap pertanian berkelanjutan dengan memanfaatkan teknologi modern untuk ketahanan pangan
                masa depan.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="card group bg-emerald-950 text-white border-none relative overflow-hidden">
              {/* Decorative Background */}
              <div className="absolute -right-10 -bottom-10 opacity-10">
                <Target className="w-64 h-64" />
              </div>
              <div className="flex items-center mb-6 relative z-10">
                <div className="bg-white/10 p-3 rounded-xl mr-5 backdrop-blur-sm">
                  <img src="/logo.ico" alt="Logo MAN 3" className="h-8 w-8 object-contain brightness-0 invert" />
                </div>
                <h2 className="text-3xl font-bold text-white tracking-tight">Misi Kami</h2>
              </div>
              <ul className="text-emerald-100/90 text-lg space-y-4 relative z-10 font-light">
                <li className="flex items-start">
                  <span className="text-primary-400 mr-3 text-xl">✓</span>
                  Memberikan edukasi pertanian modern kepada siswa
                </li>
                <li className="flex items-start">
                  <span className="text-primary-400 mr-3 text-xl">✓</span>
                  Mengembangkan inovasi teknologi pertanian
                </li>
                <li className="flex items-start">
                  <span className="text-primary-400 mr-3 text-xl">✓</span>
                  Membangun komunitas petani muda yang berkelanjutan
                </li>
                <li className="flex items-start">
                  <span className="text-primary-400 mr-3 text-xl">✓</span>
                  Berkontribusi pada ketahanan pangan nasional
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              Nilai-Nilai Kami
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600"
            >
              Prinsip-prinsip yang menjadi fondasi setiap kegiatan kami
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%2310b981\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>

        <div className="container-custom relative z-10">
          <div className="text-center mb-20">
            <motion.span
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              className="text-primary-600 font-bold tracking-wider uppercase text-sm mb-3 block"
            >
              Jejak Langkah
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight"
            >
              Sejarah Perjalanan Kami
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600 font-light"
            >
              Dari awal berdiri hingga menjadi ekstrakurikuler terdepan
            </motion.p>
          </div>

          <div className="max-w-4xl mx-auto relative">
            {/* Center Line for Desktop */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary-200 via-primary-400 to-primary-100 rounded-full"></div>

            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1, type: "spring" }}
                className={`flex flex-col md:flex-row items-center mb-12 relative ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                {/* Timeline Node/Dot */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-white border-4 border-primary-500 rounded-full items-center justify-center z-10 shadow-[0_0_15px_rgba(16,185,129,0.4)]">
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                </div>

                <div className="w-full md:w-1/2 flex justify-center md:justify-end px-4 md:px-8 mb-6 md:mb-0">
                  <div className={`card w-full ${index % 2 === 0 ? "md:mr-4 border-r-4 border-r-primary-500" : "md:ml-4 border-l-4 border-l-primary-500 md:text-left text-center md:text-left"}`}>
                    <div className="flex items-center mb-3">
                      <Calendar className="h-5 w-5 text-primary-500 mr-2" />
                      <span className="text-primary-600 font-bold text-lg">{item.year}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 font-light">{item.description}</p>
                  </div>
                </div>

                <div className="hidden md:block w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
