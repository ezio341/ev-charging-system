// The ecosystem home's strings in both languages (the Volt page's are in src/copy.js). Everything inside a product screen
// is the product's own and stays English on both pages: `mock` is the lang it carries on the Indonesian one.
const EN = {
  mock: undefined,
  lang: { href: 'id/', hreflang: 'id', short: 'ID', long: 'Bahasa Indonesia' },
  nav: {
    skip: 'Skip to content', label: 'Main', menu: 'Menu',
    theme: (dark) => (dark ? 'Switch to light theme' : 'Switch to dark theme'),
    products: 'Products', connects: 'How it connects', event: 'One event',
    run: 'Run the property', read: 'Read the data',
    ticket: 'Queue ticket A-024, 3 ahead, about 12 minutes',
  },
  // id, name, what it runs
  products: [
    ['dine', 'Dine', 'Food and beverage'], ['rent', 'Rent', 'Tenant and lease'], ['volt', 'Volt', 'EV charging'],
    ['space', 'Space', 'Event and space'], ['ad', 'Ad', 'Advertising'], ['estate', 'Estate', 'Property and facility'],
    ['bi', 'BI', 'Business intelligence'], ['core', 'Core', 'Enterprise resource planning'],
  ],
  hero: {
    h1: 'Property management software in eight products',
    lead: 'Sentra runs one property with eight products: food and beverage, tenants, EV charging, events, advertising, facilities, analytics and finance. Each product runs its own part, and all of them share one data layer.',
    go: 'See how the products connect', volt: 'Open Sentra Volt',
    proof: '8 products share one data and integration layer.',
    art: (k) => `Plaza Sagara today, in section. Rent: 94% occupied. Dine: 386 orders. Volt: ${k} of 6 cars charging. Space: 412 checked in at Hall A. Ad: 21 of 30 slots sold. Estate: 4 open work orders.`,
  },
  map: {
    h2: 'How the eight products connect',
    say: ['Six products run the property and send their data to ', 'one data and integration layer', '. Sentra BI reads it for analytics, and Sentra Core posts it to the books.'],
    label: 'Product map', see: (n) => `See ${n}`,
  },
  dine: {
    h2: 'Sentra Dine runs food and beverage', say: 'One order from the table to the kitchen to the books.',
    does: ['POS and ordering', 'Reservation', 'Catering and delivery', 'Menu management'], label: "Sentra Dine: Table 12's order and the kitchen display",
  },
  rent: {
    h2: 'Sentra Rent manages tenants and leases', say: 'Every unit, contract, invoice and revenue share on one plan.',
    does: ['Tenant management', 'Contract and billing', 'Revenue sharing', 'Occupancy analytics'], label: 'Sentra Rent: the level 1 plan and the unit picked on it', plan: 'Level 1 units',
  },
  volt: {
    h2: 'Sentra Volt runs EV charging', say: 'Queue, charge and pay at EV stations, for drivers, operators and the public display.',
    does: ['Charging monitoring', 'Transactions and billing', 'Membership and fleet', 'Station management'],
    link: 'See Sentra Volt', call: 'Call the next driver', pause: 'Pause the queue', run: 'Run the queue',
  },
  space: {
    h2: 'Sentra Space books events and rooms', say: 'Halls, meeting rooms and community space on one calendar.',
    does: ['Booking and scheduling', 'Event management', 'Meeting room', 'Community space'], label: "Sentra Space: Saturday's calendar and the Batik Expo run sheet",
  },
  ad: {
    h2: 'Sentra Ad sells and runs the screens', say: 'Sell the screens, run the campaigns, prove every play.',
    does: ['Media inventory', 'Campaign management', 'Sponsorship', 'Digital signage'], label: 'Sentra Ad: the Atrium LED, the media inventory and proof of play',
    pause: 'Pause the loop', run: 'Play the loop',
  },
  estate: {
    h2: 'Sentra Estate keeps the building running', say: 'Assets, maintenance, utilities and SLA in one place.',
    does: ['Asset management', 'Maintenance', 'Utilities and SLA', 'Facility operations'], label: 'Sentra Estate: the building with its assets, and the work orders', building: 'Building assets',
  },
  bi: {
    h2: 'Sentra BI explains the numbers', say: "Every product's numbers in one place, with the reason and the next step.",
    does: ['Analytics dashboard', 'KPI', 'Forecasting', 'AI insight'], label: 'Sentra BI: revenue by product and what changed',
  },
  core: {
    h2: 'Sentra Core keeps the books', say: 'Finance, procurement and assets, fed by every product.',
    does: ['Finance', 'Procurement', 'Asset management'], label: 'Sentra Core: purchase PO-1184 and the journal',
  },
  event: {
    h2: 'One event, followed through five products', say: 'Batik Expo 2026 fills Hall A on Saturday 26 December. Each product does its part and passes the data on.',
    steps: [
      ['Sentra Space books Hall A', 'Batik Expo 2026 runs from setup to teardown on the day calendar. At 11:00 the doors open with 412 of 550 checked in.'],
      ['Sentra Dine caters lunch', "The run sheet's 13:00 line is catering order C-05: 550 boxes."],
      ['Sentra Ad runs the campaign, Sentra Core posts the income', 'Batik Expo 2026 plays on the screens. The main sponsor, Grosir Segar, takes the stage backdrop, 200 tickets and the Facade LED for 13 days, and the Rp 120.000.000 arrives in the journal as deferred income, with no manual entry.'],
      ['Sentra BI finds the pattern', 'Dine earns 31% more on days when Hall A has an event, so BI drafts the staff plan for the 6 event days ahead.'],
    ],
    alt: ['Hall A, Batik Expo 2026: 412 of 550 checked in', 'The Batik Expo run sheet, at the 13:00 lunch', 'The Batik Expo sponsorship, signed, and its line in the journal', 'The insight: Dine earns 31% more on event days'],
  },
  gains: {
    h2: 'What one data layer changes', alt: 'Work order WO-2215 raised by Ad, Kopi Pagi with its 8% revenue share, the event-day insight, and the eight products on the data layer',
    list: [
      ['Operational efficiency', 'A dark screen in Ad opens a work order in Estate by itself.'],
      ['Optimized revenue', 'Rent bills revenue share from the sales Dine already recorded.'],
      ['Data-driven decision', 'BI shows that hall events lift Dine sales, then drafts the shifts.'],
      ['Unified management', 'One sign-in, one approval inbox, one look across eight products.'],
      ['Scalable and secure', 'A new product plugs into the same layer, with roles per property.'],
    ],
  },
  close: { h2: 'Eight products run one property', lead: "Pick a product on the map and follow its data.", lede: 'One ecosystem. Multiple business solutions.', more: 'More' },
}

