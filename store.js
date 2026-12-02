// Penyimpanan data di file JSON. Semua operasi file bersifat asynchronous.
const fs = require('fs/promises');
const path = require('path');

const FILE = path.join(__dirname, 'data', 'buku.json');

async function baca() {
  return JSON.parse(await fs.readFile(FILE, 'utf8'));
}

async function tulis(data) {
  await fs.writeFile(FILE, JSON.stringify(data, null, 2));
}

// Antrean agar dua perubahan yang datang bersamaan tidak saling menimpa.
let antrean = Promise.resolve();
function ubah(fn) {
  const hasil = antrean.then(async () => {
    const data = await baca();
    const nilai = await fn(data);
    await tulis(data);
    return nilai;
  });
  antrean = hasil.catch(() => {});
  return hasil;
}

module.exports = { baca, ubah };
