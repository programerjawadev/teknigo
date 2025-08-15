let currentMethod = 'gps';
let selectedAddress = document.querySelector('.address-item.selected');

function selectMethod(method) {
    currentMethod = method;

    document.querySelectorAll('.method-btn').forEach(btn => btn.classList.remove('bg-blue-50', 'border-blue-500'));
    event.target.closest('.method-btn').classList.add('bg-blue-50', 'border-blue-500');

    document.getElementById('manualInput').classList.toggle('hidden', method !== 'manual');
    document.getElementById('savedAddresses').classList.toggle('hidden', method === 'manual');
}

function getCurrentLocation() {
    const statusEl = document.getElementById('locationStatus');
    const statusText = statusEl.querySelector('.status-text');
    const statusIcon = statusEl.querySelector('.status-icon');

    statusEl.classList.remove('hidden', 'bg-red-100', 'border-red-500', 'text-red-600');
    statusEl.classList.add('bg-green-100', 'border-green-500', 'text-green-700');
    statusText.textContent = 'Mencari lokasi...';
    statusIcon.textContent = '⏳';

    setTimeout(() => {
    statusText.textContent = 'Lokasi ditemukan: Jl. Raya ITS No. 123, Sukolilo, Surabaya';
    statusIcon.textContent = '✅';
    }, 2000);
}

function selectAddress(el) {
    document.querySelectorAll('.address-item').forEach(item => item.classList.remove('bg-blue-50', 'border-blue-500', 'selected'));
    el.classList.add('bg-blue-50', 'border-blue-500', 'selected');
    selectedAddress = el;
}

function editAddress(event) {
    event.stopPropagation();
    alert('Edit alamat feature - akan membuka form edit');
}

function deleteAddress(event) {
    event.stopPropagation();
    if (confirm('Hapus alamat ini?')) {
    event.target.closest('.address-item').remove();
    }
}

function confirmLocation() {
    if (currentMethod === 'gps') {
    alert('Lokasi GPS dikonfirmasi!');
    } else if (currentMethod === 'manual') {
    alert('Alamat manual dikonfirmasi!');
    } else if (currentMethod === 'saved' && selectedAddress) {
    const name = selectedAddress.querySelector('.font-semibold').textContent;
    alert(`Alamat "${name}" dikonfirmasi!`);
    } else {
    alert('Silakan pilih alamat terlebih dahulu');
    }
}