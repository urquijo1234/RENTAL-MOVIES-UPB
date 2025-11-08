import GenresModel from '../model/GenresModel.js'
import GenresView from '../view/GenresView.js'

export default class GenresController {
    constructor(
        private readonly model: GenresModel,
        private readonly view: GenresView
    ) {
        console.log('GenresController initialized')
    }

    readonly initComponent = async () => {
        console.log('Initializing GenresController...')
        await this.model.initComponent()
        this.view.initComponent()
        
        window.addEventListener('app:render-genres', () => {
            this.view.initComponent()
        })
    }
}