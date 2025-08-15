let selectedPayment = 'cash';
let originalTotal = 180000;
let currentTotal = 180000;

function goBack() {
    alert('Kembali ke halaman sebelumnya');
}

function selectPayment(method) {
    selectedPayment = method;

    document.querySelectorAll('.payment-option').forEach(option => {
    option.classList.remove('border-blue-500', 'bg-blue-50');
    });

    event.currentTarget.classList.add('border-blue-500', 'bg-blue-50');

    document.querySelectorAll('.payment-details').forEach(detail => {
    detail.classList.add('hidden');
    });

    if (method === 'transfer') {
    document.getElementById('transferDetails').classList.remove('hidden');
    } else if (method === 'qris') {
    document.getElementById('qrisDetails').classList.remove('hidden');
    }
}

function selectPromo(code) {
    document.getElementById('promoCode').value = code;
    applyPromo();
}

function applyPromo() {
    const promoCode = document.getElementById('promoCode').value.toUpperCase();
    let discount = 0;

    switch (promoCode) {
    case 'SERVIS10': discount = 0.10; break;
    case 'NEWUSER': discount = 0.15; break;
    case 'WEEKEND': discount = 0.05; break;
    default:
        alert('Kode promo tidak valid');
        return;
    }

    currentTotal = originalTotal * (1 - discount);
    updateTotal();
    alert(`Promo berhasil diterapkan! Diskon ${discount * 100}%`);
}

function updateTotal() {
    document.getElementById('totalAmount').textContent = new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', minimumFractionDigits: 0
    }).format(currentTotal);
}

function copyText(text) {
    navigator.clipboard.writeText(text).then(() => alert('Nomor rekening berhasil disalin'));
}

function processPayment() {
    if (selectedPayment === 'cash') {
    alert('Pesanan dikonfirmasi! Silakan bayar tunai kepada teknisi setelah servis selesai.');
    } else if (selectedPayment === 'transfer') {
    alert('Silakan lakukan transfer dan upload bukti pembayaran.');
    } else if (selectedPayment === 'qris') {
    alert('Silakan scan QR Code dengan aplikasi e-wallet Anda.');
    }
}

document.addEventListener('DOMContentLoaded', updateTotal);