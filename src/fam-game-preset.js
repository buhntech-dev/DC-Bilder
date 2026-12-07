// Additive Discord layout for a Roblox family roleplay game.
// Existing channels and roles are never deleted by /fam game.
function ch(name, topic = "", privateToRoles = [], type = "text", verify = false) {
  return { name, topic, privateToRoles, type, verify };
}
function cat(name, channels) { return { name, channels }; }

function createFamGamePreset() {
  const roles = [
    { name: "Owner", color: "#F1C40F", hoist: true },
    { name: "Administrator", color: "#E74C3C", hoist: true },
    { name: "Moderator", color: "#3498DB", hoist: true },
    { name: "Supporter", color: "#1ABC9C", hoist: true },
    { name: "VIP", color: "#9B59B6", hoist: true },
    { name: "Premium", color: "#E67E22", hoist: true },
    { name: "Spieler", color: "#2ECC71", hoist: false },
    { name: "Bots", color: "#5865F2", hoist: false }
  ];
  const staff = ["Owner", "Administrator", "Moderator", "Supporter"];
  const admins = ["Owner", "Administrator"];
  return {
    serverName: "Fam Game • Roblox Family Roleplay",
    summary: "Discord-Community für ein Roblox-Familienspiel. Der Aufbau ist additiv: Bestehende Kanäle und Rollen werden nicht gelöscht oder überschrieben.",
    roles,
    categories: [
      cat("📢 INFORMATIONEN", [
        ch("👋・willkommen", "Willkommen in der Fam-Game-Community"),
        ch("📜・regeln", "Regeln und Community-Richtlinien"),
        ch("📢・ankündigungen", "Offizielle Projektankündigungen"),
        ch("🆕・spiel-updates", "Neue Spielversionen und Patchnotes"),
        ch("📡・server-status", "Roblox-Spielstatus und Verfügbarkeit")
      ]),
      cat("👨‍👩‍👧‍👦 COMMUNITY", [
        ch("💬・chat", "Allgemeiner Community-Chat"),
        ch("📸・bilder-und-videos", "Screenshots und Clips aus dem Spiel"),
        ch("❓・fragen-und-antworten", "Fragen rund um Fam Game"),
        ch("💡・ideen-und-vorschläge", "Ideen und Abstimmungen")
      ]),
      cat("🏡 ROBLOX-SPIEL", [
        ch("📰・spiel-news", "Neuigkeiten aus dem Roblox-Spiel"),
        ch("🐞・bug-meldungen", "Fehler und technische Probleme melden"),
        ch("🔎・spieler-suche", "Mitspieler und Familien finden"),
        ch("🏠・familien-und-jobs", "Familien, Berufe und Rollenspiel")
      ]),
      cat("🎫 SUPPORT", [
        ch("🎫・tickets", "Support-Tickets eröffnen"),
        ch("🛠️・spiel-probleme", "Hilfe bei Problemen im Spiel"),
        ch("🔐・account-hilfe", "Hilfe bei Roblox-/Discord-Verknüpfungen")
      ]),
      cat("👑 TEAM", [
        ch("💬・team-chat", "Interner Teamchat", staff),
        ch("🛡️・moderation", "Moderation und Fallbearbeitung", staff),
        ch("🤖・bot-logs", "Bot- und Systemprotokolle", admins),
        ch("🧾・update-logs", "Automatische Deployment- und Updateprotokolle", admins)
      ]),
      cat("🔊 SPRACHKANÄLE", [
        ch("🔊・Lobby", "Offener Sprachkanal", [], "voice"),
        ch("👨‍👩‍👧‍👦・Familien-Runde", "Familien-Rollenspiel", [], "voice"),
        ch("👑・Team-Besprechung", "Interne Teambesprechung", staff, "voice")
      ])
    ]
  };
}

module.exports = { createFamGamePreset };
