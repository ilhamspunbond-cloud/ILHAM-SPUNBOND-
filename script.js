// ==========================================
// 1. DATA DEFAULT GLOBAL & INISIALISASI (API CONFIG)
// ==========================================

let rajaOngkirApiKey = "hoNQDKZPebfe35ddf393f5dbZu7xVaWZ";
let paymentApiKey = "bZHmdIPnebfe35ddf393f5dbXpvCtSa8";
let qrislyApiKey = "bZHmdIPnebfe35ddf393f5dbXpvCtSa8";
let originCityId = "444"; // Default Kota Asal Pengiriman (Tangerang)

// Load dari localStorage jika tersedia
try {
    if(localStorage.getItem('ilham_rajaOngkirKey')) rajaOngkirApiKey = localStorage.getItem('ilham_rajaOngkirKey');
    if(localStorage.getItem('ilham_paymentApiKey')) paymentApiKey = localStorage.getItem('ilham_paymentApiKey');
    if(localStorage.getItem('ilham_qrislyApiKey')) qrislyApiKey = localStorage.getItem('ilham_qrislyApiKey');
    if(localStorage.getItem('ilham_originCityId')) originCityId = localStorage.getItem('ilham_originCityId');
} catch(e) {
    console.error("Local storage error:", e);
}


// Placeholder gambar lokal (via.placeholder.com sudah tidak aktif)
function placeholderImg(text, w = 400, h = 500) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><!--ph-img--><rect width="100%" height="100%" fill="#f1f5f9"/><text x="50%" y="50%" fill="#64748b" font-family="Arial,sans-serif" font-size="${Math.round(w/12)}" font-weight="bold" text-anchor="middle" dominant-baseline="middle">${text}</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
function isPlaceholderImg(url) {
    return !url || url.includes('placeholder.com') || (url.startsWith('data:image/svg+xml') && url.includes('ph-img'));
}

const cleanDefaultBagSvg = "data:application/octet-stream;base64,PHN2Zz48L3N2Zz4=";

// Pengaturan Global Toko & Logistik
let storeName = "ILHAM SPUNBOND";
let storeAddress = "WISMA MAS BLOK G2 NO 10, Tangerang-Banten";
let storePhone = "0896 3053 9563";
let storeEmail = "ilhamspunbond@gmail.com";
let pdfPassword = "ROJAK121";
let customerMenuHidden = [];
let notaPlyOptions = [{ name: '2 Ply', sheets: 2, extra: 0 }, { name: '3 Ply', sheets: 3, extra: 0 }, { name: '4 Ply', sheets: 4, extra: 0 }];   // pilihan lembar ply nota (extra = tambahan harga/pcs)
let notaPaperColors = ['Putih', 'Kuning', 'Merah Muda', 'Biru', 'Hijau'];   // pilihan warna kertas nota   // id menu customer yang disembunyikan admin
let ownerWaNumber = "6289630539563";
let extraColorPrice = 400;
let currentAdminEventDiscount = 0;
let affiliateCommissionPct = 7;     // fee/komisi afiliasi (%), diatur di panel admin
let affiliateVoucherPct = 7;        // voucher (% dari tiap transaksi), diatur di panel admin
let voucherMinTasQty = 500;         // syarat dapat voucher: minimal pcs tas spunbond dalam 1 transaksi
let customerDiscountPerPcs = 150;      // diskon khusus pelanggan terdaftar (Rp per pcs, khusus tas spunbond)
let newCustomerDiscountPerPcs = 150;   // diskon customer baru via link referral (Rp per pcs, PO pertama)     // nilai voucher per transaksi (Rp), bisa diubah di panel admin

let brandLogoUrl = "";
let customStampUrl = "";
let adminSignatureUrl = "";

const defaultBagModels = [
    { 
        name: "Tas Spunbond Oval", 
        image: placeholderImg("Tas Oval"), 
        sizes: [
            { name: "20 x 30 cm", price: 1400, weight: 30, note: "Pas untuk brosur, dokumen, souvenir kecil, dan aksesoris ringan." }, 
            { name: "25 x 35 cm", price: 1550, weight: 40, note: "Ideal untuk dus nasi ukuran sedang atau baju kaos distro." }, 
            { name: "30 x 40 cm", price: 2300, weight: 55, note: "Cocok untuk tas belanja toko baju, map besar, dan pameran." }
        ] 
    },
    { 
        name: "Tas HLS (Handle Lipat Samping)", 
        image: placeholderImg("Tas HLS"), 
        sizes: [
            { name: "20 x 30 x 8 cm", price: 2000, weight: 40, note: "Sangat pas untuk kemasan box HP, kosmetik, atau souvenir kotak." }, 
            { name: "25 x 35 x 10 cm", price: 2500, weight: 55, note: "Cocok untuk tas catering box nasi kuah atau tas toko sepatu anak." },
            { name: "30 x 40 x 10 cm", price: 3000, weight: 75, note: "Ideal untuk tas butik pakaian tebal dan bingkisan sembako." }
        ] 
    },
    { 
        name: "Tas HLB Box (Handle Kotak)", 
        image: placeholderImg("Tas HLB Box"), 
        sizes: [
            { name: "25 x 25 x 10 cm", price: 2800, weight: 50, note: "Rekomendasi terbaik untuk dus kue kotak atau box nasi ukuran 20x20 cm." }, 
            { name: "30 x 30 x 12 cm", price: 3400, weight: 70, note: "Pas untuk kotak catering besar atau kue tart hajatan." }
        ] 
    },
    { 
        name: "Tas HLB Kotak", 
        image: placeholderImg("Tas HLB Kotak"), 
        sizes: [
            { name: "20 x 20 x 15 cm", price: 2500, weight: 45, note: "Cocok untuk tas kotak bekal makanan atau wadah hampers kecil." }, 
            { name: "30 x 20 x 20 cm", price: 3200, weight: 65, note: "Ideal untuk tas kardus besar, galon mini, atau dus tebal." }
        ] 
    },
    { 
        name: "KARTU NAMA CUSTOM", 
        image: placeholderImg("Kartu Nama"), 
        sizes: [
            { name: "KARTU NAMA CUSTOM 4BOX", price: 100000, weight: 150, note: "UNTUK MENAMBAH BRANDING USAHAMU." }
        ] 
    }
];

let bagModels = defaultBagModels;
let bankAccounts = [
    { bank: "Mandiri", acc: "1760004889992", owner: "Abdul Rojak" },
    { bank: "SeaBank", acc: "901048993888", owner: "Abdul Rojak" }
];
let bagColors = [
    { name: "Putih Bersih", hex: "#ffffff" },
    { name: "Biru BCA", hex: "#1d4ed8" },
    { name: "Merah", hex: "#dc2626" },
    { name: "Hitam", hex: "#0f172a" },
    { name: "Hijau", hex: "#16a34a" },
    { name: "Toska", hex: "#0d9488" }
];
let inkColors = [
    { name: "Hitam Pekat", hex: "#0f172a" },
    { name: "Putih Bersih", hex: "#ffffff" },
    { name: "Merah Menyala", hex: "#dc2626" },
    { name: "Biru BCA", hex: "#1d4ed8" },
    { name: "Emas / Gold", hex: "#eab308" }
];
let dtfOptions = [{ name: "Sedang (8x8 cm)", price: 2000 }, { name: "Besar (10x10 cm)", price: 3000 }];

let activeBagTint = "#ffffff";
let activeColorName = "Putih Bersih";
let isLogoLocked = false;

let rawCustomerLogoImg1 = null;
let rawCustomerLogoImg2 = null;

let isSyncingFromCloud = false;
let activeOrdersUnsubscribe = null;
let cartItems = [];
let chatHistory = [];

let customerProfile = { title: "Bosku", name: "Rojak", wa: "", address: "" };

function safeLocalStorageSet(key, val) {
    try { localStorage.setItem(key, val); } catch(e) { console.error("Storage error:", e); }
}

// Load dari localStorage jika tersedia
try {
    if(localStorage.getItem('ilham_bagModels')) bagModels = JSON.parse(localStorage.getItem('ilham_bagModels'));
    if(localStorage.getItem('ilham_bankAccounts')) bankAccounts = JSON.parse(localStorage.getItem('ilham_bankAccounts'));
    if(localStorage.getItem('ilham_bagColors')) bagColors = JSON.parse(localStorage.getItem('ilham_bagColors'));
    if(localStorage.getItem('ilham_inkColors')) inkColors = JSON.parse(localStorage.getItem('ilham_inkColors'));
    if(localStorage.getItem('ilham_dtfOptions')) dtfOptions = JSON.parse(localStorage.getItem('ilham_dtfOptions'));
    if(localStorage.getItem('ilham_extraColorPrice')) extraColorPrice = parseInt(localStorage.getItem('ilham_extraColorPrice')) || 400;
    if(localStorage.getItem('ilham_adminEventDiscount')) currentAdminEventDiscount = parseInt(localStorage.getItem('ilham_adminEventDiscount')) || 0;
    if(localStorage.getItem('ilham_originCityId')) originCityId = localStorage.getItem('ilham_originCityId');
    if(localStorage.getItem('ilham_affCommPct') !== null) affiliateCommissionPct = parseFloat(localStorage.getItem('ilham_affCommPct'));
    if(localStorage.getItem('ilham_affVoucherPct') !== null) affiliateVoucherPct = parseFloat(localStorage.getItem('ilham_affVoucherPct'));
    if(localStorage.getItem('ilham_voucherMinQty') !== null) voucherMinTasQty = parseInt(localStorage.getItem('ilham_voucherMinQty')) || 0;
    if(localStorage.getItem('ilham_custDisc') !== null) customerDiscountPerPcs = parseInt(localStorage.getItem('ilham_custDisc')) || 0;
    if(localStorage.getItem('ilham_newCustDisc') !== null) newCustomerDiscountPerPcs = parseInt(localStorage.getItem('ilham_newCustDisc')) || 0;
    if(localStorage.getItem('ilham_storeName')) storeName = localStorage.getItem('ilham_storeName');
    if(localStorage.getItem('ilham_storeAddress')) storeAddress = localStorage.getItem('ilham_storeAddress');
    if(localStorage.getItem('ilham_storePhone')) storePhone = localStorage.getItem('ilham_storePhone');
    if(localStorage.getItem('ilham_storeEmail')) storeEmail = localStorage.getItem('ilham_storeEmail');
    if(localStorage.getItem('ilham_pdfPassword')) pdfPassword = localStorage.getItem('ilham_pdfPassword');
    if(pdfPassword === 'ilham123') { pdfPassword = 'ROJAK121'; try { localStorage.setItem('ilham_pdfPassword', pdfPassword); } catch(e) {} }
    try { const mh = JSON.parse(localStorage.getItem('ilham_menuHidden') || '[]'); if(Array.isArray(mh)) customerMenuHidden = mh; } catch(e) {}
    try { const np = JSON.parse(localStorage.getItem('ilham_notaPly') || 'null'); if(Array.isArray(np) && np.length) notaPlyOptions = np; } catch(e) {}
    try { const nc = JSON.parse(localStorage.getItem('ilham_notaPaper') || 'null'); if(Array.isArray(nc) && nc.length) notaPaperColors = nc; } catch(e) {}
    if(localStorage.getItem('ilham_ownerWaNumber')) ownerWaNumber = localStorage.getItem('ilham_ownerWaNumber');
    if(localStorage.getItem('ilham_brandLogoUrl')) brandLogoUrl = localStorage.getItem('ilham_brandLogoUrl');
    if(localStorage.getItem('ilham_customStampUrl')) customStampUrl = localStorage.getItem('ilham_customStampUrl');
    if(localStorage.getItem('ilham_adminSignatureUrl')) adminSignatureUrl = localStorage.getItem('ilham_adminSignatureUrl');
    if(localStorage.getItem('ilham_customerProfile')) {
        let savedProf = JSON.parse(localStorage.getItem('ilham_customerProfile'));
        if(savedProf && savedProf.name) customerProfile = savedProf;
    }
    if(localStorage.getItem('ilham_cartItems')) cartItems = JSON.parse(localStorage.getItem('ilham_cartItems'));
    if(localStorage.getItem('ilham_chatHistory')) chatHistory = JSON.parse(localStorage.getItem('ilham_chatHistory'));
} catch(e) {
    console.error("Local storage error:", e);
}

// ==========================================
// 1.5 FIREBASE CLOUD SYNC & SAVE TO CLOUD
// ==========================================
async function saveToCloud() {
    if(isSyncingFromCloud) return;
    try {
        if(window.firebaseDb && window.firebaseDeps) {
            const { doc, setDoc } = window.firebaseDeps;
            await setDoc(doc(window.firebaseDb, "config", "master"), {
                bagModels, bankAccounts, bagColors, inkColors, dtfOptions,
                extraColorPrice, currentAdminEventDiscount, affiliateCommissionPct, affiliateVoucherPct, voucherMinTasQty, customerDiscountPerPcs, newCustomerDiscountPerPcs, customerMenuHidden, notaPlyOptions, notaPaperColors, originCityId, storeName, storeAddress,
                storePhone, storeEmail, pdfPassword, ownerWaNumber,
                brandLogoUrl, customStampUrl, adminSignatureUrl,
                knowledgeFaq: typeof knowledgeFaq !== 'undefined' ? knowledgeFaq : [],
                blockedWords: typeof blockedWords !== 'undefined' ? blockedWords : [],
                unansweredLogs: typeof unansweredLogs !== 'undefined' ? unansweredLogs : []
            });
            const syncEl = document.getElementById('sync-status');
            if(syncEl) {
                syncEl.textContent = "☁️ Firebase Synced";
                syncEl.className = "text-[11px] bg-emerald-100 text-emerald-800 px-3.5 py-1.5 rounded-full font-medium inline-block shadow-sm";
            }
        }
    } catch(e) {
        console.error("Gagal save ke cloud:", e);
    }
}

window.initCloudSync = function() {
    if(!window.firebaseDb || !window.firebaseDeps) return;
    try {
        const { doc, onSnapshot } = window.firebaseDeps;
        onSnapshot(doc(window.firebaseDb, "config", "master"), (docSnap) => {
            if(docSnap.exists()) {
                applyCloudData(docSnap.data());
            }
        });
    } catch(e) {
        console.error("Gagal init sync:", e);
    }
};

window.onload = function() {
    updateDynamicManifest();
    renderAdminPanel();
    renderChatHistory();
    checkCustomerOnboarding();
    updateLivePricePreview();
    
    const qtyInput = document.getElementById('item-qty');
    if(qtyInput) {
        qtyInput.addEventListener('input', updateLivePricePreview);
    }

    loadCustomerProfileToOrder();
    renderCartItems();
    renderCustomerNav();
    renderAccountCard();
    if(typeof initAffiliate === 'function') initAffiliate();

    if('serviceWorker' in navigator && location.protocol.startsWith('http')) {
        navigator.serviceWorker.register('./sw.js').catch(err => console.warn('SW gagal didaftarkan:', err));
    }

    if(window.initCloudSync) { window.initCloudSync(); }
};

function updateDynamicManifest() {
    // Manifest memakai file manifest.json asli (data-URL tidak bisa dipakai untuk instal PWA)
    const iconEl = document.getElementById('app-launcher-logo');
    if(iconEl) iconEl.src = brandLogoUrl || 'logo.png';
}

function checkCustomerOnboarding() {
    if(!customerProfile.name || !customerProfile.wa) {
        document.getElementById('onboarding-modal').classList.remove('hidden');
    } else {
        updateUIWithProfile();
    }
}

function submitOnboarding() {
    const title = document.getElementById('user-title-select').value || "Bosku";
    const name = document.getElementById('onboard-name').value.trim();
    const wa = document.getElementById('onboard-wa').value.trim();
    const address = document.getElementById('onboard-address').value.trim();
    const store = (document.getElementById('onboard-store')?.value || '').trim();
    if(!name || !wa || !address) return alert("Harap isi Nama, No WhatsApp, dan Alamat dengan lengkap!");

    customerProfile = { title, name, wa, address, store, affCode: customerProfile.affCode, referredBy: customerProfile.referredBy };
    safeLocalStorageSet('ilham_customerProfile', JSON.stringify(customerProfile));
    document.getElementById('onboarding-modal').classList.add('hidden');
    updateUIWithProfile();
    loadCustomerProfileToOrder();
    if(typeof affiliateAfterOnboarding === 'function') affiliateAfterOnboarding();
    if(typeof speakAiGreeting === 'function') speakAiGreeting();
}

// Nama customer tanpa gelar sapaan (Bosku, Bapak, Ibu, Kak, dst.) untuk invoice/nota/PO
function cleanCustomerName(name) {
    let n = String(name || '').trim();
    const re = /^(bosku|bapak|pak|bu|ibu|kak|kakak|mas|mbak|mba|bro|sis|om|tante|tuan|nyonya|mr\.?|mrs\.?|ms\.?|haji|hj\.?)\s+/i;
    for (let i = 0; i < 3 && re.test(n); i++) n = n.replace(re, '');
    return n || String(name || '').trim();
}

function updateUIWithProfile() {
    if(typeof renderAccountCard === 'function') setTimeout(renderAccountCard, 0);
    if(!customerProfile.name) customerProfile.name = "Rojak";
    if(!customerProfile.title) customerProfile.title = "Bosku";
    const nameEl = document.getElementById('header-profile-name');
    const greetEl = document.getElementById('welcome-greeting-text');
    if(nameEl) nameEl.textContent = customerProfile.name;
    if(greetEl) greetEl.textContent = `Selamat datang, ${customerProfile.title} ${customerProfile.name}! Silakan pilih tas custom Anda.`;
}

function openProfileModal() {
    document.getElementById('edit-user-title').value = customerProfile.title || "Bosku";
    document.getElementById('edit-name').value = customerProfile.name || "";
    document.getElementById('edit-wa').value = customerProfile.wa || "";
    document.getElementById('edit-address').value = customerProfile.address || "";
    const editStore = document.getElementById('edit-store'); if(editStore) editStore.value = customerProfile.store || "";
    document.getElementById('profile-modal').classList.remove('hidden');
}

