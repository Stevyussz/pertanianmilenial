"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { CheckCircle, AlertCircle, User, Phone, MessageSquare, Heart } from "lucide-react"

const Registration = () => {
  const [formData, setFormData] = useState({
    nama: "",
    kelas: "",
    noWhatsApp: "",
    alasanBergabung: "",
    minatPertanian: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success', 'error', null

  const minatOptions = [
    "Hidroponik",
    "Urban Farming",
    "Smart Agriculture/IoT",
    "Aquaponik",
    "Vertical Farming",
    "Organic Farming",
    "Semua bidang pertanian",
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      // Google Apps Script endpoint (replace with your actual endpoint)
      const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwgIr3SeNlzZnp4IcMfW0AJ_CZa-U4Pe2Zhpen8HiC_Z_MbvhVY_8Q_4Yljoxp2c68x/exec"
      if (GOOGLE_SCRIPT_URL === "YOUR_GOOGLE_APPS_SCRIPT_URL_HERE") {
        console.warn("Please replace GOOGLE_SCRIPT_URL with your actual web app URL.");
      }

      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          type: "registration",
          timestamp: new Date().toISOString(),
          status: "Pending Review",
        }),
      })

      // Since we're using no-cors mode, we can't read the response
      // We'll assume success if no error is thrown
      setSubmitStatus("success")

      // Reset form
      setFormData({
        nama: "",
        kelas: "",
        noWhatsApp: "",
        alasanBergabung: "",
        minatPertanian: "",
      })
    } catch (error) {
      console.error("Error submitting form:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const isFormValid =
    formData.nama && formData.kelas && formData.noWhatsApp && formData.alasanBergabung && formData.minatPertanian

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-primary-50 section-padding relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[500px] h-[500px] bg-primary-100/50 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-emerald-100/40 rounded-full blur-2xl opacity-50"></div>

        <div className="container-custom relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, type: "spring" }}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">Formulir <span className="text-primary-600">Pendaftaran</span></h1>
              <p className="text-xl text-gray-600 mb-8 font-light leading-relaxed">
                Isi formulir di bawah ini untuk bergabung dengan Ekstrakurikuler Pertanian Milenial
              </p>
              <div className="inline-flex items-center justify-center gap-2 bg-emerald-100/80 backdrop-blur-sm text-emerald-800 px-5 py-2.5 rounded-full border border-emerald-200 shadow-sm">
                <CheckCircle className="h-5 w-5 text-emerald-600" />
                <span className="font-semibold text-sm tracking-wide uppercase">Pendaftaran Gratis</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            {/* Success Message */}
            {submitStatus === "success" && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 p-6 bg-green-50 border border-green-200 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                  <div>
                    <h3 className="font-semibold text-green-800">Pendaftaran Berhasil!</h3>
                    <p className="text-green-700 mt-1">
                      Terima kasih telah mendaftar. Data Anda telah tersimpan dan akan segera diproses oleh tim kami.
                      Kami akan menghubungi Anda melalui WhatsApp dalam 1-2 hari kerja.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Error Message */}
            {submitStatus === "error" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-8 p-6 bg-red-50 border border-red-200 rounded-2xl shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-red-100 p-2 rounded-full mt-1">
                    <AlertCircle className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-red-900 text-lg">Terjadi Kesalahan</h3>
                    <p className="text-red-700 mt-2 leading-relaxed">
                      Maaf, terjadi kesalahan saat mengirim formulir. Silakan coba lagi atau hubungi kami langsung.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 50 }}
              className="card shadow-xl border-0 ring-1 ring-gray-100"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Nama Lengkap */}
                <div>
                  <label htmlFor="nama" className="block text-sm font-semibold text-gray-700 mb-2">
                    Nama Lengkap <span className="text-red-500">*</span>
                  </label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 group-focus-within:text-primary-500 transition-colors" />
                    <input
                      type="text"
                      id="nama"
                      name="nama"
                      value={formData.nama}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all outline-none"
                      placeholder="Masukkan nama lengkap Anda"
                    />
                  </div>
                </div>

                {/* Kelas */}
                <div>
                  <label htmlFor="kelas" className="block text-sm font-semibold text-gray-700 mb-2">
                    Kelas <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="kelas"
                    name="kelas"
                    value={formData.kelas}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all outline-none appearance-none"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: `right 1rem center`, backgroundRepeat: `no-repeat`, backgroundSize: `1.5em 1.5em` }}
                  >
                    <option value="" disabled className="text-gray-400">Pilih kelas Anda</option>
                    <optgroup label="Kelas X">
                      <option value="X IPA 1">X IPA 1</option>
                      <option value="X IPA 2">X IPA 2</option>
                      <option value="X IPA 3">X IPA 3</option>
                      <option value="X IPS 1">X IPS 1</option>
                      <option value="X IPS 2">X IPS 2</option>
                    </optgroup>
                    <optgroup label="Kelas XI">
                      <option value="XI IPA 1">XI IPA 1</option>
                      <option value="XI IPA 2">XI IPA 2</option>
                      <option value="XI IPA 3">XI IPA 3</option>
                      <option value="XI IPS 1">XI IPS 1</option>
                      <option value="XI IPS 2">XI IPS 2</option>
                    </optgroup>
                    <optgroup label="Kelas XII">
                      <option value="XII IPA 1">XII IPA 1</option>
                      <option value="XII IPA 2">XII IPA 2</option>
                      <option value="XII IPA 3">XII IPA 3</option>
                      <option value="XII IPS 1">XII IPS 1</option>
                      <option value="XII IPS 2">XII IPS 2</option>
                    </optgroup>
                  </select>
                </div>

                {/* No WhatsApp */}
                <div>
                  <label htmlFor="noWhatsApp" className="block text-sm font-semibold text-gray-700 mb-2">
                    Nomor WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <div className="relative group">
                    <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 group-focus-within:text-primary-500 transition-colors" />
                    <input
                      type="tel"
                      id="noWhatsApp"
                      name="noWhatsApp"
                      value={formData.noWhatsApp}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all outline-none"
                      placeholder="Mulai dengan 08..."
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-2 font-medium">Nomor WhatsApp aktif untuk komunikasi lebih lanjut</p>
                </div>

                {/* Minat Pertanian */}
                <div>
                  <label htmlFor="minatPertanian" className="block text-sm font-semibold text-gray-700 mb-2">
                    Minat Bidang Pertanian <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="minatPertanian"
                    name="minatPertanian"
                    value={formData.minatPertanian}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all outline-none appearance-none"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: `right 1rem center`, backgroundRepeat: `no-repeat`, backgroundSize: `1.5em 1.5em` }}
                  >
                    <option value="" disabled className="text-gray-400">Pilih bidang yang paling menarik bagi Anda</option>
                    {minatOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Alasan Bergabung */}
                <div>
                  <label htmlFor="alasanBergabung" className="block text-sm font-semibold text-gray-700 mb-2">
                    Alasan Bergabung <span className="text-red-500">*</span>
                  </label>
                  <div className="relative group">
                    <MessageSquare className="absolute left-4 top-4 text-gray-400 h-5 w-5 group-focus-within:text-primary-500 transition-colors" />
                    <textarea
                      id="alasanBergabung"
                      name="alasanBergabung"
                      value={formData.alasanBergabung}
                      onChange={handleInputChange}
                      required
                      rows={4}
                      className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all outline-none resize-none leading-relaxed"
                      placeholder="Ceritakan mengapa Anda tertarik bergabung dengan Ekstrakurikuler Pertanian Milenial..."
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-2 font-medium">
                    Minimal 50 karakter. Ceritakan motivasi dan harapan Anda.
                  </p>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={!isFormValid || isSubmitting}
                    className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${isFormValid && !isSubmitting
                      ? "bg-primary-600 hover:bg-emerald-500 text-white shadow-[0_4px_20px_-4px_rgba(16,185,129,0.5)] hover:-translate-y-1 hover:shadow-[0_8px_25px_-4px_rgba(16,185,129,0.6)]"
                      : "bg-gray-200 text-gray-400"
                      }`}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center gap-3">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        Mengirim Data...
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2">
                        <Heart className="h-5 w-5" />
                        Kirim Pendaftaran
                      </div>
                    )}
                  </button>
                </div>

                {/* Form Info */}
                <div className="bg-primary-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-primary-800 mb-2">Informasi Penting:</h3>
                  <ul className="text-sm text-primary-700 space-y-1">
                    <li>• Data Anda akan disimpan dengan aman dan hanya digunakan untuk keperluan ekstrakurikuler</li>
                    <li>• Tim kami akan menghubungi Anda melalui WhatsApp dalam 1-2 hari kerja</li>
                    <li>• Pendaftaran gratis dan tidak ada biaya tersembunyi</li>
                    <li>• Jika ada pertanyaan, hubungi kami di +62 812-3456-7890</li>
                  </ul>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Registration
