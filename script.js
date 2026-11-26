/* =====================================================================
   Phishing Hunter – JavaScript Game Logic
   40 complete scenarios (20 emails, 20 SMS), 3 game modes.
   ===================================================================== */

const SCENARIOS = [
  // --- E-MAILY (20 SCÉNÁŘŮ) ---
  {
    id: "email-01",
    type: "email",
    sender: "Banka Online <bezpecnost@banka-overeni.top>",
    subject: "Upozornění: Váš účet bude za 24 hodin zablokován",
    text: "Vážený zákazníku,\n\nzaznamenali jsme podezřelou aktivitu na vašem bankovním účtu. [[Ověřte své přihlašovací údaje do 24 hodin]], jinak bude váš účet [[natrvalo zablokován]].\n\nPřihlaste se zde: [[https://banka-overeni.top/login]]\n\nS pozdravem,\nTým zákaznické bezpečnosti",
    isPhishing: true,
    explanation: "Klasický phishingový e-mail vyvolávající strach a časový tlak. Odesílatelská doména 'banka-overeni.top' nepatří žádné oficiální bance. Banka nikdy neposílá odkazy na přihlášení s hrozbou blokace účtu."
  },
  {
    id: "email-02",
    type: "email",
    sender: "Zásilkovna <info@zasilkovna.cz>",
    subject: "Potvrzení o převzetí zásilky do přepravy",
    text: "Dobrý den,\n\nvaše zásilka z obchodu Elektro-Eshop byla předána do přepravy. Stav doručení můžete sledovat v naší oficiální mobilní aplikaci nebo na webu zasilkovna.cz po zadání trasovacího čísla Z74920148.\n\nDěkujeme, že využíváte naše služby.",
    isPhishing: false,
    explanation: "Legitimní informační e-mail od Zásilkovny. Odesílatelská doména zasilkovna.cz je pravá, e-mail nevyžaduje zadávání žádných heslem chráněných údajů ani platbu a navazuje na vaši objednávku."
  },
  {
    id: "email-03",
    type: "email",
    sender: "IT Helpdesk <podpora@firma.cz.helpdesk-portal.com>",
    subject: "Povinná změna vypršeného hesla pro doménový účet",
    text: "Ahoj,\n\nplatnost tvého firemního hesla vyprší dnes v 17:00. [[Klikni na odkaz a nastav si nové heslo]], abys neztratil přístup k e-mailu:\n[[https://helpdesk-portal.com/reset-password]]\n\nIT oddělení",
    isPhishing: true,
    explanation: "Trik se změnou subdomény. Adresa vyhlíží jako firma.cz, ale skutečná doména je 'helpdesk-portal.com'. Interní IT oddělení vás nikdy nepřesměruje na externí doménu pro zadání hesla."
  },
  {
    id: "email-04",
    type: "email",
    sender: "Finanční správa ČR <vraceni-dane@financni-urad.info>",
    subject: "Máte nárok na přeplatek na dani ve výši 4 812 Kč",
    text: "Vážený poplatníku,\n\nna základě ročního zúčtování vám byl schválen přeplatek na dani. Pro automatické vyplacení částky [[vyplňte údaje o vaší platební kartě (číslo, expiraci a CVV kód)]] na našem portálu:\n[[https://financni-urad.info/vratka]]",
    isPhishing: true,
    explanation: "Finanční úřad nikdy nevyplácí přeplatky na platební kartu a nepožaduje CVV kód! Oficiální doména státní správy je fs.mfcr.cz, nikoliv neznámá doména .info."
  },
  {
    id: "email-05",
    type: "email",
    sender: "Google Security <no-reply@accounts.google.com>",
    subject: "Bezpečnostní upozornění: Nové přihlášení k účtu",
    text: "Dobrý den,\n\nzaznamenali jsme nové přihlášení k vašemu Google účtu z zařízení Windows v Praze.\n\nPokud jste to byli vy, můžete tuto zprávu ignorovat. Pokud ne, zkontrolujte neprodleně zabezpečení účtu ručním přihlášením na adrese myaccount.google.com.",
    isPhishing: false,
    explanation: "Oficiální bezpečnostní notifikace od Googlu. Pochází z ověřené domény accounts.google.com, neobsahuje žádné podezřelé odkazy a doporučuje ruční přihlášení na známém portálu."
  },
  {
    id: "email-06",
    type: "email",
    sender: "Fakturace <faktury@dodavatel-stavebnin.cz>",
    subject: "Faktura č. 2026-0814 k úhradě",
    text: "Dobrý den,\n\nv příloze zasíláme fakturu za odebraný materiál. Prosíme o její úhradu do konce týdne.\n\nPříloha: [[Faktura_2026_0814.pdf.exe]]\n\nS pozdravem,\nJana Procházková",
    isPhishing: true,
    explanation: "Nebezpečná dvojitá přípona souboru! Soubor se tváří jako PDF dokument, ale končí na .exe, což je spustitelný soubor obsahující škodlivý kód (malware/ransomware)."
  },
  {
    id: "email-07",
    type: "email",
    sender: "Karel Dvořák <karel.dvorak@tvoje-firma.cz>",
    subject: "Podklady ke včerejší poradě",
    text: "Ahoj,\n\nposílám slíbené podklady ze včerejšího jednání týmu. Zápis i s úkoly najdeš v přiloženém Word dokumentu (Zapis_porada_12_10.docx).\n\nKdyby bylo cokoliv nejasné, dej mi vědět.\nKarel",
    isPhishing: false,
    explanation: "Legitimní interní zpráva od spolehlivého kolegy ze správné firemní domény. Příloha je běžný dokument .docx a zpráva navazuje na reálný kontext bez nátlaku."
  },
  {
    id: "email-08",
    type: "email",
    sender: "Zákaznická soutěž <vyhra@odmeny-zakaznik.xyz>",
    subject: "Gratulujeme! Vyhráli jste nová sluchátka Apple AirPods",
    text: "Vážený uživateli,\n\nbyl jste náhodně vybrán jako [[dnešní šťastný výherce]]! Pro vyzvednutí výhry stačí zodpovědět 3 dotazy a zaplatit poštovné 19 Kč [[do 10 minut]]:\n[[https://bit.ly/3xYzAward]]",
    isPhishing: true,
    explanation: "Klasický podvod s neexistující výhrou. Využívá zkrácený odkaz bit.ly k zakrytí podvodného webu, vyžaduje poplatek a tlačí na nepřiměřený časový limit."
  },
  {
    id: "email-09",
    type: "email",
    sender: "Microsoft Teams <no-reply@teams-microsoft.support>",
    subject: "Máte 2 nezobrazené zprávy v kanálu Projekty",
    text: "Vaši kolegové vám poslali nové zprávy v aplikaci Teams.\n\n[[Zobrazit zprávy v Teams]]\n\n(Pro zobrazení budete vyzváni k přihlášení vaším Microsoft 365 účtem.)",
    isPhishing: true,
    explanation: "Falešný e-mail předstírající službu Teams. Doména 'teams-microsoft.support' nepatří Microsoftu (ten používá microsoft.com). Cílem je ukrást vaše přihlašovací údaje."
  },
  {
    id: "email-10",
    type: "email",
    sender: "Alza.cz <potvrzeni@alza.cz>",
    subject: "Potvrzení objednávky č. 49102934",
    text: "Vážený zákazníku,\n\nděkujeme za Váš nákup na Alza.cz. Vaši objednávku zboží 'Wireless Mouse MX Master' jsme přijali a připravujeme ji k expedici. Fakturu naleznete po přihlášení v sekci Moje Alza.",
    isPhishing: false,
    explanation: "Korektní potvrzení objednávky z oficiální domény alza.cz. Neobsahuje žádné podivné výzvy, zkrácené odkazy ani žádosti o zadání citlivých údajů."
  },
  {
    id: "email-11",
    type: "email",
    sender: "Lidské zdroje <hr@firma-aktualizace.com>",
    subject: "DŮLEŽITÉ: Přehled ročních bonusů a prémií za tento kvartál",
    text: "Dobrý den,\n\nvedení společnosti schválilo roční prémie. Přehled výše bonusů pro jednotlivé zaměstnance naleznete v chráněné tabulce:\n[[https://firma-aktualizace.com/bonuses-excel]]\n\n[[Přihlaste se firemním e-mailem pro zpřístupnění dokumentu.]]",
    isPhishing: true,
    explanation: "Spear-phishing mířený na zvědavost zaměstnanců. Doména 'firma-aktualizace.com' je podvodná a snaží se z vás vylákat přihlašovací údaje k pracovnímu účtu."
  },
  {
    id: "email-12",
    type: "email",
    sender: "GitHub <noreply@github.com>",
    subject: "[GitHub] Successful authentication key added",
    text: "Hi @developer,\n\nA new SSH public key (MacBook Pro) was added to your account. If you performed this action, no further response is needed. If you did not add this key, please revoke it immediately in your account settings.",
    isPhishing: false,
    explanation: "Legitimní notifikace od GitHubu o přidání SSH klíče z ověřené domény github.com. Informuje o změně v účtu a dává jasné instrukce bez podvodných odkazů."
  },
  {
    id: "email-13",
    type: "email",
    sender: "Netflix Zákaznický Servis <info@account-netflix-update.cc>",
    subject: "Pozastavení předplatného: Chyba při zpracování platby",
    text: "Dobrý den,\n\nnepodařilo se nám obnovit vaše měsíční členství Netflix. [[Pokud neaktualizujete platební údaje do 48 hodin, váš účet bude zrušen]].\n\nAktualizovat kartu nyní: [[https://account-netflix-update.cc/billing]]",
    isPhishing: true,
    explanation: "Falešné upozornění na selhání platby. Doména .cc nemá nic společného s Netflixem (netflix.com). Tlak na zrušení účtu má vyvolat paniku a přimět oběť zadat číslo karty."
  },
  {
    id: "email-14",
    type: "email",
    sender: "České dráhy <eshop@cd.cz>",
    subject: "Váš Nákup: Jízdenka Praha - Brno (Číslo dokladu 91823)",
    text: "Dobrý den,\n\nděkujeme za nákup e-jízdenky u Českých drah. V příloze zasíláme daňový doklad a jízdenku ve formátu PDF (jizdenka.pdf). Přepravní podmínky naleznete na cd.cz.",
    isPhishing: false,
    explanation: "Pravá e-jízdenka od ČD z oficiální domény cd.cz s standardní přílohou PDF."
  },
  {
    id: "email-15",
    type: "email",
    sender: "Microsoft Cloud <storage-full@onedrive-alert.top>",
    subject: "Kapacita vašeho Cloud úložiště byla vyčerpána (100%)",
    text: "Upozornění: Vaše OneDrive úložiště je zcela plné. Všechny příchozí e-maily a dokumenty budou [[zablokovány]].\n\n[[Dokupte 50 GB prostoru za akční cenu 1 EUR kliknutím zde]]:\n[[https://onedrive-alert.top/upgrade]]",
    isPhishing: true,
    explanation: "Podvodný e-mail zneužívající značku Microsoft. Doména 'onedrive-alert.top' je podvodná a nabídka úložiště za 1 EUR je trik na ukradení platebních údajů."
  },
  {
    id: "email-16",
    type: "email",
    sender: "CZ.NIC <podpora@nic.cz>",
    subject: "Zpravodaj bezpečnosti českého internetu - Říjen 2026",
    text: "Vážený správci domény,\n\npřinášíme vám pravidelný měsíční přehled novinek v oblasti doménových jmen a zabezpečení DNSSEC. Celý příspěvek si můžete přečíst na našem blogu blog.nic.cz.",
    isPhishing: false,
    explanation: "Legitimní měsíční newsletter od správce české národní domény CZ.NIC z domény nic.cz."
  },
  {
    id: "email-17",
    type: "email",
    sender: "Mall.cz Odměny <soutez@mall-darky.online>",
    subject: "Váš poukaz na 1 000 Kč čeká na aktivaci",
    text: "Dobrý den,\n\njako poděkování za přízeň vám věnujeme dárkový poukaz na Mall.cz v hodnotě 1 000 Kč.\n\n[[Zadejte číslo karty pro ověření věku a aktivaci poukazu]]:\n[[https://mall-darky.online/aktivate]]",
    isPhishing: true,
    explanation: "Žádný dárkový poukaz nevyžaduje zadaní čísla platební karty pro 'ověření věku'. Doména 'mall-darky.online' je falešná."
  },
  {
    id: "email-18",
    type: "email",
    sender: "Datové schránky <oznameni@mojedatovaschranka.cz>",
    subject: "Oznámení o doručení nové datové zprávy",
    text: "Upozornění: Do vaší datové schránky byla doručena nová datová zpráva od orgánu veřejné moci.\n\nPro přečtení zprávy se přihlaste do svého účtu na oficiálním portálu mojedatovaschranka.cz.",
    isPhishing: false,
    explanation: "Oficiální upozornění systému Datových schránek. Odesílatel mojedatovaschranka.cz je pravý a e-mail neobsahuje žádný přímý odkaz na zadání hesla."
  },
  {
    id: "email-19",
    type: "email",
    sender: "DHL Express <delivery@dhl-tracking-pay.cc>",
    subject: "Nedoručitelná zásilka: Chybějící celní poplatek",
    text: "Váš balík nemohl být doručen z důvodu nezaplaceného celního poplatku ve výši 49 Kč.\n\n[[Uhradit poplatek a uvolnit balík z celnice]]:\n[[https://dhl-tracking-pay.cc/pay]]",
    isPhishing: true,
    explanation: "Častý podvod napodobující doručovací služby. Malá částka (49 Kč) slouží jako návnada pro získání údajů o platební kartě. Doména dhl-tracking-pay.cc je podvržená."
  },
  {
    id: "email-20",
    type: "email",
    sender: "Spotify <no-reply@spotify.com>",
    subject: "Potvrzení platby: Spotify Premium",
    text: "Dobrý den,\n\nděkujeme za platbu vašeho předplatného Spotify Premium na další měsíc. Potvrzení o platbě si můžete stáhnout v účtu na spotify.com/account.",
    isPhishing: false,
    explanation: "Legitimní potvrzení o úhradě služby Spotify z domény spotify.com."
  },

  // --- SMS ZPRÁVY (20 SCÉNÁŘŮ) ---
  {
    id: "sms-01",
    type: "sms",
    sender: "+420 773 912 048",
    subject: null,
    text: "Ceska Posta: Vasi zasilku nelze dorucit z důvodu nespravne adresy. [[Aktualizujte udaje a doplatte 18 Kc]]: [[http://posta-doplatek.cc/cz]]",
    isPhishing: true,
    explanation: "Smishingová zpráva! Česká pošta neposílá SMS z běžných mobilních čísel s odkazy na doménu .cc. Účelem je získat údaje o vaší platební kartě."
  },
  {
    id: "sms-02",
    type: "sms",
    sender: "KB_Banka",
    subject: null,
    text: "Jednorazovy kód pro potvrzeni platby 1 450 Kc u obchodnika Alza.cz: 839201. Kód nikomu nesdelujte, ani pracovnikum banky!",
    isPhishing: false,
    explanation: "Legitimní autorizační SMS od banky. Obsahuje kód vyžádaný uživatelem a důrazné varování, aby kód nikdo nesděloval."
  },
  {
    id: "sms-03",
    type: "sms",
    sender: "+420 604 118 920",
    subject: null,
    text: "Ahoj mami, rozbil se mi telefon a mam nove cislo. [[Potrebuju nutne zaplatit faktu 8500 Kc]], posles mi to na ucet 290182301/0800? Specha to!",
    isPhishing: true,
    explanation: "Podvod typu 'Ahoj mami / tati'. Útočníci zkouší využít citovou vazbu a spěch. Před jakoukoliv platbou vždy zavolejte příbuznému na jeho původní známé číslo!"
  },
  {
    id: "sms-04",
    type: "sms",
    sender: "MUDr. Dvorak",
    subject: null,
    text: "Pripominame vas termin lekarske prohlidky zutra v 10:30 hod. V pripade nemoci se prosim omluvte na tel. 224 111 222.",
    isPhishing: false,
    explanation: "Běžná připomínka návštěvy lékaře bez jakýchkoliv podezřelých prvků či odkazů."
  },
  {
    id: "sms-05",
    type: "sms",
    sender: "BankID_Info",
    subject: null,
    text: "Vase Bankovni Identita byla docasně pozastavena. [[Pro obnoveni pristupu se prihlaste]]: [[https://bankid-cz-overeni.com/login]]",
    isPhishing: true,
    explanation: "Podvržená SMS cílící na Bankovní identitu. Doména bankid-cz-overeni.com je podvodná stránka vytvořená k zachycení přihlašovacích údajů."
  },
  {
    id: "sms-06",
    type: "sms",
    sender: "T-Mobile",
    subject: null,
    text: "Vazeny zakazniku, vycerpali jste 80 % vaseho datoveho limitu. Doba obnoveni balicku je 01.11. Dokoupit data mozno v aplikaci Moje T-Mobile.",
    isPhishing: false,
    explanation: "Standardní informativní SMS od mobilního operátora doporučující použití oficiální aplikace."
  },
  {
    id: "sms-07",
    type: "sms",
    sender: "+420 720 041 982",
    subject: null,
    text: "Policie CR: Mate nezaplacenou pokutu za dopravni prestupek. [[Uhradte pokutu do 24 hodin za ucelem vyhnuti se soudu]]: [[https://pcr-pokuty.top]]",
    isPhishing: true,
    explanation: "Policie ČR neposílá výzvy k úhradě pokut prostřednictvím SMS s odkazy na domény .top."
  },
  {
    id: "sms-08",
    type: "sms",
    sender: "DPD",
    subject: null,
    text: "Kuryr DPD vam dnes bude dorucovat zasilku c. 1928301 mezi 11:00-12:00. V pripade potreby zmeny terminu volejte kuryra: 777123456.",
    isPhishing: false,
    explanation: "Reálná notifikace kurýrní služby DPD obsahující kontaktní telefon na řidiče."
  },
  {
    id: "sms-09",
    type: "sms",
    sender: "WhatsApp",
    subject: null,
    text: "Vás overovaci kod pro WhatsApp: 492-104. [[Nikomu tento kod neposilejte]]. Pokud jste o kod nezadali, ignorujte tuto zpravu.",
    isPhishing: false,
    explanation: "Autentická SMS s ověřovacím kódem pro WhatsApp."
  },
  {
    id: "sms-10",
    type: "sms",
    sender: "MParking",
    subject: null,
    text: "Zaplaceno parkovne v zone 10-Praha 1 do 16:30. Cena 80 Kc. Doklad k vytisknuti na m-parking.cz/doklad/8291.",
    isPhishing: false,
    explanation: "Potvrzení o úhradě parkovného zavedeným městským systémem."
  },
  {
    id: "sms-11",
    type: "sms",
    sender: "+420 731 882 103",
    subject: null,
    text: "MPSV: Je vam k dispozici [[prispevek na bydleni]] ve vysi 6 500 Kc. [[Pozadostavte si o vyplaceni zde]]: [[http://mpsv-prispevek.info]]",
    isPhishing: true,
    explanation: "Podvodná SMS zneužívající sociální dávky MPSV. Oficiální doména je mpsv.cz, nikoliv mpsv-prispevek.info."
  },
  {
    id: "sms-12",
    type: "sms",
    sender: "Knihovna",
    subject: null,
    text: "Upozorneni: Blizi se konec vypujcni lhuty pro 2 knihy. Prodluzte si je v ctenarskem kontu na mlp.cz.",
    isPhishing: false,
    explanation: "Legitimní připomínka městské knihovny."
  },
  {
    id: "sms-13",
    type: "sms",
    sender: "CryptoAlert",
    subject: null,
    text: "Z vaseho Binance uctu byl vyzadán vyber 0.45 BTC. [[Pokud jste to nebyli vy, okamzite zruste transakci]]: [[https://binance-cancel.xyz]]",
    isPhishing: true,
    explanation: "Phishing zneužívající kryptoměny. Snaha vyvolat strach ze ztráty peněz a přimět oběť zadat přihlašovací údaje na doméně .xyz."
  },
  {
    id: "sms-14",
    type: "sms",
    sender: "eRecept",
    subject: null,
    text: "Vás eRecept: XL92K1. Platnost do 28.10. Kód předejte lékárníkovi při vyzvednutí léků.",
    isPhishing: false,
    explanation: "Pravá SMS správa s kódovým označením eReceptu."
  },
  {
    id: "sms-15",
    type: "sms",
    sender: "+420 770 192 384",
    subject: null,
    text: "CEZ Prodej: Evidujeme u vas [[preplatek za elektrinu]] 3 200 Kc. [[Vratku si vyplatite na kartu]]: [[https://cez-preplatky.online]]",
    isPhishing: true,
    explanation: "ČEZ nevyplácí přeplatky přes odkaz v SMS na platební kartu! Přeplatky se vrací na bankovní účet zadaný ve smlouvě."
  },
  {
    id: "sms-16",
    type: "sms",
    sender: "Steam",
    subject: null,
    text: "Steam Guard code: B7X9K. Use this code to sign in to your Steam account.",
    isPhishing: false,
    explanation: "Standardní dvoufázové ověření do služby Steam."
  },
  {
    id: "sms-17",
    type: "sms",
    sender: "+420 608 991 223",
    subject: null,
    text: "Ministerstvo Spravedlnosti: [[Bylo proti vam zahajeno exekucni rizeni]]. [[Detailni spis a platebni udaje]]: [[http://exekuce-spis.cc]]",
    isPhishing: true,
    explanation: "Falešné zastrašování exekucí s odkazem na neznámou doménu .cc."
  },
  {
    id: "sms-18",
    type: "sms",
    sender: "FormFactory",
    subject: null,
    text: "Vase permanentka do fitness klubu vyprsi za 3 dny. Obnovte si ji na recepci nebo ve svem klientskem profilu na formfactory.cz.",
    isPhishing: false,
    explanation: "Standardní provozní SMS posilovaná zákazníkům fitness centra."
  },
  {
    id: "sms-19",
    type: "sms",
    sender: "Instagram",
    subject: null,
    text: "Your account has violated copyright rules. [[Verify your account within 24 hours to avoid deletion]]: [[https://instagram-copyright-appeal.com]]",
    isPhishing: true,
    explanation: "Instagram neřeší autorská práva zasíláním SMS zpráv s odkazem na neoficiální domény."
  },
  {
    id: "sms-20",
    type: "sms",
    sender: "Bolt",
    subject: null,
    text: "Vás řidič Jan (Toyota Octavia 3P2 8192) přijede za 2 minuty na adresu Václavské náměstí 1.",
    isPhishing: false,
    explanation: "Notifikace o příjezdu odvozu Bolt bez jakýchkoliv podezřelých výzev."
  }
];

