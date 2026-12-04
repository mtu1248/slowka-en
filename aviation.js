// Pakiet lotniczy: tematy branżowe (drony, przepisy, meteo, radio, przestrzeń powietrzna).
// Format jak w words.js: "angielski|polski", alternatywy po "/", nawias = opcjonalny dopisek.
Object.assign(window.LEXICON, {
  "🛸 Drony i przepisy": {
    words: [
      "unmanned aircraft|bezzałogowy statek powietrzny/dron","unmanned aircraft system|system bezzałogowego statku powietrznego/UAS",
      "drone|dron","remote pilot|pilot bezzałogowego statku powietrznego/pilot drona","UAS operator|operator UAS/operator drona",
      "operator registration number|numer rejestracyjny operatora","registration|rejestracja","class label|oznaczenie klasy/etykieta klasy",
      "open category|kategoria otwarta","specific category|kategoria szczególna","certified category|kategoria certyfikowana",
      "subcategory|podkategoria","standard scenario|scenariusz standardowy","declaration|deklaracja",
      "operational authorisation|zezwolenie operacyjne","light UAS operator certificate|certyfikat operatora lekkich UAS/LUC",
      "predefined risk assessment|predefiniowana ocena ryzyka/PDRA","risk assessment|ocena ryzyka","operations manual|instrukcja operacyjna",
      "competent authority|właściwy organ/władza lotnicza","Civil Aviation Authority|Urząd Lotnictwa Cywilnego/ULC",
      "proof of completion|zaświadczenie o ukończeniu","online training|szkolenie online","theoretical knowledge examination|egzamin teoretyczny",
      "certificate of remote pilot competency|świadectwo kompetencji pilota/certyfikat kompetencji pilota","practical skills|umiejętności praktyczne",
      "self-practical training|samodzielne szkolenie praktyczne","maximum take-off mass|maksymalna masa startowa/MTOM",
      "uninvolved persons|osoby postronne/osoby niezaangażowane","assembly of people|zgromadzenie ludzi","residential area|obszar zabudowany/teren mieszkalny",
      "horizontal distance|odległość pozioma","low-speed mode|tryb niskiej prędkości","visual observer|obserwator wzrokowy/obserwator",
      "visual line of sight|zasięg widoczności wzrokowej/VLOS","beyond visual line of sight|poza zasięgiem widoczności wzrokowej/BVLOS",
      "extended visual line of sight|rozszerzony zasięg widoczności wzrokowej/EVLOS","first-person view|widok z perspektywy pierwszej osoby/FPV",
      "geographical zone|strefa geograficzna","geo-awareness|geoświadomość","geofencing|geofencing/wirtualne ogrodzenie",
      "remote identification|zdalna identyfikacja/Remote ID","direct remote identification|bezpośrednia zdalna identyfikacja",
      "flight termination system|system zakończenia lotu","parachute|spadochron","follow-me mode|tryb podążania",
      "return to home|powrót do punktu startu/RTH","fail-safe mode|tryb awaryjny","loss of link|utrata łącza/utrata łączności",
      "command and control link|łącze dowodzenia i kontroli/łącze C2","ground control station|naziemna stacja kontroli",
      "remote controller|aparatura sterująca/kontroler","firmware update|aktualizacja oprogramowania układowego/aktualizacja firmware",
      "third-party liability insurance|ubezpieczenie OC/ubezpieczenie od odpowiedzialności cywilnej","logbook|dziennik lotów/książka lotów",
      "occurrence|zdarzenie","serious incident|poważny incydent","accident investigation|badanie wypadku",
      "privacy|prywatność","data protection|ochrona danych","aerial photography|fotografia lotnicza/zdjęcia z powietrza",
      "inspection flight|lot inspekcyjny","mapping|mapowanie/fotogrametria","payload|ładunek użyteczny/ładunek","dropping objects|zrzucanie przedmiotów",
      "dangerous goods|towary niebezpieczne","swarm|rój","tethered drone|dron na uwięzi","multirotor|wielowirnikowiec/multirotor",
      "fixed-wing|stałopłat","VTOL|pionowy start i lądowanie/VTOL"
    ],
    phrases: [
      "The maximum height is 120 metres above the ground|Maksymalna wysokość to 120 metrów nad ziemią",
      "Do not fly over assemblies of people|Nie lataj nad zgromadzeniami ludzi","Keep the drone in visual line of sight|Utrzymuj drona w zasięgu wzroku",
      "Display the operator registration number on the drone|Umieść numer rejestracyjny operatora na dronie",
      "Check the geographical zones before the flight|Sprawdź strefy geograficzne przed lotem",
      "The operation falls under the specific category|Operacja podlega kategorii szczególnej",
      "You need an operational authorisation|Potrzebujesz zezwolenia operacyjnego","Submit a declaration to the authority|Złóż deklarację do urzędu",
      "The drone has a C2 class label|Dron ma oznaczenie klasy C2","Keep a horizontal distance of 30 metres|Zachowaj odległość poziomą 30 metrów",
      "Activate low-speed mode|Włącz tryb niskiej prędkości","The remote pilot must be at least 16 years old|Pilot musi mieć co najmniej 16 lat",
      "Update the geo-awareness data|Zaktualizuj dane geoświadomości","Remote ID must be switched on|Zdalna identyfikacja musi być włączona",
      "Report the occurrence within 72 hours|Zgłoś zdarzenie w ciągu 72 godzin","The flight was conducted in accordance with the operations manual|Lot wykonano zgodnie z instrukcją operacyjną",
      "Respect the privacy of other people|Szanuj prywatność innych osób","Do not carry dangerous goods|Nie przewoź towarów niebezpiecznych",
      "The pilot is responsible for the safe conduct of the flight|Pilot odpowiada za bezpieczne wykonanie lotu",
      "Land immediately if a manned aircraft approaches|Natychmiast ląduj, jeśli zbliża się załogowy statek powietrzny"
    ]
  },
  "📐 SORA i ryzyko": {
    words: [
      "specific operations risk assessment|ocena ryzyka operacji w kategorii szczególnej/SORA","concept of operations|koncepcja operacji/ConOps",
      "ground risk class|klasa ryzyka naziemnego/GRC","air risk class|klasa ryzyka powietrznego/ARC","intrinsic ground risk|wewnętrzne ryzyko naziemne",
      "final ground risk class|końcowa klasa ryzyka naziemnego","residual air risk|ryzyko powietrzne resztkowe/szczątkowe ryzyko powietrzne",
      "specific assurance and integrity level|poziom pewności i integralności/SAIL","operational safety objective|cel bezpieczeństwa operacyjnego/OSO",
      "level of robustness|poziom solidności/poziom odporności","integrity|integralność","assurance|pewność/zapewnienie",
      "mitigation|środek ograniczający ryzyko/mitygacja","strategic mitigation|strategiczny środek ograniczający","tactical mitigation|taktyczny środek ograniczający",
      "containment|ograniczenie obszaru/zamknięcie (operacji)","flight geography|geografia lotu","contingency volume|przestrzeń awaryjna/obszar awaryjny",
      "operational volume|przestrzeń operacyjna/obszar operacji","ground risk buffer|bufor ryzyka naziemnego","adjacent area|obszar przyległy",
      "adjacent airspace|przyległa przestrzeń powietrzna","controlled ground area|kontrolowany obszar naziemny","population density|gęstość zaludnienia",
      "sparsely populated area|obszar słabo zaludniony","populated area|obszar zaludniony","characteristic dimension|wymiar charakterystyczny",
      "kinetic energy|energia kinetyczna","hazard|zagrożenie","harm|szkoda","severity|dotkliwość/waga","likelihood|prawdopodobieństwo",
      "threat barrier|bariera przed zagrożeniem","emergency response plan|plan reagowania w sytuacjach awaryjnych/ERP","contingency procedure|procedura awaryjna",
      "emergency procedure|procedura nadzwyczajna/procedura awaryjna","normal procedure|procedura normalna","detect and avoid|wykryj i unikaj/DAA",
      "airspace encounter|spotkanie w przestrzeni powietrznej","mid-air collision|zderzenie w powietrzu","loss of control|utrata kontroli",
      "technical failure|awaria techniczna","human error|błąd ludzki","crew resource management|zarządzanie zasobami załogi/CRM",
      "fatigue|zmęczenie","maintenance|obsługa techniczna/konserwacja","design verification|weryfikacja konstrukcji","safety case|uzasadnienie bezpieczeństwa",
      "compliance evidence|dowody zgodności","cross-border operation|operacja transgraniczna","applicant|wnioskodawca"
    ],
    phrases: [
      "Describe the concept of operations in detail|Opisz szczegółowo koncepcję operacji",
      "Determine the intrinsic ground risk class|Określ wewnętrzną klasę ryzyka naziemnego",
      "Apply mitigations to lower the ground risk|Zastosuj środki ograniczające, aby obniżyć ryzyko naziemne",
      "The SAIL is derived from the final GRC and the residual ARC|SAIL wynika z końcowej klasy GRC i resztkowej klasy ARC",
      "Each OSO must be met with the required level of robustness|Każdy OSO musi być spełniony z wymaganym poziomem solidności",
      "The drone must not leave the operational volume|Dron nie może opuścić przestrzeni operacyjnej",
      "Define a ground risk buffer around the contingency volume|Wyznacz bufor ryzyka naziemnego wokół przestrzeni awaryjnej",
      "Uninvolved persons must stay outside the controlled ground area|Osoby postronne muszą pozostać poza kontrolowanym obszarem naziemnym",
      "Provide evidence of compliance|Przedstaw dowody zgodności","The emergency response plan must be tested|Plan reagowania awaryjnego musi być przetestowany",
      "The crew must be trained in contingency procedures|Załoga musi być przeszkolona w procedurach awaryjnych",
      "What is the worst credible outcome?|Jaki jest najgorszy wiarygodny skutek?","The risk is acceptable|Ryzyko jest akceptowalne",
      "The residual risk is too high|Ryzyko resztkowe jest zbyt wysokie","Submit the application to the competent authority|Złóż wniosek do właściwego organu"
    ]
  },
  "🌦️ Meteo (METAR/TAF)": {
    words: [
      "METAR|depesza METAR/rutynowy komunikat meteorologiczny","TAF|prognoza lotniskowa/TAF","weather report|komunikat meteorologiczny/raport pogodowy",
      "forecast|prognoza","wind direction|kierunek wiatru","wind speed|prędkość wiatru","gust|poryw (wiatru)/poryw","variable wind|wiatr zmienny",
      "calm|cisza (bezwietrznie)/cisza","knot|węzeł","visibility|widzialność","runway visual range|zasięg widzenia wzdłuż drogi startowej/RVR",
      "ceiling|podstawa chmur/pułap chmur","cloud base|podstawa chmur","few clouds|nieliczne chmury/FEW (1–2 oktanty)","scattered|rozproszone/SCT (3–4 oktanty)",
      "broken|duże zachmurzenie/BKN (5–7 oktantów)","overcast|całkowite zachmurzenie/OVC (8 oktantów)","okta|oktant",
      "CAVOK|CAVOK/widzialność i chmury OK","cumulonimbus|cumulonimbus/chmura burzowa","towering cumulus|cumulus wypiętrzony/TCU",
      "thunderstorm|burza","shower|przelotny opad","drizzle|mżawka","rain|deszcz","snow|śnieg","hail|grad","freezing rain|marznący deszcz",
      "fog|mgła","mist|zamglenie","haze|zmętnienie/mgiełka","smoke|dym","temperature|temperatura","dew point|punkt rosy",
      "pressure|ciśnienie","QNH|ciśnienie QNH/QNH","hectopascal|hektopaskal","becoming|stopniowa zmiana/BECMG","temporarily|okresowo/TEMPO",
      "probability|prawdopodobieństwo/PROB","no significant change|bez istotnych zmian/NOSIG","wind shear|uskok wiatru","turbulence|turbulencja",
      "icing|oblodzenie","front|front","cold front|front chłodny","warm front|front ciepły","low pressure area|niż/obszar niskiego ciśnienia",
      "high pressure area|wyż/obszar wysokiego ciśnienia","thermal|komin termiczny/termika","downdraft|prąd zstępujący","updraft|prąd wstępujący",
      "inversion|inwersja","lightning|błyskawica/wyładowanie atmosferyczne","weather minimums|minima pogodowe","significant weather chart|mapa zjawisk istotnych/SIGWX",
      "Kp index|indeks Kp","geomagnetic storm|burza geomagnetyczna"
    ],
    phrases: [
      "Wind 270 degrees 15 knots gusting 25|Wiatr 270 stopni 15 węzłów w porywach 25",
      "Visibility more than 10 kilometres|Widzialność powyżej 10 kilometrów","Broken clouds at 800 feet|Duże zachmurzenie na 800 stopach",
      "Ceiling and visibility OK|Pułap i widzialność OK/CAVOK","Temporarily thunderstorms with rain|Okresowo burze z deszczem",
      "Becoming northwesterly 20 knots|Stopniowo zmiana na północno-zachodni 20 węzłów","Probability 30 percent fog|Prawdopodobieństwo mgły 30 procent",
      "The temperature and dew point are close, expect fog|Temperatura i punkt rosy są blisko, spodziewaj się mgły",
      "Wind is above the drone's limit|Wiatr przekracza limit drona","Check the TAF before planning the flight|Sprawdź TAF przed planowaniem lotu",
      "Strong gusts may cause loss of control|Silne porywy mogą spowodować utratę kontroli","The cloud base is too low|Podstawa chmur jest za niska",
      "Batteries lose capacity in cold weather|Baterie tracą pojemność w zimnie","Avoid flying near cumulonimbus clouds|Unikaj latania w pobliżu chmur cumulonimbus",
      "A high Kp index can affect GNSS accuracy|Wysoki indeks Kp może wpływać na dokładność GNSS","The weather is below minimums|Pogoda jest poniżej minimów",
      "Expect moderate turbulence|Spodziewaj się umiarkowanej turbulencji","No significant change expected|Nie przewiduje się istotnych zmian"
    ]
  },
  "🗺️ Przestrzeń i NOTAM": {
    words: [
      "airspace|przestrzeń powietrzna","controlled airspace|przestrzeń kontrolowana","uncontrolled airspace|przestrzeń niekontrolowana",
      "airspace class|klasa przestrzeni powietrznej","control zone|strefa kontrolowana lotniska/CTR","terminal control area|rejon kontrolowany lotniska/TMA",
      "military control zone|wojskowa strefa kontrolowana lotniska/MCTR","aerodrome traffic zone|strefa ruchu lotniskowego/ATZ",
      "restricted area|strefa ograniczeń/strefa R","prohibited area|strefa zakazana/strefa P","danger area|strefa niebezpieczna/strefa D",
      "temporary reserved area|strefa czasowo zarezerwowana/TRA","temporary segregated area|strefa czasowo wydzielona/TSA",
      "flight information region|rejon informacji powietrznej/FIR","flight information service|służba informacji powietrznej/FIS",
      "air traffic service|służba ruchu lotniczego/ATS","air navigation service provider|instytucja zapewniająca służby żeglugi powietrznej/ANSP",
      "aeronautical information publication|zbiór informacji lotniczych/AIP","NOTAM|NOTAM/informacja dla personelu lotniczego",
      "airspace use plan|plan użytkowania przestrzeni powietrznej/AUP","updated airspace use plan|uaktualniony plan użytkowania przestrzeni/UUP",
      "U-space|U-space/przestrzeń U","flight plan|plan lotu","check-in|zgłoszenie (rozpoczęcia lotu)/check-in","approval|zgoda/zatwierdzenie",
      "upper limit|górna granica","lower limit|dolna granica","above ground level|nad poziomem terenu/AGL","above mean sea level|nad średnim poziomem morza/AMSL",
      "flight level|poziom lotu/FL","feet|stopy","nautical mile|mila morska","coordinates|współrzędne","radius|promień","validity period|okres ważności",
      "effective from|obowiązuje od","until further notice|do odwołania","obstacle|przeszkoda","crane|dźwig","airfield|lądowisko/lotnisko",
      "heliport|lądowisko dla śmigłowców/heliport","helicopter emergency medical service|śmigłowcowa służba ratownictwa medycznego/HEMS",
      "aerodrome|lotnisko","approach path|ścieżka podejścia","departure|odlot","arrival|przylot","manned aviation|lotnictwo załogowe",
      "general aviation|lotnictwo ogólne","military aviation|lotnictwo wojskowe","airspace infringement|naruszenie przestrzeni powietrznej",
      "transponder|transponder","conspicuity|widoczność (statku powietrznego)/wykrywalność"
    ],
    phrases: [
      "Check the NOTAMs before every flight|Sprawdzaj NOTAM-y przed każdym lotem","The zone is active until further notice|Strefa jest aktywna do odwołania",
      "The restricted area is active from 0800 to 1600 UTC|Strefa ograniczeń jest aktywna od 08:00 do 16:00 UTC",
      "Flight in a control zone requires approval|Lot w strefie CTR wymaga zgody","Submit the flight plan in the app|Złóż plan lotu w aplikacji",
      "Check in before take-off and check out after landing|Zgłoś rozpoczęcie przed startem i zakończenie po lądowaniu",
      "The upper limit is 500 feet AGL|Górna granica to 500 stóp nad poziomem terenu","Check the airspace use plan for today|Sprawdź plan użytkowania przestrzeni na dziś",
      "A new obstacle has been published|Opublikowano nową przeszkodę","The flight was cancelled due to a temporary restriction|Lot odwołano z powodu czasowego ograniczenia",
      "Give way to manned aircraft|Ustąp pierwszeństwa statkom załogowym","HEMS traffic has priority|Ruch HEMS ma pierwszeństwo",
      "This is an airspace infringement|To jest naruszenie przestrzeni powietrznej","Contact the tower before entering the zone|Skontaktuj się z wieżą przed wejściem do strefy",
      "The NOTAM is valid for 24 hours|NOTAM jest ważny przez 24 godziny"
    ]
  },
  "📻 Radio i ATC": {
    words: [
      "air traffic control|kontrola ruchu lotniczego/ATC","tower|wieża (kontroli lotniska)/wieża","approach control|kontrola zbliżania",
      "ground control|kontrola naziemna","frequency|częstotliwość","call sign|znak wywoławczy","readback|powtórzenie (instrukcji)/readback",
      "clearance|zezwolenie (kontroli)/zgoda","instruction|instrukcja/polecenie","position report|meldunek o pozycji","squawk|kod transpondera/squawk",
      "heading|kurs","altitude|wysokość (bezwzględna)/wysokość","height|wysokość (względna)/wysokość","traffic|ruch (inny statek)/ruch",
      "holding point|punkt oczekiwania","runway|droga startowa/pas startowy","taxiway|droga kołowania","apron|płyta postojowa",
      "threshold|próg (drogi startowej)/próg","final approach|podejście końcowe","circuit|krąg nadlotniskowy/krąg","downwind|z wiatrem (odcinek kręgu)/downwind",
      "go-around|odejście na drugi krąg","missed approach|nieudane podejście","emergency|niebezpieczeństwo/sytuacja awaryjna","distress|niebezpieczeństwo (Mayday)",
      "urgency|pilność (Pan-pan)","phonetic alphabet|alfabet fonetyczny","Mayday call|wezwanie Mayday","radio check|próba łączności","transmission|transmisja/nadawanie","silence|cisza (radiowa)/cisza","UTC|czas UTC/UTC"
    ],
    phrases: [
      "Roger|Przyjąłem/Zrozumiałem","Wilco|Wykonam","Affirm|Potwierdzam/Tak","Negative|Nie/Negatywnie","Say again|Powtórz",
      "Read back|Powtórz instrukcję","Stand by|Czekaj","Correction|Poprawka","Disregard|Zignoruj (ostatnią wiadomość)/Zignoruj",
      "How do you read?|Jak mnie słyszysz?","Read you five|Słyszę cię na pięć/Słyszę doskonale","Cleared for take-off|Zezwalam na start/Zgoda na start",
      "Cleared to land|Zezwalam na lądowanie/Zgoda na lądowanie","Line up and wait|Zajmij pas i czekaj","Hold short of the runway|Czekaj przed drogą startową",
      "Report when ready|Zgłoś gotowość","Contact tower on 118.5|Połącz się z wieżą na 118,5","Maintain 2000 feet|Utrzymuj 2000 stóp",
      "Climb to flight level 100|Wznoś się na poziom lotu 100","Descend to 3000 feet|Zniżaj się do 3000 stóp","Turn left heading 090|Skręć w lewo na kurs 090",
      "Traffic at your two o'clock|Ruch na twojej godzinie drugiej","Go around|Odejdź na drugi krąg","Mayday, Mayday, Mayday|Mayday, Mayday, Mayday/Wzywam pomocy",
      "Pan-pan, Pan-pan, Pan-pan|Pan-pan, Pan-pan, Pan-pan/Sytuacja pilna","Request permission to enter the control zone|Proszę o zgodę na wejście do strefy kontrolowanej",
      "Unable to comply|Nie mogę wykonać","Squawk 7000|Ustaw kod 7000","Expect delay|Spodziewaj się opóźnienia","Report position|Podaj pozycję"
    ]
  },
  "✈️ Lotnictwo ogólne": {
    words: [
      "aircraft|statek powietrzny/samolot","aeroplane|samolot","helicopter|śmigłowiec/helikopter","glider|szybowiec","airship|sterowiec","balloon|balon",
      "wing|skrzydło","wingspan|rozpiętość skrzydeł","fuselage|kadłub","tail|ogon/usterzenie","rudder|ster kierunku","elevator|ster wysokości",
      "aileron|lotka","flaps|klapy","landing gear|podwozie","engine|silnik","propeller|śmigło","rotor|wirnik","cockpit|kabina pilota/kokpit",
      "instrument panel|tablica przyrządów","altimeter|wysokościomierz","airspeed indicator|prędkościomierz","attitude indicator|sztuczny horyzont",
      "compass|kompas","autopilot|autopilot","fuel|paliwo","fuel tank|zbiornik paliwa","battery|akumulator/bateria","motor|silnik (elektryczny)/silnik",
      "electronic speed controller|regulator obrotów/ESC","flight controller|kontroler lotu","inertial measurement unit|jednostka pomiaru inercyjnego/IMU",
      "GNSS receiver|odbiornik GNSS","barometer|barometr","obstacle avoidance|unikanie przeszkód","lift|siła nośna","drag|opór","thrust|ciąg","weight|ciężar",
      "angle of attack|kąt natarcia","stall|przeciągnięcie","pitch|pochylenie","roll|przechylenie","yaw|odchylenie","throttle|przepustnica/gaz",
      "take-off|start","landing|lądowanie","hover|zawis","to hover|zawisać/wykonywać zawis","to climb|wznosić się","to descend|zniżać się/opadać",
      "to divert|odlecieć na lotnisko zapasowe/zmienić trasę","crew|załoga","captain|kapitan","first officer|drugi pilot","flight attendant|członek personelu pokładowego/steward",
      "pre-flight inspection|przegląd przedlotowy/kontrola przedlotowa","checklist|lista kontrolna/checklista","airworthiness|zdatność do lotu",
      "maintenance|obsługa techniczna","hangar|hangar","airport|lotnisko/port lotniczy","terminal|terminal","boarding pass|karta pokładowa","delay|opóźnienie"
    ],
    phrases: [
      "Perform the pre-flight inspection|Wykonaj przegląd przedlotowy","The aircraft is airworthy|Statek powietrzny jest zdatny do lotu",
      "Calibrate the compass before the flight|Skalibruj kompas przed lotem","Wait for a GNSS fix|Poczekaj na ustalenie pozycji GNSS",
      "The battery is running low|Bateria się wyczerpuje","The drone is out of range|Dron jest poza zasięgiem","Abort the mission|Przerwij misję",
      "Land as soon as possible|Ląduj tak szybko, jak to możliwe","Signal lost, returning to home|Utracono sygnał, powrót do punktu startu",
      "The propellers are damaged|Śmigła są uszkodzone","Keep the landing area clear|Utrzymuj miejsce lądowania wolne",
      "The flight lasted twenty minutes|Lot trwał dwadzieścia minut","We have a technical problem|Mamy problem techniczny",
      "The aircraft stalled|Samolot wszedł w przeciągnięcie","Fasten your seat belts|Zapnijcie pasy"
    ]
  }
});
