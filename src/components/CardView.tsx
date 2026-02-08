import React from 'react';
import { Card, Suit } from '../logic/Card';

interface CardViewProps {
    card: Card;
    className?: string;
}

const CardView: React.FC<CardViewProps> = ({ card, className }) => {
    const isRed = card.suit === Suit.Hearts || card.suit === Suit.Diamonds;
    const colorClass = isRed ? "text-red-600" : "text-slate-900";

    // Map suit to icon name or character
    const getSuitIcon = (s: string) => {
        switch (s) {
            case Suit.Hearts: return "♥";
            case Suit.Diamonds: return "♦";
            case Suit.Clubs: return "♣";
            case Suit.Spades: return "♠";
            default: return "?";
        }
    };

    return (
        <div className={`w-12 h-16 bg-white rounded shadow-lg flex flex-col items-center justify-center border border-slate-300 relative card-shadow ${className || ''}`}>
            <span className={`absolute top-1 left-1 text-xs font-bold ${colorClass} leading-none`}>
                {card.rank}
            </span>
            <span className={`text-2xl ${colorClass}`}>
                {getSuitIcon(card.suit)}
            </span>
        </div>
    );
};

export default CardView;