const GAME_CONFIG = {
  totalQuestions: 20,
  timeLimit: 20,
  basePoints: 100,
  speedBonusPerSec: 5,
  maxStreakMult: 2.0,
  streakIncrement: 0.2,
  storageKey: "phishing_hunter_best"
};

let gameState = {
  mode: "mix",
  activeDeck: [],
  currentIndex: 0,
  score: 0,
  streak: 0,
  timeLeft: 20.0,
  timerInterval: null,
  isLocked: false,
  answers: []
};

const screens = {
  menu: document.getElementById("screen-menu"),
  game: document.getElementById("screen-game"),
  result: document.getElementById("screen-result")
};

const hud = {
  progressText: document.getElementById("hud-progress-text"),
  score: document.getElementById("hud-score"),
  streak: document.getElementById("hud-streak"),
  gameProgressFill: document.getElementById("game-progress-fill"),
  timerSec: document.getElementById("timer-sec"),
  timerFill: document.getElementById("timer-fill")
};

const mockupViewport = document.getElementById("mockup-viewport");
const actionControls = document.getElementById("action-controls");
const feedbackCard = document.getElementById("feedback-card");

function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function showScreen(screenName) {
  Object.keys(screens).forEach(key => {
    screens[key].classList.toggle("hidden", key !== screenName);
  });
}

