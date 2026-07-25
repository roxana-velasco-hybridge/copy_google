const form = document.getElementById('search-form');
const input = document.getElementById('search-input');
const lucky = document.getElementById('lucky-btn');

function redirectToGoogle(query) {
  const trimmedQuery = query.trim();
  if (!trimmedQuery) return;
  const encoded = encodeURIComponent(trimmedQuery);
  window.location.href = `https://google.com/search?q=${encoded}`;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  redirectToGoogle(input.value);
});

lucky.addEventListener('click', () => {
  redirectToGoogle(input.value);
});

input.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    event.preventDefault();
    redirectToGoogle(input.value);
  }
});
