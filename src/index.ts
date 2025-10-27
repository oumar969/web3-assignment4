import {
  new_uno,
  play_card,
  draw_card,
  say_uno,
  uno_penalty,
} from "./game";

let game = new_uno(["Alice", "Bob"]);
console.log("🎮 Start:", game);

game = play_card(0, "red", game);
console.log("🎴 Played:", game);

game = say_uno(game);
game = uno_penalty(game);

game = draw_card(game);
console.log("🂠 After draw:", game);