function getBestScore() {
  try { return JSON.parse(localStorage.getItem(GAME_CONFIG.storageKey)); } catch (e) { return null; }
}

function saveBestScore(score, accuracy) {
  try {
    const current = getBestScore();
    if (!current || score > current.score) {
      localStorage.setItem(GAME_CONFIG.storageKey, JSON.stringify({ score, accuracy }));
    }
  } catch (e) {}
}

function updateBestScoreBadge() {
  const best = getBestScore();
  const badge = document.getElementById("best-score-badge");
  if (best && badge) {
    document.getElementById("best-score-val").textContent = best.score;
    document.getElementById("best-pct-val").textContent = best.accuracy;
    badge.classList.remove("hidden");
  }
}

function formatMessageText(text, highlight = false) {
  if (!text) return "";
  let clean = text.replace(/\\n/g, "\n");
  return highlight ? clean.replace(/\[\[(.+?)\]\]/g, '<span class="phish-highlight">$1</span>')
                   : clean.replace(/\[\[(.+?)\]\]/g, '$1');
}

function renderMockup(scenario, revealHighlights = false) {
  mockupViewport.innerHTML = "";

  if (scenario.type === "email") {
    const initial = scenario.sender.charAt(0).toUpperCase();
    const formattedText = formatMessageText(scenario.text, revealHighlights);
    
    mockupViewport.innerHTML = `
      <div class="outlook-container">
        <div class="outlook-header">
          <div class="outlook-brand">✉️ Outlook Web</div>
          <div class="outlook-search">🔍 Hledat v poště...</div>
        </div>
        <div class="outlook-body">
          <div class="outlook-sidebar">
            <div class="outlook-folder active">📥 Doručená pošta</div>
            <div class="outlook-folder">📤 Odeslaná pošta</div>
            <div class="outlook-folder">📝 Koncepty</div>
            <div class="outlook-folder">⚠️ Nevyžádaná pošta</div>
          </div>
          <div class="outlook-main">
            <div class="email-meta">
              <div class="email-subject">${scenario.subject || "Bez předmětu"}</div>
              <div class="email-sender-info">
                <div class="sender-avatar">${initial}</div>
                <div class="sender-details">
                  <strong>${scenario.sender.split("<")[0].trim()}</strong>
                  <span class="sender-address">&lt;${scenario.sender.includes("<") ? scenario.sender.split("<")[1] : scenario.sender}&gt;</span>
                </div>
              </div>
            </div>
            <div class="email-text">${formattedText}</div>
          </div>
        </div>
      </div>
    `;
  } else {
    const formattedText = formatMessageText(scenario.text, revealHighlights);
    
    mockupViewport.innerHTML = `
      <div class="phone-mockup">
        <div class="phone-status-bar">
          <span>09:41</span>
          <span>📶 5G 🔋 98%</span>
        </div>
        <div class="phone-header">
          <div class="phone-avatar">👤</div>
          <div class="phone-sender-name">${scenario.sender}</div>
        </div>
        <div class="phone-screen">
          <div class="chat-bubble">
            ${formattedText}
            <span class="chat-timestamp">Dnes 09:41</span>
          </div>
        </div>
      </div>
    `;
  }
}

