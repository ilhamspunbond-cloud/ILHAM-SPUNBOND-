// =========================================================================
// PROGRAM AFILIASI ILHAM SPUNBOND
// - Kode afiliasi otomatis: NAMA/TOKO + nomor unik (cth: NSTORE-4821)
// - Link referral: ?ref=KODE  (hanya untuk customer BARU yang daftar lewat link)
// - Komisi (% bisa diubah di panel admin) dari nilai barang setiap transaksi customer yang diajak
// - Voucher (nilai bisa diubah di panel admin) untuk setiap transaksi LUNAS, dipakai di PO berikutnya
// Koleksi Firestore: affiliates/{KODE}
// =========================================================================

let myAffiliate = null;        // data live dokumen affiliates/{kode saya}
let myAffiliateUnsub = null;

const affRp = (n) => 'Rp ' + Math.round(Number(n) || 0).toLocaleString('id-ID');
const affEsc = (t) => (typeof escapeHtml === 'function' ? escapeHtml(t) : String(t ?? ''));

function fbAffReady() {
    return !!(window.firebaseDb && window.firebaseDeps && window.firebaseDeps.increment && window.firebaseDeps.runTransaction);
}

function waitForFirebaseAff(timeoutMs = 15000) {
    return new Promise((resolve) => {
        const start = Date.now();
        (function check() {
            if (fbAffReady()) return resolve(true);
            if (Date.now() - start > timeoutMs) return resolve(false);
            setTimeout(check, 400);
        })();
    });
}

function normalizeWaNumber(wa) {
    let d = String(wa || '').replace(/\D/g, '');
    if (d.startsWith('0')) d = '62' + d.slice(1);
    return d;
}

// ---------- Kode & link ----------
function slugAffiliateBase(text) {
    const slug = String(text || '')
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
    return slug || 'MEMBER';
}

async function generateUniqueAffiliateCode(baseText) {
    const base = slugAffiliateBase(baseText);
    const { doc, getDoc } = window.firebaseDeps;
    for (let i = 0; i < 8; i++) {
        const digits = i < 6 ? 4 : 5;
        const num = Math.floor(Math.pow(10, digits - 1) + Math.random() * 9 * Math.pow(10, digits - 1));
        const code = `${base}-${num}`;
        const snap = await getDoc(doc(window.firebaseDb, 'affiliates', code));
        if (!snap.exists()) return code;
    }
    return `${base}-${Date.now().toString().slice(-6)}`;
}

function getAffiliateLink(code) {
    const base = location.href.split('#')[0].split('?')[0];
    return `${base}?ref=${encodeURIComponent(code)}`;
}

function captureRefFromUrl() {
    try {
        const params = new URLSearchParams(location.search);
        const ref = (params.get('ref') || '').trim().toUpperCase();
        if (/^[A-Z0-9-]{4,24}$/.test(ref)) {
            safeLocalStorageSet('ilham_pendingRef', ref);
            if (history.replaceState) {
                params.delete('ref');
                const qs = params.toString();
                history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
            }
        }
    } catch (e) { /* abaikan */ }
}

