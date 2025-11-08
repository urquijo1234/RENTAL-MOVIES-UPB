export default class MovieCommentTemplate {
    movies;
    constructor(movies) {
        this.movies = movies;
    }
    setMovies = (movies) => {
        this.movies = movies;
    };
    getMoviesHTML = () => {
        const movie = this.movies[0]; // Solo la primera película filtrada
        if (!movie) {
            return `
      <div class="no-movie">
        <p>The movie was not found.</p>
        <img src="./asset/img/not-found-image.png" alt="Not found" style="width: 100%; max-width: 500px; margin-top: 20px;">
      </div>
    `;
        }
        return `
    <div class="movie-comment-container">
      <div class="movie-poster">
        <img src="./asset/img/${movie.thumbnail}" alt="${movie.title}" onerror="this.onerror=null;this.src='./asset/img/not-icon.png';">
        <div>
          <p>${this.getStarsHTML(movie.score)}</p>
          <ul>
            ${movie.genres.map(g => `<li><a href="#rentals" class="genre-link" data-genre="${g}">${g}</a></li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="movie-info">
        <h2>${movie.title}</h2>
        <p>${movie.year}</p>
        <div class="text-info"><p>${movie.extract}</p></div>
      </div>

      <div class="movie-comments">
        <textarea class="comment-input" placeholder="Write your review..."></textarea>
        <button class="comment-btn">Add Review</button>
        <div class="comments-list">
          ${movie.comments ? movie.comments.map(comment => `<p>${comment}</p>`).join('') : '<p>there are no reviews.</p>'}
        </div>
      </div>
    </div>
  `;
    };
    getStarsHTML = (score) => {
        const maxStars = 5;
        const normalizedScore = Math.max(0, Math.min(maxStars, score));
        const fullStars = Math.floor(normalizedScore);
        const hasHalfStar = normalizedScore - fullStars >= 0.5;
        const emptyStars = maxStars - fullStars - (hasHalfStar ? 1 : 0);
        let starsHTML = '';
        for (let i = 0; i < fullStars; i++) {
            starsHTML += `<span>⭐</span>`;
        }
        if (hasHalfStar)
            starsHTML += `<span>🌗</span>`;
        for (let i = 0; i < emptyStars; i++) {
            starsHTML += `<span>☆</span>`;
        }
        return starsHTML;
    };
}
