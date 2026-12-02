const express = require('express');
const path = require('path');
const { baca, ubah } = require('./store');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
// Frontend disajikan oleh server yang sama, jadi tidak perlu CORS
app.use(express.static(path.join(__dirname, 'public')));

// Meneruskan error dari handler async ke middleware error
const asyncHandler = (fn) => (req, res, next) => fn(req, res, next).catch(next);

const gagal = (status, message) => Object.assign(new Error(message), { status });

function validasi(body) {
  const { judul, penulis, tahun } = body || {};
  if (typeof judul !== 'string' || !judul.trim()) throw gagal(400, 'judul wajib diisi');
  if (typeof penulis !== 'string' || !penulis.trim()) throw gagal(400, 'penulis wajib diisi');
  if (!Number.isInteger(tahun) || tahun < 1 || tahun > 9999) throw gagal(400, 'tahun harus bilangan bulat 1-9999');
  return { judul: judul.trim(), penulis: penulis.trim(), tahun };
}

function cariIndex(data, id) {
  const index = data.findIndex((b) => b.id === Number(id));
  if (index === -1) throw gagal(404, 'buku tidak ditemukan');
  return index;
}

// READ semua
app.get('/api/buku', asyncHandler(async (req, res) => {
  res.json({ data: await baca() });
}));

// READ satu
app.get('/api/buku/:id', asyncHandler(async (req, res) => {
  const data = await baca();
  res.json({ data: data[cariIndex(data, req.params.id)] });
}));

// CREATE
app.post('/api/buku', asyncHandler(async (req, res) => {
  const input = validasi(req.body);
  const buku = await ubah((data) => {
    const id = data.reduce((max, b) => Math.max(max, b.id), 0) + 1;
    const baru = { id, ...input };
    data.push(baru);
    return baru;
  });
  res.status(201).json({ data: buku });
}));

// UPDATE
app.put('/api/buku/:id', asyncHandler(async (req, res) => {
  const input = validasi(req.body);
  const buku = await ubah((data) => {
    const i = cariIndex(data, req.params.id);
    data[i] = { id: data[i].id, ...input };
    return data[i];
  });
  res.json({ data: buku });
}));

// DELETE
app.delete('/api/buku/:id', asyncHandler(async (req, res) => {
  await ubah((data) => {
    data.splice(cariIndex(data, req.params.id), 1);
  });
  res.status(204).end();
}));

app.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ message: status === 500 ? 'terjadi kesalahan server' : err.message });
});

app.listen(PORT, () => console.log(`Server berjalan di http://localhost:${PORT}`));
