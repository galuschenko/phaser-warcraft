import elvenmapJSON from '../assets/elvenmap.json';
import { Player } from '../entities/player.ts';
import { LAYERS, SIZES, SPRITES, TILES } from '../utils/constants.ts';

export class Elvenmap extends Phaser.Scene {
  private player?: Player;

  constructor() {
    super('ElvenmapScene');
  }

  preload() {
    this.load.image(TILES.ELVENMAP, 'src/assets/elvenmap.png')
    this.load.tilemapTiledJSON('map', 'src/assets/elvenmap.json')
    this.load.spritesheet(SPRITES.PLAYER, 'src/assets/characters/alliance.png', {
      frameWidth: SIZES.PLAYER.WIDTH,
      frameHeight: SIZES.PLAYER.HEIGHT
    })
  }

  create() {
    const map = this.make.tilemap({ key: 'map' })
    const tileset = map.addTilesetImage(elvenmapJSON.tilesets[0].name, TILES.ELVENMAP, SIZES.TILE, SIZES.TILE)
    const groundLayer = map.createLayer(LAYERS.GROUND, tileset, 0, 0)
    const waterLayer = map.createLayer(LAYERS.WATER, tileset, 0, 0)
    const obstaclesLayer = map.createLayer(LAYERS.OBSTACLES, tileset, 0, 0)


    this.player = new Player(this, 400, 250, SPRITES.PLAYER)

    this.cameras.main.startFollow(this.player)  // камера следит за игроком
    this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels); // камера не выходит за рамки карты

    this.physics.world.setBounds(0, 0, map.widthInPixels, map.heightInPixels)
    this.player.setCollideWorldBounds(true)

    this.physics.add.collider(this.player, obstaclesLayer)
    this.physics.add.collider(this.player, waterLayer)
    waterLayer.setCollisionByExclusion([-1])
    obstaclesLayer.setCollisionByExclusion([-1])
  }

  update(time: number, delta: number): void {
    console.log(delta)
    this.player.update(delta)
  }
}
