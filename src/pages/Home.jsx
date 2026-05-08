"use client"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, Users, Award, BookOpen, Sprout, Leaf, Sun, Droplets } from "lucide-react"

const Home = () => {
  const features = [
    {
      icon: "/logo.ico",
      isImage: true,
      title: "Teknologi Modern",
      description: "Belajar hidroponik, aquaponik, dan urban farming dengan teknologi terkini untuk masa depan yang lebih hijau.",
    },
    {
      icon: Users,
      title: "Komunitas Aktif",
      description: "Bergabung dengan siswa-siswi yang passionate dan wujudkan ide-ide cemerlang bersama petani muda lainnya.",
    },
    {
      icon: Award,
      title: "Prestasi Gemilang",
      description: "Kembangkan potensi diri dan raih berbagai penghargaan bergengsi di kompetisi inovasi pertanian nasional.",
    },
    {
      icon: BookOpen,
      title: "Praktik Langsung",
      description: "Dapatkan pengalaman nyata berkat pembelajaran teori dan praktik langsung di greenhouse dan lab kami.",
    },
  ]

  const stats = [
    { number: "2022", label: "Tahun Berdiri" },
    { number: "Aktif", label: "Status Ekstrakurikuler" },
    { number: "Fokus", label: "Pengembangan Hidroponik" },
    { number: "Terbuka", label: "Untuk Semua Siswa" },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  }

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-50 via-white to-emerald-100 min-h-[90vh] flex items-center pt-24 pb-16 lg:pt-0 lg:pb-0">
        {/* Animated Background Elements */}
        <div className="absolute top-20 left-10 text-emerald-200 animate-pulse">
          <Leaf className="w-16 h-16 transform -rotate-45" />
        </div>
        <div className="absolute bottom-20 right-10 text-yellow-100 animate-pulse delay-500">
          <Sun className="w-24 h-24" />
        </div>

        <div className="container-custom relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="max-w-2xl"
            >
              <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-primary-700 font-semibold text-sm mb-6 border border-emerald-200 shadow-sm">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-primary-500"></span>
                </span>
                Pendaftaran Angkatan 2024 Dibuka!
              </motion.div>

              <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 tracking-tight leading-tight">
                Pertanian Milenial <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-emerald-400 block mt-2">
                  MAN 3 Jember
                </span>
              </motion.h1>

              <motion.p variants={itemVariants} className="text-xl md:text-2xl text-gray-600 mb-10 leading-relaxed font-light">
                Wadah kreativitas siswa MAN 3 Jember yang memadukan <strong className="font-semibold text-gray-800">teknologi modern</strong> dengan <strong className="font-semibold text-gray-800">pertanian berkelanjutan</strong>. Mari merintis masa depan cerah bersama kami!
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-5">
                <Link to="/katalog-pendaftaran" className="btn-primary text-lg px-8 py-4 shadow-primary-500/30">
                  Mulai Bergabung
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link to="/tentang" className="btn-secondary text-lg px-8 py-4 border-2">
                  Jelajahi Program
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, type: "spring", bounce: 0.3, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-200 to-emerald-100 rounded-3xl transform rotate-3 scale-105 -z-10 blur-xl opacity-50"></div>
              <img
                src="https://images.unsplash.com/photo-1592982537447-6f23f5b746bb?auto=format&fit=crop&q=80&w=800&h=600"
                alt="Pertanian Modern"
                className="rounded-3xl shadow-2xl border-4 border-white w-full object-cover aspect-[4/3]"
              />

              {/* Floating Badge 1 */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-8 -left-8 bg-white/90 backdrop-blur-sm p-5 rounded-2xl shadow-xl border border-gray-100/50 flex items-center gap-4"
              >
                <div className="bg-gradient-to-br from-primary-400 to-primary-600 p-3 rounded-xl shadow-inner text-white">
                  <Droplets className="h-7 w-7" />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-lg">Eksperimen Aktif</p>
                  <p className="text-sm font-medium text-primary-600">Smart Hidroponik</p>
                </div>
              </motion.div>

              {/* Floating Badge 2 */}
              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -top-8 -right-8 bg-white/90 backdrop-blur-sm p-5 rounded-2xl shadow-xl border border-gray-100/50 flex items-center gap-4"
              >
                <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 p-2 rounded-xl shadow-inner text-white">
                  <img src="/logo.ico" alt="Logo MAN 3 Jember" className="h-8 w-8 object-contain brightness-0 invert" />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-lg">Est. 2022</p>
                  <p className="text-sm font-medium text-emerald-600">Terus Berkembang</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary-600 py-16 text-white relative overflow-hidden">
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

        <div className="container-custom relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-primary-500/50">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1, type: "spring" }}
                className="text-center px-4"
              >
                <div className="text-4xl md:text-5xl font-extrabold mb-3 tracking-tight">{stat.number}</div>
                <div className="text-primary-100 font-medium text-sm md:text-base uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 section-padding relative">
        <div className="container-custom">
          <div className="text-center mb-20">
            <motion.span
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              className="text-primary-600 font-bold tracking-wider uppercase text-sm mb-3 block"
            >
              Keunggulan Program
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight"
            >
              Mengapa Memilih Kami?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600 max-w-2xl mx-auto font-light"
            >
              Kami tidak sekadar menanam, kami mendidik inovator masa depan dengan fasilitas dan kurikulum berstandar industri.
            </motion.p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="card group hover:-translate-y-2"
              >
                <div className="bg-emerald-50 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-500 transition-colors duration-300 shadow-inner">
                  {feature.isImage ? (
                    <img src={feature.icon} alt={feature.title} className="h-10 w-10 object-contain group-hover:brightness-0 group-hover:invert transition-all duration-300" />
                  ) : (
                    <feature.icon className="h-10 w-10 text-primary-600 group-hover:text-white transition-colors duration-300" />
                  )}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Modern CTA Section */}
      <section className="section-padding relative">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
            className="bg-gray-900 rounded-[2.5rem] overflow-hidden shadow-2xl relative"
          >
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1530836369250-ef71a3f5e4bf?auto=format&fit=crop&q=80&w=2000"
                alt="Greenhouse"
                className="w-full h-full object-cover opacity-40 mix-blend-overlay"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/90 to-transparent"></div>
            </div>

            <div className="relative z-10 p-8 md:p-16 lg:p-24 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="max-w-2xl text-left">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                  Mulai Perjalananmu Menjadi <span className="text-primary-400">Petani Inovatif</span>
                </h2>
                <p className="text-xl text-gray-300 mb-8 font-light leading-relaxed">
                  Bergabunglah dengan ratusan siswa lainnya yang telah menemukan passion mereka dalam teknologi pertanian yang berkelanjutan dan menjanjikan.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/katalog-pendaftaran"
                    className="bg-primary-500 hover:bg-primary-400 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg shadow-primary-500/30 inline-flex items-center justify-center gap-2 text-lg hover:-translate-y-1"
                  >
                    Daftar Sekarang
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                  <Link
                    to="/tentang"
                    className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 inline-flex items-center justify-center gap-2 text-lg border border-white/20"
                  >
                    Tanya Alumni
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home