function initGame() {
  let pool = gameState.mode === "email" ? SCENARIOS.filter(s => s.type === "email") :
             gameState.mode === "sms" ? SCENARIOS.filter(s => s.type === "sms") : [...SCENARIOS];

  gameState.activeDeck = shuffleArray(pool).slice(0, GAME_CONFIG.totalQuestions);
  gameState.currentIndex = 0;
  gameState.score = 0;
  gameState.streak = 0;
  gameState.answers = [];
  gameState.isLocked = false;

  showScreen("game");
  loadQuestion();
}

function loadQuestion() {
  gameState.isLocked = false;
  clearInterval(gameState.timerInterval);
  
  const currentScenario = gameState.activeDeck[gameState.currentIndex];
  
  hud.progressText.textContent = `Zpráva ${gameState.currentIndex + 1} z ${GAME_CONFIG.totalQuestions}`;
  hud.score.textContent = gameState.score;
  const currentMult = Math.min(GAME_CONFIG.maxStreakMult, 1 + gameState.streak * GAME_CONFIG.streakIncrement);
  hud.streak.textContent = `×${currentMult.toFixed(1)}`;
  hud.gameProgressFill.style.width = `${(gameState.currentIndex / GAME_CONFIG.totalQuestions) * 100}%`;

  feedbackCard.classList.add("hidden");
  actionControls.classList.remove("hidden");

  renderMockup(currentScenario, false);

  gameState.timeLeft = GAME_CONFIG.timeLimit;
  updateTimerUI();
  
  gameState.timerInterval = setInterval(() => {
    gameState.timeLeft -= 0.1;
    if (gameState.timeLeft <= 0) {
      gameState.timeLeft = 0;
      updateTimerUI();
      handleAnswer(null);
    } else {
      updateTimerUI();
    }
  }, 100);
}

