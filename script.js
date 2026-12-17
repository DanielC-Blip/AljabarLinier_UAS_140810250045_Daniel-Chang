function tokenisasi(teks) {
  return teks
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .split(/\s+/)
    .filter(kata => kata.length > 0);
}

function buatVektor(tokens, vocab) {
  const vektor = [];
  for (let i = 0; i < vocab.length; i++) {
    let hitung = 0;
    for (let j = 0; j < tokens.length; j++) {
      if (tokens[j] === vocab[i]) {
        hitung++;
      }
    }
    vektor.push(hitung);
  }
  return vektor;
}

function hitungDotProduct(vecA, vecB) {
  let total = 0;
  for (let i = 0; i < vecA.length; i++) {
    total += vecA[i] * vecB[i];
  }
  return total;
}

function hitungNorm(vec) {
  let jumlahKuadrat = 0;
  for (let i = 0; i < vec.length; i++) {
    jumlahKuadrat += vec[i] * vec[i];
  }
  return Math.sqrt(jumlahKuadrat);
}

function hitungCosineSimilarity(vecQuery, vecDoc) {
  const dot = hitungDotProduct(vecQuery, vecDoc);
  const normQ = hitungNorm(vecQuery);
  const normD = hitungNorm(vecDoc);
  const penyebut = normQ * normD;

  if (penyebut === 0) return 0;
  return dot / penyebut;
}

function tambahKolomDokumen(isiDefault = '', namaFile = '') {
  const container = document.getElementById('docContainer');
  const nomorBaru = container.children.length + 1;
  const labelTeks = namaFile
    ? `Dokumen ${nomorBaru} (D${nomorBaru} &bull; ${namaFile})`
    : `Dokumen ${nomorBaru} (D${nomorBaru})`;

  const div = document.createElement('div');
  div.className = 'doc-group';

  const label = document.createElement('label');
  label.htmlFor = `doc${nomorBaru}`;
  label.innerHTML = labelTeks;

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'doc-input';
  input.id = `doc${nomorBaru}`;
  input.placeholder = `Tulis kalimat dokumen ke-${nomorBaru}...`;
  input.value = isiDefault;

  div.appendChild(label);
  div.appendChild(input);
  container.appendChild(div);
}

function handleUploadFile(event) {
  const files = event.target.files;
  if (!files || files.length === 0) return;

  let fileTerbaca = 0;
  Array.from(files).forEach(file => {
    const reader = new FileReader();
    reader.onload = function(e) {
      const isiBersih = e.target.result.replace(/\s+/g, ' ').trim();
      tambahKolomDokumen(isiBersih, file.name);
      fileTerbaca++;

      if (fileTerbaca === files.length) {
        jalankanPencarian();
      }
    };
    reader.readAsText(file);
  });

  event.target.value = '';
}

