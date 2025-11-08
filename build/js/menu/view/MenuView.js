import MenuTemplate from '../template/MenuTemplate.js';
export default class MenuView {
    parent;
    menuTemplate;
    menuData;
    constructor(parent) {
        this.parent = parent;
        this.menuTemplate = new MenuTemplate([]);
        this.menuData = [];
        window.addEventListener('hashchange', () => this.render());
    }
    initComponent = (menu) => {
        this.menuData = menu;
        this.render();
    };
    render = () => {
        const hash = location.hash || '#home';
        this.menuData.forEach((it) => (it.active = it.link === hash));
        this.menuTemplate.setMenu(this.menuData);
        this.parent.innerHTML = '';
        this.parent.appendChild(this.menuTemplate.getMenuNode());
    };
}
