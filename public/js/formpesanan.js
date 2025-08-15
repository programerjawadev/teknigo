    let selectedDate = '';
    let selectedTime = '';

    document.querySelectorAll('.date-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedDate = btn.innerText;
        document.querySelectorAll('.date-btn').forEach(b => b.classList.remove('bg-blue-600', 'text-white'));
        btn.classList.add('bg-blue-600', 'text-white');
      });
    });

    document.querySelectorAll('.time-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedTime = btn.innerText;
        document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('bg-blue-600', 'text-white'));
        btn.classList.add('bg-blue-600', 'text-white');
      });
    });

    function handleSubmit(e) {
      e.preventDefault();
      if (!selectedDate || !selectedTime) {
        alert('Harap pilih tanggal dan waktu terlebih dahulu.');
        return;
      }
      alert(`Pemesanan dilanjutkan: ${selectedDate} jam ${selectedTime}`);
    }