function closeProfileModal() { document.getElementById('profile-modal').classList.add('hidden'); }

function saveCustomerProfile() {
    customerProfile.title = document.getElementById('edit-user-title').value || "Bosku";
    customerProfile.name = document.getElementById('edit-name').value.trim();
    customerProfile.wa = document.getElementById('edit-wa').value.trim() || "";
    customerProfile.address = document.getElementById('edit-address').value.trim() || "";
    customerProfile.store = (document.getElementById('edit-store')?.value || '').trim();
    if(!customerProfile.name || !customerProfile.wa) return alert("Nama dan No WhatsApp wajib diisi!");
    safeLocalStorageSet('ilham_customerProfile', JSON.stringify(customerProfile));
    closeProfileModal();
    updateUIWithProfile();
    loadCustomerProfileToOrder();
    if(typeof affiliateAfterProfileSave === 'function') affiliateAfterProfileSave();
    alert("Profil berhasil diperbarui!");
}


// ==========================================
// 2. CHAT & AI INTERACTION
// ==========================================
function appendChat(sender, text) {
    chatHistory.push({ sender, text });
    safeLocalStorageSet('ilham_chatHistory', JSON.stringify(chatHistory));
    renderChatHistory();
}

function renderChatHistory() {
    const container = document.getElementById('ai-chat-history-container');
    if(!container) return;
    if(chatHistory.length === 0) {
        container.innerHTML = `<div class="p-2.5 bg-emerald-50/80 rounded-xl border border-emerald-200/60 italic leading-relaxed text-slate-800">🤖 "Halo! Saya langsung tahu semua data model tas, harga, ukuran, sampai ingatan baru yang Kakak input. Silakan tanya apa saja secara bebas!"</div>`;
        return;
    }
    container.innerHTML = '';
    chatHistory.forEach(chat => {
        if(chat.sender === 'user') {
            container.innerHTML += `<div class="p-2.5 bg-slate-100 rounded-xl border border-slate-200 text-right text-slate-900 font-medium">🗣️ "${escapeHtml(chat.text)}"</div>`;
        } else {
            container.innerHTML += `<div class="p-2.5 bg-emerald-50/80 rounded-xl border border-emerald-200/60 italic leading-relaxed text-slate-800">🤖 "${escapeHtml(chat.text)}"</div>`;
        }
    });
    container.scrollTop = container.scrollHeight;
}

function clearChatHistory() {
    if(confirm("Bersihkan riwayat percakapan?")) {
        chatHistory = [];
        safeLocalStorageSet('ilham_chatHistory', JSON.stringify(chatHistory));
        renderChatHistory();
    }
}

function toggleLockPosition() {
    isLogoLocked = !isLogoLocked;
    const btn = document.getElementById('lock-position-btn');
    const icon = document.getElementById('lock-icon');
    const text = document.getElementById('lock-text');
    const panel = document.getElementById('control-panel-box');
    const panel2 = document.getElementById('controls-logo-2');

    if(isLogoLocked) {
        icon.textContent = "🔒";
        text.textContent = "Terkunci (Klik untuk Buka)";
        btn.className = "bg-amber-500 hover:bg-amber-600 text-slate-950 text-[11px] font-bold px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer";
        panel.style.opacity = "0.4";
        panel.style.pointerEvents = "none";
        if(panel2) { panel2.style.opacity = "0.4"; panel2.style.pointerEvents = "none"; }
    } else {
        icon.textContent = "🔓";
        text.textContent = "Buka Kunci";
        btn.className = "bg-slate-200 hover:bg-slate-300 text-slate-800 text-[11px] font-bold px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer";
        panel.style.opacity = "1";
        panel.style.pointerEvents = "auto";
        if(panel2) { panel2.style.opacity = "1"; panel2.style.pointerEvents = "auto"; }
    }
}


// ==========================================
// 3. ADMIN PANEL & RENDERING
// ==========================================
function renderAdminPanel() {
    const modelAdminContainer = document.getElementById('model-admin-container');
    const bankAdminContainer = document.getElementById('bank-admin-container');
    const dtfAdminContainer = document.getElementById('dtf-admin-container');
    const faqAdminContainer = document.getElementById('faq-admin-container');
    const blockedWordsContainer = document.getElementById('blocked-words-container');
    const missingLogContainer = document.getElementById('missing-log-container');
    const modelSelect = document.getElementById('bag-model-select');
    const bankDisplay = document.getElementById('bank-accounts-display');
    const stampPreview = document.getElementById('stamp-preview-container');
    const sigPreview = document.getElementById('sig-preview-container');
    const brandStatus = document.getElementById('brand-upload-status');
    const dtfSelect = document.getElementById('dtf-size-select');
    
    if(modelSelect) {
        const prevVal = modelSelect.value || 0;
        if(modelAdminContainer) modelAdminContainer.innerHTML = '';
        modelSelect.innerHTML = '';

        bagModels.forEach((item, mIndex) => {
            const opt = document.createElement('option');
            opt.value = mIndex;
            opt.textContent = item.name;
            modelSelect.appendChild(opt);

            if(modelAdminContainer) {
                const card = document.createElement('div');
                card.className = "bg-slate-900 p-3 rounded-xl border border-slate-700 flex flex-col gap-2 text-xs";
                let sizeRows = '';
                if(item.sizes) {
                    item.sizes.forEach((s, sIndex) => {
                        sizeRows += `
                            <div class="bg-slate-800 p-2.5 rounded-lg space-y-1 text-[11px]">
                                <div class="flex items-center justify-between gap-1">
                                    <input type="text" id="edit-sname-${mIndex}-${sIndex}" value="${s.name}" oninput="updateSizeDetail(${mIndex}, ${sIndex})" class="w-28 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white font-bold outline-none" placeholder="Ukuran">
                                    <input type="number" id="edit-sprice-${mIndex}-${sIndex}" value="${s.price}" oninput="updateSizeDetail(${mIndex}, ${sIndex})" class="w-24 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-emerald-400 font-bold outline-none" placeholder="Harga">
                                    <button type="button" onclick="deleteSizeFromModel(${mIndex}, ${sIndex})" class="text-rose-400 font-bold px-2 py-0.5 cursor-pointer">Hapus</button>
                                </div>
                                <div>
                                    <input type="text" id="note-m${mIndex}-s${sIndex}" value="${s.note || ''}" placeholder="Catatan/Rekomendasi kegunaan..." oninput="updateSizeNote(${mIndex}, ${sIndex})" class="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-[10px] text-amber-300 outline-none">
                                </div>
                            </div>`;
                    });
                }
                
                const isCustomImg = item.image && !isPlaceholderImg(item.image);
                card.innerHTML = `
                    <div class="flex items-center justify-between border-b border-slate-800 pb-1.5 gap-2">
                        <input type="text" id="edit-model-name-${mIndex}" value="${item.name}" oninput="updateModelName(${mIndex})" class="flex-1 bg-slate-800 border border-slate-700 rounded px-2 py-1 text-amber-300 font-bold text-sm outline-none" placeholder="Nama Model Tas">
                        <button type="button" onclick="deleteBagModel(${mIndex})" class="text-rose-400 font-bold text-[11px] px-2 py-1 bg-slate-800 rounded cursor-pointer">Hapus Model</button>
                    </div>
                    <div class="grid grid-cols-2 gap-2">
                        <div>
                            <label class="block text-[10px] text-slate-400 mb-1">Jenis Produk:</label>
                            <select id="edit-model-kind-${mIndex}" onchange="updateModelKind(${mIndex})" class="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1.5 text-[11px] text-white outline-none">
                                <option value="tas" ${getProductKind(item.name) === 'tas' ? 'selected' : ''}>Tas (sablon/DTF + upload logo)</option>
                                <option value="nota" ${getProductKind(item.name) === 'nota' ? 'selected' : ''}>Nota (ply &amp; warna kertas)</option>
                                <option value="kartu" ${getProductKind(item.name) === 'kartu' ? 'selected' : ''}>Produk lain / Kartu nama</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-[10px] text-slate-400 mb-1">Mode Gambar:</label>
                            <select id="edit-model-imgmode-${mIndex}" onchange="updateModelImageMode(${mIndex})" class="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1.5 text-[11px] text-white outline-none">
                                <option value="transparent" ${getImageMode(item) === 'transparent' ? 'selected' : ''}>Transparan (latar dihapus)</option>
                                <option value="original" ${getImageMode(item) === 'original' ? 'selected' : ''}>Gambar Asli (tidak diubah)</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label class="block text-[10px] text-slate-400 mb-1">Upload/Ganti Foto Produk:</label>
                        <input type="file" accept="image/*" onchange="uploadModelSample(event, ${mIndex})" class="w-full text-[10px] text-slate-400 file:mr-2 file:py-1 file:px-2 file:rounded-lg file:border-0 file:bg-amber-500 file:text-slate-950 cursor-pointer">
                    </div>
                    <div class="text-[10px] ${isCustomImg ? 'text-emerald-400 font-semibold' : 'text-slate-400'} italic">
                        ${isCustomImg ? '✅ Foto Kustom Aktif' : 'ℹ️ Menggunakan foto default'}
                    </div>
                    <div class="space-y-2 mt-1">
                        <div class="text-[11px] font-semibold text-slate-300">Daftar Ukuran & Harga:</div>
                        ${sizeRows}
                        <div class="flex gap-1.5 mt-2">
                            <input type="text" id="new-s-name-${mIndex}" placeholder="Ukuran Baru" class="flex-1 bg-slate-800 rounded-lg px-2 py-2 text-[11px] text-white outline-none">
                            <input type="number" id="new-s-price-${mIndex}" placeholder="Harga" class="w-20 bg-slate-800 rounded-lg px-2 py-2 text-[11px] text-white outline-none">
                            <button type="button" onclick="addSizeToModel(${mIndex})" class="bg-amber-500 text-slate-950 px-3 py-2 rounded-lg text-[11px] font-semibold cursor-pointer">Tambah Ukuran</button>
                        </div>
                    </div>
                `;
                modelAdminContainer.appendChild(card);
            }
        });
        if(modelSelect.options.length > prevVal) modelSelect.value = prevVal;
        if(typeof applyProductKindUI === 'function') applyProductKindUI();
    }

    // Daftar FAQ dirender oleh renderKnowledgeFaqAdmin() di ai-knowledge.js
    if (typeof renderKnowledgeFaqAdmin === 'function') {
        renderKnowledgeFaqAdmin();
    }

    if(blockedWordsContainer && typeof blockedWords !== 'undefined') {
        blockedWordsContainer.innerHTML = '';
        blockedWords.forEach((bw, bwIdx) => {
            blockedWordsContainer.innerHTML += `
                <div class="bg-rose-950/80 border border-rose-500/40 text-rose-200 px-2.5 py-1 rounded-lg text-xs flex items-center gap-1.5">
                    <span>🚫 ${escapeHtml(bw)}</span>
                    <button type="button" onclick="deleteBlockedWord(${bwIdx})" class="text-rose-400 hover:text-white font-bold ml-1 cursor-pointer">×</button>
                </div>`;
        });
    }

    if(missingLogContainer && typeof unansweredLogs !== 'undefined') {
        missingLogContainer.innerHTML = '';
        if(unansweredLogs.length === 0) {
            missingLogContainer.innerHTML = '<p class="text-[10px] text-slate-500 italic">Belum ada pertanyaan tertinggal.</p>';
        } else {
            unansweredLogs.forEach((log, lIdx) => {
                missingLogContainer.innerHTML += `
                    <div class="bg-slate-900 p-2 rounded-lg border border-rose-500/30 flex items-center justify-between text-[11px] gap-2">
                        <span class="text-rose-200 truncate flex-1">❓ "${escapeHtml(log)}"</span>
                        <div class="flex items-center gap-1 flex-shrink-0">
                            <button type="button" onclick="promoteLogToFaq(unansweredLogs[${lIdx}], ${lIdx})" class="bg-emerald-600 hover:bg-emerald-700 text-white px-2 py-1 rounded text-[10px] font-semibold cursor-pointer">➕ Jadikan Ingatan</button>
                            <button type="button" onclick="deleteSingleUnansweredLog(${lIdx})" class="text-rose-400 hover:text-rose-300 font-bold px-1.5 py-1 text-[11px] cursor-pointer" title="Hapus log ini">🗑️</button>
                        </div>
                    </div>`;
            });
        }
    }

    if(brandStatus) {
        brandStatus.textContent = brandLogoUrl ? "✅ Logo Brand Permanen Aktif" : "ℹ️ Belum ada logo (menggunakan teks)";
        brandStatus.className = brandLogoUrl ? "text-[10px] text-emerald-400 font-semibold italic" : "text-[10px] text-slate-400 italic";
    }

    if(bankAdminContainer && bankDisplay) {
        bankAdminContainer.innerHTML = ''; bankDisplay.innerHTML = '';
        bankAccounts.forEach((b, bIdx) => {
            bankAdminContainer.innerHTML += `<div class="flex items-center justify-between bg-slate-900 p-2 rounded-lg text-[11px]"><span><b>${b.bank}</b>: ${b.acc} (${b.owner})</span><button type="button" onclick="deleteBank(${bIdx})" class="text-rose-400 font-bold px-2 py-1 cursor-pointer">Hapus</button></div>`;
            bankDisplay.innerHTML += `<div class="flex justify-between"><span><b>${b.bank}</b>: ${b.acc}</span><span class="text-slate-500">a.n ${b.owner}</span></div>`;
        });
    }

    if(dtfAdminContainer && dtfSelect) {
        dtfAdminContainer.innerHTML = ''; dtfSelect.innerHTML = '';
        dtfOptions.forEach((d, dIdx) => {
            dtfAdminContainer.innerHTML += `<div class="flex items-center justify-between bg-slate-900 p-2 rounded-lg text-[11px]"><span><b>${d.name}</b> (+Rp ${d.price.toLocaleString('id-ID')})</span><button type="button" onclick="deleteDtfOption(${dIdx})" class="text-rose-400 font-bold px-2 py-1 cursor-pointer">Hapus</button></div>`;
            dtfSelect.innerHTML += `<option value="${d.price}">${d.name} (+Rp ${d.price.toLocaleString('id-ID')})</option>`;
        });
    }

    if(stampPreview) {
        stampPreview.innerHTML = customStampUrl ? `<div class="flex items-center justify-center gap-2 bg-slate-900 p-2 rounded-xl border border-slate-700"><img src="${customStampUrl}" class="h-10 object-contain"><span class="text-[10px] text-emerald-400 font-semibold">✅ Stempel Lunas Aktif</span><button type="button" onclick="removeStampImage()" class="text-xs text-rose-400 font-semibold underline cursor-pointer">Hapus</button></div>` : `<span class="text-[10px] text-slate-400 italic">Belum ada stempel lunas diupload.</span>`;
    }

    if(sigPreview) {
        sigPreview.innerHTML = adminSignatureUrl ? `<div class="flex items-center justify-center gap-2 bg-slate-900 p-2 rounded-xl border border-slate-700"><img src="${adminSignatureUrl}" class="h-10 object-contain"><span class="text-[10px] text-emerald-400 font-semibold">✅ Tanda Tangan Owner Aktif</span><button type="button" onclick="removeAdminSignature()" class="text-xs text-rose-400 font-semibold underline cursor-pointer">Hapus</button></div>` : `<span class="text-[10px] text-slate-400 italic">Belum ada tanda tangan owner diupload.</span>`;
    }

    const inkContainer = document.getElementById('ink-list-container');
    const inkSelect1 = document.getElementById('ink-color-select-1');
    const inkSelect2 = document.getElementById('ink-color-select-2');
    
    if(inkContainer && inkSelect1 && inkSelect2) {
        inkContainer.innerHTML = ''; inkSelect1.innerHTML = ''; inkSelect2.innerHTML = '';
        inkColors.forEach((ink, idx) => {
            inkContainer.innerHTML += `<div class="flex items-center justify-between bg-slate-800 px-3 py-2 rounded-lg text-xs"><div class="flex items-center gap-2"><span class="w-3.5 h-3.5 rounded-full inline-block border border-white" style="background:${ink.hex}"></span><span>${ink.name}</span></div><button type="button" onclick="deleteInkColor(${idx})" class="text-rose-400 font-bold px-2 py-1 cursor-pointer">Hapus</button></div>`;
            inkSelect1.innerHTML += `<option value="${ink.hex}">${ink.name}</option>`;
            inkSelect2.innerHTML += `<option value="${ink.hex}" ${idx === 1 ? 'selected' : ''}>${ink.name}</option>`;
        });
    }

    const colorContainer = document.getElementById('color-list-container');
    const colorButtons = document.getElementById('bag-color-buttons');
    if(colorContainer && colorButtons) {
        colorContainer.innerHTML = ''; colorButtons.innerHTML = '';
        bagColors.forEach((item, index) => {
            colorContainer.innerHTML += `<div class="flex items-center justify-between bg-slate-800 px-3 py-2 rounded-lg text-xs"><div class="flex items-center gap-2"><span class="w-3.5 h-3.5 rounded-full inline-block border border-white" style="background:${item.hex}"></span><span>${item.name}</span></div><button type="button" onclick="deleteBagColor(${index})" class="text-rose-400 font-bold px-2 py-1 cursor-pointer">Hapus</button></div>`;
            
            const btn = document.createElement('button');
            btn.type = "button";
            btn.className = "px-3.5 py-2.5 rounded-xl text-xs font-semibold shadow transition border border-slate-300 flex items-center gap-2 cursor-pointer active:scale-95";
            btn.style.backgroundColor = item.hex;
            btn.style.color = (item.hex === '#ffffff' || item.hex === '#eab308') ? '#0f172a' : '#ffffff';
            btn.innerHTML = `<span>${item.name}</span>`;
            btn.onclick = () => {
                activeBagTint = item.hex;
                activeColorName = item.name;
                document.getElementById('active-color-label').textContent = item.name;
                updateBagCanvas();
            };
            colorButtons.appendChild(btn);
        });
    }

    const extraInput = document.getElementById('admin-extra-color-price');
    if(extraInput) extraInput.value = extraColorPrice;

    const storeNameInp = document.getElementById('admin-store-name');
    const storeAddrInp = document.getElementById('admin-store-address');
    const storePhoneInp = document.getElementById('admin-store-phone');
    const storeEmailInp = document.getElementById('admin-store-email');
    const ownerWaInp = document.getElementById('admin-wa-number');
    const pdfPassInp = document.getElementById('admin-pdf-password');
    const originCityInp = document.getElementById('admin-origin-city-id');

    if(storeNameInp) storeNameInp.value = storeName;
    if(storeAddrInp) storeAddrInp.value = storeAddress;
    if(storePhoneInp) storePhoneInp.value = storePhone;
    if(storeEmailInp) storeEmailInp.value = storeEmail;
    if(ownerWaInp) ownerWaInp.value = ownerWaNumber;
    if(pdfPassInp) pdfPassInp.value = pdfPassword;
    if(originCityInp) originCityInp.value = originCityId;

    const appLauncherLogo = document.getElementById('app-launcher-logo');
    if(appLauncherLogo && brandLogoUrl) {
        appLauncherLogo.src = brandLogoUrl;
        appLauncherLogo.className = "max-h-14 w-auto object-contain filter drop-shadow";
    }

    updateCustomerSizesDropdown();
    updateBagCanvas();
    renderCartItems();
}

