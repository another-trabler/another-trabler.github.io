import { AUTO, Game, Scale } from 'phaser'
import { TitleScene } from './TitleScene'

new Game({
  type: AUTO,
  parent: 'game',
  width: 1600,
  height: 900,
  backgroundColor: '#090e38',
  scale: {
    mode: Scale.ENVELOP,
    autoCenter: Scale.CENTER_BOTH,
  },
  audio: { noAudio: true },
  scene: TitleScene,
})
