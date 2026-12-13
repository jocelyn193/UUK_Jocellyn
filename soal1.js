"use strict";
// 1. Menghubungkan semua elemen HTML ke TypeScript
const inputNamaKota = document.getElementById("namaKota");
const inputSuhuPagi = document.getElementById("suhuPagi");
const inputSuhuSiang = document.getElementById("suhuSiang");
const btnProses = document.getElementById("btnProses");
const hasilCuaca = document.getElementById("hasilCuaca");
// 2. Function prosesSuhu bertipe void
function prosesSuhu() {
    // 3. Mengambil nilai input dan konversi ke number
    const kota = inputNamaKota.value;
    const pagi = Number(inputSuhuPagi.value);
    const siang = Number(inputSuhuSiang.value);
    // 4. Menghitung rata-rata suhu (°C) dan konversi ke Fahrenheit (°F)
    const rataRata = (pagi + siang) / 2;
    const fahrenheit = (rataRata * 9 / 5) + 32;
    // 5 & 6. Percabangan if - else if - else untuk menentukan kategori & validasi
    if (rataRata >= 0 && rataRata < 15) {
        hasilCuaca.innerHTML = `
            <p>Kota: ${kota}</p>
            <p>Rata-rata: ${rataRata}°C (${fahrenheit}°F)</p>
            <p>Kategori: Dingin</p>
        `;
    }
    else if (rataRata >= 15 && rataRata < 25) {
        hasilCuaca.innerHTML = `
            <p>Kota: ${kota}</p>
            <p>Rata-rata: ${rataRata}°C (${fahrenheit}°F)</p>
            <p>Kategori: Sejuk</p>
        `;
    }
    else if (rataRata >= 25 && rataRata < 32) {
        hasilCuaca.innerHTML = `
            <p>Kota: ${kota}</p>
            <p>Rata-rata: ${rataRata}°C (${fahrenheit}°F)</p>
            <p>Kategori: Hangat</p>
        `;
    }
    else if (rataRata >= 32 && rataRata < 38) {
        hasilCuaca.innerHTML = `
            <p>Kota: ${kota}</p>
            <p>Rata-rata: ${rataRata}°C (${fahrenheit}°F)</p>
            <p>Kategori: Panas</p>
        `;
    }
    else if (rataRata >= 38 && rataRata <= 50) {
        hasilCuaca.innerHTML = `
            <p>Kota: ${kota}</p>
            <p>Rata-rata: ${rataRata}°C (${fahrenheit}°F)</p>
            <p>Kategori: Sangat Panas</p>
        `;
    }
    else {
        hasilCuaca.innerHTML = `<p>Error: Suhu tidak valid.</p>`;
    }
}
// 7. Menjalankan function prosesSuhu saat tombol diklik
btnProses.addEventListener("click", prosesSuhu);
