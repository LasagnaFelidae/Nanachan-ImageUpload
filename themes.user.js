// ==UserScript==
// @name         Tintes pour Nanachan
// @version      1.0
// @icon         https://tabbygarf.club/favicon.ico
// @description  Changeur de tintes pour Nanachan
// @author       stay/TabbyGarf
// @match        https://nanachannel.moe/*
// @downloadURL  https://github.com/TabbyGarf/UserscriptsVillageCX/raw/refs/heads/main/themes-stay.user.js
// @updateURL    https://github.com/TabbyGarf/UserscriptsVillageCX/raw/refs/heads/main/themes-stay.user.js
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const themes = [
        {
            nom: "Default (Nanachan)",
        },
        {
            nom: "Écarlate",
            "--line-color": "#b31b1b",
            "--button-color": "#b31b1b",
            "--dark-button-color": "#8f1515",
            "--link-color": "#d96a6a",
        },
        {
            nom: "Orange",
            "--line-color": "#cc5500",
            "--button-color": "#cc5500",
            "--dark-button-color": "#a84300",
            "--link-color": "#ff8a3d",
        },
        {
            nom: "Or",
            "--line-color": "#b5a642",
            "--button-color": "#b5a642",
            "--dark-button-color": "#918533",
            "--link-color": "#d6cd7a",
        },
        {
            nom: "Forêt Verte",
            "--line-color": "#004225",
            "--button-color": "#004225",
            "--dark-button-color": "#00311b",
            "--link-color": "#2f8f6a",
        },
        {
            nom: "Taupe",
            "--line-color": "#a67b5b",
            "--button-color": "#a67b5b",
            "--dark-button-color": "#825d43",
            "--link-color": "#caa48a",
        },
        {
            nom: "Yotsuba",
            logo: "https://i.imgur.com/VbLCdyp.png",
            "--line-color": "#eeaa88",
            "--button-color": "#6a0005",
            "--dark-button-color": "#6a0005",
            "--link-color": "#0f0c5d",
            "--link-color-hover": "red",

            "--menu-btn-color": "#0f0c5d",
            "--menu-btn-color-hover": "red",

            "--text-color": "#6a0005",
            "--dropdown-text-color" : "#6a0005",
            "--button-text-color" : "#fff",

            "--input-background-color" : "#fff",
            "--preview-background-color" : "#fff",
            "--tool-color" : "#eeaa88",
            "--nana-background-color": "#feffee",
            "--container-color": "#ede0d6",

            "--username-color" : "#117743",
            "--ref-color": "#190080",
            "--op-badge-color" : "#190080",

            "--post-hover-color": "rgb(45, 45, 55)",
            "--post-date-color" : "black",
            "--post-ref-bg": "#feffee",
            "--post-ref-text": "#000",
            "--post-ref-author": "#117743",
            "--post-ref-border": "#ede0d6",

            "--tag-selected-bg": "#eeaa88",
            "--unread-notification" :"#a9d2f077",
            "--post-highlight" :"#a9d2f055",
            "--dropdown-menu-bg": "#feffee",
            "--dropdown-item-hover" : "#ede0d6",

            "--tag-selected-bg": "#a9d2f0aa",
            "--tag-background-color": "#feffee00",

            "--topic-color-1": "#feffee",
            "--topic-color-2": "#ede0d6",
            "--topic-title-color" :"#0f0c5d",
            "--topic-title-hover-color" : "red",
            "--list-color": "#eeaa88",

        },
        {
            nom: "Yotsuba Blue",
            logo: "https://i.imgur.com/VbLCdyp.png",
            "--line-color": "#9988ee",
            "--button-color": "#0f0c5d",
            "--dark-button-color": "#0f0c5d",
            "--link-color": "#0f0c5d",
            "--link-hover-color": "red",
            "--op-badge-color" : "#190080",

            "--menu-btn-color": "#0f0c5d",
            "--menu-btn-color-hover": "red",

            "--text-color": "#000",
            "--dropdown-text-color" : "#000",
            "--button-text-color" : "#ffffff",

            "--input-background-color" : "#fff",
            "--preview-background-color" : "#fff",
            "--tool-color" : "#9988ee",
            "--nana-background-color": "#eef2ff",
            "--container-color": "#d6daf0",

            "--dropdown-menu-bg": "#eef2ff",
            "--unread-notification" :"#a9d2f077",
            "--post-highlight" :"#a9d2f055",
            "--dropdown-item-hover" : "#d6daf0",

            "--username-color" : "#117743",
            "--post-hover-color": "rgb(45, 45, 55)",
            "--post-date-color" : "black",
            "--post-ref-bg": "#eef2ff",
            "--post-ref-text": "#000",
            "--post-ref-author": "#117743",
            "--post-ref-border": "#d6daf0",

            "--tag-selected-bg": "#a9d2f0aa",
            "--tag-background-color": "#9988ee00",

            "--topic-color-1": "#eef2ff",
            "--topic-color-2": "#d6daf0",
            "--topic-title-color" :"#0f0c5d",
            "--topic-title-hover-color" : "red",
            "--list-color": "#9988ee",

        },
        {
            nom: "Lemon (Nanachan)",
            "--container-color": "rgb(30, 30, 35)",
            "--nana-background-color": "rgb(18, 18, 22)",
            "--line-color": "rgb(255, 220, 0)",
            "--dark-button-color": "rgb(180, 155, 0)",
            "--button-color": "rgb(255, 220, 0)",
            "--input-background-color": "rgb(35, 35, 42)",
            "--text-color": "rgb(230, 230, 235)",
            "--tool-color": "rgb(40, 40, 48)",
            "--preview-background-color": "rgb(45, 45, 55)",
            "--topic-color-1": "rgb(32, 32, 38)",
            "--topic-color-2": "rgb(40, 40, 48)",
            "--list-color": "rgb(45, 45, 55)",
            "--button-text-color": "rgb(20, 20, 25)",
            "--topic-hover-color": "rgb(255, 220, 0)",
            "--link-color": "rgb(230, 200, 80)",
            "--shadow-h": "50",
            "--shadow-s": "95%",
            "--shadow-l": "45%",
            "--op-badge-color": "white",
            "--tag-selected-bg": "rgb(100, 85, 20)",
            "--post-hover-color": "rgb(45, 45, 55)",
            "--post-ref-bg": "rgb(35, 35, 42)",
            "--post-ref-text": "rgb(200, 200, 210)",
            "--post-ref-author": "rgb(230, 230, 235)",
            "--post-ref-border": "rgb(60, 60, 70)",
            "--menu-btn-color": "#ffffff",
            "--background-color": "rgb(22, 22, 28)",
            "--border-color": "rgb(50, 50, 60)",
            "--hover-color": "rgb(45, 45, 55)",
            "--icon-btn-hover-color": "rgb(180, 155, 0)",
        },
    ];

    const styleEl = document.createElement('style');
    styleEl.textContent = `
        a {
            color: var(--link-color);
            text-decoration: underline;
        }
        .notification-item, .numero, .post-ref, .post-ref-numero {
            color: var(--link-color) !important;
            text-decoration: underline !important;
        }
        .notification-item:hover, .numero:hover, .post-ref:hover, .post-ref-numero:hover {
            color: var(--link-color-hover) !important;
            text-decoration: underline !important;
        }

        a:hover, .numero:hover, .post-ref:hover, .post-ref-numero:hover {
            color: var(--link-hover-color);
            text-decoration: underline;
        }
    `;
    styleEl.id = 'userscript-theme-style';
    document.head.appendChild(styleEl);

    const button = document.createElement('button');
    button.textContent = '🎨';

    Object.assign(button.style, {
        position: 'fixed',
        bottom: '10px',
        left: '10px',
        zIndex: 9999,
        padding: '10px',
        borderRadius: '8px',
        background: 'var(--button-color)',
        color: '#fff',
        border: 'none',
        cursor: 'pointer',
        fontFamily: 'sans-serif'
    });

    document.body.appendChild(button);

    let curThemeTint_tby = parseInt(localStorage.getItem('curThemeTint_tby')) || 0;

    const updateLogo = (theme) => {
        const logo = document.querySelector('.logo');
        if (!logo) return;

        if (!logo.dataset.originalSrc) {
            logo.dataset.originalSrc = logo.src;
        }

        if (theme.logo) {
            if (logo.src !== theme.logo) {
                logo.crossOrigin = "anonymous";
                logo.src = theme.logo;
            }
        } else {
            logo.src = logo.dataset.originalSrc;
        }
    };

    const applyTheme = (index) => {
        const theme = themes[index];

        localStorage.setItem('curThemeTint_tby', index);

        // liste des vars changées pr pouvoir les cleans plus tard
        const vars = [
            "--container-color",
            "--nana-background-color",
            "--line-color",
            "--dark-button-color",
            "--button-color",
            "--input-background-color",
            "--text-color",
            "--tool-color",
            "--preview-background-color",
            "--topic-color-1",
            "--topic-color-2",
            "--list-color",
            "--button-text-color",
            "--topic-hover-color",
            "--link-color",
            "--link-hover-color",
            "--shadow-h",
            "--shadow-s",
            "--shadow-l",
            "--op-badge-color",
            "--tag-selected-bg",
            "--post-hover-color",
            "--post-date-color",
            "--post-ref-bg",
            "--post-ref-text",
            "--post-ref-author",
            "--post-ref-border",
            "--menu-btn-color",
            "--background-color",
            "--border-color",
            "--hover-color",
            "--icon-btn-hover-color",
            "--username-color",
            "--topic-title-color",
            "--topic-title-hover-color",
            "--unred-notification",
            "--dropdown-item-hover",
            "--container-color",
            "--post-highlight",
        ];
        for (const v of vars) {
            document.documentElement.style.removeProperty(v);
        }

        updateLogo(theme);

        for (const [key, value] of Object.entries(theme)) {
            if (key !== "nom") {
                document.documentElement.style.setProperty(key, value);
            }
        }

        console.log(`Theme appliqué: ${theme.nom}`);
    };

    applyTheme(curThemeTint_tby);

    button.addEventListener('click', () => {
        curThemeTint_tby = (curThemeTint_tby + 1) % themes.length;
        applyTheme(curThemeTint_tby);
    });
})();