function updateTimerUI() {
  hud.timerSec.textContent = `${gameState.timeLeft.toFixed(1)} s`;
  const pct = (gameState.timeLeft / GAME_CONFIG.timeLimit) * 100;
  hud.timerFill.style.width = `${pct}%`;
  hud.timerFill.classList.toggle("critical", gameState.timeLeft <= 5.0);
}

function handleAnswer(userChoice) {
  if (gameState.isLocked) return;
  gameState.isLocked = true;
  clearInterval(gameState.timerInterval);

  const scenario = gameState.activeDeck[gameState.currentIndex];
  const isCorrect = userChoice === scenario.isPhishing;
  let pointsEarned = 0;

  if (isCorrect) {
    const currentMult = Math.min(GAME_CONFIG.maxStreakMult, 1 + gameState.streak * GAME_CONFIG.streakIncrement);
    const speedBonus = Math.floor(gameState.timeLeft) * GAME_CONFIG.speedBonusPerSec;
    pointsEarned = Math.round((GAME_CONFIG.basePoints + speedBonus) * currentMult);
    gameState.score += pointsEarned;
    gameState.streak++;
  } else {
    gameState.streak = 0;
  }

  gameState.answers.push({ scenario, userChoice, isCorrect, pointsEarned });
  renderMockup(scenario, true);
  showFeedback(isCorrect, userChoice, scenario, pointsEarned);
}

