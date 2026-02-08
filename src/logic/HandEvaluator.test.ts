import { expect, test, describe } from "bun:test";
import { HandEvaluator, HandRank } from "./HandEvaluator";
import { Card, Rank, Suit } from "./Card";

describe("HandEvaluator", () => {
    test("identifies a Flush", () => {
        const cards = [
            new Card(Rank.Ace, Suit.Spades),
            new Card(Rank.King, Suit.Spades),
            new Card(Rank.Nine, Suit.Spades),
            new Card(Rank.Five, Suit.Spades),
            new Card(Rank.Two, Suit.Spades),
            new Card(Rank.Three, Suit.Hearts),
            new Card(Rank.Four, Suit.Diamonds)
        ];

        const result = HandEvaluator.evaluate(cards);
        expect(result.rank).toBe(HandRank.Flush);
        expect(result.name).toBe("Flush");
    });
});
