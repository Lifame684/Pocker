import { HandEvaluator, HandRank, HandResult } from './HandEvaluator';
import { Card, Rank, Suit } from './Card';
import { describe, expect, test } from "bun:test";

describe('HandEvaluator', () => {
    test('compare should return 1 if rank is higher', () => {
        const hand1: HandResult = {
            rank: HandRank.TwoPair,
            name: "Two Pair",
            cards: []
        };
        const hand2: HandResult = {
            rank: HandRank.OnePair,
            name: "One Pair",
            cards: []
        };
        expect(HandEvaluator.compare(hand1, hand2)).toBe(1);
    });

    test('compare should return -1 if rank is lower', () => {
         const hand1: HandResult = {
            rank: HandRank.OnePair,
            name: "One Pair",
            cards: []
        };
        const hand2: HandResult = {
            rank: HandRank.TwoPair,
            name: "Two Pair",
            cards: []
        };
        expect(HandEvaluator.compare(hand1, hand2)).toBe(-1);
    });

    test('compare should use kickers if rank is same (Winner)', () => {
        // High Card Ace vs High Card King
        const hand1: HandResult = {
            rank: HandRank.HighCard,
            name: "High Card",
            cards: [
                new Card(Rank.Ace, Suit.Spades),
                new Card(Rank.Ten, Suit.Spades),
                new Card(Rank.Eight, Suit.Spades),
                new Card(Rank.Six, Suit.Spades),
                new Card(Rank.Four, Suit.Spades)
            ]
        };
        const hand2: HandResult = {
            rank: HandRank.HighCard,
            name: "High Card",
            cards: [
                new Card(Rank.King, Suit.Spades),
                new Card(Rank.Ten, Suit.Spades),
                new Card(Rank.Eight, Suit.Spades),
                new Card(Rank.Six, Suit.Spades),
                new Card(Rank.Four, Suit.Spades)
            ]
        };
        expect(HandEvaluator.compare(hand1, hand2)).toBe(1);
    });

    test('compare should use kickers if rank is same (Loser)', () => {
        // High Card King vs High Card Ace
        const hand1: HandResult = {
            rank: HandRank.HighCard,
            name: "High Card",
            cards: [
                new Card(Rank.King, Suit.Spades),
                new Card(Rank.Ten, Suit.Spades),
                new Card(Rank.Eight, Suit.Spades),
                new Card(Rank.Six, Suit.Spades),
                new Card(Rank.Four, Suit.Spades)
            ]
        };
        const hand2: HandResult = {
            rank: HandRank.HighCard,
            name: "High Card",
            cards: [
                new Card(Rank.Ace, Suit.Spades),
                new Card(Rank.Ten, Suit.Spades),
                new Card(Rank.Eight, Suit.Spades),
                new Card(Rank.Six, Suit.Spades),
                new Card(Rank.Four, Suit.Spades)
            ]
        };
        expect(HandEvaluator.compare(hand1, hand2)).toBe(-1);
    });

    test('compare should return 0 for identical hands (Split)', () => {
        const hand1: HandResult = {
            rank: HandRank.HighCard,
            name: "High Card",
            cards: [
                new Card(Rank.Ace, Suit.Spades),
                new Card(Rank.Ten, Suit.Spades),
                new Card(Rank.Eight, Suit.Spades),
                new Card(Rank.Six, Suit.Spades),
                new Card(Rank.Four, Suit.Spades)
            ]
        };
        const hand2: HandResult = {
            rank: HandRank.HighCard,
            name: "High Card",
            cards: [
                new Card(Rank.Ace, Suit.Spades),
                new Card(Rank.Ten, Suit.Spades),
                new Card(Rank.Eight, Suit.Spades),
                new Card(Rank.Six, Suit.Spades),
                new Card(Rank.Four, Suit.Spades)
            ]
        };
        expect(HandEvaluator.compare(hand1, hand2)).toBe(0);
    });
});
