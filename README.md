# PHR-Edugame

# Phishing Hunter – Kyberbezpečnostní trenažér

**Phishing Hunter** je interaktivní vzdělávací webová hra navržená v čistém HTML5, CSS3 a moderním JavaScriptu (ES6+). Hra pomáhá uživatelům rozvíjet kritické myšlení a schopnost rozpoznat podvodné e-maily (phishing) a podvodné SMS zprávy (smishing).

---

## 🎯 Záměr a cíl hry

V dnešní době tvoří sociální inženýrství přes 90 % všech kybernetických útoků. Útočníci neustále zdokonalují své techniky a napodobují vizuální styl známých institucí.

**Cíl projektu:**
- **Praktický nácvik:** Poskytnout hráčům realistické prostředí bez rizika pro otestování jejich reálných reakcí.
- **Rozpoznání varovných signálů:** Naučit hráče automaticky identifikovat podezřelé domény, časový nátlak, nebezpečné dvojité přípony souborů a podvržené odkazy.
- **Zvýšení povědomí o smishingu:** Ukázat, že SMS zprávy zneužívající identitu České pošty, bank nebo příbuzných ("Ahoj mami") představují stejně vážnou hrozbu jako e-maily.

---

## 🎮 Herní koncept a zábavná forma

Phishing Hunter kombinuje principy edutainmentu s prvky gamifikace:

1. **3 Herní módy v Hlavním menu:**
   - ✉️ **Pouze E-maily:** Testování podvodných e-mailů v prostředí Microsoft Outlook.
   - 💬 **Pouze SMS zprávy:** Testování smishingu v prostředí Smartphone mockupu.
   - 🔀 **Kombinovaný mix:** Dynamické střídání Outlooku a Smartphonu podle typu zprávy.

2. **Dynamické UI Mockupy:**
   - E-maily se zobrazují ve věrném rozhraní poštovního klienta (Outlook) včetně postranní lišty složek, detailu odesílatele a formátovaného těla zprávy.
   - SMS zprávy se zobrazují v mockupu chytrého telefonu se stavovou lištou, konverzační bublinou a mobilním layoutem.

3. **Časový tlak a dynamika:**
   - Na každou zprávu má hráč **20 sekund**. Časový limit simuluje reálný stres, ve kterém lidé nejčastěji dělají chyby.

4. **Bodování a Série (Combo Multiplier):**
   - **Základní bodování:** 100 bodů za správné rozhodnutí.
   - **Rychlostní bonus:** +5 bodů za každou ušetřenou sekundu.
   - **Série v řadě:** Každá správná odpověď zvyšuje násobič skóre o +0.2 (až do maxima ×2.0).

5. **Okamžitá vizuální zpětná vazba:**
   - Po odpovědi se v zprávě **červeně zvýrazní podezřelé pasáže** a pod ní se zobrazí detailní bezpečnostní rozbor vysvětlující, proč se jedná (nebo nejedná) o podvod.

---

## 📊 Metodika měření pokroku a vědomostí

Hra provádí komplexní vyhodnocení na základě 20 náhodně vylosovaných scénářů z databáze 40 reálných případů:

- **Procentuální úspěšnost (Znalostní úroveň):**
  - 🥇 **90–100 % (Expert):** Vynikající postřeh, odolnost vůči pokročilým útokům.
  - 🥈 **70–89 % (Pokročilý):** Dobré základy, občasné přehlédnutí detailu.
  - 🥉 **50–69 % (Učeň):** Průměrný výkon, zranitelnost vůči nátlaku.
  - ⚠️ **Pod 50 % (Začátečník):** Vysoké riziko naletění podvodníkům.

- **Detailní metriky v závěrečném přehledu:**
  - **Přehlédnuté podvody (Nejbezpečnější chyba):** Podvodná zpráva označená jako bezpečná.
  - **Plané poplachy:** Legitimní zpráva označená jako podvod (přehnaná podezíravost).
  - **Rozpad výkonu podle komunikace:** Samostatný ukazatel úspěšnosti pro E-maily vs. SMS zprávy.
  - **Personalizovaná doporučení:** Hra analyzuje nejčastější typy chyb a generuje konkrétní bezpečnostní rady pro zlepšení.

---
