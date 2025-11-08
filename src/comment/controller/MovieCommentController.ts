import MovieCommentModel from '../model/MovieCommentModel.js'
import MovieCommentView from '../view/MovieCommentView.js'

export default class MovieController {
  constructor(
    private readonly model: MovieCommentModel,
    private readonly view: MovieCommentView
  ) {
    console.log('MovieController')
  }

  readonly initComponent = async () => {
    await this.model.initComponent()
    this.view.initComponent()
  }
}
