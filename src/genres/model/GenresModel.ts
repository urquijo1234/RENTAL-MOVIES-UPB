import Movie from '../types/Movie.js'
import Subject from '../../shared/Observer/Subject.js'

export default class GenresModel extends Subject<any> {
    private movies: Movie[] = []
    private filteredMovies: Movie[] = []
    private genres: Map<string, number> = new Map()
    private currentPage: number = 1
    private readonly pageSize: number = 10

    constructor() {
        super()
    }

    readonly initComponent = async () => {
        console.log('Loading movies for Genres...')
        this.movies = await this.fetchMovies()
        this.calculateGenresCount()
        this.filteredMovies = this.movies
        this.currentPage = 1
        this.notifyAllObservers()
    }

    readonly fetchMovies = async (): Promise<Movie[]> => {
        const response = await fetch('../database/movies-2020s.json')
        const data = await response.json()
        return data as Movie[]
    }

    private readonly calculateGenresCount = () => {
        this.genres.clear()
        
        this.movies.forEach(movie => {
            movie.genres.forEach(genre => {
                const currentCount = this.genres.get(genre) || 0
                this.genres.set(genre, currentCount + 1)
            })
        })
    }

    readonly filterMoviesByGenre = (genre: string) => {
        console.log('Filtering movies by genre:', genre)
        this.filteredMovies = this.movies.filter(movie => 
            movie.genres.includes(genre)
        )
        this.currentPage = 1 // Reset a página 1 al filtrar
        this.notifyAllObservers()
    }

    readonly showAllMovies = () => {
        this.filteredMovies = this.movies
        this.currentPage = 1 // Reset a página 1 al mostrar todas
        this.notifyAllObservers()
    }

    readonly getGenresWithCounts = (): Array<{genre: string, count: number}> => {
        return Array.from(this.genres.entries())
            .sort((a, b) => b[1] - a[1])
            .map(([genre, count]) => ({ genre, count }))
    }

    // Obtener películas paginadas
    readonly getFilteredMovies = (): Movie[] => {
        const startIndex = (this.currentPage - 1) * this.pageSize
        const endIndex = startIndex + this.pageSize
        return this.filteredMovies.slice(startIndex, endIndex)
    }

    // Obtener todas las películas filtradas (sin paginar - para los totals)
    readonly getAllFilteredMovies = (): Movie[] => this.filteredMovies

    readonly getAllMovies = (): Movie[] => this.movies
    readonly getGenresCount = (): number => this.movies.length

    // Métodos de paginación
    readonly nextPage = () => {
        if (this.currentPage < this.getTotalPages()) {
            this.currentPage++
            this.notifyAllObservers()
        }
    }

    readonly prevPage = () => {
        if (this.currentPage > 1) {
            this.currentPage--
            this.notifyAllObservers()
        }
    }

    readonly setPage = (page: number) => {
        const totalPages = this.getTotalPages()
        if (page >= 1 && page <= totalPages) {
            this.currentPage = page
            this.notifyAllObservers()
        }
    }

    // Obtener información de paginación
    readonly getTotals = () => {
        const total = this.filteredMovies.length
        const totalPages = Math.max(1, Math.ceil(total / this.pageSize))
        if (this.currentPage > totalPages) this.currentPage = totalPages
        return { 
            total, 
            totalPages, 
            pageSize: this.pageSize, 
            currentPage: this.currentPage 
        }
    }

    readonly getTotalPages = (): number => {
        return Math.max(1, Math.ceil(this.filteredMovies.length / this.pageSize))
    }
}