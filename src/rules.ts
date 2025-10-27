import { Card, CardType, Color } from "./types";
import { new_uno, play_card, draw_card, say_uno, uno_penalty } from "./game";

export function is_match(card: Card, top: Card, activeColor: Color): boolean {
  if (card.color === "wild") return true;
  if (card.color === activeColor) return true;
  if (card.type === top.type) return true;
  if (
    card.type === CardType.Number &&
    top.type === CardType.Number &&
    card.value === top.value
  )
    return true;
  return false;
}
