import Movie from '../types/Movie.js'

export default class GenresTemplate {
    constructor(
        private movies: Movie[],
        private genresWithCounts: Array<{genre: string, count: number}>,
        private totalMovies: number
    ) {}

    readonly setData = (
        movies: Movie[], 
        genresWithCounts: Array<{genre: string, count: number}>, 
        totalMovies: number
    ) => {
        this.movies = movies
        this.genresWithCounts = genresWithCounts
        this.totalMovies = totalMovies
    }

    readonly getGenresHTML = (): string => {
        const genreButtonsHTML = this.genresWithCounts.map(({genre, count}) => {
            return `
                <button class="genres-btn" data-genre="${genre}">
                    ${genre} <span class="genres-count">(${count})</span>
                </button>
            `
        }).join('')

        return `
            <div class="genres-page">
                <h2 class="genres-title">Browse Movies by Genre</h2>
                <div class="genres-buttons-container">
                    <button class="genres-btn genres-btn-active" data-genre="all">
                        All Movies <span class="genres-count">(${this.totalMovies})</span>
                    </button>
                    ${genreButtonsHTML}
                </div>
                ${this.getMoviesHTML()}
            </div>
        `
    }

    readonly getMoviesHTML = (): string => {
        if (this.movies.length === 0) { 
            return `
                <div class="genres-no-movies">
                    <p>No movies found matching your selection.</p>
                    <img src="./asset/img/not-found-image.png" alt="Not found" style="width: 100%; max-width: 500px; margin-top: 20px;">
                </div>
            `
        }

        return `
            <div class="genres-movies-grid">
                ${this.movies.map(movie => this.getMovieHTML(movie)).join('')}
            </div>
        `
    }

    private readonly getMovieHTML = (movie: Movie): string => `
        <div class="genres-movie-card">
            <div class="genres-movie-image">
                <img src="./asset/img/${movie.thumbnail}" 
                     alt="${movie.title}"
                     onerror="this.onerror=null;this.src='./asset/img/not-icon.png';">
            </div>
            <div class="genres-movie-info">
                <h3 class="genres-movie-title">${movie.title}</h3>
                <p class="genres-movie-year">${movie.year}</p>
                <div class="genres-movie-tags">
                    ${movie.genres.map(genre => `<span class="genres-tag">${genre}</span>`).join('')}
                </div>
            </div>
        </div>
    `
}