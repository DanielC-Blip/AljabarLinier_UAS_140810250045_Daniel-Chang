# AljabarLinier_UAS_140810250045_Daniel-Chang

# Mini Search Engine (Vector Space Model & Cosine Similarity)

Aplikasi web interaktif berbasis **HTML, CSS, dan JavaScript murni** yang membantu pengguna mengukur tingkat kemiripan beberapa dokumen teks terhadap kata kunci pencarian (*query*). Project ini dibuat untuk memenuhi UAS Mata Kuliah Aljabar Linear Elementer dengan konsep ruang vektor $\mathbb{R}^n$, hasil kali dalam (*dot product*), norm vektor, sudut antar vektor (*cosine similarity*), dan ortogonalitas sebagai dasar perhitungan relevansi.

## Fitur

* **Peringkat Relevansi Dokumen** untuk mengurutkan seluruh dokumen dari skor kemiripan tertinggi ke terendah beserta persentase relevansi ($0\%$ sampai $100\%$) dan nilai $\cos\theta$.
* **Unggah Dokumen Lokal (`.txt`, `.md`, `.csv`)** untuk membaca satu atau beberapa file teks secara langsung dari perangkat menggunakan `FileReader` API tanpa perlu server backend atau database.
* **Tambah Baris Dokumen Manual** agar pengguna bisa menambahkan dokumen baru secara dinamis langsung dari antarmuka.
* **Bedah Vektor & Perhitungan** untuk menampilkan dimensi ruang vektor ($n$), tabel representasi vektor frekuensi (*Bag of Words*), serta rincian langkah perhitungan *dot product*, *norm*, dan deteksi vektor ortogonal ($\cos\theta = 0$).

## Teknologi yang Digunakan

* HTML5
* CSS3 (Tata letak dua kolom responsif & tipografi *EB Garamond*)
* Vanilla JavaScript (`FileReader` API & DOM Manipulation)
* Visual Studio Code dengan ekstensi **Live Preview**

## Cara Menjalankan

1. Clone repository:
   ```
   git clone https://github.com/DanielC-Blip/AljabarLinier_UAS_140810250045_Daniel-Chang.git
   ```
2. Buka folder project di **Visual Studio Code**.
3. Pastikan kamu sudah memasang ekstensi **Live Preview** (oleh Microsoft) di menu Extensions.
4. Klik kanan pada file `index.html`, lalu pilih **Show Preview**.
5. Di jendela pratinjau yang terbuka, klik ikon menu lalu pilih **Show in External Browser** untuk membukanya langsung di browser utama (Chrome, Edge, Firefox, atau Safari).

## Cara Penggunaan

1. Pada panel **Koleksi Dokumen**, ubah teks bawaan, klik tombol **+ Baris** untuk menambah dokumen manual, atau klik **+ File .txt** untuk mengunggah dokumen teks dari komputer.
2. Pada panel **Kata Kunci Pencarian**, ketik frasa atau kata yang ingin dicari relevansinya.
3. Klik **Hitung Kemiripan** untuk melihat urutan peringkat dokumen, tabel representasi vektor, dan rincian perhitungan matematis di panel sebelah kanan.

## Struktur File

| File | Fungsi |
| :--- | :--- |
| `index.html` | Kerangka halaman antarmuka pengguna (input dokumen, *query*, tabel, dan hasil peringkat) |
| `style.css` | Pengaturan tata letak dua kolom, warna latar lembut, dan tipografi *EB Garamond* |
| `script.js` | Logika tokenisasi, pembacaan file unggahan, serta seluruh perhitungan Aljabar Linear |
| `README.md` | Dokumentasi lengkap project |

## Konsep Aljabar Linear

* **Ruang Vektor $\mathbb{R}^n$** = setiap teks direpresentasikan sebagai vektor frekuensi berdimensi $n$ sesuai jumlah kata unik (*vocabulary*), yaitu $\vec{v} = (v_1, v_2, \dots, v_n)$.
* **Hasil Kali Dalam (*Dot Product*)** = perkalian elemen vektor yang bersesuaian lalu dijumlahkan, yaitu $\langle \vec{q}, \vec{d} \rangle = \sum_{i=1}^{n} q_i d_i$.
* **Norm Vektor Euclidean** = panjang masing masing vektor dihitung dengan $\|\vec{v}\| = \sqrt{\langle \vec{v}, \vec{v} \rangle} = \sqrt{v_1^2 + v_2^2 + \dots + v_n^2}$.
* **Sudut Antar Vektor (*Cosine Similarity*)** = tingkat kemiripan teks dihitung dengan $\cos\theta = \frac{\langle \vec{q}, \vec{d} \rangle}{\|\vec{q}\| \cdot \|\vec{d}\|}$.
* **Ortogonalitas** = kondisi ketika $\langle \vec{q}, \vec{d} \rangle = 0$ ($\theta = 90^\circ$), artinya tidak ada kata yang sama antara *query* dan dokumen sehingga relevansinya $0\%$.

## Dibuat oleh

Daniel Chang | 140810250045
