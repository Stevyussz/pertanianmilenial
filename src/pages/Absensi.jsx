"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle, AlertCircle, Clock, User, FileText, Send, MapPin, Plus, List } from "lucide-react"

const Absensi = () => {
    const [formData, setFormData] = useState({
        nama: "",
        kelas: "",
        agenda: "",
        statusKehadiran: "",
        keterangan: "",
        lokasi: "",
    })

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitStatus, setSubmitStatus] = useState(null)
    const [isAddingNewName, setIsAddingNewName] = useState(false)
    const [registeredNames, setRegisteredNames] = useState([])
    const [isLoadingNames, setIsLoadingNames] = useState(true)

    // Using the user-provided live script URL
    const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyVfnWpfyZj2bV0GPsaZs5DBMJ3OCP67GYnKK5usL_QRPxk8YZv-SVt0X3fOJkqcxhC/exec"

    useEffect(() => {
        const fetchNames = async () => {
            try {
                // Google Apps Script doGet redirects to a dynamic URL. 
                // We fetch it normally; the browser should follow the redirect if deployed as "Anyone".
                const response = await fetch(GOOGLE_SCRIPT_URL + "?action=getNames")

                if (response.ok) {
                    const result = await response.json()
                    if (result.status === "success" && result.data) {
                        setRegisteredNames(result.data)
                    } else {
                        console.warn("Script returned success but no data:", result)
                    }
                } else {
                    console.error("Failed to fetch names, HTTP Status:", response.status)
                }
            } catch (error) {
                console.error("Error fetching names (likely CORS or network issue):", error)
            } finally {
                setIsLoadingNames(false)
            }
        }

        fetchNames()
    }, [GOOGLE_SCRIPT_URL])

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const getLocationAndSubmit = async () => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const lat = position.coords.latitude
                    const lon = position.coords.longitude
                    let readableLocation = `Koordinat: ${lat}, ${lon}` // Fallback

                    try {
                        // Reverse Geocode using BigDataCloud API (Free, sangat ramah CORS, tanpa API key)
                        const geoRes = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=id`)
                        const geoData = await geoRes.json()

                        let areaName = geoData.locality || geoData.city || geoData.principalSubdivision || ""
                        if (areaName) {
                            readableLocation = `${areaName}, ${geoData.principalSubdivision} (Maps: https://www.google.com/maps?q=${lat},${lon})`
                        } else {
                            readableLocation = `Link Maps: https://www.google.com/maps?q=${lat},${lon}`
                        }
                    } catch (err) {
                        console.error("Failed to reverse geocode:", err)
                        // Fallback ke Link Google Maps agar tetap sangat berguna
                        readableLocation = `Gagal memuat nama daerah. Link Maps: https://www.google.com/maps?q=${lat},${lon}`
                    }

                    submitToGoogleJS(readableLocation)
                },
                (error) => {
                    console.warn("Geolocation blocked or failed:", error.message)
                    submitToGoogleJS("Tidak Diizinkan Akses/Gagal Memuat Lokasi GPS")
                },
                { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
            )
        } else {
            submitToGoogleJS("Perangkat Browser Tidak Mendukung GPS")
        }
    }

    const submitToGoogleJS = async (lokasi) => {
        try {
            await fetch(GOOGLE_SCRIPT_URL, {
                method: "POST",
                mode: "no-cors",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    ...formData,
                    lokasi: lokasi,
                    isNewName: isAddingNewName, // Send flag to backend
                    type: "attendance",
                    timestamp: new Date().toISOString()
                }),
            })

            setSubmitStatus("success")

            // Re-fetch names by inserting into local state if new
            if (isAddingNewName) {
                setRegisteredNames(prev => [...prev, formData.nama].sort())
                setIsAddingNewName(false) // Toggle back to dropdown mode
            }

            setFormData((prev) => ({
                ...prev,
                nama: "",
                agenda: "",
                statusKehadiran: "",
                keterangan: "",
                lokasi: "",
            }))
        } catch (error) {
            console.error("Error submitting form:", error)
            setSubmitStatus("error")
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setIsSubmitting(true)
        setSubmitStatus(null)

        // Trigger Geolocation Flow which then triggers submission
        getLocationAndSubmit()
    }

    const isFormValid = formData.nama && formData.kelas && formData.agenda && formData.statusKehadiran

    const optionsKehadiran = [
        { value: "Hadir", label: "Hadir (On Time)" },
        { value: "Terlambat", label: "Terlambat" },
        { value: "Izin", label: "Izin" },
        { value: "Sakit", label: "Sakit" },
    ]

    return (
        <div>
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-emerald-50 via-white to-primary-50 py-16 lg:py-24 relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-primary-100/40 rounded-full blur-3xl opacity-60 -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-emerald-200/40 rounded-full blur-2xl opacity-50 translate-x-1/3 translate-y-1/3"></div>

                <div className="container-custom relative z-10">
                    <div className="max-w-2xl mx-auto text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, type: "spring" }}>
                            <div className="inline-flex items-center justify-center gap-2 bg-emerald-100/80 backdrop-blur-sm text-emerald-800 px-5 py-2.5 rounded-full border border-emerald-200 shadow-sm mb-6">
                                <Clock className="h-5 w-5 text-emerald-600" />
                                <span className="font-semibold text-sm tracking-wide uppercase">Sistem Absensi Online</span>
                            </div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">Presensi <span className="text-primary-600">Kehadiran</span></h1>
                            <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed max-w-xl mx-auto">
                                Silakan isi data diri Anda untuk mencatat kehadiran pada sesi ekstrakurikuler hari ini. Sistem ini akan merekam lokasi absensi Anda.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Form Section */}
            <section className="section-padding bg-gray-50/50">
                <div className="container-custom">
                    <div className="max-w-xl mx-auto">
                        {/* Success Message */}
                        {submitStatus === "success" && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="mb-8 p-6 bg-emerald-50 border border-emerald-200 rounded-2xl shadow-sm"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="bg-emerald-100 p-2 rounded-full mt-1">
                                        <CheckCircle className="h-6 w-6 text-emerald-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-emerald-900 text-lg">Absen Berhasil!</h3>
                                        <p className="text-emerald-700 mt-2 leading-relaxed">
                                            Terima kasih, kehadiran dan lokasi Anda telah tercatat dalam sistem. Selamat mengikuti kegiatan ekstrakurikuler!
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
                                        <h3 className="font-bold text-red-900 text-lg">Gagal Mengirim</h3>
                                        <p className="text-red-700 mt-2 leading-relaxed">
                                            Maaf, terjadi kesalahan saat menyimpan absensi. Silakan periksa koneksi internet Anda dan coba lagi.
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

                                {/* Auto Date Display */}
                                <div className="bg-primary-50 rounded-xl p-4 flex items-center gap-3 border border-primary-100 border-dashed">
                                    <Clock className="text-primary-600 h-5 w-5" />
                                    <div>
                                        <p className="text-xs text-primary-600 font-bold uppercase tracking-wider">Waktu Absen</p>
                                        <p className="text-sm font-medium text-gray-800">
                                            {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                        </p>
                                    </div>
                                </div>

                                {/* Dynamic Nama Lengkap */}
                                <div>
                                    <div className="flex justify-between items-center mb-2">
                                        <label htmlFor="nama" className="block text-sm font-semibold text-gray-700">
                                            Nama Lengkap <span className="text-red-500">*</span>
                                        </label>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setIsAddingNewName(!isAddingNewName)
                                                setFormData(prev => ({ ...prev, nama: "" })) // Clear name when toggling
                                            }}
                                            className="text-xs font-bold text-primary-600 hover:text-emerald-700 flex items-center gap-1 bg-primary-50 px-3 py-1.5 rounded-full transition-colors"
                                        >
                                            {isAddingNewName ? (
                                                <><List className="w-3.5 h-3.5" /> Pilih dari daftar</>
                                            ) : (
                                                <><Plus className="w-3.5 h-3.5" /> Tambah Nama</>
                                            )}
                                        </button>
                                    </div>

                                    <div className="relative group">
                                        <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 group-focus-within:text-primary-500 transition-colors z-10" />

                                        {isAddingNewName ? (
                                            <input
                                                type="text"
                                                id="nama"
                                                name="nama"
                                                value={formData.nama}
                                                onChange={handleInputChange}
                                                required
                                                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all outline-none"
                                                placeholder="Ketik nama lengkap Anda..."
                                            />
                                        ) : (
                                            <select
                                                id="nama"
                                                name="nama"
                                                value={formData.nama}
                                                onChange={handleInputChange}
                                                required
                                                disabled={isLoadingNames}
                                                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all outline-none appearance-none disabled:bg-gray-100 disabled:text-gray-400"
                                                style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: `right 1rem center`, backgroundRepeat: `no-repeat`, backgroundSize: `1.5em 1.5em` }}
                                            >
                                                <option value="" disabled>
                                                    {isLoadingNames ? "Memuat daftar nama..." : "Pilih nama Anda dari daftar"}
                                                </option>
                                                {registeredNames.map((name, idx) => (
                                                    <option key={idx} value={name}>{name}</option>
                                                ))}
                                            </select>
                                        )}
                                    </div>
                                    {isAddingNewName && (
                                        <p className="text-xs text-primary-600 mt-2 font-medium">Nama ini akan tersimpan permanen di sistem.</p>
                                    )}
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
                                            {["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"].map(c => (
                                                <option key={`X ${c}`} value={`X ${c}`}>X {c}</option>
                                            ))}
                                        </optgroup>
                                        <optgroup label="Kelas XI">
                                            {[1, 2, 3, 4, 5, 6].map(c => (
                                                <option key={`XI Sains ${c}`} value={`XI Sains ${c}`}>XI Sains {c}</option>
                                            ))}
                                            {[1, 2, 3, 4, 5].map(c => (
                                                <option key={`XI Sos ${c}`} value={`XI Sos ${c}`}>XI Sos {c}</option>
                                            ))}
                                        </optgroup>
                                        <optgroup label="Kelas XII">
                                            {[1, 2, 3, 4, 5, 6].map(c => (
                                                <option key={`XII Sains ${c}`} value={`XII Sains ${c}`}>XII Sains {c}</option>
                                            ))}
                                            {[1, 2, 3, 4, 5].map(c => (
                                                <option key={`XII Sos ${c}`} value={`XII Sos ${c}`}>XII Sos {c}</option>
                                            ))}
                                        </optgroup>
                                    </select>
                                </div>

                                {/* Agenda / Materi */}
                                <div>
                                    <label htmlFor="agenda" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Agenda / Materi <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative group">
                                        <FileText className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 group-focus-within:text-primary-500 transition-colors" />
                                        <input
                                            type="text"
                                            id="agenda"
                                            name="agenda"
                                            value={formData.agenda}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all outline-none"
                                            placeholder="Contoh: Praktik Penanaman Hidroponik"
                                        />
                                    </div>
                                </div>

                                {/* Status Kehadiran Radio Buttons */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                                        Status Kehadiran <span className="text-red-500">*</span>
                                    </label>
                                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                                        {optionsKehadiran.map((option) => (
                                            <label
                                                key={option.value}
                                                className={`cursor-pointer border rounded-xl p-4 flex flex-col items-center justify-center transition-all duration-200 ${formData.statusKehadiran === option.value
                                                    ? "bg-primary-50 border-primary-500 shadow-sm ring-1 ring-primary-500/50"
                                                    : "bg-gray-50 border-gray-200 hover:bg-gray-100"
                                                    }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="statusKehadiran"
                                                    value={option.value}
                                                    checked={formData.statusKehadiran === option.value}
                                                    onChange={handleInputChange}
                                                    className="sr-only" // visually hidden
                                                />
                                                <span className={`font-semibold ${formData.statusKehadiran === option.value ? "text-primary-700" : "text-gray-600"
                                                    }`}>
                                                    {option.label}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Keterangan */}
                                <AnimatePresence>
                                    {["Izin", "Sakit", "Terlambat"].includes(formData.statusKehadiran) && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <label htmlFor="keterangan" className="block text-sm font-semibold text-gray-700 mb-2 mt-2">
                                                Keterangan (Wajib jika Izin/Sakit/Terlambat)
                                            </label>
                                            <div className="relative group">
                                                <FileText className="absolute left-4 top-4 text-gray-400 h-5 w-5 group-focus-within:text-primary-500 transition-colors" />
                                                <textarea
                                                    id="keterangan"
                                                    name="keterangan"
                                                    value={formData.keterangan}
                                                    onChange={handleInputChange}
                                                    required={["Izin", "Sakit", "Terlambat"].includes(formData.statusKehadiran)}
                                                    rows={3}
                                                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all outline-none resize-none leading-relaxed"
                                                    placeholder="Tuliskan alasan/keterangan Anda di sini..."
                                                />
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                {/* Location Request Hint */}
                                {isFormValid && !isSubmitting && (
                                    <div className="flex items-start gap-3 bg-blue-50/80 p-3 rounded-lg border border-blue-100">
                                        <MapPin className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                                        <p className="text-xs text-blue-700 font-medium leading-relaxed">
                                            Layanan lokasi (GPS) akan aktif ketika Anda menekan tombol Kirim untuk memastikan keabsahan kehadiran.
                                        </p>
                                    </div>
                                )}

                                {/* Submit Button */}
                                <div className="pt-2">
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
                                                Merekam Lokasi & Menyimpan...
                                            </div>
                                        ) : (
                                            <div className="flex items-center justify-center gap-2">
                                                <Send className="h-5 w-5" />
                                                Kirim Absensi Kehadiran
                                            </div>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Absensi
