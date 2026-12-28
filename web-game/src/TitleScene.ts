import { Scene } from 'phaser'
import sunset from './assets/title.png'

export class TitleScene extends Scene {
  private readonly status = document.querySelector('[role="status"]')

  preload() {
    if (this.status) this.status.textContent = '화면을 불러오는 중…'
    this.load.image('sunset', sunset)
  }

  create() {
    if (!this.textures.exists('sunset')) {
      if (this.status) this.status.textContent = '배경을 불러올 수 없습니다. 새로고침해 주세요.'
      return
    }

    const { width, height } = this.scale.gameSize
    this.add.image(0, 0, 'sunset').setOrigin(0).setDisplaySize(width, height)
    this.status?.remove()
  }
}
