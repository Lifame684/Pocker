import { Card, Rank, Suit } from './Card';

export class Deck {
    private cards: Card[] = [];

    constructor() {
        this.reset();
    }

    reset(): void {
        this.cards = [];
        for (const suit of Object.values(Suit)) {
            for (const rank of Object.values(Rank)) {
                this.cards.push(new Card(rank, suit));
            }
        }
    }

    shuffle(): void {
        for (let i = this.cards.length - 1; i > 0; i--) {
            const j = this.getRandomInt(i + 1);
            [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
        }
    }

    private getRandomInt(max: number): number {
        // Rejection sampling to avoid modulo bias
        const array = new Uint32Array(1);
        let randomValue: number;
        const range = 4294967296; // 2^32
        const limit = range - (range % max);

        do {
            crypto.getRandomValues(array);
            randomValue = array[0];
        } while (randomValue >= limit);

        return randomValue % max;
    }

    deal(): Card | undefined {
        return this.cards.pop();
    }

    remaining(): number {
        return this.cards.length;
    }
}
