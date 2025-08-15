        // Fungsi kembali ke halaman sebelumnya
function goBack() {
    alert('Kembali ke halaman sebelumnya');
}

// Tandai semua sebagai sudah dibaca
function markAllRead() {
    document.querySelectorAll('.unread').forEach(item => {
        item.classList.remove('unread');
    });
    updateNotificationBadge();
    alert('Semua notifikasi telah ditandai sebagai sudah dibaca');
}

// Hapus semua notifikasi
function clearAll() {
    if (confirm('Hapus semua notifikasi?')) {
        document.querySelectorAll('.notification-item').forEach(item => {
            item.remove();
        });
        document.querySelector('#notification-list').innerHTML = `
            <div class="text-center text-gray-500 py-16">
                <div class="text-4xl mb-4">🔔</div>
                <p class="text-lg font-semibold">Tidak Ada Notifikasi</p>
                <p class="text-sm">Semua notifikasi telah dihapus. Notifikasi baru akan muncul di sini.</p>
            </div>
        `;
        updateNotificationBadge();
    }
}

// Filter notifikasi berdasarkan tipe
function filterNotifications(type) {
    document.querySelectorAll('.filter-tab').forEach(tab => tab.classList.remove('bg-indigo-500', 'text-white'));
    event.target.classList.add('bg-indigo-500', 'text-white');

    document.querySelectorAll('.notification-item').forEach(item => {
        if (type === 'all') {
            item.style.display = 'flex';
        } else if (type === 'unread') {
            item.style.display = item.classList.contains('unread') ? 'flex' : 'none';
        } else {
            item.style.display = item.dataset.type === type ? 'flex' : 'none';
        }
    });

    document.querySelectorAll('.notification-group').forEach(group => {
        const visible = group.querySelectorAll('.notification-item[style*="flex"]').length;
        group.style.display = visible > 0 ? 'block' : 'none';
    });
}

// Buka detail notifikasi
function openNotification(id) {
    const item = document.querySelector(`.notification-item[data-id="${id}"]`);
    if (item.classList.contains('unread')) {
        item.classList.remove('unread');
        updateNotificationBadge();
    }
    alert(`Membuka notifikasi ID: ${id}`);
}

// Hapus satu notifikasi
function deleteNotification(id) {
    const item = document.querySelector(`.notification-item[data-id="${id}"]`);
    item.remove();
    updateNotificationBadge();
}

// Aksi tambahan
function trackTechnician(id) {
    alert(`Melacak teknisi untuk ID: ${id}`);
}

function contactTechnician(id) {
    alert(`Menghubungi teknisi ID: ${id}`);
}

function usePromo() {
    alert('Menggunakan promo');
}

function giveRating(id) {
    alert(`Memberikan rating untuk ID: ${id}`);
}

function skipRating(id) {
    alert('Rating akan diingatkan nanti');
}

function scheduleService() {
    alert('Membuka halaman penjadwalan');
}

// Perbarui jumlah badge
function updateNotificationBadge() {
    const unreadCount = document.querySelectorAll('.notification-item.unread').length;
    const badge = document.querySelector('.notification-badge');
    if (badge) {
        badge.textContent = unreadCount;
        badge.style.display = unreadCount > 0 ? 'block' : 'none';
    }
}

// Inisialisasi saat load
document.addEventListener('DOMContentLoaded', () => {
    updateNotificationBadge();
});
