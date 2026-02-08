
import { test, expect } from "bun:test";
import CardView from "./CardView";
import { Card, Suit, Rank } from "../logic/Card";

test("CardView renders correct suit and color", () => {
    const card = new Card(Rank.Ace, Suit.Hearts);

    let element;
    if (typeof CardView === 'function') {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        element = (CardView as any)({ card });
    } else if (typeof CardView === 'object' && (CardView as any).type) { // eslint-disable-line @typescript-eslint/no-explicit-any
         // If memoized, the component function is in .type
         // eslint-disable-next-line @typescript-eslint/no-explicit-any
         element = (CardView as any).type({ card });
    } else {
        throw new Error("Unknown CardView type");
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const children = (element as any).props.children;
    expect(children).toHaveLength(2);

    const rankSpan = children[0];
    const suitSpan = children[1];

    expect(rankSpan.props.children).toBe("A");
    expect(suitSpan.props.children).toBe("♥");

    // Check color class (Hearts -> Red)
    expect(rankSpan.props.className).toContain("text-red-600");
    expect(suitSpan.props.className).toContain("text-red-600");
});

test("CardView renders correct suit and color for black suit", () => {
    const card = new Card(Rank.King, Suit.Spades);

    let element;
    if (typeof CardView === 'function') {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        element = (CardView as any)({ card });
    } else if (typeof CardView === 'object' && (CardView as any).type) { // eslint-disable-line @typescript-eslint/no-explicit-any
         // eslint-disable-next-line @typescript-eslint/no-explicit-any
         element = (CardView as any).type({ card });
    } else {
        throw new Error("Unknown CardView type");
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const children = (element as any).props.children;
    const rankSpan = children[0];
    const suitSpan = children[1];

    expect(rankSpan.props.children).toBe("K");
    expect(suitSpan.props.children).toBe("♠");

    // Check color class (Spades -> Slate)
    expect(rankSpan.props.className).toContain("text-slate-900");
    expect(suitSpan.props.className).toContain("text-slate-900");
});
