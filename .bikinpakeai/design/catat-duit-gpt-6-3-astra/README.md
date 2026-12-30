# Catat Duit - GPT 6.3 Astra

React app exported from DesainPakeAI.

```bash
npm install
npm run dev
```

Pages (hash routes):
- `#/catat` Catat Duit – Halaman Utama (`src/pages/catat.page.jsx`)
- `#/riwayat` Riwayat Transaksi (`src/pages/riwayat.page.jsx`)
- `#/analisis` Analisis Bulanan (`src/pages/analisis.page.jsx`)
- `#/pengaturan` Pengaturan (`src/pages/pengaturan.page.jsx`)
- `#/transaksi` Catat Transaksi (`src/pages/transaksi.page.jsx`)
- `#/detail` Detail Transaksi (`src/pages/detail.page.jsx`)
- `#/kategori` Kategori Transaksi (`src/pages/kategori.page.jsx`)
- `#/batas` Batas Pengeluaran (`src/pages/batas.page.jsx`)
- `#/ekspor` Ekspor Data (`src/pages/ekspor.page.jsx`)
- `#/profil` Profil Saya (`src/pages/profil.page.jsx`)
- `#/masuk` Masuk (`src/pages/masuk.page.jsx`)
- `#/daftar` Daftar Akun (`src/pages/daftar.page.jsx`)
- `#/pulihkan` Lupa Kata Sandi (`src/pages/pulihkan.page.jsx`)

Each page, layout and component is a plain React module in `src/`. A module's
`export const css` and `export const fonts` are installed by `src/main.jsx`; page css is
scoped to its page. Colors, spacing and type come from the tokens in `src/styles/`.
Icons use the `<iconify-icon>` element loaded in `index.html`.
