/* Quorek Launcher account-link confirmation.
   Reads only the approved local progress keys. Does not import, delete, or overwrite saves. */
(() => {
  "use strict";
  if (window.__brawlAccountLink96) return;
  window.__brawlAccountLink96 = true;

  const params = new URLSearchParams(location.search);
  const code = params.get("linkCode") || params.get("code");
  if (!code) return;

  const API = "https://yrgtufmvihgpjrfgtdyb.supabase.co/functions/v1/quick-api";
  const ALLOWED = [
    "brawlArenaSave1",
    "brawlArenaSave2",
    "brawlFriends1",
    "brawlBoxes1",
    "brawlXmasPass1",
    "brawlAch1",
    "brawlQuests1"
  ];

  const readSave = () => {
    const playerData = {};
    for (const key of ALLOWED) {
      const raw = localStorage.getItem(key);
      if (raw === null) continue;
      try {
        playerData[key] = JSON.parse(raw);
      } catch {
        throw new Error("Zapis " + key + " ma nieprawidłowy format.");
      }
    }
    const account = playerData.brawlFriends1;
    if (!account || typeof account.id !== "string" || !/^[A-Z0-9]{4,12}$/.test(account.id)) {
      throw new Error("Nie znaleziono prawidłowego ID konta Brawl Arena w tej przeglądarce.");
    }
    return playerData;
  };

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[c]);

  const showDialog = (playerData) => {
    const old = document.getElementById("brawl-link-confirm-96");
    if (old) old.remove();

    const save1 = playerData.brawlArenaSave1 || {};
    const save2 = playerData.brawlArenaSave2 || {};
    const pass = playerData.brawlXmasPass1 || {};
    const account = playerData.brawlFriends1 || {};
    const trophies = Number(save1.tr) || 0;
    const matches = Number(save1.m) || 0;
    const wins = Number(save1.w) || 0;
    const coins = Number(save2.coins) || 0;
    const points = Number(pass.pts) || 0;

    const overlay = document.createElement("div");
    overlay.id = "brawl-link-confirm-96";
    overlay.style.cssText = "position:fixed;inset:0;z-index:2147483646;background:#09051dcc;display:flex;align-items:center;justify-content:center;padding:18px;font-family:Arial,sans-serif;color:white";
    overlay.innerHTML = `
      <section style="width:min(440px,100%);background:linear-gradient(145deg,#392078,#17103b);border:3px solid #ffd93b;border-radius:18px;padding:22px;box-shadow:0 12px 50px #000b">
        <h2 style="margin:0 0 8px;color:#ffd93b;text-align:center">POŁĄCZ KONTO</h2>
        <p style="text-align:center;margin:0 0 18px">Czy to Twoje konto Brawl Arena?</p>
        <div style="background:#100b2c;border-radius:12px;padding:14px;line-height:1.8">
          <div><b>Nick:</b> ${esc(account.name || "Nieznany")}</div>
          <div><b>ID:</b> ${esc(account.id)}</div>
          <div><b>Pucharki:</b> ${trophies}</div>
          <div><b>Monety:</b> ${coins}</div>
          <div><b>Punkty karnetu:</b> ${points}</div>
          <div><b>Mecze:</b> ${matches}</div>
          <div><b>Wygrane:</b> ${wins}</div>
        </div>
        <p style="font-size:12px;opacity:.8;line-height:1.45">Przesłane zostaną wyłącznie dane postępu z tej przeglądarki. Ten krok nie usuwa ani nie nadpisuje lokalnego zapisu.</p>
        <div style="display:flex;gap:10px">
          <button id="brawl-link-cancel-96" style="flex:1;padding:12px;border:0;border-radius:10px;background:#777;color:white;font-weight:bold">Anuluj</button>
          <button id="brawl-link-ok-96" style="flex:1;padding:12px;border:0;border-radius:10px;background:#39bd52;color:white;font-weight:bold">Potwierdzam</button>
        </div>
        <div id="brawl-link-status-96" role="status" style="margin-top:12px;text-align:center;font-size:13px"></div>
      </section>`;
    document.body.appendChild(overlay);

    const status = overlay.querySelector("#brawl-link-status-96");
    overlay.querySelector("#brawl-link-cancel-96").onclick = () => overlay.remove();
    overlay.querySelector("#brawl-link-ok-96").onclick = async () => {
      const button = overlay.querySelector("#brawl-link-ok-96");
      button.disabled = true;
      button.textContent = "Łączenie…";
      status.textContent = "Wysyłanie potwierdzenia…";
      try {
        const response = await fetch(API, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "confirm_link", code, playerData })
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.error) {
          throw new Error(result.error || result.message || ("Błąd serwera: " + response.status));
        }
        status.textContent = "Potwierdzenie przyjęte. Wróć teraz do Quorek Launchera.";
        button.textContent = "Połączono";
        button.style.background = "#267b39";
      } catch (error) {
        status.textContent = error.message || "Nie udało się połączyć konta.";
        button.disabled = false;
        button.textContent = "Spróbuj ponownie";
      }
    };
  };

  try {
    showDialog(readSave());
  } catch (error) {
    const msg = document.createElement("div");
    msg.style.cssText = "position:fixed;z-index:2147483647;left:12px;right:12px;bottom:12px;padding:14px;background:#8b2020;color:white;border:2px solid white;border-radius:10px;font:14px Arial";
    msg.textContent = "Nie można połączyć konta: " + (error.message || "błąd odczytu zapisu");
    document.body.appendChild(msg);
  }
})();
