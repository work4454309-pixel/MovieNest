
const movies = [
  {
    title: "Action Movie (2026)",
    category: "Action Movies",
    poster: "https://placehold.co/100x130/222/fff?text=Action",
    description: "Latest action movie."
  },
  {
    title: "Adventure Movie (2026)",
    category: "Adventure Movies",
    poster: "https://placehold.co/100x130/222/fff?text=Adventure",
    description: "Latest adventure movie."
  },
  {
    title: "Latest Web Series (2026)",
    category: "Web Series",
    poster: "https://placehold.co/100x130/222/fff?text=Series",
    description: "Latest web series."
  }
];

function renderMovies(list) {
  const container = document.getElementById("movies");

  if (!list.length) {
    container.innerHTML = "<p>No movies found.</p>";
    return;
  }

  container.innerHTML = list.map(movie => `
    <div class="movie">
      <img src="${movie.poster}" alt="Movie poster">

      <div class="movie-info">
        <h3>${movie.title}</h3>
        <span class="category">${movie.category}</span>
        <p>${movie.description}</p>
      </div>
    </div>
  `).join("");
}

function renderTrending() {
  const container = document.getElementById("trending");

  container.innerHTML = movies.slice(0, 3).map(movie => `
    <div class="movie">
      <img src="${movie.poster}" alt="Movie poster">

      <div class="movie-info">
        <h3>${movie.title}</h3>
        <span class="category">${movie.category}</span>
      </div>
    </div>
  `).join("");
}

function searchMovies() {
  const query = document
    .getElementById("search")
    .value.toLowerCase();

  const results = movies.filter(movie =>
    movie.title.toLowerCase().includes(query) ||
    movie.category.toLowerCase().includes(query)
  );

  renderMovies(results);
}

renderTrending();
renderMovies(movies);
