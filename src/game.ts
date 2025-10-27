import * as _ from "lodash/fp";
import { GameState, CardType, Card } from "./types";
import { generate_deck, draw } from "./deck";
import { is_match } from "./rules";

export function new_uno(players: string[]): GameState {
  const deck = generate_deck();

  const playersData = players.map((name, i) => ({
    id: `p${i + 1}`,
    name,
    hand: deck.slice(i * 7, i * 7 + 7),
    saidUno: false,
  }));

  const discardPile = [deck[players.length * 7]];
  const drawPile = deck.slice(players.length * 7 + 1);

  return {
    drawPile,
    discardPile,
    players: playersData,
    currentPlayer: 0,
    direction: 1,
    activeColor: discardPile[0].color,
    scores: {},
  };
}

// 🎴 Play a card
export function play_card(
  cardIndex: number,
  chosenColor: string | null,
  game: GameState
): GameState {
  const player = game.players[game.currentPlayer];
  const top = _.last(game.discardPile)!;
  const card = player.hand[cardIndex];
  if (!is_match(card, top, game.activeColor)) return game;

  let next = _.flow([
    _.update(["players", game.currentPlayer, "hand"], (hand: Card[]) =>
      hand.slice(0, cardIndex).concat(hand.slice(cardIndex + 1))
    ),
    _.update("discardPile", _.concat([card])),
  ])(game);

  // Wilds
  const newColor =
    card.color === "wild"
      ? (chosenColor as any) || game.activeColor
      : card.color;

  // Direction or skip
  let dir = next.direction;
  let nextPlayer = (game.currentPlayer + dir + game.players.length) % game.players.length;

  if (card.type === CardType.Reverse) dir *= -1;
  if (card.type === CardType.Skip)
    nextPlayer = (nextPlayer + dir + game.players.length) % game.players.length;

  // Draw cards for +2 / +4
  if (card.type === CardType.DrawTwo || card.type === CardType.WildDrawFour) {
    const count = card.type === CardType.DrawTwo ? 2 : 4;
    let deck = next.drawPile;
    const drawn: Card[] = [];
    _.times(() => {
      const [c, d] = draw(deck);
      drawn.push(c);
      deck = d;
    }, count);

    next = _.set(
      ["players", nextPlayer, "hand"],
      _.concat(next.players[nextPlayer].hand, drawn),
      next
    );
    next = _.set("drawPile", deck, next);
  }

  return _.flow([
    _.set("activeColor", newColor),
    _.set("direction", dir),
    _.set("currentPlayer", nextPlayer),
  ])(next);
}

// 🂠 Draw card
export function draw_card(game: GameState): GameState {
  const [card, newDeck] = draw(game.drawPile);
  const updated = _.update(
    ["players", game.currentPlayer, "hand"],
    _.concat([card]),
    game
  );
  return _.flow([
    _.set("drawPile", newDeck),
    _.update(
      "currentPlayer",
      (i: number) => (i + game.direction + game.players.length) % game.players.length
    ),
  ])(updated);
}

// 🗣 Say UNO
export function say_uno(game: GameState): GameState {
  return _.set(["players", game.currentPlayer, "saidUno"], true, game);
}

// 🚫 UNO penalty
export function uno_penalty(game: GameState): GameState {
  const player = game.players[game.currentPlayer];
  if (player.hand.length === 1 && !player.saidUno) {
    let deck = game.drawPile;
    let newHand = [...player.hand];
    _.times(() => {
      const [c, d] = draw(deck);
      newHand.push(c);
      deck = d;
    }, 4);
    return _.flow([
      _.set(["players", game.currentPlayer, "hand"], newHand),
      _.set("drawPile", deck),
    ])(game);
  }
  return game;
}
