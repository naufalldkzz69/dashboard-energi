const kunci = Object.keys(SUMBER);
const warna = ['#4b5563', '#e8871e', '#b91c1c', '#2563eb', '#eab308', '#06b6d4', '#16a34a', '#9333ea'];
const indonesia = DATA.filter(d => d.country === 'Indonesia').sort((a, b) => a.year - b.year);
const tahunAkhir = indonesia.at(-1).year; // tahun terakhir data Indonesia
const angka = n => n.toLocaleString('id-ID', { maximumFractionDigits: 1 });

const gaya = getComputedStyle(document.documentElement);
Chart.defaults.color = gaya.getPropertyValue('--redup');
Chart.defaults.borderColor = gaya.getPropertyValue('--garis');
Chart.defaults.font.family = 'Barlow, system-ui, sans-serif';
Chart.defaults.maintainAspectRatio = false;

const sumbu = teks => ({ title: { display: true, text: teks } });

new Chart(document.getElementById('line'), {
  type: 'line',
  data: {
    labels: indonesia.map(d => d.year),
    datasets: kunci.map((k, i) => ({
      label: SUMBER[k], data: indonesia.map(d => d[k]),
      borderColor: warna[i], backgroundColor: warna[i], pointRadius: 2
    }))
  },
  options: {
    interaction: { mode: 'index', intersect: false },
    plugins: { legend: { position: 'bottom' } },
    scales: { x: sumbu('Tahun'), y: { beginAtZero: true, ...sumbu('Listrik (TWh)') } }
  }
});

const pie = new Chart(document.getElementById('pie'), {
  type: 'pie',
  data: { labels: [], datasets: [{ data: [], backgroundColor: warna, borderWidth: 1 }] },
  options: {
    plugins: {
      legend: { position: 'bottom' },
      tooltip: { callbacks: { label: c => {
        const total = c.dataset.data.reduce((a, b) => a + b, 0);
        return `${angka(c.raw)} TWh (${angka(c.raw / total * 100)}%)`;
      } } }
    }
  }
});

const bar = new Chart(document.getElementById('bar'), {
  type: 'bar',
  data: { labels: [], datasets: [{ label: 'Total listrik (TWh)', data: [], backgroundColor: [] }] },
  options: {
    indexAxis: 'y',
    plugins: { legend: { display: false } },
    scales: { x: sumbu('Listrik (TWh)'), y: sumbu('Negara') }
  }
});

function perbarui(tahun) {
  const id = indonesia.find(d => d.year === tahun);
  const asean = DATA.filter(d => d.year === tahun)
    .sort((a, b) => b.electricity_generation - a.electricity_generation);

  // Legenda pie memuat persentase agar irisan kecil tetap terbaca
  pie.data.labels = kunci.map(k => `${SUMBER[k]} ${angka(id[k] / id.electricity_generation * 100)}%`);
  pie.data.datasets[0].data = kunci.map(k => id[k]);
  pie.update();

  bar.data.labels = asean.map(d => d.country);
  bar.data.datasets[0].data = asean.map(d => d.electricity_generation);
  bar.data.datasets[0].backgroundColor = asean.map(d => d.country === 'Indonesia' ? '#0f766e' : '#94a3b8');
  bar.update();

  document.getElementById('judulPie').textContent = `Komposisi sumber listrik Indonesia, ${tahun}`;
  document.getElementById('judulBar').textContent = `Total listrik negara ASEAN, ${tahun}`;

  const terbesar = kunci.reduce((a, b) => id[a] >= id[b] ? a : b);
  document.getElementById('ringkasan').innerHTML = [
    ['Total listrik Indonesia', `${angka(id.electricity_generation)} TWh`],
    ['Sumber terbesar', `${SUMBER[terbesar]} ${angka(id[terbesar] / id.electricity_generation * 100)}%`],
    ['Peringkat di ASEAN', `${asean.findIndex(d => d.country === 'Indonesia') + 1} dari ${asean.length}`]
  ].map(([t, v]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`).join('');
}

const pilih = document.getElementById('tahun');
for (let t = tahunAkhir; t >= 2000; t--) pilih.add(new Option(t, t));
pilih.addEventListener('change', () => perbarui(Number(pilih.value)));
perbarui(tahunAkhir);
