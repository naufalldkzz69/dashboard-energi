# Dashboard Bauran Listrik Indonesia

Nama: Naufal Adika Azmi
NIM: 2311102086
Kelas: IF 11 03

## Tujuan
Menyajikan sumber pembangkitan listrik Indonesia, perubahannya sejak tahun 2000, dan perbandingannya dengan negara ASEAN lain.

## Dataset
- Sumber: [Our World in Data, Energy Data](https://github.com/owid/energy-data), lisensi CC BY 4.0.
- Cakupan yang dipakai: negara ASEAN, mulai tahun 2000 (`data.csv`).
- Kolom: negara, tahun, total pembangkitan listrik, dan pembangkitan per sumber (batu bara, gas, minyak, air, surya, angin, bioenergi, panas bumi & lainnya). Satuan TWh.

## Visualisasi
1. **Line chart**: tren listrik Indonesia per sumber. Total naik dari 98,0 TWh (2000) menjadi 371,5 TWh (2024), dan batu bara naik paling besar, dari 34,0 menjadi 228,4 TWh.
2. **Pie chart**: komposisi sumber listrik Indonesia pada tahun terpilih. Pada 2024 batu bara sekitar 61,5%, gas 18,5%, air 7,3%, sedangkan surya dan angin hanya sekitar 0,5%.
3. **Bar chart**: perbandingan total listrik negara ASEAN pada tahun terpilih. Pada 2024 Indonesia tertinggi (371,5 TWh), disusul Vietnam (303,6 TWh).

Filter tahun mengubah pie chart, bar chart, dan ringkasan angka.

## Teknologi
HTML, CSS, JavaScript, Chart.js 4.4.1. Di-deploy dengan Vercel.

## Link Deployment
Isi setelah deploy: [https://NAMA-PROYEK.vercel.app](https://dashboard-energi.vercel.app)

## Screenshot
Simpan gambar sebagai `screenshot.png` di folder ini.

![Tampilan dashboard](screenshot.png)
