document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('article');

    cards.forEach(card => {
        card.addEventListener('click', function() {
            const detail = this.querySelector('.detail');
            if (detail) {
                if (detail.style.display === 'none' || detail.style.display === '') {
                    detail.style.display = 'block';
                } else {
                    detail.style.display = 'none';
                }
            }
        });
    });
});