function updateModelName(mIndex) {
    const input = document.getElementById(`edit-model-name-${mIndex}`);
    if(input && bagModels[mIndex]) {
        bagModels[mIndex].name = input.value;
        saveToCloud();
    }
}

function updateSizeDetail(mIndex, sIndex) {
    const nameInput = document.getElementById(`edit-sname-${mIndex}-${sIndex}`);
    const priceInput = document.getElementById(`edit-sprice-${mIndex}-${sIndex}`);
    if(nameInput && priceInput && bagModels[mIndex].sizes[sIndex]) {
        bagModels[mIndex].sizes[sIndex].name = nameInput.value;
        bagModels[mIndex].sizes[sIndex].price = parseInt(priceInput.value) || 0;
        saveToCloud();
    }
}

function addNewBagModel() {
    bagModels.push({
        name: "Tas Model Baru",
        image: placeholderImg("Tas Baru"),
        sizes: [{ name: "20 x 30 cm", price: 1500, note: "Ukuran standar tas baru." }]
    });
    saveToCloud();
    renderAdminPanel();
}

function deleteBagModel(mIndex) {
    if(bagModels.length <= 1) return alert("Minimal harus ada 1 model tas!");
    if(confirm("Hapus model tas ini?")) {
        bagModels.splice(mIndex, 1);
        saveToCloud();
        renderAdminPanel();
    }
}

function updateSizeNote(mIndex, sIndex) {
    const input = document.getElementById(`note-m${mIndex}-s${sIndex}`);
    if(input && bagModels[mIndex].sizes[sIndex]) {
        bagModels[mIndex].sizes[sIndex].note = input.value;
        saveToCloud();
    }
}

function updateCustomerSizesDropdown() {
    const modelSelect = document.getElementById('bag-model-select');
    const sizeSelect = document.getElementById('bag-size-select');
    if(!modelSelect || !sizeSelect) return;
    const currentModel = bagModels[modelSelect.value] || bagModels[0];
    sizeSelect.innerHTML = '';
    if(currentModel && currentModel.sizes) {
        currentModel.sizes.forEach(s => { sizeSelect.innerHTML += `<option value="${s.name}">${s.name}</option>`; });
    }
    updateSizeLabel();
}

function updateSizeLabel() {
    const mIndex = document.getElementById('bag-model-select').value || 0;
    const sizeName = document.getElementById('bag-size-select').value;
    const currentModel = bagModels[mIndex] || bagModels[0];
    const foundSize = currentModel.sizes?.find(s => s.name === sizeName);
    const sizeLabelEl = document.getElementById('preview-size-label');
    if(sizeLabelEl) sizeLabelEl.textContent = `[ ${sizeName || '-'} ]`;
    
    const noteBox = document.getElementById('size-admin-recommendation-note');
    if(noteBox) {
        if(foundSize && foundSize.note) {
            noteBox.textContent = `💡 Rekomendasi/Kegunaan: ${foundSize.note}`;
            noteBox.classList.remove('hidden');
        } else {
            noteBox.classList.add('hidden');
        }
    }
}

function saveGlobalConfig() {
    const sNameInp = document.getElementById('admin-store-name');
    const sAddrInp = document.getElementById('admin-store-address');
    const sPhoneInp = document.getElementById('admin-store-phone');
    const sEmailInp = document.getElementById('admin-store-email');
    const oWaInp = document.getElementById('admin-wa-number');
    const pdfPassInp = document.getElementById('admin-pdf-password');

    if(sNameInp) storeName = sNameInp.value;
    if(sAddrInp) storeAddress = sAddrInp.value;
    if(sPhoneInp) storePhone = sPhoneInp.value;
    if(sEmailInp) storeEmail = sEmailInp.value;
    if(oWaInp) ownerWaNumber = oWaInp.value;
    if(pdfPassInp && pdfPassInp.value.trim()) pdfPassword = pdfPassInp.value.trim();
    
    const originInput = document.getElementById('admin-origin-city-id');
    if(originInput) {
        originCityId = originInput.value.trim() || "444";
        safeLocalStorageSet('ilham_originCityId', originCityId);
    }

    const extraInput = document.getElementById('admin-extra-color-price');
    if(extraInput) {
        extraColorPrice = parseInt(extraInput.value) || 400;
        safeLocalStorageSet('ilham_extraColorPrice', extraColorPrice);
    }
    
    clearTimeout(window._saveCfgTimer);
    window._saveCfgTimer = setTimeout(saveToCloud, 800);
}

function addBank() {
    const bank = document.getElementById('new-bank-name').value.trim();
    const acc = document.getElementById('new-bank-acc').value.trim();
    const owner = document.getElementById('new-bank-owner').value.trim();
    if(bank && acc && owner) { bankAccounts.push({ bank, acc, owner }); saveToCloud(); renderAdminPanel(); }
}
function deleteBank(index) { bankAccounts.splice(index, 1); saveToCloud(); renderAdminPanel(); }

function addInkColor() {
    const name = document.getElementById('new-ink-name').value.trim();
    const hex = document.getElementById('new-ink-hex').value;
    if(name) { inkColors.push({ name, hex }); saveToCloud(); renderAdminPanel(); }
}
function deleteInkColor(index) { inkColors.splice(index, 1); saveToCloud(); renderAdminPanel(); }

function addDtfOption() {
    const name = document.getElementById('new-dtf-name').value.trim();
    const price = parseInt(document.getElementById('new-dtf-price').value);
    if(name && !isNaN(price)) { dtfOptions.push({ name, price }); saveToCloud(); renderAdminPanel(); }
}
function deleteDtfOption(index) { dtfOptions.splice(index, 1); saveToCloud(); renderAdminPanel(); }

function addSizeToModel(mIndex) {
    const nameInput = document.getElementById(`new-s-name-${mIndex}`);
    const priceInput = document.getElementById(`new-s-price-${mIndex}`);
    if(!nameInput || !priceInput) return;
    const name = nameInput.value.trim();
    const price = parseInt(priceInput.value);
    if(name && !isNaN(price)) {
        if(!bagModels[mIndex].sizes) bagModels[mIndex].sizes = [];
        bagModels[mIndex].sizes.push({ name, price, note: "Ukuran kustom baru." });
        saveToCloud(); 
        renderAdminPanel();
        updateCustomerSizesDropdown();
    } else { alert("Harap isi nama ukuran dan harga dengan benar!"); }
}

function deleteSizeFromModel(mIndex, sIndex) {
    if(bagModels[mIndex].sizes.length <= 1) return alert("Minimal harus ada 1 ukuran dalam model ini!");
    bagModels[mIndex].sizes.splice(sIndex, 1);
    saveToCloud(); renderAdminPanel();
}

function addBagColor() {
    const name = document.getElementById('new-color-name').value.trim();
    const hex = document.getElementById('new-color-hex').value;
    if(name) { bagColors.push({ name, hex }); saveToCloud(); renderAdminPanel(); }
}
function deleteBagColor(index) { bagColors.splice(index, 1); saveToCloud(); renderAdminPanel(); }

async function uploadBrandLogo(e) {
    const file = e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = function(event) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement('canvas');
            let targetW = img.width, targetH = img.height;
            if(targetW > 250) { targetH = Math.round((targetH * 250) / targetW); targetW = 250; }
            canvas.width = targetW; canvas.height = targetH;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, targetW, targetH);
            const imgData = ctx.getImageData(0, 0, targetW, targetH);
            const data = imgData.data;
            const rBg = data[0], gBg = data[1], bBg = data[2];
            for (let i = 0; i < data.length; i += 4) {
                if (Math.abs(data[i] - rBg) < 45 && Math.abs(data[i+1] - gBg) < 45 && Math.abs(data[i+2] - bBg) < 45) { data[i+3] = 0; }
            }
            ctx.putImageData(imgData, 0, 0);
            brandLogoUrl = canvas.toDataURL('image/png');
            safeLocalStorageSet('ilham_brandLogoUrl', brandLogoUrl);
            updateDynamicManifest();
            saveToCloud().then(() => { renderAdminPanel(); });
        };
        img.src = event.target.result;
    };
    reader.readAsDataURL(file);
}

function resetBrandLogo() {
    brandLogoUrl = "";
    safeLocalStorageSet('ilham_brandLogoUrl', "");
    updateDynamicManifest();
    saveToCloud().then(() => { renderAdminPanel(); alert("Logo brand berhasil dihapus."); });
}

async function uploadStampImage(e) {
    const file = e.target.files[0];
    if(file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            const img = new Image();
            img.onload = function() {
                const canvas = document.createElement('canvas');
                canvas.width = img.width; canvas.height = img.height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0);
                customStampUrl = canvas.toDataURL('image/png');
                safeLocalStorageSet('ilham_customStampUrl', customStampUrl);
                saveToCloud(); renderAdminPanel();
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    }
}

function removeStampImage() {
    customStampUrl = "";
    safeLocalStorageSet('ilham_customStampUrl', "");
    saveToCloud().then(() => { renderAdminPanel(); alert("Stempel lunas berhasil dihapus."); });
}

async function uploadAdminSignature(e) {
    const file = e.target.files[0];
    if(file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            const img = new Image();
            img.onload = function() {
                const canvas = document.createElement('canvas');
                canvas.width = img.width; canvas.height = img.height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0);
                adminSignatureUrl = canvas.toDataURL('image/png');
                safeLocalStorageSet('ilham_adminSignatureUrl', adminSignatureUrl);
                saveToCloud(); renderAdminPanel();
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    }
}

function removeAdminSignature() {
    adminSignatureUrl = "";
    safeLocalStorageSet('ilham_adminSignatureUrl', "");
    saveToCloud().then(() => { renderAdminPanel(); alert("Tanda tangan owner berhasil dihapus."); });
}

async function uploadModelSample(e, mIndex) {
    const file = e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = function(event) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement('canvas');
            let targetW = img.width, targetH = img.height;
            const maxDim = 640;
            if(Math.max(targetW, targetH) > maxDim) {
                const sc = maxDim / Math.max(targetW, targetH);
                targetW = Math.round(targetW * sc); targetH = Math.round(targetH * sc);
            }
            canvas.width = targetW; canvas.height = targetH;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, targetW, targetH);
            // simpan gambar ASLI (PNG bila ada transparansi, selain itu JPEG agar ringan); mode transparan diterapkan saat ditampilkan
            let hasAlpha = false;
            try {
                const px = ctx.getImageData(0, 0, targetW, targetH).data;
                for (let i = 3; i < px.length; i += 4) { if (px[i] < 250) { hasAlpha = true; break; } }
            } catch(err) { hasAlpha = true; }
            bagModels[mIndex].image = hasAlpha ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', 0.88);
            saveToCloud(); renderAdminPanel(); onCustomerModelChange();
            alert("Foto produk berhasil di-upload! Atur Mode Gambar (Transparan / Gambar Asli) di kartu produk ini.");
        };
        img.src = event.target.result;
    };
    reader.readAsDataURL(file);
}

function togglePrintMethod() {
    const method = document.getElementById('print-method').value;
    const isDtf = method === 'dtf';
    document.getElementById('sablon-color-mode-box').classList.toggle('hidden', isDtf);
    document.getElementById('dtf-size-box').classList.toggle('hidden', !isDtf);
    toggleSablonColorCount();
    updateProcessedLogos();
}

function toggleSablonColorCount() {
    const method = document.getElementById('print-method').value;
    const colorCount = document.getElementById('sablon-color-count').value;
    const isTwoColors = (method === 'manual' && colorCount === '2');

    document.getElementById('logo-2-container').classList.toggle('hidden', !isTwoColors);
    document.getElementById('controls-logo-2').classList.toggle('hidden', !isTwoColors);
    document.getElementById('logo-layer-2').classList.toggle('hidden', !isTwoColors);
    
    document.getElementById('label-logo-1').textContent = isTwoColors ? "6a. Upload Logo / Desain Bagian 1 (Transparan)" : "6. Upload Logo / Desain Anda (Background Transparan)";
    updateProcessedLogos();
}

function loadCustomerLogo1(e) {
    processCustomerLogoFile(e, 1, 'logo-upload-status-1', (imgObj) => {
        rawCustomerLogoImg1 = imgObj;
        updateProcessedLogos();
    });
}

function loadCustomerLogo2(e) {
    processCustomerLogoFile(e, 2, 'logo-upload-status-2', (imgObj) => {
        rawCustomerLogoImg2 = imgObj;
        updateProcessedLogos();
    });
}

function processCustomerLogoFile(e, logoNum, statusId, callback) {
    const file = e.target.files[0];
    if(!file) return;
    const statusEl = document.getElementById(statusId);
    if(statusEl) { statusEl.textContent = "⏳ Memproses latar belakang transparan..."; statusEl.className = "text-[10px] text-amber-500 font-semibold italic"; }

    const reader = new FileReader();
    reader.onload = function(event) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement('canvas');
            let targetW = img.width, targetH = img.height;
            if(targetW > 280) { targetH = Math.round((targetH * 280) / targetW); targetW = 280; }
            canvas.width = targetW; canvas.height = targetH;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, targetW, targetH);

            const imgData = ctx.getImageData(0, 0, targetW, targetH);
            const data = imgData.data;
            const rBg = data[0], gBg = data[1], bBg = data[2];
            for (let i = 0; i < data.length; i += 4) {
                if (Math.abs(data[i] - rBg) < 40 && Math.abs(data[i+1] - gBg) < 40 && Math.abs(data[i+2] - bBg) < 40) { data[i+3] = 0; }
            }
            ctx.putImageData(imgData, 0, 0);

            const processedImg = new Image();
            processedImg.onload = function() {
                if(statusEl) { statusEl.textContent = `✅ Logo ${logoNum} berhasil di-upload (Transparan)!`; statusEl.className = "text-[10px] text-emerald-500 font-semibold italic"; }
                callback(processedImg);
            };
            processedImg.src = canvas.toDataURL('image/png');
        };
        img.src = event.target.result;
    };
    reader.readAsDataURL(file);
}

function updateProcessedLogos() {
    const method = document.getElementById('print-method').value;
    const colorCount = document.getElementById('sablon-color-count').value;
    const isTwoColors = (method === 'manual' && colorCount === '2');

    const inkHex1 = document.getElementById('ink-color-select-1').value || '#0f172a';
    const inkHex2 = document.getElementById('ink-color-select-2').value || '#dc2626';

    const select1 = document.getElementById('ink-color-select-1');
    const select2 = document.getElementById('ink-color-select-2');
    const name1 = select1 && select1.options[select1.selectedIndex] ? select1.options[select1.selectedIndex].text : 'Hitam';
    const name2 = select2 && select2.options[select2.selectedIndex] ? select2.options[select2.selectedIndex].text : 'Merah';

    const mSelect = document.getElementById('bag-model-select');
    const modelNameText = (mSelect && mSelect.value !== "" && bagModels[mSelect.value]) ? bagModels[mSelect.value].name : bagModels[0].name;

    const cleanMethodName = method === 'dtf' ? 'DTF Full Color' : (isTwoColors ? 'Sablon Manual (2 Warna)' : 'Sablon Manual (1 Warna)');
    document.getElementById('owner-method-txt').textContent = cleanMethodName;
    document.getElementById('owner-model-txt').textContent = modelNameText;

    let inkNoteText = "Keterangan Tinta: ";
    if(method === 'dtf') {
        inkNoteText += "DTF Full Color (Warna Asli Desain)";
    } else if(isTwoColors) {
        inkNoteText += `Desain 1: Tinta ${name1} | Desain 2: Tinta ${name2}`;
    } else {
        inkNoteText += `Tinta Sablon: ${name1}`;
    }
    document.getElementById('production-ink-notes').textContent = inkNoteText;

    if(rawCustomerLogoImg1) {
        const c1 = document.createElement('canvas');
        c1.width = rawCustomerLogoImg1.width; c1.height = rawCustomerLogoImg1.height;
        const ctx1 = c1.getContext('2d');
        ctx1.drawImage(rawCustomerLogoImg1, 0, 0);

        if(method === 'manual') {
            const imgData = ctx1.getImageData(0, 0, c1.width, c1.height);
            const d = imgData.data;
            const rT = parseInt(inkHex1.slice(1, 3), 16), gT = parseInt(inkHex1.slice(3, 5), 16), bT = parseInt(inkHex1.slice(5, 7), 16);
            for (let i = 0; i < d.length; i += 4) { if (d[i + 3] > 15) { d[i] = rT; d[i + 1] = gT; d[i + 2] = bT; } }
            ctx1.putImageData(imgData, 0, 0);
        }
        document.getElementById('preview-logo-img-1').src = c1.toDataURL('image/png');
    }

    if(rawCustomerLogoImg2 && isTwoColors) {
        const c2 = document.createElement('canvas');
        c2.width = rawCustomerLogoImg2.width; c2.height = rawCustomerLogoImg2.height;
        const ctx2 = c2.getContext('2d');
        ctx2.drawImage(rawCustomerLogoImg2, 0, 0);

        if(method === 'manual') {
            const imgData = ctx2.getImageData(0, 0, c2.width, c2.height);
            const d = imgData.data;
            const rT = parseInt(inkHex2.slice(1, 3), 16), gT = parseInt(inkHex2.slice(3, 5), 16), bT = parseInt(inkHex2.slice(5, 7), 16);
            for (let i = 0; i < d.length; i += 4) { if (d[i + 3] > 15) { d[i] = rT; d[i + 1] = gT; d[i + 2] = bT; } }
            ctx2.putImageData(imgData, 0, 0);
        }
        document.getElementById('preview-logo-img-2').src = c2.toDataURL('image/png');
    }

    renderOwnerHdProductionBox(method, isTwoColors);
}

