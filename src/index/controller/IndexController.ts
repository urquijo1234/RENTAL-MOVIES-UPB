import MenuController from '../../menu/controller/MenuController.js'
import MenuFactory from '../../menu/factory/MenuFactory.js'
import MovieController from '../../movie/controller/MovieController.js'
import MovieFactory from '../../movie/factory/MovieFactory.js'
import IndexModel from '../model/IndexModel.js'
import IndexView from '../view/IndexView.js'

import MovieCommentController from '../../comment/controller/MovieCommentController.js'
import MovieCommentFactory from '../../comment/factory/MovieCommentFactory.js'

import AzlistController from '../../azlist/controller/AzlistController.js'
import AzlistFactory from '../../azlist/factory/AzlistFactory.js'

import GenresController from '../../genres/controller/GenresController.js'
import GenresFactory from '../../genres/factory/GenresFactory.js'


export default class IndexController {
  private readonly movie: MovieController
  private readonly movieComment: MovieCommentController
  private readonly azlist: AzlistController
   private readonly genres: GenresController
  private readonly menu: MenuController

  constructor(
    private readonly model: IndexModel,
    private readonly view: IndexView
  ) {
    this.menu = MenuFactory.create(this.view.getMenuHTML())
    this.movie = MovieFactory.create(this.view.getMainHTML())
    this.movieComment = MovieCommentFactory.create(this.view.getMainHTML())
    this.azlist = AzlistFactory.create(this.view.getMainHTML())
     this.genres = GenresFactory.create(this.view.getMainHTML())
  }

  readonly initComponent = () => {
    this.model.initComponent()
    this.view.initComponent()
    this.menu.initComponent()
    // SOLO inicializar el menú aquí
    
    window.addEventListener('hashchange', () => this.route())
    this.route()

    const form = document.getElementById('search') as HTMLFormElement | null
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault()
        const input = form.querySelector('input') as HTMLInputElement | null
        const q = (input?.value || '').trim()

        // SOLO disparar evento de búsqueda para rentals
        if (location.hash === '#rentals') {
          window.dispatchEvent(new CustomEvent('app:search', { detail: { q } }))
        }
        // Para comments usar su propio evento
        else if (location.hash === '#v1.0/comentarios') {
          window.dispatchEvent(new CustomEvent('app:search-comment', { detail: { q } }))
        }

        if (location.hash !== '#v1.0/comentarios') location.hash = '#rentals'
      })
    }
  }

  private readonly route = () => {
    const main = this.view.getMainHTML();
    const hash = location.hash || '#home';
    
    // Limpiar completamente
    main.innerHTML = '';

    const searchForm = document.getElementById('search') as HTMLFormElement;
  const searchInput = searchForm?.querySelector('input') as HTMLInputElement;
  
  if (searchForm && searchInput) {
    if (hash === '#az-list' || hash === '#genres' ) {
      searchInput.disabled = true;
      searchInput.placeholder = 'Use buttons above to filter';
      searchInput.style.opacity = '0.6';
      searchInput.style.cursor = 'not-allowed';
      
      // Añadir un tooltip o mensaje informativo
      searchForm.title = 'Search is disabled in this view. Use the buttons to filter movies.';
    } else {
      searchInput.disabled = false;
      searchInput.placeholder = 'Search movies...';
      searchInput.style.opacity = '1';
      searchInput.style.cursor = 'text';
      searchInput.value = '';
      searchForm.title = '';
    }
  }

    switch (hash) {
      case '#home':
        main.innerHTML = `
          <section class="home">
            <h2>Welcome to Movies UPB</h2>
            <p>Explore our movie catalog. Use the search bar or go to <strong>Rentals</strong>.</p>
            <img src="./asset/img/urqui.png" alt="hero" style="max-width:50%;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.25)"/>
          </section>`;
        break;
      case '#about':
        main.innerHTML = `
          <section class="about">
            <h2>About</h2>
             <img src="./asset/img/urqui.png" alt="hero" style="max-width:25%;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.25)"/>
            <p>Name: <strong>Joseph Urquijo</strong><br>Career: <strong>Systems Engineering </strong>
            <br>Course: <strong>Web Applications Development</strong><br>Professor: <strong>Ing. Lenin Javier Serrano Gil</strong><br>University: <strong>Universidad Pontificia Bolivariana</strong><br>Semester: <strong>2025-20</strong><br><br>This project is a simple movie catalog application built using TypeScript, following the MVC architecture and the Factory and Observer design patterns. It allows users to browse and search movies, as well as filter movies by genre or by Letter,  and add comments to individual movies.</p>
            </p>
          </section>`;
        break;
      case '#rentals':
        // Inicializar SOLO movie component
        this.movie.initComponent();
        window.dispatchEvent(new Event('app:render-movies'));
        break;
      case '#v1.0/comentarios':
        // Inicializar SOLO movie comment component
        this.movieComment.initComponent();
        window.dispatchEvent(new Event('app:render-movies-comment'));
        break;
      case '#az-list':
        // Inicializar SOLO azlist component
        this.azlist.initComponent();
        break;
      case '#genres':
        // Aquí puedes inicializar el componente de géneros si lo tienes
        this.genres.initComponent();
        
        window.dispatchEvent(new Event('app:render-genres'));
        break;

      default:
        main.innerHTML = `
          <section class="not-found">
            <h1>404</h1>
            <h3>Página no encontrada</h3>
            <p>La ruta <code>${hash}</code> no existe.</p>
            <button id="go-home">Ir al inicio</button>
          </section>`;
        const btn = document.getElementById('go-home');
        btn?.addEventListener('click', () => (location.hash = '#home'));
        break;
    }
  };
}
