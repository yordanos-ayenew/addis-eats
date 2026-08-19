document.querySelector('.category-filters').addEventListener('click', (e) => {
  if (!e.target.classList.contains('filter-btn')) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  e.target.classList.add('active');
  const category = e.target.dataset.filter;
  document.querySelectorAll('.dish-card').forEach(card => {
    const isMatch = category === 'all' || card.dataset.category === category;
    card.style.display = isMatch ? 'flex' : 'none';
  });
});