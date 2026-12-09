// ==================== DATA AWAL 20 PRODUK KOMPUTER ASLI ====================
const defaultProducts = [
  { id: 1, kode: "KK-001", nama: "ASUS ROG Zephyrus G14 Ryzen 9", kategori: "Laptop", harga: 24500000, stok: 6, foto: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80" },
  { id: 2, kode: "KK-002", nama: "MacBook Air M2 13-Inch 8GB/256GB", kategori: "Laptop", harga: 17900000, stok: 8, foto: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80" },
  { id: 3, kode: "KK-003", nama: "Lenovo ThinkPad X1 Carbon Gen 11", kategori: "Laptop", harga: 21200000, stok: 5, foto: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=600&q=80" },
  { id: 4, kode: "KK-004", nama: "Acer Predator Helios Neo 16 RTX 4060", kategori: "Laptop", harga: 19800000, stok: 4, foto: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80" },
  { id: 5, kode: "KK-005", nama: "Processor Intel Core i7-14700K", kategori: "Komponen PC", harga: 6450000, stok: 12, foto: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=600&q=80" },
  { id: 6, kode: "KK-006", nama: "VGA NVIDIA GeForce RTX 4070 Ti 12GB", kategori: "Komponen PC", harga: 13200000, stok: 5, foto: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=600&q=80" },
  { id: 7, kode: "KK-007", nama: "Motherboard ASUS TUF Gaming B760M", kategori: "Komponen PC", harga: 2850000, stok: 10, foto: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80" },
  { id: 8, kode: "KK-008", nama: "RAM Corsair Vengeance RGB 32GB DDR5", kategori: "Komponen PC", harga: 1950000, stok: 18, foto: "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=600&q=80" },
  { id: 9, kode: "KK-009", nama: "Power Supply Corsair RM850e 850W Gold", kategori: "Komponen PC", harga: 1850000, stok: 9, foto: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=600&q=80" },
  { id: 10, kode: "KK-010", nama: "Casing PC NZXT H5 Flow Tempered Glass", kategori: "Komponen PC", harga: 1450000, stok: 7, foto: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=600&q=80" },
  { id: 11, kode: "KK-011", nama: "Monitor LG UltraGear 27\" IPS 165Hz", kategori: "Monitor", harga: 3750000, stok: 11, foto: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80" },
  { id: 12, kode: "KK-012", nama: "Monitor Samsung Odyssey G5 32\" Curved", kategori: "Monitor", harga: 4600000, stok: 6, foto: "https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&w=600&q=80" },
  { id: 13, kode: "KK-013", nama: "Keyboard Mechanical Keychron K2 Pro", kategori: "Aksesoris", harga: 1490000, stok: 15, foto: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=600&q=80" },
  { id: 14, kode: "KK-014", nama: "Mouse Logitech G Pro X Superlight", kategori: "Aksesoris", harga: 1890000, stok: 14, foto: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80" },
  { id: 15, kode: "KK-015", nama: "Headset Gaming HyperX Cloud III", kategori: "Aksesoris", harga: 1350000, stok: 13, foto: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=600&q=80" },
  { id: 16, kode: "KK-016", nama: "Webcam Logitech Brio 4K Ultra HD", kategori: "Aksesoris", harga: 2650000, stok: 9, foto: "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?auto=format&fit=crop&w=600&q=80" },
  { id: 17, kode: "KK-017", nama: "SSD NVMe Samsung 990 PRO 1TB", kategori: "Storage", harga: 1750000, stok: 22, foto: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80" },
  { id: 18, kode: "KK-018", nama: "Harddisk Eksternal WD My Passport 2TB", kategori: "Storage", harga: 1150000, stok: 19, foto: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=600&q=80" },
  { id: 19, kode: "KK-019", nama: "Router WiFi 6 ASUS RT-AX55 Dual Band", kategori: "Jaringan & Printer", harga: 1290000, stok: 10, foto: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80" },
  { id: 20, kode: "KK-020", nama: "Printer Epson EcoTank L3210 All-in-One", kategori: "Jaringan & Printer", harga: 2350000, stok: 8, foto: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=600&q=80" }
];

// Data Transaksi Awal (Contoh)
const defaultTransactions = [
  { id: 101, tanggal: "2026-12-05", jenis: "keluar", pihak: "Andi Pratama", produkId: 1, produkNama: "ASUS ROG Zephyrus G14 Ryzen 9", qty: 1, hargaSatuan: 24500000, total: 24500000 },
  { id: 102, tanggal: "2026-12-06", jenis: "masuk", pihak: "PT. Distribusi Teknologi", produkId: 17, produkNama: "SSD NVMe Samsung 990 PRO 1TB", qty: 10, hargaSatuan: 1450000, total: 14500000 },
  { id: 103, tanggal: "2026-12-07", jenis: "keluar", pihak: "CV. Maju Jaya", produkId: 11, produkNama: "Monitor LG UltraGear 27\" IPS 165Hz", qty: 2, hargaSatuan: 3750000, total: 7500000 }
];

// State Aplikasi
let products = JSON.parse(localStorage.getItem("kk_products")) || defaultProducts;
let transactions = JSON.parse(localStorage.getItem("kk_transactions")) || defaultTransactions;

// Format Rupiah
function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

function saveState() {
  localStorage.setItem("kk_products", JSON.stringify(products));
  localStorage.setItem("kk_transactions", JSON.stringify(transactions));
}

// ==================== SISTEM LOGIN ADMIN ====================
const loginScreen = document.getElementById("login-screen");
const mainApp = document.getElementById("main-app");
const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");

function checkAuth() {
  if (sessionStorage.getItem("kk_logged_in") === "true") {
    loginScreen.classList.add("hidden");
    mainApp.classList.remove("hidden");
    initApp();
  } else {
    loginScreen.classList.remove("hidden");
    mainApp.classList.add("hidden");
  }
}

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const user = document.getElementById("login-username").value.trim();
  const pass = document.getElementById("login-password").value.trim();

  if (user === "Admin" && pass === "248111056") {
    sessionStorage.setItem("kk_logged_in", "true");
    loginError.classList.add("hidden");
    checkAuth();
  } else {
    loginError.classList.remove("hidden");
  }
});

// Toggle Show/Hide Password
document.getElementById("toggle-password").addEventListener("click", function () {
  const passInput = document.getElementById("login-password");
  passInput.type = passInput.type === "password" ? "text" : "password";
});

function logoutAdmin() {
  if (confirm("Apakah Anda yakin ingin keluar dari sesi Admin?")) {
    sessionStorage.removeItem("kk_logged_in");
    document.getElementById("login-username").value = "";
    document.getElementById("login-password").value = "";
    checkAuth();
  }
}

// ==================== NAVIGASI & RESPONSIVE SIDEBAR ====================
function switchTab(tabName) {
  document.querySelectorAll(".tab-content").forEach(el => el.classList.add("hidden"));
  document.getElementById(`tab-${tabName}`).classList.remove("hidden");

  document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.remove("active"));
  document.querySelector(`.nav-btn[data-tab="${tabName}"]`).classList.add("active");

  // Tutup sidebar di mobile setelah klik menu
  document.getElementById("sidebar").classList.add("-translate-x-full");
  document.getElementById("sidebar-overlay").classList.add("hidden");

  if (tabName === "dashboard") renderDashboard();
  if (tabName === "produk") renderProducts();
  if (tabName === "keluar") renderKeluarPage();
  if (tabName === "masuk") renderMasukPage();
  if (tabName === "laporan") renderReport();
}

document.getElementById("mobile-menu-btn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.remove("-translate-x-full");
  document.getElementById("sidebar-overlay").classList.remove("hidden");
});

document.getElementById("sidebar-overlay").addEventListener("click", () => {
  document.getElementById("sidebar").classList.add("-translate-x-full");
  document.getElementById("sidebar-overlay").classList.add("hidden");
});

// ==================== RENDER DASHBOARD ====================
function renderDashboard() {
  const totalPendapatan = transactions
    .filter(t => t.jenis === "keluar")
    .reduce((sum, t) => sum + t.total, 0);

  const totalPengeluaran = transactions
    .filter(t => t.jenis === "masuk")
    .reduce((sum, t) => sum + t.total, 0);

  const totalStok = products.reduce((sum, p) => sum + Number(p.stok), 0);

  document.getElementById("stat-pendapatan").textContent = formatRupiah(totalPendapatan);
  document.getElementById("stat-pengeluaran").textContent = formatRupiah(totalPengeluaran);
  document.getElementById("stat-jenis-produk").textContent = `${products.length} Produk`;
  document.getElementById("stat-total-stok").textContent = `${totalStok} Unit`;

  // Transaksi Terbaru
  const recentBody = document.getElementById("recent-transactions-body");
  recentBody.innerHTML = "";
  const sortedTx = [...transactions].sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal)).slice(0, 6);

  sortedTx.forEach(tx => {
    const badge = tx.jenis === "keluar"
      ? `<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800">Keluar</span>`
      : `<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-fuchsia-100 text-fuchsia-800">Masuk</span>`;

    recentBody.innerHTML += `
      <tr>
        <td class="py-3 text-slate-600">${tx.tanggal}</td>
        <td class="py-3">${badge}</td>
        <td class="py-3 font-semibold text-slate-800">${tx.produkNama} <span class="text-xs text-slate-400">(${tx.qty}x)</span></td>
        <td class="py-3 text-right font-bold text-purple-950">${formatRupiah(tx.total)}</td>
      </tr>
    `;
  });

  // Stok Terendah
  const lowStockList = document.getElementById("low-stock-list");
  lowStockList.innerHTML = "";
  const lowestProducts = [...products].sort((a, b) => a.stok - b.stok).slice(0, 5);

  lowestProducts.forEach(p => {
    const warnaStok = p.stok <= 5 ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-800";
    lowStockList.innerHTML += `
      <div class="flex items-center justify-between p-3 rounded-xl bg-purple-50/70 border border-purple-100">
        <div class="truncate pr-2">
          <p class="text-sm font-bold text-slate-800 truncate">${p.nama}</p>
          <p class="text-xs text-slate-500">${p.kategori}</p>
        </div>
        <span class="px-2.5 py-1 rounded-lg text-xs font-extrabold shrink-0 ${warnaStok}">Sisa ${p.stok}</span>
      </div>
    `;
  });
}

// ==================== KATALOG PRODUK (CRUD) ====================
function renderProducts() {
  const keyword = document.getElementById("search-product").value.toLowerCase();
  const category = document.getElementById("filter-category").value;
  const grid = document.getElementById("products-grid");
  grid.innerHTML = "";

  const filtered = products.filter(p => {
    const matchName = p.nama.toLowerCase().includes(keyword) || p.kode.toLowerCase().includes(keyword);
    const matchCat = category === "Semua" || p.kategori === category;
    return matchName && matchCat;
  });

  filtered.forEach(p => {
    grid.innerHTML += `
      <div class="product-card bg-white rounded-2xl border border-purple-100 overflow-hidden flex flex-col justify-between">
        <div>
          <div class="relative h-44 bg-purple-100 overflow-hidden">
            <img src="${p.foto}" alt="${p.nama}" class="w-full h-full object-cover" onerror="this.src='https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80'">
            <span class="absolute top-3 left-3 px-2.5 py-1 bg-purple-950/80 backdrop-blur-sm text-white text-xs font-bold rounded-lg">${p.kode}</span>
            <span class="absolute top-3 right-3 px-2.5 py-1 bg-white/90 text-purple-900 text-xs font-bold rounded-lg shadow-sm">${p.kategori}</span>
          </div>
          <div class="p-4">
            <h3 class="font-bold text-slate-900 text-sm line-clamp-2 min-h-[2.5rem]">${p.nama}</h3>
            <p class="text-lg font-extrabold text-purple-700 mt-2">${formatRupiah(p.harga)}</p>
          </div>
        </div>
        <div class="px-4 pb-4 pt-2 border-t border-purple-50 flex items-center justify-between">
          <span class="text-xs font-bold ${p.stok <= 5 ? 'text-red-600' : 'text-slate-600'}">Stok: ${p.stok} Unit</span>
          <div class="flex gap-1.5">
            <button onclick="openProductModal(${p.id})" class="p-2 rounded-lg bg-purple-100 hover:bg-purple-200 text-purple-800" title="Edit">
              <i data-lucide="edit-2" class="w-3.5 h-3.5"></i>
            </button>
            <button onclick="deleteProduct(${p.id})" class="p-2 rounded-lg bg-red-100 hover:bg-red-200 text-red-700" title="Hapus">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  });

  lucide.createIcons();
}

function openProductModal(id = null) {
  const modal = document.getElementById("product-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");

  if (id) {
    const prod = products.find(p => p.id === id);
    document.getElementById("modal-title").textContent = "Edit Produk";
    document.getElementById("prod-id").value = prod.id;
    document.getElementById("prod-nama").value = prod.nama;
    document.getElementById("prod-kategori").value = prod.kategori;
    document.getElementById("prod-stok").value = prod.stok;
    document.getElementById("prod-harga").value = prod.harga;
    document.getElementById("prod-foto").value = prod.foto;
  } else {
    document.getElementById("modal-title").textContent = "Tambah Produk Baru";
    document.getElementById("form-product").reset();
    document.getElementById("prod-id").value = "";
  }
}

function closeProductModal() {
  const modal = document.getElementById("product-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

document.getElementById("form-product").addEventListener("submit", function (e) {
  e.preventDefault();
  const id = document.getElementById("prod-id").value;
  const nama = document.getElementById("prod-nama").value;
  const kategori = document.getElementById("prod-kategori").value;
  const stok = parseInt(document.getElementById("prod-stok").value);
  const harga = parseInt(document.getElementById("prod-harga").value);
  const foto = document.getElementById("prod-foto").value;

  if (id) {
    const idx = products.findIndex(p => p.id == id);
    products[idx] = { ...products[idx], nama, kategori, stok, harga, foto };
  } else {
    const newId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
    const kode = `KK-${String(newId).padStart(3, "0")}`;
    products.push({ id: newId, kode, nama, kategori, stok, harga, foto });
  }

  saveState();
  closeProductModal();
  renderProducts();
});

function deleteProduct(id) {
  if (confirm("Hapus produk ini dari katalog?")) {
    products = products.filter(p => p.id !== id);
    saveState();
    renderProducts();
  }
}

// ==================== TRANSAKSI KELUAR (PENJUALAN) ====================
function renderKeluarPage() {
  const select = document.getElementById("keluar-produk");
  select.innerHTML = products.map(p => `<option value="${p.id}">${p.kode} - ${p.nama} (Stok: ${p.stok})</option>`).join("");
  document.getElementById("keluar-tanggal").valueAsDate = new Date();
  updateKeluarPreview();

  const tbody = document.getElementById("table-keluar-body");
  tbody.innerHTML = "";
  transactions.filter(t => t.jenis === "keluar").reverse().forEach(t => {
    tbody.innerHTML += `
      <tr>
        <td class="p-3 text-slate-600">${t.tanggal}</td>
        <td class="p-3 font-medium">${t.pihak}</td>
        <td class="p-3 font-semibold text-purple-950">${t.produkNama}</td>
        <td class="p-3 text-center font-bold">${t.qty}</td>
        <td class="p-3 text-right font-bold text-purple-700">${formatRupiah(t.total)}</td>
      </tr>
    `;
  });
}

function updateKeluarPreview() {
  const prodId = parseInt(document.getElementById("keluar-produk").value);
  const qty = parseInt(document.getElementById("keluar-qty").value) || 0;
  const prod = products.find(p => p.id === prodId);
  if (!prod) return;

  document.getElementById("keluar-harga-satuan").textContent = formatRupiah(prod.harga);
  document.getElementById("keluar-stok-tersedia").textContent = `${prod.stok} Unit`;
  document.getElementById("keluar-total").textContent = formatRupiah(prod.harga * qty);
}

document.getElementById("form-transaksi-keluar").addEventListener("submit", function (e) {
  e.preventDefault();
  const prodId = parseInt(document.getElementById("keluar-produk").value);
  const pihak = document.getElementById("keluar-pihak").value;
  const qty = parseInt(document.getElementById("keluar-qty").value);
  const tanggal = document.getElementById("keluar-tanggal").value;

  const prod = products.find(p => p.id === prodId);
  if (qty > prod.stok) {
    alert(`Stok tidak mencukupi! Sisa stok ${prod.nama} hanya ${prod.stok} unit.`);
    return;
  }

  prod.stok -= qty;
  transactions.push({
    id: Date.now(),
    tanggal,
    jenis: "keluar",
    pihak,
    produkId: prod.id,
    produkNama: prod.nama,
    qty,
    hargaSatuan: prod.harga,
    total: prod.harga * qty
  });

  saveState();
  this.reset();
  renderKeluarPage();
  alert("Transaksi penjualan berhasil disimpan!");
});

// ==================== TRANSAKSI MASUK (RESTOCK) ====================
function renderMasukPage() {
  const select = document.getElementById("masuk-produk");
  select.innerHTML = products.map(p => `<option value="${p.id}">${p.kode} - ${p.nama}</option>`).join("");
  document.getElementById("masuk-tanggal").valueAsDate = new Date();
  updateMasukPreview();

  const tbody = document.getElementById("table-masuk-body");
  tbody.innerHTML = "";
  transactions.filter(t => t.jenis === "masuk").reverse().forEach(t => {
    tbody.innerHTML += `
      <tr>
        <td class="p-3 text-slate-600">${t.tanggal}</td>
        <td class="p-3 font-medium">${t.pihak}</td>
        <td class="p-3 font-semibold text-purple-950">${t.produkNama}</td>
        <td class="p-3 text-center font-bold">+${t.qty}</td>
        <td class="p-3 text-right font-bold text-fuchsia-700">${formatRupiah(t.total)}</td>
      </tr>
    `;
  });
}

function updateMasukPreview() {
  const prodId = parseInt(document.getElementById("masuk-produk").value);
  const qty = parseInt(document.getElementById("masuk-qty").value) || 0;
  const prod = products.find(p => p.id === prodId);
  const hargaInput = document.getElementById("masuk-harga");

  if (prod && !hargaInput.value) {
    hargaInput.value = Math.round(prod.harga * 0.85);
  }
  const hargaBeli = parseInt(hargaInput.value) || 0;
  document.getElementById("masuk-total").textContent = formatRupiah(hargaBeli * qty);
}

document.getElementById("form-transaksi-masuk").addEventListener("submit", function (e) {
  e.preventDefault();
  const prodId = parseInt(document.getElementById("masuk-produk").value);
  const pihak = document.getElementById("masuk-pihak").value;
  const qty = parseInt(document.getElementById("masuk-qty").value);
  const tanggal = document.getElementById("masuk-tanggal").value;
  const hargaSatuan = parseInt(document.getElementById("masuk-harga").value);

  const prod = products.find(p => p.id === prodId);
  prod.stok += qty;

  transactions.push({
    id: Date.now(),
    tanggal,
    jenis: "masuk",
    pihak,
    produkId: prod.id,
    produkNama: prod.nama,
    qty,
    hargaSatuan,
    total: hargaSatuan * qty
  });

  saveState();
  this.reset();
  renderMasukPage();
  alert("Stok barang masuk berhasil ditambahkan!");
});

// ==================== CETAK LAPORAN ====================
function renderReport() {
  const type = document.getElementById("report-type").value;
  const thead = document.getElementById("report-thead");
  const tbody = document.getElementById("report-tbody");
  const tfoot = document.getElementById("report-tfoot");
  const title = document.getElementById("report-title");
  const badge = document.getElementById("report-badge");

  document.getElementById("report-print-date").textContent = new Date().toLocaleDateString("id-ID", {
    day: "numeric", month: "long", year: "numeric"
  });

  tbody.innerHTML = "";
  tfoot.innerHTML = "";

  if (type === "stok") {
    badge.textContent = "LAPORAN INVENTARIS";
    title.textContent = "Laporan Stok Produk Akhir - Karisma Komputer";
    thead.innerHTML = `
      <tr>
        <th class="p-3">Kode</th>
        <th class="p-3">Nama Produk</th>
        <th class="p-3">Kategori</th>
        <th class="p-3 text-right">Harga Jual</th>
        <th class="p-3 text-center">Sisa Stok</th>
        <th class="p-3 text-right">Nilai Aset</th>
      </tr>
    `;

    let totalAset = 0;
    let totalUnit = 0;
    products.forEach(p => {
      const nilai = p.harga * p.stok;
      totalAset += nilai;
      totalUnit += p.stok;
      tbody.innerHTML += `
        <tr>
          <td class="p-3 font-semibold">${p.kode}</td>
          <td class="p-3">${p.nama}</td>
          <td class="p-3">${p.kategori}</td>
          <td class="p-3 text-right">${formatRupiah(p.harga)}</td>
          <td class="p-3 text-center font-bold">${p.stok}</td>
          <td class="p-3 text-right font-semibold">${formatRupiah(nilai)}</td>
        </tr>
      `;
    });

    tfoot.innerHTML = `
      <tr>
        <td colspan="4" class="p-3 text-right">TOTAL KESELURUHAN:</td>
        <td class="p-3 text-center">${totalUnit} Unit</td>
        <td class="p-3 text-right">${formatRupiah(totalAset)}</td>
      </tr>
    `;
  } else {
    const filteredTx = type === "semua" ? transactions : transactions.filter(t => t.jenis === type);
    badge.textContent = type === "semua" ? "LAPORAN GABUNGAN" : (type === "keluar" ? "LAPORAN PENJUALAN" : "LAPORAN PEMBELIAN");
    title.textContent = type === "semua"
      ? "Laporan Seluruh Transaksi Masuk & Keluar"
      : (type === "keluar" ? "Laporan Transaksi Keluar (Penjualan)" : "Laporan Transaksi Masuk (Restock)");

    thead.innerHTML = `
      <tr>
        <th class="p-3">Tanggal</th>
        <th class="p-3">Jenis</th>
        <th class="p-3">Pelanggan / Supplier</th>
        <th class="p-3">Nama Produk</th>
        <th class="p-3 text-center">Qty</th>
        <th class="p-3 text-right">Total Nominal</th>
      </tr>
    `;

    let grandTotal = 0;
    filteredTx.forEach(t => {
      grandTotal += t.total;
      tbody.innerHTML += `
        <tr>
          <td class="p-3">${t.tanggal}</td>
          <td class="p-3 uppercase font-bold text-xs">${t.jenis}</td>
          <td class="p-3">${t.pihak}</td>
          <td class="p-3">${t.produkNama}</td>
          <td class="p-3 text-center">${t.qty}</td>
          <td class="p-3 text-right font-semibold">${formatRupiah(t.total)}</td>
        </tr>
      `;
    });

    tfoot.innerHTML = `
      <tr>
        <td colspan="5" class="p-3 text-right">TOTAL NOMINAL TRANSAKSI:</td>
        <td class="p-3 text-right">${formatRupiah(grandTotal)}</td>
      </tr>
    `;
  }
}

// ==================== INISIALISASI APLIKASI ====================
function initApp() {
  document.getElementById("current-date").textContent = new Date().toLocaleDateString("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });
  lucide.createIcons();
  renderDashboard();
}

// Jalankan pengecekan login saat halaman dimuat
window.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();
  checkAuth();
});