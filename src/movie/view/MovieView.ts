

import Observer from '../../shared/Observer/Observer.js'
import MovieModel from '../model/MovieModel.js'
import MovieTemplate from '../template/MovieTemplate.js'

export default class MovieView extends Observer<MovieModel> {
  private readonly movieTemplate: MovieTemplate


  constructor(private readonly parent: HTMLElement, MovieModel: MovieModel) {
    super(MovieModel)
    this.movieTemplate = new MovieTemplate((this.subject as MovieModel).getMovies())
     
  }

  override readonly update = () => { this.render() }
  readonly initComponent = (
  
  ) => { }

  // private readonly attachEventListeners = () => {
  //   this.parent.querySelectorAll('.movie-btn-comment').forEach(button => {
  //     button.addEventListener('click', (e) => {
  //       const letter = (e.target as HTMLButtonElement);
  //       if (letter) {
  //         window.dispatchEvent(new Event('app:render-movies-comment'));
  //       }
  //     });
  //   });
  // };


  readonly render = () => {
    const model = this.subject as MovieModel
    const totals = model.getTotals()

    this.movieTemplate.setMovies(model.getMovies())
    this.parent.innerHTML = this.movieTemplate.getMoviesHTML()

    const pager = document.createElement('div')
    pager.className = 'pagination'
    pager.innerHTML = `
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
`
    this.parent.appendChild(pager)

    pager.querySelector('.btn-prev')?.addEventListener('click', () => model.prevPage())
    pager.querySelector('.btn-next')?.addEventListener('click', () => model.nextPage())

    
   
  }
}