function showFeedback(isCorrect, userChoice, scenario, pointsEarned) {
  actionControls.classList.add("hidden");
  feedbackCard.classList.remove("hidden", "correct", "wrong");

  const statusElem = document.getElementById("feedback-status");
  const titleElem = document.getElementById("feedback-title");
  const textElem = document.getElementById("feedback-text");
  const pointsElem = document.getElementById("feedback-points");

  if (isCorrect) {
    feedbackCard.classList.add("correct");
    statusElem.textContent = "VERDIKT: SPRÁVNĚ!";
    titleElem.textContent = scenario.isPhishing ? "Správně! Jde o phishingový podvod." : "Správně! Zpráva je legitimní.";
    pointsElem.textContent = `+${pointsEarned} bodů (Série: ×${Math.min(GAME_CONFIG.maxStreakMult, 1 + gameState.streak * GAME_CONFIG.streakIncrement).toFixed(1)})`;
  } else {
    feedbackCard.classList.add("wrong");
    statusElem.textContent = "VERDIKT: CHYBA!";
    titleElem.textContent = userChoice === null ? "Vypršel časový limit!" :
                            scenario.isPhishing ? "Pozor! Naletěl jsi na podvodnou zprávu." :
                            "Planý poplach! Zpráva byla ve skutečnosti bezpečná.";
    pointsElem.textContent = "0 bodů (Série byla přerušena)";
  }

  textElem.textContent = scenario.explanation;
  document.getElementById("btn-next").focus();
}

