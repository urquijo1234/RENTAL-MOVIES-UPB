import Observer from '../../shared/Observer/Observer.js';
export default class AzlistView extends Observer {
    parent;
    model;
    constructor(parent, model) {
        super(model);
        this.parent = parent;
        this.model = model;
    }
    update = () => {
        this.renderMovies();
    };
    initComponent = () => {
        console.log('AzlistView initComponent called');
        this.createLetterButtons();
        this.renderMovies();
        this.attachEventListeners();
    };
    createLetterButtons = () => {
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
        const letterButtons = letters.map(letter => {
            return `<button class="letter-btn" data-letter="${letter}">${letter}</button>`;
        }).join('');
        this.parent.innerHTML = `
      <div class="azlist-container">
        <h2>Browse Movies by Letter</h2>
        <div class="letter-buttons">
          ${letterButtons}
        </div>
        <div class="movies-list"></div>
      </div>
    `;
    };
    attachEventListeners = () => {
        this.parent.querySelectorAll('.letter-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const letter = e.target.dataset['letter'];
                if (letter) {
                    this.model.filterMoviesByLetter(letter);
                }
            });
        });
    };
    renderMovies = () => {
        const movies = this.model.getFilteredMovies();
        const totals = this.model.getTotals();
        console.log('Rendering Azlist movies:', movies);
        const moviesListHTML = movies.map(movie => {
            return `
        <div class="movie-item">
          <img src="./asset/img/${movie.thumbnail}" alt="${movie.title} " onerror="this.onerror=null;this.src='./asset/img/not-icon.png';">
          <p>${movie.title}</p>
        </div>
      `;
        }).join('');
        const moviesListContainer = this.parent.querySelector('.movies-list');
        if (moviesListContainer) {
            moviesListContainer.innerHTML = moviesListHTML;
            // Agregar paginación si hay más de una página
            if (totals.totalPages > 1) {
                const paginationHTML = `
          <div class="pagination">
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
                // Insertar paginación después de la lista de películas
                moviesListContainer.insertAdjacentHTML('beforeend', paginationHTML);
                // Agregar event listeners para los botones de paginación
                const prevButton = moviesListContainer.querySelector('.btn-prev');
                const nextButton = moviesListContainer.querySelector('.btn-next');
                if (prevButton) {
                    prevButton.addEventListener('click', () => this.model.prevPage());
                }
                if (nextButton) {
                    nextButton.addEventListener('click', () => this.model.nextPage());
                }
            }
        }
    };
}
