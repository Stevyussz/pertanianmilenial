import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, UploadCloud, CheckCircle2, User, FileText, Link as LinkIcon, AlertCircle, Loader2 } from "lucide-react"

// SAME URL AS ABSENSI
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzQn73yD0pZXXM-bAL1d7Vn7R6u6N145KqON_x8C1B79Yj8WvO94iX-gS37V311eR-T/exec"

const Tugas = () => {
    const [formData, setFormData] = useState({
        nama: "",
        kategori: "",
        judul: "",
        link: "",
        catatan: "",
    })

    const [studentNames, setStudentNames] = useState([])
    const [filteredNames, setFilteredNames] = useState([])
    const [showNameDropdown, setShowNameDropdown] = useState(false)
    const [isLoadingNames, setIsLoadingNames] = useState(true)

    const [status, setStatus] = useState("idle") // idle, submitting, success, error
    const [errorMessage, setErrorMessage] = useState("")

    const kategoriTugas = [
        "Tugas Praktik Agroteknologi",
        "Jurnal Harian Pertanian",
        "Laporan Pengamatan",
        "Ide Kreatif & Inovasi",
        "Lainnya"
    ]

    useEffect(() => {
        fetchNames()
    }, [])

    const fetchNames = async () => {
        try {
            const response = await fetch(`${GOOGLE_SCRIPT_URL}?action=getNames`, {
                method: "GET",
                mode: "cors",
            });

            if (!response.ok) {
                throw new Error("Gagal mengambil data nama");
            }

            const result = await response.json();
            if (result.status === "success") {
                setStudentNames(result.data);
            } else {
                throw new Error(result.message || "Gagal mengambil data nama");
            }
        } catch (error) {
            console.error("Error fetching names:", error);
        } finally {
            setIsLoadingNames(false);
        }
    }

    const handleNameChange = (e) => {
        const value = e.target.value
        setFormData((prev) => ({ ...prev, nama: value }))

        if (value.length > 0) {
            const filtered = studentNames.filter((name) => name.toLowerCase().includes(value.toLowerCase()))
            setFilteredNames(filtered)
            setShowNameDropdown(true)
        } else {
            setFilteredNames([])
            setShowNameDropdown(false)
        }
    }

    const selectName = (name) => {
        setFormData((prev) => ({ ...prev, nama: name }))
        setShowNameDropdown(false)
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        // Basic validation
        if (!formData.nama || !formData.kategori || !formData.judul) {
            setStatus("error")
            setErrorMessage("Silakan lengkapi Nama, Kategori, dan Judul Tugas.")
            return
        }

        setStatus("submitting")
        setErrorMessage("")

        try {
            const payload = {
                type: "tugas",
                ...formData
            }

            const response = await fetch(GOOGLE_SCRIPT_URL, {
                method: "POST",
                mode: "no-cors",
                headers: {
                    "Content-Type": "text/plain",
                },
                body: JSON.stringify(payload),
            })

            setStatus("success")
            setFormData({
                nama: "",
                kategori: "",
                judul: "",
                link: "",
                catatan: "",
            })

        } catch (error) {
            setStatus("error")
            setErrorMessage("Terjadi kesalahan koneksi. Silakan coba lagi.")
            console.error("Submission error:", error)
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-br from-primary-600 to-emerald-800 -skew-y-6 transform origin-top-left -z-10 shadow-2xl"></div>
            <div className="absolute top-20 right-10 w-64 h-64 bg-primary-400 rounded-full blur-3xl opacity-20 -z-10"></div>
            <div className="absolute top-40 left-10 w-72 h-72 bg-emerald-300 rounded-full blur-3xl opacity-20 -z-10"></div>

            <div className="container-custom flex-1 py-12 lg:py-20 relative z-10 flex flex-col justify-center">

                {/* Header Section */}
                <div className="text-center mb-12 max-w-2xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
                        className="inline-flex items-center justify-center p-4 bg-white/20 backdrop-blur-md rounded-2xl shadow-lg border border-white/30 mb-6"
                    >
                        <UploadCloud className="h-10 w-10 text-white" />
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight drop-shadow-md"
                    >
                        Pengumpulan Tugas
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                        className="text-emerald-50 text-lg font-light drop-shadow-sm"
                    >
                        Unggah tugas praktik, catatan, atau ide kreatifmu di sini. Karya terbaik akan ditampilkan di mading dan website sekolah!
                    </motion.p>
                </div>

                {/* Form Container */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, type: "spring", bounce: 0.4 }}
                    className="max-w-3xl mx-auto w-full bg-white rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden border border-gray-100"
                >
                    <div className="p-8 md:p-12">

                        <AnimatePresence mode="wait">
                            {status === "success" ? (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                                    className="text-center py-12"
                                >
                                    <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle2 className="w-12 h-12 text-primary-500" />
                                    </div>
                                    <h3 className="text-3xl font-bold text-gray-900 mb-4">Tugas Terkirim!</h3>
                                    <p className="text-gray-600 mb-8 max-w-md mx-auto text-lg">
                                        Terima kasih telah mengumpulkan tugas. Teruslah berkarya dan wujudkan inovasi pertanianmu!
                                    </p>
                                    <button
                                        onClick={() => setStatus("idle")}
                                        className="btn-primary"
                                    >
                                        Kirim Tugas Lainnya
                                    </button>
                                </motion.div>
                            ) : (
                                <motion.form
                                    key="form"
                                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                    onSubmit={handleSubmit}
                                    className="space-y-6"
                                >
                                    {/* Status Error Message */}
                                    <AnimatePresence>
                                        {status === "error" && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -10, height: 0 }} animate={{ opacity: 1, y: 0, height: "auto" }} exit={{ opacity: 0, y: -10, height: 0 }}
                                                className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center mb-6"
                                            >
                                                <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0" />
                                                <span className="text-sm">{errorMessage}</span>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Nama Lengkap Field */}
                                        <div className="relative col-span-1 md:col-span-2">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Nama Lengkap Siswa</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                    <User className={`h-5 w-5 ${isLoadingNames ? "text-gray-300" : "text-primary-500"}`} />
                                                </div>
                                                <input
                                                    type="text"
                                                    name="nama"
                                                    value={formData.nama}
                                                    onChange={handleNameChange}
                                                    onFocus={() => {
                                                        if (formData.nama.length > 0 && filteredNames.length > 0) setShowNameDropdown(true)
                                                    }}
                                                    onBlur={() => setTimeout(() => setShowNameDropdown(false), 200)}
                                                    className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none font-medium text-gray-800"
                                                    placeholder={isLoadingNames ? "Memuat data siswa..." : "Ketik nama Anda..."}
                                                    required
                                                    disabled={isLoadingNames || status === "submitting"}
                                                />
                                                {isLoadingNames && (
                                                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                                        <Loader2 className="h-5 w-5 text-gray-400 animate-spin" />
                                                    </div>
                                                )}
                                            </div>

                                            {/* Autocomplete Dropdown */}
                                            <AnimatePresence>
                                                {showNameDropdown && filteredNames.length > 0 && (
                                                    <motion.div
                                                        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                                                        className="absolute z-50 w-full mt-2 bg-white rounded-xl shadow-xl border border-gray-100 max-h-60 overflow-y-auto"
                                                    >
                                                        {filteredNames.map((name, index) => (
                                                            <button
                                                                type="button"
                                                                key={index}
                                                                onClick={() => selectName(name)}
                                                                className="w-full text-left px-4 py-3 hover:bg-emerald-50 text-gray-700 font-medium transition-colors border-b border-gray-50 last:border-0"
                                                            >
                                                                {name}
                                                            </button>
                                                        ))}
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>

                                        {/* Kategori Field */}
                                        <div className="col-span-1 md:col-span-2">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Kategori Tugas</label>
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                                {kategoriTugas.map((kategori) => (
                                                    <button
                                                        type="button"
                                                        key={kategori}
                                                        onClick={() => setFormData((prev) => ({ ...prev, kategori }))}
                                                        className={`p-3 rounded-xl border-2 text-sm font-medium transition-all ${formData.kategori === kategori
                                                                ? "border-primary-500 bg-primary-50 text-primary-700 shadow-sm"
                                                                : "border-gray-200 bg-white text-gray-600 hover:border-primary-200 hover:bg-gray-50"
                                                            }`}
                                                        disabled={status === "submitting"}
                                                    >
                                                        {kategori}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Judul Tugas Field */}
                                        <div className="col-span-1 md:col-span-2 mt-4">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Judul atau Topik Tugas</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                    <FileText className="h-5 w-5 text-primary-500" />
                                                </div>
                                                <input
                                                    type="text"
                                                    name="judul"
                                                    value={formData.judul}
                                                    onChange={handleChange}
                                                    className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none font-medium text-gray-800"
                                                    placeholder="Misal: Laporan Pengamatan Pertumbuhan Selada Umur 14 HST"
                                                    required
                                                    disabled={status === "submitting"}
                                                />
                                            </div>
                                        </div>

                                        {/* Link Lampiran Field */}
                                        <div className="col-span-1 md:col-span-2">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Link File Lampiran (Kalo Ada)</label>
                                            <p className="text-xs text-gray-500 mb-2">Paste link Google Drive, Docs, atau penyimpanan online lainnya (Buka akses public).</p>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                    <LinkIcon className="h-5 w-5 text-primary-500" />
                                                </div>
                                                <input
                                                    type="url"
                                                    name="link"
                                                    value={formData.link}
                                                    onChange={handleChange}
                                                    className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none font-medium text-gray-800"
                                                    placeholder="https://docs.google.com/..."
                                                    disabled={status === "submitting"}
                                                />
                                            </div>
                                        </div>

                                        {/* Catatan Field */}
                                        <div className="col-span-1 md:col-span-2">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Catatan Tambahan</label>
                                            <textarea
                                                name="catatan"
                                                value={formData.catatan}
                                                onChange={handleChange}
                                                rows="4"
                                                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none font-medium text-gray-800 resize-none"
                                                placeholder="Ada pesan, kesan, atau kendala selama ngerjain tugas ini? Ceritain aja.."
                                                disabled={status === "submitting"}
                                            ></textarea>
                                        </div>
                                    </div>

                                    <div className="pt-6 border-t border-gray-100">
                                        <button
                                            type="submit"
                                            disabled={status === "submitting" || isLoadingNames}
                                            className="w-full btn-primary flex items-center justify-center py-4 text-lg shadow-primary-500/25 group disabled:opacity-70 disabled:cursor-not-allowed"
                                        >
                                            {status === "submitting" ? (
                                                <>
                                                    <Loader2 className="w-6 h-6 mr-3 animate-spin text-white" />
                                                    Mengirim Tugas...
                                                </>
                                            ) : (
                                                <>
                                                    <Send className="w-5 h-5 mr-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                                    Kumpulkan Sekarang
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </motion.form>
                            )}
                        </AnimatePresence>

                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default Tugas
