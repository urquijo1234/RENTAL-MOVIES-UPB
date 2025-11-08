import AzlistController from '../controller/AzlistController.js';
import AzlistModel from '../model/AzlistModel.js';
import AzlistView from '../view/AzlistView.js';
export default class AzlistFactory {
    static create = (parent) => {
        const model = new AzlistModel();
        if (!model) {
            throw new Error('MovieModel not found');
        }
        const view = new AzlistView(parent, model);
        if (!view) {
            throw new Error('MovieView not found');
        }
        const controller = new AzlistController(model, view);
        if (!controller) {
            throw new Error('MovieController not found');
        }
        return controller;
    };
}
