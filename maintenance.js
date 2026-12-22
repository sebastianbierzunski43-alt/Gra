
(function () {
    "use strict";

    const SUPABASE_URL = "https://biebvshyyxkwemoyfaus.supabase.co";
    const SUPABASE_KEY = "sb_publishable_9XgSgcs-O_lyPAlqjZKYgA_xod3Ec5_";

    const GAME_ID = "brawl-arena";
    const CHECK_INTERVAL = 10000;

    let overlay = null;
    let lastState = "";

    function createOverlay() {
        if (overlay) return;

        const style = document.createElement("style");
        style.textContent = `
            #quorek-maintenance {
                position: fixed;
                inset: 0;
                z-index: 2147483647;
                display: none;
                align-items: center;
                justify-content: center;
                flex-direction: column;
                padding: 25px;
                background:
                    radial-gradient(circle at 50% 30%, #302078, #100923 75%);
                color: white;
                text-align: center;
                font-family: Arial, sans-serif;
            }

            #quorek-maintenance h1 {
                color: #ffd93b;
                font-size: clamp(30px, 7vw, 58px);
                margin: 0 0 20px;
                text-shadow: 3px 4px #14102b;
            }

            #quorek-maintenance p {
                font-size: clamp(16px, 3vw, 23px);
                max-width: 650px;
                line-height: 1.5;
            }

            #quorek-maintenance small {
                opacity: .65;
                margin-top: 25px;
            }
        `;

        document.head.appendChild(style);

        overlay = document.createElement("div");
        overlay.id = "quorek-maintenance";
        overlay.innerHTML = `
            <h1>🔧 KONSERWACJA</h1>
            <p id="quorek-maintenance-message"></p>
            <small>QUOREK • BRAWL ARENA</small>
        `;

        document.documentElement.appendChild(overlay);
    }

    function showMaintenance(message) {
        createOverlay();

        document.getElementById(
            "quorek-maintenance-message"
        ).textContent = message;

        overlay.style.display = "flex";
        document.body.style.overflow = "hidden";
    }

    function hideMaintenance() {
        if (overlay) {
            overlay.style.display = "none";
        }

        document.body.style.overflow = "";
    }

    async function checkMaintenance() {
        try {
            const response = await fetch(
                SUPABASE_URL +
                "/rest/v1/maintenance_status" +
                "?select=target_type,target_id,enabled,message",
                {
                    headers: {
                        apikey: SUPABASE_KEY,
                        Authorization: "Bearer " + SUPABASE_KEY
                    },
                    cache: "no-store"
                }
            );

            if (!response.ok) {
                throw new Error("Supabase HTTP " + response.status);
            }

            const rows = await response.json();

            const global = rows.find(row =>
                row.target_type === "global" &&
                row.enabled === true
            );

            const game = rows.find(row =>
                row.target_type === "game" &&
                row.target_id === GAME_ID &&
                row.enabled === true
            );

            const active = global || game;

            if (active) {
                const state = active.target_type + ":" + active.message;

                showMaintenance(active.message);

                if (state !== lastState) {
                    console.log("QUOREK MAINTENANCE ON:", state);
                    lastState = state;
                }
            } else {
                if (lastState) {
                    console.log("QUOREK MAINTENANCE OFF");
                }

                lastState = "";
                hideMaintenance();
            }
        } catch (error) {
            console.error("MAINTENANCE CHECK ERROR:", error);
        }
    }

    createOverlay();
    checkMaintenance();

    setInterval(checkMaintenance, CHECK_INTERVAL);

})();
