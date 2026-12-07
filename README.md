# DC-Bilder – Discord-Bot & Control Center

Der eigentliche Discord-Bot inklusive Slash-Befehlen, Support-Voice, Ticket-/Bewerbungs-/Whitelist-Systemen, Minecraft-Status, Backups, Moderation, Vorlagen und Discord-OAuth-Control-Center.

## Bot-Hosting.net (statt Railway)

Dieses Repository ist für den direkten Betrieb auf Bot-Hosting vorbereitet.

### Deployment-Einstellungen
- GitHub-Repository: `buhntech-dev/DC-Bilder`
- Branch: `main`
- Node.js: `26.x` (siehe `.node-version`)
- Installieren: `npm install --no-fund --no-audit`
- Startdatei: `index.js`
- Startbefehl: `node index.js` (Bot-Hosting-Standard)
- Alternativ lokal: `npm start`
- HTTP-Port: `process.env.PORT` (wird vom Dashboard-Webserver verwendet)

Die Datei `index.js` im Repository-Root ist der Bot-Hosting-Einstiegspunkt und startet `src/index.js`. Die vorhandenen npm-Skripte bleiben erhalten.

### Benötigte Variablen im Bot-Hosting-Panel

Lege diese Variablen unter **Variables / Environment** an:

- `DISCORD_TOKEN`: Bot-Token aus dem Discord Developer Portal
- `CLIENT_ID`: Application ID
- `OWNER_ID`: Discord-Benutzer-ID des Bot-Besitzers
- `GUILD_ID`: Discord-Server-ID für Slash-Befehle
- `DISCORD_CLIENT_SECRET`: OAuth2 Client Secret (für das Web-Dashboard)
- `PUBLIC_BASE_URL`: öffentliche HTTPS-Adresse des Bot-Hosting-Deployments, ohne Slash am Ende
- `ENABLE_GUILD_MEMBERS=true`: nur wenn der Server Members Intent im Developer Portal aktiviert ist
- optional `MINECRAFT_ADDRESS`: Minecraft-Serveradresse (Standard: `Communety.aternos.me:18884`)
- optional `SUPPORT_VOICE_CHANNEL_ID`, `SUPPORT_WAITING_CHANNEL_ID`, `SUPPORT_NOTIFY_CHANNEL_ID`, `SUPPORT_ROLE_ID`
- optional `RCON_HOST`, `RCON_PORT`, `RCON_PASSWORD` für Minecraft-RCON
- optional `DISCORD_INVITE_URL`

**OAuth2:** Trage im Discord Developer Portal unter OAuth2 Redirects exakt
`https://DEINE-BOT-HOSTING-DOMAIN/auth/callback` ein. Die Domain muss auf dieses Deployment zeigen.

### Slash-Befehle registrieren
Nach dem Eintragen von `DISCORD_TOKEN`, `CLIENT_ID` und `GUILD_ID` einmalig in der Bot-Hosting-Konsole ausführen:

```bash
npm run register
```

Danach den Bot starten bzw. neu starten. Für spätere Command-Änderungen den Registrierungsbefehl erneut ausführen.

### Dateien und Backups
Wenn du persistente Konfigurationsdateien benötigst, binde im Bot-Hosting-Panel ein dauerhaftes Volume ein und setze `DATA_DIR` auf dessen Mount-Pfad. Ohne persistenten Speicher können lokale Dateien nach einer Neuinstallation oder Container-Neuerstellung verloren gehen. Discord-Backups, die als Nachrichtenanhänge im Backup-Kanal gespeichert werden, bleiben in Discord.

## Funktionen
- `/minecraft`, `/profimine`, `/build`, `/plan`, `/website`, `/dashboard`
- Discord-OAuth-Control-Center mit Serverübersicht und Verwaltung
- Rollen-, Kanal- und Mitgliederverwaltung, Moderation, Audit-Log und Bannliste
- Support-/Ticket-, Bewerbungs- und Whitelist-Panels
- automatische Begrüßungen und Fraktionsverwaltung
- Support-Warteraum und Voice-Verbindung mit Signalton
- Minecraft-Status und wöchentliche Backups
- Feuerwehr-, Minecraft-, ProfiMine-, Roblox-Feuerwehr- und weitere Vorlagen
- `/abbrechen` als Owner-Not-Aus für laufende Serveraufbauten

## Lokal starten
```bash
npm install
npm run register
npm start
```

## Prüfen
```bash
npm run check
```

## Sicherheit
- Niemals echte Tokens, Client Secrets oder RCON-Passwörter committen.
- Wenn ein Token versehentlich veröffentlicht wurde, sofort im jeweiligen Portal zurücksetzen.
- Die Bot-Rolle muss über allen Rollen stehen, die der Bot verwalten soll.
- Der Bot kann nur Server verwalten, zu denen er eingeladen wurde und auf denen er ausreichende Berechtigungen besitzt.

## Roblox Fam Game – `/fam game`

Der Bot enthält einen eigenen Serveraufbau für das Roblox-Familienspiel. Im Discord-Server den Slash-Befehl `/fam game` auswählen, die Vorschau prüfen und erst danach **Server jetzt erstellen** bestätigen.

Der Aufbau enthält die angeforderten Kategorien und Kanäle:
- 📢 Informationen: Willkommen, Regeln, Ankündigungen, Spiel-Updates, Server-Status
- 👨‍👩‍👧‍👦 Community: Chat, Bilder/Videos, Fragen, Ideen
- 🏡 Roblox-Spiel: News, Bugs, Spielersuche, Familien und Jobs
- 🎫 Support: Tickets, Spiel-Probleme, Account-Hilfe
- 👑 Team: Team-Chat, Moderation, Bot-Logs, Update-Logs
- 🔊 Lobby, Familien-Runde und Team-Besprechung

Rollen: Owner, Administrator, Moderator, Supporter, VIP, Premium, Spieler und Bots.

**Sicherheitsverhalten:** `/fam game` ist nur für den konfigurierten Bot-Owner bzw. den Discord-Serverinhaber verfügbar. Es wird additiv aufgebaut und löscht keine vorhandenen Kanäle oder Rollen. Die Bot-Rolle benötigt mindestens Rollen verwalten, Kanäle verwalten und Nachrichten senden. Der Bot muss in der Rollenliste über den Rollen stehen, die er verwalten soll.

**Wichtig zum Roblox-Link:** Der Serveraufbau allein verbindet noch keine Roblox-Konten und liest auch keine privaten Roblox-Spielerdaten aus. Dafür muss im Roblox-Spiel ein serverseitiges HTTPS-Bridge-Script mit einem geheimen API-Schlüssel eingerichtet werden. Geheimnisse gehören ausschließlich in die Bot-Hosting-Variablen, nicht in GitHub. Eine Website-Verbindung und GitHub-Deployment-Automation sind separate Integrationen und werden durch `/fam game` nicht automatisch eingerichtet.
