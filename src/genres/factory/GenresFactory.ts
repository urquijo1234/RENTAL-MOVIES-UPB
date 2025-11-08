import GenresController from '../controller/GenresController.js'
import GenresModel from '../model/GenresModel.js'
import GenresView from '../view/GenresView.js'

export default class GenresFactory {
    static create(parent: HTMLElement): GenresController {
        const model = new GenresModel()
        const view = new GenresView(parent, model)
        const controller = new GenresController(model, view)
        
        return controller
    }
}