import Subject from '../../shared/Observer/Subject.js';
export default class MovieModel extends Subject {
    movies;
    filtered;
    pageSize = 10;
    currentPage = 1;
    query = '';
    constructor() {
        super();
        this.movies = [];
        this.filtered = [];
        window.addEventListener('app:search', (e) => {
            const anyEvt = e; //Evento recibido
            this.setQuery(anyEvt.detail?.q || ''); //llamar setQuery para actualizar la busqueda
        });
        window.addEventListener('app:render-movies', () => this.notifyAllObservers()); //Escuchar evento para renderizar peliculas
    }
    getMovies = () => {
        const start = (this.currentPage - 1) * this.pageSize;
        const src = this.query ? this.filtered : this.movies;
        return src.slice(start, start + this.pageSize);
    };
    getTotals = () => {
        const src = this.query ? this.filtered : this.movies;
        const total = src.length;
        const totalPages = Math.max(1, Math.ceil(total / this.pageSize));
        if (this.currentPage > totalPages)
            this.currentPage = totalPages;
        return { total, totalPages, pageSize: this.pageSize, currentPage: this.currentPage };
    };
    setPage = (page) => {
        const { totalPages } = this.getTotals();
        this.currentPage = Math.min(Math.max(1, page), totalPages);
        this.notifyAllObservers();
    };
    nextPage = () => this.setPage(this.currentPage + 1);
    prevPage = () => this.setPage(this.currentPage - 1);
    setQuery = (q) => {
        this.query = (q || '').toLowerCase();
        if (!this.query) {
            this.filtered = [];
            this.currentPage = 1;
            this.notifyAllObservers();
            return;
        }
        this.filtered = this.movies.filter((m) => {
            const inTitle = (m.title || '').toLowerCase().includes(this.query);
            const inYear = String(m.year || '').includes(this.query);
            const inExtract = (m.extract || '').toLowerCase().includes(this.query);
            const inGenre = (m.genres || []).join(' ').toLowerCase().includes(this.query);
            return inTitle || inYear || inExtract || inGenre;
        });
        this.currentPage = 1;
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
        this.currentPage = 1;
        this.notifyAllObservers();
    };
}
