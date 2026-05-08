"use client"
import { motion } from "framer-motion"
import { Droplets, Sprout, Cpu, Users, Calendar, MapPin } from "lucide-react"

const Programs = () => {
  const programs = [
    {
      icon: Droplets,
      title: "Hidroponik Modern",
      description: "Belajar teknik bercocok tanam tanpa tanah menggunakan larutan nutrisi",
      features: ["Sistem NFT (Nutrient Film Technique)", "Deep Water Culture", "Ebb and Flow System"],
      schedule: "Senin & Rabu, 15:30-17:00",
      location: "Greenhouse A",
    },
    {
      icon: Sprout,
      title: "Urban Farming",
      description: "Praktik pertanian di area perkotaan dengan lahan terbatas",
      features: ["Vertical Farming", "Container Farming", "Rooftop Garden"],
      schedule: "Selasa & Kamis, 15:30-17:00",
      location: "Rooftop Garden",
    },
    {
      icon: Cpu,
      title: "Smart Agriculture",
      description: "Integrasi teknologi IoT dan AI dalam sistem pertanian",
      features: ["Sensor Monitoring", "Automated Irrigation", "Data Analytics"],
      schedule: "Jumat, 15:30-17:30",
      location: "Lab Digital",
    },
    {
      icon: Users,
      title: "Aquaponik",
      description: "Kombinasi budidaya ikan dan tanaman dalam satu sistem",
      features: ["Fish Tank Management", "Plant Cultivation", "Water Cycling"],
      schedule: "Sabtu, 08:00-10:00",
      location: "Greenhouse B",
    },
  ]

  const workshops = [
    {
      title: "Workshop Pembuatan Nutrisi Hidroponik",
      date: "15 Januari 2024",
      duration: "3 jam",
      participants: "20 siswa",
    },
    {
      title: "Seminar Teknologi Pertanian Masa Depan",
      date: "22 Februari 2024",
      duration: "2 jam",
      participants: "50 siswa",
    },
    {
      title: "Kompetisi Inovasi Pertanian Sekolah",
      date: "15 Maret 2024",
      duration: "1 hari",
      participants: "100 siswa",
    },
    {
      title: "Field Trip ke Agro Techno Park",
      date: "20 April 2024",
      duration: "1 hari",
      participants: "30 siswa",
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-emerald-950 to-emerald-900 section-padding relative overflow-hidden text-white">
        {/* Decorative Grid */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#10b981 1px, transparent 1px), linear-gradient(90deg, #10b981 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-800/50 text-emerald-300 font-medium text-sm mb-6 border border-emerald-700/50 backdrop-blur-sm"
            >
              <img src="/logo.ico" alt="Logo" className="h-5 w-5 object-contain brightness-0 invert" /> Kurikulum 2024
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight"
            >
              Program <span className="text-primary-400">Pembelajaran</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-emerald-100/80 font-light leading-relaxed max-w-2xl"
            >
              Berbagai program kegiatan dari ekstrakurikuler Pertanian Milenial MAN 3 Jember yang dirancang untuk membekali siswa dengan kemampuan agroteknologi modern.
            </motion.p>
          </div>
        </div>
      </section >

      {/* Main Programs */}
      < section className="section-padding bg-gray-50 relative -mt-10 z-20 rounded-t-[3rem]" >
        <div className="container-custom pt-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight"
            >
              Program Utama
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600 font-light"
            >
              Empat pilar utama pembelajaran pertanian modern
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {programs.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1, type: "spring" }}
                className="card group hover:-translate-y-1"
              >
                <div className="flex flex-col sm:flex-row items-start gap-6">
                  <div className="bg-emerald-50 p-4 rounded-2xl flex-shrink-0 group-hover:bg-primary-500 transition-colors duration-300">
                    <program.icon className="h-8 w-8 text-primary-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="flex-1 w-full">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{program.title}</h3>
                    <p className="text-gray-600 mb-6 font-light leading-relaxed">{program.description}</p>

                    <div className="mb-6 bg-gray-50/50 p-4 rounded-xl border border-gray-100">
                      <h4 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wider">Yang Dipelajari:</h4>
                      <ul className="space-y-2">
                        {program.features.map((feature, idx) => (
                          <li key={idx} className="text-gray-600 text-sm flex items-center">
                            <span className="bg-primary-100 text-primary-600 rounded-full p-0.5 mr-3">
                              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                            </span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 text-sm bg-primary-50 p-4 rounded-xl">
                      <div className="flex items-center text-primary-800 font-medium">
                        <Calendar className="h-4 w-4 mr-2" />
                        {program.schedule}
                      </div>
                      <div className="flex items-center text-primary-800 font-medium">
                        <MapPin className="h-4 w-4 mr-2" />
                        {program.location}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section >

      {/* Workshops & Events */}
      < section className="section-padding bg-gray-50" >
        <div className="container-custom">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              Workshop & Event
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600"
            >
              Kegiatan khusus dan acara tahunan yang memperkaya pengalaman belajar
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {workshops.map((workshop, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card hover:shadow-lg transition-shadow duration-300"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{workshop.title}</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-primary-500" />
                    {workshop.date}
                  </div>
                  <div className="flex items-center">
                    <span className="w-4 h-4 mr-2 text-primary-500">⏱</span>
                    Durasi: {workshop.duration}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-2 text-primary-500" />
                    {workshop.participants}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section >

      {/* CTA Section */}
      < section className="bg-primary-600 text-white section-padding" >
        <div className="container-custom text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Tertarik Bergabung?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl mb-8 max-w-2xl mx-auto opacity-90"
          >
            Daftarkan diri Anda sekarang dan mulai perjalanan menjadi petani milenial yang inovatif
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <a
              href="/katalog-pendaftaran"
              className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-colors duration-200 inline-flex items-center gap-2 text-lg"
            >
              Lihat Info Pendaftaran
            </a>
          </motion.div>
        </div>
      </section >
    </div >
  )
}

export default Programs
