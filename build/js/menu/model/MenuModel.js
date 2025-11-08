export default class MenuModel {
    menu;
    constructor() {
        this.menu = [
            {
                label: 'Home',
                link: '#home',
                active: true,
                action: () => {
                    location.hash = '#home';
                },
            },
            {
                label: 'Rentals',
                link: '#rentals',
                active: false,
                action: () => {
                    location.hash = '#rentals';
                },
            },
            {
                label: 'About',
                link: '#about',
                active: false,
                action: () => {
                    location.hash = '#about';
                },
            },
            /**
             * Profe comente estas secciones del menu porque no las pidio como requerimiento para el quiz mas sin embargo me fueron utiles
             * para practicar .
             *
             *
             * PD: Profe no me la va a creer...comentarios...
             */
            {
                label: 'Comentarios',
                link: '#v1.0/comentarios',
                active: false,
                action: () => {
                    location.hash = '#v1.0/comentarios';
                },
            },
            {
                label: 'az-list',
                link: '#az-list',
                active: false,
                action: () => {
                    location.hash = '#az-list';
                },
            },
            {
                label: 'genres',
                link: '#genres',
                active: false,
                action: () => {
                    location.hash = '#genres';
                },
            },
        ];
    }
    getMenu = () => this.menu;
    initComponent = () => { };
}
