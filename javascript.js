// ===== KONFIGURASI (WAJIB DIISI) =====
const GAS_URL = 'https://script.google.com/macros/s/AKfycbwtPNWh6G4fWKvsP0jZGwDArJj9SkniVtk3DIQ-ClYFow40DpdLejiMZgZyeR1ymh6J0Q/exec';
const GOOGLE_CLIENT_ID = ''; // kosongkan jika tidak memakai login Google

    /* =====================================================================
     * MY BK PRO — Sistem Administrasi Bimbingan dan Konseling
     * Seluruh modul (a–m), Auth progresif, AI Gemini, Ekspor PDF/Word A4
     * ===================================================================== */

    const STORAGE_KEY = 'my_bk_pro_db_v2';
    const AUTH_KEY = 'my_bk_pro_auth_v2';
    const LOCK_KEY = 'my_bk_pro_lock_v2';

    // Logo default vektor SVG instansi (tanpa dependensi URL eksternal)
    const DEFAULT_LOGO_SVG =
      'data:image/svg+xml;utf8,' +
      encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1E3A5F"/>
            <stop offset="100%" stop-color="#0F2440"/>
          </linearGradient>
        </defs>
        <path d="M60 6 L108 24 V60 C108 88 86 106 60 114 C34 106 12 88 12 60 V24 Z" fill="url(#g)" stroke="#7DB9E8" stroke-width="4"/>
        <path d="M60 22 L92 35 V58 C92 78 77 92 60 98 C43 92 28 78 28 58 V35 Z" fill="none" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="2"/>
        <path d="M36 66 L60 52 L84 66 L60 80 Z" fill="#7DB9E8"/>
        <rect x="44" y="42" width="32" height="16" rx="3" fill="#FFFFFF"/>
        <line x1="60" y1="42" x2="60" y2="58" stroke="#1E3A5F" stroke-width="2"/>
        <circle cx="60" cy="34" r="6" fill="#FDE68A"/>
      </svg>`);

    // Daftar Navigasi Modul Utama (a–m)
    const NAV_ITEMS = [
      { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard', mobilePrimary: true },
      { id: 'students', label: 'Data Siswa', icon: 'users', mobilePrimary: true },
      { id: 'rpl', label: 'RPL & AI', icon: 'sparkles', mobilePrimary: true },
      { id: 'violations', label: 'Poin Pelanggaran', icon: 'alert-triangle', mobilePrimary: false },
      { id: 'journal', label: 'Jurnal BK', icon: 'book-open', mobilePrimary: false },
      { id: 'progress', label: 'Perkembangan', icon: 'trending-up', mobilePrimary: false },
      { id: 'counseling', label: 'Konseling', icon: 'message-square-heart', mobilePrimary: true },
      { id: 'letters', label: 'Surat Otomatis', icon: 'mail-check', mobilePrimary: false },
      { id: 'folders', label: 'Manajemen Berkas', icon: 'folder-open', mobilePrimary: false },
      { id: 'settings', label: 'Pengaturan', icon: 'settings', mobilePrimary: false },
    ];

    // Daftar Template Surat Otomatis BK
    const LETTER_TEMPLATES = [
      {
        id: 'panggilan_ortu',
        code: 'SP-OT',
        name: 'Surat Panggilan Orang Tua',
        perihal: 'Undangan Konsultasi dan Pembinaan Siswa',
        desc: 'Undangan resmi untuk orang tua/wali terkait kehadiran atau poin pelanggaran.',
      },
      {
        id: 'perjanjian_siswa',
        code: 'PP-BK',
        name: 'Surat Perjanjian Siswa',
        perihal: 'Surat Pernyataan Komitmen Disiplin Siswa',
        desc: 'Komitmen tertulis peserta didik untuk memperbaiki sikap dan tata tertib.',
      },
      {
        id: 'home_visit',
        code: 'ST-HV',
        name: 'Surat Tugas Home Visit',
        perihal: 'Surat Tugas Kunjungan Rumah (Home Visit)',
        desc: 'Penugasan Guru BK melakukan kunjungan pendampingan ke rumah wali siswa.',
      },
      {
        id: 'rekomendasi_bk',
        code: 'SR-BK',
        name: 'Surat Rekomendasi BK',
        perihal: 'Surat Keterangan & Rekomendasi Bimbingan Konseling',
        desc: 'Rekomendasi siswa berprestasi untuk beasiswa, organisasi, atau seleksi.',
      },
      {
        id: 'alih_tangan',
        code: 'AT-KS',
        name: 'Surat Alih Tangan Kasus',
        perihal: 'Pengantar Alih Tangan Kasus (Referral) Rahasia',
        desc: 'Rujukan profesional ke psikolog, konselor ahli, atau fasilitas kesehatan.',
      },
    ];

    // Preset Pelanggaran Umum
    const VIOLATION_PRESETS = [
      { category: 'Kedisiplinan', description: 'Terlambat hadir lebih dari 15 menit', points: 5 },
      { category: 'Kerapian', description: 'Seragam / atribut tidak sesuai ketentuan', points: 5 },
      { category: 'Kehadiran', description: 'Membolos jam pelajaran tertentu', points: 15 },
      { category: 'Kehadiran', description: 'Tidak hadir tanpa keterangan (Alpha)', points: 10 },
      { category: 'Etika', description: 'Menggunakan ponsel saat KBM tanpa izin', points: 10 },
      { category: 'Etika', description: 'Berbicara tidak sopan kepada guru/teman', points: 25 },
      { category: 'Berat', description: 'Perkelahian / perundungan di lingkungan sekolah', points: 50 },
    ];

    const COUNSELING_DOMAINS = ['Pribadi', 'Sosial', 'Belajar', 'Karier'];

    /* =====================================================================
     * UTILITAS UMUM
     * ===================================================================== */
    function uid(prefix = 'id') {
      return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
    }

    function esc(str) {
      if (str === null || str === undefined) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function safeParse(jsonStr, fallback) {
      try {
        const val = JSON.parse(jsonStr);
        return val ?? fallback;
      } catch (e) {
        return fallback;
      }
    }

    function isoDateOffset(days = 0) {
      const d = new Date();
      d.setDate(d.getDate() + days);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    }

    function formatDateID(iso) {
      if (!iso) return '-';
      const parts = String(iso).slice(0, 10).split('-').map(Number);
      if (parts.length !== 3 || parts.some(isNaN)) return String(iso);
      const months = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
      ];
      return `${parts[2]} ${months[parts[1] - 1] || ''} ${parts[0]}`;
    }

    function formatDayDateID(iso) {
      if (!iso) return '-';
      const parts = String(iso).slice(0, 10).split('-').map(Number);
      if (parts.length !== 3 || parts.some(isNaN)) return String(iso);
      const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
      const d = new Date(parts[0], parts[1] - 1, parts[2]);
      return `${days[d.getDay()] || ''}, ${formatDateID(iso)}`;
    }

    function formatDateShort(iso) {
      if (!iso) return '-';
      const parts = String(iso).slice(0, 10).split('-').map(Number);
      if (parts.length !== 3 || parts.some(isNaN)) return String(iso);
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
      return `${String(parts[2]).padStart(2, '0')} ${months[parts[1] - 1] || ''} ${parts[0]}`;
    }

    function refreshIcons() {
      try {
        if (window.lucide && typeof window.lucide.createIcons === 'function') {
          window.lucide.createIcons();
        }
      } catch (err) {
        console.warn('Lucide icons skip:', err);
      }
    }

    function showToast(message, type = 'info') {
      const root = document.getElementById('toast-root');
      if (!root) return;
      const styles = {
        success: 'bg-status-activeBg text-status-activeText border-green-200',
        error: 'bg-status-dangerBg text-status-dangerText border-red-200',
        warning: 'bg-status-pendingBg text-status-pendingText border-amber-200',
        info: 'bg-navy text-white border-navy-deep',
      };
      const icons = {
        success: 'check-circle-2',
        error: 'x-circle',
        warning: 'alert-triangle',
        info: 'info',
      };
      const el = document.createElement('div');
      el.className = `pointer-events-auto flex items-start gap-2.5 px-4 py-3 rounded-ctrl border shadow-paper text-xs sm:text-sm font-medium transition-all duration-200 ${styles[type] || styles.info}`;
      el.innerHTML = `<i data-lucide="${icons[type] || 'info'}" class="w-4 h-4 shrink-0 mt-0.5"></i><span class="flex-1 leading-snug">${esc(message)}</span>`;
      root.appendChild(el);
      refreshIcons();
      setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(6px)';
        setTimeout(() => el.remove(), 220);
      }, 3400);
    }

    function copyText(text, label = 'Teks') {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(`${label} berhasil disalin.`, 'success');
      } catch (e) {
        showToast(`Gagal menyalin ${label}.`, 'error');
      }
    }

    function openModal(html, maxWidthClass = 'max-w-2xl') {
      const root = document.getElementById('modal-root');
      if (!root) return;
      root.innerHTML = `
        <div class="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-5 bg-slate-900/55 backdrop-blur-[1px]" onclick="if(event.target===this) closeModal()">
          <div class="w-full ${maxWidthClass} max-h-[92vh] overflow-y-auto bg-white rounded-card shadow-paper border border-borderSlate view-enter">
            ${html}
          </div>
        </div>
      `;
      refreshIcons();
    }

    function closeModal() {
      const root = document.getElementById('modal-root');
      if (root) root.innerHTML = '';
    }

    // Dialog konfirmasi pengganti confirm() native
    let pendingConfirmCb = null;
    function openConfirm(title, message, onConfirm, confirmLabel = 'Ya, Hapus') {
      pendingConfirmCb = onConfirm;
      openModal(`
        <div class="p-6 space-y-4">
          <div class="flex items-start gap-3">
            <div class="w-10 h-10 rounded-full bg-status-dangerBg text-status-dangerText flex items-center justify-center shrink-0">
              <i data-lucide="alert-triangle" class="w-5 h-5"></i>
            </div>
            <div>
              <h3 class="text-base font-semibold text-ink">${esc(title)}</h3>
              <p class="text-sm text-ink-muted mt-1 leading-relaxed">${esc(message)}</p>
            </div>
          </div>
          <div class="flex justify-end gap-2 pt-2 border-t border-borderSlate">
            <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-ctrl border border-borderSlate text-sm font-medium text-ink hover:bg-surface">Batal</button>
            <button type="button" onclick="executePendingConfirm()" class="px-4 py-2 rounded-ctrl bg-red-700 text-white text-sm font-semibold hover:bg-red-800">${esc(confirmLabel)}</button>
          </div>
        </div>
      `, 'max-w-md');
    }

    function executePendingConfirm() {
      const fn = pendingConfirmCb;
      pendingConfirmCb = null;
      closeModal();
      if (typeof fn === 'function') fn();
    }

    function statusBadge(label) {
      const l = String(label || '').toLowerCase();
      if (['published', 'aktif', 'selesai', 'stabil', 'meningkat', 'disetujui'].some((k) => l.includes(k))) {
        return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-status-activeBg text-status-activeText whitespace-nowrap">${esc(label)}</span>`;
      }
      if (['pending', 'proses', 'tindak lanjut', 'pemantauan', 'perlu perhatian'].some((k) => l.includes(k))) {
        return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-status-pendingBg text-status-pendingText whitespace-nowrap">${esc(label)}</span>`;
      }
      if (['melewati', 'kritis', 'peringatan', 'berat', 'ditolak', 'terlambat'].some((k) => l.includes(k))) {
        return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-status-dangerBg text-status-dangerText whitespace-nowrap">${esc(label)}</span>`;
      }
      return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-status-draftBg text-status-draftText whitespace-nowrap">${esc(label)}</span>`;
    }

    /* =====================================================================
     * BASIS DATA CONTOH (SEED) & PERSISTENSI LOCALSTORAGE
     * ===================================================================== */
    function createSeedDB() {
      return {
        school: {
          parentOrg: 'PEMERINTAH PROVINSI KALIMANTAN SELATAN',
          subOrg: 'DINAS PENDIDIKAN DAN KEBUDAYAAN',
          name: 'SMA NEGERI 1 BANJARMASIN',
          npsn: '30304281',
          address: 'Jl. Mulawarman No. 25, Teluk Dalam, Kec. Banjarmasin Tengah, Kota Banjarmasin',
          postalCode: '70117',
          city: 'Banjarmasin',
          phone: '(0511) 3352412',
          email: 'bk@sman1bjm.sch.id',
          website: 'www.sman1bjm.sch.id',
          tagline: 'Unit Layanan Bimbingan dan Konseling (BK)',
          logoDataUrl: DEFAULT_LOGO_SVG,
          thresholdPoints: 50,
          criticalPoints: 100,
          academicYear: '2026/2027',
          semester: 'Ganjil',
        },
        principal: {
          name: 'Drs. H. Ahmad Fauzi, M.Pd.',
          nip: '19680514 199403 1 007',
          rank: 'Pembina Utama Muda, IV/c',
        },
        counselors: [
          {
            id: 'c_1',
            name: 'Siti Rahmawati, S.Pd., Gr.',
            nip: '19900812 201903 2 011',
            role: 'Koordinator BK',
            phone: '0812-5401-8890',
            email: 'siti.rahmawati@sman1bjm.sch.id',
            classes: 'X IPA 1, XI IPA 2, XII IPS 1',
            isPrimary: true,
          },
          {
            id: 'c_2',
            name: 'M. Rizky Pratama, S.Psi., S.Pd.',
            nip: '19931125 202203 1 004',
            role: 'Guru BK',
            phone: '0852-4982-1120',
            email: 'rizky.pratama@sman1bjm.sch.id',
            classes: 'X IPS 1, XI IPS 1, XII IPA 1',
            isPrimary: false,
          },
        ],
        integrations: {
          geminiApiKey: '',
          geminiModel: 'gemini-3.8-flash',
          supabaseUrl: '',
          appsScriptUrl: '',
          driveFolderId: '',
        },
        classes: ['X IPA 1', 'X IPS 1', 'XI IPA 2', 'XI IPS 1', 'XII IPA 1', 'XII IPS 1'],
        students: [
          {
            id: 's_1', nis: '24001', nisn: '0081123401', name: 'Aldi Saputra', className: 'XI IPA 2',
            gender: 'L', birthPlace: 'Banjarmasin', birthDate: '2009-03-14',
            guardian: 'H. Rudi Hartono', guardianPhone: '0812-5100-2211',
            address: 'Jl. Kuripan Gg. 3 No. 12, Banjarmasin', status: 'Aktif',
            notes: 'Perlu pendampingan kedisiplinan jam pertama dan motivasi belajar matematika.',
          },
          {
            id: 's_2', nis: '24002', nisn: '0081123402', name: 'Aulia Putri Maharani', className: 'XI IPA 2',
            gender: 'P', birthPlace: 'Banjarbaru', birthDate: '2009-07-22',
            guardian: 'Nurhayati, S.E.', guardianPhone: '0813-4821-0098',
            address: 'Jl. Veteran Km. 4,5 No. 18, Banjarmasin', status: 'Aktif',
            notes: 'Aktif berorganisasi, minat tinggi di bidang kesehatan dan kedokteran.',
          },
          {
            id: 's_3', nis: '24003', nisn: '0081123403', name: 'Bagas Kurniawan', className: 'XII IPS 1',
            gender: 'L', birthPlace: 'Martapura', birthDate: '2008-11-05',
            guardian: 'Supardi', guardianPhone: '0853-4900-7761',
            address: 'Jl. Belitung Darat No. 40, Banjarmasin', status: 'Aktif',
            notes: 'Mulai fokus persiapan SNBT & manajemen waktu belajar di rumah.',
          },
          {
            id: 's_4', nis: '24004', nisn: '0091123404', name: 'Citra Lestari', className: 'X IPA 1',
            gender: 'P', birthPlace: 'Banjarmasin', birthDate: '2010-02-19',
            guardian: 'Dwi Santoso', guardianPhone: '0812-5099-3412',
            address: 'Jl. Pangeran Hidayatullah No. 9, Banjarmasin', status: 'Aktif',
            notes: 'Adaptasi lingkungan SMA cukup baik, cenderung pendiam saat diskusi kelas.',
          },
          {
            id: 's_5', nis: '24005', nisn: '0081123405', name: 'Daffa Ramadhan', className: 'XI IPS 1',
            gender: 'L', birthPlace: 'Tanipah', birthDate: '2009-09-02',
            guardian: 'M. Yusuf', guardianPhone: '0821-5532-9910',
            address: 'Jl. Alalak Utara RT 05, Banjarmasin', status: 'Aktif',
            notes: 'Membutuhkan penguatan komitmen kehadiran dan komunikasi dengan wali.',
          },
          {
            id: 's_6', nis: '24006', nisn: '0091123406', name: 'Nabila Khairunnisa', className: 'X IPA 1',
            gender: 'P', birthPlace: 'Banjarmasin', birthDate: '2010-05-30',
            guardian: 'Rahmatullah', guardianPhone: '0813-5112-6620',
            address: 'Jl. Kayu Tangi Komplek Permai Blok B-4', status: 'Aktif',
            notes: 'Prestasi akademik unggul, calon peserta olimpiade sains.',
          },
          {
            id: 's_7', nis: '24007', nisn: '0071123407', name: 'Rendi Wijaya', className: 'XII IPA 1',
            gender: 'L', birthPlace: 'Pelaihari', birthDate: '2008-01-11',
            guardian: 'Wijaya Kusuma', guardianPhone: '0812-4902-8876',
            address: 'Jl. S. Parman No. 72, Banjarmasin', status: 'Aktif',
            notes: 'Konsultasi pilihan program studi teknik informatika.',
          },
          {
            id: 's_8', nis: '24008', nisn: '0081123408', name: 'Zahra Salsabila', className: 'X IPS 1',
            gender: 'P', birthPlace: 'Banjarmasin', birthDate: '2010-08-17',
            guardian: 'Hj. Faridah', guardianPhone: '0815-2100-4455',
            address: 'Jl. Ahmad Yani Km. 3,5 No. 5, Banjarmasin', status: 'Aktif',
            notes: 'Sangat baik dalam komunikasi interpersonal dan kepemimpinan OSIS.',
          },
        ],
        violations: [
          { id: 'v_1', studentId: 's_1', date: isoDateOffset(-22), category: 'Kedisiplinan', description: 'Terlambat hadir lebih dari 15 menit pada jam pertama', points: 10, action: 'Teguran lisan & pencatatan buku piket', status: 'Selesai' },
          { id: 'v_2', studentId: 's_1', date: isoDateOffset(-14), category: 'Kehadiran', description: 'Membolos pada jam pelajaran ke-5 dan ke-6', points: 25, action: 'Konseling individual & peringatan tertulis', status: 'Tindak Lanjut' },
          { id: 'v_3', studentId: 's_1', date: isoDateOffset(-5), category: 'Etika', description: 'Tidak mengindahkan arahan guru piket & membawa atribut terlarang', points: 25, action: 'Persiapan surat panggilan orang tua', status: 'Tindak Lanjut' },
          { id: 'v_4', studentId: 's_5', date: isoDateOffset(-12), category: 'Kehadiran', description: 'Tidak hadir tanpa keterangan (Alpha) selama 2 hari', points: 20, action: 'Konfirmasi telepon wali siswa', status: 'Tindak Lanjut' },
          { id: 'v_5', studentId: 's_5', date: isoDateOffset(-3), category: 'Kerapian', description: 'Seragam tidak lengkap pada upacara bendera', points: 10, action: 'Pembinaan kerapian di ruang BK', status: 'Selesai' },
          { id: 'v_6', studentId: 's_3', date: isoDateOffset(-18), category: 'Kedisiplinan', description: 'Terlambat masuk kelas setelah istirahat kedua', points: 5, action: 'Teguran lisan guru mata pelajaran', status: 'Selesai' },
        ],
        rpls: [
          {
            id: 'rpl_1',
            title: 'Manajemen Waktu & Disiplin Belajar Efektif',
            domain: 'Belajar',
            serviceType: 'Bimbingan Klasikal',
            className: 'XI IPA 2',
            semester: 'Ganjil 2026/2027',
            duration: '1 x 45 Menit',
            date: isoDateOffset(-4),
            status: 'Published',
            objective: '1. Peserta didik mampu mengidentifikasi penyebab penundaan belajar.\n2. Peserta didik menyusun jadwal belajar mingguan berbasis prioritas Eisenhower.\n3. Peserta didik berkomitmen mengurangi keterlambatan dan meningkatkan fokus kelas.',
            content: 'A. Tahap Awal (10 menit): Salam, ice breaking "Batu-Kerikil-Pasir", dan apersepsi tujuan layanan.\nB. Tahap Inti (25 menit): Tayangan studi kasus manajemen waktu, diskusi kelompok kecil mengisi LKPD Matriks Prioritas, dan presentasi singkat.\nC. Tahap Penutup (10 menit): Refleksi, kesimpulan bersama, dan pembagian kontrak jadwal belajar.',
            method: 'Diskusi kelompok, studi kasus, LKPD digital/cetak, LCD proyektor.',
            evaluation: 'Evaluasi Proses: Keaktifan siswa dalam diskusi (lembar observasi).\nEvaluasi Hasil: Angket refleksi pemahaman dan ketepatan penyusunan jadwal belajar 1 minggu.',
          },
          {
            id: 'rpl_2',
            title: 'Etika Pergaulan Digital & Pencegahan Cyberbullying',
            domain: 'Sosial',
            serviceType: 'Bimbingan Klasikal',
            className: 'X IPA 1',
            semester: 'Ganjil 2026/2027',
            duration: '2 x 45 Menit',
            date: isoDateOffset(-1),
            status: 'Published',
            objective: '1. Peserta didik memahami dampak psikologis dan hukum perundungan siber.\n2. Peserta didik mampu menerapkan sikap empati dalam berkomunikasi di media sosial.',
            content: 'A. Pendahuluan: Dinamika kelompok "Pesan Berantai".\nB. Inti: Analisis contoh kasus komentar media sosial, simulasi respons asertif, dan deklarasi etika digital kelas.\nC. Penutup: Evaluasi reflektif dan tindak lanjut konseling bagi siswa terdampak.',
            method: 'Role play, diskusi reflektif, poster edukatif.',
            evaluation: 'Skala sikap etika digital sebelum dan sesudah layanan serta komitmen kelas.',
          },
          {
            id: 'rpl_3',
            title: 'Eksplorasi Minat, Bakat & Pemilihan Studi Lanjut (SNBT)',
            domain: 'Karier',
            serviceType: 'Bimbingan Kelompok',
            className: 'XII IPS 1',
            semester: 'Ganjil 2026/2027',
            duration: '1 x 45 Menit',
            date: isoDateOffset(2),
            status: 'Draft',
            objective: 'Peserta didik dapat memetakan 2 pilihan program studi perguruan tinggi yang selaras dengan hasil asesmen RIASEC dan kondisi keluarga.',
            content: 'A. Pengantar asesmen diri.\nB. Pembacaan profil minat RIASEC dan pemetaan jurusan.\nC. Rencana belajar menghadapi seleksi nasional.',
            method: 'Asesmen minat, curah pendapat, lembar perencanaan karier.',
            evaluation: 'Dokumen portofolio rencana karier siswa.',
          },
        ],
        journals: [
          {
            id: 'j_1', period: 'harian', date: isoDateOffset(0), title: 'Layanan Konseling Pagi & Evaluasi Kehadiran',
            content: '<ul><li>Menerima laporan piket keterlambatan siswa kelas XI IPA 2.</li><li>Melakukan sesi konseling individual lanjutan dengan Aldi Saputra terkait komitmen hadir tepat waktu.</li><li>Menyiapkan draf surat panggilan orang tua untuk penandatanganan Kepala Sekolah.</li></ul>',
            followUp: 'Konfirmasi kehadiran wali Aldi pada hari Senin pukul 09.00 WITA.',
          },
          {
            id: 'j_2', period: 'mingguan', date: isoDateOffset(-2), title: 'Rekap Layanan Minggu ke-4 Bulan Desember',
            content: '<ul><li>Terlaksana 2 layanan bimbingan klasikal (X IPA 1 dan XI IPA 2).</li><li>3 sesi konseling individual bidang belajar & pribadi.</li><li>1 sesi konseling kelompok strategi SNBT kelas XII IPS 1.</li></ul>',
            followUp: 'Tindak lanjut home visit Daffa Ramadhan bila alfa kembali terjadi.',
          },
          {
            id: 'j_3', period: 'bulanan', date: isoDateOffset(-10), title: 'Laporan Bulanan Layanan BK — Desember 2026',
            content: '<p>Tingkat ketercapaian program semester ganjil mencapai <strong>92%</strong>. Kasus keterlambatan menurun dibanding bulan lalu, namun satu peserta didik melewati ambang batas poin peringatan (60/50) sehingga perlu pendampingan bersama orang tua.</p>',
            followUp: 'Koordinasi berkala dengan wali kelas dan kepala sekolah.',
          },
          {
            id: 'j_4', period: 'tahunan', date: isoDateOffset(-25), title: 'Evaluasi Program Tahunan BK 2026/2027',
            content: '<p>Secara umum program layanan dasar, responsif, perencanaan individual, dan dukungan sistem berjalan tertib. Fokus semester genap meliputi pemantapan karier kelas XII, pencegahan perundungan, dan penguatan kolaborasi orang tua.</p>',
            followUp: 'Menyusun rencana kebutuhan asesmen diagnostik awal tahun ajaran baru.',
          },
        ],
        progressNotes: [
          { id: 'p_1', studentId: 's_1', date: isoDateOffset(-4), domain: 'Pribadi', trend: 'Perlu Perhatian', score: 52, note: 'Sudah mulai terbuka menceritakan kendala bangun pagi dan waktu bermain gim malam hari. Berkomitmen membuat alarm ganda.', followUp: 'Monitoring absensi 2 minggu bersama wali kelas & orang tua.' },
          { id: 'p_2', studentId: 's_2', date: isoDateOffset(-6), domain: 'Karier', trend: 'Meningkat', score: 92, note: 'Konsisten mempertahankan nilai biologi dan kimia di atas 88. Sangat siap mengikuti bimbingan SNBP kedokteran.', followUp: 'Siapkan surat rekomendasi prestasi bila diperlukan.' },
          { id: 'p_3', studentId: 's_4', date: isoDateOffset(-8), domain: 'Sosial', trend: 'Meningkat', score: 78, note: 'Keberanian berbicara di forum kelompok meningkat signifikan setelah 2 sesi pendampingan.', followUp: 'Libatkan dalam kegiatan diskusi kelompok kecil.' },
          { id: 'p_4', studentId: 's_5', date: isoDateOffset(-2), domain: 'Belajar', trend: 'Stabil', score: 66, note: 'Kehadiran mulai membaik selama 5 hari terakhir meski masih perlu pengingat tugas rumah.', followUp: 'Cek berkala buku penghubung siswa.' },
        ],
        counselingIndividual: [
          {
            id: 'ci_1', studentId: 's_1', date: isoDateOffset(-4), time: '09:15',
            domain: 'Pribadi', approach: 'SFBC (Solution-Focused Brief Counseling)',
            summary: 'Siswa mengakui sering begadang karena gim daring sehingga terlambat dan kehilangan fokus. Bersama konselor menyepakati jadwal tidur pukul 22.00 dan membatasi gim hanya akhir pekan.',
            followUp: 'Pertemuan evaluasi 7 hari ke depan dan komunikasi dengan orang tua.',
            status: 'Tindak Lanjut', confidential: true,
          },
          {
            id: 'ci_2', studentId: 's_3', date: isoDateOffset(-9), time: '10:30',
            domain: 'Karier', approach: 'Trait and Factor',
            summary: 'Membahas pilihan jurusan Hukum vs Manajemen. Hasil pemetaan menunjukkan kecenderungan kuat pada komunikasi publik dan manajemen organisasi.',
            followUp: 'Siswa mencari informasi daya tampung 2 PTN tujuan.',
            status: 'Selesai', confidential: false,
          },
          {
            id: 'ci_3', studentId: 's_4', date: isoDateOffset(-11), time: '13:00',
            domain: 'Sosial', approach: 'Client-Centered',
            summary: 'Siswa merasa cemas saat diminta presentasi di depan kelas. Dilatih teknik pernapasan 4-7-8 dan latihan bertahap di kelompok kecil.',
            followUp: 'Observasi keaktifan pada jam pelajaran Bahasa Indonesia.',
            status: 'Selesai', confidential: true,
          },
        ],
        counselingGroup: [
          {
            id: 'cg_1', title: 'Strategi Manajemen Waktu & Persiapan SNBT', date: isoDateOffset(-7), time: '14:00',
            domain: 'Karier', studentIds: ['s_2', 's_3', 's_7'],
            dynamics: 'Anggota kelompok aktif saling berbagi target jurusan dan hambatan belajar. Suasana hangat dan saling mendukung.',
            summary: 'Menyepakati jadwal tryout mandiri setiap Sabtu pagi dan pembagian catatan rangkuman materi antar anggota.',
            followUp: 'Review hasil tryout perdana bulan depan.',
            status: 'Selesai', confidential: false,
          },
          {
            id: 'cg_2', title: 'Penguatan Komitmen Kehadiran & Disiplin Positif', date: isoDateOffset(-1), time: '08:30',
            domain: 'Pribadi', studentIds: ['s_1', 's_5'],
            dynamics: 'Pada tahap awal tampak canggung, namun di tahap inti keduanya terbuka mengenai faktor lingkungan dan kebiasaan malam hari.',
            summary: 'Kedua siswa menandatangani komitmen sederhana untuk hadir 10 menit sebelum bel masuk selama 14 hari berturut-turut.',
            followUp: 'Cek presensi mingguan bersama koordinator BK.',
            status: 'Tindak Lanjut', confidential: true,
          },
        ],
        letters: [
          {
            id: 'lt_1',
            templateId: 'panggilan_ortu',
            number: '421.3/014/SP-OT/XII/2026',
            date: isoDateOffset(0),
            studentId: 's_1',
            attachment: '-',
            perihal: 'Undangan Konsultasi dan Pembinaan Siswa',
            recipient: 'Bapak/Ibu H. Rudi Hartono\nOrang Tua/Wali dari Aldi Saputra (Kelas XI IPA 2)',
            body: 'Dengan hormat,\n\nDalam rangka pembinaan kedisiplinan serta pendampingan perkembangan belajar peserta didik di SMA NEGERI 1 BANJARMASIN, kami mengundang Bapak/Ibu untuk hadir pada:\n\nHari / Tanggal : Senin, ' + formatDateID(isoDateOffset(2)) + '\nWaktu          : 09.00 WITA s.d. selesai\nTempat         : Ruang Bimbingan dan Konseling (BK)\nKeperluan      : Konsultasi pembinaan siswa (akumulasi poin saat ini: 60 poin).\n\nMengingat pentingnya sinergi antara pihak sekolah dan orang tua demi kemajuan putra/putri Bapak/Ibu, besar harapan kami Bapak/Ibu dapat hadir tepat pada waktunya.',
          },
          {
            id: 'lt_2',
            templateId: 'rekomendasi_bk',
            number: '421.3/015/SR-BK/XII/2026',
            date: isoDateOffset(-3),
            studentId: 's_2',
            attachment: '-',
            perihal: 'Surat Keterangan & Rekomendasi Bimbingan Konseling',
            recipient: 'Pihak yang Berkepentingan / Panitia Seleksi',
            body: 'Guru Bimbingan dan Konseling SMA NEGERI 1 BANJARMASIN menerangkan bahwa:\n\nNama Lengkap : Aulia Putri Maharani\nNIS / NISN   : 24002 / 0081123402\nKelas        : XI IPA 2\n\nAdalah benar peserta didik aktif yang mengikuti layanan bimbingan dengan baik dan direkomendasikan untuk mengikuti program pengembangan prestasi, beasiswa, atau seleksi perguruan tinggi sesuai minat dan potensinya.',
          },
        ],
        folders: [
          { id: 'f_root', name: 'Semua Berkas', parentId: null },
          { id: 'f_rpl', name: 'RPL & Program BK', parentId: 'f_root' },
          { id: 'f_surat', name: 'Arsip Surat Resmi', parentId: 'f_root' },
          { id: 'f_asesmen', name: 'Hasil Asesmen Siswa', parentId: 'f_root' },
          { id: 'f_kasus', name: 'Dokumen Kasus & Home Visit', parentId: 'f_root' },
        ],
        files: [
          { id: 'fl_1', folderId: 'f_rpl', name: 'RPL_Manajemen_Waktu_XI_IPA_2.pdf', type: 'PDF', size: '248 KB', uploadedAt: isoDateOffset(-4), dataUrl: '' },
          { id: 'fl_2', folderId: 'f_surat', name: 'SP_Aldi_Saputra_Des2026.docx', type: 'DOC', size: '112 KB', uploadedAt: isoDateOffset(0), dataUrl: '' },
          { id: 'fl_3', folderId: 'f_asesmen', name: 'Rekap_AKPD_Kelas_XI_2026.xlsx', type: 'XLS', size: '410 KB', uploadedAt: isoDateOffset(-9), dataUrl: '' },
          { id: 'fl_4', folderId: 'f_kasus', name: 'Dokumentasi_HomeVisit_SmtGanjil.pdf', type: 'PDF', size: '680 KB', uploadedAt: isoDateOffset(-14), dataUrl: '' },
        ],
      };
    }







    let db = createSeedDB();
    let authState = { loggedIn: false, method: '', user: null };
    let lockState = { lockedUntil: 0 };

    // State Antarmuka
    const ui = {
      route: 'admin-login', // 'admin-login' | 'admin-app'
      activeView: 'dashboard',
      moreSheetOpen: false,
      studentSearch: '',
      studentClassFilter: 'ALL',
      studentPage: 1,
      studentPageSize: 6,
      selectedRplId: '',
      violationView: 'log', // 'log' | 'summary'
      violationSearch: '',
      violationClassFilter: 'ALL',
      journalPeriod: 'harian',
      journalSelectedDate: isoDateOffset(0),
      selectedJournalId: '',
      progressSearch: '',
      progressDomainFilter: 'ALL',
      counselingTab: 'individual', // 'individual' | 'group'
      revealConfidentialIds: {},
      selectedLetterId: '',
      selectedFolderId: 'f_root',
      fileSearch: '',
      settingsTab: 'school', // 'school' | 'staff' | 'ai' | 'backup'
      loginError: '',
      currentExport: null,
    };

    let chartTrendInstance = null;
    let chartDomainInstance = null;
    let lockCountdownTimer = null;

    /* =====================================================================
     * HELPER ENTITAS
     * ===================================================================== */
    function getStudent(id) {
      return db.students.find((s) => s.id === id) || null;
    }

    function getStudentPoints(studentId) {
      return db.violations
        .filter((v) => v.studentId === studentId)
        .reduce((sum, v) => sum + (Number(v.points) || 0), 0);
    }

    function getPrimaryCounselor() {
      return db.counselors.find((c) => c.isPrimary) || db.counselors[0] || {
        name: 'Guru BK',
        nip: '-',
        role: 'Guru BK',
      };
    }

    /* =====================================================================
     * ROUTING (KHUSUS ADMIN — TANPA HALAMAN PUBLIK)
     * ===================================================================== */
    function syncRouteFromUrl() {
      const hash = (window.location.hash || '').toLowerCase();
      if (!hash.startsWith('#/admin')) { ui.route = 'public'; return; }
      if (authState.loggedIn) {
        ui.route = 'admin-app';
        if (hash.startsWith('#/admin/')) {
          const sub = hash.replace('#/admin/', '').trim();
          if (sub && NAV_ITEMS.some((n) => n.id === sub)) ui.activeView = sub;
        }
      } else {
        ui.route = 'admin-login';
      }
    }

    function navigate(route, view = null) {
      if (view) ui.activeView = view;
      ui.moreSheetOpen = false;
      closeMoreSheet();
      if (route === 'admin-app' && authState.loggedIn) {
        window.location.hash = `#/admin/${ui.activeView}`;
        ui.route = 'admin-app';
      } else {
        window.location.hash = '#/admin';
        ui.route = 'admin-login';
      }
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    /* =====================================================================
     * AUTENTIKASI ADMIN (ERROR SERAGAM + LOCKOUT 5->10->20 MENIT + GOOGLE)
     * ===================================================================== */
    function isLoginLocked() {
      return lockState.lockedUntil && Date.now() < lockState.lockedUntil;
    }



    function togglePasswordVisibility() {
      const p = document.getElementById('login-password');
      const ico = document.getElementById('login-pass-icon');
      if (!p) return;
      const show = p.type === 'password';
      p.type = show ? 'text' : 'password';
      if (ico) ico.setAttribute('data-lucide', show ? 'eye-off' : 'eye');
      refreshIcons();
    }

    // Google Auth 2.0 (simulasi tanpa batas percobaan, melewati lockout)



    function setupLoginLockTimer() {
      if (lockCountdownTimer) {
        clearInterval(lockCountdownTimer);
        lockCountdownTimer = null;
      }
      if (!isLoginLocked()) return;
      const updateText = () => {
        const el = document.getElementById('lock-countdown');
        const remain = Math.max(0, lockState.lockedUntil - Date.now());
        if (remain <= 0) {
          lockState.lockedUntil = 0;
          saveLock();
          clearInterval(lockCountdownTimer);
          lockCountdownTimer = null;
          ui.loginError = '';
          render();
          return;
        }
        const m = String(Math.floor(remain / 60000)).padStart(2, '0');
        const s = String(Math.floor((remain % 60000) / 1000)).padStart(2, '0');
        if (el) el.textContent = `${m}:${s}`;
      };
      updateText();
      lockCountdownTimer = setInterval(updateText, 1000);
    }

    /* =====================================================================
     * ENGINE DOKUMEN A4, KOP SURAT, EKSPOR PDF & WORD (.DOC)
     * ===================================================================== */
    function buildKopSuratHTML(isWord = false) {
      const sc = db.school;
      const logoSrc = sc.logoDataUrl || DEFAULT_LOGO_SVG;
      const imgSize = isWord ? 'width="68" height="68"' : 'style="width:68px;height:68px;object-fit:contain;"';
      return `
        <table style="width:100%;border-collapse:collapse;border-bottom:3px double #000;padding-bottom:8px;margin-bottom:16px;font-family:'Times New Roman',Times,serif;">
          <tr>
            <td style="width:82px;text-align:center;vertical-align:middle;padding-bottom:8px;">
              <img src="${esc(logoSrc)}" ${imgSize} alt="Logo" />
            </td>
            <td style="text-align:center;vertical-align:middle;padding-bottom:8px;">
              <div style="font-size:11pt;font-weight:bold;letter-spacing:0.3px;">${esc(sc.parentOrg)}</div>
              <div style="font-size:11.5pt;font-weight:bold;">${esc(sc.subOrg)}</div>
              <div style="font-size:14.5pt;font-weight:bold;margin:1px 0;">${esc(sc.name)}</div>
              <div style="font-size:9.2pt;">${esc(sc.tagline || '')}</div>
              <div style="font-size:8.6pt;color:#222;">${esc(sc.address)} ${esc(sc.postalCode || '')} | Telp. ${esc(sc.phone)}</div>
              <div style="font-size:8.4pt;color:#222;">Email: ${esc(sc.email)} | Website: ${esc(sc.website || '-')}</div>
            </td>
            <td style="width:82px;"></td>
          </tr>
        </table>
      `;
    }

    function buildSignatureBlockHTML() {
      const c = getPrimaryCounselor();
      const p = db.principal;
      const today = formatDateID(isoDateOffset(0));
      return `
        <table style="width:100%;border-collapse:collapse;margin-top:28px;font-family:'Times New Roman',Times,serif;font-size:10.5pt;page-break-inside:avoid;">
          <tr>
            <td style="width:50%;vertical-align:top;text-align:left;padding-right:16px;">
              <div>Mengetahui,</div>
              <div>Kepala ${esc(db.school.name)}</div>
              <div style="height:64px;"></div>
              <div style="font-weight:bold;text-decoration:underline;">${esc(p.name)}</div>
              <div>NIP. ${esc(p.nip || '-')}</div>
            </td>
            <td style="width:50%;vertical-align:top;text-align:left;padding-left:24px;">
              <div>${esc(db.school.city || 'Banjarmasin')}, ${today}</div>
              <div>${esc(c.role || 'Guru Bimbingan dan Konseling')}</div>
              <div style="height:64px;"></div>
              <div style="font-weight:bold;text-decoration:underline;">${esc(c.name)}</div>
              <div>NIP. ${esc(c.nip || '-')}</div>
            </td>
          </tr>
        </table>
      `;
    }

    function openExportPreview(title, filenameBase, contentBuilder) {
      ui.currentExport = { title, filenameBase, contentBuilder };
      const previewHtml = contentBuilder(false);
      openModal(`
        <div class="p-4 sm:p-5 border-b border-borderSlate flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-surface sticky top-0 z-10">
          <div>
            <h3 class="text-base font-semibold text-navy">${esc(title)}</h3>
            <p class="text-xs text-ink-muted">Pratinjau kertas A4 lengkap dengan Kop Surat &amp; tanda tangan</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <button onclick="downloadCurrentWord()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-ctrl bg-white border border-borderSlate text-navy text-xs font-semibold hover:border-navy">
              <i data-lucide="file-text" class="w-4 h-4 text-accent-dark"></i> Unduh Word (.doc)
            </button>
            <button onclick="printCurrentDoc()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-ctrl bg-navy text-white text-xs font-semibold hover:bg-navy-deep shadow-soft">
              <i data-lucide="printer" class="w-4 h-4"></i> Cetak / Simpan PDF
            </button>
            <button onclick="closeModal()" class="p-2 rounded-ctrl text-ink-muted hover:bg-white border border-transparent hover:border-borderSlate"><i data-lucide="x" class="w-4 h-4"></i></button>
          </div>
        </div>
        <div class="p-3 sm:p-6 bg-slate-200/75 overflow-x-auto">
          <div class="a4-paper min-w-[540px] max-w-[794px] mx-auto p-8 sm:p-12 shadow-paper rounded-sm">
            ${previewHtml}
          </div>
        </div>
      `, 'max-w-5xl');
    }

    function printCurrentDoc() {
      if (!ui.currentExport) return;
      try {
        const printArea = document.getElementById('print-area');
        if (!printArea) return;
        printArea.innerHTML = ui.currentExport.contentBuilder(false);
        setTimeout(() => {
          window.print();
        }, 120);
      } catch (err) {
        showToast('Gagal membuka dialog cetak PDF.', 'error');
      }
    }

    function downloadCurrentWord() {
      if (!ui.currentExport) return;
      try {
        const body = ui.currentExport.contentBuilder(true);
        const docHtml = `
          <html xmlns:o="urn:schemas-microsoft-com:office:office"
                xmlns:w="urn:schemas-microsoft-com:office:word"
                xmlns="http://www.w3.org/TR/REC-html40">
          <head>
            <meta charset="utf-8" />
            <title>${esc(ui.currentExport.title)}</title>
            <style>
              @page { size: A4; margin: 1.5cm; }
              body { font-family: 'Times New Roman', Times, serif; font-size: 11pt; color: #000; line-height: 1.45; }
              table { border-collapse: collapse; }
            </style>
          </head>
          <body>${body}</body>
          </html>
        `;
        const blob = new Blob(['\ufeff', docHtml], { type: 'application/msword;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${ui.currentExport.filenameBase || 'Dokumen_BK'}.doc`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast('Dokumen Word (.doc) berhasil diunduh.', 'success');
      } catch (e) {
        showToast('Gagal mengunduh file Word.', 'error');
      }
    }

    /* ---------- EKSPOR KHUSUS PER MODUL ---------- */
    function exportRPL(id) {
      const r = db.rpls.find((x) => x.id === id);
      if (!r) return;
      const build = (isWord) => `
        ${buildKopSuratHTML(isWord)}
        <div style="text-align:center;margin-bottom:14px;">
          <div style="font-size:13pt;font-weight:bold;text-decoration:underline;">RENCANA PELAKSANAAN LAYANAN (RPL)</div>
          <div style="font-size:10.5pt;">Bimbingan dan Konseling — Semester ${esc(r.semester)}</div>
        </div>
        <table class="doc-table" style="width:100%;border-collapse:collapse;font-size:10.5pt;margin-bottom:12px;">
          <tr><td style="width:30%;border:1px solid #333;padding:5px;background:#F5F9FC;"><b>Topik / Judul Layanan</b></td><td style="border:1px solid #333;padding:5px;">${esc(r.title)}</td></tr>
          <tr><td style="border:1px solid #333;padding:5px;background:#F5F9FC;"><b>Bidang / Jenis Layanan</b></td><td style="border:1px solid #333;padding:5px;">${esc(r.domain)} / ${esc(r.serviceType)}</td></tr>
          <tr><td style="border:1px solid #333;padding:5px;background:#F5F9FC;"><b>Sasaran Kelas</b></td><td style="border:1px solid #333;padding:5px;">${esc(r.className)}</td></tr>
          <tr><td style="border:1px solid #333;padding:5px;background:#F5F9FC;"><b>Alokasi Waktu / Tanggal</b></td><td style="border:1px solid #333;padding:5px;">${esc(r.duration)} | ${formatDateID(r.date)}</td></tr>
          <tr><td style="border:1px solid #333;padding:5px;background:#F5F9FC;"><b>A. Tujuan Layanan</b></td><td style="border:1px solid #333;padding:5px;white-space:pre-line;">${esc(r.objective)}</td></tr>
          <tr><td style="border:1px solid #333;padding:5px;background:#F5F9FC;"><b>B. Materi &amp; Langkah Kegiatan</b></td><td style="border:1px solid #333;padding:5px;white-space:pre-line;">${esc(r.content)}</td></tr>
          <tr><td style="border:1px solid #333;padding:5px;background:#F5F9FC;"><b>C. Metode &amp; Media</b></td><td style="border:1px solid #333;padding:5px;white-space:pre-line;">${esc(r.method)}</td></tr>
          <tr><td style="border:1px solid #333;padding:5px;background:#F5F9FC;"><b>D. Evaluasi &amp; Tindak Lanjut</b></td><td style="border:1px solid #333;padding:5px;white-space:pre-line;">${esc(r.evaluation)}</td></tr>
        </table>
        ${buildSignatureBlockHTML()}
      `;
      openExportPreview(`RPL — ${r.title}`, `RPL_${r.title.replace(/[^\w]+/g, '_')}`, build);
    }

    function exportViolations(studentId = '') {
      const threshold = Number(db.school.thresholdPoints) || 50;
      const critical = Number(db.school.criticalPoints) || 100;

      // Mode 1: Cetak Catatan Poin Pelanggaran Per Individu
      if (studentId) {
        const s = getStudent(studentId);
        if (!s) {
          showToast('Data siswa tidak ditemukan.', 'warning');
          return;
        }
        const items = db.violations
          .filter((v) => v.studentId === studentId)
          .sort((a, b) => (a.date || '').localeCompare(b.date || ''));
        const totalPoints = items.reduce((sum, v) => sum + (Number(v.points) || 0), 0);
        const statusLabel = totalPoints >= critical
          ? 'Kritis / Pembinaan Berat'
          : totalPoints >= threshold
            ? 'Melewati Ambang Batas Peringatan'
            : totalPoints > 0
              ? 'Dalam Pemantauan / Pembinaan'
              : 'Baik (Tidak Ada Pelanggaran)';
        const statusColor = totalPoints >= threshold ? '#991B1B' : totalPoints > 0 ? '#854D0E' : '#166534';

        const buildIndividual = (isWord) => `
          ${buildKopSuratHTML(isWord)}
          <div style="text-align:center;margin-bottom:14px;">
            <div style="font-size:13pt;font-weight:bold;text-decoration:underline;">CATATAN POIN PELANGGARAN SISWA (INDIVIDU)</div>
            <div style="font-size:10pt;">Ambang Batas Peringatan: ${threshold} Poin | Dicetak: ${formatDateID(isoDateOffset(0))}</div>
          </div>
          <table style="width:100%;border-collapse:collapse;font-size:10.5pt;margin-bottom:14px;font-family:'Times New Roman',Times,serif;">
            <tr><td style="width:26%;padding:2px 0;">Nama Lengkap</td><td style="width:3%;">:</td><td><b>${esc(s.name)}</b></td><td style="width:16%;">Kelas</td><td style="width:3%;">:</td><td>${esc(s.className)}</td></tr>
            <tr><td style="padding:2px 0;">NIS / NISN</td><td>:</td><td>${esc(s.nis)} / ${esc(s.nisn || '-')}</td><td>Total Poin</td><td>:</td><td style="font-weight:bold;color:${statusColor};">${totalPoints} Poin</td></tr>
            <tr><td style="padding:2px 0;">Orang Tua / Wali</td><td>:</td><td>${esc(s.guardian)} (${esc(s.guardianPhone || '-')})</td><td>Status</td><td>:</td><td style="font-weight:bold;color:${statusColor};">${esc(statusLabel)}</td></tr>
            <tr><td style="padding:2px 0;">Alamat</td><td>:</td><td colspan="4">${esc(s.address || '-')}</td></tr>
          </table>
          <table class="doc-table" style="width:100%;border-collapse:collapse;font-size:10pt;">
            <thead>
              <tr>
                <th style="border:1px solid #333;padding:6px;background:#EEF3F8;width:36px;text-align:center;">No</th>
                <th style="border:1px solid #333;padding:6px;background:#EEF3F8;width:94px;">Tanggal</th>
                <th style="border:1px solid #333;padding:6px;background:#EEF3F8;width:104px;">Kategori</th>
                <th style="border:1px solid #333;padding:6px;background:#EEF3F8;">Uraian Pelanggaran</th>
                <th style="border:1px solid #333;padding:6px;background:#EEF3F8;width:54px;text-align:center;">Poin</th>
                <th style="border:1px solid #333;padding:6px;background:#EEF3F8;">Tindakan / Status</th>
              </tr>
            </thead>
            <tbody>
              ${items.length ? items.map((v, i) => `
                <tr>
                  <td style="border:1px solid #333;padding:5px;text-align:center;">${i + 1}</td>
                  <td style="border:1px solid #333;padding:5px;">${formatDateShort(v.date)}</td>
                  <td style="border:1px solid #333;padding:5px;">${esc(v.category)}</td>
                  <td style="border:1px solid #333;padding:5px;">${esc(v.description)}</td>
                  <td style="border:1px solid #333;padding:5px;text-align:center;font-weight:bold;">+${v.points}</td>
                  <td style="border:1px solid #333;padding:5px;">${esc(v.action)} (${esc(v.status)})</td>
                </tr>
              `).join('') : `<tr><td colspan="6" style="border:1px solid #333;padding:12px;text-align:center;">Belum terdapat catatan pelanggaran untuk siswa ini.</td></tr>`}
              <tr>
                <td colspan="4" style="border:1px solid #333;padding:6px;text-align:right;font-weight:bold;background:#F5F9FC;">TOTAL AKUMULASI POIN</td>
                <td style="border:1px solid #333;padding:6px;text-align:center;font-weight:bold;background:#F5F9FC;color:${statusColor};">${totalPoints}</td>
                <td style="border:1px solid #333;padding:6px;font-weight:bold;background:#F5F9FC;color:${statusColor};">${esc(statusLabel)}</td>
              </tr>
            </tbody>
          </table>
          ${buildSignatureBlockHTML()}
        `;
        const safeName = s.name.replace(/[^\w]+/g, '_');
        openExportPreview(`Catatan Poin — ${s.name}`, `Poin_Pelanggaran_${safeName}_${isoDateOffset(0)}`, buildIndividual);
        return;
      }

      // Mode 2: Cetak Rekapitulasi Keseluruhan (Ringkasan per Siswa + Log Lengkap)
      const summaryRows = db.students
        .map((s) => ({
          student: s,
          points: getStudentPoints(s.id),
          count: db.violations.filter((v) => v.studentId === s.id).length,
        }))
        .filter((x) => x.points > 0)
        .sort((a, b) => b.points - a.points);
      const grandTotalPoints = db.violations.reduce((sum, v) => sum + (Number(v.points) || 0), 0);

      const buildAll = (isWord) => `
        ${buildKopSuratHTML(isWord)}
        <div style="text-align:center;margin-bottom:14px;">
          <div style="font-size:13pt;font-weight:bold;text-decoration:underline;">REKAPITULASI POIN PELANGGARAN SISWA (KESELURUHAN)</div>
          <div style="font-size:10pt;">Ambang Batas Peringatan: ${threshold} Poin | Total Kasus: ${db.violations.length} | Dicetak: ${formatDateID(isoDateOffset(0))}</div>
        </div>
        <div style="font-size:10.5pt;font-weight:bold;margin:8px 0 4px 0;">A. Ringkasan Akumulasi Poin per Siswa</div>
        <table class="doc-table" style="width:100%;border-collapse:collapse;font-size:9.8pt;margin-bottom:14px;">
          <thead>
            <tr>
              <th style="border:1px solid #333;padding:5px;background:#EEF3F8;width:34px;text-align:center;">No</th>
              <th style="border:1px solid #333;padding:5px;background:#EEF3F8;">Nama Siswa</th>
              <th style="border:1px solid #333;padding:5px;background:#EEF3F8;width:86px;">Kelas</th>
              <th style="border:1px solid #333;padding:5px;background:#EEF3F8;width:72px;text-align:center;">Kasus</th>
              <th style="border:1px solid #333;padding:5px;background:#EEF3F8;width:80px;text-align:center;">Total Poin</th>
              <th style="border:1px solid #333;padding:5px;background:#EEF3F8;">Status Pembinaan</th>
            </tr>
          </thead>
          <tbody>
            ${summaryRows.length ? summaryRows.map((x, i) => {
              const over = x.points >= threshold;
              return `
                <tr>
                  <td style="border:1px solid #333;padding:4px 5px;text-align:center;">${i + 1}</td>
                  <td style="border:1px solid #333;padding:4px 5px;"><b>${esc(x.student.name)}</b></td>
                  <td style="border:1px solid #333;padding:4px 5px;">${esc(x.student.className)}</td>
                  <td style="border:1px solid #333;padding:4px 5px;text-align:center;">${x.count}</td>
                  <td style="border:1px solid #333;padding:4px 5px;text-align:center;font-weight:bold;color:${over ? '#991B1B' : '#000'};">${x.points}</td>
                  <td style="border:1px solid #333;padding:4px 5px;color:${over ? '#991B1B' : '#000'};font-weight:${over ? 'bold' : 'normal'};">${over ? 'Melewati Ambang Batas' : 'Dalam Pemantauan'}</td>
                </tr>
              `;
            }).join('') : `<tr><td colspan="6" style="border:1px solid #333;padding:8px;text-align:center;">Belum ada siswa dengan poin pelanggaran.</td></tr>`}
          </tbody>
        </table>
        <div style="font-size:10.5pt;font-weight:bold;margin:8px 0 4px 0;">B. Rincian Seluruh Catatan Kejadian Pelanggaran</div>
        <table class="doc-table" style="width:100%;border-collapse:collapse;font-size:9.8pt;">
          <thead>
            <tr>
              <th style="border:1px solid #333;padding:5px;background:#EEF3F8;width:34px;text-align:center;">No</th>
              <th style="border:1px solid #333;padding:5px;background:#EEF3F8;width:88px;">Tanggal</th>
              <th style="border:1px solid #333;padding:5px;background:#EEF3F8;">Nama Siswa / Kelas</th>
              <th style="border:1px solid #333;padding:5px;background:#EEF3F8;">Uraian Pelanggaran</th>
              <th style="border:1px solid #333;padding:5px;background:#EEF3F8;width:54px;text-align:center;">Poin</th>
              <th style="border:1px solid #333;padding:5px;background:#EEF3F8;">Penanganan</th>
            </tr>
          </thead>
          <tbody>
            ${db.violations.length ? db.violations.map((v, i) => {
              const s = getStudent(v.studentId);
              return `
                <tr>
                  <td style="border:1px solid #333;padding:4px 5px;text-align:center;">${i + 1}</td>
                  <td style="border:1px solid #333;padding:4px 5px;">${formatDateShort(v.date)}</td>
                  <td style="border:1px solid #333;padding:4px 5px;"><b>${esc(s?.name || '-')}</b><br/>${esc(s?.className || '-')}</td>
                  <td style="border:1px solid #333;padding:4px 5px;">${esc(v.description)}</td>
                  <td style="border:1px solid #333;padding:4px 5px;text-align:center;font-weight:bold;">+${v.points}</td>
                  <td style="border:1px solid #333;padding:4px 5px;">${esc(v.action)} (${esc(v.status)})</td>
                </tr>
              `;
            }).join('') : `<tr><td colspan="6" style="border:1px solid #333;padding:10px;text-align:center;">Belum ada catatan pelanggaran.</td></tr>`}
            <tr>
              <td colspan="4" style="border:1px solid #333;padding:5px;text-align:right;font-weight:bold;background:#F5F9FC;">TOTAL SELURUH POIN</td>
              <td style="border:1px solid #333;padding:5px;text-align:center;font-weight:bold;background:#F5F9FC;">${grandTotalPoints}</td>
              <td style="border:1px solid #333;padding:5px;background:#F5F9FC;">${db.violations.length} kasus</td>
            </tr>
          </tbody>
        </table>
        ${buildSignatureBlockHTML()}
      `;
      openExportPreview('Rekap Poin Pelanggaran (Keseluruhan)', `Rekap_Pelanggaran_Keseluruhan_${isoDateOffset(0)}`, buildAll);
    }

    function openPrintViolationPicker() {
      const studentsSorted = [...db.students].sort((a, b) => getStudentPoints(b.id) - getStudentPoints(a.id));
      openModal(`
        <div class="p-6 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-semibold text-navy">Cetak Catatan Poin Pelanggaran</h3>
            <button onclick="closeModal()" class="p-1.5 rounded-ctrl text-ink-muted hover:bg-surface"><i data-lucide="x" class="w-5 h-5"></i></button>
          </div>
          <p class="text-xs text-ink-muted leading-relaxed">Pilih siswa untuk mencetak laporan poin pelanggaran <strong>per individu</strong>, atau tekan <strong>Cetak Keseluruhan</strong> untuk rekap semua siswa.</p>
          <div>
            <label class="block text-xs font-medium text-ink mb-1">Pilih Siswa</label>
            <select id="print-violation-student" class="w-full px-3 py-2.5 rounded-ctrl border border-borderSlate text-sm focus:outline-none focus:ring-2 focus:ring-accent">
              ${studentsSorted.map((s) => {
                const pts = getStudentPoints(s.id);
                return `<option value="${s.id}">${esc(s.name)} (${esc(s.className)}) — ${pts} poin</option>`;
              }).join('')}
            </select>
          </div>
          <div class="flex flex-col sm:flex-row justify-between gap-2 pt-3 border-t border-borderSlate">
            <button type="button" onclick="closeModal(); exportViolations();" class="px-4 py-2 rounded-ctrl border border-borderSlate bg-surface text-navy text-xs font-semibold hover:border-navy">
              Cetak Keseluruhan
            </button>
            <div class="flex gap-2 justify-end">
              <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-ctrl border border-borderSlate text-xs font-medium">Batal</button>
              <button type="button" onclick="const sid=document.getElementById('print-violation-student').value; closeModal(); exportViolations(sid);" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-ctrl bg-navy text-white text-xs font-semibold hover:bg-navy-deep">
                <i data-lucide="printer" class="w-3.5 h-3.5"></i> Cetak Individu
              </button>
            </div>
          </div>
        </div>
      `, 'max-w-md');
    }

    function exportJournalPeriod(period) {
      const items = db.journals.filter((j) => j.period === period).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
      const build = (isWord) => `
        ${buildKopSuratHTML(isWord)}
        <div style="text-align:center;margin-bottom:14px;">
          <div style="font-size:13pt;font-weight:bold;text-decoration:underline;">JURNAL LAYANAN BIMBINGAN DAN KONSELING (${esc(period.toUpperCase())})</div>
          <div style="font-size:10pt;">Tahun Ajaran ${esc(db.school.academicYear)} | Dicetak: ${formatDateID(isoDateOffset(0))}</div>
        </div>
        <table class="doc-table" style="width:100%;border-collapse:collapse;font-size:10pt;">
          <thead>
            <tr>
              <th style="border:1px solid #333;padding:6px;background:#EEF3F8;width:36px;">No</th>
              <th style="border:1px solid #333;padding:6px;background:#EEF3F8;width:100px;">Tanggal</th>
              <th style="border:1px solid #333;padding:6px;background:#EEF3F8;width:160px;">Judul / Kegiatan</th>
              <th style="border:1px solid #333;padding:6px;background:#EEF3F8;">Uraian Layanan</th>
              <th style="border:1px solid #333;padding:6px;background:#EEF3F8;width:150px;">Tindak Lanjut</th>
            </tr>
          </thead>
          <tbody>
            ${items.length ? items.map((j, i) => `
              <tr>
                <td style="border:1px solid #333;padding:5px;text-align:center;">${i + 1}</td>
                <td style="border:1px solid #333;padding:5px;">${formatDateShort(j.date)}</td>
                <td style="border:1px solid #333;padding:5px;"><b>${esc(j.title)}</b></td>
                <td style="border:1px solid #333;padding:5px;">${j.content}</td>
                <td style="border:1px solid #333;padding:5px;">${esc(j.followUp || '-')}</td>
              </tr>
            `).join('') : `<tr><td colspan="5" style="border:1px solid #333;padding:10px;text-align:center;">Belum ada jurnal periode ${esc(period)}.</td></tr>`}
          </tbody>
        </table>
        ${buildSignatureBlockHTML()}
      `;
      openExportPreview(`Jurnal BK (${period.toUpperCase()})`, `Jurnal_BK_${period}_${isoDateOffset(0)}`, build);
    }

    // Ekspor seluruh catatan perkembangan siswa ke pratinjau A4 (PDF / Word)
    function exportProgressNotes() {
      const items = [...db.progressNotes].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
      const build = (isWord) => `
        ${buildKopSuratHTML(isWord)}
        <div style="text-align:center;margin-bottom:14px;">
          <div style="font-size:13pt;font-weight:bold;text-decoration:underline;">CATATAN PERKEMBANGAN PESERTA DIDIK</div>
          <div style="font-size:10pt;">Tahun Ajaran ${esc(db.school.academicYear)} | Dicetak: ${formatDateID(isoDateOffset(0))}</div>
        </div>
        <table class="doc-table" style="width:100%;border-collapse:collapse;font-size:9.8pt;">
          <thead>
            <tr>
              <th style="border:1px solid #333;padding:6px;background:#EEF3F8;width:34px;text-align:center;">No</th>
              <th style="border:1px solid #333;padding:6px;background:#EEF3F8;width:86px;">Tanggal</th>
              <th style="border:1px solid #333;padding:6px;background:#EEF3F8;width:130px;">Siswa / Kelas</th>
              <th style="border:1px solid #333;padding:6px;background:#EEF3F8;width:82px;">Bidang</th>
              <th style="border:1px solid #333;padding:6px;background:#EEF3F8;">Catatan Perkembangan &amp; Tindak Lanjut</th>
              <th style="border:1px solid #333;padding:6px;background:#EEF3F8;width:78px;text-align:center;">Tren / Skor</th>
            </tr>
          </thead>
          <tbody>
            ${items.length ? items.map((p, i) => {
              const s = getStudent(p.studentId);
              return `
                <tr>
                  <td style="border:1px solid #333;padding:5px;text-align:center;">${i + 1}</td>
                  <td style="border:1px solid #333;padding:5px;">${formatDateShort(p.date)}</td>
                  <td style="border:1px solid #333;padding:5px;"><b>${esc(s?.name || '-')}</b><br/>${esc(s?.className || '-')}</td>
                  <td style="border:1px solid #333;padding:5px;">${esc(p.domain)}</td>
                  <td style="border:1px solid #333;padding:5px;">${esc(p.note)}<br/><i style="color:#333;">TL: ${esc(p.followUp || '-')}</i></td>
                  <td style="border:1px solid #333;padding:5px;text-align:center;">${esc(p.trend)}<br/><b>${p.score}/100</b></td>
                </tr>
              `;
            }).join('') : `<tr><td colspan="6" style="border:1px solid #333;padding:10px;text-align:center;">Belum ada catatan perkembangan siswa.</td></tr>`}
          </tbody>
        </table>
        ${buildSignatureBlockHTML()}
      `;
      openExportPreview('Catatan Perkembangan Siswa', `Catatan_Perkembangan_${isoDateOffset(0)}`, build);
    }

    // Ekspor sesi konseling individual maupun kelompok ke pratinjau A4 (PDF / Word)
    function exportCounselingSession(type, id) {
      const isInd = type === 'individual';
      const rec = isInd
        ? db.counselingIndividual.find((x) => x.id === id)
        : db.counselingGroup.find((x) => x.id === id);
      if (!rec) {
        showToast('Data sesi konseling tidak ditemukan.', 'warning');
        return;
      }

      const build = (isWord) => {
        const labelAttr = isWord ? 'width="160"' : '';
        const colonAttr = isWord ? 'width="14"' : '';
        if (isInd) {
          const s = getStudent(rec.studentId);
          return `
            ${buildKopSuratHTML(isWord)}
            <div style="text-align:center;margin-bottom:14px;">
              <div style="font-size:13pt;font-weight:bold;text-decoration:underline;">CATATAN KONSELING INDIVIDUAL</div>
              <div style="font-size:10pt;">${rec.confidential ? 'DOKUMEN RAHASIA — ' : ''}Dicetak: ${formatDateID(isoDateOffset(0))}</div>
            </div>
            <table style="width:100%;border-collapse:collapse;font-size:10.5pt;margin-bottom:14px;font-family:'Times New Roman',Times,serif;">
              <tr><td ${labelAttr} style="width:160px;padding:2px 0;">Nama Konseli</td><td ${colonAttr} style="width:14px;text-align:center;">:</td><td><b>${esc(s?.name || '-')}</b></td></tr>
              <tr><td style="padding:2px 0;">NIS / Kelas</td><td style="text-align:center;">:</td><td>${esc(s?.nis || '-')} / ${esc(s?.className || '-')}</td></tr>
              <tr><td style="padding:2px 0;">Tanggal / Waktu</td><td style="text-align:center;">:</td><td>${formatDateID(rec.date)} (${esc(rec.time || '-')} WITA)</td></tr>
              <tr><td style="padding:2px 0;">Bidang / Pendekatan</td><td style="text-align:center;">:</td><td>${esc(rec.domain)} / ${esc(rec.approach || '-')}</td></tr>
              <tr><td style="padding:2px 0;">Status</td><td style="text-align:center;">:</td><td>${esc(rec.status || '-')}</td></tr>
            </table>
            <table class="doc-table" style="width:100%;border-collapse:collapse;font-size:10.5pt;">
              <tr><td style="width:28%;border:1px solid #333;padding:6px;background:#F5F9FC;"><b>Ringkasan Sesi</b></td><td style="border:1px solid #333;padding:6px;white-space:pre-line;">${esc(rec.summary)}</td></tr>
              <tr><td style="border:1px solid #333;padding:6px;background:#F5F9FC;"><b>Rencana Tindak Lanjut</b></td><td style="border:1px solid #333;padding:6px;white-space:pre-line;">${esc(rec.followUp || '-')}</td></tr>
            </table>
            ${buildSignatureBlockHTML()}
          `;
        }
        const memberNames = (rec.studentIds || []).map((sid) => {
          const st = getStudent(sid);
          return st ? `${st.name} (${st.className})` : '-';
        }).join(', ');
        return `
          ${buildKopSuratHTML(isWord)}
          <div style="text-align:center;margin-bottom:14px;">
            <div style="font-size:13pt;font-weight:bold;text-decoration:underline;">CATATAN KONSELING KELOMPOK</div>
            <div style="font-size:10pt;">${rec.confidential ? 'DOKUMEN RAHASIA — ' : ''}Dicetak: ${formatDateID(isoDateOffset(0))}</div>
          </div>
          <table style="width:100%;border-collapse:collapse;font-size:10.5pt;margin-bottom:14px;font-family:'Times New Roman',Times,serif;">
            <tr><td ${labelAttr} style="width:160px;padding:2px 0;">Topik / Judul</td><td ${colonAttr} style="width:14px;text-align:center;">:</td><td><b>${esc(rec.title)}</b></td></tr>
            <tr><td style="padding:2px 0;">Tanggal / Waktu</td><td style="text-align:center;">:</td><td>${formatDateID(rec.date)} (${esc(rec.time || '-')} WITA)</td></tr>
            <tr><td style="padding:2px 0;">Bidang Layanan</td><td style="text-align:center;">:</td><td>${esc(rec.domain)}</td></tr>
            <tr><td style="padding:2px 0;vertical-align:top;">Peserta Kelompok</td><td style="text-align:center;vertical-align:top;">:</td><td>${esc(memberNames || '-')}</td></tr>
            <tr><td style="padding:2px 0;">Status</td><td style="text-align:center;">:</td><td>${esc(rec.status || '-')}</td></tr>
          </table>
          <table class="doc-table" style="width:100%;border-collapse:collapse;font-size:10.5pt;">
            <tr><td style="width:28%;border:1px solid #333;padding:6px;background:#F5F9FC;"><b>Dinamika Kelompok</b></td><td style="border:1px solid #333;padding:6px;white-space:pre-line;">${esc(rec.dynamics || '-')}</td></tr>
            <tr><td style="border:1px solid #333;padding:6px;background:#F5F9FC;"><b>Kesimpulan / Hasil</b></td><td style="border:1px solid #333;padding:6px;white-space:pre-line;">${esc(rec.summary)}</td></tr>
            <tr><td style="border:1px solid #333;padding:6px;background:#F5F9FC;"><b>Rencana Tindak Lanjut</b></td><td style="border:1px solid #333;padding:6px;white-space:pre-line;">${esc(rec.followUp || '-')}</td></tr>
          </table>
          ${buildSignatureBlockHTML()}
        `;
      };

      const title = isInd ? `Konseling Individual — ${getStudent(rec.studentId)?.name || '-'}` : `Konseling Kelompok — ${rec.title}`;
      const fileBase = isInd ? `Konseling_Individual_${isoDateOffset(0)}` : `Konseling_Kelompok_${isoDateOffset(0)}`;
      openExportPreview(title, fileBase, build);
    }

    function parseLegacyBodyToStructured(body) {
      const lines = String(body || '').split('\n');
      let bestStart = -1;
      let bestEnd = -1;
      let i = 0;
      const lineRe = /^([^:\n]{2,34}?)\s*:\s*(.+)$/;
      while (i < lines.length) {
        if (lineRe.test(lines[i].trim())) {
          let j = i;
          while (j < lines.length && lineRe.test(lines[j].trim())) j++;
          if (j - i >= 2 || (j - i === 1 && /hari|tanggal|waktu|tempat|keperluan|nama|kelas|nis|alamat|wali/i.test(lines[i]))) {
            if (j - i > bestEnd - bestStart) {
              bestStart = i;
              bestEnd = j;
            }
          }
          i = j;
        } else {
          i++;
        }
      }
      if (bestStart === -1) {
        return { opening: String(body || '').trim(), detailFields: [], closing: '' };
      }
      const opening = lines.slice(0, bestStart).join('\n').trim();
      const closing = lines.slice(bestEnd).join('\n').trim();
      const detailFields = lines.slice(bestStart, bestEnd).map((ln, idx) => {
        const m = ln.trim().match(lineRe);
        const label = m ? m[1].trim() : '';
        const value = m ? m[2].trim() : '';
        const isDayDate = /hari|tanggal/i.test(label);
        return {
          key: `f_${idx}_${label.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
          label,
          value,
          type: isDayDate ? 'daydate' : 'text',
          dateValue: '',
        };
      });
      return { opening, detailFields, closing };
    }

    function ensureLetterStructure(lt) {
      if (!lt) return null;
      if (!Array.isArray(lt.detailFields)) {
        const parsed = parseLegacyBodyToStructured(lt.body || '');
        lt.opening = parsed.opening;
        lt.detailFields = parsed.detailFields;
        lt.closing = parsed.closing;
      }
      if (typeof lt.opening !== 'string') lt.opening = '';
      if (typeof lt.closing !== 'string') lt.closing = '';
      return lt;
    }

    function syncLetterBodyText(lt) {
      ensureLetterStructure(lt);
      const maxLabel = lt.detailFields.reduce((m, r) => Math.max(m, (r.label || '').length), 0);
      const detailsText = lt.detailFields
        .map((r) => `${(r.label || '').padEnd(maxLabel, ' ')} : ${r.value || '-'}`)
        .join('\n');
      lt.body = [lt.opening.trim(), detailsText, lt.closing.trim()].filter(Boolean).join('\n\n');
    }

    function buildAlignedDetailsTableHTML(rows, isWord = false) {
      const validRows = (rows || []).filter((r) => (r.label || '').trim() || (r.value || '').trim());
      if (!validRows.length) return '';
      const spacerAttr = isWord ? 'width="24"' : '';
      const labelAttr = isWord ? 'width="172"' : '';
      const colonAttr = isWord ? 'width="14"' : '';
      return `
        <table style="width:100%;border-collapse:collapse;font-size:10.5pt;margin:10px 0 12px 0;font-family:'Times New Roman',Times,serif;">
          ${validRows.map((r) => `
            <tr>
              <td ${spacerAttr} style="width:24px;vertical-align:top;padding:2px 0;">&nbsp;</td>
              <td ${labelAttr} style="width:172px;vertical-align:top;padding:2px 4px 2px 0;">${esc(r.label)}</td>
              <td ${colonAttr} style="width:14px;vertical-align:top;padding:2px 0;text-align:center;">:</td>
              <td style="vertical-align:top;padding:2px 0 2px 4px;text-align:left;">${esc(r.value || '-')}</td>
            </tr>
          `).join('')}
        </table>
      `;
    }

    function buildLetterDocumentHTML(lt, isWord = false) {
      ensureLetterStructure(lt);
      const headerLabelAttr = isWord ? 'width="92"' : '';
      const headerColonAttr = isWord ? 'width="14"' : '';
      const detailsHtml = buildAlignedDetailsTableHTML(lt.detailFields, isWord);
      return `
        ${buildKopSuratHTML(isWord)}
        <div style="text-align:right;font-size:10.5pt;margin-bottom:10px;">${esc(db.school.city || 'Banjarmasin')}, ${formatDateID(lt.date)}</div>
        <table style="width:100%;border-collapse:collapse;font-size:10.5pt;margin-bottom:14px;font-family:'Times New Roman',Times,serif;">
          <tr><td ${headerLabelAttr} style="width:92px;vertical-align:top;padding:1px 0;">Nomor</td><td ${headerColonAttr} style="width:14px;vertical-align:top;padding:1px 0;text-align:center;">:</td><td style="vertical-align:top;padding:1px 0;">${esc(lt.number)}</td></tr>
          <tr><td style="vertical-align:top;padding:1px 0;">Lampiran</td><td style="vertical-align:top;padding:1px 0;text-align:center;">:</td><td style="vertical-align:top;padding:1px 0;">${esc(lt.attachment || '-')}</td></tr>
          <tr><td style="vertical-align:top;padding:1px 0;">Perihal</td><td style="vertical-align:top;padding:1px 0;text-align:center;">:</td><td style="vertical-align:top;padding:1px 0;"><b>${esc(lt.perihal)}</b></td></tr>
        </table>
        <div style="font-size:10.5pt;margin-bottom:14px;white-space:pre-line;">Kepada Yth.\n${esc(lt.recipient)}\nDi Tempat</div>
        ${lt.opening ? `<div style="font-size:10.5pt;white-space:pre-line;text-align:justify;line-height:1.55;">${esc(lt.opening)}</div>` : ''}
        ${detailsHtml}
        ${lt.closing ? `<div style="font-size:10.5pt;white-space:pre-line;text-align:justify;line-height:1.55;">${esc(lt.closing)}</div>` : ''}
        <div style="font-size:10.5pt;margin-top:12px;text-align:justify;">Demikian surat ini kami sampaikan. Atas perhatian dan kerja sama yang baik, kami ucapkan terima kasih.</div>
        ${buildSignatureBlockHTML()}
      `;
    }

    function exportLetter(id) {
      const lt = db.letters.find((x) => x.id === id);
      if (!lt) return;
      openExportPreview(`Surat — ${lt.perihal}`, `Surat_${lt.number.replace(/[^\w]+/g, '_')}`, (isWord) => buildLetterDocumentHTML(lt, isWord));
    }

    /* =====================================================================
     * INTEGRASI GOOGLE GEMINI AI (DENGAN FALLBACK CERDAS LOKAL)
     * ===================================================================== */

    function openRplAiModal() {
      openModal(`
        <div class="p-6 space-y-4">
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-center gap-2.5">
              <div class="w-10 h-10 rounded-ctrl bg-accent-soft text-navy flex items-center justify-center shrink-0">
                <i data-lucide="sparkles" class="w-5 h-5"></i>
              </div>
              <div>
                <h3 class="text-lg font-semibold text-navy">Susun RPL Otomatis dengan AI Gemini</h3>
                <p class="text-xs text-ink-muted">${db.integrations.geminiApiKey ? 'Terhubung ke API Key Gemini Anda' : 'Mode simulasi lokal aktif (isi API Key di Pengaturan untuk AI langsung)'}</p>
              </div>
            </div>
            <button onclick="closeModal()" class="p-1.5 rounded-ctrl text-ink-muted hover:bg-surface"><i data-lucide="x" class="w-5 h-5"></i></button>
          </div>
          <form onsubmit="handleGenerateRplAI(event)" class="space-y-3 text-sm">
            <div class="grid sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-medium text-ink mb-1">Kelas Sasaran</label>
                <select id="ai-rpl-class" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate">
                  ${db.classes.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block text-xs font-medium text-ink mb-1">Bidang Layanan</label>
                <select id="ai-rpl-domain" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate">
                  ${COUNSELING_DOMAINS.map((d) => `<option value="${d}">${d}</option>`).join('')}
                </select>
              </div>
            </div>
            <div>
              <label class="block text-xs font-medium text-ink mb-1">Cerita Masalah / Asesmen Kebutuhan Siswa</label>
              <textarea id="ai-rpl-prompt" rows="4" required placeholder="Contoh: Banyak siswa kelas XI yang sering terlambat karena begadang bermain gim daring dan kesulitan mengatur jadwal belajar menghadapi ujian..."
                class="w-full px-3 py-2.5 rounded-ctrl border border-borderSlate focus:outline-none focus:ring-2 focus:ring-accent"></textarea>
            </div>
            <div class="flex justify-end gap-2 pt-2 border-t border-borderSlate">
              <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-ctrl border border-borderSlate font-medium">Batal</button>
              <button id="ai-rpl-submit" type="submit" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-ctrl bg-navy text-white font-semibold hover:bg-navy-deep">
                <i data-lucide="sparkles" class="w-4 h-4"></i> Susun RPL Sekarang
              </button>
            </div>
          </form>
        </div>
      `, 'max-w-xl');
    }

    async function handleGenerateRplAI(e) {
      e.preventDefault();
      const className = document.getElementById('ai-rpl-class').value;
      const domain = document.getElementById('ai-rpl-domain').value;
      const needText = document.getElementById('ai-rpl-prompt').value.trim();
      const btn = document.getElementById('ai-rpl-submit');
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i> Menyusun...';
        refreshIcons();
      }

      let generated = null;
      const prompt = `Anda adalah Guru BK profesional di Indonesia. Susun Rencana Pelaksanaan Layanan (RPL) dalam format JSON murni (tanpa markdown) dengan kunci: title, serviceType, duration, objective, content, method, evaluation. Konteks kelas: ${className}, bidang: ${domain}, kebutuhan: ${needText}`;
      const res = await callGeminiAPI(prompt);

      if (res.ok) {
        const cleaned = res.text.replace(/```json|```/g, '').trim();
        const parsed = safeParse(cleaned, null);
        if (parsed && parsed.title) {
          generated = parsed;
          showToast('RPL berhasil disusun langsung oleh Google Gemini AI.', 'success');
        }
      }

      if (!generated) {
        const topicShort = needText.length > 55 ? needText.slice(0, 52) + '...' : needText;
        generated = {
          title: `Layanan ${domain}: ${topicShort.replace(/\.$/, '')}`,
          serviceType: 'Bimbingan Klasikal',
          duration: '1 x 45 Menit',
          objective: `1. Peserta didik kelas ${className} mampu mengenali akar permasalahan terkait kebutuhan: "${needText}".\n2. Peserta didik menyusun minimal 3 langkah perubahan perilaku yang realistis.\n3. Peserta didik menunjukkan komitmen saling mendukung secara positif di kelas.`,
          content: `A. Tahap Awal (10 menit): Salam hangat, ice breaking penyegar fokus, dan penyampaian tujuan layanan bidang ${domain}.\nB. Tahap Inti (25 menit): Diskusi kelompok kecil menganalisis situasi nyata sesuai asesmen kebutuhan, curah pendapat strategi solusi praktis, dan pengisian LKPD refleksi pribadi.\nC. Tahap Penutup (10 menit): Penguatan komitmen individu, kesimpulan bersama, serta informasi layanan konseling lanjutan.`,
          method: 'Diskusi kelompok kolaboratif, studi kasus kontekstual, LKPD, presentasi singkat.',
          evaluation: 'Evaluasi Proses: Lembar observasi keaktifan dan keterbukaan peserta didik.\nEvaluasi Hasil: Angket pemahaman & komitmen tindak lanjut 1 minggu setelah layanan.',
        };
        if (res.reason === 'NO_KEY') {
          showToast('RPL disusun menggunakan templat cerdas lokal (API key belum diisi).', 'info');
        } else {
          showToast('Koneksi Gemini terkendala; menggunakan draf templat cerdas lokal.', 'warning');
        }
      }

      const newRpl = {
        id: uid('rpl'),
        title: generated.title || 'RPL Layanan Baru',
        domain,
        serviceType: generated.serviceType || 'Bimbingan Klasikal',
        className,
        semester: `${db.school.semester} ${db.school.academicYear}`,
        duration: generated.duration || '1 x 45 Menit',
        date: isoDateOffset(0),
        status: 'Draft',
        objective: generated.objective || '',
        content: generated.content || '',
        method: generated.method || '',
        evaluation: generated.evaluation || '',
      };
      db.rpls.unshift(newRpl);
      ui.selectedRplId = newRpl.id;
      saveDB();
      closeModal();
      if (ui.activeView !== 'rpl') navigate('admin-app', 'rpl');
      else renderActiveViewContent();
    }

    async function polishLetterWithAI(letterId) {
      const lt = db.letters.find((l) => l.id === letterId);
      if (!lt) return;
      ensureLetterStructure(lt);
      showToast('Menghaluskan bahasa formal surat...', 'info');
      const prompt = `Perhalus paragraf pembuka dan penutup surat resmi sekolah Indonesia berikut agar lebih formal, sopan, dan ringkas. Balas dalam format JSON murni dengan kunci "opening" dan "closing".\n\nOpening:\n${lt.opening}\n\nClosing:\n${lt.closing}`;
      const res = await callGeminiAPI(prompt);
      let applied = false;
      if (res.ok) {
        const cleaned = res.text.replace(new RegExp('\\u0060{3}(?:json)?', 'g'), '').trim();
        const parsed = safeParse(cleaned, null);
        if (parsed && (parsed.opening || parsed.closing)) {
          if (parsed.opening) lt.opening = String(parsed.opening).trim();
          if (parsed.closing) lt.closing = String(parsed.closing).trim();
          applied = true;
          showToast('Bahasa surat diperhalus oleh Gemini AI.', 'success');
        }
      }
      if (!applied) {
        if (lt.opening && !/^dengan hormat/i.test(lt.opening.trim())) {
          lt.opening = 'Dengan hormat,\n\n' + lt.opening.trim();
        }
        if (lt.closing && !lt.closing.toLowerCase().includes('sinergi') && lt.templateId === 'panggilan_ortu') {
          lt.closing = lt.closing.replace(/\s+$/, '') + ' Besar harapan kami Bapak/Ibu dapat hadir tepat pada waktunya demi sinergi pembinaan terbaik bagi peserta didik.';
        }
        showToast('Bahasa surat dirapikan menggunakan format baku lokal.', 'info');
      }
      syncLetterBodyText(lt);
      saveDB();
      renderActiveViewContent();
    }

    /* =====================================================================
     * RENDER UTAMA & LOGIN ADMIN
     * ===================================================================== */
    function render() {
      const root = document.getElementById('app-root');
      if (!root) return;
      if (ui.route === 'public') { root.innerHTML = renderPublic(); return; }
      if (ui.route === 'admin-app' && authState.loggedIn) {
        root.innerHTML = renderAppShell();
        renderActiveViewContent();
      } else {
        root.innerHTML = renderAdminLogin();
        setupLoginLockTimer();
      }
      refreshIcons();
    }

    function renderAdminLogin() {
      const locked = isLoginLocked();
      return `
        <div class="min-h-screen w-full flex flex-col justify-center items-center p-4 bg-gradient-to-br from-navy-sidebar via-navy to-[#18385C] relative overflow-hidden">
          <!-- Dekorasi Geometri Halus -->
          <div class="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-accent/10 blur-3xl pointer-events-none"></div>
          <div class="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-accent/10 blur-3xl pointer-events-none"></div>

          <div class="w-full max-w-md relative z-10 view-enter">
            <!-- Header Brand -->
            <div class="text-center mb-6">
              <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-paper p-2 mb-3">
                <img src="${esc(db.school.logoDataUrl || DEFAULT_LOGO_SVG)}" alt="Logo" class="w-full h-full object-contain" />
              </div>
              <h1 class="text-2xl font-bold text-white tracking-tight">MY BK PRO</h1>
              <p class="text-sm text-blue-100/80 mt-0.5">${esc(db.school.name)}</p>
            </div>

            <!-- Kartu Login -->
            <div class="bg-white rounded-card shadow-paper border border-white/20 p-6 sm:p-7 space-y-5">
              <div>
                <h2 class="text-lg font-semibold text-navy">Portal Login Administrator</h2>
                <p class="text-xs text-ink-muted mt-0.5">Masuk untuk mengelola administrasi Bimbingan dan Konseling.</p>
              </div>

              ${locked ? `
                <div class="p-3.5 rounded-ctrl bg-status-dangerBg border border-red-200 text-status-dangerText text-xs flex items-start gap-2.5">
                  <i data-lucide="lock" class="w-4 h-4 shrink-0 mt-0.5"></i>
                  <div>
                    <div class="font-semibold">Akses Login Ditunda Sementara</div>
                    <div class="mt-0.5">Silakan tunggu <strong id="lock-countdown" class="font-mono text-sm">05:00</strong> atau gunakan Google Auth 2.0 di bawah.</div>
                  </div>
                </div>
              ` : ui.loginError ? `
                <div class="p-3 rounded-ctrl bg-status-dangerBg border border-red-200 text-status-dangerText text-xs flex items-start gap-2">
                  <i data-lucide="alert-circle" class="w-4 h-4 shrink-0 mt-0.5"></i>
                  <span>${esc(ui.loginError)}</span>
                </div>
              ` : ''}

              <form onsubmit="handleLoginSubmit(event)" class="space-y-3.5">
                <div>
                  <label class="block text-xs font-medium text-ink mb-1">Username</label>
                  <div class="relative">
                    <i data-lucide="user" class="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2"></i>
                    <input id="login-username" type="text" autocomplete="username" required ${locked ? 'disabled' : ''} placeholder="Masukkan username"
                      class="w-full pl-9 pr-3 py-2.5 rounded-ctrl border border-borderSlate text-sm focus:outline-none focus:ring-2 focus:ring-accent disabled:bg-surface" />
                  </div>
                </div>
                <div>
                  <label class="block text-xs font-medium text-ink mb-1">Password</label>
                  <div class="relative">
                    <i data-lucide="key-round" class="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2"></i>
                    <input id="login-password" type="password" autocomplete="current-password" required ${locked ? 'disabled' : ''} placeholder="Masukkan password"
                      class="w-full pl-9 pr-10 py-2.5 rounded-ctrl border border-borderSlate text-sm focus:outline-none focus:ring-2 focus:ring-accent disabled:bg-surface" />
                    <button type="button" onclick="togglePasswordVisibility()" class="p-1.5 text-ink-muted hover:text-navy absolute right-1.5 top-1/2 -translate-y-1/2" aria-label="Tampilkan password">
                      <i id="login-pass-icon" data-lucide="eye" class="w-4 h-4"></i>
                    </button>
                  </div>
                </div>
                <button type="submit" ${locked ? 'disabled' : ''}
                  class="w-full py-2.5 rounded-ctrl bg-navy text-white text-sm font-semibold hover:bg-navy-deep transition shadow-soft disabled:opacity-50 disabled:cursor-not-allowed">
                  Masuk ke Dashboard
                </button>
              </form>

              <div class="relative flex items-center justify-center">
                <div class="border-t border-borderSlate w-full"></div>
                <span class="bg-white px-3 text-[11px] font-medium text-ink-muted uppercase tracking-wider shrink-0">Atau</span>
                <div class="border-t border-borderSlate w-full"></div>
              </div>

              <button type="button" onclick="openGoogleAuthModal()"
                class="w-full flex items-center justify-center gap-2.5 py-2.5 rounded-ctrl bg-surface border border-borderSlate text-sm font-medium text-ink hover:border-navy hover:bg-white transition">
                <svg class="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.4H12v4.6h6.5c-.3 1.5-1.1 2.7-2.4 3.5v2.9h3.9c2.3-2.1 3.5-5.2 3.5-8.6z"/>
                  <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-2.9c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.9-2.1-6.8-5H1.2v3.1C3.2 21.4 7.3 24 12 24z"/>
                  <path fill="#FBBC05" d="M5.2 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.7.4-2.4V6.5H1.2C.4 8.2 0 10 0 12s.4 3.8 1.2 5.5l4-3.1z"/>
                  <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C18 1.2 15.2 0 12 0 7.3 0 3.2 2.6 1.2 6.5l4 3.1c.9-2.9 3.6-4.8 6.8-4.8z"/>
                </svg>
                Masuk dengan Google Auth 2.0
              </button>
            </div>

          </div>
        </div>
      `;
    }

    /* =====================================================================
     * SHELL NAVIGASI ADAPTIF (DESKTOP SIDEBAR, TABLET RAIL, MOBILE BOTTOM)
     * ===================================================================== */
    function renderAppShell() {
      const c = getPrimaryCounselor();
      const activeNav = NAV_ITEMS.find((n) => n.id === ui.activeView) || NAV_ITEMS[0];
      const mobilePrimary = NAV_ITEMS.filter((n) => n.mobilePrimary);

      return `
        <div class="min-h-screen flex bg-surface">
          <!-- Sidebar Desktop (240px berikon + label) & Rail Tablet (64px ikon) -->
          <aside class="hidden md:flex flex-col fixed top-0 left-0 bottom-0 z-40 bg-navy-sidebar text-white w-[68px] lg:w-[240px] border-r border-white/10 transition-all">
            <div class="h-16 px-3 lg:px-4 flex items-center gap-3 border-b border-white/10 shrink-0 justify-center lg:justify-start">
              <div class="w-9 h-9 rounded-lg bg-white p-1 shrink-0">
                <img src="${esc(db.school.logoDataUrl || DEFAULT_LOGO_SVG)}" alt="Logo" class="w-full h-full object-contain" />
              </div>
              <div class="hidden lg:block min-w-0">
                <div class="text-sm font-bold tracking-tight leading-none truncate">MY BK PRO</div>
                <div class="text-[11px] text-blue-200/75 truncate mt-1">${esc(db.school.name)}</div>
              </div>
            </div>

            <nav class="flex-1 overflow-y-auto py-3 px-2 space-y-1">
              ${NAV_ITEMS.map((item) => {
                const active = item.id === ui.activeView;
                return `
                  <button onclick="navigate('admin-app', '${item.id}')" title="${esc(item.label)}"
                    class="w-full flex items-center gap-3 px-3 py-2.5 rounded-ctrl text-sm font-medium transition justify-center lg:justify-start border-l-[3px]
                    ${active ? 'bg-white/10 text-white border-accent' : 'border-transparent text-white/70 hover:text-white hover:bg-white/5'}">
                    <i data-lucide="${item.icon}" class="w-5 h-5 shrink-0 ${active ? 'text-accent' : ''}"></i>
                    <span class="hidden lg:inline truncate">${esc(item.label)}</span>
                  </button>
                `;
              }).join('')}
            </nav>

            <!-- Footer Sidebar -->
            <div class="p-2 border-t border-white/10 space-y-1 shrink-0">
              <div class="hidden lg:flex items-center gap-2.5 px-3 py-2 text-xs text-blue-100/80">
                <div class="w-7 h-7 rounded-full bg-accent/20 text-accent flex items-center justify-center font-semibold shrink-0">${esc((c.name || 'G').charAt(0))}</div>
                <div class="min-w-0">
                  <div class="font-medium text-white truncate">${esc(c.name)}</div>
                  <div class="text-[10px] truncate">${esc(c.role || 'Guru BK')}</div>
                </div>
              </div>
              <button onclick="handleLogout()" title="Keluar"
                class="w-full flex items-center gap-3 px-3 py-2 rounded-ctrl text-xs font-medium text-red-300 hover:bg-red-500/15 hover:text-red-200 justify-center lg:justify-start">
                <i data-lucide="log-out" class="w-4 h-4 shrink-0"></i>
                <span class="hidden lg:inline truncate">Keluar</span>
              </button>
            </div>
          </aside>

          <!-- Konten Utama -->
          <div class="flex-1 flex flex-col min-w-0 md:pl-[68px] lg:pl-[240px]">
            <!-- Top Header -->
            <header class="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur border-b border-borderSlate px-4 lg:px-6 flex items-center justify-between gap-3">
              <div class="flex items-center gap-2.5 min-w-0">
                <div class="md:hidden w-8 h-8 rounded-lg bg-surface border border-borderSlate p-1 shrink-0">
                  <img src="${esc(db.school.logoDataUrl || DEFAULT_LOGO_SVG)}" alt="Logo" class="w-full h-full object-contain" />
                </div>
                <div class="min-w-0">
                  <div class="text-sm font-semibold text-navy truncate">${esc(activeNav.label)}</div>
                  <div class="text-[11px] text-ink-muted truncate hidden sm:block">${esc(db.school.name)} • TA ${esc(db.school.academicYear)} (${esc(db.school.semester)})</div>
                </div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <button onclick="openRplAiModal()" class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-ctrl bg-surface border border-borderSlate text-xs font-semibold text-navy hover:border-accent-dark transition">
                  <i data-lucide="sparkles" class="w-3.5 h-3.5 text-accent-dark"></i> AI Gemini
                </button>
                <button onclick="navigate('admin-app', 'letters')" title="Surat Otomatis" class="p-2 rounded-ctrl text-ink-muted hover:text-navy hover:bg-surface">
                  <i data-lucide="mail" class="w-4 h-4"></i>
                </button>
                <button onclick="navigate('admin-app', 'settings')" title="Pengaturan" class="p-2 rounded-ctrl text-ink-muted hover:text-navy hover:bg-surface">
                  <i data-lucide="settings" class="w-4 h-4"></i>
                </button>
              </div>
            </header>

            <!-- Viewport Konten -->
            <main id="view-content" class="flex-1 p-4 lg:p-6 max-w-[1440px] w-full mx-auto mobile-safe-bottom view-enter"></main>
          </div>

          <!-- Navigasi Bawah Mobile (Khusus Ikon Tanpa Label Teks) -->
          <nav class="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-navy-sidebar border-t border-white/10 flex items-center justify-around px-2">
            ${mobilePrimary.map((item) => {
              const active = item.id === ui.activeView;
              return `
                <button onclick="navigate('admin-app', '${item.id}')" aria-label="${esc(item.label)}"
                  class="p-3 rounded-ctrl transition ${active ? 'text-accent bg-white/10' : 'text-white/60 hover:text-white'}">
                  <i data-lucide="${item.icon}" class="w-5 h-5"></i>
                </button>
              `;
            }).join('')}
            <button onclick="openMoreSheet()" aria-label="Menu Lainnya"
              class="p-3 rounded-ctrl transition ${!mobilePrimary.some((n) => n.id === ui.activeView) ? 'text-accent bg-white/10' : 'text-white/60 hover:text-white'}">
              <i data-lucide="layout-grid" class="w-5 h-5"></i>
            </button>
          </nav>
        </div>
      `;
    }

    function openMoreSheet() {
      const root = document.getElementById('more-sheet-root');
      if (!root) return;
      const others = NAV_ITEMS.filter((n) => !n.mobilePrimary);
      root.innerHTML = `
        <div class="md:hidden fixed inset-0 z-[65] bg-slate-900/50 flex items-end" onclick="if(event.target===this) closeMoreSheet()">
          <div class="w-full bg-white rounded-t-2xl p-5 shadow-paper view-enter">
            <div class="w-10 h-1 bg-slate-300 rounded-full mx-auto mb-4"></div>
            <div class="flex items-center justify-between mb-3">
              <h3 class="text-sm font-semibold text-navy">Menu Lainnya</h3>
              <button onclick="closeMoreSheet()" class="p-1.5 text-ink-muted rounded-ctrl hover:bg-surface"><i data-lucide="x" class="w-4 h-4"></i></button>
            </div>
            <div class="grid grid-cols-3 gap-2.5">
              ${others.map((item) => `
                <button onclick="navigate('admin-app', '${item.id}')"
                  class="flex flex-col items-center gap-1.5 p-3 rounded-ctrl border ${ui.activeView === item.id ? 'border-navy bg-surface text-navy' : 'border-borderSlate text-ink-muted'}">
                  <i data-lucide="${item.icon}" class="w-5 h-5"></i>
                  <span class="text-[11px] font-medium text-center leading-tight">${esc(item.label)}</span>
                </button>
              `).join('')}
            </div>
            <div class="mt-4 pt-4 border-t border-borderSlate">
              <button onclick="closeMoreSheet(); handleLogout();" class="w-full flex items-center justify-center gap-2 py-2.5 rounded-ctrl bg-status-dangerBg text-status-dangerText text-xs font-semibold">
                <i data-lucide="log-out" class="w-4 h-4"></i> Keluar
              </button>
            </div>
          </div>
        </div>
      `;
      refreshIcons();
    }

    function closeMoreSheet() {
      const root = document.getElementById('more-sheet-root');
      if (root) root.innerHTML = '';
    }

    function renderActiveViewContent() {
      const container = document.getElementById('view-content');
      if (!container) return;
      if (chartTrendInstance) { chartTrendInstance.destroy(); chartTrendInstance = null; }
      if (chartDomainInstance) { chartDomainInstance.destroy(); chartDomainInstance = null; }

      switch (ui.activeView) {
        case 'dashboard': container.innerHTML = renderDashboard(); initDashboardCharts(); break;
        case 'students': container.innerHTML = renderStudents(); break;
        case 'rpl': container.innerHTML = renderRPL(); break;
        case 'violations': container.innerHTML = renderViolations(); break;
        case 'journal': container.innerHTML = renderJournal(); break;
        case 'progress': container.innerHTML = renderProgress(); break;
        case 'counseling': container.innerHTML = renderCounseling(); break;
        case 'letters': container.innerHTML = renderLetters(); break;
        case 'folders': container.innerHTML = renderFolders(); break;
        case 'settings': container.innerHTML = renderSettings(); break;
        default: container.innerHTML = renderDashboard(); initDashboardCharts(); break;
      }
      refreshIcons();
    }

    /* =====================================================================
     * 1. DASHBOARD CRM
     * ===================================================================== */
    function renderDashboard() {
      const threshold = Number(db.school.thresholdPoints) || 50;
      const flaggedStudents = db.students.filter((s) => getStudentPoints(s.id) >= threshold);
      const totalSessions = db.counselingIndividual.length + db.counselingGroup.length;
      const recentViolations = [...db.violations].sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 4);

      return `
        <div class="space-y-5">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 class="text-2xl lg:text-[28px] font-bold text-navy tracking-tight">Ringkasan Administrasi BK</h1>
              <p class="text-sm text-ink-muted">Pantau siswa binaan, poin pelanggaran, sesi konseling, dan dokumen terbaru.</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button onclick="openRplAiModal()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-ctrl bg-white border border-borderSlate text-navy text-xs sm:text-sm font-semibold hover:border-navy">
                <i data-lucide="sparkles" class="w-4 h-4 text-accent-dark"></i> Buat RPL AI
              </button>
              <button onclick="openViolationModal()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-ctrl bg-navy text-white text-xs sm:text-sm font-semibold hover:bg-navy-deep shadow-soft">
                <i data-lucide="plus" class="w-4 h-4"></i> Catat Pelanggaran
              </button>
            </div>
          </div>

          ${flaggedStudents.length ? `
            <div class="p-4 rounded-card bg-status-dangerBg border border-red-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="flex items-start gap-3">
                <i data-lucide="alert-triangle" class="w-5 h-5 text-status-dangerText shrink-0 mt-0.5"></i>
                <div>
                  <div class="text-sm font-semibold text-status-dangerText">${flaggedStudents.length} Siswa Melewati Ambang Batas (${threshold} Poin)</div>
                  <div class="text-xs text-red-900/80 mt-0.5">${flaggedStudents.map((s) => `${esc(s.name)} (${getStudentPoints(s.id)} poin)`).join(' • ')}</div>
                </div>
              </div>
              <button onclick="navigate('admin-app', 'violations')" class="px-3.5 py-1.5 rounded-ctrl bg-white border border-red-300 text-status-dangerText text-xs font-semibold hover:bg-red-50 shrink-0 self-start sm:self-center">
                Tindak Lanjuti
              </button>
            </div>
          ` : ''}

          <!-- 4 Kartu Statistik CRM -->
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            ${kpiCard('Total Siswa Binaan', db.students.length, `${db.classes.length} kelas aktif`, 'users', 'bg-accent-soft/60 text-navy')}
            ${kpiCard('Sesi Konseling', totalSessions, `${db.counselingIndividual.length} individu • ${db.counselingGroup.length} kelompok`, 'message-square-heart', 'bg-status-activeBg text-status-activeText')}
            ${kpiCard('Kasus Pelanggaran', db.violations.length, `${flaggedStudents.length} lewat ambang batas`, 'alert-triangle', flaggedStudents.length ? 'bg-status-dangerBg text-status-dangerText' : 'bg-status-pendingBg text-status-pendingText')}
            ${kpiCard('RPL & Dokumen', db.rpls.length + db.letters.length, `${db.rpls.length} RPL • ${db.letters.length} surat`, 'file-check-2', 'bg-surface text-navy border border-borderSlate')}
          </div>

          <!-- Grafik Interaktif -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div class="lg:col-span-7 bg-white rounded-card border border-borderSlate p-5 shadow-soft">
              <div class="flex items-center justify-between mb-3">
                <div>
                  <h2 class="text-sm font-semibold text-navy">Tren Layanan &amp; Perkembangan Siswa</h2>
                  <p class="text-xs text-ink-muted">Aktivitas konseling, catatan perkembangan, dan poin per bulan</p>
                </div>
              </div>
              <div class="h-64 relative"><canvas id="chart-trend"></canvas></div>
            </div>
            <div class="lg:col-span-5 bg-white rounded-card border border-borderSlate p-5 shadow-soft">
              <div class="mb-3">
                <h2 class="text-sm font-semibold text-navy">Sebaran Bidang Layanan BK</h2>
                <p class="text-xs text-ink-muted">Pribadi, Sosial, Belajar, dan Karier</p>
              </div>
              <div class="h-64 relative flex items-center justify-center"><canvas id="chart-domain"></canvas></div>
            </div>
          </div>

          <!-- Aktivitas Terbaru & Aksi Cepat -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div class="lg:col-span-7 bg-white rounded-card border border-borderSlate p-5 shadow-soft">
              <div class="flex items-center justify-between mb-3">
                <h2 class="text-sm font-semibold text-navy">Catatan Pelanggaran Terbaru</h2>
                <button onclick="navigate('admin-app', 'violations')" class="text-xs font-semibold text-accent-dark hover:underline">Lihat Semua</button>
              </div>
              <div class="divide-y divide-borderSlate">
                ${recentViolations.length ? recentViolations.map((v) => {
                  const s = getStudent(v.studentId);
                  return `
                    <div class="py-3 flex items-start justify-between gap-3">
                      <div class="min-w-0">
                        <div class="text-sm font-medium text-ink truncate">${esc(s?.name || '-')} <span class="text-xs text-ink-muted font-normal">(${esc(s?.className || '-')})</span></div>
                        <div class="text-xs text-ink-muted mt-0.5 truncate">${esc(v.description)}</div>
                      </div>
                      <div class="text-right shrink-0">
                        <span class="inline-flex px-2 py-0.5 rounded-full text-xs font-semibold bg-status-dangerBg text-status-dangerText">+${v.points}</span>
                        <div class="text-[11px] text-ink-muted mt-0.5">${formatDateShort(v.date)}</div>
                      </div>
                    </div>
                  `;
                }).join('') : `<div class="py-8 text-center text-xs text-ink-muted">Belum ada catatan pelanggaran.</div>`}
              </div>
            </div>

            <div class="lg:col-span-5 bg-white rounded-card border border-borderSlate p-5 shadow-soft space-y-3">
              <h2 class="text-sm font-semibold text-navy">Aksi Cepat Administrasi</h2>
              <div class="grid grid-cols-2 gap-2.5">
                <button onclick="openStudentModal()" class="p-3 rounded-ctrl bg-surface border border-borderSlate hover:border-navy text-left transition">
                  <i data-lucide="user-plus" class="w-4 h-4 text-navy mb-1.5"></i>
                  <div class="text-xs font-semibold text-ink">Tambah Siswa</div>
                </button>
                <button onclick="navigate('admin-app', 'letters')" class="p-3 rounded-ctrl bg-surface border border-borderSlate hover:border-navy text-left transition">
                  <i data-lucide="mail-plus" class="w-4 h-4 text-navy mb-1.5"></i>
                  <div class="text-xs font-semibold text-ink">Buat Surat Otomatis</div>
                </button>
                <button onclick="openCounselingModal('individual')" class="p-3 rounded-ctrl bg-surface border border-borderSlate hover:border-navy text-left transition">
                  <i data-lucide="message-square-plus" class="w-4 h-4 text-navy mb-1.5"></i>
                  <div class="text-xs font-semibold text-ink">Sesi Konseling</div>
                </button>
                <button onclick="openPrintViolationPicker()" class="p-3 rounded-ctrl bg-surface border border-borderSlate hover:border-navy text-left transition">
                  <i data-lucide="printer" class="w-4 h-4 text-navy mb-1.5"></i>
                  <div class="text-xs font-semibold text-ink">Cetak Poin Siswa</div>
                </button>
              </div>
              <div class="p-3 rounded-ctrl bg-navy text-white text-xs flex items-center justify-between gap-2 mt-2">
                <div>
                  <div class="font-semibold">Status AI Gemini</div>
                  <div class="text-blue-200 text-[11px]">${db.integrations.geminiApiKey ? 'API Key aktif & siap digunakan' : 'Belum dikonfigurasi (mode lokal)'}</div>
                </div>
                <button onclick="ui.settingsTab='ai'; navigate('admin-app', 'settings');" class="px-2.5 py-1 rounded bg-white/15 hover:bg-white/25 font-medium shrink-0">Atur</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function kpiCard(label, value, sub, icon, iconBg) {
      return `
        <div class="bg-white rounded-card border border-borderSlate p-4 shadow-soft hover:border-navy/40 transition">
          <div class="flex items-start justify-between gap-2">
            <div class="text-xs font-medium text-ink-muted">${esc(label)}</div>
            <div class="w-8 h-8 rounded-lg ${iconBg} flex items-center justify-center shrink-0">
              <i data-lucide="${icon}" class="w-4 h-4"></i>
            </div>
          </div>
          <div class="text-2xl sm:text-3xl font-bold text-navy mt-2">${value}</div>
          <div class="text-[11px] text-ink-muted mt-1 truncate">${esc(sub)}</div>
        </div>
      `;
    }

    function initDashboardCharts() {
      try {
        if (!window.Chart) return;
        const c1 = document.getElementById('chart-trend');
        if (c1) {
          chartTrendInstance = new Chart(c1.getContext('2d'), {
            type: 'line',
            data: {
              labels: ['Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
              datasets: [
                {
                  label: 'Sesi Konseling',
                  data: [4, 7, 6, 9, 11, db.counselingIndividual.length + db.counselingGroup.length + 7],
                  borderColor: '#1E3A5F',
                  backgroundColor: 'rgba(30, 58, 95, 0.08)',
                  fill: true,
                  tension: 0.35,
                  borderWidth: 2,
                },
                {
                  label: 'Skor Perkembangan Rata-rata',
                  data: [70, 72, 75, 74, 78, Math.round(db.progressNotes.reduce((a, b) => a + Number(b.score || 70), 0) / Math.max(db.progressNotes.length, 1))],
                  borderColor: '#7DB9E8',
                  backgroundColor: 'transparent',
                  tension: 0.35,
                  borderWidth: 2,
                  borderDash: [4, 4],
                },
              ],
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 } } } },
              scales: { y: { beginAtZero: true, grid: { color: '#F1F5F9' } }, x: { grid: { display: false } } },
            },
          });
        }

        const c2 = document.getElementById('chart-domain');
        if (c2) {
          const counts = COUNSELING_DOMAINS.map((d) =>
            db.rpls.filter((r) => r.domain === d).length +
            db.progressNotes.filter((p) => p.domain === d).length +
            db.counselingIndividual.filter((i) => i.domain === d).length +
            db.counselingGroup.filter((g) => g.domain === d).length
          );
          chartDomainInstance = new Chart(c2.getContext('2d'), {
            type: 'doughnut',
            data: {
              labels: COUNSELING_DOMAINS,
              datasets: [{
                data: counts.map((v) => v || 1),
                backgroundColor: ['#1E3A5F', '#7DB9E8', '#1E648E', '#0F2440'],
                borderWidth: 2,
                borderColor: '#FFFFFF',
              }],
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              cutout: '62%',
              plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 } } } },
            },
          });
        }
      } catch (e) {
        console.warn('Chart skipped:', e);
      }
    }

    /* =====================================================================
     * 2. DATA SISWA (FITUR a)
     * ===================================================================== */
    function renderStudents() {
      const q = ui.studentSearch.trim().toLowerCase();
      const filtered = db.students.filter((s) => {
        const matchClass = ui.studentClassFilter === 'ALL' || s.className === ui.studentClassFilter;
        const matchQ = !q || [s.name, s.nis, s.nisn, s.guardian, s.className].some((f) => String(f || '').toLowerCase().includes(q));
        return matchClass && matchQ;
      });
      const totalPages = Math.max(1, Math.ceil(filtered.length / ui.studentPageSize));
      if (ui.studentPage > totalPages) ui.studentPage = totalPages;
      const start = (ui.studentPage - 1) * ui.studentPageSize;
      const pageItems = filtered.slice(start, start + ui.studentPageSize);
      const threshold = Number(db.school.thresholdPoints) || 50;

      return `
        <div class="space-y-5">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 class="text-2xl font-bold text-navy">Data Siswa Binaan</h1>
              <p class="text-sm text-ink-muted">Kelola biodata siswa per kelas yang terhubung otomatis ke Surat, Poin, dan Konseling.</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button onclick="openAddClassModal()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-ctrl bg-white border border-borderSlate text-navy text-sm font-medium hover:bg-surface">
                <i data-lucide="folder-plus" class="w-4 h-4"></i> Kelola Kelas
              </button>
              <button onclick="openStudentModal()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-ctrl bg-navy text-white text-sm font-semibold hover:bg-navy-deep shadow-soft">
                <i data-lucide="user-plus" class="w-4 h-4"></i> Tambah Siswa
              </button>
            </div>
          </div>

          <!-- Filter & Pencarian -->
          <div class="bg-white rounded-card border border-borderSlate p-4 shadow-soft flex flex-col sm:flex-row gap-3">
            <div class="relative flex-1">
              <i data-lucide="search" class="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2"></i>
              <input value="${esc(ui.studentSearch)}" oninput="ui.studentSearch=this.value; ui.studentPage=1; renderActiveViewContent();"
                placeholder="Cari nama, NIS, NISN, atau nama wali..."
                class="w-full pl-9 pr-3 py-2 rounded-ctrl border border-borderSlate text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
            </div>
            <select onchange="ui.studentClassFilter=this.value; ui.studentPage=1; renderActiveViewContent();"
              class="sm:w-48 px-3 py-2 rounded-ctrl border border-borderSlate text-sm focus:outline-none focus:ring-2 focus:ring-accent">
              <option value="ALL" ${ui.studentClassFilter === 'ALL' ? 'selected' : ''}>Semua Kelas (${db.students.length})</option>
              ${db.classes.map((c) => `<option value="${esc(c)}" ${ui.studentClassFilter === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
            </select>
          </div>

          <!-- Tabel Data Siswa -->
          <div class="bg-white rounded-card border border-borderSlate shadow-soft overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-sm text-left">
                <thead class="bg-surface text-ink-muted text-xs uppercase tracking-wider border-b border-borderSlate">
                  <tr>
                    <th class="px-4 py-3 font-semibold">Siswa</th>
                    <th class="px-4 py-3 font-semibold">NIS / NISN</th>
                    <th class="px-4 py-3 font-semibold">Kelas</th>
                    <th class="px-4 py-3 font-semibold">Wali / Kontak</th>
                    <th class="px-4 py-3 font-semibold text-center">Poin</th>
                    <th class="px-4 py-3 font-semibold">Status</th>
                    <th class="px-4 py-3 font-semibold text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-borderSlate">
                  ${pageItems.length ? pageItems.map((s) => {
                    const pts = getStudentPoints(s.id);
                    const over = pts >= threshold;
                    return `
                      <tr class="hover:bg-surface/70 transition">
                        <td class="px-4 py-3">
                          <button onclick="openStudentDetail('${s.id}')" class="text-left group">
                            <div class="font-semibold text-ink group-hover:text-navy group-hover:underline">${esc(s.name)}</div>
                            <div class="text-xs text-ink-muted">${s.gender === 'L' ? 'Laki-laki' : 'Perempuan'}</div>
                          </button>
                        </td>
                        <td class="px-4 py-3 text-xs text-ink-muted whitespace-nowrap">${esc(s.nis)}<br/>${esc(s.nisn || '-')}</td>
                        <td class="px-4 py-3 whitespace-nowrap"><span class="px-2 py-0.5 rounded bg-surface border border-borderSlate text-xs font-medium text-navy">${esc(s.className)}</span></td>
                        <td class="px-4 py-3 text-xs">
                          <div class="text-ink font-medium">${esc(s.guardian)}</div>
                          <div class="text-ink-muted">${esc(s.guardianPhone || '-')}</div>
                        </td>
                        <td class="px-4 py-3 text-center">
                          <span class="inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${over ? 'bg-status-dangerBg text-status-dangerText' : pts > 0 ? 'bg-status-pendingBg text-status-pendingText' : 'bg-status-activeBg text-status-activeText'}">${pts}</span>
                        </td>
                        <td class="px-4 py-3">${statusBadge(over ? 'Melewati Batas' : s.status)}</td>
                        <td class="px-4 py-3 text-right whitespace-nowrap">
                          <button onclick="openStudentDetail('${s.id}')" title="Detail" class="p-1.5 rounded-ctrl text-ink-muted hover:text-navy hover:bg-surface"><i data-lucide="eye" class="w-4 h-4"></i></button>
                          <button onclick="exportViolations('${s.id}')" title="Cetak Poin Individu" class="p-1.5 rounded-ctrl text-navy hover:bg-accent-soft/50"><i data-lucide="printer" class="w-4 h-4"></i></button>
                          <button onclick="createParentCallLetter('${s.id}')" title="Buat Surat Panggilan" class="p-1.5 rounded-ctrl text-navy hover:bg-accent-soft/50"><i data-lucide="mail" class="w-4 h-4"></i></button>
                          <button onclick="openStudentModal('${s.id}')" title="Edit" class="p-1.5 rounded-ctrl text-ink-muted hover:text-navy hover:bg-surface"><i data-lucide="pencil" class="w-4 h-4"></i></button>
                          <button onclick="deleteStudent('${s.id}')" title="Hapus" class="p-1.5 rounded-ctrl text-ink-muted hover:text-red-700 hover:bg-status-dangerBg"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                        </td>
                      </tr>
                    `;
                  }).join('') : `<tr><td colspan="7" class="px-4 py-10 text-center text-ink-muted">Tidak ada siswa yang sesuai pencarian.</td></tr>`}
                </tbody>
              </table>
            </div>

            <!-- Paginasi Pill -->
            <div class="px-4 py-3 bg-surface/50 border-t border-borderSlate flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
              <span>Menampilkan ${pageItems.length ? start + 1 : 0}–${start + pageItems.length} dari ${filtered.length} siswa</span>
              <div class="flex items-center gap-1">
                ${Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => `
                  <button onclick="ui.studentPage=${p}; renderActiveViewContent();"
                    class="w-7 h-7 rounded-full font-semibold transition ${p === ui.studentPage ? 'bg-navy text-white' : 'bg-white border border-borderSlate text-ink-muted hover:text-navy'}">${p}</button>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function openStudentModal(id = '') {
      const s = id ? getStudent(id) : null;
      openModal(`
        <div class="p-6 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-semibold text-navy">${s ? 'Edit Data Siswa' : 'Tambah Siswa Baru'}</h3>
            <button onclick="closeModal()" class="p-1.5 rounded-ctrl text-ink-muted hover:bg-surface"><i data-lucide="x" class="w-5 h-5"></i></button>
          </div>
          <form onsubmit="saveStudentForm(event, '${s ? s.id : ''}')" class="space-y-3 text-sm">
            <div class="grid sm:grid-cols-2 gap-3">
              <div class="sm:col-span-2">
                <label class="block text-xs font-medium text-ink mb-1">Nama Lengkap *</label>
                <input name="name" required value="${esc(s?.name || '')}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" />
              </div>
              <div>
                <label class="block text-xs font-medium text-ink mb-1">NIS *</label>
                <input name="nis" required value="${esc(s?.nis || '')}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" />
              </div>
              <div>
                <label class="block text-xs font-medium text-ink mb-1">NISN</label>
                <input name="nisn" value="${esc(s?.nisn || '')}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" />
              </div>
              <div>
                <label class="block text-xs font-medium text-ink mb-1">Kelas</label>
                <select name="className" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate">
                  ${db.classes.map((c) => `<option value="${esc(c)}" ${s?.className === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block text-xs font-medium text-ink mb-1">Jenis Kelamin</label>
                <select name="gender" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate">
                  <option value="L" ${s?.gender === 'L' ? 'selected' : ''}>Laki-laki</option>
                  <option value="P" ${s?.gender === 'P' ? 'selected' : ''}>Perempuan</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-medium text-ink mb-1">Nama Orang Tua / Wali *</label>
                <input name="guardian" required value="${esc(s?.guardian || '')}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" />
              </div>
              <div>
                <label class="block text-xs font-medium text-ink mb-1">No. HP Wali</label>
                <input name="guardianPhone" value="${esc(s?.guardianPhone || '')}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" />
              </div>
              <div class="sm:col-span-2">
                <label class="block text-xs font-medium text-ink mb-1">Alamat</label>
                <input name="address" value="${esc(s?.address || '')}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" />
              </div>
              <div class="sm:col-span-2">
                <label class="block text-xs font-medium text-ink mb-1">Catatan Awal Guru BK</label>
                <textarea name="notes" rows="2" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate">${esc(s?.notes || '')}</textarea>
              </div>
            </div>
            <div class="flex justify-end gap-2 pt-3 border-t border-borderSlate">
              <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-ctrl border border-borderSlate font-medium">Batal</button>
              <button type="submit" class="px-4 py-2 rounded-ctrl bg-navy text-white font-semibold hover:bg-navy-deep">Simpan Data</button>
            </div>
          </form>
        </div>
      `);
    }

    function saveStudentForm(e, id) {
      e.preventDefault();
      const fd = new FormData(e.target);
      const data = {
        name: String(fd.get('name')).trim(),
        nis: String(fd.get('nis')).trim(),
        nisn: String(fd.get('nisn')).trim(),
        className: String(fd.get('className')),
        gender: String(fd.get('gender')),
        guardian: String(fd.get('guardian')).trim(),
        guardianPhone: String(fd.get('guardianPhone')).trim(),
        address: String(fd.get('address')).trim(),
        notes: String(fd.get('notes')).trim(),
        status: 'Aktif',
      };
      if (id) {
        const idx = db.students.findIndex((x) => x.id === id);
        if (idx >= 0) db.students[idx] = { ...db.students[idx], ...data };
        showToast('Data siswa berhasil diperbarui.', 'success');
      } else {
        db.students.unshift({ id: uid('s'), ...data });
        showToast('Siswa baru berhasil ditambahkan.', 'success');
      }
      saveDB();
      closeModal();
      renderActiveViewContent();
    }

    function deleteStudent(id) {
      const s = getStudent(id);
      if (!s) return;
      openConfirm('Hapus Data Siswa', `Hapus "${s.name}" dari daftar siswa binaan?`, () => {
        db.students = db.students.filter((x) => x.id !== id);
        saveDB();
        showToast('Data siswa dihapus.', 'info');
        renderActiveViewContent();
      });
    }

    function openAddClassModal() {
      openModal(`
        <div class="p-6 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-base font-semibold text-navy">Kelola Daftar Kelas</h3>
            <button onclick="closeModal()" class="p-1.5 rounded-ctrl text-ink-muted hover:bg-surface"><i data-lucide="x" class="w-4 h-4"></i></button>
          </div>
          <div class="flex gap-2">
            <input id="new-class-input" placeholder="Contoh: XII IPA 2" class="flex-1 px-3 py-2 rounded-ctrl border border-borderSlate text-sm" />
            <button onclick="addNewClass()" class="px-4 py-2 rounded-ctrl bg-navy text-white text-sm font-semibold">Tambah</button>
          </div>
          <div class="flex flex-wrap gap-2">
            ${db.classes.map((c) => `
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-borderSlate text-xs font-medium text-navy">
                ${esc(c)}
                <button onclick="removeClass('${esc(c)}')" class="text-ink-muted hover:text-red-700"><i data-lucide="x" class="w-3.5 h-3.5"></i></button>
              </span>
            `).join('')}
          </div>
        </div>
      `, 'max-w-md');
    }

    function addNewClass() {
      const val = (document.getElementById('new-class-input')?.value || '').trim();
      if (!val) return;
      if (!db.classes.includes(val)) {
        db.classes.push(val);
        saveDB();
        showToast(`Kelas ${val} ditambahkan.`, 'success');
      }
      openAddClassModal();
    }

    function removeClass(cls) {
      db.classes = db.classes.filter((c) => c !== cls);
      saveDB();
      openAddClassModal();
    }

    function openStudentDetail(id) {
      const s = getStudent(id);
      if (!s) return;
      const pts = getStudentPoints(id);
      const viols = db.violations.filter((v) => v.studentId === id);
      const cons = db.counselingIndividual.filter((c) => c.studentId === id);
      const progs = db.progressNotes.filter((p) => p.studentId === id);

      openModal(`
        <div class="p-6 space-y-5">
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-xl bg-navy text-white flex items-center justify-center text-lg font-bold">${esc(s.name.charAt(0))}</div>
              <div>
                <h3 class="text-lg font-bold text-navy">${esc(s.name)}</h3>
                <p class="text-xs text-ink-muted">NIS ${esc(s.nis)} / NISN ${esc(s.nisn || '-')} • Kelas ${esc(s.className)}</p>
              </div>
            </div>
            <button onclick="closeModal()" class="p-1.5 rounded-ctrl text-ink-muted hover:bg-surface"><i data-lucide="x" class="w-5 h-5"></i></button>
          </div>
          <div class="grid sm:grid-cols-3 gap-3 text-xs">
            <div class="p-3 rounded-ctrl bg-surface border border-borderSlate"><div class="text-ink-muted">Orang Tua / Wali</div><div class="font-semibold text-ink mt-0.5">${esc(s.guardian)}</div><div class="text-ink-muted">${esc(s.guardianPhone || '-')}</div></div>
            <div class="p-3 rounded-ctrl bg-surface border border-borderSlate"><div class="text-ink-muted">Total Poin Pelanggaran</div><div class="font-bold text-lg ${pts >= db.school.thresholdPoints ? 'text-status-dangerText' : 'text-navy'}">${pts} Poin</div></div>
            <div class="p-3 rounded-ctrl bg-surface border border-borderSlate"><div class="text-ink-muted">Riwayat Layanan</div><div class="font-semibold text-ink mt-0.5">${cons.length} konseling • ${progs.length} perkembangan</div></div>
          </div>
          <div class="text-xs bg-surface/60 p-3 rounded-ctrl border border-borderSlate">
            <div><strong class="text-navy">Alamat:</strong> ${esc(s.address || '-')}</div>
            <div class="mt-1"><strong class="text-navy">Catatan BK:</strong> ${esc(s.notes || '-')}</div>
          </div>
          ${viols.length ? `
            <div>
              <h4 class="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">Riwayat Poin (${viols.length})</h4>
              <div class="space-y-1.5 max-h-36 overflow-y-auto">
                ${viols.map((v) => `<div class="p-2.5 rounded-ctrl border border-borderSlate text-xs flex justify-between gap-2"><span>${formatDateShort(v.date)} — ${esc(v.description)}</span><strong class="text-status-dangerText shrink-0">+${v.points}</strong></div>`).join('')}
              </div>
            </div>
          ` : ''}
          <div class="flex flex-wrap gap-2 justify-end pt-2 border-t border-borderSlate">
            <button onclick="closeModal(); exportViolations('${s.id}')" class="px-3 py-2 rounded-ctrl bg-surface border border-borderSlate text-navy text-xs font-semibold">Cetak Poin</button>
            <button onclick="closeModal(); openViolationModal('${s.id}')" class="px-3 py-2 rounded-ctrl bg-status-pendingBg text-status-pendingText text-xs font-semibold">+ Catat Poin</button>
            <button onclick="closeModal(); openCounselingModal('individual', '${s.id}')" class="px-3 py-2 rounded-ctrl bg-accent-soft text-navy text-xs font-semibold">+ Konseling</button>
            <button onclick="closeModal(); createParentCallLetter('${s.id}')" class="px-3 py-2 rounded-ctrl bg-navy text-white text-xs font-semibold">Surat Panggilan</button>
          </div>
        </div>
      `);
    }

    /* =====================================================================
     * 3. RPL & AI GEMINI (FITUR b & j)
     * ===================================================================== */
    function renderRPL() {
      if (!ui.selectedRplId || !db.rpls.some((r) => r.id === ui.selectedRplId)) {
        ui.selectedRplId = db.rpls[0]?.id || '';
      }
      const active = db.rpls.find((r) => r.id === ui.selectedRplId);

      return `
        <div class="space-y-5">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 class="text-2xl font-bold text-navy">RPL &amp; Program BK (AI Gemini)</h1>
              <p class="text-sm text-ink-muted">Susun Rencana Pelaksanaan Layanan bergaya dokumen bersih atau otomatis dengan AI Gemini.</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button onclick="openRplAiModal()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-ctrl bg-accent-soft text-navy text-sm font-semibold hover:bg-accent/60">
                <i data-lucide="sparkles" class="w-4 h-4"></i> Generate with AI
              </button>
              <button onclick="createBlankRPL()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-ctrl bg-navy text-white text-sm font-semibold hover:bg-navy-deep shadow-soft">
                <i data-lucide="plus" class="w-4 h-4"></i> RPL Baru
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <!-- Daftar Kartu RPL -->
            <div class="lg:col-span-4 space-y-2.5">
              ${db.rpls.map((r) => `
                <div onclick="ui.selectedRplId='${r.id}'; renderActiveViewContent();"
                  class="p-4 rounded-card border cursor-pointer transition shadow-soft ${r.id === ui.selectedRplId ? 'bg-white border-navy ring-1 ring-navy/20' : 'bg-white border-borderSlate hover:border-accent-dark'}">
                  <div class="flex items-start justify-between gap-2">
                    <div class="text-sm font-semibold text-ink leading-snug">${esc(r.title)}</div>
                    ${statusBadge(r.status)}
                  </div>
                  <div class="flex flex-wrap items-center gap-2 mt-2 text-[11px] text-ink-muted">
                    <span class="px-2 py-0.5 rounded bg-surface border border-borderSlate text-navy font-medium">${esc(r.domain)}</span>
                    <span>${esc(r.className)}</span>
                    <span>• ${formatDateShort(r.date)}</span>
                  </div>
                </div>
              `).join('')}
            </div>

            <!-- Editor Dokumen Ala Notion -->
            <div class="lg:col-span-8">
              ${active ? `
                <div class="bg-white rounded-card border border-borderSlate shadow-soft p-5 sm:p-7 space-y-4">
                  <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-borderSlate">
                    <div class="flex items-center gap-2">
                      <select onchange="updateRplField('${active.id}', 'status', this.value)" class="px-2.5 py-1 rounded-full border border-borderSlate text-xs font-medium bg-surface">
                        <option value="Draft" ${active.status === 'Draft' ? 'selected' : ''}>Draft</option>
                        <option value="Published" ${active.status === 'Published' ? 'selected' : ''}>Published</option>
                      </select>
                      <span class="text-xs text-ink-muted">${esc(active.semester)}</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <button onclick="exportRPL('${active.id}')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-ctrl bg-navy text-white text-xs font-semibold hover:bg-navy-deep">
                        <i data-lucide="printer" class="w-3.5 h-3.5"></i> Cetak PDF / Word
                      </button>
                      <button onclick="deleteRPL('${active.id}')" class="p-1.5 rounded-ctrl text-ink-muted hover:text-red-700 hover:bg-status-dangerBg"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                    </div>
                  </div>

                  <input value="${esc(active.title)}" onchange="updateRplField('${active.id}', 'title', this.value)"
                    class="w-full text-xl sm:text-2xl font-bold text-navy border-none focus:outline-none focus:ring-0 p-0 placeholder:text-slate-300" placeholder="Judul Topik RPL..." />

                  <div class="grid sm:grid-cols-3 gap-3 text-xs bg-surface p-3 rounded-ctrl border border-borderSlate">
                    <div>
                      <label class="text-ink-muted block mb-1">Bidang</label>
                      <select onchange="updateRplField('${active.id}', 'domain', this.value)" class="w-full px-2.5 py-1.5 rounded bg-white border border-borderSlate">
                        ${COUNSELING_DOMAINS.map((d) => `<option value="${d}" ${active.domain === d ? 'selected' : ''}>${d}</option>`).join('')}
                      </select>
                    </div>
                    <div>
                      <label class="text-ink-muted block mb-1">Kelas</label>
                      <select onchange="updateRplField('${active.id}', 'className', this.value)" class="w-full px-2.5 py-1.5 rounded bg-white border border-borderSlate">
                        ${db.classes.map((c) => `<option value="${esc(c)}" ${active.className === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
                      </select>
                    </div>
                    <div>
                      <label class="text-ink-muted block mb-1">Alokasi Waktu</label>
                      <input value="${esc(active.duration)}" onchange="updateRplField('${active.id}', 'duration', this.value)" class="w-full px-2.5 py-1.5 rounded bg-white border border-borderSlate" />
                    </div>
                  </div>

                  <div class="space-y-3 text-sm">
                    <div>
                      <label class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1">A. Tujuan Layanan</label>
                      <textarea rows="3" onchange="updateRplField('${active.id}', 'objective', this.value)" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate focus:outline-none focus:ring-2 focus:ring-accent leading-relaxed">${esc(active.objective)}</textarea>
                    </div>
                    <div>
                      <label class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1">B. Materi &amp; Langkah Kegiatan</label>
                      <textarea rows="5" onchange="updateRplField('${active.id}', 'content', this.value)" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate focus:outline-none focus:ring-2 focus:ring-accent leading-relaxed">${esc(active.content)}</textarea>
                    </div>
                    <div>
                      <label class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1">C. Metode &amp; Media</label>
                      <textarea rows="2" onchange="updateRplField('${active.id}', 'method', this.value)" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate focus:outline-none focus:ring-2 focus:ring-accent">${esc(active.method)}</textarea>
                    </div>
                    <div>
                      <label class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1">D. Evaluasi &amp; Tindak Lanjut</label>
                      <textarea rows="3" onchange="updateRplField('${active.id}', 'evaluation', this.value)" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate focus:outline-none focus:ring-2 focus:ring-accent">${esc(active.evaluation)}</textarea>
                    </div>
                  </div>
                </div>
              ` : `<div class="bg-white rounded-card border border-borderSlate p-12 text-center text-ink-muted">Pilih atau buat RPL baru untuk mulai mengedit.</div>`}
            </div>
          </div>
        </div>
      `;
    }

    function createBlankRPL() {
      const r = {
        id: uid('rpl'),
        title: 'RPL Layanan Baru',
        domain: 'Belajar',
        serviceType: 'Bimbingan Klasikal',
        className: db.classes[0] || 'X IPA 1',
        semester: `${db.school.semester} ${db.school.academicYear}`,
        duration: '1 x 45 Menit',
        date: isoDateOffset(0),
        status: 'Draft',
        objective: '1. ',
        content: 'A. Tahap Awal:\nB. Tahap Inti:\nC. Tahap Penutup:',
        method: 'Diskusi kelompok, LKPD.',
        evaluation: 'Evaluasi proses dan hasil.',
      };
      db.rpls.unshift(r);
      ui.selectedRplId = r.id;
      saveDB();
      renderActiveViewContent();
    }

    function updateRplField(id, field, val) {
      const r = db.rpls.find((x) => x.id === id);
      if (!r) return;
      r[field] = val;
      saveDB();
      if (field === 'title' || field === 'domain' || field === 'className' || field === 'status') {
        renderActiveViewContent();
      } else {
        showToast('Perubahan RPL tersimpan.', 'success');
      }
    }

    function deleteRPL(id) {
      openConfirm('Hapus RPL', 'Dokumen RPL ini akan dihapus permanen dari penyimpanan lokal.', () => {
        db.rpls = db.rpls.filter((x) => x.id !== id);
        if (ui.selectedRplId === id) ui.selectedRplId = db.rpls[0]?.id || '';
        saveDB();
        showToast('RPL dihapus.', 'info');
        renderActiveViewContent();
      });
    }

    /* =====================================================================
     * 4. POIN PELANGGARAN (FITUR c — CETAK INDIVIDU & KESELURUHAN)
     * ===================================================================== */
    function renderViolations() {
      const threshold = Number(db.school.thresholdPoints) || 50;
      const q = ui.violationSearch.trim().toLowerCase();
      const filteredLogs = db.violations.filter((v) => {
        const s = getStudent(v.studentId);
        const matchCls = ui.violationClassFilter === 'ALL' || s?.className === ui.violationClassFilter;
        const matchQ = !q || [s?.name, s?.className, v.category, v.description].some((f) => String(f || '').toLowerCase().includes(q));
        return matchCls && matchQ;
      }).sort((a, b) => (b.date || '').localeCompare(a.date || ''));

      const summary = db.students.map((s) => ({
        student: s,
        points: getStudentPoints(s.id),
        count: db.violations.filter((v) => v.studentId === s.id).length,
      })).filter((x) => ui.violationClassFilter === 'ALL' || x.student.className === ui.violationClassFilter)
        .filter((x) => !q || x.student.name.toLowerCase().includes(q))
        .sort((a, b) => b.points - a.points);

      return `
        <div class="space-y-5">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 class="text-2xl font-bold text-navy">Catatan Poin Pelanggaran</h1>
              <p class="text-sm text-ink-muted">Ambang batas peringatan: <strong>${threshold} poin</strong>. Dapat dicetak per individu maupun keseluruhan.</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button onclick="openPrintViolationPicker()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-ctrl bg-white border border-borderSlate text-navy text-sm font-medium hover:bg-surface">
                <i data-lucide="user-check" class="w-4 h-4"></i> Cetak Individu
              </button>
              <button onclick="exportViolations()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-ctrl bg-white border border-borderSlate text-navy text-sm font-medium hover:bg-surface">
                <i data-lucide="printer" class="w-4 h-4"></i> Cetak Keseluruhan
              </button>
              <button onclick="openViolationModal()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-ctrl bg-navy text-white text-sm font-semibold hover:bg-navy-deep shadow-soft">
                <i data-lucide="plus" class="w-4 h-4"></i> Catat Pelanggaran
              </button>
            </div>
          </div>

          <!-- Toggle Mode Tampilan + Filter -->
          <div class="bg-white rounded-card border border-borderSlate p-4 shadow-soft flex flex-col md:flex-row gap-3 md:items-center justify-between">
            <div class="inline-flex p-1 rounded-ctrl bg-surface border border-borderSlate self-start">
              <button onclick="ui.violationView='log'; renderActiveViewContent();"
                class="px-3 py-1.5 rounded text-xs font-semibold transition ${ui.violationView === 'log' ? 'bg-navy text-white' : 'text-ink-muted hover:text-navy'}">Log Kejadian (${db.violations.length})</button>
              <button onclick="ui.violationView='summary'; renderActiveViewContent();"
                class="px-3 py-1.5 rounded text-xs font-semibold transition ${ui.violationView === 'summary' ? 'bg-navy text-white' : 'text-ink-muted hover:text-navy'}">Akumulasi per Siswa</button>
            </div>
            <div class="flex flex-col sm:flex-row gap-2 flex-1 md:max-w-lg">
              <input value="${esc(ui.violationSearch)}" oninput="ui.violationSearch=this.value; renderActiveViewContent();"
                placeholder="Cari siswa atau jenis pelanggaran..." class="flex-1 px-3 py-2 rounded-ctrl border border-borderSlate text-sm" />
              <select onchange="ui.violationClassFilter=this.value; renderActiveViewContent();" class="px-3 py-2 rounded-ctrl border border-borderSlate text-sm">
                <option value="ALL">Semua Kelas</option>
                ${db.classes.map((c) => `<option value="${esc(c)}" ${ui.violationClassFilter === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
              </select>
            </div>
          </div>

          ${ui.violationView === 'log' ? `
            <div class="bg-white rounded-card border border-borderSlate shadow-soft overflow-hidden">
              <div class="overflow-x-auto">
                <table class="w-full text-sm text-left">
                  <thead class="bg-surface text-ink-muted text-xs uppercase tracking-wider border-b border-borderSlate">
                    <tr>
                      <th class="px-4 py-3 font-semibold">Tanggal</th>
                      <th class="px-4 py-3 font-semibold">Siswa / Kelas</th>
                      <th class="px-4 py-3 font-semibold">Uraian Pelanggaran</th>
                      <th class="px-4 py-3 font-semibold text-center">Poin</th>
                      <th class="px-4 py-3 font-semibold">Penanganan / Status</th>
                      <th class="px-4 py-3 font-semibold text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-borderSlate">
                    ${filteredLogs.length ? filteredLogs.map((v) => {
                      const s = getStudent(v.studentId);
                      const totalPts = s ? getStudentPoints(s.id) : v.points;
                      const over = totalPts >= threshold;
                      return `
                        <tr class="hover:bg-surface/70 transition ${over ? 'bg-red-50/40' : ''}">
                          <td class="px-4 py-3 text-xs text-ink-muted whitespace-nowrap">${formatDateShort(v.date)}</td>
                          <td class="px-4 py-3">
                            <div class="font-semibold text-ink">${esc(s?.name || '-')}</div>
                            <div class="text-xs text-ink-muted">${esc(s?.className || '-')} • Total: <strong class="${over ? 'text-status-dangerText' : 'text-navy'}">${totalPts}</strong></div>
                          </td>
                          <td class="px-4 py-3 text-xs">
                            <span class="inline-block px-1.5 py-0.5 rounded bg-surface border border-borderSlate text-[11px] font-medium text-navy mb-0.5">${esc(v.category)}</span>
                            <div class="text-ink">${esc(v.description)}</div>
                          </td>
                          <td class="px-4 py-3 text-center">
                            <span class="inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold bg-status-dangerBg text-status-dangerText">+${v.points}</span>
                          </td>
                          <td class="px-4 py-3 text-xs">
                            <div class="text-ink mb-1">${esc(v.action)}</div>
                            ${statusBadge(over ? 'Melewati Batas' : v.status)}
                          </td>
                          <td class="px-4 py-3 text-right whitespace-nowrap">
                            <button onclick="exportViolations('${v.studentId}')" title="Cetak Poin Individu" class="p-1.5 rounded-ctrl text-navy hover:bg-accent-soft/50"><i data-lucide="printer" class="w-4 h-4"></i></button>
                            <button onclick="createParentCallLetter('${v.studentId}')" title="Buat Surat Panggilan" class="p-1.5 rounded-ctrl text-navy hover:bg-accent-soft/50"><i data-lucide="mail" class="w-4 h-4"></i></button>
                            <button onclick="openViolationModal('${v.studentId}', '${v.id}')" title="Edit" class="p-1.5 rounded-ctrl text-ink-muted hover:text-navy hover:bg-surface"><i data-lucide="pencil" class="w-4 h-4"></i></button>
                            <button onclick="deleteViolation('${v.id}')" title="Hapus" class="p-1.5 rounded-ctrl text-ink-muted hover:text-red-700 hover:bg-status-dangerBg"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                          </td>
                        </tr>
                      `;
                    }).join('') : `<tr><td colspan="6" class="px-4 py-10 text-center text-ink-muted">Belum ada catatan pelanggaran yang cocok.</td></tr>`}
                  </tbody>
                </table>
              </div>
            </div>
          ` : `
            <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              ${summary.map(({ student: s, points, count }) => {
                const pct = Math.min(100, Math.round((points / Math.max(threshold, 1)) * 100));
                const over = points >= threshold;
                return `
                  <div class="bg-white rounded-card border ${over ? 'border-red-300' : 'border-borderSlate'} p-5 shadow-soft space-y-3">
                    <div class="flex items-start justify-between gap-2">
                      <div>
                        <div class="font-semibold text-ink">${esc(s.name)}</div>
                        <div class="text-xs text-ink-muted">${esc(s.className)} • ${count} catatan</div>
                      </div>
                      ${statusBadge(over ? 'Melewati Batas' : 'Stabil')}
                    </div>
                    <div>
                      <div class="flex justify-between text-xs mb-1"><span class="text-ink-muted">Akumulasi Poin</span><strong class="${over ? 'text-status-dangerText' : 'text-navy'}">${points} / ${threshold}</strong></div>
                      <div class="w-full h-2.5 rounded-full bg-surface overflow-hidden border border-borderSlate">
                        <div class="h-full rounded-full ${over ? 'bg-red-600' : 'bg-navy'}" style="width:${pct}%"></div>
                      </div>
                    </div>
                    <div class="flex flex-wrap gap-2 pt-1">
                      <button onclick="exportViolations('${s.id}')" class="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-ctrl bg-surface border border-borderSlate text-xs font-medium text-navy hover:border-navy"><i data-lucide="printer" class="w-3.5 h-3.5"></i> Cetak</button>
                      <button onclick="openViolationModal('${s.id}')" class="px-3 py-2 rounded-ctrl bg-surface border border-borderSlate text-xs font-medium text-navy">+ Poin</button>
                      <button onclick="createParentCallLetter('${s.id}')" class="flex-1 py-2 rounded-ctrl bg-navy text-white text-xs font-medium">Surat</button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </div>
      `;
    }

    function openViolationModal(studentId = '', editId = '') {
      const v = editId ? db.violations.find((x) => x.id === editId) : null;
      const selSid = v?.studentId || studentId || db.students[0]?.id || '';
      openModal(`
        <div class="p-6 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-semibold text-navy">${v ? 'Edit Pelanggaran' : 'Catat Poin Pelanggaran'}</h3>
            <button onclick="closeModal()" class="p-1.5 rounded-ctrl text-ink-muted hover:bg-surface"><i data-lucide="x" class="w-5 h-5"></i></button>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${VIOLATION_PRESETS.slice(0, 5).map((p, idx) => `
              <button type="button" onclick="applyViolationPreset(${idx})" class="px-2.5 py-1 rounded-full bg-surface border border-borderSlate text-[11px] font-medium text-navy hover:border-navy">
                +${p.points} ${esc(p.category)}
              </button>
            `).join('')}
          </div>
          <form onsubmit="saveViolationForm(event, '${v ? v.id : ''}')" class="space-y-3 text-sm">
            <div class="grid sm:grid-cols-2 gap-3">
              <div class="sm:col-span-2">
                <label class="block text-xs font-medium text-ink mb-1">Pilih Siswa *</label>
                <select name="studentId" required class="w-full px-3 py-2 rounded-ctrl border border-borderSlate">
                  ${db.students.map((s) => `<option value="${s.id}" ${selSid === s.id ? 'selected' : ''}>${esc(s.name)} (${esc(s.className)})</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block text-xs font-medium text-ink mb-1">Tanggal</label>
                <input name="date" type="date" value="${esc(v?.date || isoDateOffset(0))}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" />
              </div>
              <div>
                <label class="block text-xs font-medium text-ink mb-1">Poin *</label>
                <input id="viol-points" name="points" type="number" min="1" max="200" required value="${v?.points || 10}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" />
              </div>
              <div class="sm:col-span-2">
                <label class="block text-xs font-medium text-ink mb-1">Kategori</label>
                <select id="viol-cat" name="category" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate">
                  ${['Kedisiplinan', 'Kehadiran', 'Kerapian', 'Etika', 'Berat'].map((c) => `<option value="${c}" ${v?.category === c ? 'selected' : ''}>${c}</option>`).join('')}
                </select>
              </div>
              <div class="sm:col-span-2">
                <label class="block text-xs font-medium text-ink mb-1">Uraian Pelanggaran *</label>
                <textarea id="viol-desc" name="description" rows="2" required class="w-full px-3 py-2 rounded-ctrl border border-borderSlate">${esc(v?.description || '')}</textarea>
              </div>
              <div>
                <label class="block text-xs font-medium text-ink mb-1">Tindakan / Penanganan</label>
                <input name="action" value="${esc(v?.action || 'Teguran lisan & pembinaan BK')}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" />
              </div>
              <div>
                <label class="block text-xs font-medium text-ink mb-1">Status</label>
                <select name="status" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate">
                  <option value="Selesai" ${v?.status === 'Selesai' ? 'selected' : ''}>Selesai</option>
                  <option value="Tindak Lanjut" ${v?.status === 'Tindak Lanjut' ? 'selected' : ''}>Tindak Lanjut</option>
                </select>
              </div>
            </div>
            <div class="flex justify-end gap-2 pt-3 border-t border-borderSlate">
              <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-ctrl border border-borderSlate font-medium">Batal</button>
              <button type="submit" class="px-4 py-2 rounded-ctrl bg-navy text-white font-semibold hover:bg-navy-deep">Simpan Catatan</button>
            </div>
          </form>
        </div>
      `, 'max-w-lg');
    }

    function applyViolationPreset(idx) {
      const p = VIOLATION_PRESETS[idx];
      if (!p) return;
      document.getElementById('viol-cat').value = p.category;
      document.getElementById('viol-desc').value = p.description;
      document.getElementById('viol-points').value = p.points;
    }

    function saveViolationForm(e, editId) {
      e.preventDefault();
      const fd = new FormData(e.target);
      const data = {
        studentId: String(fd.get('studentId')),
        date: String(fd.get('date')),
        points: Number(fd.get('points')) || 0,
        category: String(fd.get('category')),
        description: String(fd.get('description')).trim(),
        action: String(fd.get('action')).trim(),
        status: String(fd.get('status')),
      };
      if (editId) {
        const idx = db.violations.findIndex((x) => x.id === editId);
        if (idx >= 0) db.violations[idx] = { ...db.violations[idx], ...data };
        showToast('Catatan pelanggaran diperbarui.', 'success');
      } else {
        db.violations.unshift({ id: uid('v'), ...data });
        showToast('Poin pelanggaran berhasil dicatat.', 'success');
      }
      saveDB();
      closeModal();
      renderActiveViewContent();
    }

    function deleteViolation(id) {
      openConfirm('Hapus Catatan Poin', 'Catatan pelanggaran ini akan dihapus dari riwayat siswa.', () => {
        db.violations = db.violations.filter((x) => x.id !== id);
        saveDB();
        showToast('Catatan dihapus.', 'info');
        renderActiveViewContent();
      });
    }

    /* =====================================================================
     * 5. JURNAL BK (FITUR d — HARIAN, MINGGUAN, BULANAN, TAHUNAN)
     * ===================================================================== */
    function renderJournal() {
      const periods = [
        { id: 'harian', label: 'Harian' },
        { id: 'mingguan', label: 'Mingguan' },
        { id: 'bulanan', label: 'Bulanan' },
        { id: 'tahunan', label: 'Tahunan' },
      ];
      const list = db.journals.filter((j) => j.period === ui.journalPeriod).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
      if (!ui.selectedJournalId || !list.some((x) => x.id === ui.selectedJournalId)) {
        ui.selectedJournalId = list[0]?.id || '';
      }
      const active = list.find((x) => x.id === ui.selectedJournalId);

      // Kalender Mini Bulan Ini
      const now = new Date();
      const year = now.getFullYear();
      const month = now.getMonth();
      const firstDay = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const filledDates = new Set(db.journals.map((j) => j.date));
      const monthName = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'][month];

      return `
        <div class="space-y-5">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 class="text-2xl font-bold text-navy">Jurnal Layanan BK</h1>
              <p class="text-sm text-ink-muted">Dokumentasi kegiatan harian, mingguan, bulanan, dan tahunan siap cetak PDF/Word.</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button onclick="exportJournalPeriod('${ui.journalPeriod}')" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-ctrl bg-white border border-borderSlate text-navy text-sm font-medium hover:bg-surface">
                <i data-lucide="printer" class="w-4 h-4"></i> Cetak ${ui.journalPeriod}
              </button>
              <button onclick="createNewJournal()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-ctrl bg-navy text-white text-sm font-semibold hover:bg-navy-deep shadow-soft">
                <i data-lucide="plus" class="w-4 h-4"></i> Jurnal Baru
              </button>
            </div>
          </div>

          <!-- Tab Periode -->
          <div class="inline-flex p-1 rounded-ctrl bg-white border border-borderSlate shadow-soft">
            ${periods.map((p) => `
              <button onclick="ui.journalPeriod='${p.id}'; ui.selectedJournalId=''; renderActiveViewContent();"
                class="px-3.5 py-1.5 rounded text-xs sm:text-sm font-semibold transition ${ui.journalPeriod === p.id ? 'bg-navy text-white' : 'text-ink-muted hover:text-navy'}">${p.label}</button>
            `).join('')}
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <!-- Kalender Mini & Daftar -->
            <div class="lg:col-span-4 space-y-4">
              <div class="bg-white rounded-card border border-borderSlate p-4 shadow-soft">
                <div class="text-xs font-semibold text-navy mb-2">${monthName} ${year}</div>
                <div class="grid grid-cols-7 gap-1 text-center text-[10px] font-medium text-ink-muted mb-1">
                  <span>M</span><span>S</span><span>S</span><span>R</span><span>K</span><span>J</span><span>S</span>
                </div>
                <div class="grid grid-cols-7 gap-1 text-center text-xs">
                  ${Array.from({ length: firstDay }, () => '<span></span>').join('')}
                  ${Array.from({ length: daysInMonth }, (_, i) => {
                    const d = i + 1;
                    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
                    const has = filledDates.has(iso);
                    const isToday = iso === isoDateOffset(0);
                    return `<span class="w-7 h-7 mx-auto flex items-center justify-center rounded-full ${isToday ? 'bg-navy text-white font-bold' : has ? 'bg-accent-soft text-navy font-semibold' : 'text-ink-muted'}">${d}</span>`;
                  }).join('')}
                </div>
              </div>
              <div class="bg-white rounded-card border border-borderSlate p-3 shadow-soft space-y-2">
                <div class="text-xs font-semibold uppercase tracking-wider text-ink-muted px-1">Daftar Jurnal (${list.length})</div>
                ${list.length ? list.map((j) => `
                  <div onclick="ui.selectedJournalId='${j.id}'; renderActiveViewContent();"
                    class="p-3 rounded-ctrl border cursor-pointer transition ${j.id === ui.selectedJournalId ? 'border-navy bg-surface' : 'border-borderSlate hover:bg-surface/60'}">
                    <div class="text-xs font-semibold text-ink truncate">${esc(j.title)}</div>
                    <div class="text-[11px] text-ink-muted mt-0.5">${formatDateShort(j.date)}</div>
                  </div>
                `).join('') : `<div class="p-4 text-center text-xs text-ink-muted">Belum ada jurnal periode ini.</div>`}
              </div>
            </div>

            <!-- Editor Rich Text -->
            <div class="lg:col-span-8">
              ${active ? `
                <div class="bg-white rounded-card border border-borderSlate p-5 shadow-soft space-y-4">
                  <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-borderSlate">
                    <input type="date" value="${esc(active.date)}" onchange="updateJournalField('${active.id}', 'date', this.value)" class="px-3 py-1.5 rounded-ctrl border border-borderSlate text-xs" />
                    <button onclick="deleteJournal('${active.id}')" class="p-1.5 rounded-ctrl text-ink-muted hover:text-red-700 hover:bg-status-dangerBg"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                  </div>
                  <input value="${esc(active.title)}" onchange="updateJournalField('${active.id}', 'title', this.value)" placeholder="Judul Jurnal..."
                    class="w-full text-lg font-bold text-navy border-none focus:outline-none p-0" />
                  <div class="border border-borderSlate rounded-ctrl overflow-hidden">
                    <div class="bg-surface px-2 py-1.5 border-b border-borderSlate flex items-center gap-1">
                      <button type="button" onclick="execRichCmd('bold')" class="p-1.5 rounded hover:bg-white text-ink font-bold text-xs w-7">B</button>
                      <button type="button" onclick="execRichCmd('italic')" class="p-1.5 rounded hover:bg-white text-ink italic text-xs w-7">I</button>
                      <button type="button" onclick="execRichCmd('underline')" class="p-1.5 rounded hover:bg-white text-ink underline text-xs w-7">U</button>
                      <button type="button" onclick="execRichCmd('insertUnorderedList')" class="p-1.5 rounded hover:bg-white text-ink"><i data-lucide="list" class="w-3.5 h-3.5"></i></button>
                      <button type="button" onclick="execRichCmd('insertOrderedList')" class="p-1.5 rounded hover:bg-white text-ink"><i data-lucide="list-ordered" class="w-3.5 h-3.5"></i></button>
                    </div>
                    <div id="journal-editor" contenteditable="true" data-placeholder="Tuliskan aktivitas dan catatan layanan BK..."
                      onblur="saveJournalContent('${active.id}')"
                      class="rich-editor min-h-[180px] p-3.5 text-sm leading-relaxed focus:outline-none">${active.content || ''}</div>
                  </div>
                  <div>
                    <label class="block text-xs font-medium text-ink-muted mb-1">Rencana Tindak Lanjut</label>
                    <input value="${esc(active.followUp || '')}" onchange="updateJournalField('${active.id}', 'followUp', this.value)" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate text-sm" />
                  </div>
                  <div class="flex justify-end">
                    <button onclick="saveJournalContent('${active.id}', true)" class="px-4 py-2 rounded-ctrl bg-navy text-white text-xs font-semibold hover:bg-navy-deep">Simpan Jurnal</button>
                  </div>
                </div>
              ` : `<div class="bg-white rounded-card border border-borderSlate p-12 text-center text-ink-muted">Klik "Jurnal Baru" untuk mulai menulis laporan ${ui.journalPeriod}.</div>`}
            </div>
          </div>
        </div>
      `;
    }

    function execRichCmd(cmd) {
      try { document.execCommand(cmd, false, null); } catch (e) {}
    }

    function createNewJournal() {
      const j = {
        id: uid('j'),
        period: ui.journalPeriod,
        date: isoDateOffset(0),
        title: `Jurnal ${ui.journalPeriod.charAt(0).toUpperCase() + ui.journalPeriod.slice(1)} — ${formatDateShort(isoDateOffset(0))}`,
        content: '<p></p>',
        followUp: '',
      };
      db.journals.unshift(j);
      ui.selectedJournalId = j.id;
      saveDB();
      renderActiveViewContent();
    }

    function updateJournalField(id, field, val) {
      const j = db.journals.find((x) => x.id === id);
      if (!j) return;
      j[field] = val;
      saveDB();
      if (field === 'title' || field === 'date') renderActiveViewContent();
    }

    function saveJournalContent(id, notify = false) {
      const j = db.journals.find((x) => x.id === id);
      const ed = document.getElementById('journal-editor');
      if (!j || !ed) return;
      j.content = ed.innerHTML;
      saveDB();
      if (notify) showToast('Isi jurnal berhasil disimpan.', 'success');
    }

    function deleteJournal(id) {
      openConfirm('Hapus Jurnal', 'Entri jurnal ini akan dihapus permanen.', () => {
        db.journals = db.journals.filter((x) => x.id !== id);
        ui.selectedJournalId = '';
        saveDB();
        renderActiveViewContent();
      });
    }

    /* =====================================================================
     * 6. CATATAN PERKEMBANGAN SISWA (FITUR f)
     * ===================================================================== */
    function renderProgress() {
      const q = ui.progressSearch.trim().toLowerCase();
      const items = db.progressNotes.filter((p) => {
        const s = getStudent(p.studentId);
        const matchDomain = ui.progressDomainFilter === 'ALL' || p.domain === ui.progressDomainFilter;
        const matchQ = !q || [s?.name, s?.className, p.note, p.domain].some((f) => String(f || '').toLowerCase().includes(q));
        return matchDomain && matchQ;
      }).sort((a, b) => (b.date || '').localeCompare(a.date || ''));

      return `
        <div class="space-y-5">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 class="text-2xl font-bold text-navy">Catatan Perkembangan Siswa</h1>
              <p class="text-sm text-ink-muted">Pantau kemajuan pribadi, sosial, belajar, dan karier setiap peserta didik.</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button onclick="exportProgressNotes()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-ctrl bg-white border border-borderSlate text-navy text-sm font-medium hover:bg-surface">
                <i data-lucide="printer" class="w-4 h-4"></i> Cetak PDF / Word
              </button>
              <button onclick="openProgressModal()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-ctrl bg-navy text-white text-sm font-semibold hover:bg-navy-deep shadow-soft">
                <i data-lucide="plus" class="w-4 h-4"></i> Tambah Catatan
              </button>
            </div>
          </div>

          <div class="bg-white rounded-card border border-borderSlate p-4 shadow-soft flex flex-col sm:flex-row gap-3">
            <input value="${esc(ui.progressSearch)}" oninput="ui.progressSearch=this.value; renderActiveViewContent();" placeholder="Cari nama siswa atau catatan..."
              class="flex-1 px-3 py-2 rounded-ctrl border border-borderSlate text-sm" />
            <select onchange="ui.progressDomainFilter=this.value; renderActiveViewContent();" class="sm:w-48 px-3 py-2 rounded-ctrl border border-borderSlate text-sm">
              <option value="ALL">Semua Bidang</option>
              ${COUNSELING_DOMAINS.map((d) => `<option value="${d}" ${ui.progressDomainFilter === d ? 'selected' : ''}>${d}</option>`).join('')}
            </select>
          </div>

          <div class="grid sm:grid-cols-2 gap-4">
            ${items.map((p) => {
              const s = getStudent(p.studentId);
              return `
                <div class="bg-white rounded-card border border-borderSlate p-5 shadow-soft space-y-3">
                  <div class="flex items-start justify-between gap-2">
                    <div>
                      <div class="font-semibold text-navy">${esc(s?.name || '-')} <span class="text-xs font-normal text-ink-muted">(${esc(s?.className || '-')})</span></div>
                      <div class="text-[11px] text-ink-muted">${esc(p.domain)} • ${formatDateShort(p.date)}</div>
                    </div>
                    ${statusBadge(p.trend)}
                  </div>
                  <p class="text-sm text-ink leading-relaxed">${esc(p.note)}</p>
                  <div class="flex items-center gap-3">
                    <div class="flex-1 h-2 rounded-full bg-surface overflow-hidden border border-borderSlate">
                      <div class="h-full rounded-full ${p.score >= 80 ? 'bg-green-600' : p.score >= 60 ? 'bg-navy' : 'bg-amber-500'}" style="width:${Math.min(100, Number(p.score) || 0)}%"></div>
                    </div>
                    <span class="text-xs font-bold text-navy">${p.score}/100</span>
                  </div>
                  <div class="flex items-center justify-between pt-2 border-t border-borderSlate text-xs">
                    <span class="text-ink-muted truncate mr-2"><strong>TL:</strong> ${esc(p.followUp || '-')}</span>
                    <div class="flex gap-1 shrink-0">
                      <button onclick="openProgressModal('${p.id}')" class="p-1.5 rounded hover:bg-surface text-ink-muted hover:text-navy"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                      <button onclick="deleteProgress('${p.id}')" class="p-1.5 rounded hover:bg-status-dangerBg text-ink-muted hover:text-red-700"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    function openProgressModal(editId = '') {
      const p = editId ? db.progressNotes.find((x) => x.id === editId) : null;
      openModal(`
        <div class="p-6 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-semibold text-navy">${p ? 'Edit Catatan Perkembangan' : 'Tambah Catatan Perkembangan'}</h3>
            <button onclick="closeModal()" class="p-1.5 rounded-ctrl text-ink-muted hover:bg-surface"><i data-lucide="x" class="w-5 h-5"></i></button>
          </div>
          <form onsubmit="saveProgressForm(event, '${p ? p.id : ''}')" class="space-y-3 text-sm">
            <div class="grid sm:grid-cols-2 gap-3">
              <div class="sm:col-span-2">
                <label class="block text-xs font-medium mb-1">Siswa *</label>
                <select name="studentId" required class="w-full px-3 py-2 rounded-ctrl border border-borderSlate">
                  ${db.students.map((s) => `<option value="${s.id}" ${p?.studentId === s.id ? 'selected' : ''}>${esc(s.name)} (${esc(s.className)})</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block text-xs font-medium mb-1">Tanggal</label>
                <input name="date" type="date" value="${esc(p?.date || isoDateOffset(0))}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" />
              </div>
              <div>
                <label class="block text-xs font-medium mb-1">Bidang</label>
                <select name="domain" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate">
                  ${COUNSELING_DOMAINS.map((d) => `<option value="${d}" ${p?.domain === d ? 'selected' : ''}>${d}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block text-xs font-medium mb-1">Tren Perkembangan</label>
                <select name="trend" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate">
                  ${['Meningkat', 'Stabil', 'Perlu Perhatian'].map((t) => `<option value="${t}" ${p?.trend === t ? 'selected' : ''}>${t}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block text-xs font-medium mb-1">Skor (0–100)</label>
                <input name="score" type="number" min="0" max="100" value="${p?.score ?? 75}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" />
              </div>
              <div class="sm:col-span-2">
                <label class="block text-xs font-medium mb-1">Catatan Perkembangan *</label>
                <textarea name="note" rows="3" required class="w-full px-3 py-2 rounded-ctrl border border-borderSlate">${esc(p?.note || '')}</textarea>
              </div>
              <div class="sm:col-span-2">
                <label class="block text-xs font-medium mb-1">Rencana Tindak Lanjut</label>
                <input name="followUp" value="${esc(p?.followUp || '')}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" />
              </div>
            </div>
            <div class="flex justify-end gap-2 pt-3 border-t border-borderSlate">
              <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-ctrl border border-borderSlate font-medium">Batal</button>
              <button type="submit" class="px-4 py-2 rounded-ctrl bg-navy text-white font-semibold">Simpan</button>
            </div>
          </form>
        </div>
      `);
    }

    function saveProgressForm(e, editId) {
      e.preventDefault();
      const fd = new FormData(e.target);
      const data = {
        studentId: String(fd.get('studentId')),
        date: String(fd.get('date')),
        domain: String(fd.get('domain')),
        trend: String(fd.get('trend')),
        score: Number(fd.get('score')) || 0,
        note: String(fd.get('note')).trim(),
        followUp: String(fd.get('followUp')).trim(),
      };
      if (editId) {
        const idx = db.progressNotes.findIndex((x) => x.id === editId);
        if (idx >= 0) db.progressNotes[idx] = { ...db.progressNotes[idx], ...data };
      } else {
        db.progressNotes.unshift({ id: uid('p'), ...data });
      }
      saveDB();
      closeModal();
      showToast('Catatan perkembangan tersimpan.', 'success');
      renderActiveViewContent();
    }

    function deleteProgress(id) {
      openConfirm('Hapus Catatan Perkembangan', 'Catatan ini akan dihapus permanen.', () => {
        db.progressNotes = db.progressNotes.filter((x) => x.id !== id);
        saveDB();
        renderActiveViewContent();
      });
    }

    /* =====================================================================
     * 7. KONSELING INDIVIDUAL & KELOMPOK (FITUR l & m — MODE RAHASIA)
     * ===================================================================== */
    function renderCounseling() {
      const isInd = ui.counselingTab === 'individual';
      return `
        <div class="space-y-5">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 class="text-2xl font-bold text-navy">Catatan Sesi Konseling</h1>
              <p class="text-sm text-ink-muted">Dilengkapi <strong>Mode Rahasia</strong> untuk melindungi privasi konseli saat layar dibuka di ruang publik.</p>
            </div>
            <button onclick="openCounselingModal('${ui.counselingTab}')" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-ctrl bg-navy text-white text-sm font-semibold hover:bg-navy-deep shadow-soft">
              <i data-lucide="plus" class="w-4 h-4"></i> Sesi ${isInd ? 'Individual' : 'Kelompok'} Baru
            </button>
          </div>

          <div class="inline-flex p-1 rounded-ctrl bg-white border border-borderSlate shadow-soft">
            <button onclick="ui.counselingTab='individual'; renderActiveViewContent();"
              class="px-4 py-1.5 rounded text-xs sm:text-sm font-semibold ${isInd ? 'bg-navy text-white' : 'text-ink-muted hover:text-navy'}">Individual (${db.counselingIndividual.length})</button>
            <button onclick="ui.counselingTab='group'; renderActiveViewContent();"
              class="px-4 py-1.5 rounded text-xs sm:text-sm font-semibold ${!isInd ? 'bg-navy text-white' : 'text-ink-muted hover:text-navy'}">Kelompok (${db.counselingGroup.length})</button>
          </div>

          ${isInd ? `
            <div class="grid md:grid-cols-2 gap-4">
              ${db.counselingIndividual.map((c) => {
                const s = getStudent(c.studentId);
                const blurred = c.confidential && !ui.revealConfidentialIds[c.id];
                return `
                  <div class="bg-white rounded-card border border-borderSlate p-5 shadow-soft space-y-3">
                    <div class="flex items-start justify-between gap-2">
                      <div>
                        <div class="font-semibold text-navy flex items-center gap-1.5">
                          ${esc(s?.name || '-')}
                          ${c.confidential ? `<span class="px-1.5 py-0.5 rounded bg-slate-800 text-white text-[10px] font-medium">RAHASIA</span>` : ''}
                        </div>
                        <div class="text-xs text-ink-muted">${esc(s?.className || '-')} • ${formatDateShort(c.date)} • ${esc(c.time)} WITA</div>
                      </div>
                      ${statusBadge(c.status)}
                    </div>
                    <div class="text-xs text-accent-dark font-medium">${esc(c.domain)} — ${esc(c.approach)}</div>
                    <p class="text-sm text-ink leading-relaxed ${blurred ? 'confidential-blur' : ''}">${esc(c.summary)}</p>
                    <div class="flex items-center justify-between pt-2 border-t border-borderSlate text-xs">
                      ${c.confidential ? `
                        <button onclick="toggleConfidential('${c.id}')" class="inline-flex items-center gap-1 text-navy font-semibold hover:underline">
                          <i data-lucide="${blurred ? 'eye' : 'eye-off'}" class="w-3.5 h-3.5"></i> ${blurred ? 'Tampilkan Catatan' : 'Sembunyikan'}
                        </button>
                      ` : `<span class="text-ink-muted truncate">TL: ${esc(c.followUp || '-')}</span>`}
                      <div class="flex gap-1">
                        <button onclick="exportCounselingSession('individual', '${c.id}')" title="Cetak PDF/Word" class="p-1.5 rounded hover:bg-surface text-navy"><i data-lucide="printer" class="w-4 h-4"></i></button>
                        <button onclick="deleteCounseling('individual', '${c.id}')" title="Hapus" class="p-1.5 rounded hover:bg-status-dangerBg text-ink-muted hover:text-red-700"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : `
            <div class="grid md:grid-cols-2 gap-4">
              ${db.counselingGroup.map((g) => {
                const blurred = g.confidential && !ui.revealConfidentialIds[g.id];
                return `
                  <div class="bg-white rounded-card border border-borderSlate p-5 shadow-soft space-y-3">
                    <div class="flex items-start justify-between gap-2">
                      <div>
                        <div class="font-semibold text-navy flex items-center gap-1.5">
                          ${esc(g.title)}
                          ${g.confidential ? `<span class="px-1.5 py-0.5 rounded bg-slate-800 text-white text-[10px]">RAHASIA</span>` : ''}
                        </div>
                        <div class="text-xs text-ink-muted">${formatDateShort(g.date)} • ${esc(g.time)} WITA • ${esc(g.domain)}</div>
                      </div>
                      ${statusBadge(g.status)}
                    </div>
                    <div class="flex flex-wrap gap-1.5">
                      ${(g.studentIds || []).map((sid) => `<span class="px-2 py-0.5 rounded-full bg-surface border border-borderSlate text-[11px] font-medium text-navy">${esc(getStudent(sid)?.name || '-')}</span>`).join('')}
                    </div>
                    <div class="text-sm text-ink leading-relaxed space-y-1 ${blurred ? 'confidential-blur' : ''}">
                      <div><strong>Dinamika:</strong> ${esc(g.dynamics)}</div>
                      <div><strong>Kesimpulan:</strong> ${esc(g.summary)}</div>
                    </div>
                    <div class="flex items-center justify-between pt-2 border-t border-borderSlate text-xs">
                      ${g.confidential ? `
                        <button onclick="toggleConfidential('${g.id}')" class="inline-flex items-center gap-1 text-navy font-semibold hover:underline">
                          <i data-lucide="${blurred ? 'eye' : 'eye-off'}" class="w-3.5 h-3.5"></i> ${blurred ? 'Tampilkan Catatan' : 'Sembunyikan'}
                        </button>
                      ` : `<span class="text-ink-muted truncate">TL: ${esc(g.followUp || '-')}</span>`}
                      <div class="flex gap-1">
                        <button onclick="exportCounselingSession('group', '${g.id}')" class="p-1.5 rounded hover:bg-surface text-navy"><i data-lucide="printer" class="w-4 h-4"></i></button>
                        <button onclick="deleteCounseling('group', '${g.id}')" class="p-1.5 rounded hover:bg-status-dangerBg text-ink-muted hover:text-red-700"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </div>
      `;
    }

    function toggleConfidential(id) {
      ui.revealConfidentialIds[id] = !ui.revealConfidentialIds[id];
      renderActiveViewContent();
    }

    function openCounselingModal(type = 'individual', preStudentId = '') {
      if (type === 'individual') {
        openModal(`
          <div class="p-6 space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-semibold text-navy">Sesi Konseling Individual Baru</h3>
              <button onclick="closeModal()" class="p-1.5 rounded-ctrl text-ink-muted hover:bg-surface"><i data-lucide="x" class="w-5 h-5"></i></button>
            </div>
            <form onsubmit="saveCounselingIndividual(event)" class="space-y-3 text-sm">
              <div class="grid sm:grid-cols-2 gap-3">
                <div class="sm:col-span-2">
                  <label class="block text-xs font-medium mb-1">Siswa Konseli *</label>
                  <select name="studentId" required class="w-full px-3 py-2 rounded-ctrl border border-borderSlate">
                    ${db.students.map((s) => `<option value="${s.id}" ${preStudentId === s.id ? 'selected' : ''}>${esc(s.name)} (${esc(s.className)})</option>`).join('')}
                  </select>
                </div>
                <div><label class="block text-xs font-medium mb-1">Tanggal</label><input name="date" type="date" value="${isoDateOffset(0)}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
                <div><label class="block text-xs font-medium mb-1">Waktu</label><input name="time" value="09:00" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
                <div>
                  <label class="block text-xs font-medium mb-1">Bidang</label>
                  <select name="domain" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate">
                    ${COUNSELING_DOMAINS.map((d) => `<option value="${d}">${d}</option>`).join('')}
                  </select>
                </div>
                <div><label class="block text-xs font-medium mb-1">Pendekatan</label><input name="approach" value="SFBC" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
                <div class="sm:col-span-2"><label class="block text-xs font-medium mb-1">Ringkasan Sesi *</label><textarea name="summary" rows="3" required class="w-full px-3 py-2 rounded-ctrl border border-borderSlate"></textarea></div>
                <div class="sm:col-span-2"><label class="block text-xs font-medium mb-1">Rencana Tindak Lanjut</label><input name="followUp" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
                <label class="sm:col-span-2 flex items-center gap-2 text-xs font-medium text-ink">
                  <input type="checkbox" name="confidential" checked class="rounded border-borderSlate text-navy" /> Aktifkan Mode Rahasia (samarkan isi catatan di layar)
                </label>
              </div>
              <div class="flex justify-end gap-2 pt-3 border-t border-borderSlate">
                <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-ctrl border border-borderSlate">Batal</button>
                <button type="submit" class="px-4 py-2 rounded-ctrl bg-navy text-white font-semibold">Simpan Sesi</button>
              </div>
            </form>
          </div>
        `);
      } else {
        openModal(`
          <div class="p-6 space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-semibold text-navy">Sesi Konseling Kelompok Baru</h3>
              <button onclick="closeModal()" class="p-1.5 rounded-ctrl text-ink-muted hover:bg-surface"><i data-lucide="x" class="w-5 h-5"></i></button>
            </div>
            <form onsubmit="saveCounselingGroup(event)" class="space-y-3 text-sm">
              <div class="grid sm:grid-cols-2 gap-3">
                <div class="sm:col-span-2"><label class="block text-xs font-medium mb-1">Topik Kelompok *</label><input name="title" required class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
                <div><label class="block text-xs font-medium mb-1">Tanggal</label><input name="date" type="date" value="${isoDateOffset(0)}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
                <div><label class="block text-xs font-medium mb-1">Bidang</label><select name="domain" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate">${COUNSELING_DOMAINS.map((d) => `<option value="${d}">${d}</option>`).join('')}</select></div>
                <div class="sm:col-span-2">
                  <label class="block text-xs font-medium mb-1">Pilih Peserta Siswa (centang minimal 2)</label>
                  <div class="grid grid-cols-2 gap-1.5 max-h-36 overflow-y-auto p-2 rounded-ctrl border border-borderSlate bg-surface">
                    ${db.students.map((s) => `<label class="flex items-center gap-2 text-xs p-1"><input type="checkbox" name="studentIds" value="${s.id}" /> ${esc(s.name)} (${esc(s.className)})</label>`).join('')}
                  </div>
                </div>
                <div class="sm:col-span-2"><label class="block text-xs font-medium mb-1">Dinamika Kelompok</label><textarea name="dynamics" rows="2" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate"></textarea></div>
                <div class="sm:col-span-2"><label class="block text-xs font-medium mb-1">Kesimpulan / Hasil *</label><textarea name="summary" rows="2" required class="w-full px-3 py-2 rounded-ctrl border border-borderSlate"></textarea></div>
                <label class="sm:col-span-2 flex items-center gap-2 text-xs font-medium"><input type="checkbox" name="confidential" /> Aktifkan Mode Rahasia</label>
              </div>
              <div class="flex justify-end gap-2 pt-3 border-t border-borderSlate">
                <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-ctrl border border-borderSlate">Batal</button>
                <button type="submit" class="px-4 py-2 rounded-ctrl bg-navy text-white font-semibold">Simpan Sesi</button>
              </div>
            </form>
          </div>
        `);
      }
    }

    function saveCounselingIndividual(e) {
      e.preventDefault();
      const fd = new FormData(e.target);
      db.counselingIndividual.unshift({
        id: uid('ci'),
        studentId: String(fd.get('studentId')),
        date: String(fd.get('date')),
        time: String(fd.get('time')),
        domain: String(fd.get('domain')),
        approach: String(fd.get('approach')),
        summary: String(fd.get('summary')).trim(),
        followUp: String(fd.get('followUp')).trim(),
        status: 'Tindak Lanjut',
        confidential: Boolean(fd.get('confidential')),
      });
      saveDB();
      closeModal();
      showToast('Sesi konseling individual tersimpan.', 'success');
      ui.counselingTab = 'individual';
      if (ui.activeView !== 'counseling') navigate('admin-app', 'counseling');
      else renderActiveViewContent();
    }

    function saveCounselingGroup(e) {
      e.preventDefault();
      const fd = new FormData(e.target);
      const sids = fd.getAll('studentIds').map(String);
      if (sids.length < 1) {
        showToast('Pilih minimal 1 peserta siswa.', 'warning');
        return;
      }
      db.counselingGroup.unshift({
        id: uid('cg'),
        title: String(fd.get('title')).trim(),
        date: String(fd.get('date')),
        time: '10:00',
        domain: String(fd.get('domain')),
        studentIds: sids,
        dynamics: String(fd.get('dynamics')).trim() || 'Suasana diskusi kondusif dan saling mendukung.',
        summary: String(fd.get('summary')).trim(),
        followUp: '',
        status: 'Tindak Lanjut',
        confidential: Boolean(fd.get('confidential')),
      });
      saveDB();
      closeModal();
      showToast('Sesi konseling kelompok tersimpan.', 'success');
      ui.counselingTab = 'group';
      renderActiveViewContent();
    }

    function deleteCounseling(type, id) {
      openConfirm('Hapus Catatan Konseling', 'Catatan sesi konseling ini akan dihapus.', () => {
        if (type === 'individual') db.counselingIndividual = db.counselingIndividual.filter((x) => x.id !== id);
        else db.counselingGroup = db.counselingGroup.filter((x) => x.id !== id);
        saveDB();
        renderActiveViewContent();
      });
    }

    /* =====================================================================
     * 8. SURAT OTOMATIS BK (FITUR e — DATA SISWA OTOMATIS TANPA KETIK MANUAL)
     * ===================================================================== */
    function renderLetters() {
      if (!ui.selectedLetterId || !db.letters.some((l) => l.id === ui.selectedLetterId)) {
        ui.selectedLetterId = db.letters[0]?.id || '';
      }
      const active = db.letters.find((l) => l.id === ui.selectedLetterId);
      if (active) ensureLetterStructure(active);
      const linkedStudent = active ? getStudent(active.studentId) : null;
      const linkedPts = linkedStudent ? getStudentPoints(linkedStudent.id) : 0;

      return `
        <div class="space-y-5">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 class="text-2xl font-bold text-navy">Surat Otomatis BK</h1>
              <p class="text-sm text-ink-muted">Data siswa diambil otomatis dari master Data Siswa. Kolom rincian surat otomatis dirapikan sejajar dengan tanda titik dua (:).</p>
            </div>
            ${active ? `
              <div class="flex flex-wrap gap-2">
                <button onclick="polishLetterWithAI('${active.id}')" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-ctrl bg-white border border-borderSlate text-navy text-sm font-medium hover:bg-surface">
                  <i data-lucide="sparkles" class="w-4 h-4 text-accent-dark"></i> Perhalus Bahasa AI
                </button>
                <button onclick="exportLetter('${active.id}')" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-ctrl bg-navy text-white text-sm font-semibold shadow-soft">
                  <i data-lucide="printer" class="w-4 h-4"></i> Cetak PDF / Word
                </button>
              </div>
            ` : ''}
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <!-- Panel Kiri: Template + Riwayat Surat -->
            <div class="lg:col-span-4 space-y-4">
              <div class="bg-white rounded-card border border-borderSlate p-4 shadow-soft space-y-2.5">
                <h2 class="text-xs font-semibold uppercase tracking-wider text-ink-muted">Buat Surat Baru (Otomatis)</h2>
                <label class="block text-[11px] font-medium text-ink-muted">1. Pilih Siswa dari Data Siswa</label>
                <select id="letter-student-picker" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate text-xs focus:outline-none focus:ring-2 focus:ring-accent">
                  ${db.students.map((s) => `<option value="${s.id}" ${active?.studentId === s.id ? 'selected' : ''}>${esc(s.name)} (${esc(s.className)}) — NIS ${esc(s.nis)}</option>`).join('')}
                </select>
                <div class="text-[11px] font-medium text-ink-muted pt-1">2. Pilih Template Surat</div>
                <div class="space-y-1.5">
                  ${LETTER_TEMPLATES.map((t) => `
                    <button onclick="createLetterFromTemplate('${t.id}')"
                      class="w-full text-left p-3 rounded-ctrl border border-borderSlate bg-surface hover:border-navy hover:bg-white transition">
                      <div class="text-xs font-semibold text-navy">${esc(t.name)}</div>
                      <div class="text-[11px] text-ink-muted mt-0.5 leading-snug">${esc(t.desc)}</div>
                    </button>
                  `).join('')}
                </div>
              </div>

              <div class="bg-white rounded-card border border-borderSlate p-4 shadow-soft space-y-2">
                <h2 class="text-xs font-semibold uppercase tracking-wider text-ink-muted">Arsip Surat (${db.letters.length})</h2>
                <div class="space-y-1.5 max-h-64 overflow-y-auto">
                  ${db.letters.map((l) => `
                    <div class="flex items-center gap-2 p-2.5 rounded-ctrl border cursor-pointer transition ${l.id === ui.selectedLetterId ? 'border-navy bg-surface' : 'border-borderSlate hover:bg-surface/60'}"
                      onclick="ui.selectedLetterId='${l.id}'; renderActiveViewContent();">
                      <div class="min-w-0 flex-1">
                        <div class="text-xs font-semibold text-ink truncate">${esc(l.perihal)}</div>
                        <div class="text-[11px] text-ink-muted truncate">${esc(getStudent(l.studentId)?.name || '-')} • ${formatDateShort(l.date)}</div>
                      </div>
                      <button onclick="event.stopPropagation(); deleteLetter('${l.id}')" class="p-1 text-ink-muted hover:text-red-700"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>

            <!-- Panel Kanan: Pilihan Siswa Otomatis + Form Kolom Terstruktur + Pratinjau A4 Langsung -->
            <div class="lg:col-span-8 space-y-4">
              ${active ? `
                <div class="bg-white rounded-card border border-borderSlate p-4 shadow-soft space-y-3 text-xs">
                  <!-- Baris Otomatis Pilih Siswa & Template -->
                  <div class="grid sm:grid-cols-2 gap-3 p-3 rounded-ctrl bg-surface border border-borderSlate">
                    <div>
                      <label class="text-navy font-semibold block mb-1">Siswa Terkait (Isi Otomatis)</label>
                      <select onchange="changeActiveLetterStudent(this.value)" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate bg-white focus:outline-none focus:ring-2 focus:ring-accent">
                        ${db.students.map((s) => `<option value="${s.id}" ${active.studentId === s.id ? 'selected' : ''}>${esc(s.name)} — ${esc(s.className)} (NIS ${esc(s.nis)})</option>`).join('')}
                      </select>
                    </div>
                    <div>
                      <label class="text-navy font-semibold block mb-1">Jenis Template Surat</label>
                      <select onchange="changeActiveLetterTemplate(this.value)" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate bg-white focus:outline-none focus:ring-2 focus:ring-accent">
                        ${LETTER_TEMPLATES.map((t) => `<option value="${t.id}" ${active.templateId === t.id ? 'selected' : ''}>${esc(t.name)}</option>`).join('')}
                      </select>
                    </div>
                    ${linkedStudent ? `
                      <div class="sm:col-span-2 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-borderSlate text-[11px] text-ink-muted">
                        <div class="flex flex-wrap gap-x-3 gap-y-1">
                          <span>NIS/NISN: <b class="text-ink">${esc(linkedStudent.nis)}/${esc(linkedStudent.nisn || '-')}</b></span>
                          <span>Wali: <b class="text-ink">${esc(linkedStudent.guardian)}</b></span>
                          <span>Poin: <b class="${linkedPts >= db.school.thresholdPoints ? 'text-status-dangerText' : 'text-ink'}">${linkedPts}</b></span>
                          <span>Alamat: <b class="text-ink">${esc(linkedStudent.address || '-')}</b></span>
                        </div>
                        <button type="button" onclick="changeActiveLetterStudent('${linkedStudent.id}')" class="inline-flex items-center gap-1 text-accent-dark font-semibold hover:underline shrink-0">
                          <i data-lucide="refresh-cw" class="w-3 h-3"></i> Sinkron Ulang
                        </button>
                      </div>
                    ` : ''}
                  </div>

                  <div class="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label class="text-ink-muted block mb-1">Nomor Surat</label>
                      <input value="${esc(active.number)}" oninput="updateActiveLetter('number', this.value, false)" class="w-full px-3 py-1.5 rounded-ctrl border border-borderSlate focus:outline-none focus:ring-2 focus:ring-accent" />
                    </div>
                    <div>
                      <label class="text-ink-muted block mb-1">Tanggal Surat</label>
                      <input type="date" value="${esc(active.date)}" onchange="updateActiveLetter('date', this.value, true)" class="w-full px-3 py-1.5 rounded-ctrl border border-borderSlate focus:outline-none focus:ring-2 focus:ring-accent" />
                    </div>
                    <div>
                      <label class="text-ink-muted block mb-1">Perihal</label>
                      <input value="${esc(active.perihal)}" oninput="updateActiveLetter('perihal', this.value, false)" class="w-full px-3 py-1.5 rounded-ctrl border border-borderSlate focus:outline-none focus:ring-2 focus:ring-accent" />
                    </div>
                    <div>
                      <label class="text-ink-muted block mb-1">Lampiran</label>
                      <input value="${esc(active.attachment)}" oninput="updateActiveLetter('attachment', this.value, false)" class="w-full px-3 py-1.5 rounded-ctrl border border-borderSlate focus:outline-none focus:ring-2 focus:ring-accent" />
                    </div>
                    <div class="sm:col-span-2">
                      <label class="text-ink-muted block mb-1">Tujuan (Otomatis dari Data Wali/Siswa)</label>
                      <textarea rows="2" oninput="updateActiveLetter('recipient', this.value, false)" class="w-full px-3 py-1.5 rounded-ctrl border border-borderSlate focus:outline-none focus:ring-2 focus:ring-accent">${esc(active.recipient)}</textarea>
                    </div>
                    <div class="sm:col-span-2">
                      <label class="text-ink-muted block mb-1">Paragraf Pembuka</label>
                      <textarea rows="2" oninput="updateActiveLetterText('opening', this.value)" class="w-full px-3 py-1.5 rounded-ctrl border border-borderSlate leading-relaxed focus:outline-none focus:ring-2 focus:ring-accent">${esc(active.opening)}</textarea>
                    </div>
                  </div>

                  <!-- Kolom Form Rincian Surat (Otomatis Sejajar Titik Dua) -->
                  <div class="p-3.5 rounded-ctrl bg-surface border border-borderSlate space-y-3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div class="text-xs font-semibold text-navy">Rincian Isi Surat (Titik Dua Sejajar Otomatis)</div>
                        <div class="text-[11px] text-ink-muted">Isi tiap kolom di bawah—tanda titik dua (:) otomatis rapi sejajar pada hasil pratinjau, PDF, dan Word.</div>
                      </div>
                      <button type="button" onclick="addLetterDetailRow()" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-ctrl bg-white border border-borderSlate text-[11px] font-semibold text-navy hover:border-navy shrink-0">
                        <i data-lucide="plus" class="w-3 h-3"></i> Tambah Baris
                      </button>
                    </div>

                    <div class="grid sm:grid-cols-2 gap-3">
                      ${active.detailFields.map((row, idx) => {
                        const isWide = row.type === 'daydate' || row.isCustom || /keperluan|alamat|alasan|catatan/i.test(row.label || '');
                        return `
                          <div class="${isWide ? 'sm:col-span-2' : ''} space-y-1">
                            ${row.isCustom ? `
                              <div class="flex items-center gap-1.5">
                                <input value="${esc(row.label)}" oninput="updateActiveLetterDetail(${idx}, 'label', this.value)" placeholder="Label kolom (mis. Pakaian)"
                                  class="flex-1 px-2.5 py-1 rounded-ctrl border border-borderSlate bg-white font-medium text-navy focus:outline-none focus:ring-2 focus:ring-accent" />
                                <button type="button" onclick="removeLetterDetailRow(${idx})" title="Hapus baris" class="p-1.5 rounded-ctrl text-ink-muted hover:text-red-700 hover:bg-status-dangerBg shrink-0">
                                  <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                                </button>
                              </div>
                            ` : `<label class="text-ink-muted font-medium block">${esc(row.label)}</label>`}
                            ${row.type === 'daydate' ? `
                              <div class="flex flex-col sm:flex-row gap-1.5">
                                <input id="letter-detail-val-${idx}" value="${esc(row.value)}" oninput="updateActiveLetterDetail(${idx}, 'value', this.value)"
                                  placeholder="${esc(row.placeholder || 'Contoh: Senin, 28 Desember 2026')}"
                                  class="flex-1 min-w-0 px-3 py-1.5 rounded-ctrl border border-borderSlate bg-white focus:outline-none focus:ring-2 focus:ring-accent" />
                                <input type="date" value="${esc(row.dateValue || '')}" title="Pilih tanggal otomatis (format hari & tanggal Indonesia)"
                                  onchange="updateActiveLetterDateField(${idx}, this.value)"
                                  class="sm:w-[138px] px-2.5 py-1.5 rounded-ctrl border border-borderSlate bg-white text-[11px] text-ink shrink-0 focus:outline-none focus:ring-2 focus:ring-accent" />
                              </div>
                            ` : `
                              <input value="${esc(row.value)}" oninput="updateActiveLetterDetail(${idx}, 'value', this.value)"
                                placeholder="${esc(row.placeholder || 'Isi ' + (row.label || 'rincian') + '...')}"
                                class="w-full px-3 py-1.5 rounded-ctrl border border-borderSlate bg-white focus:outline-none focus:ring-2 focus:ring-accent" />
                            `}
                          </div>
                        `;
                      }).join('')}
                    </div>
                  </div>

                  <div>
                    <label class="text-ink-muted block mb-1">Paragraf Penutup</label>
                    <textarea rows="2" oninput="updateActiveLetterText('closing', this.value)" class="w-full px-3 py-1.5 rounded-ctrl border border-borderSlate leading-relaxed focus:outline-none focus:ring-2 focus:ring-accent">${esc(active.closing)}</textarea>
                  </div>
                </div>

                <!-- Pratinjau Kertas A4 Langsung -->
                <div class="bg-slate-200/70 p-3 sm:p-6 rounded-card border border-borderSlate overflow-x-auto">
                  <div id="letter-a4-preview" class="a4-paper min-w-[540px] max-w-[794px] mx-auto p-8 sm:p-12 shadow-paper rounded-sm">
                    ${buildLetterDocumentHTML(active, false)}
                  </div>
                </div>
              ` : `<div class="bg-white rounded-card border border-borderSlate p-12 text-center text-ink-muted">Pilih siswa dan template surat di sebelah kiri untuk membuat surat otomatis.</div>`}
            </div>
          </div>
        </div>
      `;
    }

    function buildLetterContent(templateId, s) {
      const student = s || { id: '', name: 'Nama Siswa', className: '-', nis: '-', nisn: '-', guardian: 'Orang Tua/Wali', address: '-' };
      const pts = student.id ? getStudentPoints(student.id) : 0;
      const c = getPrimaryCounselor();
      const plus2 = isoDateOffset(2);
      const plus1 = isoDateOffset(1);
      const todayIso = isoDateOffset(0);

      const map = {
        panggilan_ortu: {
          recipient: `Bapak/Ibu ${student.guardian}\nOrang Tua/Wali dari ${student.name} (Kelas ${student.className})`,
          opening: `Dengan hormat,\n\nDalam rangka pembinaan kedisiplinan serta pendampingan perkembangan belajar peserta didik di ${db.school.name}, kami mengundang Bapak/Ibu untuk hadir pada:`,
          detailFields: [
            { key: 'hariTanggal', label: 'Hari / Tanggal', value: formatDayDateID(plus2), dateValue: plus2, type: 'daydate', placeholder: 'Contoh: Senin, 28 Desember 2026' },
            { key: 'waktu', label: 'Waktu / Jam', value: '09.00 WITA s.d. selesai', type: 'text', placeholder: 'Contoh: 09.00 WITA s.d. selesai' },
            { key: 'tempat', label: 'Tempat', value: 'Ruang Bimbingan dan Konseling (BK)', type: 'text', placeholder: 'Contoh: Ruang BK' },
            { key: 'keperluan', label: 'Keperluan', value: `Konsultasi pembinaan siswa (akumulasi poin saat ini: ${pts} poin).`, type: 'text', placeholder: 'Keperluan undangan' },
          ],
          closing: 'Mengingat pentingnya sinergi antara pihak sekolah dan orang tua demi kemajuan putra/putri Bapak/Ibu, besar harapan kami Bapak/Ibu dapat hadir tepat pada waktunya.',
        },
        perjanjian_siswa: {
          recipient: `Arsip Unit Bimbingan dan Konseling\n${db.school.name}`,
          opening: 'Saya yang bertanda tangan di bawah ini:',
          detailFields: [
            { key: 'nama', label: 'Nama Lengkap', value: student.name, type: 'text' },
            { key: 'nisNisn', label: 'NIS / NISN', value: `${student.nis} / ${student.nisn || '-'}`, type: 'text' },
            { key: 'kelas', label: 'Kelas', value: student.className, type: 'text' },
            { key: 'wali', label: 'Nama Wali', value: student.guardian, type: 'text' },
            { key: 'hariTanggal', label: 'Hari / Tanggal', value: formatDayDateID(todayIso), dateValue: todayIso, type: 'daydate' },
          ],
          closing: `Dengan kesadaran penuh menyatakan berkomitmen untuk mematuhi seluruh tata tertib sekolah, menjaga sikap hormat kepada guru dan teman, serta mengikuti program bimbingan bersama Guru BK (${c.name}). Apabila di kemudian hari saya mengulangi pelanggaran serupa, saya bersedia menerima pembinaan lanjutan sesuai ketentuan sekolah.`,
        },
        home_visit: {
          recipient: `Ibu/Bapak ${c.name}\nGuru Bimbingan dan Konseling ${db.school.name}`,
          opening: `Berdasarkan hasil evaluasi kehadiran dan kebutuhan pendampingan peserta didik, Kepala ${db.school.name} menugaskan Guru BK untuk melaksanakan Kunjungan Rumah (Home Visit) kepada:`,
          detailFields: [
            { key: 'namaSiswa', label: 'Nama Siswa', value: `${student.name} (${student.className})`, type: 'text' },
            { key: 'wali', label: 'Nama Wali', value: student.guardian, type: 'text' },
            { key: 'alamat', label: 'Alamat / Tempat', value: student.address || '-', type: 'text' },
            { key: 'hariTanggal', label: 'Hari / Tanggal', value: formatDayDateID(plus1), dateValue: plus1, type: 'daydate' },
            { key: 'waktu', label: 'Waktu / Jam', value: '10.00 WITA s.d. selesai', type: 'text' },
            { key: 'keperluan', label: 'Keperluan', value: 'Pendampingan dan komunikasi kekeluargaan bersama orang tua/wali.', type: 'text' },
          ],
          closing: 'Kunjungan dilaksanakan dengan tetap menjunjung asas kerahasiaan dan komunikasi kekeluargaan.',
        },
        rekomendasi_bk: {
          recipient: 'Pihak yang Berkepentingan / Panitia Seleksi',
          opening: `Guru Bimbingan dan Konseling ${db.school.name} menerangkan bahwa:`,
          detailFields: [
            { key: 'nama', label: 'Nama Lengkap', value: student.name, type: 'text' },
            { key: 'nisNisn', label: 'NIS / NISN', value: `${student.nis} / ${student.nisn || '-'}`, type: 'text' },
            { key: 'kelas', label: 'Kelas', value: student.className, type: 'text' },
            { key: 'keperluan', label: 'Keperluan', value: 'Program pengembangan prestasi, beasiswa, atau seleksi perguruan tinggi.', type: 'text' },
          ],
          closing: 'Adalah benar peserta didik aktif yang mengikuti layanan bimbingan dengan baik dan direkomendasikan sesuai minat dan potensinya.',
        },
        alih_tangan: {
          recipient: 'Psikolog / Tenaga Profesional Rujukan\nDi Tempat',
          opening: 'Dengan hormat,\n\nSetelah melalui tahapan asesmen awal dan sesi konseling di sekolah, kami mengajukan alih tangan kasus (referral) guna pendampingan profesional lebih lanjut bagi peserta didik berikut:',
          detailFields: [
            { key: 'nama', label: 'Inisial / Nama', value: student.name, type: 'text' },
            { key: 'kelas', label: 'Kelas', value: student.className, type: 'text' },
            { key: 'wali', label: 'Orang Tua / Wali', value: student.guardian, type: 'text' },
            { key: 'keperluan', label: 'Alasan / Keperluan', value: 'Pendampingan asesmen psikologis lanjutan secara rahasia.', type: 'text' },
          ],
          closing: 'Rincian riwayat asesmen dilampirkan dalam berkas tertutup dengan tetap menjaga kerahasiaan penuh konseli sesuai kode etik Bimbingan dan Konseling.',
        },
      };
      return map[templateId] || map.panggilan_ortu;
    }

    function changeActiveLetterStudent(studentId) {
      const lt = db.letters.find((x) => x.id === ui.selectedLetterId);
      const s = getStudent(studentId);
      if (!lt || !s) return;
      const content = buildLetterContent(lt.templateId, s);
      lt.studentId = s.id;
      lt.recipient = content.recipient;
      lt.opening = content.opening;
      lt.detailFields = content.detailFields;
      lt.closing = content.closing;
      syncLetterBodyText(lt);
      saveDB();
      showToast(`Data surat diperbarui otomatis untuk ${s.name}.`, 'success');
      renderActiveViewContent();
    }

    function changeActiveLetterTemplate(templateId) {
      const lt = db.letters.find((x) => x.id === ui.selectedLetterId);
      const tpl = LETTER_TEMPLATES.find((t) => t.id === templateId);
      if (!lt || !tpl) return;
      const s = getStudent(lt.studentId) || db.students[0];
      const content = buildLetterContent(tpl.id, s);
      lt.templateId = tpl.id;
      lt.perihal = tpl.perihal;
      lt.attachment = tpl.id === 'alih_tangan' ? '1 Berkas Rahasia' : '-';
      lt.recipient = content.recipient;
      lt.opening = content.opening;
      lt.detailFields = content.detailFields;
      lt.closing = content.closing;
      syncLetterBodyText(lt);
      saveDB();
      showToast(`Template diubah ke "${tpl.name}".`, 'info');
      renderActiveViewContent();
    }

    function createLetterFromTemplate(templateId, forceStudentId = '') {
      const tpl = LETTER_TEMPLATES.find((t) => t.id === templateId) || LETTER_TEMPLATES[0];
      const sid = forceStudentId || document.getElementById('letter-student-picker')?.value || db.students[0]?.id;
      const s = getStudent(sid);
      const numSeq = String(db.letters.length + 14).padStart(3, '0');
      const monthRoman = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][new Date().getMonth()];
      const number = `421.3/${numSeq}/${tpl.code}/${monthRoman}/${new Date().getFullYear()}`;
      const content = buildLetterContent(tpl.id, s);

      const newLt = {
        id: uid('lt'),
        templateId: tpl.id,
        number,
        date: isoDateOffset(0),
        studentId: s?.id || '',
        attachment: tpl.id === 'alih_tangan' ? '1 Berkas Rahasia' : '-',
        perihal: tpl.perihal,
        recipient: content.recipient,
        opening: content.opening,
        detailFields: content.detailFields,
        closing: content.closing,
        body: '',
      };
      syncLetterBodyText(newLt);
      db.letters.unshift(newLt);
      ui.selectedLetterId = newLt.id;
      saveDB();
      showToast(`Surat "${tpl.name}" dibuat otomatis untuk ${s?.name || 'siswa'}.`, 'success');
      if (ui.activeView === 'letters') renderActiveViewContent();
      else navigate('admin-app', 'letters');
    }

    function createParentCallLetter(studentId) {
      createLetterFromTemplate('panggilan_ortu', studentId);
    }

    function refreshLetterLivePreview(lt) {
      const box = document.getElementById('letter-a4-preview');
      if (box && lt) box.innerHTML = buildLetterDocumentHTML(lt, false);
    }

    function updateActiveLetter(field, val, rerender = true) {
      const lt = db.letters.find((x) => x.id === ui.selectedLetterId);
      if (!lt) return;
      lt[field] = val;
      saveDB();
      if (rerender) renderActiveViewContent();
      else refreshLetterLivePreview(lt);
    }

    function updateActiveLetterText(field, val) {
      const lt = db.letters.find((x) => x.id === ui.selectedLetterId);
      if (!lt) return;
      ensureLetterStructure(lt);
      lt[field] = val;
      syncLetterBodyText(lt);
      saveDB();
      refreshLetterLivePreview(lt);
    }

    function updateActiveLetterDetail(idx, prop, val) {
      const lt = db.letters.find((x) => x.id === ui.selectedLetterId);
      if (!lt) return;
      ensureLetterStructure(lt);
      if (!lt.detailFields[idx]) return;
      lt.detailFields[idx][prop] = val;
      syncLetterBodyText(lt);
      saveDB();
      refreshLetterLivePreview(lt);
    }

    function updateActiveLetterDateField(idx, isoVal) {
      const lt = db.letters.find((x) => x.id === ui.selectedLetterId);
      if (!lt || !isoVal) return;
      ensureLetterStructure(lt);
      if (!lt.detailFields[idx]) return;
      lt.detailFields[idx].dateValue = isoVal;
      lt.detailFields[idx].value = formatDayDateID(isoVal);
      const inputEl = document.getElementById(`letter-detail-val-${idx}`);
      if (inputEl) inputEl.value = lt.detailFields[idx].value;
      syncLetterBodyText(lt);
      saveDB();
      refreshLetterLivePreview(lt);
    }

    function addLetterDetailRow() {
      const lt = db.letters.find((x) => x.id === ui.selectedLetterId);
      if (!lt) return;
      ensureLetterStructure(lt);
      lt.detailFields.push({
        key: uid('row'),
        label: 'Keterangan',
        value: '',
        type: 'text',
        isCustom: true,
      });
      syncLetterBodyText(lt);
      saveDB();
      renderActiveViewContent();
    }

    function removeLetterDetailRow(idx) {
      const lt = db.letters.find((x) => x.id === ui.selectedLetterId);
      if (!lt) return;
      ensureLetterStructure(lt);
      lt.detailFields.splice(idx, 1);
      syncLetterBodyText(lt);
      saveDB();
      renderActiveViewContent();
    }

    function deleteLetter(id) {
      openConfirm('Hapus Surat', 'Arsip surat ini akan dihapus permanen.', () => {
        db.letters = db.letters.filter((x) => x.id !== id);
        ui.selectedLetterId = db.letters[0]?.id || '';
        saveDB();
        renderActiveViewContent();
      });
    }

    /* =====================================================================
     * 9. MANAJEMEN BERKAS (FITUR g — POHON FOLDER & DRAG-DROP)
     * ===================================================================== */
    function renderFolders() {
      const q = ui.fileSearch.trim().toLowerCase();
      const visibleFiles = db.files.filter((f) => {
        const matchFolder = ui.selectedFolderId === 'f_root' || f.folderId === ui.selectedFolderId;
        const matchQ = !q || f.name.toLowerCase().includes(q);
        return matchFolder && matchQ;
      });
      const currentFolder = db.folders.find((f) => f.id === ui.selectedFolderId) || db.folders[0];

      return `
        <div class="space-y-5">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 class="text-2xl font-bold text-navy">Manajemen Berkas</h1>
              <p class="text-sm text-ink-muted">Arsipkan dokumen BK secara rapi dalam struktur folder (terintegrasi konsep Google Drive).</p>
            </div>
            <button onclick="openNewFolderModal()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-ctrl bg-navy text-white text-sm font-semibold hover:bg-navy-deep shadow-soft">
              <i data-lucide="folder-plus" class="w-4 h-4"></i> Folder Baru
            </button>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <!-- Pohon Folder -->
            <div class="lg:col-span-3 bg-white rounded-card border border-borderSlate p-3 shadow-soft space-y-1">
              ${db.folders.map((f) => {
                const active = f.id === ui.selectedFolderId;
                const count = f.id === 'f_root' ? db.files.length : db.files.filter((x) => x.folderId === f.id).length;
                return `
                  <div class="flex items-center gap-1">
                    <button onclick="ui.selectedFolderId='${f.id}'; renderActiveViewContent();"
                      class="flex-1 flex items-center justify-between px-3 py-2 rounded-ctrl text-xs font-medium transition ${active ? 'bg-navy text-white' : 'text-ink hover:bg-surface'}">
                      <span class="flex items-center gap-2 truncate"><i data-lucide="${active ? 'folder-open' : 'folder'}" class="w-4 h-4 shrink-0"></i><span class="truncate">${esc(f.name)}</span></span>
                      <span class="px-1.5 py-0.5 rounded-full text-[10px] ${active ? 'bg-white/20 text-white' : 'bg-surface text-ink-muted'}">${count}</span>
                    </button>
                    ${f.id !== 'f_root' && !['f_rpl','f_surat','f_asesmen','f_kasus'].includes(f.id) ? `
                      <button onclick="deleteFolder('${f.id}')" class="p-1.5 text-ink-muted hover:text-red-700"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                    ` : ''}
                  </div>
                `;
              }).join('')}
            </div>

            <!-- Area Unggah Drag & Drop + Grid Berkas -->
            <div class="lg:col-span-9 space-y-4">
              <div ondragover="event.preventDefault(); this.classList.add('border-navy','bg-accent-soft/20');"
                   ondragleave="this.classList.remove('border-navy','bg-accent-soft/20');"
                   ondrop="handleFileDrop(event)"
                   class="bg-white rounded-card border-2 border-dashed border-borderSlate p-6 text-center transition">
                <i data-lucide="upload-cloud" class="w-8 h-8 text-accent-dark mx-auto mb-2"></i>
                <div class="text-sm font-semibold text-navy">Tarik &amp; Lepas berkas ke folder "${esc(currentFolder?.name || 'Semua Berkas')}"</div>
                <p class="text-xs text-ink-muted mt-0.5 mb-3">Mendukung PDF, DOCX, XLSX, PNG, JPG (maks. simpan pratinjau lokal 1 MB).</p>
                <label class="inline-flex items-center gap-1.5 px-4 py-2 rounded-ctrl bg-surface border border-borderSlate text-xs font-semibold text-navy cursor-pointer hover:border-navy">
                  <i data-lucide="paperclip" class="w-3.5 h-3.5"></i> Pilih Berkas
                  <input type="file" multiple class="hidden" onchange="handleFileInput(event)" />
                </label>
              </div>

              <div class="bg-white rounded-card border border-borderSlate p-4 shadow-soft space-y-3">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div class="text-sm font-semibold text-navy">${esc(currentFolder?.name || 'Berkas')} (${visibleFiles.length})</div>
                  <input value="${esc(ui.fileSearch)}" oninput="ui.fileSearch=this.value; renderActiveViewContent();" placeholder="Cari nama berkas..."
                    class="sm:w-64 px-3 py-1.5 rounded-ctrl border border-borderSlate text-xs" />
                </div>
                ${visibleFiles.length ? `
                  <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    ${visibleFiles.map((fl) => {
                      const iconMap = { PDF: 'file-text', DOC: 'file-type', XLS: 'sheet', IMG: 'image' };
                      return `
                        <div class="p-3.5 rounded-ctrl border border-borderSlate bg-surface/60 hover:bg-white hover:border-navy transition flex flex-col justify-between gap-3">
                          <div class="flex items-start gap-2.5 min-w-0">
                            <div class="w-9 h-9 rounded-lg bg-white border border-borderSlate text-navy flex items-center justify-center shrink-0">
                              <i data-lucide="${iconMap[fl.type] || 'file'}" class="w-4 h-4"></i>
                            </div>
                            <div class="min-w-0 flex-1">
                              <div class="text-xs font-semibold text-ink truncate" title="${esc(fl.name)}">${esc(fl.name)}</div>
                              <div class="text-[11px] text-ink-muted">${esc(fl.type)} • ${esc(fl.size)} • ${formatDateShort(fl.uploadedAt)}</div>
                            </div>
                          </div>
                          <div class="flex items-center justify-between pt-2 border-t border-borderSlate text-[11px]">
                            <button onclick="downloadStoredFile('${fl.id}')" class="text-accent-dark font-semibold hover:underline">Unduh</button>
                            <button onclick="deleteFile('${fl.id}')" class="text-ink-muted hover:text-red-700">Hapus</button>
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                ` : `<div class="py-10 text-center text-xs text-ink-muted">Folder ini masih kosong.</div>`}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function openNewFolderModal() {
      openModal(`
        <div class="p-6 space-y-4">
          <h3 class="text-base font-semibold text-navy">Buat Folder Baru</h3>
          <input id="new-folder-name" placeholder="Nama folder..." class="w-full px-3 py-2 rounded-ctrl border border-borderSlate text-sm" />
          <div class="flex justify-end gap-2">
            <button onclick="closeModal()" class="px-4 py-2 rounded-ctrl border border-borderSlate text-sm">Batal</button>
            <button onclick="createFolder()" class="px-4 py-2 rounded-ctrl bg-navy text-white text-sm font-semibold">Buat Folder</button>
          </div>
        </div>
      `, 'max-w-sm');
    }

    function createFolder() {
      const name = (document.getElementById('new-folder-name')?.value || '').trim();
      if (!name) return;
      const f = { id: uid('f'), name, parentId: 'f_root' };
      db.folders.push(f);
      ui.selectedFolderId = f.id;
      saveDB();
      closeModal();
      showToast(`Folder "${name}" dibuat.`, 'success');
      renderActiveViewContent();
    }

    function deleteFolder(id) {
      openConfirm('Hapus Folder', 'Folder dan relasi berkasnya akan dipindahkan ke Semua Berkas.', () => {
        db.files.forEach((f) => { if (f.folderId === id) f.folderId = 'f_root'; });
        db.folders = db.folders.filter((f) => f.id !== id);
        ui.selectedFolderId = 'f_root';
        saveDB();
        renderActiveViewContent();
      });
    }

    function handleFileDrop(e) {
      e.preventDefault();
      e.currentTarget.classList.remove('border-navy', 'bg-accent-soft/20');
      ingestFiles(e.dataTransfer?.files);
    }

    function handleFileInput(e) {
      ingestFiles(e.target?.files);
    }

    function ingestFiles(fileList) {
      if (!fileList || !fileList.length) return;
      const targetFolder = ui.selectedFolderId || 'f_root';
      Array.from(fileList).forEach((file) => {
        const ext = (file.name.split('.').pop() || '').toUpperCase();
        const type = ext === 'PDF' ? 'PDF' : ['DOC','DOCX'].includes(ext) ? 'DOC' : ['XLS','XLSX','CSV'].includes(ext) ? 'XLS' : ['PNG','JPG','JPEG','WEBP'].includes(ext) ? 'IMG' : 'FILE';
        const sizeLabel = file.size > 1024 * 1024 ? `${(file.size / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(file.size / 1024))} KB`;

        const pushRecord = (dataUrl = '') => {
          db.files.unshift({ id: uid('fl'), folderId: targetFolder, name: file.name, type, size: sizeLabel, uploadedAt: isoDateOffset(0), dataUrl });
          saveDB();
          renderActiveViewContent();
        };

        if (file.size <= 900 * 1024) {
          const reader = new FileReader();
          reader.onload = () => pushRecord(String(reader.result || ''));
          reader.onerror = () => pushRecord('');
          reader.readAsDataURL(file);
        } else {
          pushRecord('');
        }
      });
      showToast(`${fileList.length} berkas berhasil ditambahkan.`, 'success');
    }


    function deleteFile(id) {
      openConfirm('Hapus Berkas', 'Berkas ini akan dihapus dari folder.', () => {
        db.files = db.files.filter((x) => x.id !== id);
        saveDB();
        renderActiveViewContent();
      });
    }

    /* =====================================================================
     * 10. PENGATURAN: INSTANSI, KOP SURAT, GURU BK, KEPSEK, AI & BACKUP (h, i, j)
     * ===================================================================== */
    function renderSettings() {
      const tabs = [
        { id: 'school', label: 'Instansi & Kop Surat', icon: 'building-2' },
        { id: 'staff', label: 'Guru BK & Kepsek', icon: 'user-check' },
        { id: 'ai', label: 'Integrasi AI & Cloud', icon: 'sparkles' },
        { id: 'backup', label: 'Backup & Data', icon: 'database' },
      ];
      return `
        <div class="space-y-5">
          <div>
            <h1 class="text-2xl font-bold text-navy">Pengaturan Sistem &amp; Sekolah</h1>
            <p class="text-sm text-ink-muted">Konfigurasi identitas instansi, kop surat, logo, Guru BK, kepala sekolah, serta API key Gemini.</p>
          </div>

          <div class="flex flex-wrap gap-2">
            ${tabs.map((t) => `
              <button onclick="ui.settingsTab='${t.id}'; renderActiveViewContent();"
                class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-ctrl text-xs sm:text-sm font-semibold border transition
                ${ui.settingsTab === t.id ? 'bg-navy text-white border-navy' : 'bg-white text-ink-muted border-borderSlate hover:text-navy'}">
                <i data-lucide="${t.icon}" class="w-4 h-4"></i> ${t.label}
              </button>
            `).join('')}
          </div>

          ${ui.settingsTab === 'school' ? renderSettingsSchool()
            : ui.settingsTab === 'staff' ? renderSettingsStaff()
            : ui.settingsTab === 'ai' ? renderSettingsAI()
            : renderSettingsBackup()}
        </div>
      `;
    }

    function renderSettingsSchool() {
      const sc = db.school;
      return `
        <div class="grid lg:grid-cols-12 gap-5 items-start">
          <form onsubmit="saveSchoolSettings(event)" class="lg:col-span-6 bg-white rounded-card border border-borderSlate p-5 shadow-soft space-y-3 text-sm">
            <h2 class="text-base font-semibold text-navy pb-2 border-b border-borderSlate">Profil Instansi &amp; Ambang Poin</h2>
            <div><label class="block text-xs font-medium mb-1">Instansi Induk (Baris 1 Kop)</label><input name="parentOrg" value="${esc(sc.parentOrg)}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
            <div><label class="block text-xs font-medium mb-1">Dinas / Yayasan (Baris 2 Kop)</label><input name="subOrg" value="${esc(sc.subOrg)}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
            <div><label class="block text-xs font-medium mb-1">Nama Sekolah *</label><input name="name" required value="${esc(sc.name)}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
            <div><label class="block text-xs font-medium mb-1">Tagline / Subjudul Kop</label><input name="tagline" value="${esc(sc.tagline || '')}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
            <div class="grid sm:grid-cols-2 gap-3">
              <div><label class="block text-xs font-medium mb-1">Kota (Titimangsa Surat)</label><input name="city" value="${esc(sc.city)}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
              <div><label class="block text-xs font-medium mb-1">Kode Pos</label><input name="postalCode" value="${esc(sc.postalCode)}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
              <div class="sm:col-span-2"><label class="block text-xs font-medium mb-1">Alamat Lengkap</label><input name="address" value="${esc(sc.address)}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
              <div><label class="block text-xs font-medium mb-1">Telepon</label><input name="phone" value="${esc(sc.phone)}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
              <div><label class="block text-xs font-medium mb-1">Email</label><input name="email" value="${esc(sc.email)}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
              <div><label class="block text-xs font-medium mb-1">Website</label><input name="website" value="${esc(sc.website || '')}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
              <div><label class="block text-xs font-medium mb-1">Tahun Ajaran</label><input name="academicYear" value="${esc(sc.academicYear)}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
              <div><label class="block text-xs font-medium mb-1">Ambang Poin Peringatan</label><input name="thresholdPoints" type="number" min="1" value="${sc.thresholdPoints}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
              <div><label class="block text-xs font-medium mb-1">Ambang Poin Kritis</label><input name="criticalPoints" type="number" min="1" value="${sc.criticalPoints}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
            </div>
            <div class="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-borderSlate">
              <label class="inline-flex items-center gap-1.5 px-3 py-2 rounded-ctrl bg-surface border border-borderSlate text-xs font-semibold text-navy cursor-pointer hover:border-navy">
                <i data-lucide="image-plus" class="w-4 h-4"></i> Unggah Logo Sekolah
                <input type="file" accept="image/*" class="hidden" onchange="handleLogoUpload(event)" />
              </label>
              <button type="submit" class="px-4 py-2 rounded-ctrl bg-navy text-white text-sm font-semibold hover:bg-navy-deep">Simpan Perubahan</button>
            </div>
          </form>

          <div class="lg:col-span-6 space-y-3">
            <div class="bg-white rounded-card border border-borderSlate p-4 shadow-soft">
              <h3 class="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-3">Pratinjau Langsung Kop Surat A4</h3>
              <div class="p-4 border border-borderSlate rounded-sm bg-white overflow-x-auto">
                <div class="min-w-[440px]">${buildKopSuratHTML(false)}</div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function saveSchoolSettings(e) {
      e.preventDefault();
      const fd = new FormData(e.target);
      db.school = {
        ...db.school,
        parentOrg: String(fd.get('parentOrg')),
        subOrg: String(fd.get('subOrg')),
        name: String(fd.get('name')),
        tagline: String(fd.get('tagline')),
        city: String(fd.get('city')),
        postalCode: String(fd.get('postalCode')),
        address: String(fd.get('address')),
        phone: String(fd.get('phone')),
        email: String(fd.get('email')),
        website: String(fd.get('website')),
        academicYear: String(fd.get('academicYear')),
        thresholdPoints: Number(fd.get('thresholdPoints')) || 50,
        criticalPoints: Number(fd.get('criticalPoints')) || 100,
      };
      saveDB();
      showToast('Data instansi & kop surat berhasil disimpan.', 'success');
      render();
    }

    function handleLogoUpload(e) {
      const file = e.target?.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        db.school.logoDataUrl = String(reader.result || DEFAULT_LOGO_SVG);
        saveDB();
        showToast('Logo sekolah berhasil diperbarui.', 'success');
        render();
      };
      reader.readAsDataURL(file);
    }

    function renderSettingsStaff() {
      const p = db.principal;
      return `
        <div class="grid lg:grid-cols-12 gap-5 items-start">
          <!-- Kepala Sekolah -->
          <form onsubmit="savePrincipalSettings(event)" class="lg:col-span-5 bg-white rounded-card border border-borderSlate p-5 shadow-soft space-y-3 text-sm">
            <h2 class="text-base font-semibold text-navy pb-2 border-b border-borderSlate">Data Kepala Sekolah</h2>
            <p class="text-xs text-ink-muted">Tercatat sebagai data penandatangan resmi pada seluruh dokumen cetak.</p>
            <div><label class="block text-xs font-medium mb-1">Nama &amp; Gelar *</label><input name="name" required value="${esc(p.name)}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
            <div><label class="block text-xs font-medium mb-1">NIP</label><input name="nip" value="${esc(p.nip)}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
            <div><label class="block text-xs font-medium mb-1">Pangkat / Golongan</label><input name="rank" value="${esc(p.rank || '')}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
            <button type="submit" class="px-4 py-2 rounded-ctrl bg-navy text-white text-sm font-semibold">Simpan Kepala Sekolah</button>
          </form>

          <!-- Daftar Guru BK -->
          <div class="lg:col-span-7 bg-white rounded-card border border-borderSlate p-5 shadow-soft space-y-3">
            <div class="flex items-center justify-between pb-2 border-b border-borderSlate">
              <h2 class="text-base font-semibold text-navy">Daftar Guru BK (${db.counselors.length})</h2>
              <button onclick="openCounselorModal()" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-ctrl bg-navy text-white text-xs font-semibold">
                <i data-lucide="plus" class="w-3.5 h-3.5"></i> Tambah Guru BK
              </button>
            </div>
            <div class="space-y-2.5">
              ${db.counselors.map((c) => `
                <div class="p-3.5 rounded-ctrl border ${c.isPrimary ? 'border-navy bg-surface' : 'border-borderSlate'} flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div class="text-xs">
                    <div class="text-sm font-semibold text-navy flex items-center gap-2">
                      ${esc(c.name)}
                      ${c.isPrimary ? `<span class="px-2 py-0.5 rounded-full bg-status-activeBg text-status-activeText text-[10px]">Penandatangan Utama</span>` : ''}
                    </div>
                    <div class="text-ink-muted mt-0.5">NIP: ${esc(c.nip || '-')} • ${esc(c.role)} • ${esc(c.phone || '-')}</div>
                    <div class="text-ink-muted">Kelas Binaan: ${esc(c.classes || '-')}</div>
                  </div>
                  <div class="flex items-center gap-1.5 shrink-0">
                    ${!c.isPrimary ? `<button onclick="setPrimaryCounselor('${c.id}')" class="px-2.5 py-1 rounded bg-white border border-borderSlate text-[11px] font-medium text-navy">Jadikan Utama</button>` : ''}
                    <button onclick="openCounselorModal('${c.id}')" class="p-1.5 rounded hover:bg-white text-ink-muted hover:text-navy"><i data-lucide="pencil" class="w-4 h-4"></i></button>
                    ${db.counselors.length > 1 ? `<button onclick="deleteCounselor('${c.id}')" class="p-1.5 rounded hover:bg-status-dangerBg text-ink-muted hover:text-red-700"><i data-lucide="trash-2" class="w-4 h-4"></i></button>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    function savePrincipalSettings(e) {
      e.preventDefault();
      const fd = new FormData(e.target);
      db.principal = {
        name: String(fd.get('name')).trim(),
        nip: String(fd.get('nip')).trim(),
        rank: String(fd.get('rank')).trim(),
      };
      saveDB();
      showToast('Data Kepala Sekolah berhasil disimpan.', 'success');
      renderActiveViewContent();
    }

    function setPrimaryCounselor(id) {
      db.counselors.forEach((c) => { c.isPrimary = c.id === id; });
      saveDB();
      showToast('Penandatangan utama diperbarui.', 'success');
      renderActiveViewContent();
    }

    function openCounselorModal(editId = '') {
      const c = editId ? db.counselors.find((x) => x.id === editId) : null;
      openModal(`
        <div class="p-6 space-y-4">
          <h3 class="text-base font-semibold text-navy">${c ? 'Edit Guru BK' : 'Tambah Guru BK'}</h3>
          <form onsubmit="saveCounselorForm(event, '${c ? c.id : ''}')" class="space-y-3 text-sm">
            <div><label class="block text-xs font-medium mb-1">Nama &amp; Gelar *</label><input name="name" required value="${esc(c?.name || '')}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
            <div class="grid sm:grid-cols-2 gap-3">
              <div><label class="block text-xs font-medium mb-1">NIP</label><input name="nip" value="${esc(c?.nip || '')}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
              <div><label class="block text-xs font-medium mb-1">Jabatan</label><input name="role" value="${esc(c?.role || 'Guru BK')}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
              <div><label class="block text-xs font-medium mb-1">No. HP</label><input name="phone" value="${esc(c?.phone || '')}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
              <div><label class="block text-xs font-medium mb-1">Email</label><input name="email" value="${esc(c?.email || '')}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
            </div>
            <div><label class="block text-xs font-medium mb-1">Kelas Binaan</label><input name="classes" value="${esc(c?.classes || '')}" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate" /></div>
            <div class="flex justify-end gap-2 pt-2 border-t border-borderSlate">
              <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-ctrl border border-borderSlate">Batal</button>
              <button type="submit" class="px-4 py-2 rounded-ctrl bg-navy text-white font-semibold">Simpan</button>
            </div>
          </form>
        </div>
      `, 'max-w-lg');
    }

    function saveCounselorForm(e, editId) {
      e.preventDefault();
      const fd = new FormData(e.target);
      const data = {
        name: String(fd.get('name')).trim(),
        nip: String(fd.get('nip')).trim(),
        role: String(fd.get('role')).trim(),
        phone: String(fd.get('phone')).trim(),
        email: String(fd.get('email')).trim(),
        classes: String(fd.get('classes')).trim(),
      };
      if (editId) {
        const idx = db.counselors.findIndex((x) => x.id === editId);
        if (idx >= 0) db.counselors[idx] = { ...db.counselors[idx], ...data };
      } else {
        db.counselors.push({ id: uid('c'), ...data, isPrimary: false });
      }
      saveDB();
      closeModal();
      showToast('Data Guru BK disimpan.', 'success');
      renderActiveViewContent();
    }

    function deleteCounselor(id) {
      openConfirm('Hapus Guru BK', 'Hapus data guru BK ini dari sistem?', () => {
        db.counselors = db.counselors.filter((x) => x.id !== id);
        if (!db.counselors.some((x) => x.isPrimary) && db.counselors[0]) db.counselors[0].isPrimary = true;
        saveDB();
        renderActiveViewContent();
      });
    }

    function renderSettingsAI() {
      const ig = db.integrations;
      return `
        <form onsubmit="saveIntegrationSettings(event)" class="max-w-2xl bg-white rounded-card border border-borderSlate p-5 shadow-soft space-y-4 text-sm">
          <div>
            <h2 class="text-base font-semibold text-navy">Integrasi Google Gemini AI</h2>
            <p class="text-xs text-ink-muted">API key disimpan aman di server Apps Script untuk menyusun RPL dan memperhalus bahasa surat otomatis.</p>
          </div>
          <div>
            <label class="block text-xs font-medium mb-1">Gemini API Key</label>
            <input name="geminiApiKey" type="password" value="${esc(ig.geminiApiKey || '')}" placeholder="AIzaSy..." class="w-full px-3 py-2 rounded-ctrl border border-borderSlate font-mono text-xs" />
          </div>
          <div>
            <label class="block text-xs font-medium mb-1">Model Gemini</label>
            <select name="geminiModel" class="w-full px-3 py-2 rounded-ctrl border border-borderSlate">
              <option value="gemini-3.8-flash" ${ig.geminiModel === 'gemini-3.8-flash' ? 'selected' : ''}>gemini-3.8-flash (Disarankan)</option>
              <option value="gemini-3.5-flash-lite" ${ig.geminiModel === 'gemini-3.5-flash-lite' ? 'selected' : ''}>gemini-3.5-flash-lite (Hemat)</option>
            </select>
          </div>
          <div class="flex flex-wrap gap-2 justify-end pt-2">
            <button type="button" onclick="testGeminiKey()" class="px-4 py-2 rounded-ctrl bg-surface border border-borderSlate text-navy text-xs font-semibold hover:border-navy">Tes Koneksi AI</button>
            <button type="submit" class="px-4 py-2 rounded-ctrl bg-navy text-white text-sm font-semibold">Simpan Konfigurasi</button>
          </div>
        </form>
      `;
    }

    function saveIntegrationSettings(e) {
      e.preventDefault();
      const fd = new FormData(e.target);
      db.integrations = {
        geminiApiKey: String(fd.get('geminiApiKey')).trim(),
        geminiModel: String(fd.get('geminiModel')),
      };
      saveDB();
      showToast('Konfigurasi AI & integrasi disimpan.', 'success');
    }

    async function testGeminiKey() {
      if (!db.integrations.geminiApiKey) {
        showToast('Simpan API Key Gemini terlebih dahulu.', 'warning');
        return;
      }
      showToast('Menguji koneksi Gemini API...', 'info');
      const res = await callGeminiAPI('Balas dengan satu kata: OK');
      if (res.ok) showToast('Koneksi Gemini API berhasil!', 'success');
      else showToast(`Gagal terhubung (${res.reason}). Periksa kembali API Key Anda.`, 'error');
    }

    function renderSettingsBackup() {
      return `
        <div class="max-w-2xl bg-white rounded-card border border-borderSlate p-5 shadow-soft space-y-4">
          <h2 class="text-base font-semibold text-navy">Cadangkan &amp; Pulihkan Data</h2>
          <p class="text-xs text-ink-muted">Data tersimpan di Google Spreadsheet. Unduh berkas JSON secara berkala sebagai cadangan.</p>
          <div class="flex flex-wrap gap-2.5">
            <button onclick="exportBackupJSON()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-ctrl bg-navy text-white text-xs font-semibold">
              <i data-lucide="download" class="w-4 h-4"></i> Unduh Backup (.json)
            </button>
            <label class="inline-flex items-center gap-1.5 px-4 py-2 rounded-ctrl bg-surface border border-borderSlate text-navy text-xs font-semibold cursor-pointer hover:border-navy">
              <i data-lucide="upload" class="w-4 h-4"></i> Pulihkan dari JSON
              <input type="file" accept="application/json" class="hidden" onchange="importBackupJSON(event)" />
            </label>
            <button onclick="resetAllData()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-ctrl bg-status-dangerBg text-status-dangerText text-xs font-semibold">
              <i data-lucide="rotate-ccw" class="w-4 h-4"></i> Reset ke Data Demo
            </button>
          </div>
        </div>
      `;
    }

    function exportBackupJSON() {
      try {
        const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `MY_BK_PRO_Backup_${isoDateOffset(0)}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast('Backup JSON berhasil diunduh.', 'success');
      } catch (e) {
        showToast('Gagal mengekspor backup.', 'error');
      }
    }

    function importBackupJSON(e) {
      const file = e.target?.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const parsed = safeParse(String(reader.result || ''), null);
        if (parsed && parsed.school && Array.isArray(parsed.students)) {
          db = parsed;
          saveDB();
          showToast('Data berhasil dipulihkan dari backup.', 'success');
          render();
        } else {
          showToast('Format file backup JSON tidak valid.', 'error');
        }
      };
      reader.readAsText(file);
    }

    function resetAllData() {
      openConfirm('Reset ke Data Demo', 'Semua data server akan dikembalikan ke data awal contoh.', () => {
        db = createSeedDB();
        saveDB();
        showToast('Data dikembalikan ke bawaan demo.', 'info');
        render();
      }, 'Ya, Reset');
    }

    /* =====================================================================
     * INISIALISASI & EVENT GLOBAL
     * ===================================================================== */
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        closeMoreSheet();
      }
    });

    window.addEventListener('hashchange', () => {
      syncRouteFromUrl();
      render();
    });

    /* ===== KONEKSI BACKEND ===== */
    const TOKEN_KEY = 'my_bk_pro_token';
    let token = sessionStorage.getItem(TOKEN_KEY) || '';
    let version = 0, saveTimer = null, saving = false, dirty = false;

    async function api(action, payload = {}) {
      // text/plain agar tidak terkena preflight CORS
      const res = await fetch(GAS_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action, token, ...payload }) });
      const out = await res.json();
      if (!out.ok) {
        if (out.error === 'SESI') endSession('Sesi berakhir, silakan login kembali.');
        throw Object.assign(new Error(out.error), { lockedUntil: out.lockedUntil });
      }
      return out.data;
    }

    function saveDB() {
      if (!authState.loggedIn) return;
      dirty = true;
      clearTimeout(saveTimer);
      saveTimer = setTimeout(flushDB, 1200);
    }

    async function flushDB() {
      if (saving || !dirty) return;
      saving = true; dirty = false;
      const sentKey = db.integrations.geminiApiKey;
      try {
        const r = await api('save', { db, version });
        version = r.version;
        db.files.forEach((f) => { if (r.drive[f.id]) { f.driveId = r.drive[f.id]; f.dataUrl = ''; } });
        if (db.integrations.geminiApiKey === sentKey) db.integrations.geminiApiKey = r.geminiApiKey;
      } catch (e) {
        if (e.message === 'KONFLIK') {
          showToast('Data diubah dari perangkat lain. Memuat data terbaru, ulangi perubahan terakhir.', 'warning');
          dirty = false;
          await loadFromServer();
          render();
        } else {
          dirty = true;
          showToast('Gagal menyimpan ke server: ' + e.message, 'error');
        }
        saving = false;
        return;
      }
      saving = false;
      if (dirty) flushDB();
    }

    window.addEventListener('beforeunload', (e) => { if (dirty || saving) { e.preventDefault(); e.returnValue = ''; } });

    async function loadFromServer() {
      const r = await api('get');
      version = r.version;
      db = r.db || createSeedDB();
      if (!r.db) saveDB();
    }

    async function startSession(s) {
      token = s.token;
      sessionStorage.setItem(TOKEN_KEY, token);
      authState = { loggedIn: true, method: s.method, user: s.user };
      try {
        await loadFromServer();
      } catch (e) {
        endSession('Gagal memuat data: ' + e.message);
        return;
      }
      ui.loginError = '';
      closeModal();
      showToast('Selamat datang di MY BK PRO.', 'success');
      navigate('admin-app', ui.activeView || 'dashboard');
    }

    function endSession(message) {
      token = ''; dirty = false;
      clearTimeout(saveTimer);
      sessionStorage.removeItem(TOKEN_KEY);
      authState = { loggedIn: false, method: '', user: null };
      const school = db.school;
      db = createSeedDB();
      db.school = school;
      closeModal();
      showToast(message, 'info');
      navigate('admin-login');
    }

    async function handleLoginSubmit(e) {
      if (e) e.preventDefault();
      const username = document.getElementById('login-username').value.trim();
      const password = document.getElementById('login-password').value;
      const btn = e.target.querySelector('button[type="submit"]');
      btn.disabled = true; btn.textContent = 'Memeriksa...';
      try {
        const s = await api('login', { username, password });
        await startSession(s);
      } catch (err) {
        ui.loginError = err.message;
        lockState.lockedUntil = err.lockedUntil || 0;
        render();
      }
    }

    function openGoogleAuthModal() {
      if (!GOOGLE_CLIENT_ID || !window.google) {
        showToast('Login Google belum dikonfigurasi atau belum termuat.', 'warning');
        return;
      }
      openModal('<div class="p-6 space-y-4"><h3 class="text-base font-semibold text-navy">Masuk dengan Google</h3><div id="gsi-btn"></div></div>', 'max-w-md');
      google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: async (r) => {
          try { await startSession(await api('google', { credential: r.credential })); }
          catch (err) { showToast(err.message, 'error'); }
        },
      });
      google.accounts.id.renderButton(document.getElementById('gsi-btn'), { theme: 'outline', size: 'large' });
    }

    function handleLogout() {
      openConfirm('Keluar dari Sistem', 'Akhiri sesi admin?', async () => {
        clearTimeout(saveTimer);
        await flushDB();
        try { await api('logout'); } catch (e) {}
        endSession('Anda telah keluar.');
      }, 'Keluar');
    }

    async function callGeminiAPI(prompt) {
      if (!db.integrations.geminiApiKey) return { ok: false, reason: 'NO_KEY' };
      try {
        clearTimeout(saveTimer);
        await flushDB();
        const text = await api('gemini', { prompt, model: db.integrations.geminiModel });
        return text ? { ok: true, text } : { ok: false, reason: 'EMPTY' };
      } catch (e) {
        return { ok: false, reason: e.message };
      }
    }

    async function downloadStoredFile(id) {
      const fl = db.files.find((x) => x.id === id);
      if (!fl) return;
      try {
        const href = fl.dataUrl || (fl.driveId ? await api('file', { id }) : '');
        if (!href) return showToast('Berkas contoh ini tidak memiliki isi.', 'info');
        const a = document.createElement('a');
        a.href = href;
        a.download = fl.name;
        document.body.appendChild(a);
        a.click();
        a.remove();
      } catch (e) {
        showToast('Gagal mengunduh: ' + e.message, 'error');
      }
    }

    /* ===== HALAMAN UTAMA PUBLIK (tanpa tombol login) ===== */
    function renderPublic() {
      const s = db.school;
      return `<main class="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-navy-sidebar via-navy to-[#18385C]">
        <section class="bg-white rounded-card shadow-paper p-8 max-w-lg text-center space-y-3">
          <img src="${esc(s.logoDataUrl || DEFAULT_LOGO_SVG)}" alt="Logo" class="w-20 h-20 mx-auto object-contain" />
          <h1 class="text-2xl font-bold text-navy">Layanan Bimbingan dan Konseling</h1>
          <p class="font-semibold text-ink">${esc(s.name)}</p>
          <p class="text-sm text-ink-muted">Kami mendampingi peserta didik dalam bidang pribadi, sosial, belajar, dan karier. Silakan temui Guru BK di ruang BK.</p>
          <p class="text-xs text-ink-muted">${esc(s.address || '')}<br>${esc(s.phone || '')} · ${esc(s.email || '')}</p>
        </section>
      </main>`;
    }

    window.onload = async function () {
      try {
        const pub = await api('public');
        if (pub) Object.assign(db.school, pub.school);
        if (token) {
          authState = { loggedIn: true, method: '', user: { name: 'Guru BK', email: '' } };
          await loadFromServer();
        }
      } catch (e) {
        authState.loggedIn = false;
        showToast('Tidak dapat terhubung ke server. Periksa GAS_URL.', 'error');
      }
      syncRouteFromUrl();
      render();
    };

    function saveLock() {}
