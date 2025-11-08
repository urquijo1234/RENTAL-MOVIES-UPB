import AzlistModel from '../model/AzlistModel.js'
import AzlistView from '../view/AzlistView.js'
export default class AzlistController {
  constructor(
    private readonly model: AzlistModel,
    private readonly view: AzlistView
  ) {
    console.log('AzlistController initialized')
  }

  readonly initComponent = async () => {
    console.log('Initializing AzlistController...');
   
    await this.model.initComponent();
    this.view.initComponent();
  };

  readonly reinitComponent = async () => {
    console.log('Reinitializing AzlistController for route change...');
   
    this.view.initComponent();
  };


  // private readonly updateMovies = () => {
  //   this.view.renderMovies();
  // }
}