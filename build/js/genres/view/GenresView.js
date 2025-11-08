import Observer from '../../shared/Observer/Observer.js';
import GenresTemplate from '../template/GenresTemplate.js';
export default class GenresView extends Observer {
    parent;
    model;
    template;
    constructor(parent, model) {
        super(model);
        this.parent = parent;
        this.model = model;
        this.template = new GenresTemplate([], [], 0);
    }
    update = () => {
        this.renderMovies();
    };
    initComponent = () => {
        console.log('GenresView initComponent called');
        this.renderGenres();
        this.attachEventListeners();
    };
    renderGenres = () => {
        const movies = this.model.getFilteredMovies();
        const genresWithCounts = this.model.getGenresWithCounts();
        const totalMovies = this.model.getGenresCount();
        this.template.setData(movies, genresWithCounts, totalMovies);
        this.parent.innerHTML = this.template.getGenresHTML();
        // Agregar paginación después de renderizar
        this.addPagination();
    };
    renderMovies = () => {
        const movies = this.model.getFilteredMovies();
        const genresWithCounts = this.model.getGenresWithCounts();
        const totalMovies = this.model.getGenresCount();
        this.template.setData(movies, genresWithCounts, totalMovies);
        const moviesGridContainer = this.parent.querySelector('.genres-movies-grid')
            || this.parent.querySelector('.genres-no-movies');
        if (moviesGridContainer) {
            moviesGridContainer.innerHTML = this.template.getMoviesHTML();
            // Agregar paginación después de actualizar las películas
            this.addPagination();
        }
        else {
            this.renderGenres();
        }
    };
    addPagination = () => {
        const totals = this.model.getTotals();
        // Remover paginación anterior si existe
        const existingPagination = this.parent.querySelector('.genres-pagination');
        if (existingPagination) {
            existingPagination.remove();
        }
        // Agregar paginación solo si hay más de una página
        if (totals.totalPages > 1) {
            const paginationHTML = `
                <div class="genres-pagination">
                    <div class="pager-inner">
                        <button class="btn btn-prev" ${totals.currentPage <= 1 ? 'disabled' : ''} title="Anterior">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none">
                                <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                        <span class="page-info">${totals.currentPage} / ${totals.totalPages}</span>
                        <button class="btn btn-next" ${totals.currentPage >= totals.totalPages ? 'disabled' : ''} title="Siguiente">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none">
                                <path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                    </div>
                </div>
            `;
            // Insertar paginación al final del contenedor principal
            this.parent.insertAdjacentHTML('beforeend', paginationHTML);
            // Agregar event listeners para los botones de paginación
            const prevButton = this.parent.querySelector('.btn-prev');
            const nextButton = this.parent.querySelector('.btn-next');
            if (prevButton) {
                prevButton.addEventListener('click', () => this.model.prevPage());
            }
            if (nextButton) {
                nextButton.addEventListener('click', () => this.model.nextPage());
            }
        }
    };
    attachEventListeners = () => {
        this.parent.addEventListener('click', (e) => {
            const target = e.target;
            const genreBtn = target.closest('.genres-btn');
            if (genreBtn) {
                // Remover clase active de todos los botones
                this.parent.querySelectorAll('.genres-btn').forEach(btn => {
                    btn.classList.remove('genres-btn-active');
                });
                // Agregar clase active al botón clickeado
                genreBtn.classList.add('genres-btn-active');
                const genre = genreBtn.dataset['genre'];
                if (genre === 'all') {
                    this.model.showAllMovies();
                }
                else if (genre) {
                    this.model.filterMoviesByGenre(genre);
                }
            }
        });
    };
}
