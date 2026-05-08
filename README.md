# Website Pertanian Milenial

Website resmi ekstrakurikuler Pertanian Milenial - platform modern untuk edukasi pertanian berkelanjutan.

## 🌱 Tentang Proyek

Website ini dibangun untuk Ekstrakurikuler Pertanian Milenial yang berfokus pada:
- Edukasi pertanian modern (hidroponik, urban farming, smart agriculture)
- Manajemen konten dinamis dengan Netlify CMS
- Sistem pendaftaran terintegrasi dengan Google Sheets
- Desain responsif dan user-friendly

## 🚀 Teknologi yang Digunakan

- **Frontend**: React.js + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router
- **Animasi**: Framer Motion
- **CMS**: Netlify CMS
- **Form Backend**: Google Apps Script + Google Sheets
- **Hosting**: Netlify
- **Icons**: Lucide React

## 📁 Struktur Proyek

\`\`\`
src/
├── components/          # Komponen reusable
│   ├── Navbar.jsx
│   └── Footer.jsx
├── pages/              # Halaman utama
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Programs.jsx
│   ├── Gallery.jsx
│   ├── Articles.jsx
│   ├── ArticleDetail.jsx
│   ├── RegistrationCatalog.jsx
│   ├── Registration.jsx
│   └── Admin.jsx
├── App.jsx
└── main.jsx

public/
├── admin/              # Netlify CMS
│   ├── config.yml
│   └── index.html
└── google-apps-script.js
\`\`\`

## 🛠️ Setup dan Instalasi

### 1. Clone Repository
\`\`\`bash
git clone <repository-url>
cd pertanian-milenial-website
\`\`\`

### 2. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 3. Setup Environment
\`\`\`bash
cp .env.example .env
# Edit .env dengan konfigurasi Anda
\`\`\`

### 4. Setup Google Apps Script
1. Buka [Google Apps Script](https://script.google.com)
2. Buat project baru
3. Copy kode dari `public/google-apps-script.js`
4. Deploy sebagai web app
5. Update URL endpoint di `src/pages/Registration.jsx`

### 5. Setup Google Sheets
1. Buat Google Spreadsheet baru
2. Copy ID spreadsheet
3. Update `SPREADSHEET_ID` di Google Apps Script

### 6. Setup Netlify CMS
1. Enable Netlify Identity di dashboard Netlify
2. Enable Git Gateway
3. Invite users untuk akses admin

### 7. Development
\`\`\`bash
npm run dev
\`\`\`

### 8. Build untuk Production
\`\`\`bash
npm run build
\`\`\`

## 📝 Konfigurasi Netlify CMS

File konfigurasi CMS ada di `public/admin/config.yml`. Anda dapat:
- Menambah/edit koleksi konten
- Mengatur field untuk artikel
- Kustomisasi workflow editorial

## 🎨 Kustomisasi Desain

### Warna Utama
\`\`\`css
/* Tailwind config */
primary: {
  500: '#85C88A', // Hijau lemon
  600: '#16a34a',
  // ...
}
earth: {
  800: '#8B4513', // Cokelat tanah
  // ...
}
\`\`\`

### Font
Website menggunakan Inter font dari Google Fonts.

## 📱 Fitur Utama

### 1. Halaman Utama
- Hero section dengan CTA
- Statistik ekstrakurikuler
- Fitur unggulan
- Call-to-action

### 2. Manajemen Artikel
- CRUD artikel via Netlify CMS
- Kategori dan tags
- Artikel unggulan
- Search dan filter
- Markdown support

### 3. Galeri Interaktif
- Filter berdasarkan kategori
- Modal view dengan navigasi
- Responsive grid layout

### 4. Sistem Pendaftaran
- Form validation
- Integrasi Google Sheets
- Email notification
- Status tracking

### 5. Admin Dashboard
- Netlify CMS integration
- User authentication
- Content management
- Media upload

## 🚀 Deployment

### Netlify (Recommended)
1. Connect repository ke Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Enable Netlify Identity
5. Configure environment variables

### Manual Deployment
\`\`\`bash
npm run build
# Upload folder 'dist' ke hosting provider
\`\`\`

## 🔧 Maintenance

### Update Konten
- Artikel: Akses `/admin` untuk mengelola artikel
- Galeri: Upload gambar via CMS
- Pengaturan: Edit melalui admin panel

### Monitoring Form
- Cek Google Sheets untuk pendaftaran baru
- Monitor email notifications
- Update status pendaftaran

## 📞 Support

Untuk pertanyaan teknis atau bantuan:
- Email: pertanianmilenial@sekolah.sch.id
- WhatsApp: +62 812-3456-7890

## 📄 License

© 2024 Pertanian Milenial. All rights reserved.

---

**Dibuat dengan ❤️ untuk masa depan pertanian Indonesia**
