import Observer from '../../shared/Observer/Observer.js'
import MovieCommentModel from '../model/MovieCommentModel.js'

export default class MovieCommentView extends Observer<MovieCommentModel> {
  constructor(private readonly parent: HTMLElement, MovieModel: MovieCommentModel) {
    super(MovieModel)
  }

  override readonly update = () => {
    this.render()
  }

  readonly initComponent = () => {}

  // Función para manejar la adición de comentarios
  private readonly setupCommentForm = () => {
    this.parent.querySelector('.comment-btn')?.addEventListener('click', () => {
      const commentInput = this.parent.querySelector('.comment-input') as HTMLInputElement
      const comment = commentInput.value.trim()

      if (comment) {
        (this.subject as MovieCommentModel).addComment(comment)
        commentInput.value = '' // Limpiar el campo después de agregar
      }
    })
  }

  readonly render = () => {
    const model = this.subject as MovieCommentModel
    const movie = model.getMovie()

    if (!movie) {
      this.parent.innerHTML = '<p>Porfavor busque la pelicula en la barrita de busqueda 😓. No pude conectar el boton COMMENT de rentals con este modulo. Pero la API (/v1.0/comentarios) y el modulo son funcionales 😉</p>'
      return
    }

    this.parent.innerHTML = `
      <div class="movie">
        <div class="movie-poster">
          <img src="./asset/img/${movie.thumbnail}" alt="${movie.title}" onerror="this.onerror=null;this.src='./asset/img/not-icon.png';">
          <div>
            <p>${this.getStarsHTML(movie.score)}</p>
            <ul>
              ${movie.genres.map(g => `<li><a href="#rentals" class="genre-link" data-genre="${g}">${g}</a></li>`).join('')}
            </ul>
          </div>
        </div>
        <div class="movie-info">
          <h2>${movie.title}</h2>
          <p>${movie.year}</p>
          <div class="text-info"><p>${movie.extract}</p></div>
        </div>

        <!-- Formulario de comentarios -->
        <div class="movie-comments">
          <textarea class="comment-input" placeholder="Write your review..."></textarea>
          <button class="comment-btn">Add Review</button>
          <div class="comments-list">
            ${movie.comments ? movie.comments.map(comment => `<p>${comment}</p>`).join('') : '<p>There is no reviews.</p>'}
          </div>
        </div>
      </div>
    `

    this.setupCommentForm()
  }

  // Método para generar las estrellas
  private getStarsHTML = (score: number): string => {
    // Genera estrellas llenas y vacías según el puntaje (score)
    const maxStars = 5
    const fullStars = Math.round(score)
    const emptyStars = maxStars - fullStars
    return '★'.repeat(fullStars) + '☆'.repeat(emptyStars)
  }
}
