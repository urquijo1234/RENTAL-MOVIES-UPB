import Subject from '../../shared/Observer/Subject.js';
export default class GenresModel extends Subject {
    movies = [];
    filteredMovies = [];
    genres = new Map();
    currentPage = 1;
    pageSize = 10;
    constructor() {
        super();
    }
    initComponent = async () => {
        console.log('Loading movies for Genres...');
        this.movies = await this.fetchMovies();
        this.calculateGenresCount();
        this.filteredMovies = this.movies;
        this.currentPage = 1;
        this.notifyAllObservers();
    };
    fetchMovies = async () => {
        const response = await fetch('../database/movies-2020s.json');
        const data = await response.json();
        return data;
    };
    calculateGenresCount = () => {
        this.genres.clear();
        this.movies.forEach(movie => {
            movie.genres.forEach(genre => {
                const currentCount = this.genres.get(genre) || 0;
                this.genres.set(genre, currentCount + 1);
            });
        });
    };
    filterMoviesByGenre = (genre) => {
        console.log('Filtering movies by genre:', genre);
        this.filteredMovies = this.movies.filter(movie => movie.genres.includes(genre));
        this.currentPage = 1; // Reset a página 1 al filtrar
        this.notifyAllObservers();
    };
    showAllMovies = () => {
        this.filteredMovies = this.movies;
        this.currentPage = 1; // Reset a página 1 al mostrar todas
        this.notifyAllObservers();
    };
    getGenresWithCounts = () => {
        return Array.from(this.genres.entries())
            .sort((a, b) => b[1] - a[1])
            .map(([genre, count]) => ({ genre, count }));
    };
    // Obtener películas paginadas
    getFilteredMovies = () => {
        const startIndex = (this.currentPage - 1) * this.pageSize;
        const endIndex = startIndex + this.pageSize;
        return this.filteredMovies.slice(startIndex, endIndex);
    };
    // Obtener todas las películas filtradas (sin paginar - para los totals)
    getAllFilteredMovies = () => this.filteredMovies;
    getAllMovies = () => this.movies;
    getGenresCount = () => this.movies.length;
    // Métodos de paginación
    nextPage = () => {
        if (this.currentPage < this.getTotalPages()) {
            this.currentPage++;
            this.notifyAllObservers();
        }
    };
    prevPage = () => {
        if (this.currentPage > 1) {
            this.currentPage--;
            this.notifyAllObservers();
        }
    };
    setPage = (page) => {
        const totalPages = this.getTotalPages();
        if (page >= 1 && page <= totalPages) {
            this.currentPage = page;
            this.notifyAllObservers();
        }
    };
    // Obtener información de paginación
    getTotals = () => {
        const total = this.filteredMovies.length;
        const totalPages = Math.max(1, Math.ceil(total / this.pageSize));
        if (this.currentPage > totalPages)
            this.currentPage = totalPages;
        return {
            total,
            totalPages,
            pageSize: this.pageSize,
            currentPage: this.currentPage
        };
    };
    getTotalPages = () => {
        return Math.max(1, Math.ceil(this.filteredMovies.length / this.pageSize));
    };
}
