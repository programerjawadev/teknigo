        let ratings = { main: 0 };
        const ratingTexts = {
            1: "Sangat Buruk 😞",
            2: "Kurang Memuaskan 😐",
            3: "Cukup Baik 🙂",
            4: "Baik Sekali 😊",
            5: "Luar Biasa! 🌟"
        };

        document.getElementById('mainRating').addEventListener('click', function(e) {
            if (e.target.classList.contains('star')) {
                const rating = parseInt(e.target.dataset.rating);
                ratings.main = rating;
                updateMainStars(rating);
                updateRatingText(rating);
                checkSubmitButton();
            }
        });

        function updateMainStars(rating) {
            document.querySelectorAll('.star').forEach((star, index) => {
                star.classList.toggle('text-yellow-400', index < rating);
                star.classList.toggle('text-gray-300', index >= rating);
            });
        }

        function updateRatingText(rating) {
            document.getElementById('ratingText').textContent = ratingTexts[rating];
        }

        document.getElementById('commentText').addEventListener('input', function() {
            document.getElementById('charCount').textContent = this.value.length;
        });

        document.querySelectorAll('.quick-comment').forEach(el => {
            el.addEventListener('click', () => {
                const textarea = document.getElementById('commentText');
                textarea.value += (textarea.value ? '. ' : '') + el.textContent;
                textarea.dispatchEvent(new Event('input'));
            });
        });

        function checkSubmitButton() {
            document.getElementById('submitBtn').disabled = ratings.main === 0;
        }

        function submitReview() {
            if (ratings.main === 0) return alert('Silakan beri rating dahulu.');
            alert('Terima kasih! Ulasan Anda telah dikirim.');
        }

        function skipReview() {
            if (confirm('Lewati ulasan?')) {
                alert('Ulasan bisa diberikan nanti dari riwayat.');
            }
        }

        function goBack() {
            alert('Kembali ke halaman sebelumnya');
        }