function jalankanPencarian() {
  const inputElements = document.querySelectorAll('.doc-input');
  const daftarDokumen = [];

  inputElements.forEach((input, index) => {
    daftarDokumen.push({
      nama: `D${index + 1}`,
      isi: input.value
    });
  });

  const teksQuery = document.getElementById('queryInput').value;
  const tokenQuery = tokenisasi(teksQuery);
  const tokenDocs = daftarDokumen.map(doc => tokenisasi(doc.isi));

  const semuaKata = [...tokenQuery, ...tokenDocs.flat()];
  const vocab = [...new Set(semuaKata)];

  if (vocab.length === 0) {
    alert('Masukkan minimal satu kata pada dokumen atau query.');
    return;
  }

  const vecQuery = buatVektor(tokenQuery, vocab);
  const normQuery = hitungNorm(vecQuery);

  const hasil = daftarDokumen.map((doc, idx) => {
    const vecDoc = buatVektor(tokenDocs[idx], vocab);
    const normDoc = hitungNorm(vecDoc);
    const dot = hitungDotProduct(vecQuery, vecDoc);
    const skor = hitungCosineSimilarity(vecQuery, vecDoc);

    return {
      nama: doc.nama,
      isi: doc.isi || '(kosong)',
      vektor: vecDoc,
      dot: dot,
      normDoc: normDoc,
      skor: skor
    };
  });

  const hasilTerurut = [...hasil].sort((a, b) => b.skor - a.skor);

  const rankingDiv = document.getElementById('rankingList');
  rankingDiv.innerHTML = hasilTerurut.map((item, idx) => {
    const persen = (item.skor * 100).toFixed(1);
    const badgeClass = item.skor > 0 ? 'badge high' : 'badge';
    const previewTeks = item.isi.length > 95 ? item.isi.slice(0, 95) + '...' : item.isi;
    return `
      <div class="result-item">
        <div class="result-text"><strong>#${idx + 1} [${item.nama}]:</strong> "${previewTeks}"</div>
        <span class="${badgeClass}">${persen}% (cos &theta; = ${item.skor.toFixed(3)})</span>
      </div>
    `;
  }).join('');

  document.getElementById('vocabInfo').innerHTML =
    `Total kata unik: <strong>n = ${vocab.length}</strong> (Setiap teks direpresentasikan sebagai vektor di ruang <strong>R<sup>${vocab.length}</sup></strong>).`;

  const table = document.getElementById('vectorTable');
  const headerHTML = '<tr><th>Vektor</th>' + vocab.map(k => `<th>${k}</th>`).join('') + '<th>Norm (||v||)</th></tr>';
  const queryRow = `<tr><td><strong>Query (q)</strong></td>` + vecQuery.map(v => `<td>${v}</td>`).join('') + `<td>${normQuery.toFixed(3)}</td></tr>`;
  const docRows = hasil.map(h =>
    `<tr><td><strong>${h.nama}</strong></td>` + h.vektor.map(v => `<td>${v}</td>`).join('') + `<td>${h.normDoc.toFixed(3)}</td></tr>`
  ).join('');
  table.innerHTML = headerHTML + queryRow + docRows;

  const stepsDiv = document.getElementById('mathSteps');
  stepsDiv.innerHTML = hasil.map(h => {
    let rincianKali = '';
    if (vocab.length <= 15) {
      rincianKali = vecQuery.map((val, i) => `(${val}&times;${h.vektor[i]})`).join(' + ');
    } else {
      const sukuCocok = [];
      for (let i = 0; i < vocab.length; i++) {
        if (vecQuery[i] > 0 && h.vektor[i] > 0) {
          sukuCocok.push(`(${vecQuery[i]}&times;${h.vektor[i]} [${vocab[i]}])`);
        }
      }
      rincianKali = sukuCocok.length > 0
        ? `${sukuCocok.join(' + ')} + (suku lainnya = 0)`
        : `0 (semua perkalian komponen berpadanan bernilai 0)`;
    }

    const ketOrtogonal = h.dot === 0 ? ' &rarr; Ortogonal (&theta; = 90&deg;, tidak relevan)' : '';
    return `
      <div class="math-box">
        <strong>Perhitungan Query vs ${h.nama}:</strong><br>
        &bull; Dot Product &lt;q, ${h.nama}&gt; = ${rincianKali} = <strong>${h.dot}</strong>${ketOrtogonal}<br>
        &bull; cos(&theta;) = ${h.dot} / (${normQuery.toFixed(3)} &times; ${h.normDoc.toFixed(3)}) = <strong>${h.skor.toFixed(4)}</strong>
      </div>
    `;
  }).join('');

  document.getElementById('outputSection').style.display = 'block';
}

document.getElementById('btnCari').addEventListener('click', jalankanPencarian);
document.getElementById('btnTambahDoc').addEventListener('click', () => tambahKolomDokumen());
document.getElementById('fileUpload').addEventListener('change', handleUploadFile);

jalankanPencarian();