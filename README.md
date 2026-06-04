# Sosial Media Sederhana - UPRAK Fahry Akbar Ibnu Khusaini XI PPLG 3
## Penjelasan Fetch API
Project ini menggunakan endpoint `https://jsonplaceholder.typicode.com/users` untuk mendapatkan data dummy user. Data diambil menggunakan `fetch()` bawaan JavaScript yang dipanggil di dalam hook `useEffect` agar dieksekusi sekali saat halaman pertama kali di-*render*.

## Penjelasan Component & Fungsinya
1. **App.jsx**: Root component yang menggabungkan seluruh komponen dan menyimpan fungsi *fetch API* serta state daftar user.
2. **Navbar.jsx**: Navigasi atas yang berisi nama aplikasi, kolom pencarian (search), dan tombol pengubah tema (Dark/Light Mode).
3. **UserCard.jsx**: Komponen *reusable* untuk menampilkan kartu informasi masing-masing user (Nama, Username, Email) dan fitur interaktif (Like & Follow).
4. **Footer.jsx**: Menampilkan informasi *copyright* di bagian paling bawah halaman.
5. **ThemeContext.jsx**: File penyedia *state global* untuk fitur tema website.

## Implementasi React Hook
* **useState**: Digunakan untuk menyimpan data user dari API, teks *search query*, status tombol Like, dan status tombol Follow di komponen `UserCard`.
* **useEffect**: Digunakan di `App.jsx` untuk memicu *Fetch API* saat awal *render*. Juga digunakan di `Navbar` untuk mengatur auto-focus.
* **useContext**: Digunakan melalui `ThemeContext` untuk mem-*passing* state tema (Dark/Light) dari App ke komponen Navbar tanpa proses *props drilling*.
* **useRef**: Digunakan di komponen `Navbar.jsx` (`searchRef`) untuk memfokuskan kursor secara otomatis ke dalam input teks *search* ketika website diakses.

## Potongan Kode Bukti Implementasi Hooks

**Bukti `useEffect` (Fetch API):**
```javascript
useEffect(() => {
  fetch('https://jsonplaceholder.typicode.com/users')
    .then((response) => response.json())
    .then((data) => setUsers(data));
}, []);
```

**Bukti `useState` (Like/Follow):**
```javascript
const [isLiked, setIsLiked] = useState(false);
const [isFollowed, setIsFollowed] = useState(false);
```

**Bukti `useRef` (Auto-focus):**
```javascript
const searchRef = useRef(null);
useEffect(() => { searchRef.current.focus(); }, []);
```