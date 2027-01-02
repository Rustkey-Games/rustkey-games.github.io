/*
  Rustkey Games: everything you edit later lives in this file.

  Add a game: copy one block in `games`, change the text, and put its pictures in assets/games/<id>/.
  colors: back = the world behind the door, ink = text on it, door = the door itself.

  Go live on Google Play: paste the store link into `playUrl`. The button turns on by itself.
*/
window.RUSTKEY = {
  // Shown on the Contact, Privacy and Terms pages. Leave empty to hide it.
  email: "rustkeygames@gmail.com",

  games: [
    {
      id: "penguin-dash",
      name: "Penguin Dash",
      playUrl: "",
      line: "Swipe a small penguin down a frozen river. Hop the crates, dive under the gates, and hold on when the river speeds up.",
      facts: "Endless runner for one hand.",
      logo: "assets/games/penguin-dash/logo.webp",
      art: "assets/games/penguin-dash/penguin.webp",
      colors: { back: "#8fdcff", ink: "#1b1450", door: "#ff4f87", button: "#ffd12e", buttonInk: "#1b1450" },
      scene: "river"          // a hand-made scene in worlds.js; leave it out for a simple picture scene
    },
    {
      id: "orbiris",
      name: "Orbiris",
      playUrl: "",
      line: "Space dragons curl into rings and fly straight at you. Turn the tunnel until your ship lines up with the gap between head and tail.",
      facts: "Space arcade for one thumb.",
      logo: "",
      font: "Audiowide",
      art: "assets/games/orbiris/ship.webp",
      colors: { back: "#5a2bd6", ink: "#ffffff", door: "#2fd07a", button: "#ffd12e", buttonInk: "#1b1450" },
      scene: "tunnel"
    },
    {
      id: "latku-panda",
      name: "Latku Panda",
      playUrl: "",
      line: "A small panda hangs from a red balloon and floats home past the stone peaks. Slide a finger to steer around birds, storm clouds and a paper dragon.",
      facts: "Balloon ride for one finger.",
      logo: "",
      art: "assets/games/latku-panda/panda.webp",
      colors: { back: "#7be0c3", ink: "#1b1450", door: "#ff4a4f", button: "#ffd12e", buttonInk: "#1b1450" }
    }
  ]
};
