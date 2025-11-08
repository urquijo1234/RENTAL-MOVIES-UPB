export default class RouterManager {
    currentRoute = '#rentals';
    static instance;
    constructor() { }
    static getInstance() {
        if (!RouterManager.instance) {
            RouterManager.instance = new RouterManager();
        }
        return RouterManager.instance;
    }
    setCurrentRoute(route) {
        this.currentRoute = route;
    }
    shouldHandleSearch() {
        return this.currentRoute === '#rentals' || this.currentRoute === '#comments';
    }
    getCurrentRoute() {
        return this.currentRoute;
    }
}
