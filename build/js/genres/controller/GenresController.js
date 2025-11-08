export default class GenresController {
    model;
    view;
    constructor(model, view) {
        this.model = model;
        this.view = view;
        console.log('GenresController initialized');
    }
    initComponent = async () => {
        console.log('Initializing GenresController...');
        await this.model.initComponent();
        this.view.initComponent();
        window.addEventListener('app:render-genres', () => {
            this.view.initComponent();
        });
    };
}