function renderOwnerHdProductionBox(method, isTwoColors) {
    const canvas = document.getElementById('owner-hd-canvas');
    const placeholderEl = document.getElementById('owner-placeholder-text');

    if(!rawCustomerLogoImg1) {
        if(placeholderEl) placeholderEl.style.display = 'block';
        if(canvas) canvas.style.display = 'none';
        return;
    }
    if(placeholderEl) placeholderEl.style.display = 'none';
    if(canvas) canvas.style.display = 'block';

    canvas.width = 1200; 
    canvas.height = 800;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if(rawCustomerLogoImg1) {
        ctx.drawImage(rawCustomerLogoImg1, 80, 80, 500, 600);
    }
    if(rawCustomerLogoImg2 && isTwoColors) {
        ctx.drawImage(rawCustomerLogoImg2, 620, 80, 500, 600);
    }

    if(method === 'manual') {
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const d = imgData.data;
        for (let i = 0; i < d.length; i += 4) {
            if (d[i] < 240 || d[i+1] < 240 || d[i+2] < 240) {
                if (d[i + 3] > 20) {
                    d[i] = 0; d[i + 1] = 0; d[i + 2] = 0; d[i + 3] = 255;
                }
            } else {
                d[i] = 255; d[i + 1] = 255; d[i + 2] = 255; d[i + 3] = 255;
            }
        }
        ctx.putImageData(imgData, 0, 0);
    }
}

function onCustomerModelChange() { 
    updateCustomerSizesDropdown(); 
    applyProductKindUI();
    if(getProductKind(getCurrentModel()?.name) === 'tas') { updateBagCanvas(); updateProcessedLogos(); }
    updateLivePricePreview(); 
}

// ==========================================
// JENIS PRODUK: tas (sablon/DTF) vs kartu nama vs nota
// Kartu nama & nota: tanpa pilihan warna tinta/upload logo, cukup desain asli produk.
// Nota: pilihan lembar ply, warna kertas tiap lembar, dan size nota.
// ==========================================
function getProductKind(modelName) {
    const m = (typeof bagModels !== 'undefined' ? bagModels : []).find(x => x.name === modelName);
    if (m && (m.kind === 'tas' || m.kind === 'nota' || m.kind === 'kartu')) return m.kind;   // diatur admin
    const n = String(modelName || '').toLowerCase();
    if (/nota/.test(n)) return 'nota';
    if (/kartu/.test(n)) return 'kartu';
    return 'tas';
}

// Mode gambar produk: 'transparent' (latar dihapus, seperti model tas) atau 'original' (gambar asli, tidak diubah)
function getImageMode(model) {
    if (model && (model.imageMode === 'transparent' || model.imageMode === 'original')) return model.imageMode;
    return getProductKind(model && model.name) === 'tas' ? 'transparent' : 'original';
}

// Hapus latar belakang yang tersambung ke tepi gambar (flood fill) -> bagian putih di dalam produk tetap utuh
function removeImageBackground(img, maxDim) {
    maxDim = maxDim || 700;
    let w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
    const sc = Math.min(1, maxDim / Math.max(w, h));
    w = Math.max(1, Math.round(w * sc)); h = Math.max(1, Math.round(h * sc));
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const x = c.getContext('2d');
    x.drawImage(img, 0, 0, w, h);
    let data;
    try { data = x.getImageData(0, 0, w, h); } catch (e) { return c; }
    const d = data.data;
    const aTL = d[3], aTR = d[(w - 1) * 4 + 3], aBL = d[(h - 1) * w * 4 + 3], aBR = d[(h * w - 1) * 4 + 3];
    if (aTL < 40 && aTR < 40 && aBL < 40 && aBR < 40) return c;     // sudah transparan
    const r = d[0], g = d[1], b = d[2], tol = 48;
    const match = (p) => { const i = p * 4; return d[i + 3] > 0 && Math.abs(d[i] - r) < tol && Math.abs(d[i + 1] - g) < tol && Math.abs(d[i + 2] - b) < tol; };
    const seen = new Uint8Array(w * h);
    const stack = new Int32Array(w * h);
    let sp = 0;
    const push = (p) => { if (!seen[p] && match(p)) { seen[p] = 1; stack[sp++] = p; } };
    for (let px = 0; px < w; px++) { push(px); push((h - 1) * w + px); }
    for (let py = 0; py < h; py++) { push(py * w); push(py * w + w - 1); }
    while (sp > 0) {
        const p = stack[--sp];
        d[p * 4 + 3] = 0;
        const px = p % w, py = (p - px) / w;
        if (px > 0) push(p - 1);
        if (px < w - 1) push(p + 1);
        if (py > 0) push(p - w);
        if (py < h - 1) push(p + w);
    }
    x.putImageData(data, 0, 0);
    return c;
}

let _origImgToken = 0;
function showProductOriginalImage(model) {
    const el = document.getElementById('product-original-img');
    if (!el) return;
    const token = ++_origImgToken;
    const src = (model && model.image) || placeholderImg(model ? model.name : 'Produk');
    if (getImageMode(model) !== 'transparent') { el.src = src; return; }     // gambar asli: tidak diubah
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => { if (token !== _origImgToken) return; try { el.src = removeImageBackground(img).toDataURL('image/png'); } catch (e) { el.src = src; } };
    img.onerror = () => { if (token === _origImgToken) el.src = src; };
    img.src = src;
}

function getCurrentModel() {
    const sel = document.getElementById('bag-model-select');
    return bagModels[sel ? (sel.value || 0) : 0] || bagModels[0];
}

function applyProductKindUI() {
    const model = getCurrentModel();
    const kind = getProductKind(model && model.name);
    const isTas = kind === 'tas';
    const setHidden = (id, hide) => document.getElementById(id)?.classList.toggle('hidden', hide);

    const imgMode = getImageMode(model);
    ['box-print-method', 'box-logo-upload-1', 'control-panel-box', 'box-production-view', 'lock-position-btn'].forEach(id => setHidden(id, !isTas));
    setHidden('box-fabric-color', !(isTas && imgMode === 'transparent'));   // warna kain hanya relevan bila gambar dibuat transparan
    if (!isTas) ['sablon-color-mode-box', 'logo-2-container', 'controls-logo-2', 'dtf-size-box', 'logo-layer-1', 'logo-layer-2', 'bag-preview-canvas'].forEach(id => setHidden(id, true));
    setHidden('product-original-img', isTas);
    document.querySelectorAll && Array.from(document.querySelectorAll('.web-watermark')).forEach(el => el.classList.toggle('hidden', !isTas));
    setHidden('nota-options-box', kind !== 'nota');

    if (!isTas) showProductOriginalImage(model);
    const t = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    t('mockup-title-text', isTas ? 'Box 1: Preview Mockup Tas' : 'Preview Produk');
    t('label-model-title', isTas ? '1. Pilih Model Tas Spunbond' : '1. Pilih Produk');
    t('label-size-title', kind === 'nota' ? '2. Pilih Size Nota' : (isTas ? '2. Pilih Ukuran Tas (Size)' : '2. Pilih Ukuran / Paket'));

    if (isTas && window._lastProductKind !== 'tas') {
        setHidden('bag-preview-canvas', false);
        setHidden('logo-layer-1', false);
        togglePrintMethod();     // kembalikan tampilan sablon/DTF sesuai pilihan metode
    }
    window._lastProductKind = kind;
    if (kind === 'nota') renderNotaOptions();
}

// ----- Admin: jenis produk & mode gambar per produk -----
function updateModelKind(mIndex) {
    const sel = document.getElementById('edit-model-kind-' + mIndex);
    if (!sel || !bagModels[mIndex]) return;
    bagModels[mIndex].kind = sel.value;
    saveToCloud(); renderAdminPanel(); onCustomerModelChange();
}

function updateModelImageMode(mIndex) {
    const sel = document.getElementById('edit-model-imgmode-' + mIndex);
    if (!sel || !bagModels[mIndex]) return;
    bagModels[mIndex].imageMode = sel.value;
    saveToCloud(); renderAdminPanel(); onCustomerModelChange();
}

function renderNotaOptions() {
    const plySel = document.getElementById('nota-ply-select');
    if (!plySel) return;
    const prev = plySel.value;
    plySel.innerHTML = notaPlyOptions.map((o, i) => `<option value="${i}">${escapeHtml(o.name)}${o.extra > 0 ? ' (+Rp ' + o.extra.toLocaleString('id-ID') + '/pcs)' : ''}</option>`).join('');
    if (prev !== '' && notaPlyOptions[parseInt(prev)]) plySel.value = prev;
    renderNotaPaperSelects();
}

