import Subject from '../../shared/Observer/Subject.js';
export default class MovieCommentModel extends Subject {
    movies = [];
    filtered = [];
    query = '';
    constructor() {
        super();
        // Escuchar solo el evento de búsqueda para comentarios
        window.addEventListener('app:search-comment', (e) => {
            const anyEvt = e;
            this.setQuery(anyEvt.detail?.q || '');
        });
        window.addEventListener('app:render-movies-comment', () => this.notifyAllObservers());
    }
    getMovie = () => {
        return this.filtered[0] ?? null;
    };
    setQuery = (q) => {
        this.query = (q || '').toLowerCase();
        if (!this.query) {
            this.filtered = [];
            this.notifyAllObservers();
            return;
        }
        // Filtrar la película que coincida con el título
        this.filtered = this.movies.filter(m => m.title.toLowerCase().includes(this.query));
        this.notifyAllObservers();
    };
    getAllMovies = () => {
        return this.movies;
    };
    fetchMovies = async () => {
        const response = await fetch('../database/movies-2020s.json');
        const data = await response.json();
        if (!data) {
            throw new Error('No data found');
        }
        return data;
    };
    initComponent = async () => {
        this.movies = await this.fetchMovies();
        this.filtered = [];
        this.notifyAllObservers();
    };
    // Agregar un comentario a la película
    addComment = (comment) => {
        const movie = this.getMovie();
        if (movie) {
            if (!movie.comments) {
                movie.comments = [];
            }
            movie.comments.push(comment);
            this.notifyAllObservers();
        }
    };
}
