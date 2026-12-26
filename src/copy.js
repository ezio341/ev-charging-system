// Every string of the page in both languages. The page's language is fixed per page (<html lang>), so the strings
// are picked once at load. The product UI mocks stay in English on both pages (the design system's own copy):
// `mock` is the lang those mocks carry on the Indonesian page (undefined on the English one, where it is the page's).
const EN = {
  mock: undefined,
  home: { href: '../', name: 'Ecosystem', sub: 'All eight Sentra products' },
  lang: { href: '../id/volt/', hreflang: 'id', short: 'ID', long: 'Bahasa Indonesia' },
  nav: {
    skip: 'Skip to content', label: 'Main', menu: 'Menu',
    theme: (dark) => (dark ? 'Switch to light theme' : 'Switch to dark theme'),
    station: 'Station', drivers: 'Drivers', display: 'Display', overview: 'Overview', questions: 'Questions',
    apps: 'Apps', product: 'Product',
    stationSub: 'Runs the queue and chargers', driversSub: 'Queue, charge and pay', displaySub: 'Shows who is up next',
    overviewSub: 'What drivers and stations get', questionsSub: 'Payment, faults, refunds',
    modes: 'Station modes', modesSub: 'Self-service or staffed',
    cardTitle: 'One queue, three screens', cardSub: 'One number on every screen',
    ticket: 'Queue ticket A-024, 3 ahead, about 12 minutes',
  },
  hero: {
    h1: 'EV charging queue software',
    lead: 'Drivers queue, pay and start charging from their phone. When a nozzle goes back in its holster, Sentra Volt calls the next driver on the phone and on the Queue Display. Busy stations can switch on Attendant mode and have staff start each session.',
    call: 'Call the next driver', side: "See the driver's side",
    proof: "A called driver's charger is held for 5 minutes.",
    pause: 'Pause the queue', run: 'Run the queue', plugged: 'Plugged in',
    art: (n, c, k, att) => `The Sentra Volt Station App at SPKLU Sagara, live: ${n} called to Charger ${c}, ${k} in queue${att ? ', in Attendant mode' : ''}`,
  },
  journey: {
    h2: 'A charge from queue ticket to receipt',
    steps: [
      ['join', 'Join the queue from the phone', 'See the wait before joining: 7 in queue, about 14 min. The ticket pairs a position with a time.'],
      ['turn', 'Take the turn at a held charger', 'The phone says when it is your turn. The charger is held for 5 minutes while you park.'],
      ['charge', 'Pay once, then start charging', 'See the cost first, then pay by QRIS, an e-wallet, a card or Sentra balance. One tap pays and starts the charge. At a staffed station, staff start it after you pay.'],
      ['receipt', 'Leave the station with the receipt', 'The car stopped at its 85% limit, so Rp 3.454 went back to GoPay. Refunds are automatic and stated in Rupiah.'],
    ],
    min: 'min', inQueue: '7 in queue', held: (t) => 'Held · ' + t, battery: 'Battery · 108 kW', paid: '38.6 kWh · paid',
  },
  phone: {
    join: 'Mobile App: SPKLU Sagara, 7 in queue, about 14 minutes, with a Join queue button',
    turn: 'Mobile App: ticket A-018, your turn, Charger 03 held for you with a countdown',
    charge: 'Mobile App: charging at Charger 03 at 108 kW, the battery, energy and cost rising, done at about 14:29',
    receipt: 'Mobile App: receipt for A-018, Rp 95.226 paid for 38.6 kWh, Rp 3.454 refunded to GoPay',
  },
  station: {
    h2: 'The Station App runs a station in two modes',
    lead: 'Self-service is the default: drivers start from the app, and the next driver is called when a nozzle is returned. Switch on Attendant mode here, and you validate each ticket, start each session and call next yourself.',
    queue: 'Queue', chargers: 'Chargers',
  },
  modes: {
    h2: 'Station modes: self-service or staffed, per station',
    lead: 'Each station sets its own mode, on a schedule or permanently. Drivers always queue and pay in the app.',
    cols: ['Self-service (default)', 'Attendant mode'],
    rows: [
      ['Check-in', 'Driver scans the charger QR', "Staff validate the driver's ticket QR"],
      ['Start', 'Driver taps "Pay & start charging"', 'Driver pays, then staff tap "Start session"'],
      ['Call next', 'Automatic when the nozzle returns', 'Staff tap "Call next"'],
      ['Exceptions', 'A remote operator covering many stations', 'On-site staff'],
      ['Pay and refund', 'In the app, held before start', 'The same'],
    ],
    phone: (on) => on ? 'Mobile App at a staffed station: connecting to your car at Charger 03, the session is starting'
      : 'Mobile App at a staffed station: waiting for staff to start the session at Charger 03, with a Call staff button',
    panel: (on, k) => on ? 'Station App in Attendant mode: Charger 03, session started for A-018'
      : k === 4 ? 'Station App in Attendant mode: Charger 03 ready to start for A-018, four checks passed, with a Start session button'
      : `Station App in Attendant mode: Charger 03, the next request, ${k} of four checks passed, Start session waits for all four`,
  },
  sync: {
    h2: 'One queue, three screens',
    lead: "Call a driver and watch three screens change in the same moment: the Station App, the Queue Display and the driver's phone.",
    scene: (n, c, k) => `The queue at SPKLU Sagara as cars: ${n} at Charger ${c}, ${k} waiting behind it`,
    trioQueue: 'Station App queue',
    trioDisplay: (n, c) => `Queue Display: now serving ${n}, go to Charger ${c}`,
    trioPhone: (n, c) => `Mobile App notification: ${n}, it's your turn, go to Charger ${c}`,
  },
  display: {
    h2: 'The Queue Display calls each driver by number',
    lead: 'The number being served, the charger to drive to and who is next, on one public screen. It calls the next driver when the nozzle is back in its holster.',
    label: (n, c) => `Queue Display at SPKLU Sagara: now serving ${n}, go to Charger ${c}`,
  },
  overview: {
    h2: 'What a driver gets with Sentra Volt.', muted: 'Every amount is shown before the driver pays.',
    c1: ['Tells the driver at 80% and when it is done', 'Nobody waits beside the car to see the battery.'],
    c2: ['Confirms before charging stops', 'The sheet states the energy, the cost and the refund first.'],
    c3: ['Refunds the unused charging hold automatically', 'Held Rp 98.680, charged Rp 95.226, Rp 3.454 back to GoPay.'],
    battery: 'Battery · 108 kW',
    sheet: 'Stop charging confirmation: 23.5 kWh for Rp 57.975, Rp 40.705 goes back to GoPay',
    receipt: 'Receipt: held Rp 98.680, charged Rp 95.226, Rp 3.454 refunded to GoPay',
  },
  operations: {
    h2: 'What a station gets with Sentra Volt.', muted: 'One queue sits behind all three apps.', link: 'See the Station App',
    c1: ['Holds the charger for 5 minutes', 'A called driver has time to park before the turn passes.'],
    c2: ['Recovers a failed charger 3 ways', 'Retry the session, guide the driver or refund the hold.'],
    c3: ['Runs three apps on one queue', 'Mobile App, Station App and Queue Display read the same tickets.'],
    held: 'Held for you',
    fault: 'Station App alert: Charger 02, handshake failed, with Retry handshake, Guide driver and Refund hold',
    hub: 'Queue', hubAlt: 'One queue at the centre, read by the Mobile App, the Station App and the Queue Display.',
  },
  questions: {
    h2: 'Questions', lead: 'What operators and drivers ask before a station runs on Sentra Volt.',
    road: 'A station seen from the road: a car charging under the canopy and one driving away',
    faq: [
      ['Does a station need staff on site?', 'No. Self-service is the default: drivers scan the charger, pay and start from the app, and a remote operator handles exceptions. A station can switch on Attendant mode, on a schedule or permanently, when it wants staff on site.'],
      ['How does a driver pay for charging?', 'By QRIS, an e-wallet, a card or Sentra balance. The app holds the amount before charging, and anything unused is refunded automatically, in Rupiah.'],
      ['What does the Station App show when a charger fails?', 'A plain message with the error code under it, and three ways out: retry the session, guide the driver or refund the hold.'],
      ['Can charging be stopped by mistake?', 'No. Stopping a charge, cancelling a ticket and refunding each go through a confirmation that shows the energy, the cost and the refund first.'],
    ],
  },
  close: {
    h2: 'One Sentra Volt queue, from arrival to drive-off', lead: 'Go back up and call the next driver yourself.',
    button: 'Replay the live queue',
    lede: 'Charging queue software for EV stations: one queue for drivers, operators and the public display.',
  },
}

