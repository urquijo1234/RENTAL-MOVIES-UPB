import Subject from '../../shared/Observer/Subject.js'
import Movie from '../types/Movie.js'

export default class MovieCommentModel extends Subject<any> {
  private movies: Movie[] = []
  private filtered: Movie[] = []
  private query = ''

  constructor() {
    super()
    // Escuchar solo el evento de búsqueda para comentarios
    window.addEventListener('app:search-comment', (e: Event) => {
      const anyEvt = e as CustomEvent<{ q: string }>
      this.setQuery(anyEvt.detail?.q || '')
    })
    window.addEventListener('app:render-movies-comment', () => this.notifyAllObservers())
  }

  readonly getMovie = (): Movie | null => {
    return this.filtered[0] ?? null
  }

  readonly setQuery = (q: string) => {
    this.query = (q || '').toLowerCase()
    if (!this.query) {
      this.filtered = []
      this.notifyAllObservers()
      return
    }
    // Filtrar la película que coincida con el título
    this.filtered = this.movies.filter(m => m.title.toLowerCase().includes(this.query))
    this.notifyAllObservers()
  }

  readonly getAllMovies = (): Movie[] => {
    return this.movies
  }

  private readonly fetchMovies = async (): Promise<Movie[]> => {
    const response = await fetch('../database/movies-2020s.json')
    const data = await response.json()
    if (!data) {
      throw new Error('No data found')
    }
    return data as Movie[]
  }

  readonly initComponent = async (): Promise<void> => {
    this.movies = await this.fetchMovies()
    this.filtered = []
    this.notifyAllObservers()
  }

  // Agregar un comentario a la película
  readonly addComment = (comment: string) => {
    const movie = this.getMovie()
    if (movie) {
      if (!movie.comments) {
        movie.comments = []
      }
      movie.comments.push(comment)
      this.notifyAllObservers()
    }
  }
}
