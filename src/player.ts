import { Card } from "./types";

export function removeCard(hand: Card[], index: number): [Card, Card[]] {
  return [hand[index], hand.filter((_, i) => i !== index)];
}

export function addCards(hand: Card[], cards: Card[]): Card[] {
  return [...hand, ...cards];
}