function nextQuestion() {
  gameState.currentIndex++;
  if (gameState.currentIndex < gameState.activeDeck.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  showScreen("result");

  const total = gameState.answers.length;
  const correctCount = gameState.answers.filter(a => a.isCorrect).length;
  const accuracyPct = Math.round((correctCount / total) * 100);

  saveBestScore(gameState.score, accuracyPct);
  updateBestScoreBadge();

  document.getElementById("res-accuracy").textContent = `${accuracyPct}%`;
  document.getElementById("res-score-total").innerHTML = `Celkové skóre: <strong>${gameState.score} bodů</strong>`;

  const levelTitle = document.getElementById("res-level-title");
  const levelDesc = document.getElementById("res-level-desc");

  if (accuracyPct >= 90) {
    levelTitle.textContent = "🥇 Expert na kyberbezpečnost";
    levelDesc.textContent = "Skvělá práce! Máš ostrý zrak a podvodníci tě jen tak neoklamou.";
  } else if (accuracyPct >= 70) {
    levelTitle.textContent = "🥈 Pokročilý obránce";
    levelDesc.textContent = "Dobré vědomosti! Většinu běžných podvodů odhalíš bez problémů.";
  } else if (accuracyPct >= 50) {
    levelTitle.textContent = "🥉 Pozorný učeň";
    levelDesc.textContent = "Základy máš, ale občas ještě naletíš na časový nátlak nebo falešné přílohy.";
  } else {
    levelTitle.textContent = "⚠️ Ohrožený začátečník";
    levelDesc.textContent = "Pozor! Ve virtuálním světě ti hrozí vysoké riziko ztráty dat nebo peněz.";
  }

  const missedPhish = gameState.answers.filter(a => a.scenario.isPhishing && !a.isCorrect).length;
  const falseAlarms = gameState.answers.filter(a => !a.scenario.isPhishing && !a.isCorrect).length;

  document.getElementById("stat-correct").textContent = `${correctCount} / ${total}`;
  document.getElementById("stat-wrong").textContent = `${total - correctCount}`;
  document.getElementById("stat-missed").textContent = `${missedPhish}`;
  document.getElementById("stat-false-alarm").textContent = `${falseAlarms}`;

  const emailAnswers = gameState.answers.filter(a => a.scenario.type === "email");
  const smsAnswers = gameState.answers.filter(a => a.scenario.type === "sms");

  const emailAcc = emailAnswers.length ? Math.round((emailAnswers.filter(a => a.isCorrect).length / emailAnswers.length) * 100) : 0;
  const smsAcc = smsAnswers.length ? Math.round((smsAnswers.filter(a => a.isCorrect).length / smsAnswers.length) * 100) : 0;

  document.getElementById("email-acc-text").textContent = `${emailAcc}%`;
  document.getElementById("email-bar-fill").style.width = `${emailAcc}%`;

  document.getElementById("sms-acc-text").textContent = `${smsAcc}%`;
  document.getElementById("sms-bar-fill").style.width = `${smsAcc}%`;

  const recoList = document.getElementById("recommendations-list");
  recoList.innerHTML = "";

  const recos = [];
  if (missedPhish > 0) recos.push({ good: false, text: "<strong>Přehlédnuté podvody:</strong> Vždy pečlivě kontrolujte celou adresu odesílatele a koncovku domény (např. .top, .cc, .info)." });
  if (falseAlarms > 2) recos.push({ good: false, text: "<strong>Přílišná podezíravost:</strong> Ne každá zpráva je útok – pokud neobsahuje žádost o heslo či kartu, bývá v pořádku." });
  if (recos.length === 0) recos.push({ good: true, text: "<strong>Vynikající výkon!</strong> Nenašli jsme žádnou Zásadní slabinu v rozpoznávání hrozeb." });

  recos.forEach(r => {
    const div = document.createElement("div");
    div.className = `reco-item ${r.good ? 'good' : ''}`;
    div.innerHTML = r.text;
    recoList.appendChild(div);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateBestScoreBadge();

  const modeButtons = document.querySelectorAll(".mode-btn");
  modeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      modeButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      gameState.mode = btn.dataset.mode;
    });
  });

  document.getElementById("btn-start").addEventListener("click", initGame);
  document.getElementById("btn-restart").addEventListener("click", () => showScreen("menu"));
  document.getElementById("btn-legit").addEventListener("click", () => handleAnswer(false));
  document.getElementById("btn-phish").addEventListener("click", () => handleAnswer(true));
  document.getElementById("btn-next").addEventListener("click", nextQuestion);

  document.addEventListener("keydown", (e) => {
    if (screens.game.classList.contains("hidden")) return;
    if (!gameState.isLocked) {
      if (e.key === "ArrowLeft") handleAnswer(false);
      else if (e.key === "ArrowRight") handleAnswer(true);
    } else {
      if (e.key === "Enter") nextQuestion();
    }
  });
});