const ID = {
  mock: 'en',
  lang: { href: '../', hreflang: 'en', short: 'EN', long: 'English' },
  nav: {
    skip: 'Lewati ke konten', label: 'Utama', menu: 'Menu',
    theme: (dark) => (dark ? 'Ganti ke tema terang' : 'Ganti ke tema gelap'),
    products: 'Produk', connects: 'Cara terhubung', event: 'Satu acara',
    run: 'Menjalankan properti', read: 'Membaca datanya',
    ticket: 'Tiket antrean A-024, 3 di depan, sekitar 12 menit',
  },
  products: [
    ['dine', 'Dine', 'Makanan dan minuman'], ['rent', 'Rent', 'Tenant dan sewa'], ['volt', 'Volt', 'Charging EV'],
    ['space', 'Space', 'Acara dan ruang'], ['ad', 'Ad', 'Iklan'], ['estate', 'Estate', 'Properti dan fasilitas'],
    ['bi', 'BI', 'Business intelligence'], ['core', 'Core', 'Enterprise resource planning'],
  ],
  hero: {
    h1: 'Software manajemen properti dalam delapan produk',
    lead: 'Sentra menjalankan satu properti dengan delapan produk: makanan dan minuman, tenant, charging EV, acara, iklan, fasilitas, analitik, dan keuangan. Tiap produk mengurus bagiannya, dan semuanya berbagi satu data layer.',
    go: 'Lihat hubungan antarproduk', volt: 'Buka Sentra Volt',
    proof: '8 produk berbagi satu data and integration layer.',
    art: (k) => `Plaza Sagara hari ini, dilihat dari penampangnya. Rent: 94% terisi. Dine: 386 pesanan. Volt: ${k} dari 6 mobil sedang charging. Space: 412 orang sudah check-in di Hall A. Ad: 21 dari 30 slot terjual. Estate: 4 work order terbuka.`,
  },
  map: {
    h2: 'Hubungan delapan produk di satu properti',
    say: ['Enam produk menjalankan properti dan mengirim datanya ke ', 'satu data and integration layer', '. Sentra BI membacanya untuk analitik, dan Sentra Core mencatatnya ke pembukuan.'],
    label: 'Peta produk', see: (n) => `Lihat ${n}`,
  },
  dine: {
    h2: 'Sentra Dine mengelola makanan dan minuman', say: 'Satu pesanan berjalan dari meja ke dapur, lalu ke pembukuan.',
    does: ['POS dan pemesanan', 'Reservasi', 'Katering dan pengantaran', 'Manajemen menu'], label: 'Sentra Dine: pesanan Table 12 dan layar dapur',
  },
  rent: {
    h2: 'Sentra Rent mengelola tenant dan sewa', say: 'Setiap unit, kontrak, invoice, dan bagi hasil ada di satu denah.',
    does: ['Manajemen tenant', 'Kontrak dan penagihan', 'Bagi hasil', 'Analitik okupansi'], label: 'Sentra Rent: denah Level 1 dan unit yang dipilih', plan: 'Unit di Level 1',
  },
  volt: {
    h2: 'Sentra Volt menjalankan charging EV', say: 'Antre, charging, dan bayar di SPKLU, untuk pengemudi, operator, dan layar publik.',
    does: ['Pemantauan charging', 'Transaksi dan penagihan', 'Membership dan armada', 'Manajemen SPKLU'],
    link: 'Lihat Sentra Volt', call: 'Panggil pengemudi berikutnya', pause: 'Jeda antrean', run: 'Jalankan antrean',
  },
  space: {
    h2: 'Sentra Space mengatur acara dan ruangan', say: 'Hall, ruang rapat, dan ruang komunitas ada di satu kalender.',
    does: ['Booking dan penjadwalan', 'Manajemen acara', 'Ruang rapat', 'Ruang komunitas'], label: 'Sentra Space: kalender hari Sabtu dan run sheet Batik Expo',
  },
  ad: {
    h2: 'Sentra Ad menjual dan menjalankan layar iklan', say: 'Jual slot layarnya, jalankan kampanyenya, buktikan setiap penayangannya.',
    does: ['Inventaris media', 'Manajemen kampanye', 'Sponsorship', 'Digital signage'], label: 'Sentra Ad: Atrium LED, inventaris media, dan bukti tayang',
    pause: 'Jeda tayangan', run: 'Putar tayangan',
  },
  estate: {
    h2: 'Sentra Estate merawat gedung dan fasilitasnya', say: 'Aset, pemeliharaan, utilitas, dan SLA ada di satu tempat.',
    does: ['Manajemen aset', 'Pemeliharaan', 'Utilitas dan SLA', 'Operasional fasilitas'], label: 'Sentra Estate: gedung dengan asetnya, dan daftar work order', building: 'Aset gedung',
  },
  bi: {
    h2: 'Sentra BI menjelaskan angka properti', say: 'Angka setiap produk ada di satu tempat, bersama alasan dan langkah berikutnya.',
    does: ['Dashboard analitik', 'KPI', 'Forecasting', 'AI insight'], label: 'Sentra BI: pendapatan per produk dan apa yang berubah',
  },
  core: {
    h2: 'Sentra Core mengurus pembukuan', say: 'Keuangan, pengadaan, dan aset, dengan data dari setiap produk.',
    does: ['Keuangan', 'Pengadaan', 'Manajemen aset'], label: 'Sentra Core: pembelian PO-1184 dan jurnal',
  },
  event: {
    h2: 'Batik Expo 2026 ditangani lima produk', say: 'Acara ini mengisi Hall A pada Sabtu, 26 Desember. Tiap produk mengerjakan bagiannya dan meneruskan datanya.',
    steps: [
      ['Sentra Space memesan Hall A', 'Batik Expo 2026 tercatat di kalender dari persiapan sampai pembongkaran. Pukul 11:00 pintu dibuka, dengan 412 dari 550 orang sudah check-in.'],
      ['Sentra Dine menyiapkan makan siang', 'Baris pukul 13:00 di run sheet adalah pesanan katering C-05: 550 boks.'],
      ['Sentra Ad menayangkan kampanye, Sentra Core mencatat pendapatan', 'Batik Expo 2026 tayang di layar. Sponsor utama, Grosir Segar, mendapat backdrop panggung, 200 tiket, dan Facade LED selama 13 hari. Rp 120.000.000 masuk ke jurnal sebagai pendapatan ditangguhkan, tanpa input manual.'],
      ['Sentra BI menemukan polanya', 'Pendapatan Dine 31% lebih tinggi pada hari Hall A dipakai acara, jadi BI menyusun rencana staf untuk 6 hari acara berikutnya.'],
    ],
    alt: ['Hall A, Batik Expo 2026: 412 dari 550 sudah check-in', 'Run sheet Batik Expo pada makan siang pukul 13:00', 'Sponsorship Batik Expo yang sudah diteken, dan barisnya di jurnal', 'Insight: pendapatan Dine 31% lebih tinggi pada hari acara'],
  },
  gains: {
    h2: 'Yang berubah dengan satu data layer', alt: 'Work order WO-2215 yang dibuka Ad, bagi hasil 8% dari Kopi Pagi, insight hari acara, dan delapan produk di atas data layer',
    list: [
      ['Operasional lebih efisien', 'Layar yang mati di Ad membuka work order di Estate dengan sendirinya.'],
      ['Pendapatan lebih optimal', 'Rent menagih bagi hasil dari penjualan yang sudah dicatat Dine.'],
      ['Keputusan berdasarkan data', 'BI menunjukkan bahwa acara di hall menaikkan penjualan Dine, lalu menyusun jadwal shift-nya.'],
      ['Pengelolaan terpadu', 'Satu login, satu kotak masuk persetujuan, dan satu tampilan untuk delapan produk.'],
      ['Mudah ditambah dan aman', 'Produk baru masuk ke layer yang sama, dengan hak akses per properti.'],
    ],
  },
  close: { h2: 'Delapan produk menjalankan satu properti', lead: 'Pilih satu produk di peta dan ikuti datanya.', lede: 'Satu ekosistem. Beragam solusi bisnis.', more: 'Lainnya' },
}

export const t = document.documentElement.lang === 'id' ? ID : EN
