export default class AzlistTemplate {
    movies;
    constructor(movies) {
        this.movies = movies;
    }
    setMovies = (movies) => {
        this.movies = movies;
    };
    getMoviesHTML = () => {
        if (this.movies.length === 0) {
            return `
        <div class="no-movie">
          <p>No movies found matching your selection.</p>
          <img src="./asset/img/not-icon.png" alt="Not found">
        </div>
      `;
        }
        return `
      <div class="movies-list">
        ${this.movies.map(movie => `
          <div class="movie-item">
            <img src="./asset/img/${movie.thumbnail}" alt="${movie.title}" onerror="this.src=\"./asset/img/not-icon.png\">
            <p>${movie.title}</p>
          </div>
        `).join('')}
      </div>
    `;
    };
}
