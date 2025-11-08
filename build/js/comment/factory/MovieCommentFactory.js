import MovieCommentController from '../controller/MovieCommentController.js';
import MovieCommentModel from '../model/MovieCommentModel.js';
import MovieCommentView from '../view/MovieCommentView.js';
export default class MovieCommentFactory {
    static create = (parent) => {
        const model = new MovieCommentModel();
        if (!model) {
            throw new Error('MovieModel not found');
        }
        const view = new MovieCommentView(parent, model);
        if (!view) {
            throw new Error('MovieView not found');
        }
        const controller = new MovieCommentController(model, view);
        if (!controller) {
            throw new Error('MovieController not found');
        }
        return controller;
    };
}
