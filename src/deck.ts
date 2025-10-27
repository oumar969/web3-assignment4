import { Card, CardType, Color } from "./types";
import * as _ from "lodash/fp";

export function generate_deck(): Card[] {
  const colors: Color[] = ["red", "blue", "green", "yellow"];
  let deck: Card[] = [];

  colors.forEach((color) => {
    deck.push({ color, type: CardType.Number, value: 0 });
    _.times((i: number) => {
      deck.push({ color, type: CardType.Number, value: i + 1 });
      deck.push({ color, type: CardType.Number, value: i + 1 });
    }, 9);

    _.times(() => {
      deck.push({ color, type: CardType.Skip });
      deck.push({ color, type: CardType.Reverse });
      deck.push({ color, type: CardType.DrawTwo });
    }, 2);
  });

  _.times(() => {
    deck.push({ color: "wild", type: CardType.Wild });
    deck.push({ color: "wild", type: CardType.WildDrawFour });
  }, 4);

  return _.shuffle(deck);
}

export function draw(deck: Card[]): [Card, Card[]] {
  return [deck[0], deck.slice(1)];
}
