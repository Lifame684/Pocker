import { Card } from './Card';

export const HandRank = {
    HighCard: 1,
    OnePair: 2,
    TwoPair: 3,
    ThreeOfAKind: 4,
    Straight: 5,
    Flush: 6,
    FullHouse: 7,
    FourOfAKind: 8,
    StraightFlush: 9,
    RoyalFlush: 10
} as const;

export type HandRank = typeof HandRank[keyof typeof HandRank];

export interface HandResult {
    rank: HandRank;
    name: string;
    cards: Card[]; // The 5 cards sorted by significance
}

export class HandEvaluator {
    static evaluate(cards: Card[]): HandResult {
        if (cards.length < 5) {
            throw new Error("Need at least 5 cards to evaluate");
        }

        const combinations = this.getCombinations(cards, 5);
        let bestHand: HandResult | null = null;

        for (const combo of combinations) {
            const result = this.evaluate5(combo);
            if (!bestHand || result.rank > bestHand.rank) {
                bestHand = result;
            } else if (result.rank === bestHand.rank) {
                if (this.compareHands(result, bestHand) > 0) {
                    bestHand = result;
                }
            }
        }
        return bestHand!;
    }

    public static compare(a: HandResult, b: HandResult): number {
        if (a.rank > b.rank) return 1;
        if (a.rank < b.rank) return -1;
        return this.compareHands(a, b);
    }

    private static getCombinations(cards: Card[], k: number): Card[][] {
        const result: Card[][] = [];
        const f = (start: number, current: Card[]) => {
            if (current.length === k) {
                result.push([...current]);
                return;
            }
            for (let i = start; i < cards.length; i++) {
                current.push(cards[i]);
                f(i + 1, current);
                current.pop();
            }
        }
        f(0, []);
        return result;
    }

    private static evaluate5(cards: Card[]): HandResult {
        // Sort by value descending
        const sorted = [...cards].sort((a, b) => b.value - a.value);

        const isFlush = sorted.every(c => c.suit === sorted[0].suit);

        let isStraight = true;
        // Check for normal straight
        for (let i = 0; i < 4; i++) {
            if (sorted[i].value - sorted[i+1].value !== 1) {
                isStraight = false;
                break;
            }
        }

        // Check for Wheel (A-2-3-4-5)
        // sorted is A, 5, 4, 3, 2
        let isWheel = false;
        if (!isStraight && sorted[0].value === 14 && sorted[1].value === 5 && sorted[2].value === 4 && sorted[3].value === 3 && sorted[4].value === 2) {
            isStraight = true;
            isWheel = true;
        }

        if (isFlush && isStraight) {
            if (isWheel) {
                // Move Ace to end: 5, 4, 3, 2, A
                const wheelCards = [sorted[1], sorted[2], sorted[3], sorted[4], sorted[0]];
                return { rank: HandRank.StraightFlush, name: "Straight Flush (Wheel)", cards: wheelCards };
            }
            if (sorted[0].value === 14) return { rank: HandRank.RoyalFlush, name: "Royal Flush", cards: sorted };
            return { rank: HandRank.StraightFlush, name: "Straight Flush", cards: sorted };
        }

        const counts: Record<number, Card[]> = {};
        for (const c of sorted) {
            if (!counts[c.value]) counts[c.value] = [];
            counts[c.value].push(c);
        }

        // Groups: arrays of cards with same value, sorted by count desc, then value desc
        const groups = Object.values(counts).sort((a, b) => {
            if (b.length !== a.length) return b.length - a.length;
            return b[0].value - a[0].value;
        });

        // Flatten groups to get the significance order
        const significanceOrder = groups.flat();

        if (groups[0].length === 4) return { rank: HandRank.FourOfAKind, name: "Four of a Kind", cards: significanceOrder };
        if (groups[0].length === 3 && groups[1].length === 2) return { rank: HandRank.FullHouse, name: "Full House", cards: significanceOrder };
        if (isFlush) return { rank: HandRank.Flush, name: "Flush", cards: sorted };
        if (isStraight) {
             if (isWheel) {
                const wheelCards = [sorted[1], sorted[2], sorted[3], sorted[4], sorted[0]];
                return { rank: HandRank.Straight, name: "Straight (Wheel)", cards: wheelCards };
            }
            return { rank: HandRank.Straight, name: "Straight", cards: sorted };
        }
        if (groups[0].length === 3) return { rank: HandRank.ThreeOfAKind, name: "Three of a Kind", cards: significanceOrder };
        if (groups[0].length === 2 && groups[1].length === 2) return { rank: HandRank.TwoPair, name: "Two Pair", cards: significanceOrder };
        if (groups[0].length === 2) return { rank: HandRank.OnePair, name: "One Pair", cards: significanceOrder };

        return { rank: HandRank.HighCard, name: "High Card", cards: sorted };
    }

    private static compareHands(a: HandResult, b: HandResult): number {
        for (let i = 0; i < 5; i++) {
            if (a.cards[i].value > b.cards[i].value) return 1;
            if (a.cards[i].value < b.cards[i].value) return -1;
        }
        return 0;
    }
}
