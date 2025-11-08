export default class AzlistController {
    model;
    view;
    constructor(model, view) {
        this.model = model;
        this.view = view;
        console.log('AzlistController initialized');
    }
    initComponent = async () => {
        console.log('Initializing AzlistController...');
        await this.model.initComponent();
        this.view.initComponent();
    };
    reinitComponent = async () => {
        console.log('Reinitializing AzlistController for route change...');
        this.view.initComponent();
    };
}