function renderNotaPaperSelects() {
    const box = document.getElementById('nota-paper-colors');
    if (!box) return;
    const ply = notaPlyOptions[parseInt(document.getElementById('nota-ply-select')?.value || 0)] || notaPlyOptions[0] || { sheets: 2 };
    const sheets = Math.max(1, ply.sheets || 2);
    const prevVals = [];
    for (let i = 1; i <= sheets; i++) prevVals.push(document.getElementById('nota-paper-' + i)?.value || '');
    let html = '';
    for (let i = 1; i <= sheets; i++) {
        const def = notaPaperColors[(i - 1) % notaPaperColors.length];
        const cur = prevVals[i - 1] && notaPaperColors.includes(prevVals[i - 1]) ? prevVals[i - 1] : def;
        html += `<div><label class="block text-[11px] font-semibold text-slate-500 mb-1">Lembar ${i}${i === 1 ? ' (paling atas)' : ''}</label>
            <select id="nota-paper-${i}" onchange="onNotaOptionChange()" class="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-xs font-medium outline-none">
            ${notaPaperColors.map(c => `<option value="${escapeHtml(c)}" ${c === cur ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}</select></div>`;
    }
    box.innerHTML = html;
}

function onNotaOptionChange() {
    renderNotaPaperSelects();
    updateLivePricePreview();
}

function getNotaSelection() {
    const idx = parseInt(document.getElementById('nota-ply-select')?.value || 0) || 0;
    const ply = notaPlyOptions[idx] || notaPlyOptions[0] || { name: '2 Ply', sheets: 2, extra: 0 };
    const colors = [];
    for (let i = 1; i <= Math.max(1, ply.sheets || 2); i++) colors.push(document.getElementById('nota-paper-' + i)?.value || notaPaperColors[(i - 1) % notaPaperColors.length]);
    return { ply, colors };
}

// teks pilihan untuk item non-tas (dipakai keranjang, invoice, WhatsApp)
function itemMethodText(item) {
    return String(item.method || '').replace(/^Desain Asli$/i, '').trim();
}

function describeItemOptions(item) {
    const kind = item.kind || getProductKind(item.model);
    if (kind === 'tas') return null;
    if (kind === 'nota') return { method: item.method || '', note: item.inkNote || '' };
    return { method: item.method || '', note: '' };
}

function onCustomerSizeSelect() { 
    updateSizeLabel(); 
    updateLivePricePreview(); 
}

// ==========================================
// FUNGSI HITUNG TOTAL BERAT PESANAN & RAJA ONGKIR
// ==========================================
function calculateTotalCartWeight() {
    let totalWeightGrams = 0;
    cartItems.forEach(item => {
        let foundModel = bagModels.find(m => m.name === item.model);
        let foundSize = foundModel ? foundModel.sizes.find(s => s.name === item.size) : null;
        let weightPerPcs = foundSize && foundSize.weight ? foundSize.weight : 40;
        totalWeightGrams += (weightPerPcs * item.qty);
    });
    return totalWeightGrams;
}

async function checkRealtimeShippingCost(destinationCityId, courierCode = "jne") {
    const totalWeight = calculateTotalCartWeight();
    if (totalWeight <= 0) return 0;

    try {
        const response = await fetch('https://api.rajaongkir.com/starter/cost', {
            method: 'POST',
            headers: {
                'key': rajaOngkirApiKey,
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams({
                origin: originCityId,          // Kota asal dinamis dari admin
                destination: destinationCityId, // Kota tujuan pelanggan
                weight: totalWeight,            // Berat total gram dari keranjang
                courier: courierCode            // jne, jnt, sicepat, dll
            })
        });

        const result = await response.json();
        if (result && result.rajaongkir && result.rajaongkir.results && result.rajaongkir.results.length > 0) {
            const costs = result.rajaongkir.results[0].costs;
            if (costs && costs.length > 0) {
                return costs[0].cost[0].value;
            }
        }
    } catch (e) {
        console.error("Gagal mengambil data ongkir Raja Ongkir:", e);
    }
    return 0;
}

// Hitung ulang ongkir bila kota tujuan sudah terdeteksi (dipanggil saat isi keranjang berubah)
let shippingRefreshTimer = null;
function refreshShipping() {
    clearTimeout(shippingRefreshTimer);
    shippingRefreshTimer = setTimeout(async () => {
        const destId = document.getElementById('destination-city-id')?.value;
        if (destId && cartItems.length > 0) {
            selectedShippingCost = await checkRealtimeShippingCost(destId, "jne");
            selectedCourierName = "JNE";
        } else if (cartItems.length === 0) {
            selectedShippingCost = 0;
        }
        updateCartTotals();
    }, 400);
}

function updateLivePricePreview() {
    const unitPrice = calculateItemPrice();
    const qtyInput = document.getElementById('item-qty');
    const qty = qtyInput ? (parseInt(qtyInput.value) || 1) : 1;
    const subtotal = unitPrice * qty;
    
    let priceLabel = document.getElementById('live-unit-price-label');
    if (!priceLabel) {
        const qtyContainer = document.getElementById('item-qty')?.closest('div')?.parentElement;
        if (qtyContainer) {
            const priceBox = document.createElement('div');
            priceBox.className = "bg-emerald-50 border border-emerald-200 p-3 rounded-xl flex items-center justify-between text-xs font-semibold text-slate-800 my-2";
            priceBox.innerHTML = `<span>Estimasi Harga Satuan:</span> <span id="live-unit-price-label" class="text-emerald-700 font-extrabold text-sm">Rp 0 /pcs</span>`;
            qtyContainer.parentNode.insertBefore(priceBox, qtyContainer);
            priceLabel = document.getElementById('live-unit-price-label');
        }
    }
    
    if(priceLabel) {
        const selModel = bagModels[document.getElementById('bag-model-select')?.value || 0] || bagModels[0];
        const eligibleModel = !!(selModel && isCustomerDiscountEligible(selModel.name));
        const disc = !eligibleModel ? 0 : (qty >= 1000 ? unitPrice * 0.10 : Math.min(getCustomerDiscountPerPcs(), unitPrice));
        if(disc > 0) {
            priceLabel.innerHTML = `<s class="text-slate-400 font-normal">Rp ${unitPrice.toLocaleString('id-ID')}</s> Rp ${Math.round(unitPrice - disc).toLocaleString('id-ID')} /pcs <span class="text-[10px] text-amber-700 font-semibold">(${qty >= 1000 ? 'diskon 10%' : 'hemat Rp ' + Math.round(disc).toLocaleString('id-ID') + '/pcs'} • Total: Rp ${Math.round((unitPrice - disc) * qty).toLocaleString('id-ID')})</span>`;
        } else {
            priceLabel.textContent = `Rp ${unitPrice.toLocaleString('id-ID')} /pcs (Total: Rp ${subtotal.toLocaleString('id-ID')})`;
        }
    }
}

let _bagCanvasToken = 0;
function updateBagCanvas() {
    const currentModel = getCurrentModel();
    const canvas = document.getElementById('bag-preview-canvas');
    if(!canvas || !currentModel) return;
    const ctx = canvas.getContext('2d');
    const mode = getImageMode(currentModel);
    const token = ++_bagCanvasToken;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = function() {
        if (token !== _bagCanvasToken) return;
        // transparan: latar dihapus (seperti model tas); gambar asli: dipakai apa adanya
        const source = (mode === 'transparent') ? removeImageBackground(img) : img;
        const sw = source.naturalWidth || source.width, sh = source.naturalHeight || source.height;
        canvas.width = sw; canvas.height = sh;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = sw; tempCanvas.height = sh;
        const tCtx = tempCanvas.getContext('2d');
        tCtx.drawImage(source, 0, 0);

        if (mode === 'transparent') {
            try {
                const bagData = tCtx.getImageData(0, 0, tempCanvas.width, tempCanvas.height);
                const d = bagData.data;
                const rTint = parseInt(activeBagTint.slice(1, 3), 16);
                const gTint = parseInt(activeBagTint.slice(3, 5), 16);
                const bTint = parseInt(activeBagTint.slice(5, 7), 16);
                for (let i = 0; i < d.length; i += 4) {
                    if (d[i+3] > 15 && activeBagTint !== '#ffffff') {
                        d[i]   = Math.round((d[i] * 0.2) + (rTint * 0.8));
                        d[i+1] = Math.round((d[i+1] * 0.2) + (gTint * 0.8));
                        d[i+2] = Math.round((d[i+2] * 0.2) + (bTint * 0.8));
                    }
                }
                tCtx.putImageData(bagData, 0, 0);
            } catch(e) {}
        }
        ctx.drawImage(tempCanvas, 0, 0);
    };
    img.src = currentModel.image;
}

function adjustLogoTransform() {
    if(isLogoLocked) return;
    const s1 = document.getElementById('logo-scale-1').value;
    const r1 = document.getElementById('logo-rotate-1').value;
    const x1 = document.getElementById('logo-pos-x-1').value;
    const y1 = document.getElementById('logo-pos-y-1').value;
    document.getElementById('scale-val-1').textContent = s1;
    document.getElementById('rotate-val-1').textContent = r1;
    document.getElementById('logo-layer-1').style.transform = `translate(${x1}px, ${y1}px) scale(${s1 / 100}) rotate(${r1}deg)`;

    const s2 = document.getElementById('logo-scale-2').value;
    const r2 = document.getElementById('logo-rotate-2').value;
    const x2 = document.getElementById('logo-pos-x-2').value;
    const y2 = document.getElementById('logo-pos-y-2').value;
    document.getElementById('scale-val-2').textContent = s2;
    document.getElementById('rotate-val-2').textContent = r2;
    document.getElementById('logo-layer-2').style.transform = `translate(${x2}px, ${y2}px) scale(${s2 / 100}) rotate(${r2}deg)`;
}

function calculateItemPrice() {
    const mIndex = document.getElementById('bag-model-select').value || 0;
    const sizeName = document.getElementById('bag-size-select').value;
    const currentModel = bagModels[mIndex] || bagModels[0];
    
    let basePrice = 1400;
    const found = currentModel.sizes?.find(s => s.name === sizeName);
    if(found) basePrice = found.price;

    let unitPrice = basePrice;
    const kind = getProductKind(currentModel.name);
    if(kind !== 'tas') {   // kartu nama & nota: harga ukuran (+ tambahan ply untuk nota), tanpa biaya cetak tas
        if(kind === 'nota') unitPrice += (getNotaSelection().ply.extra || 0);
        return unitPrice;
    }
    const method = document.getElementById('print-method').value;
    if(method === 'dtf') {
        const dtfPrice = parseInt(document.getElementById('dtf-size-select').value) || 2000;
        unitPrice += dtfPrice;
    } else if(method === 'manual' && document.getElementById('sablon-color-count').value === '2') {
        unitPrice += extraColorPrice;
    }
    return unitPrice;
}

async function addItemToCart() {
    const mIndex = document.getElementById('bag-model-select').value || 0;
    const currentModel = bagModels[mIndex] || bagModels[0];
    const kind = getProductKind(currentModel.name);
    if(kind === 'tas' && !rawCustomerLogoImg1) return alert("Silakan upload minimal Logo / Desain Utama terlebih dahulu!");

    const sizeName = document.getElementById('bag-size-select').value;
    const qty = parseInt(document.getElementById('item-qty').value) || 500;
    const method = document.getElementById('print-method').value;
    const colorCount = document.getElementById('sablon-color-count').value;
    
    let printMethodName = 'Sablon Manual (1 Warna)';
    if(method === 'dtf') printMethodName = 'DTF Full Color';
    else if(colorCount === '2') printMethodName = 'Sablon Manual (2 Warna)';

    const unitPrice = calculateItemPrice();

    let mockupBase64 = "";
    try {
        const element = document.getElementById('capture-mockup');
        const canvas = await html2canvas(element, { scale: 0.7, useCORS: true, backgroundColor: '#ffffff' });
        mockupBase64 = canvas.toDataURL('image/jpeg', 0.5);
    } catch(e) { console.log("Mockup capture error:", e); }

    const hdCanvas = document.getElementById('owner-hd-canvas');
    const cleanLogoDataUrl = (kind === 'tas' && hdCanvas) ? hdCanvas.toDataURL('image/png') : "";

    let colorVal = activeColorName, methodVal = printMethodName, inkNoteVal = document.getElementById('production-ink-notes').textContent;
    let extra = {};
    if(kind === 'tas' && getImageMode(currentModel) === 'original') colorVal = '-';   // gambar asli: tanpa warna kain
    if(kind === 'kartu') {
        colorVal = '-'; methodVal = ''; inkNoteVal = '';
    } else if(kind === 'nota') {
        const sel = getNotaSelection();
        colorVal = '-'; methodVal = sel.ply.name;
        inkNoteVal = 'Warna kertas: ' + sel.colors.map((c, i) => `Lembar ${i + 1} ${c}`).join(', ');
        extra = { notaPly: sel.ply.name, notaPaper: sel.colors };
    }

    cartItems.push({
        kind,
        model: currentModel.name,
        size: sizeName,
        color: colorVal,
        method: methodVal,
        qty: qty,
        unitPrice: unitPrice,
        subtotal: unitPrice * qty,
        mockupImg: mockupBase64,
        cleanLogo: cleanLogoDataUrl,
        inkNote: inkNoteVal,
        ...extra
    });

    renderCartItems();
    refreshShipping();
    alert("Item berhasil dimasukkan ke keranjang pesanan!");
}

function renderCartItems() {
    const container = document.getElementById('cart-items-container');
    const countEl = document.getElementById('cart-count');
    if(!container) return;
    countEl.textContent = cartItems.length;
    container.innerHTML = '';

    if(cartItems.length === 0) {
        container.innerHTML = '<p class="text-xs text-slate-400 text-center py-4">Belum ada item ditambahkan ke keranjang pesanan.</p>';
        updateCartTotals();
        return;
    }

    const cartFin = computeCartFinancials();
    cartItems.forEach((item, index) => {
        const dt = cartFin.itemDetails[index];
        const priceLine = dt.discountPerPcs > 0
            ? `${item.qty} Pcs x <s class="text-slate-400 font-normal">Rp ${item.unitPrice.toLocaleString('id-ID')}</s> <b>Rp ${Math.round(dt.unitFinal).toLocaleString('id-ID')}</b> = Rp ${Math.round(dt.subtotalFinal).toLocaleString('id-ID')}`
            : `${item.qty} Pcs x Rp ${item.unitPrice.toLocaleString('id-ID')} = Rp ${item.subtotal.toLocaleString('id-ID')}`;
        container.innerHTML += `
            <div class="bg-slate-50 p-2.5 rounded-xl border border-slate-200 flex items-center justify-between text-xs gap-2">
                <div class="flex items-center gap-2.5 overflow-hidden">
                    <img src="${item.mockupImg || placeholderImg('?',50,50)}" class="w-12 h-12 object-contain rounded border bg-white flex-shrink-0">
                    <div class="truncate">
                        <div class="font-bold text-slate-800 truncate">${item.model} (${item.size})</div>
                        ${(() => { const ik = item.kind || getProductKind(item.model); const t = ik === 'tas' ? ((item.color && item.color !== '-') ? `Warna: ${item.color} | ${item.method}` : item.method) : itemMethodText(item); return t ? `<div class="text-[11px] text-slate-500">${t}</div>` : ''; })()}
                        <div class="text-[10px] text-amber-700">${item.inkNote || ''}</div>
                        <div class="text-[11px] font-semibold text-emerald-700">${priceLine}</div>
                    </div>
                </div>
                <button type="button" onclick="removeCartItem(${index})" class="text-rose-600 font-bold p-2 cursor-pointer flex-shrink-0">🗑️</button>
            </div>`;
    });
    updateCartTotals();
}

function removeCartItem(index) { cartItems.splice(index, 1); renderCartItems(); refreshShipping(); }
function clearCart() { if(confirm("Kosongkan keranjang pesanan?")) { cartItems = []; renderCartItems(); refreshShipping(); } }

// ==========================================
// PENGATURAN DISKON EVENT ADMIN & KELOLA TOTAL
// ==========================================
function updateAdminEventDiscount(val) {
    currentAdminEventDiscount = parseInt(val) || 0;
    safeLocalStorageSet('ilham_adminEventDiscount', currentAdminEventDiscount);
    updateCartTotals();
    saveToCloud();
}

let selectedShippingCost = 0;
let selectedCourierName = "J&T Express";


// Wilayah pengiriman ditentukan otomatis dari alamat profil (elemen #shipping-region tidak ada di HTML)
function getShippingRegion() {
    const sel = document.getElementById('shipping-region');
    if (sel && sel.value) return sel.value;
    const addr = ((customerProfile && customerProfile.address) || '').toLowerCase();
    const jabodetabek = ['jakarta', 'bogor', 'depok', 'tangerang', 'bekasi', 'jabodetabek', 'bsd', 'ciputat', 'serpong', 'cikarang', 'cibubur'];
    return jabodetabek.some(k => addr.includes(k)) ? 'jabodetabek' : 'luar';
}


// Format tanggal tanpa jam (jam dibuang agar tidak menumpuk di invoice)
function formatDateOnly(str) {
    if(!str) return '';
    return String(str).replace(/[,\s]*\d{1,2}[.:]\d{2}([.:]\d{2})?\s*(WIB|WITA|WIT)?\s*$/i, '').trim();
}
function todayDateOnly() {
    return new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}


// ==========================================
// DISKON KHUSUS PELANGGAN (Rp per pcs, hanya tas spunbond)
// ==========================================
function isCustomerDiscountEligible(modelName) {
    const m = (typeof bagModels !== 'undefined' ? bagModels : []).find(x => x.name === modelName);
    if (m && m.noCustomerDiscount === true) return false;
    if (m && (m.kind === 'nota' || m.kind === 'kartu')) return false;
    if (m && m.kind === 'tas') return true;
    const n = String(modelName || '').toLowerCase();
    if (/kartu|nota|stiker|sticker|brosur|banner/.test(n)) return false;   // produk non-tas tidak kena diskon
    return /\btas\b/.test(n);
}

function getCustomerDiscountPerPcs() {
    if (!customerProfile || !customerProfile.wa) return 0;           // belum jadi pelanggan terdaftar
    let rate = Number(customerDiscountPerPcs) || 0;
    // customer baru lewat link referral: belum ada PO lunas -> pakai tarif customer baru bila lebih besar
    const isNewReferred = !!customerProfile.referredBy && (typeof myAffiliate !== 'undefined') && myAffiliate && (myAffiliate.paidOrders || 0) === 0;
    if (isNewReferred) rate = Math.max(rate, Number(newCustomerDiscountPerPcs) || 0);
    return Math.max(0, rate);
}

// Gambar harga dicoret (harga normal) + harga setelah diskon di PDF
function drawStrikePrice(pdf, x, y, original, final) {
    const fmt = (n) => "Rp " + Math.round(n).toLocaleString('id-ID');
    if (!(final < original)) { pdf.text(fmt(final), x, y); return; }
    const size = pdf.getFontSize();
    pdf.setFontSize(Math.max(6.5, size - 1.5));
    pdf.setTextColor(130, 130, 130);
    pdf.text(fmt(original), x, y);
    const w = pdf.getTextWidth(fmt(original));
    let prevDraw = null; try { prevDraw = pdf.getDrawColor(); } catch (e) {}
    pdf.setDrawColor(130, 130, 130);
    pdf.setLineWidth(0.2);
    pdf.line(x, y - 0.9, x + w, y - 0.9);
    if (prevDraw) { try { pdf.setDrawColor(prevDraw); } catch (e) {} }
    pdf.setFontSize(size);
    pdf.setTextColor(15, 23, 42);
    pdf.text(fmt(final), x, y + 4.2);
}

// Satu sumber hitungan total (dipakai keranjang, invoice customer, dan simpan PO)
function computeCartFinancials() {
    let totalQty = 0, totalWeightGrams = 0, grandSubtotalOriginal = 0, grandSubtotal = 0, eligibleQty = 0;
    cartItems.forEach(item => {
        totalQty += item.qty;
        grandSubtotalOriginal += item.subtotal;
        if (isCustomerDiscountEligible(item.model)) eligibleQty += item.qty;
        const modelObj = bagModels.find(m => m.name === item.model);
        const sizeObj = modelObj?.sizes?.find(s => s.name === item.size);
        totalWeightGrams += ((sizeObj?.weight || 40) * item.qty);
    });

    // Aturan diskon (TIDAK ditumpuk): tas >= 1.000 pcs -> diskon 10%; di bawah itu -> potongan Rp per pcs
    const custRate = getCustomerDiscountPerPcs();
    const mode = eligibleQty >= 1000 ? 'qty10' : (custRate > 0 ? 'rate' : 'none');
    let customerDiscountTotal = 0;
    const itemDetails = cartItems.map(item => {
        const eligible = isCustomerDiscountEligible(item.model);
        let disc = 0;
        if (eligible && mode === 'qty10') disc = item.unitPrice * 0.10;
        else if (eligible && mode === 'rate') disc = Math.min(custRate, item.unitPrice);
        const unitFinal = item.unitPrice - disc;
        const subtotalFinal = unitFinal * item.qty;
        grandSubtotal += subtotalFinal;
        customerDiscountTotal += disc * item.qty;
        return { discountPerPcs: disc, unitFinal, subtotalOriginal: item.subtotal, subtotalFinal };
    });
    const discountLabel = mode === 'qty10' ? 'Diskon Pesanan Besar (10%)'
        : (mode === 'rate' ? `Diskon Khusus Pelanggan (Rp ${custRate.toLocaleString('id-ID')}/pcs)` : '');
    const qtyDiscount = mode === 'qty10' ? customerDiscountTotal : 0;

    const totalDiscount = Math.min(currentAdminEventDiscount || 0, grandSubtotal);   // diskon event admin (flat)
    const afterDisc = grandSubtotal - totalDiscount;
    const rawVoucher = (typeof getVoucherDiscountForCart === 'function') ? getVoucherDiscountForCart() : 0;
    const voucherDiscount = Math.max(0, Math.floor(Math.min(rawVoucher, afterDisc)));   // saldo voucher (Rp), tidak melebihi nilai barang
    const netGoods = afterDisc - voucherDiscount;           // nilai barang setelah semua diskon (dasar komisi afiliasi)
    const region = getShippingRegion();
    const grandTotal = netGoods + selectedShippingCost;
    const dpVal = region === 'luar' ? grandTotal * 0.50 : 0;
    return { tasQty: eligibleQty, itemDetails, mode, discountLabel, grandSubtotalOriginal, customerDiscountTotal, totalQty, grandSubtotal, totalWeightGrams, qtyDiscount, totalDiscount, voucherDiscount, netGoods, region, grandTotal, dpVal };
}

async function updateCartTotals() {
    const { totalQty, totalWeightGrams, totalDiscount, voucherDiscount, customerDiscountTotal, discountLabel, region, grandTotal, dpVal } = computeCartFinancials();

    const totalQtyEl = document.getElementById('display-total-qty');
    if(totalQtyEl) totalQtyEl.textContent = totalQty.toLocaleString('id-ID') + " Pcs (" + totalWeightGrams + " gram)";
    
    if(customerDiscountTotal > 0) {
        document.getElementById('customer-discount-row')?.classList.remove('hidden');
        const cdl = document.getElementById('customer-discount-label');
        if(cdl) cdl.textContent = discountLabel + ':';
        const cdv = document.getElementById('display-customer-discount-val');
        if(cdv) cdv.textContent = "- Rp " + Math.round(customerDiscountTotal).toLocaleString('id-ID');
    } else {
        document.getElementById('customer-discount-row')?.classList.add('hidden');
    }

    if(totalDiscount > 0) {
        document.getElementById('discount-row')?.classList.remove('hidden');
        const discValEl = document.getElementById('display-discount-val');
        if(discValEl) discValEl.textContent = "- Rp " + Math.round(totalDiscount).toLocaleString('id-ID');
    } else { 
        document.getElementById('discount-row')?.classList.add('hidden'); 
    }

    if(voucherDiscount > 0) {
        document.getElementById('voucher-row')?.classList.remove('hidden');
        const vEl = document.getElementById('display-voucher-val');
        if(vEl) vEl.textContent = "- Rp " + Math.round(voucherDiscount).toLocaleString('id-ID');
    } else {
        document.getElementById('voucher-row')?.classList.add('hidden');
    }

    let ongkirRow = document.getElementById('cart-ongkir-row');
    if(!ongkirRow) {
        const totalRow = document.getElementById('display-total-price')?.closest('div')?.parentElement;
        if(totalRow) {
            const div = document.createElement('div');
            div.id = 'cart-ongkir-row';
            div.className = "flex justify-between text-xs text-slate-600 my-1";
            div.innerHTML = `<span>Ongkos Kirim (${selectedCourierName}):</span> <span id="display-ongkir-val" class="font-bold text-slate-800">Rp ${selectedShippingCost.toLocaleString('id-ID')}</span>`;
            totalRow.insertBefore(div, totalRow.firstChild);
        }
    } else {
        const ongkirValEl = document.getElementById('display-ongkir-val');
        if(ongkirValEl) ongkirValEl.textContent = `Rp ${selectedShippingCost.toLocaleString('id-ID')}`;
    }

    if(region === 'luar') {
        document.getElementById('dp-row')?.classList.remove('hidden');
        const dpValEl = document.getElementById('display-dp-val');
        if(dpValEl) dpValEl.textContent = "Rp " + Math.round(dpVal).toLocaleString('id-ID') + " (50%)";
    } else { 
        document.getElementById('dp-row')?.classList.add('hidden'); 
    }

    const totalPriceEl = document.getElementById('display-total-price');
    if(totalPriceEl) totalPriceEl.textContent = "Rp " + Math.round(grandTotal).toLocaleString('id-ID');
}

function toggleAdminPanel() { 
    const adminView = document.getElementById('admin-view');
    if(adminView) adminView.classList.toggle('hidden'); 
    if(adminView && !adminView.classList.contains('hidden') && typeof loadAffiliateAdmin === 'function') loadAffiliateAdmin();
}

function requestAdminLogin() {
    const pass = prompt("Masukkan kata sandi admin:");
    if (pass === null) return;
    if (pass === pdfPassword) openAdminPanel();
    else alert("Kata sandi salah!");
}

function applyCloudData(data) {
    if (window.isManualUpdating) return;
    isSyncingFromCloud = true;
    
    if(data.bagModels && data.bagModels.length > 0) {  
        bagModels = data.bagModels.map((m, idx) => {
            const localModel = bagModels[idx];
            return {
                name: m.name,
                image: (m.image && !isPlaceholderImg(m.image)) ? m.image : (localModel ? localModel.image : placeholderImg("Tas")),
                sizes: m.sizes ? m.sizes.map((s, sIdx) => {
                    const localSize = localModel && localModel.sizes ? localModel.sizes[sIdx] : null;
                    return {
                        name: s.name,
                        price: s.price,
                        weight: s.weight !== undefined ? s.weight : (localSize ? localSize.weight : 40), 
                        note: s.note || (localSize ? localSize.note : "")
                    };
                }) : (localModel ? localModel.sizes : [])
            };
        });
    }

    if(data.bankAccounts) bankAccounts = data.bankAccounts;
    if(data.bagColors) bagColors = data.bagColors;
    if(data.inkColors) inkColors = data.inkColors;
    if(data.dtfOptions) dtfOptions = data.dtfOptions;
    
    if(data.knowledgeFaq && Array.isArray(data.knowledgeFaq) && typeof knowledgeFaq !== 'undefined') {
        knowledgeFaq = data.knowledgeFaq;
        safeLocalStorageSet('ilham_knowledgeFaq', JSON.stringify(knowledgeFaq));
    }

    if(data.blockedWords && typeof blockedWords !== 'undefined') blockedWords = data.blockedWords;
    if(data.unansweredLogs && typeof unansweredLogs !== 'undefined') unansweredLogs = data.unansweredLogs;
    
    if(data.extraColorPrice !== undefined) {
        extraColorPrice = data.extraColorPrice;
        safeLocalStorageSet('ilham_extraColorPrice', extraColorPrice);
    }
    if(data.currentAdminEventDiscount !== undefined) {
        currentAdminEventDiscount = data.currentAdminEventDiscount;
        safeLocalStorageSet('ilham_adminEventDiscount', currentAdminEventDiscount);
    }

    if(data.affiliateCommissionPct !== undefined) {
        affiliateCommissionPct = Number(data.affiliateCommissionPct) || 0;
        safeLocalStorageSet('ilham_affCommPct', affiliateCommissionPct);
    }
    if(data.affiliateVoucherPct !== undefined) {
        affiliateVoucherPct = Number(data.affiliateVoucherPct) || 0;
        safeLocalStorageSet('ilham_affVoucherPct', affiliateVoucherPct);
    }
    if(data.voucherMinTasQty !== undefined) {
        voucherMinTasQty = parseInt(data.voucherMinTasQty) || 0;
        safeLocalStorageSet('ilham_voucherMinQty', voucherMinTasQty);
    }
    if(typeof syncAffiliateAdminInputs === 'function') syncAffiliateAdminInputs();
    if(typeof renderAffiliateCard === 'function') renderAffiliateCard();

    if(data.customerDiscountPerPcs !== undefined) {
        customerDiscountPerPcs = parseInt(data.customerDiscountPerPcs) || 0;
        safeLocalStorageSet('ilham_custDisc', customerDiscountPerPcs);
    }
    if(data.newCustomerDiscountPerPcs !== undefined) {
        newCustomerDiscountPerPcs = parseInt(data.newCustomerDiscountPerPcs) || 0;
        safeLocalStorageSet('ilham_newCustDisc', newCustomerDiscountPerPcs);
    }
    if(Array.isArray(data.notaPlyOptions) && data.notaPlyOptions.length) {
        notaPlyOptions = data.notaPlyOptions;
        safeLocalStorageSet('ilham_notaPly', JSON.stringify(notaPlyOptions));
    }
    if(Array.isArray(data.notaPaperColors) && data.notaPaperColors.length) {
        notaPaperColors = data.notaPaperColors;
        safeLocalStorageSet('ilham_notaPaper', JSON.stringify(notaPaperColors));
    }
    if(typeof renderNotaOptions === 'function') renderNotaOptions();
    if(Array.isArray(data.customerMenuHidden)) {
        customerMenuHidden = data.customerMenuHidden;
        safeLocalStorageSet('ilham_menuHidden', JSON.stringify(customerMenuHidden));
        if(typeof renderCustomerNav === 'function') renderCustomerNav();
    }

    if(data.originCityId !== undefined) {
        originCityId = data.originCityId;
        safeLocalStorageSet('ilham_originCityId', originCityId);
        const originInput = document.getElementById('admin-origin-city-id');
        if(originInput) originInput.value = originCityId;
    }

    if(data.storeName) storeName = data.storeName;
    if(data.pdfPassword) pdfPassword = data.pdfPassword;
    if(pdfPassword === 'ilham123') {   // kata sandi lama diganti otomatis
        pdfPassword = 'ROJAK121';
        try { localStorage.setItem('ilham_pdfPassword', pdfPassword); } catch(e) {}
        setTimeout(() => { if(typeof saveToCloud === 'function') saveToCloud(); }, 800);
    }
    if(data.ownerWaNumber) ownerWaNumber = data.ownerWaNumber;
    if(data.brandLogoUrl) { brandLogoUrl = data.brandLogoUrl; safeLocalStorageSet('ilham_brandLogoUrl', brandLogoUrl); }
    if(data.customStampUrl) { customStampUrl = data.customStampUrl; safeLocalStorageSet('ilham_customStampUrl', customStampUrl); }
    if(data.adminSignatureUrl) { adminSignatureUrl = data.adminSignatureUrl; safeLocalStorageSet('ilham_adminSignatureUrl', adminSignatureUrl); }
    if(data.storeAddress) storeAddress = data.storeAddress;
    if(data.storePhone) storePhone = data.storePhone;
    if(data.storeEmail) storeEmail = data.storeEmail;

    updateDynamicManifest();
    renderAdminPanel();
    updateBagCanvas();
    
    setTimeout(() => { isSyncingFromCloud = false; }, 1000);
}

// ==========================================
// 5. PDF & ORDER MANAGEMENT & PAYMENT
// ==========================================
async function downloadCustomerInvoicePDF() {
    if(cartItems.length === 0) return alert("Keranjang pesanan masih kosong!");
    const { totalQty, grandSubtotal, grandSubtotalOriginal, customerDiscountTotal, discountLabel, itemDetails, totalDiscount, voucherDiscount, grandTotal, region } = computeCartFinancials();
    const paymentTypeNote = region === 'jabodetabek' ? 'Wilayah Jabodetabek (Sistem COD / Bayar di Tempat)' : 'Di Luar Jabodetabek (Wajib DP 50% / Pelunasan)';

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'mm', 'a4');

    pdf.setFillColor(219, 234, 254); pdf.rect(0, 0, 210, 40, 'F');
    
    if(brandLogoUrl) {
        try { pdf.addImage(brandLogoUrl, 'PNG', 15, 8, 30, 24); } catch(e) {}
    }

    let safeName = cleanCustomerName((customerProfile.name && customerProfile.name !== "undefined") ? customerProfile.name : "Rojak");

    pdf.setTextColor(15, 23, 42); pdf.setFont("helvetica", "bold"); pdf.setFontSize(14);
    pdf.text(storeName.toUpperCase(), brandLogoUrl ? 50 : 15, 16);
    pdf.setFont("helvetica", "bold"); pdf.setFontSize(8.5);
    pdf.text(pdf.splitTextToSize("Alamat: " + storeAddress, 105), brandLogoUrl ? 50 : 15, 22);
    pdf.text("No. WA: " + storePhone + " | Email: " + storeEmail, brandLogoUrl ? 50 : 15, 31);

    pdf.setFont("helvetica", "bold"); pdf.setFontSize(9);
    pdf.text("INVOICE TAGIHAN", 195, 16, {align: "right"});
    pdf.setFont("helvetica", "bold"); pdf.setFontSize(8);
    pdf.text("No. Inv: INV-" + Math.floor(1000 + Math.random() * 9000), 195, 22, {align: "right"});
    pdf.text("Tanggal: " + todayDateOnly(), 195, 27, {align: "right"});

    pdf.setTextColor(15, 23, 42); pdf.setFont("helvetica", "bold"); pdf.setFontSize(10);
    pdf.text("INFORMASI PELANGGAN:", 15, 48);
    pdf.setFont("helvetica", "normal"); pdf.setFontSize(8.5);
    pdf.text(`Nama: ${safeName} (${customerProfile.wa || '-'})`, 15, 54);
    
    const addressLines = pdf.splitTextToSize(`Alamat Pengiriman: ${customerProfile.address || '-'}`, 110);
    pdf.text(addressLines, 15, 60);
    const nextYAfterAddress = 60 + (addressLines.length * 4.5);

    pdf.text(`Ket. Pembayaran: ${paymentTypeNote}`, 15, nextYAfterAddress + 2);

    let startY = nextYAfterAddress + 10;
    pdf.setFillColor(224, 242, 254); 
    pdf.setDrawColor(0, 0, 0); pdf.setLineWidth(0.3);
    pdf.rect(15, startY, 180, 8, 'FD');

    pdf.setTextColor(15, 23, 42); pdf.setFont("helvetica", "bold"); pdf.setFontSize(8);
    pdf.text("No", 18, startY + 5.5);
    pdf.text("Jenis & Model Tas / Ukuran & Catatan Tinta", 28, startY + 5.5);
    pdf.text("Metode Cetak", 100, startY + 5.5);
    pdf.text("Qty", 132, startY + 5.5);
    pdf.text("Harga", 152, startY + 5.5);
    pdf.text("Subtotal", 176, startY + 5.5);

    startY += 8;
    pdf.setFont("helvetica", "normal");

    cartItems.forEach((item, idx) => {
        const descText = ((item.kind || getProductKind(item.model)) === 'tas') ? `${item.model} (${item.size})${(item.color && item.color !== '-') ? ' - Kain: ' + item.color : ''}\n${item.inkNote || ''}` : `${item.model} (${item.size})${item.inkNote ? '\n' + item.inkNote : ''}`;
        const descLines = pdf.splitTextToSize(descText, 68);
        const methodLines = pdf.splitTextToSize(itemMethodText(item) || '-', 28);
        
        const maxLineCount = Math.max(descLines.length, methodLines.length, 1);
        const cellHeight = Math.max(15, maxLineCount * 4.5 + 4);

        if(startY + cellHeight > 250) {
            pdf.addPage();
            startY = 20;
        }

        pdf.setFillColor(255, 255, 255);
        pdf.rect(15, startY, 180, cellHeight, 'FD');
        
        pdf.text(String(idx + 1), 18, startY + 5.5);
        pdf.text(descLines, 28, startY + 5.5);
        pdf.text(methodLines, 100, startY + 5.5);
        pdf.text(item.qty + " Pcs", 132, startY + 5.5);
        drawStrikePrice(pdf, 152, startY + 5.5, item.unitPrice, itemDetails[idx].unitFinal);
        pdf.text("Rp " + Math.round(itemDetails[idx].subtotalFinal).toLocaleString('id-ID'), 176, startY + 5.5);
        
        startY += cellHeight;
    });

    startY += 6;
    pdf.setFont("helvetica", "bold"); pdf.setFontSize(8.5);
    pdf.text(`Subtotal Keseluruhan: Rp ${grandSubtotalOriginal.toLocaleString('id-ID')}`, 130, startY);
    if(customerDiscountTotal > 0) {
        startY += 6;
        pdf.setTextColor(10, 153, 100);
        pdf.text(`${discountLabel}: - Rp ${Math.round(customerDiscountTotal).toLocaleString('id-ID')}`, 130, startY);
        pdf.setTextColor(15, 23, 42);
    }
    if(totalDiscount > 0) {
        startY += 6;
        pdf.setTextColor(10, 153, 100);
        pdf.text(`Diskon Event: - Rp ${Math.round(totalDiscount).toLocaleString('id-ID')}`, 130, startY);
        pdf.setTextColor(15, 23, 42);
    }
    if(voucherDiscount > 0) {
        startY += 6;
        pdf.setTextColor(10, 153, 100);
        pdf.text(`Voucher Afiliasi: - Rp ${Math.round(voucherDiscount).toLocaleString('id-ID')}`, 130, startY);
        pdf.setTextColor(15, 23, 42);
    }
    if(selectedShippingCost > 0) {
        startY += 6;
        pdf.text(`Ongkos Kirim (${selectedCourierName}): Rp ${selectedShippingCost.toLocaleString('id-ID')}`, 130, startY);
    }
    startY += 6;
    pdf.setFontSize(10);
    pdf.text(`TOTAL TAGIHAN: Rp ${Math.round(grandTotal).toLocaleString('id-ID')}`, 115, startY);

    if(cartItems.length > 0) {
        try {
            startY += 10;
            if(startY > 220) { pdf.addPage(); startY = 20; }
            pdf.setFont("helvetica", "bold"); pdf.setFontSize(8.5);
            pdf.text("ILUSTRASI PRATINJAU DESAIN PESANAN:", 15, startY);
            startY += 5;

            let posX = 15;
            cartItems.forEach((it, i) => {
                if(it.mockupImg) {
                    if(posX + 35 > 195) {
                        posX = 15;
                        startY += 42;
                        if(startY > 225) { pdf.addPage(); startY = 20; }
                    }
                    pdf.addImage(it.mockupImg, 'JPEG', posX, startY, 32, 32);
                    pdf.setFont("helvetica", "normal"); pdf.setFontSize(7);
                    pdf.text(`Item #${i+1}`, posX, startY + 35);
                    posX += 38;
                }
            });
            startY += 42;   // tinggi gambar (32) + label + jarak, agar tidak menimpa teks di bawahnya
        } catch(e) {}
    }

    // ===== INFO PEMBAYARAN: selalu di bagian paling bawah halaman =====
    const pageH = pdf.internal.pageSize.getHeight();
    pdf.setFont("helvetica", "normal"); pdf.setFontSize(8.5);
    const bankLines = [];
    bankAccounts.forEach(b => {
        pdf.splitTextToSize(`- Bank ${b.bank}: ${b.acc} (a.n ${b.owner})`, 172).forEach(l => bankLines.push(l));
    });
    pdf.setFont("helvetica", "bold");
    const thanksLines = pdf.splitTextToSize(`Terima kasih ${safeName} telah mempercayakan pemesanan tas custom di ${storeName}!`, 180);
    const blockH = 9 + bankLines.length * 4.6 + 5 + thanksLines.length * 4.6;
    const bankY = pageH - 12 - blockH;
    if(startY + 6 > bankY) { pdf.addPage(); }

    let by = bankY;
    pdf.setDrawColor(203, 213, 225);
    pdf.setLineWidth(0.3);
    pdf.line(15, by - 4, 195, by - 4);
    pdf.setFont("helvetica", "bold"); pdf.setFontSize(8.5); pdf.setTextColor(15, 23, 42);
    pdf.text("INFORMASI PEMBAYARAN - Silakan transfer ke rekening resmi berikut:", 15, by + 1);
    by += 6;
    pdf.setFont("helvetica", "normal");
    bankLines.forEach(l => { pdf.text(l, 18, by); by += 4.6; });
    by += 4;
    pdf.setFont("helvetica", "bold"); pdf.setTextColor(6, 95, 70);
    pdf.text(thanksLines, 15, by);

    pdf.save(`Invoice-Tagihan-ILHAM-SPUNBOND.pdf`);
    alert("Invoice Tagihan PDF berhasil di-download!");
}

