// Integrasi frontend ke API memakai fetch + async/await
const API = '/api/buku';
const $ = (id) => document.getElementById(id);
let idEdit = null;

async function panggilApi(url, options = {}) {
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
  if (res.status === 204) return null;
  const body = await res.json();
  if (!res.ok) throw new Error(body.message);
  return body.data;
}

function tombol(teks, aksi) {
  const b = document.createElement('button');
  b.textContent = teks;
  b.addEventListener('click', aksi);
  return b;
}

// READ
async function muatData() {
  const data = await panggilApi(API);
  $('daftar').replaceChildren(...data.map((buku) => {
    const tr = document.createElement('tr');
    for (const nilai of [buku.id, buku.judul, buku.penulis, buku.tahun]) {
      tr.insertCell().textContent = nilai; // textContent mencegah XSS
    }
    tr.insertCell().append(tombol('Edit', () => mulaiEdit(buku)), ' ', tombol('Hapus', () => hapus(buku)));
    return tr;
  }));
}

function mulaiEdit(buku) {
  idEdit = buku.id;
  $('judul').value = buku.judul;
  $('penulis').value = buku.penulis;
  $('tahun').value = buku.tahun;
  $('simpan').textContent = 'Update';
  $('batal').hidden = false;
}

function resetForm() {
  idEdit = null;
  $('form').reset();
  $('simpan').textContent = 'Tambah';
  $('batal').hidden = true;
}

// CREATE & UPDATE
$('form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const body = JSON.stringify({
    judul: $('judul').value,
    penulis: $('penulis').value,
    tahun: Number($('tahun').value),
  });
  try {
    const edit = idEdit !== null;
    await panggilApi(edit ? `${API}/${idEdit}` : API, { method: edit ? 'PUT' : 'POST', body });
    resetForm();
    await muatData();
    $('pesan').textContent = edit ? 'Data diperbarui' : 'Data ditambahkan';
  } catch (err) {
    $('pesan').textContent = err.message;
  }
});

// DELETE
async function hapus(buku) {
  if (!confirm(`Hapus "${buku.judul}"?`)) return;
  try {
    await panggilApi(`${API}/${buku.id}`, { method: 'DELETE' });
    if (idEdit === buku.id) resetForm();
    await muatData();
    $('pesan').textContent = 'Data dihapus';
  } catch (err) {
    $('pesan').textContent = err.message;
  }
}

$('batal').addEventListener('click', resetForm);
muatData().catch((err) => { $('pesan').textContent = err.message; });
