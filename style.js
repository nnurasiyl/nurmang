const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.manga-card');
const searchInput = document.getElementById('search');

let activeFilter = 'all';

// Фильтрация по жанру
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    activeFilter = btn.dataset.filter;
    updateCards();
  });
});

// Фильтрация по поиску
searchInput.addEventListener('input', updateCards);

// Основная функция обновления карточек
function updateCards() {
  const query = searchInput.value.toLowerCase().trim();

  cards.forEach(card => {
    const title = card.querySelector('h3').textContent.toLowerCase();
    const categories = card.dataset.cat.split(' ');

    const matchesFilter = activeFilter === 'all' || categories.includes(activeFilter);
    const matchesSearch = query === '' || title.includes(query);

    if (matchesFilter && matchesSearch) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}

// Плавное появление карточек при загрузке
window.addEventListener('DOMContentLoaded', () => {
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add('show');
    }, index * 100);
  });
});