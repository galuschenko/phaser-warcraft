import Phaser from "phaser";
import './style.css'
import { scenes } from "./scenes";

new Phaser.Game({
  width: 800,
  height: 600,
  title: 'My RPG Game',
  url: import.meta.env.URL || "",
  scene: scenes,
  version: import.meta.env.VERSION || '0.0.1',
  backgroundColor: '#0000',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  pixelArt: true,
})