function verifyAndShowOrderHistory() {
    const pwd = prompt("Masukkan Password Owner:");
    if(pwd === pdfPassword) showOrderHistory();
    else if(pwd !== null) alert("Password salah!");
}

function showOrderHistory() {
    const modal = document.getElementById('order-history-modal');
    const container = document.getElementById('order-history-list');
    container.innerHTML = 'Menghubungkan live sync data PO...';
    modal.classList.remove('hidden');

    const { collection, onSnapshot, query, orderBy } = window.firebaseDeps;
    const q = query(collection(window.firebaseDb, "orders"), orderBy("date", "desc"));
    if(activeOrdersUnsubscribe) activeOrdersUnsubscribe();

    activeOrdersUnsubscribe = onSnapshot(q, (querySnapshot) => {
        container.innerHTML = '';
        let totalOrdersCount = 0;
        let totalOmzetMonthly = 0;
        const currentMonthStr = new Date().toLocaleString('id-ID', { month: 'long', year: 'numeric' });
        document.getElementById('recap-month-name').textContent = currentMonthStr;

        if(querySnapshot.empty) { 
            container.innerHTML = '<p class="text-xs text-slate-400 text-center py-6">Belum ada pesanan masuk.</p>'; 
            document.getElementById('recap-total-orders').textContent = "0 PO";
            document.getElementById('recap-total-omzet').textContent = "Rp 0";
            return; 
        }

        querySnapshot.forEach((docSnap) => {
            const o = docSnap.data();
            totalOrdersCount++;
            const numericPrice = parseInt((o.totalPrice || "0").replace(/[^0-9]/g, '')) || 0;
            totalOmzetMonthly += numericPrice;

            const statusVal = o.status || "BELUM LUNAS";
            const isLunas = statusVal === "LUNAS";
            const isDp = statusVal === "DP 50% LUNAS";
            const isLuarJadetabek = o.region === "luar";
            const currentCourier = o.courier || "J&T Express";
            const currentTracking = o.trackingNumber || "";

            let statusBadgeClass = "bg-amber-900 text-amber-300";
            if(isLunas) statusBadgeClass = "bg-emerald-900 text-emerald-300";
            else if(isDp) statusBadgeClass = "bg-blue-900 text-blue-300";

            let dpButtonHtml = "";
            if(isLuarJadetabek && !isLunas) {
                dpButtonHtml = `<button type="button" onclick="toggleDpStatus('${docSnap.id}', '${statusVal}')" class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-3 py-1.5 rounded-lg text-[10px] cursor-pointer flex-1">💰 ${isDp ? 'Batalkan DP' : '✅ DP 50% Sudah Dibayar'}</button>`;
            }

            container.innerHTML += `
                <div class="bg-slate-800 p-3 rounded-xl text-xs space-y-2 border border-slate-700">
                    <div class="flex justify-between items-center">
                        <span class="font-bold text-amber-400">${o.id} - ${o.name} (${o.wa})</span>
                        <span class="text-[10px] text-slate-400 text-right">${o.date}${o.refCode ? `<br><span class="text-amber-300">🤝 ${escapeHtml(o.refCode)} · komisi Rp ${Math.round(o.affiliateCommission || 0).toLocaleString('id-ID')}${o.affiliateCredited ? ' ✔' : ''}</span>` : ''}${o.voucherUsed > 0 ? `<br><span class="text-emerald-300">🎟️ voucher Rp ${Math.round(o.voucherUsed).toLocaleString('id-ID')}</span>` : ''}</span>
                    </div>
                    <div class="flex justify-between items-center text-[11px]">
                        <span>Total: <b class="text-emerald-400">${o.totalPrice}</b></span>
                        <span class="px-2 py-0.5 rounded font-bold ${statusBadgeClass}">${statusVal}</span>
                    </div>
                    
                    <div class="space-y-1.5 pt-1 border-t border-slate-700">
                        <label class="block text-[10px] text-slate-300 font-semibold">Pengiriman & Ekspedisi (${o.region === 'luar' ? 'Luar Jabodetabek' : 'Jabodetabek'}):</label>
                        <div class="grid grid-cols-2 gap-2">
                            <select id="courier-select-${docSnap.id}" class="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white outline-none">
                                <option value="J&T Express" ${currentCourier==='J&T Express'?'selected':''}>J&T Express</option>
                                <option value="JNE" ${currentCourier==='JNE'?'selected':''}>JNE</option>
                                <option value="SiCepat" ${currentCourier==='SiCepat'?'selected':''}>SiCepat</option>
                                <option value="Lalamove" ${currentCourier==='Lalamove'?'selected':''}>Lalamove (Instan)</option>
                                <option value="GoSend" ${currentCourier==='GoSend'?'selected':''}>GoSend (Instan)</option>
                                <option value="Ambil Sendiri" ${currentCourier==='Ambil Sendiri'?'selected':''}>Ambil Sendiri di Workshop</option>
                                <option value="Kurir Toko" ${currentCourier==='Kurir Toko'?'selected':''}>Kurir Toko / COD</option>
                            </select>
                            <input type="text" id="tracking-input-${docSnap.id}" value="${currentTracking}" placeholder="No Resi (Opsional)" class="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white outline-none">
                        </div>
                        <div class="flex gap-2 pt-1">
                            <button type="button" onclick="saveShippingInfo('${docSnap.id}')" class="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold px-3 py-1.5 rounded-lg text-[10px] cursor-pointer flex-1">💾 Simpan Pengiriman</button>
                            <button type="button" onclick="sendWhatsAppStatusMessage('${docSnap.id}')" class="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-3 py-1.5 rounded-lg text-[10px] cursor-pointer flex-1">💬 Kirim WA & Invoice</button>
                        </div>
                    </div>

                    <div class="flex flex-wrap gap-2 pt-1 border-t border-slate-700">
                        <button type="button" onclick="downloadOwnerPoHD('${docSnap.id}')" class="bg-indigo-600 hover:bg-indigo-700 text-white px-2.5 py-1.5 rounded-lg text-[10px] font-semibold cursor-pointer">📥 Download Desain HD</button>
                        <button type="button" onclick="downloadOwnerInvoicePDF('${docSnap.id}')" class="bg-blue-600 hover:bg-blue-700 text-white px-2.5 py-1.5 rounded-lg text-[10px] font-semibold cursor-pointer">📄 Nota / Pelunasan (PDF)</button>
                        <button type="button" onclick="toggleOrderStatus('${docSnap.id}', '${statusVal}')" class="bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1.5 rounded-lg text-[10px] font-semibold cursor-pointer">🔄 Ubah Status Lunas</button>
                        <button type="button" onclick="sendShippingWhatsAppMessage('${docSnap.id}')" class="bg-purple-600 hover:bg-purple-700 text-white px-2.5 py-1.5 rounded-lg text-[10px] font-semibold cursor-pointer">🚚 Barang Dalam Pengiriman</button>
                        ${dpButtonHtml}
                        <button type="button" onclick="deletePoOrder('${docSnap.id}')" class="bg-rose-600 hover:bg-rose-700 text-white px-2.5 py-1.5 rounded-lg text-[10px] cursor-pointer">🗑️ Hapus</button>
                    </div>
                </div>`;
        });

        document.getElementById('recap-total-orders').textContent = totalOrdersCount + " PO";
        document.getElementById('recap-total-omzet').textContent = "Rp " + totalOmzetMonthly.toLocaleString('id-ID');
    });
}

