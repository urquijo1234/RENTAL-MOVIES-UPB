export default interface Movie {
  price: number
  title: string
  year: number
  score: number
  cast: string[]
  genres: string[]
  extract: string
  thumbnail: string
  comments: string[]  // Agregamos la propiedad `comments` para almacenar los comentarios
}