// ---------- Akun afiliasi customer ----------
async function ensureAffiliateAccount() {
    if (!customerProfile || !customerProfile.name || !customerProfile.wa) return null;
    if (!fbAffReady()) return null;
    const { doc, getDoc, setDoc } = window.firebaseDeps;
    const db = window.firebaseDb;
    const myWa = normalizeWaNumber(customerProfile.wa);

    let code = customerProfile.affCode;
    if (code) {
        const snap = await getDoc(doc(db, 'affiliates', code));
        if (snap.exists()) {
            const d = snap.data();
            if (d.wa && normalizeWaNumber(d.wa) !== myWa) code = null;   // kode dipakai orang lain -> buat baru
            else {
                await setDoc(doc(db, 'affiliates', code), {
                    name: customerProfile.name, store: customerProfile.store || '', wa: customerProfile.wa,
                    waNorm: myWa, title: customerProfile.title || 'Bosku', address: customerProfile.address || ''
                }, { merge: true });
                return code;
            }
        }
    }

    if (!code) code = await generateUniqueAffiliateCode(customerProfile.store || customerProfile.name);
    await setDoc(doc(db, 'affiliates', code), {
        code,
        name: customerProfile.name,
        store: customerProfile.store || '',
        wa: customerProfile.wa,
        waNorm: myWa,
        title: customerProfile.title || 'Bosku',
        address: customerProfile.address || '',
        referredBy: customerProfile.referredBy || '',
        createdAt: Date.now(),
        commissionBalance: 0,
        commissionEarnedTotal: 0,
        commissionPaidTotal: 0,
        referralOrders: 0,
        referredCustomers: 0,
        voucherBalance: 0
    });
    customerProfile.affCode = code;
    safeLocalStorageSet('ilham_customerProfile', JSON.stringify(customerProfile));
    return code;
}

function startMyAffiliateSync() {
    if (!fbAffReady() || !customerProfile.affCode) return;
    if (myAffiliateUnsub) { try { myAffiliateUnsub(); } catch (e) {} myAffiliateUnsub = null; }
    const { doc, onSnapshot } = window.firebaseDeps;
    myAffiliateUnsub = onSnapshot(doc(window.firebaseDb, 'affiliates', customerProfile.affCode), (snap) => {
        myAffiliate = snap.exists() ? snap.data() : null;
        renderAffiliateCard();
    }, (err) => console.error('Sinkron afiliasi gagal:', err));
}

async function setupMyAffiliate() {
    try {
        const code = await ensureAffiliateAccount();
        if (code) startMyAffiliateSync();
    } catch (e) {
        console.error('Gagal menyiapkan akun afiliasi:', e);
    }
    renderAffiliateCard();
}

async function applyPendingReferral() {
    const ref = localStorage.getItem('ilham_pendingRef');
    if (!ref || customerProfile.referredBy || !customerProfile.affCode) return;
    if (ref === customerProfile.affCode) { localStorage.removeItem('ilham_pendingRef'); return; }
    try {
        const { doc, getDoc, setDoc, increment } = window.firebaseDeps;
        const db = window.firebaseDb;
        const refSnap = await getDoc(doc(db, 'affiliates', ref));
        if (!refSnap.exists()) { localStorage.removeItem('ilham_pendingRef'); return; }
        const refData = refSnap.data();
        // tidak boleh mengajak diri sendiri (nomor WA sama)
        if (refData.wa && normalizeWaNumber(refData.wa) === normalizeWaNumber(customerProfile.wa)) {
            localStorage.removeItem('ilham_pendingRef'); return;
        }
        customerProfile.referredBy = ref;
        safeLocalStorageSet('ilham_customerProfile', JSON.stringify(customerProfile));
        await setDoc(doc(db, 'affiliates', customerProfile.affCode), { referredBy: ref }, { merge: true });
        await setDoc(doc(db, 'affiliates', ref), { referredCustomers: increment(1) }, { merge: true });
        localStorage.removeItem('ilham_pendingRef');
    } catch (e) {
        console.error('Gagal menerapkan referral:', e);
    }
}

// Dipanggil setelah customer BARU menyelesaikan onboarding
async function affiliateAfterOnboarding() {
    await waitForFirebaseAff();
    if (!fbAffReady()) return;
    await setupMyAffiliate();
    await applyPendingReferral();
}

// Dipanggil setelah profil diedit (nama/toko/WA berubah)
async function affiliateAfterProfileSave() {
    await waitForFirebaseAff();
    if (!fbAffReady()) return;
    await setupMyAffiliate();
}