function closeOrderHistoryModal() {
    document.getElementById('order-history-modal').classList.add('hidden');
    if(activeOrdersUnsubscribe) { activeOrdersUnsubscribe(); activeOrdersUnsubscribe = null; }
}

async function saveShippingInfo(docId) {
    const courier = document.getElementById(`courier-select-${docId}`).value;
    const tracking = document.getElementById(`tracking-input-${docId}`).value.trim();
    const { doc, setDoc } = window.firebaseDeps;
    await setDoc(doc(window.firebaseDb, "orders", docId), { courier, trackingNumber: tracking }, { merge: true });
    alert("Informasi pengiriman berhasil disimpan!");
}

async function sendWhatsAppStatusMessage(docId) {
    const { doc, getDoc } = window.firebaseDeps;
    const docSnap = await getDoc(doc(window.firebaseDb, "orders", docId));
    if(!docSnap.exists()) return alert("Data PO tidak ditemukan!");
    const o = docSnap.data();

    await downloadOwnerInvoicePDF(docId, true);

    let targetWa = o.wa.replace(/[^0-9]/g, '');
    if(targetWa.startsWith('0')) targetWa = '62' + targetWa.slice(1);

    let message = "";
    const isLunas = o.status === "LUNAS";

    if(isLunas) {
        message = `Halo Kak *${o.name}*, terima kasih banyak telah melunasi pesanan Anda di *${storeName}* (No PO: *${o.id}*). 🙏\n\nSemoga Kakak selalu diberikan kesehatan, kelancaran rezeki yang berkah, dan kesuksesan selalu. Pesanan Anda akan segera kami kirimkan. Terima kasih telah mempercayakan kebutuhan tas spunbond di ${storeName}! ✨😊`;
    } else {
        message = `Halo Kak *${o.name}*, terima kasih telah memesan di *${storeName}* (No PO: *${o.id}*). 🙏\n\nFile Invoice Tagihan resmi telah kami kirimkan. Silakan lakukan pembayaran sesuai instruksi agar pesanan segera diproses tim produksi. Terima kasih! 📦📋`;
    }

    window.open(`https://wa.me/${targetWa}?text=${encodeURIComponent(message)}`);
}

async function sendShippingWhatsAppMessage(docId) {
    const courier = document.getElementById(`courier-select-${docId}`).value;
    const tracking = document.getElementById(`tracking-input-${docId}`).value.trim();
    const { doc, getDoc } = window.firebaseDeps;
    const docSnap = await getDoc(doc(window.firebaseDb, "orders", docId));
    if(!docSnap.exists()) return alert("Data PO tidak ditemukan!");
    const o = docSnap.data();

    let targetWa = o.wa.replace(/[^0-9]/g, '');
    if(targetWa.startsWith('0')) targetWa = '62' + targetWa.slice(1);

    let resiText = tracking ? ` dengan No. Resi: *${tracking}*` : "";
    let message = `Halo Kak *${o.name}*, kabar gembira! Pesanan custom tas Anda di *${storeName}* (No PO: *${o.id}*) saat ini **sedang dalam pengiriman** melalui jasa kirim *${courier}*${resiText}. Mohon ditunggu kedatangannya ya Bosku. Terima kasih! 🚚📦✨`;

    window.open(`https://wa.me/${targetWa}?text=${encodeURIComponent(message)}`);
}

async function toggleOrderStatus(docId, currentStatus) {
    const newStatus = currentStatus === "LUNAS" ? "BELUM LUNAS" : "LUNAS";
    const { doc, setDoc } = window.firebaseDeps;
    await setDoc(doc(window.firebaseDb, "orders", docId), { status: newStatus }, { merge: true });
    if(newStatus === "LUNAS" && typeof creditAffiliateForOrder === 'function') {
        try {
            const r = await creditAffiliateForOrder(docId);
            if(r && (r.commission > 0 || r.voucher)) {
                alert("✅ Lunas.\n" + (r.commission > 0 ? `Komisi Rp ${r.commission.toLocaleString('id-ID')} masuk ke afiliasi ${r.refCode}.\n` : "") + (r.voucher > 0 ? `Pembeli mendapat voucher Rp ${Math.round(r.voucher).toLocaleString('id-ID')} untuk PO berikutnya.` : ""));
            }
        } catch(e) { console.error("Gagal kredit afiliasi:", e); alert("Status LUNAS tersimpan, tapi komisi/voucher gagal diproses. Cek koneksi lalu ubah status ulang."); }
    }
}

async function toggleDpStatus(docId, currentStatus) {
    const newStatus = currentStatus === "DP 50% LUNAS" ? "BELUM LUNAS" : "DP 50% LUNAS";
    const { doc, setDoc } = window.firebaseDeps;
    await setDoc(doc(window.firebaseDb, "orders", docId), { status: newStatus }, { merge: true });
}

async function deletePoOrder(docId) {
    if(confirm("Yakin ingin menghapus pesanan PO ini?")) {
        if(typeof reverseAffiliateForOrder === 'function') { try { await reverseAffiliateForOrder(docId); } catch(e) { console.error(e); } }
        const { doc, deleteDoc } = window.firebaseDeps;
        await deleteDoc(doc(window.firebaseDb, "orders", docId));
    }
}

function clearAllOrders() {
    if(confirm("Hapus seluruh riwayat PO?")) {
        const { collection, getDocs, doc, deleteDoc } = window.firebaseDeps;
        getDocs(collection(window.firebaseDb, "orders")).then(snapshot => {
            snapshot.forEach(d => deleteDoc(doc(window.firebaseDb, "orders", d.id)));
        });
    }
}

async function downloadOwnerPoHD(docId) {
    const { doc, getDoc } = window.firebaseDeps;
    const docSnap = await getDoc(doc(window.firebaseDb, "orders", docId));
    if(!docSnap.exists()) return alert("Data PO tidak ditemukan!");
    const o = docSnap.data();

    if(o.items && o.items[0] && !o.items[0].cleanLogo && getProductKind(o.items[0].model) !== 'tas') return alert("Produk ini memakai desain asli (tanpa file logo HD).");
    if(!o.items || o.items.length === 0 || !o.items[0].cleanLogo) return alert("File logo HD tidak tersedia pada PO ini.");
    
    const link = document.createElement('a');
    link.href = o.items[0].cleanLogo;
    link.download = `Film-Produksi-Bersih-${o.id}.png`;
    link.click();
    alert("File desain HD bersih tanpa tanda air berhasil di-download!");
}

async function downloadOwnerInvoicePDF(docId, silent = false) {
    const { doc, getDoc } = window.firebaseDeps;
    const docSnap = await getDoc(doc(window.firebaseDb, "orders", docId));
    if(!docSnap.exists()) return alert("Data PO tidak ditemukan!");
    const o = docSnap.data();
    const statusVal = o.status || "BELUM LUNAS";
    const isLunas = statusVal === "LUNAS";

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'mm', 'a4');

    pdf.setFillColor(219, 234, 254); pdf.rect(0, 0, 210, 40, 'F');
    
    if(brandLogoUrl) {
        try { pdf.addImage(brandLogoUrl, 'PNG', 15, 8, 30, 24); } catch(e) {}
    }

    pdf.setTextColor(15, 23, 42); pdf.setFont("helvetica", "bold"); pdf.setFontSize(14);
    pdf.text(storeName.toUpperCase() + " - NOTA & TAGIHAN", brandLogoUrl ? 50 : 15, 16);
    pdf.setFont("helvetica", "bold"); pdf.setFontSize(8.5);
    pdf.text(pdf.splitTextToSize("Alamat: " + storeAddress + " | No WA: " + storePhone, 105), brandLogoUrl ? 50 : 15, 23);

    pdf.setFont("helvetica", "bold"); pdf.setFontSize(9);
    pdf.text("NOTA PESANAN", 195, 16, {align: "right"});
    pdf.setFont("helvetica", "bold"); pdf.setFontSize(8);
    pdf.text("No PO: " + o.id, 195, 22, {align: "right"});
    pdf.text("Tanggal: " + formatDateOnly(o.date), 195, 27, {align: "right"});

    pdf.setTextColor(15, 23, 42); pdf.setFont("helvetica", "bold"); pdf.setFontSize(11);
    pdf.text(isLunas ? "NOTA PELUNASAN (LUNAS)" : (statusVal === "DP 50% LUNAS" ? "NOTA TAGIHAN (DP 50% DITERIMA)" : "NOTA TAGIHAN / PEMESANAN"), 15, 48);
    pdf.setFont("helvetica", "normal"); pdf.setFontSize(8.5);
    pdf.text(`Status Pembayaran: ${statusVal}`, 15, 54);

    pdf.setFont("helvetica", "bold"); pdf.text("DATA PEMESAN:", 15, 62);
    pdf.setFont("helvetica", "normal"); pdf.setFontSize(8.5);
    pdf.text(`Nama: ${cleanCustomerName(o.name)} (${o.wa})`, 15, 68);
    
    const ownerAddressLines = pdf.splitTextToSize(`Alamat Kirim: ${o.address}`, 110);
    pdf.text(ownerAddressLines, 15, 74);
    const nextYOwnerAfterAddr = 74 + (ownerAddressLines.length * 4.5);

    let startY = nextYOwnerAfterAddr + 4;
    pdf.setFillColor(224, 242, 254); 
    pdf.setDrawColor(0, 0, 0); pdf.setLineWidth(0.3);
    pdf.rect(15, startY, 180, 8, 'FD');

    pdf.setFont("helvetica", "bold"); pdf.setFontSize(8);
    pdf.text("No", 18, startY + 5.5);
    pdf.text("Jenis & Model Tas / Ukuran & Catatan Tinta", 28, startY + 5.5);
    pdf.text("Metode Cetak", 100, startY + 5.5);
    pdf.text("Qty", 132, startY + 5.5);
    pdf.text("Harga", 152, startY + 5.5);
    pdf.text("Subtotal", 176, startY + 5.5);

    startY += 8;
    pdf.setFont("helvetica", "normal");

    o.items.forEach((item, idx) => {
        const descText = ((item.kind || getProductKind(item.model)) === 'tas') ? `${item.model} (${item.size})${(item.color && item.color !== '-') ? ' - Kain: ' + item.color : ''}\n${item.inkNote || ''}` : `${item.model} (${item.size})${item.inkNote ? '\n' + item.inkNote : ''}`;
        const descLines = pdf.splitTextToSize(descText, 68);
        const methodLines = pdf.splitTextToSize(itemMethodText(item) || '-', 28);
        
        const maxLineCount = Math.max(descLines.length, methodLines.length, 1);
        const cellHeight = Math.max(15, maxLineCount * 4.5 + 4);

        if(startY + cellHeight > 250) {
            pdf.addPage();
            startY = 20;
        }

        pdf.setFillColor(255, 255, 255);
        pdf.rect(15, startY, 180, cellHeight, 'FD');
        
        pdf.text(String(idx + 1), 18, startY + 5.5);
        pdf.text(descLines, 28, startY + 5.5);
        pdf.text(methodLines, 100, startY + 5.5);
        pdf.text(item.qty + " Pcs", 132, startY + 5.5);
        drawStrikePrice(pdf, 152, startY + 5.5, item.unitPrice, item.unitPriceFinal ?? item.unitPrice);
        pdf.text("Rp " + Math.round(item.subtotalFinal ?? item.subtotal).toLocaleString('id-ID'), 176, startY + 5.5);
        
        startY += cellHeight;
    });

    startY += 6;
    pdf.setFont("helvetica", "bold"); pdf.setFontSize(10);
    pdf.text(`TOTAL PEMBAYARAN: ${o.totalPrice}`, 115, startY);

    if(isLunas && customStampUrl) {
        try {
            pdf.setGState(new pdf.GState({ opacity: 0.35 })); 
            pdf.addImage(customStampUrl, 'PNG', 110, startY - 12, 55, 26); 
            pdf.setGState(new pdf.GState({ opacity: 1.0 })); 
        } catch(e) {}
    }

    if(o.customerDiscountTotal > 0) {
        startY += 5;
        pdf.setFont("helvetica", "normal"); pdf.setFontSize(8);
        pdf.text(`(Sudah termasuk ${(o.discountLabel || 'diskon pelanggan').toLowerCase()}: Rp ${Math.round(o.customerDiscountTotal).toLocaleString('id-ID')})`, 115, startY);
    }
    if(o.voucherUsed > 0) {
        startY += 5;
        pdf.setFont("helvetica", "normal"); pdf.setFontSize(8);
        pdf.text(`(Sudah termasuk potongan voucher afiliasi: Rp ${Math.round(o.voucherUsed).toLocaleString('id-ID')})`, 115, startY);
    }

    if(o.items && o.items.length > 0) {
        try {
            startY += 10;
            if(startY > 220) { pdf.addPage(); startY = 20; }
            pdf.setFont("helvetica", "bold"); pdf.setFontSize(8.5);
            pdf.text("ILUSTRASI PRATINJAU DESAIN PESANAN:", 15, startY);
            startY += 5;

            let posX = 15;
            o.items.forEach((it, i) => {
                if(it.mockupImg) {
                    if(posX + 35 > 195) {
                        posX = 15;
                        startY += 38;
                        if(startY > 230) { pdf.addPage(); startY = 20; }
                    }
                    pdf.addImage(it.mockupImg, 'JPEG', posX, startY, 32, 32);
                    pdf.setFont("helvetica", "normal"); pdf.setFontSize(7);
                    pdf.text(`Item #${i+1}`, posX, startY + 35);
                    posX += 38;
                }
            });
            startY += 10;
        } catch(e) {}
    }

    if(adminSignatureUrl) {
        try {
            if(startY > 230) { pdf.addPage(); startY = 20; }
            pdf.setFont("helvetica", "normal"); pdf.setFontSize(8);
            pdf.text("Hormat Kami,", 145, startY + 5);
            pdf.addImage(adminSignatureUrl, 'PNG', 140, startY + 8, 35, 18);
            pdf.text("(" + storeName + ")", 140, startY + 29);
        } catch(e) {}
    }

    pdf.save(`Nota-Owner-${o.id}.pdf`);
    if(!silent) alert("Nota / Pelunasan PDF berhasil didownload!");
}

