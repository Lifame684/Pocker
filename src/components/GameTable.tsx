import React, { useState, useEffect } from 'react';
import { Deck } from '../logic/Deck';
import { Card, Suit } from '../logic/Card';
import { HandEvaluator } from '../logic/HandEvaluator';
import CardView from './CardView';

const GameTable: React.FC = () => {
    const [communityCards, setCommunityCards] = useState<Card[]>([]);
    const [heroHole, setHeroHole] = useState<Card[]>([]);
    const [result, setResult] = useState<string>("");

    const dealGame = () => {
        const deck = new Deck();
        deck.shuffle();

        const h1 = deck.deal()!;
        const h2 = deck.deal()!;
        setHeroHole([h1, h2]);

        // Burn
        deck.deal();

        // Flop
        const f1 = deck.deal()!;
        const f2 = deck.deal()!;
        const f3 = deck.deal()!;

        // Turn (Burn then Deal)
        deck.deal();
        const t = deck.deal()!;

        // River (Burn then Deal)
        deck.deal();
        const r = deck.deal()!;

        setCommunityCards([f1, f2, f3, t, r]);

        // Evaluate based on 7 cards (Hero + Board)
        const evalResult = HandEvaluator.evaluate([h1, h2, f1, f2, f3, t, r]);
        setResult(evalResult.name);
    };

    useEffect(() => {
        dealGame();
    }, []);

    const getSuitIcon = (s: string) => {
        switch (s) {
            case Suit.Hearts: return "favorite";
            case Suit.Diamonds: return "diamond";
            case Suit.Clubs: return "spa"; // Approximation
            case Suit.Spades: return "eco"; // Approximation
            default: return "help";
        }
    };

    return (
        <div className="bg-background-dark font-display text-white h-[100dvh] overflow-hidden flex flex-col select-none relative">
            {/* Header */}
            <header className="flex items-center justify-between px-4 py-3 z-30 bg-[#111318]/95 backdrop-blur-md border-b border-slate-800 shrink-0 absolute top-0 left-0 right-0">
                <div className="flex flex-col">
                    <h2 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Level 12</h2>
                    <p className="text-xs font-mono text-primary font-bold">1k/2k • Ante 200</p>
                </div>
                {/* Coach Tip */}
                <div className="absolute left-1/2 -translate-x-1/2 top-14 z-50 animate-bounce">
                    <div className="bg-white text-slate-900 px-4 py-2 rounded-2xl shadow-2xl relative border-2 border-primary">
                        <p className="text-xs font-bold whitespace-nowrap">Hand: {result}</p>
                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-l-2 border-t-2 border-primary rotate-45"></div>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex flex-col items-end">
                        <span className="text-[10px] text-slate-500 font-bold">POT</span>
                        <span className="text-sm font-bold text-yellow-500 font-mono tracking-wider">45,000</span>
                    </div>
                    <button className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
                        <span className="material-symbols-outlined text-slate-400">notifications</span>
                    </button>
                </div>
            </header>

            {/* Main Table Area */}
            <main className="flex-1 relative flex items-center justify-center w-full overflow-hidden bg-[#070a0f] pt-16 pb-32">
                <div className="relative w-[95%] max-w-md aspect-[0.65/1] bg-[radial-gradient(circle_at_center,_#242f3f_0%,_#151b26_100%)] rounded-[100px] border-[6px] border-[#2a323d] shadow-[0_0_80px_rgba(0,0,0,0.8)] flex items-center justify-center scale-95 sm:scale-100">
                    <div className="absolute inset-0 rounded-[92px] opacity-10 bg-[url('https://www.transparenttextures.com/patterns/felt.png')] pointer-events-none"></div>

                    {/* Community Cards */}
                    <div className="flex flex-col items-center gap-4 z-10">
                        <div className="flex items-center gap-1.5 scale-90 sm:scale-100">
                            {communityCards.map((card, idx) => (
                                <CardView key={idx} card={card} />
                            ))}
                            {/* Turn Placehoder */}
                            {communityCards.length < 4 && (
                                <div className="w-12 h-16 bg-black/20 rounded border border-white/10 flex items-center justify-center">
                                    <span className="text-white/10 text-xs font-bold italic">TURN</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Players */}
                    {/* Player 1 (Top Left) */}
                    <div className="absolute top-8 left-4 flex flex-col items-center">
                        <div className="relative w-14 h-14 rounded-full border-2 border-slate-600 overflow-hidden bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBipuJjBu3sU4uMHqMciAtlcNfS6XwP90tNXrYhguvkP5kf4ZNDfGLvCqSpPR2opG8UAN05w94J8MS8x4bJOC1asbQAM2krJnLs13BOk0xV3rFL_2-G6BniMJY-SPv2lzDkDCbUs76QT0ZP8qhAEatdTi5u2oFEoS4-Vc7zrv1giO3NZ50lhKWOXbGryAbrt7wTAUEVNojVO3jZuqvLuj10Hv7eV_ona0GorpS2d69RZ5kDiR821P-Rz9cF1wF3Crx_mH8vC7MsYbA')" }}></div>
                        <div className="mt-2 px-2 py-0.5 bg-black/60 rounded text-center border border-white/5 min-w-[60px]">
                            <p className="text-[9px] text-slate-400 font-bold uppercase truncate">Player 1</p>
                            <p className="text-xs font-bold text-white font-mono">50.0k</p>
                        </div>
                        <div className="absolute -right-2 top-0 w-5 h-5 bg-white text-slate-900 rounded-full flex items-center justify-center text-[10px] font-black border border-slate-300 shadow-xl">D</div>
                    </div>

                    {/* Aggressor (Top Right) */}
                    <div className="absolute top-8 right-4 flex flex-col items-center">
                        <div className="relative w-14 h-14 rounded-full border-2 border-amber-500 overflow-hidden bg-cover bg-center shadow-[0_0_10px_rgba(245,158,11,0.3)]" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB7f9BUHCC_6Fk9PCQP1SNLBN4N0D-iyROhcH0E8Yz3x4HKrnypMELUInd0FIoSykROVXZof9ubF7UVKsM4Le_hmaH0vs0Nn6QG3hAuIhSExrLGJw_CRp0txx9qb4V7PV0HUEKgbwkCwKKDb8ddsBOxkb0yOV-s5pX4YBwFcpF2q73f-QlocaJMQyTFiMo3BhyHOv0jMAQVDhy9SIzb05OlZP-71qRD1TesUQt85PVrCcSbPMd3qM4qI4U1_nibJVjzC2ft1maALSI')" }}></div>
                        <div className="mt-2 px-2 py-0.5 bg-black/60 rounded text-center border border-white/5 min-w-[60px]">
                            <p className="text-[9px] text-slate-400 font-bold uppercase truncate">Aggressor</p>
                            <p className="text-xs font-bold text-white font-mono">125k</p>
                        </div>
                        <div className="absolute -bottom-2 -left-4 bg-amber-500 text-slate-900 text-[9px] font-black px-1.5 py-0.5 rounded-full shadow-lg">BET 5k</div>
                    </div>

                    {/* Folded Player (Right) */}
                    <div className="absolute top-1/2 -translate-y-1/2 -right-6 flex flex-col items-center">
                        <div className="w-14 h-14 rounded-full border-2 border-slate-600 overflow-hidden bg-cover bg-center opacity-60" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuANKRiAcy4E8LIq3FqAiW_5Q_cg-63wxuabxB5Y8s4pr0VRmfw45SQtAm9cXJkEqLCkOgR2UbVdoxZWP_ixDmGydAd6hWzpP__OZ11ANHfDxLVMbW--v-0edh7S4oVcnX66KyCJDfVxriRtOo6tnrxR62AhfKVLqMgnHwpxBAV4dKO3qLl61V6Jg5kKH4nYUOXzldJLNUErzYNoa1SnftdKP1lH0rvs_hiLBTXFe33eehYLXA18d2BvP-G5_dddLbsx1hgghYtQLbE')" }}></div>
                        <div className="mt-2 px-2 py-0.5 bg-black/60 rounded text-center border border-white/5">
                            <p className="text-[9px] text-slate-500 font-bold">FOLD</p>
                        </div>
                    </div>

                    {/* Caller (Left) */}
                    <div className="absolute top-1/2 -translate-y-1/2 -left-6 flex flex-col items-center">
                        <div className="w-14 h-14 rounded-full border-2 border-slate-600 overflow-hidden bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBVvnfU0fDO0T47_MA0FkNH3tL8VH97aD2BgxqtuZxYU_WUoudVJKzE-a2OPgbMpRDXSMl-wqWbK9EGvoRqobl5jCs_Lco_DpPW7Z7IW1Uzf4P3hWE3zOgR3ko2XgxAYtJURqeuBJpt8kpR8-2J-E7M7b2abdw7hBg_g_e5mfkTXS26VL7h2EKzGy1tCr5hGah8zgAAQR5eUixl6esL_RgQ-bYw1aMfQep461RO2th0mENuXpq2O8pz03beRQzbnFUmrrdiTROX8jo')" }}></div>
                        <div className="mt-2 px-2 py-0.5 bg-black/60 rounded text-center border border-white/5 min-w-[60px]">
                            <p className="text-[9px] text-slate-400 font-bold">CALLER</p>
                            <p className="text-xs font-bold text-white font-mono">18k</p>
                        </div>
                    </div>

                    {/* HERO (Bottom) */}
                    <div className="absolute bottom-[-60px] left-1/2 -translate-x-1/2 flex flex-col items-center z-20 w-full">
                        <div className="flex -space-x-4 mb-2">
                             {heroHole.map((card, idx) => (
                                <div key={idx} className={`w-16 h-24 bg-white rounded-lg shadow-2xl flex flex-col items-center justify-between p-1.5 border border-slate-200 transform ${idx === 0 ? '-rotate-6' : 'rotate-6'} origin-bottom transition-transform hover:-translate-y-2`}>
                                     <span className={`self-start text-base font-bold leading-none ${card.suit === Suit.Hearts || card.suit === Suit.Diamonds ? 'text-red-600' : 'text-slate-900'}`}>{card.rank}</span>
                                     <span className={`material-symbols-outlined text-3xl ${card.suit === Suit.Hearts || card.suit === Suit.Diamonds ? 'text-red-600' : 'text-slate-900'}`} style={{ fontVariationSettings: "'FILL' 1" }}>
                                         {getSuitIcon(card.suit)}
                                     </span>
                                     <span className={`self-end text-base font-bold leading-none rotate-180 ${card.suit === Suit.Hearts || card.suit === Suit.Diamonds ? 'text-red-600' : 'text-slate-900'}`}>{card.rank}</span>
                                </div>
                             ))}
                        </div>
                        <div className="bg-[#111318] rounded-2xl p-1.5 border-2 border-primary shadow-[0_0_30px_rgba(19,91,236,0.4)] flex items-center gap-3 pr-4">
                            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCHtrMpzqNowcmmUWxO7U6i2ZtzhHwJNpIv1bNuBYLTrknNyW7YxkgWlAmkhnpj7mq2gu7PTNwLkJgumRX27Jxq3r7pupCIirlSfhsogaQEEvfiagvrJEVitMFtpJA0MEjiKcKTvqR86S89ba3TDxPmuLmPviJ97L_kG9_pwOHF9N3TmnXcwBCnd0txsomql2xzrAVswOmcyT7-IfN7J0UusTvgUgmmy_C4bMvlVhFwotwuBSWWlAbb6VmK76n0WFsPwClNGKf4Pek')" }}></div>
                            <div>
                                <p className="text-[10px] text-primary font-bold tracking-tighter uppercase leading-none">My Stack</p>
                                <p className="text-lg font-bold text-white font-mono leading-none mt-1">84,000</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer / Controls */}
            <footer className="bg-[#111318]/95 backdrop-blur-xl border-t border-slate-800 p-4 pb-safe-bottom z-40 shrink-0 absolute bottom-0 left-0 right-0">
                <div className="flex items-center gap-3 mb-4 max-w-lg mx-auto bg-slate-900/50 p-2 rounded-xl border border-slate-800">
                    <div className="flex-1 px-2">
                        <input className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary" max="100" min="0" type="range" defaultValue="40" />
                    </div>
                    <div className="bg-primary/20 px-3 py-1 rounded-lg border border-primary/30">
                        <span className="text-primary font-bold font-mono text-sm">5,000</span>
                    </div>
                </div>
                <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto">
                    <button className="bg-slate-800 h-14 rounded-xl border-b-4 border-slate-950 flex flex-col items-center justify-center active:border-b-0 active:translate-y-1 transition-all">
                        <span className="text-slate-400 font-bold text-sm tracking-wide">FOLD</span>
                    </button>
                    <button className="bg-emerald-600 h-14 rounded-xl border-b-4 border-emerald-800 flex flex-col items-center justify-center active:border-b-0 active:translate-y-1 transition-all">
                        <span className="text-white font-bold text-[10px] opacity-80 leading-none">CHECK / CALL</span>
                        <span className="text-white font-bold text-sm font-mono mt-0.5">2,000</span>
                    </button>
                    <button className="bg-primary h-14 rounded-xl border-b-4 border-primary-dark flex flex-col items-center justify-center active:border-b-0 active:translate-y-1 transition-all shadow-[0_4px_15px_rgba(19,91,236,0.3)]">
                        <span className="text-white font-bold text-[10px] opacity-80 leading-none">RAISE</span>
                        <span className="text-white font-bold text-sm font-mono mt-0.5">5,000</span>
                    </button>
                </div>

                {/* Bottom Nav */}
                <nav className="flex justify-between items-center mt-6 px-2 text-slate-500 border-t border-slate-800/50 pt-4">
                    <div className="flex flex-col items-center gap-1 text-primary cursor-pointer" onClick={dealGame}>
                        <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>sports_esports</span>
                        <span className="text-[9px] font-bold">Deal</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-[20px]">school</span>
                        <span className="text-[9px] font-bold">Train</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-[20px]">analytics</span>
                        <span className="text-[9px] font-bold">Analysis</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-[20px]">person</span>
                        <span className="text-[9px] font-bold">Profile</span>
                    </div>
                </nav>
            </footer>
        </div>
    );
};

export default GameTable;
