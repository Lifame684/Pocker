import { Deck } from './logic/Deck';
import { HandEvaluator } from './logic/HandEvaluator';

const deck = new Deck();
deck.shuffle();

console.log("Deck shuffled. Dealing...");

const player1Hole = [deck.deal()!, deck.deal()!];
const player2Hole = [deck.deal()!, deck.deal()!];

console.log(`Player 1 Hole: ${player1Hole.join(', ')}`);
console.log(`Player 2 Hole: ${player2Hole.join(', ')}`);

// Burn one
deck.deal();

const flop = [deck.deal()!, deck.deal()!, deck.deal()!];
console.log(`Flop: ${flop.join(', ')}`);

// Burn
deck.deal();
const turn = deck.deal()!;
console.log(`Turn: ${turn}`);

// Burn
deck.deal();
const river = deck.deal()!;
console.log(`River: ${river}`);

const board = [...flop, turn, river];

console.log("--- Showdown ---");

const p1Cards = [...player1Hole, ...board];
const p2Cards = [...player2Hole, ...board];

const p1Result = HandEvaluator.evaluate(p1Cards);
const p2Result = HandEvaluator.evaluate(p2Cards);

console.log(`Player 1 Best Hand: ${p1Result.name} (${p1Result.cards.join(', ')})`);
console.log(`Player 2 Best Hand: ${p2Result.name} (${p2Result.cards.join(', ')})`);

if (p1Result.rank > p2Result.rank) {
    console.log("Player 1 Wins!");
} else if (p2Result.rank > p1Result.rank) {
    console.log("Player 2 Wins!");
} else {
    // Tie breaker
    let winner = 0;
    for (let i = 0; i < 5; i++) {
        if (p1Result.cards[i].value > p2Result.cards[i].value) {
            winner = 1;
            break;
        } else if (p2Result.cards[i].value > p1Result.cards[i].value) {
            winner = 2;
            break;
        }
    }

    if (winner === 1) console.log("Player 1 Wins (Kicker)!");
    else if (winner === 2) console.log("Player 2 Wins (Kicker)!");
    else console.log("Split Pot!");
}
