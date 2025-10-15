// Data pegawai
let nama = "Dodi Prayodi";
let umur = 25;
let jabatan = "Manajer";
let status = "Menikah";

// Menentukan gaji pokok berdasarkan jabatan
let gajiPokok = 0;
if (jabatan === "Manajer") {
  gajiPokok = 15000000;
} else if (jabatan === "Asisten Manajer") {
  gajiPokok = 10000000;
} else if (jabatan === "Staff") {
  gajiPokok = 5000000;
}

// Menghitung tunjangan jabatan dan BPJS
let tunjanganJabatan = 0.15 * gajiPokok;
let bpjs = 0.10 * gajiPokok;

// Menggunakan operator ternary untuk tunjangan keluarga
let tunjanganKeluarga = (status === "Menikah") ? 0.20 * gajiPokok : 0;

// Menghitung total gaji
let totalGaji = gajiPokok + tunjanganJabatan + bpjs + tunjanganKeluarga;

// Menampilkan data ke tabel
document.getElementById("dataPegawai").innerHTML = `
  <tr>
    <td>${nama}</td>
    <td>${umur} tahun</td>
    <td>${jabatan}</td>
    <td>${status}</td>
    <td>Rp ${gajiPokok.toLocaleString()}</td>
    <td>Rp ${tunjanganJabatan.toLocaleString()}</td>
    <td>Rp ${bpjs.toLocaleString()}</td>
    <td>Rp ${tunjanganKeluarga.toLocaleString()}</td>
  </tr>
`;

document.getElementById("totalGaji").innerHTML = `
  <tr>
    <th colspan="7">Total Gaji</th>
    <th>Rp ${totalGaji.toLocaleString()}</th>
  </tr>
`;
