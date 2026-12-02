# Tugas Praktikum - CRUD Asynchronous Terintegrasi API

- Nama: Habibullah Sukron
- NIM: 2024520051

## Deskripsi
Aplikasi CRUD data buku. Backend memakai Express (REST API), data disimpan di file JSON,
frontend memakai HTML, CSS, dan JavaScript yang memanggil API dengan `fetch` dan `async/await`.

## Struktur
- `server.js`, `store.js`, `data/` : server API
- `public/` : halaman web

## Cara menjalankan
```bash
cd tugas-crud-buku
npm install
npm start
```
Buka http://localhost:3000

## Endpoint
| Method | URL | Fungsi | Status |
|---|---|---|---|
| GET | /api/buku | Ambil semua buku | 200 |
| GET | /api/buku/:id | Ambil satu buku | 200 / 404 |
| POST | /api/buku | Tambah buku | 201 / 400 |
| PUT | /api/buku/:id | Ubah buku | 200 / 400 / 404 |
| DELETE | /api/buku/:id | Hapus buku | 204 / 404 |

Contoh body POST/PUT:
```json
{ "judul": "Negeri 5 Menara", "penulis": "Ahmad Fuadi", "tahun": 2009 }
```

## Bagian asynchronous
- Backend: baca/tulis file memakai `fs/promises` dengan `await`, sehingga server tidak terblokir.
- Perubahan data diantrekan agar request yang bersamaan tidak saling menimpa.
- Frontend: `fetch` + `async/await`, tabel diperbarui tanpa memuat ulang halaman.
