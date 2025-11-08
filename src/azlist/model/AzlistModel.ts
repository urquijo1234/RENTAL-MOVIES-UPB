import Movie from '../types/Movie.js'
import Subject from '../../shared/Observer/Subject.js'

export default class AzlistModel extends Subject<any> {
  private movies: Movie[] = []
  private filteredMovies: Movie[] = []
  private currentPage: number = 1
  private readonly pageSize: number = 10

  constructor() {
    super()
    // SOLO escuchar el evento específico de az-list
    window.addEventListener('app:render-movies-az-list', () => this.notifyAllObservers())
    
  
  }

  // Método de búsqueda por letra 
  readonly filterMoviesByLetter = (letter: string) => {
    console.log('Filtering movies by letter:', letter);
    this.filteredMovies = this.movies.filter(movie => 
      movie.title.toUpperCase().startsWith(letter)
    );
    this.currentPage = 1; //  reiniciar a la primera página después del filtro
    this.notifyAllObservers();
  };

  // Inicializa el modelo
  readonly initComponent = async () => {
    console.log('Loading movies for Azlist...');
    this.movies = await this.fetchMovies();
    this.filteredMovies = this.movies;
    this.currentPage = 1;
    this.notifyAllObservers();
  };

  // Método para obtener las películas
  readonly fetchMovies = async (): Promise<Movie[]> => {
    const response = await fetch('../database/movies-2020s.json')
    const data = await response.json()
    return data as Movie[]
  }

   // Obtener las películas filtradas PAGINADAS
  readonly getFilteredMovies = (): Movie[] => {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    return this.filteredMovies.slice(startIndex, endIndex);
  }

  // Obtener todas las películas filtradas (sin paginar - para los totals)
  readonly getAllFilteredMovies = (): Movie[] => this.filteredMovies

  // Métodos de paginación
  readonly nextPage = () => {
    if (this.currentPage < this.getTotalPages()) {
      this.currentPage++;
      this.notifyAllObservers();
    }
  }

  readonly prevPage = () => {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.notifyAllObservers();
    }
  }

  readonly setPage = (page: number) => {
    const totalPages = this.getTotalPages();
    if (page >= 1 && page <= totalPages) {
      this.currentPage = page;
      this.notifyAllObservers();
    }
  }

  // Obtener información de paginación
  readonly getTotals = () => {
    const total = this.filteredMovies.length;
    const totalPages = Math.max(1, Math.ceil(total / this.pageSize));
    if (this.currentPage > totalPages) this.currentPage = totalPages;
    return { 
      total, 
      totalPages, 
      pageSize: this.pageSize, 
      currentPage: this.currentPage 
    };
  }

  readonly getTotalPages = (): number => {
    return Math.max(1, Math.ceil(this.filteredMovies.length / this.pageSize));
  }
}