const ID = {
  mock: 'en',
  home: { href: '../', name: 'Ekosistem', sub: 'Kedelapan produk Sentra' },
  lang: { href: '../../volt/', hreflang: 'en', short: 'EN', long: 'English' },
  nav: {
    skip: 'Lewati ke konten', label: 'Utama', menu: 'Menu',
    theme: (dark) => (dark ? 'Ganti ke tema terang' : 'Ganti ke tema gelap'),
    station: 'Station', drivers: 'Pengemudi', display: 'Display', overview: 'Fitur', questions: 'FAQ',
    apps: 'Aplikasi', product: 'Produk',
    stationSub: 'Mengatur antrean dan charger', driversSub: 'Antre, charging, bayar', displaySub: 'Menampilkan giliran berikutnya',
    overviewSub: 'Yang didapat pengemudi dan SPKLU', questionsSub: 'Pembayaran, gangguan, refund',
    modes: 'Mode SPKLU', modesSub: 'Self-service atau dengan petugas',
    cardTitle: 'Satu antrean, tiga layar', cardSub: 'Satu nomor di semua layar',
    ticket: 'Tiket antrean A-024, 3 di depan, sekitar 12 menit',
  },
  hero: {
    // the brief's 'Aplikasi antrean pengisian daya EV' ran to four lines at 1024 to ~1100 (346px column): its pre-approved fallback
    h1: 'Aplikasi antrean SPKLU',
    lead: 'Pengemudi antre, bayar, dan mulai charging dari ponsel. Saat nozzle kembali ke dudukannya, Sentra Volt memanggil pengemudi berikutnya di ponsel dan di Queue Display. SPKLU yang ramai bisa menyalakan Attendant mode, lalu petugas yang memulai tiap sesi.',
    call: 'Panggil pengemudi berikutnya', side: 'Lihat sisi pengemudi',
    proof: 'Charger ditahan 5 menit untuk pengemudi yang dipanggil.',
    pause: 'Jeda antrean', run: 'Jalankan antrean', plugged: 'Tersambung',
    art: (n, c, k, att) => `Station App Sentra Volt di SPKLU Sagara, langsung: ${n} dipanggil ke Charger ${c}, ${k} dalam antrean${att ? ', dalam Attendant mode' : ''}`,
  },
  journey: {
    h2: 'Satu sesi charging, dari tiket antrean sampai struk',
    steps: [
      ['join', 'Masuk antrean dari ponsel', 'Lihat waktu tunggu sebelum masuk: 7 dalam antrean, sekitar 14 menit. Tiket menampilkan posisi Anda beserta perkiraan waktunya.'],
      ['turn', 'Ambil giliran di charger yang ditahan', 'Ponsel memberi tahu saat giliran Anda tiba. Charger ditahan selama 5 menit sementara Anda parkir.'],
      ['charge', 'Bayar sekali, lalu mulai charging', 'Lihat biayanya lebih dulu, lalu bayar dengan QRIS, e-wallet, kartu, atau saldo Sentra. Sekali tap, pembayaran dan charging langsung berjalan. Di SPKLU dengan petugas, petugas memulai sesi setelah Anda membayar.'],
      ['receipt', 'Tinggalkan SPKLU dengan struk', 'Mobil berhenti charging di batas 85%, jadi Rp 3.454 kembali ke GoPay. Refund berjalan otomatis dan tertulis dalam Rupiah.'],
    ],
    min: 'mnt', inQueue: '7 dalam antrean', held: (t) => 'Ditahan · ' + t, battery: 'Baterai · 108 kW', paid: '38.6 kWh · lunas',
  },
  phone: {
    join: 'Mobile App: SPKLU Sagara, 7 dalam antrean, sekitar 14 menit, dengan tombol Join queue',
    turn: 'Mobile App: tiket A-018, giliran Anda, Charger 03 ditahan untuk Anda dengan hitung mundur',
    charge: 'Mobile App: charging di Charger 03 pada 108 kW, baterai, energi, dan biaya terus naik, selesai sekitar 14:29',
    receipt: 'Mobile App: struk untuk A-018, Rp 95.226 dibayar untuk 38.6 kWh, refund Rp 3.454 ke GoPay',
  },
  station: {
    h2: 'Station App menjalankan SPKLU dalam dua mode',
    lead: 'Self-service adalah mode default: pengemudi memulai dari aplikasi, dan pengemudi berikutnya dipanggil saat nozzle dikembalikan. Nyalakan Attendant mode di sini, lalu validasi tiap tiket, mulai tiap sesi, dan panggil sendiri pengemudi berikutnya.',
    queue: 'Antrean', chargers: 'Charger',
  },
  modes: {
    h2: 'Mode SPKLU: self-service atau dengan petugas',
    lead: 'Tiap SPKLU mengatur modenya sendiri, terjadwal atau permanen. Pengemudi selalu antre dan membayar di aplikasi.',
    cols: ['Self-service (default)', 'Attendant mode'],
    rows: [
      ['Check-in', 'Pengemudi scan QR charger', 'Petugas memvalidasi QR tiket pengemudi'],
      ['Mulai sesi', 'Pengemudi tap "Pay & start charging"', 'Pengemudi membayar, lalu petugas tap "Start session"'],
      ['Panggil berikutnya', 'Otomatis saat nozzle dikembalikan', 'Petugas tap "Call next"'],
      ['Gangguan', 'Operator jarak jauh yang menangani banyak SPKLU', 'Petugas di lokasi'],
      ['Bayar dan refund', 'Di aplikasi, dana ditahan sebelum mulai', 'Sama'],
    ],
    phone: (on) => on ? 'Mobile App di SPKLU dengan petugas: menghubungkan ke mobil Anda di Charger 03, sesi sedang dimulai'
      : 'Mobile App di SPKLU dengan petugas: menunggu petugas memulai sesi di Charger 03, dengan tombol Call staff',
    panel: (on, k) => on ? 'Station App dalam Attendant mode: Charger 03, sesi dimulai untuk A-018'
      : k === 4 ? 'Station App dalam Attendant mode: Charger 03 siap dimulai untuk A-018, empat pemeriksaan lolos, dengan tombol Start session'
      : `Station App dalam Attendant mode: Charger 03, permintaan berikutnya, ${k} dari empat pemeriksaan lolos, Start session menunggu keempatnya`,
  },
  sync: {
    h2: 'Satu antrean, tiga layar',
    lead: 'Panggil satu pengemudi dan lihat tiga layar berubah pada saat yang sama: Station App, Queue Display, dan ponsel pengemudi.',
    scene: (n, c, k) => `Antrean di SPKLU Sagara digambarkan sebagai mobil: ${n} di Charger ${c}, ${k} menunggu di belakangnya`,
    trioQueue: 'Antrean di Station App',
    trioDisplay: (n, c) => `Queue Display: sedang melayani ${n}, menuju Charger ${c}`,
    trioPhone: (n, c) => `Notifikasi Mobile App: ${n}, giliran Anda, menuju Charger ${c}`,
  },
  display: {
    h2: 'Queue Display memanggil pengemudi lewat nomor antrean',
    lead: 'Nomor yang sedang dilayani, charger yang dituju, dan giliran berikutnya tampil di satu layar publik. Layar ini memanggil pengemudi berikutnya begitu nozzle kembali ke dudukannya.',
    label: (n, c) => `Queue Display di SPKLU Sagara: sedang melayani ${n}, menuju Charger ${c}`,
  },
  overview: {
    h2: 'Yang didapat pengemudi dengan Sentra Volt.', muted: 'Setiap nominal tampil sebelum pengemudi membayar.',
    c1: ['Memberi tahu pengemudi saat 80% dan saat selesai', 'Pengemudi tidak perlu menunggu di samping mobil untuk memantau baterai.'],
    c2: ['Meminta konfirmasi sebelum charging berhenti', 'Layar konfirmasi menampilkan energi, biaya, dan refund lebih dulu.'],
    c3: ['Mengembalikan sisa dana yang ditahan secara otomatis', 'Ditahan Rp 98.680, terpakai Rp 95.226, Rp 3.454 kembali ke GoPay.'],
    battery: 'Baterai · 108 kW',
    sheet: 'Konfirmasi berhenti charging: 23.5 kWh seharga Rp 57.975, Rp 40.705 kembali ke GoPay',
    receipt: 'Struk: ditahan Rp 98.680, terpakai Rp 95.226, refund Rp 3.454 ke GoPay',
  },
  operations: {
    h2: 'Yang didapat SPKLU dengan Sentra Volt.', muted: 'Satu antrean ada di balik ketiga aplikasi.', link: 'Lihat Station App',
    c1: ['Menahan charger selama 5 menit', 'Pengemudi yang dipanggil punya waktu untuk parkir sebelum gilirannya lewat.'],
    c2: ['Menangani charger yang gagal dengan 3 cara', 'Ulangi sesi, pandu pengemudi, atau refund dana yang ditahan.'],
    c3: ['Menjalankan tiga aplikasi di satu antrean', 'Mobile App, Station App, dan Queue Display membaca tiket yang sama.'],
    held: 'Ditahan untuk Anda',
    fault: 'Peringatan Station App: Charger 02, handshake gagal, dengan pilihan Retry handshake, Guide driver, dan Refund hold',
    hub: 'Antrean', hubAlt: 'Satu antrean di tengah, dibaca oleh Mobile App, Station App, dan Queue Display.',
  },
  questions: {
    h2: 'Pertanyaan umum', lead: 'Yang ditanyakan operator dan pengemudi sebelum SPKLU memakai Sentra Volt.',
    road: 'SPKLU dilihat dari jalan: satu mobil charging di bawah kanopi dan satu lagi berangkat',
    faq: [
      ['Apakah SPKLU perlu petugas di lokasi?', 'Tidak. Self-service adalah mode default: pengemudi scan charger, bayar, dan mulai dari aplikasi, sementara operator jarak jauh menangani gangguan. SPKLU bisa menyalakan Attendant mode, terjadwal atau permanen, kalau ingin ada petugas di lokasi.'],
      ['Bagaimana pengemudi membayar charging?', 'Dengan QRIS, e-wallet, kartu, atau saldo Sentra. Aplikasi menahan dana sebelum charging, dan sisa yang tidak terpakai kembali otomatis dalam Rupiah.'],
      ['Apa yang ditampilkan Station App saat charger gagal?', 'Pesan yang jelas dengan kode error di bawahnya, serta tiga jalan keluar: ulangi sesi, pandu pengemudi, atau refund dana yang ditahan.'],
      ['Bisakah charging terhenti karena salah tekan?', 'Tidak. Menghentikan charging, membatalkan tiket, dan refund masing-masing melewati konfirmasi yang lebih dulu menampilkan energi, biaya, dan nominal refund.'],
    ],
  },
  close: {
    h2: 'Satu antrean Sentra Volt, dari tiba sampai berangkat', lead: 'Kembali ke atas dan panggil sendiri pengemudi berikutnya.',
    button: 'Lihat lagi antrean yang berjalan',
    lede: 'Aplikasi antrean charging untuk SPKLU: satu antrean untuk pengemudi, operator, dan layar publik.',
  },
}

export const t = document.documentElement.lang === 'id' ? ID : EN
