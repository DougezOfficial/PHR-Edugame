# Phishing Hunter v2.0 - Dokumentace k projektu

Phishing Hunter v2.0 je webová vzdělávací aplikace určená pro nácvik rozpoznávání phishingových e-mailů a smishingových SMS zpráv. Aplikace využívá retro terminálovou estetiku pro vnější ovládací rozhraní a dynamické UI pro simulaci reálných e-mailových a SMS klientů.

## Struktura projektových souborů

1. index.html - Hlavní kostra webové aplikace a struktura systémových obrazovek.
2. style.css - Stylizace aplikace v estetice Windows Terminal / DOS konzole s tmavým pozadím, zeleným textem a ostrými rámečky.
3. script.js - Herní logika, spravování stavů, asynchronní načítání dat a obsluha časovače.
4. messages.json - Databáze 60 scénářů (30 e-mailů a 30 SMS zpráv).
5. README.md - Tato dokumentace.

## Vizuální zpracování a UI Mockupy

Aplikace přísně odlišuje vnější ovládací prostředí od testovaných scénářů:

- Vnější trenažér: Využívá estetiku černé konzole (#000000 / #0d1117) s kontrastní zelenou barvou (#00ff66) a neproporcionálním písmem Courier New / Consolas.
- E-mailové scénáře: Vykreslují se do rozhraní poštovního klienta Microsoft Outlook s kompletní hlavičkou, složkami a tělem zprávy.
- SMS scénáře: Vykreslují se do rámečku mobilního telefonu se stavovou lištou a konverzační bublinou.

## Databáze scénářů (messages.json)

Všechna data zpráv jsou oddělena od logiky aplikace a načítají se asynchronně přes rozhraní Fetch API.

Každý objekt obsahuje:
- id: Unikátní identifikátor zprávy (1-60)
- type: "email" nebo "sms"
- sender: Odesílatel, adresa nebo telefonní číslo
- subject: Předmět e-mailu (u SMS nastaveno na null)
- text: Kompletní text zprávy
- isPhishing: Hodnota true pro podvodné zprávy, false pro legitimní
- explanation: Detailní bezpečnostní zdůvodnění s vyhodnocením varovných znaků

## Herní logika a bodovací systém

1. Herní módy: 
   - Kombinovaný mix (střídavý výběr e-mailů i SMS)
   - Pouze E-maily (testování na Outlook UI)
   - Pouze SMS zprávy (testování na Smartphone UI)

2. Časový limit:
   - Na každou zprávu je stanoven limit 20 sekund.
   - Rychlost odpovědi generuje časový bonus k základním 100 bodům.

3. Série (Streak):
   - Správné odpovědi za sebou zvyšují násobič skóre až na hodnotu x2.0.

4. Závěrečný protokol:
   - Celková úspěšnost v procentech
   - Zařazení hráče do bezpečnostní úrovně (1-4)
   - Přehled přehlédnutých podvodů vs. planých poplachů
   - Porovnání úspěšnosti na e-mailech a SMS zprávách

## Pokyny pro spuštění

Protože skript využívá asynchronní požadavek fetch('messages.json'), je nutné spouštět aplikaci v prostředí webového serveru (nikoliv přímým poklepáním na soubor přes protokol file://).

Lokální spuštění přes Python:
```bash
python -m http.server 8000