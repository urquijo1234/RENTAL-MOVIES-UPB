import Subject from '../../shared/Observer/Subject.js'
import Movie from '../types/Movie.js'
import MovieView from '../view/MovieView.js'

export default class MovieModel extends Subject<MovieView> {
  private movies: Movie[]
  private filtered: Movie[]
  private pageSize = 10
  private currentPage = 1
  private query = ''

  constructor() {
    super()
    this.movies = []
    this.filtered = []

    window.addEventListener('app:search', (e: Event) => { //Escuchar evento de busqueda
      const anyEvt = e as CustomEvent<{ q: string }> //Evento recibido
      this.setQuery(anyEvt.detail?.q || '') //llamar setQuery para actualizar la busqueda
    })
    window.addEventListener('app:render-movies', () => this.notifyAllObservers()) //Escuchar evento para renderizar peliculas
  }

  readonly getMovies = (): Movie[] => {
    const start = (this.currentPage - 1) * this.pageSize
    const src = this.query ? this.filtered : this.movies
    return src.slice(start, start + this.pageSize)
  }

  readonly getTotals = () => {
    const src = this.query ? this.filtered : this.movies
    const total = src.length
    const totalPages = Math.max(1, Math.ceil(total / this.pageSize))
    if (this.currentPage > totalPages) this.currentPage = totalPages
    return { total, totalPages, pageSize: this.pageSize, currentPage: this.currentPage }
  }

  readonly setPage = (page: number) => {
    const { totalPages } = this.getTotals()
    this.currentPage = Math.min(Math.max(1, page), totalPages)
    this.notifyAllObservers()
  }

  readonly nextPage = () => this.setPage(this.currentPage + 1)
  readonly prevPage = () => this.setPage(this.currentPage - 1)

  readonly setQuery = (q: string) => {
    this.query = (q || '').toLowerCase()
    if (!this.query) {
      this.filtered = []
      this.currentPage = 1
      this.notifyAllObservers()
      return
    }
    this.filtered = this.movies.filter((m) => {
      const inTitle = (m.title || '').toLowerCase().includes(this.query)
      const inYear = String(m.year || '').includes(this.query)
      const inExtract = (m.extract || '').toLowerCase().includes(this.query)
      const inGenre = (m.genres || []).join(' ').toLowerCase().includes(this.query)
      return inTitle || inYear || inExtract || inGenre
    })
    this.currentPage = 1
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
    this.currentPage = 1
    this.notifyAllObservers()
  }
}