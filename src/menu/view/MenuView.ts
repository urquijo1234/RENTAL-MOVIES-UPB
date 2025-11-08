import MenuTemplate from '../template/MenuTemplate.js'
import MenuItem from '../types/MenuItem.js'

export default class MenuView {
  private readonly menuTemplate: MenuTemplate
  private menuData: MenuItem[]

  constructor(private readonly parent: HTMLElement) {
    this.menuTemplate = new MenuTemplate([])
    this.menuData = []
    window.addEventListener('hashchange', () => this.render())
  }

  readonly initComponent = (menu: MenuItem[]) => {
    this.menuData = menu
    this.render()
  }

  readonly render = () => {
    const hash = location.hash || '#home'
    this.menuData.forEach((it) => (it.active = it.link === hash))

    this.menuTemplate.setMenu(this.menuData)
    this.parent.innerHTML = ''
    this.parent.appendChild(this.menuTemplate.getMenuNode())
  }
}