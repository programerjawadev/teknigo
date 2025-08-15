    function goBack() {
      alert('Kembali ke halaman sebelumnya');
    }
    function filterByStatus(status) {
      document.querySelectorAll('.filter-tab').forEach(tab => tab.classList.remove('bg-indigo-500', 'text-white', 'border-indigo-500'));
      event.target.classList.add('bg-indigo-500', 'text-white', 'border-indigo-500');
      console.log('Filter by:', status);
    }
    function viewServiceDetail(id) {
      alert('Detail servis ID: ' + id);
    }
    function newService() {
      alert('Pesan servis baru');
    }
    document.querySelector('.search-input').addEventListener('input', function(e) {
      const term = e.target.value.toLowerCase();
      document.querySelectorAll('.service-card').forEach(card => {
        card.style.display = card.textContent.toLowerCase().includes(term) ? 'block' : 'none';
      });
    });