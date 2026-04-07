const API_KEY = '38a614c422c5de23d36ce149eab85604';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';

const moviesContainer = document.getElementById('movies-container');
const searchInput = document.getElementById('search');

async function getMovies(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      let message = res.statusText;
      try {
        const errorData = await res.json();
        message = errorData.status_message || message;
      } catch {
        // ignore JSON parse error
      }
      showMessage(`Error ${res.status}: ${message}`);
      return;
    }

    const data = await res.json();
    if (!data.results || data.results.length === 0) {
      showMessage('لا توجد نتائج لعرضها. حاول بحثًا آخر.');
      return;
    }

    showMovies(data.results);
  } catch (error) {
    console.error('Fetch error:', error);
    showMessage('حدث خطأ في الاتصال. تأكد من اتصال الإنترنت أو اعد تحميل الصفحة.');
  }
}

function showMessage(message) {
  moviesContainer.innerHTML = `
    <div class="message">${message}</div>
  `;
}

function showMovies(movies) {
  moviesContainer.innerHTML = '';
  movies.forEach(movie => {
    const { title, poster_path } = movie;
    const movieEl = document.createElement('div');
    movieEl.classList.add('card');
    movieEl.innerHTML = `
      <img src="${poster_path ? IMG_URL + poster_path : 'https://via.placeholder.com/500x750?text=No+Image'}" alt="${title}">
      <h3>${title}</h3>
    `;
    moviesContainer.appendChild(movieEl);
  });
}

function init() {
  if (!moviesContainer || !searchInput) {
    console.error('DOM elements missing: moviesContainer or searchInput');
    return;
  }

  getMovies(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);

  searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
      const searchTerm = e.target.value.trim();
      if (searchTerm) {
        getMovies(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(searchTerm)}`);
      }
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}