import { describe, it, expect } from 'bun:test';
import { Card, Rank, Suit } from './Card';

describe('Card', () => {
    it('should return correct value for each rank', () => {
        const testCases: { rank: Rank; expectedValue: number }[] = [
            { rank: Rank.Two, expectedValue: 2 },
            { rank: Rank.Three, expectedValue: 3 },
            { rank: Rank.Four, expectedValue: 4 },
            { rank: Rank.Five, expectedValue: 5 },
            { rank: Rank.Six, expectedValue: 6 },
            { rank: Rank.Seven, expectedValue: 7 },
            { rank: Rank.Eight, expectedValue: 8 },
            { rank: Rank.Nine, expectedValue: 9 },
            { rank: Rank.Ten, expectedValue: 10 },
            { rank: Rank.Jack, expectedValue: 11 },
            { rank: Rank.Queen, expectedValue: 12 },
            { rank: Rank.King, expectedValue: 13 },
            { rank: Rank.Ace, expectedValue: 14 },
        ];

        for (const { rank, expectedValue } of testCases) {
            const card = new Card(rank, Suit.Hearts);
            expect(card.value).toBe(expectedValue);
        }
    });

    it('should convert to string correctly', () => {
        const card = new Card(Rank.Ace, Suit.Spades);
        expect(card.toString()).toBe('As');
    });
});