async function generateQrisPayment(orderId, totalAmount) {
    try {
        const response = await fetch('https://api.qrisly.id/v1/create', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${qrislyApiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                merchant_id: "ILHAM_SPUNBOND",
                invoice_id: orderId,
                amount: totalAmount,
                expired_time: 30
            })
        });

        const result = await response.json();
        if(result && result.status === 'success') {
            return {
                qrString: result.data.qr_string,
                qrImageUrl: result.data.qr_image_url
            };
        }
    } catch(e) {
        console.error("Gagal generate QRISly:", e);
    }
    return null;
}

// Saat form pesanan dikonfirmasi / dikirim ke WhatsApp / Cloud
async function saveOrderAndSendWhatsApp() {
    if(!customerProfile.name || !customerProfile.wa || !customerProfile.address) {
        return alert("Profil pemesan dan alamat tujuan belum lengkap! Harap perbarui profil Anda.");
    }
    if(cartItems.length === 0) return alert("Keranjang pesanan masih kosong!");

    let safeName = cleanCustomerName((customerProfile.name && customerProfile.name !== "undefined") ? customerProfile.name : "Rojak");

    const orderId = "PO-" + Math.floor(1000 + Math.random() * 9000);
    const F = computeCartFinancials();
    const { totalQty, grandSubtotal, qtyDiscount, totalDiscount, voucherDiscount, netGoods, grandTotal, region, dpVal, customerDiscountTotal, itemDetails, discountLabel, tasQty } = F;
    const grandSubtotalAfterDisc = grandSubtotal - totalDiscount;
    const affFields = (typeof affiliateOrderFields === 'function') ? affiliateOrderFields(netGoods, voucherDiscount, tasQty) : {};

    // Pakai voucher: dikurangi dulu (atomik) agar tidak terpakai ganda
    if(voucherDiscount > 0) {
        try { await consumeVoucher(Math.round(voucherDiscount)); }
        catch(e) {
            console.error(e);
            return alert("Voucher tidak bisa dipakai (sudah terpakai atau koneksi bermasalah). Hilangkan centang voucher lalu coba lagi.");
        }
    }

    const newOrder = {
        id: orderId, 
        name: `${safeName}`, 
        wa: customerProfile.wa, 
        address: customerProfile.address, // <-- Otomatis menggunakan alamat profil customer
        region: region, 
        items: cartItems.map((it, i) => ({ ...it, discountPerPcs: itemDetails[i].discountPerPcs, unitPriceFinal: itemDetails[i].unitFinal, subtotalFinal: itemDetails[i].subtotalFinal })),
        customerDiscountTotal: Math.round(customerDiscountTotal),
        discountLabel: discountLabel || '',
        totalPrice: "Rp " + Math.round(grandTotal).toLocaleString('id-ID'),
        shippingCost: selectedShippingCost,
        courier: selectedCourierName,
        date: new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'medium' }),
        status: "BELUM LUNAS",
        trackingNumber: "",
        ...affFields
    };

    // Firestore membatasi 1 MB per dokumen: buang gambar HD bila terlalu besar
    let cloudSaved = false;
    try {
        let payload = JSON.parse(JSON.stringify(newOrder));
        const size = () => new Blob([JSON.stringify(payload)]).size;
        if (size() > 900000) payload.items.forEach((it, i) => { if (i > 0) delete it.cleanLogo; });
        if (size() > 900000) payload.items.forEach(it => { delete it.cleanLogo; });
        if (size() > 900000) payload.items.forEach(it => { delete it.mockupImg; });
        const { doc, setDoc } = window.firebaseDeps;
        await setDoc(doc(window.firebaseDb, "orders", orderId), payload);
        cloudSaved = true;
    } catch(e) {
        console.error("Gagal simpan pesanan ke Firebase:", e);
    }
    if(!cloudSaved && voucherDiscount > 0) { try { await refundVoucher(Math.round(voucherDiscount)); } catch(e) {} }

    try {
        let itemsDetailText = "";
        cartItems.forEach((it, idx) => {
            const optLines = ((it.kind || getProductKind(it.model)) === 'tas') ? `${(it.color && it.color !== '-') ? '\n   - Warna: ' + it.color : ''}\n   - Cetak: ${it.method}` : `${itemMethodText(it) ? '\n   - Opsi: ' + itemMethodText(it) : ''}${it.inkNote ? '\n   - ' + it.inkNote : ''}`;
            itemsDetailText += `\n${idx + 1}. *${it.model} (${it.size})*${optLines}\n   - Qty: ${it.qty} Pcs @Rp ${it.unitPrice.toLocaleString('id-ID')}${(it.discountPerPcs > 0) ? ` → *Rp ${Math.round(it.unitPriceFinal).toLocaleString('id-ID')}* (${discountLabel})` : ''} = *Rp ${(it.subtotalFinal ?? it.subtotal).toLocaleString('id-ID')}*`;
        });

        let paymentInstruction = region === 'jabodetabek' 
            ? `🚚 *Ket. Pembayaran:* Wilayah Jabodetabek (*Sistem COD / Bayar di Tempat*).` 
            : `⚠️ *Ket. Pembayaran:* Wilayah Luar Jabodetabek (*Wajib DP 50% sebesar Rp ${Math.round(dpVal).toLocaleString('id-ID')}*).`;

        let waMessage = `Halo Owner *${storeName}*, saya *${safeName}* ingin memesan custom tas dengan rincian berikut:\n\n📦 *No PO:* ${orderId}\n👤 *Nama:* ${safeName} (${customerProfile.wa})\n📍 *Alamat Tujuan:* ${customerProfile.address}\n\n*Daftar Item Pesanan:*${itemsDetailText}\n\n📦 *Kurir (${selectedCourierName}):* Rp ${selectedShippingCost.toLocaleString('id-ID')}\n💰 *Total Keseluruhan (＋Ongkir):* *Rp ${Math.round(grandTotal).toLocaleString('id-ID')}*\n${paymentInstruction}\n\nMohon segera diproses ya bosku, terima kasih! 🙏`;

        if(affFields.refCode) waMessage += `\n\n🤝 *Kode Referral:* ${affFields.refCode}`;
        if(voucherDiscount > 0) waMessage += `\n🎟️ *Voucher dipakai:* Rp ${Math.round(voucherDiscount).toLocaleString('id-ID')}`;
        alert(cloudSaved
            ? "Pesanan tersimpan & diarahkan ke WhatsApp owner!"
            : "Pesanan belum tersimpan di server (koneksi/cloud bermasalah), tapi tetap diarahkan ke WhatsApp owner agar pesanan Anda terkirim.");
        const waUrl = `https://wa.me/${String(ownerWaNumber).replace(/\D/g, '')}?text=${encodeURIComponent(waMessage)}`;
        if (!window.open(waUrl, '_blank')) window.location.href = waUrl;
    } catch(e) { 
        console.error(e);
        alert("Terjadi kesalahan saat menyiapkan pesan WhatsApp."); 
    }
}

// ==========================================
// FUNGSI OTOMATIS: LOAD ALAMAT & DETEKSI RAJA ONGKIR DARI PROFIL
// ==========================================
async function loadCustomerProfileToOrder() {
    // Menggunakan key yang sama dengan penyimpanan profil di aplikasi: 'ilham_customerProfile'
    let savedProfile = {};
    try { savedProfile = JSON.parse(localStorage.getItem('ilham_customerProfile') || '{}'); } catch(e) {}
    const destInput = document.getElementById('destination-city-input');
    
    if (savedProfile.address && destInput) {
        destInput.value = savedProfile.address;
        
        // Cocokan nama kota dari alamat profil dengan database Raja Ongkir secara otomatis
        await detectCityIdFromProfile(savedProfile.address);
    } else if (destInput) {
        destInput.value = "Belum ada alamat di profil. Silakan isi profil dulu!";
    }
}

// Otomatis deteksi ID Kota berdasarkan teks alamat profil untuk Raja Ongkir
async function detectCityIdFromProfile(addressString) {
    try {
        const response = await fetch(`https://api.rajaongkir.com/starter/city`, {
            method: 'GET',
            headers: { 'key': rajaOngkirApiKey }
        });
        const data = await response.json();
        const cities = (data && data.rajaongkir && data.rajaongkir.results) || [];
        if (cities.length === 0) throw new Error("Daftar kota RajaOngkir kosong / API ditolak");

        // Nama kota terpanjang dulu agar "Tangerang Selatan" menang atas "Tangerang"
        const addr = addressString.toLowerCase();
        const matchedCity = cities
            .filter(c => addr.includes(c.city_name.toLowerCase()))
            .sort((x, y) => y.city_name.length - x.city_name.length)[0];
        
        if (matchedCity) {
            const destCityIdEl = document.getElementById('destination-city-id');
            if (destCityIdEl) destCityIdEl.value = matchedCity.city_id;
            selectedShippingCost = await checkRealtimeShippingCost(matchedCity.city_id, "jne");
            selectedCourierName = "JNE";
        }
        updateCartTotals();
    } catch (e) {
        console.error("Gagal mendeteksi kota otomatis dari profil:", e);
        selectedShippingCost = 0;
        updateCartTotals();
    }
}





// =========================================================================
// MENU CUSTOMER (tombol navigasi bawah) & DASBOR ADMIN (tombol per fungsi)
// =========================================================================
const CUSTOMER_MENU = [
    { id: 'pesan',    icon: '🛍️', label: 'Pesan',    locked: true },
    { id: 'ai',       icon: '🤖', label: 'Asisten' },
    { id: 'afiliasi', icon: '🤝', label: 'Afiliasi' },
    { id: 'akun',     icon: '👤', label: 'Akun' }
];
let currentCustomerSection = 'pesan';

function isMenuVisible(id) {
    const m = CUSTOMER_MENU.find(x => x.id === id);
    return !!m && (m.locked || !customerMenuHidden.includes(id));
}

function renderCustomerNav() {
    const nav = document.getElementById('customer-nav-inner');
    if (!nav) return;
    const items = CUSTOMER_MENU.filter(m => isMenuVisible(m.id));
    nav.style.gridTemplateColumns = `repeat(${items.length}, minmax(0, 1fr))`;
    nav.innerHTML = items.map(m => `
        <button type="button" id="nav-btn-${m.id}" onclick="showCustomerSection('${m.id}')"
            class="flex flex-col items-center justify-center gap-0.5 py-2 text-slate-500 cursor-pointer transition">
            <span class="text-lg leading-none">${m.icon}</span>
            <span class="text-[10px] font-semibold">${m.label}</span>
        </button>`).join('');
    showCustomerSection(isMenuVisible(currentCustomerSection) ? currentCustomerSection : 'pesan', true);
}

function showCustomerSection(id, keepScroll) {
    if (!isMenuVisible(id)) id = 'pesan';
    currentCustomerSection = id;
    CUSTOMER_MENU.forEach(m => {
        document.getElementById('cust-sec-' + m.id)?.classList.toggle('hidden', m.id !== id);
        const b = document.getElementById('nav-btn-' + m.id);
        if (b) {
            b.classList.toggle('text-emerald-700', m.id === id);
            b.classList.toggle('bg-emerald-50', m.id === id);
            b.classList.toggle('text-slate-500', m.id !== id);
        }
    });
    if (id === 'akun') renderAccountCard();
    if (id === 'afiliasi' && typeof renderAffiliateCard === 'function') renderAffiliateCard();
    if (!keepScroll) { try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {} }
}

function renderAccountCard() {
    const p = customerProfile || {};
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('acc-name', ((p.title || '') + ' ' + (p.name || '')).trim() || '-');
    set('acc-store', p.store || '-');
    set('acc-wa', p.wa || '-');
    set('acc-address', p.address || '-');
    set('acc-code', p.affCode || 'Belum dibuat');
    const rate = (typeof getCustomerDiscountPerPcs === 'function') ? getCustomerDiscountPerPcs() : 0;
    set('acc-discount', rate > 0 ? `Rp ${rate.toLocaleString('id-ID')} / pcs (tas spunbond, order di bawah 1.000 pcs)` : 'Lengkapi profil untuk mendapat diskon');
}

function contactAdminWhatsApp() {
    const msg = `Halo Admin ${storeName}, saya ${(customerProfile.title || '')} ${(customerProfile.name || '')} ingin bertanya.`;
    const url = `https://wa.me/${String(ownerWaNumber).replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;
    if (!window.open(url, '_blank')) window.location.href = url;
}

// ----- Dasbor admin: menu tombol, tiap tombol membuka panel fungsinya sendiri -----
const ADMIN_SECTIONS = {
    toko: 'Toko & Kontak', kirim: 'Pengiriman', produk: 'Produk & Harga', diskon: 'Diskon',
    afiliasi: 'Afiliasi & Customer', bank: 'Rekening Bank', ai: 'Asisten AI', menu: 'Menu Customer', keamanan: 'Keamanan'
};

function openAdminPanel() {
    const adminView = document.getElementById('admin-view');
    if (!adminView) return;
    adminView.classList.remove('hidden');
    renderAdminPanel();
    if (typeof syncAffiliateAdminInputs === 'function') syncAffiliateAdminInputs();
    syncNotaAdminInputs();
    adminBackToMenu();
    try { adminView.scrollTop = 0; } catch (e) {}
}

function adminBackToMenu() {
    document.getElementById('admin-menu-grid')?.classList.remove('hidden');
    document.getElementById('admin-section-wrap')?.classList.add('hidden');
    Object.keys(ADMIN_SECTIONS).forEach(k => document.getElementById('admin-sec-' + k)?.classList.add('hidden'));
    const t = document.getElementById('admin-title'); if (t) t.textContent = 'Dasbor Admin';
    const v = document.getElementById('admin-view'); if (v) { try { v.scrollTop = 0; } catch (e) {} }
}

function showAdminSection(id) {
    if (!ADMIN_SECTIONS[id]) return;
    document.getElementById('admin-menu-grid')?.classList.add('hidden');
    document.getElementById('admin-section-wrap')?.classList.remove('hidden');
    Object.keys(ADMIN_SECTIONS).forEach(k => document.getElementById('admin-sec-' + k)?.classList.toggle('hidden', k !== id));
    const t = document.getElementById('admin-title'); if (t) t.textContent = ADMIN_SECTIONS[id];
    if (id === 'afiliasi' && typeof loadAffiliateAdmin === 'function') loadAffiliateAdmin();
    if (id === 'menu') syncMenuAdminInputs();
    const v = document.getElementById('admin-view'); if (v) { try { v.scrollTop = 0; } catch (e) {} }
}

function openOrderHistoryFromAdmin() { showOrderHistory(); }

function syncMenuAdminInputs() {
    CUSTOMER_MENU.filter(m => !m.locked).forEach(m => {
        const el = document.getElementById('menu-toggle-' + m.id);
        if (el) el.checked = !customerMenuHidden.includes(m.id);
    });
}

function saveMenuSettings() {
    const hidden = [];
    CUSTOMER_MENU.filter(m => !m.locked).forEach(m => {
        const el = document.getElementById('menu-toggle-' + m.id);
        if (el && !el.checked) hidden.push(m.id);
    });
    customerMenuHidden = hidden;
    safeLocalStorageSet('ilham_menuHidden', JSON.stringify(hidden));
    renderCustomerNav();
    clearTimeout(window._saveMenuTimer);
    window._saveMenuTimer = setTimeout(() => { if (typeof saveToCloud === 'function') saveToCloud(); }, 800);
}


// ----- Admin: opsi nota (ply & warna kertas) -----
function parsePlyText(text) {
    return String(text || '').split('\n').map(l => l.trim()).filter(Boolean).map(l => {
        const parts = l.split('|');
        const name = parts[0].trim();
        const m = name.match(/\d+/);
        return { name, sheets: m ? Math.min(10, Math.max(1, parseInt(m[0]))) : 2, extra: parseInt(String(parts[1] || '0').replace(/[^0-9]/g, '')) || 0 };
    });
}

function syncNotaAdminInputs() {
    const a = document.getElementById('admin-nota-ply');
    const b = document.getElementById('admin-nota-paper');
    if (a && document.activeElement !== a) a.value = notaPlyOptions.map(o => `${o.name}|${o.extra}`).join('\n');
    if (b && document.activeElement !== b) b.value = notaPaperColors.join('\n');
}

function saveNotaOptions() {
    const ply = parsePlyText(document.getElementById('admin-nota-ply')?.value);
    const colors = String(document.getElementById('admin-nota-paper')?.value || '').split('\n').map(x => x.trim()).filter(Boolean);
    if (ply.length) { notaPlyOptions = ply; safeLocalStorageSet('ilham_notaPly', JSON.stringify(ply)); }
    if (colors.length) { notaPaperColors = colors; safeLocalStorageSet('ilham_notaPaper', JSON.stringify(colors)); }
    renderNotaOptions();
    updateLivePricePreview();
    clearTimeout(window._saveNotaTimer);
    window._saveNotaTimer = setTimeout(() => { if (typeof saveToCloud === 'function') saveToCloud(); }, 800);
}
