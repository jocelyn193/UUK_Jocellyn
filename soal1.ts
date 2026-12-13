// 1. Menghubungkan semua elemen HTML ke TypeScript
const inputNamaKota = document.getElementById("namaKota") as HTMLInputElement;
const inputSuhuPagi = document.getElementById("suhuPagi") as HTMLInputElement;
const inputSuhuSiang = document.getElementById("suhuSiang") as HTMLInputElement;
const btnProses = document.getElementById("btnProses") as HTMLButtonElement;
const hasilCuaca = document.getElementById("hasilCuaca") as HTMLElement;

// 2. Function prosesSuhu bertipe void
function prosesSuhu(): void {
    // 3. Mengambil nilai input dan konversi ke number
    const kota: string = inputNamaKota.value;
    const pagi: number = Number(inputSuhuPagi.value);
    const siang: number = Number(inputSuhuSiang.value);

    // 4. Menghitung rata-rata suhu (°C) dan konversi ke Fahrenheit (°F)
    const rataRata: number = (pagi + siang) / 2;
    const fahrenheit: number = (rataRata * 9 / 5) + 32;

    // 5 & 6. Percabangan if - else if - else untuk menentukan kategori & validasi
    if (rataRata >= 0 && rataRata < 15) {
        hasilCuaca.innerHTML = `
            <p>Kota: ${kota}</p>
            <p>Rata-rata: ${rataRata}°C (${fahrenheit}°F)</p>
            <p>Kategori: Dingin</p>
        `;
    } else if (rataRata >= 15 && rataRata < 25) {
        hasilCuaca.innerHTML = `
            <p>Kota: ${kota}</p>
            <p>Rata-rata: ${rataRata}°C (${fahrenheit}°F)</p>
            <p>Kategori: Sejuk</p>
        `;
    } else if (rataRata >= 25 && rataRata < 32) {
        hasilCuaca.innerHTML = `
            <p>Kota: ${kota}</p>
            <p>Rata-rata: ${rataRata}°C (${fahrenheit}°F)</p>
            <p>Kategori: Hangat</p>
        `;
    } else if (rataRata >= 32 && rataRata < 38) {
        hasilCuaca.innerHTML = `
            <p>Kota: ${kota}</p>
            <p>Rata-rata: ${rataRata}°C (${fahrenheit}°F)</p>
            <p>Kategori: Panas</p>
        `;
    } else if (rataRata >= 38 && rataRata <= 50) {
        hasilCuaca.innerHTML = `
            <p>Kota: ${kota}</p>
            <p>Rata-rata: ${rataRata}°C (${fahrenheit}°F)</p>
            <p>Kategori: Sangat Panas</p>
        `;
    } else {
        hasilCuaca.innerHTML = `<p>Error: Suhu tidak valid.</p>`;
    }
}

// 7. Menjalankan function prosesSuhu saat tombol diklik
btnProses.addEventListener("click", prosesSuhu);