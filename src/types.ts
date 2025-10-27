export type Color = "red" | "blue" | "green" | "yellow" | "wild";

export enum CardType {
  Number = "Number",
  Skip = "Skip",
  Reverse = "Reverse",
  DrawTwo = "DrawTwo",
  Wild = "Wild",
  WildDrawFour = "WildDrawFour",
}

export type Card = Readonly<{
  color: Color;
  type: CardType;
  value?: number;
}>;

export type Player = Readonly<{
  id: string;
  name: string;
  hand: Card[];
  saidUno: boolean;
}>;

export type GameState = Readonly<{
  drawPile: Card[];
  discardPile: Card[];
  players: Player[];
  currentPlayer: number;
  direction: 1 | -1;
  activeColor: Color;
  scores: Record<string, number>;
}>;