async function showInviteBanner() {
    const note = document.getElementById('onboard-ref-note');
    const ref = localStorage.getItem('ilham_pendingRef');
    if (!note || !ref || customerProfile.referredBy) return;
    const ok = await waitForFirebaseAff(8000);
    if (!ok) return;
    try {
        const { doc, getDoc } = window.firebaseDeps;
        const snap = await getDoc(doc(window.firebaseDb, 'affiliates', ref));
        if (!snap.exists()) return;
        const d = snap.data();
        note.innerHTML = `🎁 Anda diundang oleh <b>${affEsc(d.store || d.name)}</b>. Daftar sekarang dan dapatkan <b>diskon ${affRp(Math.max(Number(customerDiscountPerPcs) || 0, Number(newCustomerDiscountPerPcs) || 0))}/pcs</b> untuk tas spunbond custom!`;
        note.classList.remove('hidden');
    } catch (e) { /* abaikan */ }
}

// ---------- Tampilan customer ----------
function setTxt(id, val) { const el = document.getElementById(id); if (el) el.textContent = val; }

function renderAffiliateCard() {
    setTxt('aff-pct-text', (Number(affiliateCommissionPct) || 0) + '%');
    setTxt('aff-pct-text-2', (Number(affiliateCommissionPct) || 0) + '%');
    setTxt('aff-voucher-text', (Number(affiliateVoucherPct) || 0) + '%');
    setTxt('aff-voucher-min', (parseInt(voucherMinTasQty) || 0).toLocaleString('id-ID'));
    setTxt('aff-newdisc-text', affRp(Math.max(Number(customerDiscountPerPcs) || 0, Number(newCustomerDiscountPerPcs) || 0)));

    const code = customerProfile && customerProfile.affCode;
    const hasProfile = customerProfile && customerProfile.name && customerProfile.wa;
    setTxt('aff-code', code || (hasProfile ? 'Menyiapkan kode…' : 'Lengkapi profil dulu'));
    const linkEl = document.getElementById('aff-link');
    if (linkEl) linkEl.value = code ? getAffiliateLink(code) : '';

    const a = myAffiliate || {};
    setTxt('aff-commission-balance', affRp(a.commissionBalance));
    setTxt('aff-commission-total', affRp(a.commissionEarnedTotal));
    setTxt('aff-referred-customers', (a.referredCustomers || 0) + ' orang');
    setTxt('aff-referral-orders', (a.referralOrders || 0) + ' PO');
    setTxt('aff-voucher-count', affRp(a.voucherBalance));

    // voucher di area keranjang
    const vCount = Math.floor(a.voucherBalance || 0);
    const box = document.getElementById('voucher-box');
    const chk = document.getElementById('use-voucher');
    if (box) box.classList.toggle('hidden', vCount <= 0);
    if (chk && vCount <= 0) chk.checked = false;
    setTxt('voucher-box-count', affRp(vCount));
    if (typeof renderCartItems === 'function') renderCartItems();   // harga & diskon ikut diperbarui
    if (typeof updateLivePricePreview === 'function') { try { updateLivePricePreview(); } catch (e) {} }
}

function getVoucherDiscountForCart() {
    const chk = document.getElementById('use-voucher');
    if (chk && chk.checked && myAffiliate && (myAffiliate.voucherBalance || 0) > 0) {
        return Math.floor(myAffiliate.voucherBalance);   // seluruh saldo; dibatasi nilai barang saat hitung total
    }
    return 0;
}

async function copyAffiliateLink() {
    const code = customerProfile.affCode;
    if (!code) return alert('Kode afiliasi belum siap. Lengkapi profil dan pastikan internet aktif.');
    const link = getAffiliateLink(code);
    try {
        await navigator.clipboard.writeText(link);
        alert('Link afiliasi berhasil disalin!');
    } catch (e) {
        prompt('Salin link afiliasi Anda:', link);
    }
}

function affiliateShareText() {
    const code = customerProfile.affCode;
    return `Halo! Mau bikin tas spunbond custom (sablon/DTF) untuk toko atau usaha Anda? Pesan di ${storeName} lewat link ini dan dapat diskon ${affRp(Math.max(Number(customerDiscountPerPcs) || 0, Number(newCustomerDiscountPerPcs) || 0))}/pcs untuk tas spunbond 👉 ${getAffiliateLink(code)}\nKode referral: ${code}`;
}

