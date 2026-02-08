export const GAME_CONSTANTS = {
    LEVEL: {
        TITLE: "Level 12",
        SUBTITLE: "1k/2k • Ante 200",
    },
    POT: {
        LABEL: "POT",
        VALUE: "45,000",
    },
    HAND: {
        PREFIX: "Hand: ",
    },
    PLAYERS: {
        P1: {
            NAME: "Player 1",
            STACK: "50.0k",
            STATUS: "D",
            AVATAR: "https://lh3.googleusercontent.com/aida-public/AB6AXuBipuJjBu3sU4uMHqMciAtlcNfS6XwP90tNXrYhguvkP5kf4ZNDfGLvCqSpPR2opG8UAN05w94J8MS8x4bJOC1asbQAM2krJnLs13BOk0xV3rFL_2-G6BniMJY-SPv2lzDkDCbUs76QT0ZP8qhAEatdTi5u2oFEoS4-Vc7zrv1giO3NZ50lhKWOXbGryAbrt7wTAUEVNojVO3jZuqvLuj10Hv7eV_ona0GorpS2d69RZ5kDiR821P-Rz9cF1wF3Crx_mH8vC7MsYbA",
        },
        AGGRESSOR: {
            NAME: "Aggressor",
            STACK: "125k",
            ACTION: "BET 5k",
            AVATAR: "https://lh3.googleusercontent.com/aida-public/AB6AXuB7f9BUHCC_6Fk9PCQP1SNLBN4N0D-iyROhcH0E8Yz3x4HKrnypMELUInd0FIoSykROVXZof9ubF7UVKsM4Le_hmaH0vs0Nn6QG3hAuIhSExrLGJw_CRp0txx9qb4V7PV0HUEKgbwkCwKKDb8ddsBOxkb0yOV-s5pX4YBwFcpF2q73f-QlocaJMQyTFiMo3BhyHOv0jMAQVDhy9SIzb05OlZP-71qRD1TesUQt85PVrCcSbPMd3qM4qI4U1_nibJVjzC2ft1maALSI",
        },
        FOLDED: {
            STATUS: "FOLD",
            AVATAR: "https://lh3.googleusercontent.com/aida-public/AB6AXuANKRiAcy4E8LIq3FqAiW_5Q_cg-63wxuabxB5Y8s4pr0VRmfw45SQtAm9cXJkEqLCkOgR2UbVdoxZWP_ixDmGydAd6hWzpP__OZ11ANHfDxLVMbW--v-0edh7S4oVcnX66KyCJDfVxriRtOo6tnrxR62AhfKVLqMgnHwpxBAV4dKO3qLl61V6Jg5kKH4nYUOXzldJLNUErzYNoa1SnftdKP1lH0rvs_hiLBTXFe33eehYLXA18d2BvP-G5_dddLbsx1hgghYtQLbE",
        },
        CALLER: {
            NAME: "CALLER",
            STACK: "18k",
            AVATAR: "https://lh3.googleusercontent.com/aida-public/AB6AXuBVvnfU0fDO0T47_MA0FkNH3tL8VH97aD2BgxqtuZxYU_WUoudVJKzE-a2OPgbMpRDXSMl-wqWbK9EGvoRqobl5jCs_Lco_DpPW7Z7IW1Uzf4P3hWE3zOgR3ko2XgxAYtJURqeuBJpt8kpR8-2J-E7M7b2abdw7hBg_g_e5mfkTXS26VL7h2EKzGy1tCr5hGah8zgAAQR5eUixl6esL_RgQ-bYw1aMfQep461RO2th0mENuXpq2O8pz03beRQzbnFUmrrdiTROX8jo",
        },
        HERO: {
            NAME: "My Stack",
            STACK: "84,000",
            AVATAR: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHtrMpzqNowcmmUWxO7U6i2ZtzhHwJNpIv1bNuBYLTrknNyW7YxkgWlAmkhnpj7mq2gu7PTNwLkJgumRX27Jxq3r7pupCIirlSfhsogaQEEvfiagvrJEVitMFtpJA0MEjiKcKTvqR86S89ba3TDxPmuLmPviJ97L_kG9_pwOHF9N3TmnXcwBCnd0txsomql2xzrAVswOmcyT7-IfN7J0UusTvgUgmmy_C4bMvlVhFwotwuBSWWlAbb6VmK76n0WFsPwClNGKf4Pek",
        }
    },
    CONTROLS: {
        BET_DISPLAY: "5,000",
        FOLD_BUTTON: {
            LABEL: "FOLD",
        },
        CHECK_CALL_BUTTON: {
            LABEL: "CHECK / CALL",
            AMOUNT: "2,000",
        },
        RAISE_BUTTON: {
            LABEL: "RAISE",
            AMOUNT: "5,000",
        },
        SLIDER: {
            MIN: "0",
            MAX: "100",
            DEFAULT: "40",
        }
    }
} as const;

export const NAVIGATION_ITEMS = [
    {
        id: "deal",
        icon: "sports_esports",
        label: "Deal",
        action: "dealGame",
        active: true
    },
    {
        id: "train",
        icon: "school",
        label: "Train"
    },
    {
        id: "analysis",
        icon: "analytics",
        label: "Analysis"
    },
    {
        id: "profile",
        icon: "person",
        label: "Profile"
    }
] as const;