function shareAffiliateWhatsApp() {
    if (!customerProfile.affCode) return alert('Kode afiliasi belum siap. Lengkapi profil dan pastikan internet aktif.');
    const url = 'https://wa.me/?text=' + encodeURIComponent(affiliateShareText());
    if (!window.open(url, '_blank')) window.location.href = url;
}

function requestCommissionPayout() {
    const a = myAffiliate || {};
    if (!customerProfile.affCode || !(a.commissionBalance > 0)) return alert('Belum ada komisi yang bisa dicairkan.');
    const msg = `Halo Admin ${storeName}, saya ingin mencairkan komisi afiliasi.\n\nKode afiliasi: ${customerProfile.affCode}\nNama: ${customerProfile.name}${customerProfile.store ? ' (' + customerProfile.store + ')' : ''}\nKomisi tersedia: ${affRp(a.commissionBalance)}\n\nMohon info proses pencairannya. Terima kasih 🙏`;
    const url = `https://wa.me/${String(ownerWaNumber).replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;
    if (!window.open(url, '_blank')) window.location.href = url;
}

// ---------- Data tambahan di dokumen PO ----------
function affiliateOrderFields(netGoods, voucherDiscount, tasQty) {
    const ownCode = customerProfile.affCode || '';
    const refCode = (customerProfile.referredBy && customerProfile.referredBy !== ownCode) ? customerProfile.referredBy : '';
    const pct = Number(affiliateCommissionPct) || 0;
    const vPct = Number(affiliateVoucherPct) || 0;
    const qualifies = (tasQty || 0) >= (parseInt(voucherMinTasQty) || 0) && (tasQty || 0) > 0;   // hanya yang pesan tas spunbond minimal sekian pcs
    return {
        customerCode: ownCode,
        brand: customerProfile.store || '',
        refCode,
        voucherUsed: Math.round(voucherDiscount || 0),
        affiliateCommissionPct: pct,
        affiliateCommission: refCode ? Math.round((netGoods || 0) * pct / 100) : 0,
        voucherEarnPct: vPct,
        voucherEarned: (ownCode && qualifies) ? Math.round((netGoods || 0) * vPct / 100) : 0
    };
}

// ---------- Voucher (atomik) ----------
async function consumeVoucher(amount) {
    if (!fbAffReady() || !customerProfile.affCode) throw new Error('Akun afiliasi belum siap');
    const { doc, runTransaction } = window.firebaseDeps;
    const ref = doc(window.firebaseDb, 'affiliates', customerProfile.affCode);
    await runTransaction(window.firebaseDb, async (tx) => {
        const snap = await tx.get(ref);
        const bal = snap.exists() ? (snap.data().voucherBalance || 0) : 0;
        if (!(amount > 0) || bal < amount) throw new Error('Saldo voucher tidak cukup');
        tx.update(ref, { voucherBalance: bal - amount });
    });
}

async function refundVoucher(amount) {
    if (!fbAffReady() || !customerProfile.affCode || !(amount > 0)) return;
    const { doc, setDoc, increment } = window.firebaseDeps;
    await setDoc(doc(window.firebaseDb, 'affiliates', customerProfile.affCode), { voucherBalance: increment(amount) }, { merge: true });
}

// ---------- Admin: kredit komisi + voucher saat PO LUNAS (sekali per PO) ----------
async function creditAffiliateForOrder(orderId) {
    if (!fbAffReady()) return null;
    const { doc, runTransaction, increment } = window.firebaseDeps;
    const db = window.firebaseDb;
    let result = { commission: 0, refCode: '', voucher: 0 };
    await runTransaction(db, async (tx) => {
        const oRef = doc(db, 'orders', orderId);
        const snap = await tx.get(oRef);
        if (!snap.exists()) return;
        const o = snap.data();
        const upd = {};
        const c = Number(o.affiliateCommission) || 0;
        if (o.refCode && c > 0 && !o.affiliateCredited) {
            tx.set(doc(db, 'affiliates', o.refCode), {
                commissionBalance: increment(c),
                commissionEarnedTotal: increment(c),
                referralOrders: increment(1)
            }, { merge: true });
            upd.affiliateCredited = true;
            result.commission = c; result.refCode = o.refCode;
        }
        if (o.customerCode && !o.voucherIssued) {
            const earned = Number(o.voucherEarned) || 0;
            const patch = { paidOrders: increment(1) };
            if (earned > 0) patch.voucherBalance = increment(earned);
            tx.set(doc(db, 'affiliates', o.customerCode), patch, { merge: true });
            upd.voucherIssued = true;
            result.voucher = earned;
        }
        if (Object.keys(upd).length) tx.set(oRef, upd, { merge: true });
    });
    return result;
}

// ---------- Admin: koreksi saat PO dihapus/dibatalkan ----------
async function reverseAffiliateForOrder(orderId) {
    if (!fbAffReady()) return;
    const { doc, runTransaction } = window.firebaseDeps;
    const db = window.firebaseDb;
    await runTransaction(db, async (tx) => {
        const oSnap = await tx.get(doc(db, 'orders', orderId));
        if (!oSnap.exists()) return;
        const o = oSnap.data();
        const buyerRef = o.customerCode ? doc(db, 'affiliates', o.customerCode) : null;
        const refRef = (o.refCode && o.affiliateCredited) ? doc(db, 'affiliates', o.refCode) : null;
        const buyerSnap = buyerRef ? await tx.get(buyerRef) : null;
        const refSnap = refRef ? await tx.get(refRef) : null;

        if (buyerSnap && buyerSnap.exists()) {
            const d = buyerSnap.data();
            let bal = d.voucherBalance || 0;
            const upd = {};
            if (o.voucherUsed > 0) bal += Math.round(o.voucherUsed);          // saldo voucher yang dipakai dikembalikan
            if (o.voucherIssued) {                                           // voucher hadiah PO ini ditarik
                bal = Math.max(0, bal - (Number(o.voucherEarned) || 0));
                upd.paidOrders = Math.max(0, (d.paidOrders || 0) - 1);
            }
            upd.voucherBalance = bal;
            tx.update(buyerRef, upd);
        }
        if (refSnap && refSnap.exists()) {
            const d = refSnap.data();
            const c = Number(o.affiliateCommission) || 0;
            tx.update(refRef, {
                commissionBalance: Math.max(0, (d.commissionBalance || 0) - c),
                commissionEarnedTotal: Math.max(0, (d.commissionEarnedTotal || 0) - c),
                referralOrders: Math.max(0, (d.referralOrders || 0) - 1)
            });
        }
    });
}

// ---------- Panel admin ----------
function syncAffiliateAdminInputs() {
    const p = document.getElementById('admin-aff-percent');
    const v = document.getElementById('admin-aff-voucher');
    const vm = document.getElementById('admin-aff-voucher-min');
    if (p && document.activeElement !== p) p.value = affiliateCommissionPct;
    if (v && document.activeElement !== v) v.value = affiliateVoucherPct;
    if (vm && document.activeElement !== vm) vm.value = voucherMinTasQty;
    const c1 = document.getElementById('admin-cust-disc');
    const c2 = document.getElementById('admin-newcust-disc');
    if (c1 && document.activeElement !== c1) c1.value = customerDiscountPerPcs;
    if (c2 && document.activeElement !== c2) c2.value = newCustomerDiscountPerPcs;
}

function saveCustomerDiscountSettings() {
    const c1 = document.getElementById('admin-cust-disc');
    const c2 = document.getElementById('admin-newcust-disc');
    if (c1) { customerDiscountPerPcs = Math.max(0, parseInt(c1.value) || 0); safeLocalStorageSet('ilham_custDisc', customerDiscountPerPcs); }
    if (c2) { newCustomerDiscountPerPcs = Math.max(0, parseInt(c2.value) || 0); safeLocalStorageSet('ilham_newCustDisc', newCustomerDiscountPerPcs); }
    renderAffiliateCard();
    clearTimeout(window._saveDiscTimer);
    window._saveDiscTimer = setTimeout(() => { if (typeof saveToCloud === 'function') saveToCloud(); }, 800);
}

function saveAffiliateSettings() {
    const p = document.getElementById('admin-aff-percent');
    const v = document.getElementById('admin-aff-voucher');
    const vm = document.getElementById('admin-aff-voucher-min');
    if (p) {
        let pct = parseFloat(p.value);
        if (isNaN(pct) || pct < 0) pct = 0;
        if (pct > 100) pct = 100;
        affiliateCommissionPct = pct;
        safeLocalStorageSet('ilham_affCommPct', pct);
    }
    if (v) {
        let vp = parseFloat(v.value);
        if (isNaN(vp) || vp < 0) vp = 0;
        if (vp > 100) vp = 100;
        affiliateVoucherPct = vp;
        safeLocalStorageSet('ilham_affVoucherPct', vp);
    }
    if (vm) {
        voucherMinTasQty = Math.max(0, parseInt(vm.value) || 0);
        safeLocalStorageSet('ilham_voucherMinQty', voucherMinTasQty);
    }
    renderAffiliateCard();
    clearTimeout(window._saveAffTimer);
    window._saveAffTimer = setTimeout(() => { if (typeof saveToCloud === 'function') saveToCloud(); }, 800);
}

async function loadAffiliateAdmin() {
    const box = document.getElementById('affiliate-admin-container');
    if (!box) return;
    const ok = await waitForFirebaseAff(6000);
    if (!ok) { box.innerHTML = '<p class="text-[10px] text-rose-300 italic">Firebase belum terhubung, daftar afiliasi tidak bisa dimuat.</p>'; return; }
    box.innerHTML = '<p class="text-[10px] text-slate-400 italic">Memuat daftar afiliasi…</p>';
    try {
        const { collection, getDocs } = window.firebaseDeps;
        const snap = await getDocs(collection(window.firebaseDb, 'affiliates'));
        const list = [];
        snap.forEach(d => list.push(d.data()));
        list.sort((a, b) => (b.commissionBalance || 0) - (a.commissionBalance || 0));
        if (list.length === 0) { box.innerHTML = '<p class="text-[10px] text-slate-500 italic">Belum ada member afiliasi.</p>'; return; }
        box.innerHTML = list.map(a => {
            const code = affEsc(a.code);
            const wa = normalizeWaNumber(a.wa);
            return `
            <div class="bg-slate-900 p-2.5 rounded-lg border border-slate-700 text-[11px] space-y-1.5">
                <div class="flex justify-between items-start gap-2">
                    <div class="min-w-0">
                        <div class="font-bold text-amber-300 truncate">${code}</div>
                        <div class="text-slate-300 truncate">${affEsc(a.store || a.name)}${a.store ? ' · ' + affEsc(a.name) : ''}</div>
                    </div>
                    <a href="https://wa.me/${wa}" target="_blank" class="text-emerald-400 font-semibold flex-shrink-0">💬 WA</a>
                </div>
                <div class="grid grid-cols-2 gap-x-3 gap-y-0.5 text-slate-400">
                    <span>Komisi tersedia: <b class="text-emerald-300">${affRp(a.commissionBalance)}</b></span>
                    <span>Total komisi: <b class="text-slate-200">${affRp(a.commissionEarnedTotal)}</b></span>
                    <span>Sudah dibayar: <b class="text-slate-200">${affRp(a.commissionPaidTotal)}</b></span>
                    <span>Saldo voucher: <b class="text-slate-200">${affRp(a.voucherBalance)}</b></span>
                    <span>Customer diajak: <b class="text-slate-200">${a.referredCustomers || 0}</b></span>
                    <span>PO referral lunas: <b class="text-slate-200">${a.referralOrders || 0}</b></span>
                </div>
                ${(a.commissionBalance > 0) ? `<button type="button" onclick="payAffiliateCommission('${code}')" class="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-1.5 rounded-lg cursor-pointer">💸 Tandai Komisi Sudah Dibayar (${affRp(a.commissionBalance)})</button>` : ''}
            </div>`;
        }).join('');
    } catch (e) {
        console.error(e);
        box.innerHTML = '<p class="text-[10px] text-rose-300 italic">Gagal memuat daftar afiliasi (cek aturan Firestore).</p>';
    }
}

async function payAffiliateCommission(code) {
    if (!fbAffReady()) return;
    const { doc, runTransaction } = window.firebaseDeps;
    const db = window.firebaseDb;
    const ref = doc(db, 'affiliates', code);
    let paid = 0;
    try {
        const preview = await window.firebaseDeps.getDoc(ref);
        const bal = preview.exists() ? (preview.data().commissionBalance || 0) : 0;
        if (bal <= 0) return alert('Tidak ada komisi yang perlu dibayar.');
        if (!confirm(`Tandai komisi ${affRp(bal)} untuk ${code} sudah dibayar?\nPastikan transfer sudah dilakukan.`)) return;
        await runTransaction(db, async (tx) => {
            const snap = await tx.get(ref);
            const d = snap.data() || {};
            paid = d.commissionBalance || 0;
            tx.update(ref, { commissionBalance: 0, commissionPaidTotal: (d.commissionPaidTotal || 0) + paid });
        });
        alert(`Tercatat: komisi ${affRp(paid)} untuk ${code} sudah dibayar.`);
    } catch (e) {
        console.error(e);
        alert('Gagal mencatat pembayaran komisi. Coba lagi.');
    }
    loadAffiliateAdmin();
}

// ---------- Masuk dengan nomor WA (akun yang sudah didaftarkan) ----------
async function findAffiliateByWa(wa) {
    const ok = await waitForFirebaseAff(8000);
    if (!ok) throw new Error('Firebase belum terhubung');
    const { collection, query, where, getDocs } = window.firebaseDeps;
    const col = collection(window.firebaseDb, 'affiliates');
    const norm = normalizeWaNumber(wa);
    const pick = (snap) => { let r = null; snap.forEach(d => { if (!r) r = d.data(); }); return r; };

    let found = pick(await getDocs(query(col, where('waNorm', '==', norm))));
    if (found) return found;
    // akun lama yang belum punya field waNorm: cari berdasarkan variasi format nomor
    const variants = [...new Set([String(wa).trim(), norm, '+' + norm, '0' + norm.slice(2)])];
    return pick(await getDocs(query(col, where('wa', 'in', variants))));
}

function setLoginMsg(text, isError) {
    const el = document.getElementById('login-msg');
    if (!el) return;
    el.textContent = text || '';
    el.classList.toggle('hidden', !text);
    el.classList.toggle('text-rose-600', !!isError);
}

function showRegisterForm() {
    document.getElementById('onboard-register-section')?.classList.remove('hidden');
    document.getElementById('show-register-btn')?.classList.add('hidden');
}

async function loginWithWa() {
    const input = document.getElementById('login-wa');
    const btn = document.getElementById('login-btn');
    const wa = (input?.value || '').trim();
    if (normalizeWaNumber(wa).length < 9) return setLoginMsg('Masukkan nomor WhatsApp yang valid, ya.', true);
    setLoginMsg('Mencari akun Anda…');
    if (btn) btn.disabled = true;
    try {
        const acc = await findAffiliateByWa(wa);
        if (!acc) {
            setLoginMsg('Nomor ini belum terdaftar. Silakan daftar baru di bawah, atau hubungi admin agar nomor Anda didaftarkan.', true);
            showRegisterForm();
            return;
        }
        customerProfile = {
            title: acc.title || 'Bosku',
            name: acc.name,
            wa: acc.wa || wa,
            address: acc.address || '',
            store: acc.store || '',
            affCode: acc.code,
            referredBy: acc.referredBy || ''
        };
        safeLocalStorageSet('ilham_customerProfile', JSON.stringify(customerProfile));
        localStorage.removeItem('ilham_pendingRef');
        document.getElementById('onboarding-modal')?.classList.add('hidden');
        updateUIWithProfile();
        loadCustomerProfileToOrder();
        startMyAffiliateSync();
        renderAffiliateCard();
        if (typeof speakAiGreeting === 'function') speakAiGreeting();
        if (!customerProfile.address) {
            alert('Selamat datang kembali! Alamat pengiriman Anda belum terisi, silakan lengkapi dulu di profil.');
            openProfileModal();
        }
    } catch (e) {
        console.error(e);
        setLoginMsg('Gagal terhubung ke server. Periksa internet Anda lalu coba lagi.', true);
    } finally {
        if (btn) btn.disabled = false;
    }
}

function logoutCustomer() {
    if (!confirm('Keluar dari akun ini? Data akun tetap tersimpan, Anda bisa masuk lagi dengan nomor WhatsApp.')) return;
    try {
        localStorage.removeItem('ilham_customerProfile');
        localStorage.removeItem('ilham_pendingRef');
    } catch (e) {}
    location.reload();
}

// ---------- Admin: daftarkan customer ----------
async function adminRegisterCustomer() {
    const val = (id) => (document.getElementById(id)?.value || '').trim();
    const name = val('reg-name'), store = val('reg-store'), wa = val('reg-wa'), address = val('reg-address');
    if (!name || normalizeWaNumber(wa).length < 9) return alert('Nama dan nomor WhatsApp wajib diisi dengan benar.');
    const ok = await waitForFirebaseAff(6000);
    if (!ok) return alert('Firebase belum terhubung, coba lagi.');
    try {
        const { doc, setDoc } = window.firebaseDeps;
        const db = window.firebaseDb;
        const existing = await findAffiliateByWa(wa);
        if (existing) {
            const patch = { waNorm: normalizeWaNumber(wa) };
            if (name) patch.name = name;
            if (store) patch.store = store;
            if (address) patch.address = address;
            await setDoc(doc(db, 'affiliates', existing.code), patch, { merge: true });
            alert(`Nomor ini sudah terdaftar dengan kode ${existing.code}. Data nama/toko/alamat sudah diperbarui.`);
        } else {
            const code = await generateUniqueAffiliateCode(store || name);
            await setDoc(doc(db, 'affiliates', code), {
                code, name, store, wa, waNorm: normalizeWaNumber(wa), title: 'Bosku', address,
                referredBy: '', createdAt: Date.now(), createdBy: 'admin',
                commissionBalance: 0, commissionEarnedTotal: 0, commissionPaidTotal: 0,
                referralOrders: 0, referredCustomers: 0, voucherBalance: 0, paidOrders: 0
            });
            alert(`Customer terdaftar! Kode afiliasi: ${code}\nCustomer tinggal masuk dengan nomor WhatsApp-nya.`);
        }
        ['reg-name', 'reg-store', 'reg-wa', 'reg-address'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
        loadAffiliateAdmin();
    } catch (e) {
        console.error(e);
        alert('Gagal mendaftarkan customer. Cek koneksi / aturan Firestore.');
    }
}

// ---------- Init ----------
function initAffiliate() {
    captureRefFromUrl();
    syncAffiliateAdminInputs();
    renderAffiliateCard();
    showInviteBanner();
    if (customerProfile && customerProfile.name && customerProfile.wa) {
        // Customer lama: referral tidak berlaku (hanya untuk customer baru yang daftar lewat link)
        if (!customerProfile.referredBy) localStorage.removeItem('ilham_pendingRef');
        waitForFirebaseAff().then((ok) => { if (ok) setupMyAffiliate(); });
    }
}

console.log('✅ affiliate.js dimuat.');
