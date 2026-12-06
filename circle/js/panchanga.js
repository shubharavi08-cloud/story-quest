/* Kitty Party Circle — South Indian (Karnataka, amanta) panchanga for Bengaluru.
   Uses astronomy-engine (MIT) for the Sun and Moon; Lahiri ayanamsa; Indian Standard Time.
   Works in the browser (window.Astronomy) and in Node for testing. */
(function (root) {
const A = root.Astronomy || (typeof require !== 'undefined' ? require('astronomy-engine') : null);
const DAY = 864e5;
/* the place the panchanga is worked out for (default Bengaluru). setPlace() changes it for other states and countries. */
let PL = { id: 'blr', lat: 12.9716, lon: 77.5946, elev: 920, tz: 'Asia/Kolkata' };
let obs = new A.Observer(PL.lat, PL.lon, PL.elev);
/* time-zone offset (ms) at a moment; fixed for India, worked out with Intl for other countries (summer time included) */
const offCache = {};
function tzOff(d) {
  if (PL.tz === 'Asia/Kolkata') return 19800e3;
  const k = PL.tz + Math.floor(d.getTime() / 36e5); if (offCache[k] !== undefined) return offCache[k];
  let v = 0;
  try { const f = new Intl.DateTimeFormat('en-US', { timeZone: PL.tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
    const p = Object.fromEntries(f.formatToParts(d).filter(x => x.type !== 'literal').map(x => [x.type, +x.value]));
    v = Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second) - Math.floor(d.getTime() / 1000) * 1000 } catch (e) {}
  return (offCache[k] = v);
}
const mod = (x, m) => ((x % m) + m) % m;

const N = {
  kn: {
    tithi: ['ಪಾಡ್ಯ', 'ಬಿದಿಗೆ', 'ತದಿಗೆ', 'ಚೌತಿ', 'ಪಂಚಮಿ', 'ಷಷ್ಠಿ', 'ಸಪ್ತಮಿ', 'ಅಷ್ಟಮಿ', 'ನವಮಿ', 'ದಶಮಿ', 'ಏಕಾದಶಿ', 'ದ್ವಾದಶಿ', 'ತ್ರಯೋದಶಿ', 'ಚತುರ್ದಶಿ', 'ಹುಣ್ಣಿಮೆ', 'ಅಮಾವಾಸ್ಯೆ'],
    paksha: ['ಶುಕ್ಲ ಪಕ್ಷ', 'ಕೃಷ್ಣ ಪಕ್ಷ'],
    nak: ['ಅಶ್ವಿನಿ', 'ಭರಣಿ', 'ಕೃತ್ತಿಕಾ', 'ರೋಹಿಣಿ', 'ಮೃಗಶಿರ', 'ಆರ್ದ್ರಾ', 'ಪುನರ್ವಸು', 'ಪುಷ್ಯ', 'ಆಶ್ಲೇಷ', 'ಮಘ', 'ಪುಬ್ಬ', 'ಉತ್ತರ', 'ಹಸ್ತ', 'ಚಿತ್ತ', 'ಸ್ವಾತಿ', 'ವಿಶಾಖ', 'ಅನುರಾಧ', 'ಜ್ಯೇಷ್ಠ', 'ಮೂಲ', 'ಪೂರ್ವಾಷಾಢ', 'ಉತ್ತರಾಷಾಢ', 'ಶ್ರವಣ', 'ಧನಿಷ್ಠ', 'ಶತಭಿಷ', 'ಪೂರ್ವಾಭಾದ್ರ', 'ಉತ್ತರಾಭಾದ್ರ', 'ರೇವತಿ'],
    yoga: ['ವಿಷ್ಕಂಭ', 'ಪ್ರೀತಿ', 'ಆಯುಷ್ಮಾನ್', 'ಸೌಭಾಗ್ಯ', 'ಶೋಭನ', 'ಅತಿಗಂಡ', 'ಸುಕರ್ಮ', 'ಧೃತಿ', 'ಶೂಲ', 'ಗಂಡ', 'ವೃದ್ಧಿ', 'ಧ್ರುವ', 'ವ್ಯಾಘಾತ', 'ಹರ್ಷಣ', 'ವಜ್ರ', 'ಸಿದ್ಧಿ', 'ವ್ಯತೀಪಾತ', 'ವರೀಯಾನ್', 'ಪರಿಘ', 'ಶಿವ', 'ಸಿದ್ಧ', 'ಸಾಧ್ಯ', 'ಶುಭ', 'ಶುಕ್ಲ', 'ಬ್ರಹ್ಮ', 'ಐಂದ್ರ', 'ವೈಧೃತಿ'],
    karana: ['ಕಿಂಸ್ತುಘ್ನ', 'ಬವ', 'ಬಾಲವ', 'ಕೌಲವ', 'ತೈತಿಲ', 'ಗರಜ', 'ವಣಿಜ', 'ವಿಷ್ಟಿ', 'ಶಕುನಿ', 'ಚತುಷ್ಪಾದ', 'ನಾಗ'],
    masa: ['ಚೈತ್ರ', 'ವೈಶಾಖ', 'ಜ್ಯೇಷ್ಠ', 'ಆಷಾಢ', 'ಶ್ರಾವಣ', 'ಭಾದ್ರಪದ', 'ಆಶ್ವಯುಜ', 'ಕಾರ್ತಿಕ', 'ಮಾರ್ಗಶಿರ', 'ಪುಷ್ಯ', 'ಮಾಘ', 'ಫಾಲ್ಗುಣ'],
    adhika: 'ಅಧಿಕ', masaWord: 'ಮಾಸ',
    ritu: ['ವಸಂತ', 'ಗ್ರೀಷ್ಮ', 'ವರ್ಷ', 'ಶರದ್', 'ಹೇಮಂತ', 'ಶಿಶಿರ'], rituWord: 'ಋತು',
    ayana: ['ಉತ್ತರಾಯಣ', 'ದಕ್ಷಿಣಾಯನ'],
    rashi: ['ಮೇಷ', 'ವೃಷಭ', 'ಮಿಥುನ', 'ಕಟಕ', 'ಸಿಂಹ', 'ಕನ್ಯಾ', 'ತುಲಾ', 'ವೃಶ್ಚಿಕ', 'ಧನು', 'ಮಕರ', 'ಕುಂಭ', 'ಮೀನ'],
    vara: ['ಭಾನುವಾರ', 'ಸೋಮವಾರ', 'ಮಂಗಳವಾರ', 'ಬುಧವಾರ', 'ಗುರುವಾರ', 'ಶುಕ್ರವಾರ', 'ಶನಿವಾರ'],
    sam: ['ಪ್ರಭವ', 'ವಿಭವ', 'ಶುಕ್ಲ', 'ಪ್ರಮೋದೂತ', 'ಪ್ರಜೋತ್ಪತ್ತಿ', 'ಆಂಗೀರಸ', 'ಶ್ರೀಮುಖ', 'ಭಾವ', 'ಯುವ', 'ಧಾತು', 'ಈಶ್ವರ', 'ಬಹುಧಾನ್ಯ', 'ಪ್ರಮಾಥಿ', 'ವಿಕ್ರಮ', 'ವೃಷ', 'ಚಿತ್ರಭಾನು', 'ಸ್ವಭಾನು', 'ತಾರಣ', 'ಪಾರ್ಥಿವ', 'ವ್ಯಯ', 'ಸರ್ವಜಿತ್', 'ಸರ್ವಧಾರಿ', 'ವಿರೋಧಿ', 'ವಿಕೃತಿ', 'ಖರ', 'ನಂದನ', 'ವಿಜಯ', 'ಜಯ', 'ಮನ್ಮಥ', 'ದುರ್ಮುಖಿ', 'ಹೇವಿಳಂಬಿ', 'ವಿಳಂಬಿ', 'ವಿಕಾರಿ', 'ಶಾರ್ವರಿ', 'ಪ್ಲವ', 'ಶುಭಕೃತ್', 'ಶೋಭಕೃತ್', 'ಕ್ರೋಧಿ', 'ವಿಶ್ವಾವಸು', 'ಪರಾಭವ', 'ಪ್ಲವಂಗ', 'ಕೀಲಕ', 'ಸೌಮ್ಯ', 'ಸಾಧಾರಣ', 'ವಿರೋಧಿಕೃತ್', 'ಪರಿಧಾವಿ', 'ಪ್ರಮಾದೀಚ', 'ಆನಂದ', 'ರಾಕ್ಷಸ', 'ನಳ', 'ಪಿಂಗಳ', 'ಕಾಳಯುಕ್ತಿ', 'ಸಿದ್ಧಾರ್ಥಿ', 'ರೌದ್ರಿ', 'ದುರ್ಮತಿ', 'ದುಂದುಭಿ', 'ರುಧಿರೋದ್ಗಾರಿ', 'ರಕ್ತಾಕ್ಷಿ', 'ಕ್ರೋಧನ', 'ಅಕ್ಷಯ'],
    samWord: 'ಸಂವತ್ಸರ', shaka: 'ಶಾಲಿವಾಹನ ಶಕ'
  },
  hi: {
    tithi: ['प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पंचमी', 'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी', 'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी', 'पूर्णिमा', 'अमावस्या'],
    paksha: ['शुक्ल पक्ष', 'कृष्ण पक्ष'],
    nak: ['अश्विनी', 'भरणी', 'कृत्तिका', 'रोहिणी', 'मृगशिरा', 'आर्द्रा', 'पुनर्वसु', 'पुष्य', 'आश्लेषा', 'मघा', 'पूर्वा फाल्गुनी', 'उत्तरा फाल्गुनी', 'हस्त', 'चित्रा', 'स्वाति', 'विशाखा', 'अनुराधा', 'ज्येष्ठा', 'मूल', 'पूर्वाषाढ़ा', 'उत्तराषाढ़ा', 'श्रवण', 'धनिष्ठा', 'शतभिषा', 'पूर्वा भाद्रपद', 'उत्तरा भाद्रपद', 'रेवती'],
    yoga: ['विष्कुंभ', 'प्रीति', 'आयुष्मान', 'सौभाग्य', 'शोभन', 'अतिगंड', 'सुकर्मा', 'धृति', 'शूल', 'गंड', 'वृद्धि', 'ध्रुव', 'व्याघात', 'हर्षण', 'वज्र', 'सिद्धि', 'व्यतीपात', 'वरीयान', 'परिघ', 'शिव', 'सिद्ध', 'साध्य', 'शुभ', 'शुक्ल', 'ब्रह्म', 'इंद्र', 'वैधृति'],
    karana: ['किंस्तुघ्न', 'बव', 'बालव', 'कौलव', 'तैतिल', 'गर', 'वणिज', 'विष्टि (भद्रा)', 'शकुनि', 'चतुष्पद', 'नाग'],
    masa: ['चैत्र', 'वैशाख', 'ज्येष्ठ', 'आषाढ़', 'श्रावण', 'भाद्रपद', 'आश्विन', 'कार्तिक', 'मार्गशीर्ष', 'पौष', 'माघ', 'फाल्गुन'],
    adhika: 'अधिक', masaWord: 'मास',
    ritu: ['वसंत', 'ग्रीष्म', 'वर्षा', 'शरद', 'हेमंत', 'शिशिर'], rituWord: 'ऋतु',
    ayana: ['उत्तरायण', 'दक्षिणायन'],
    rashi: ['मेष', 'वृषभ', 'मिथुन', 'कर्क', 'सिंह', 'कन्या', 'तुला', 'वृश्चिक', 'धनु', 'मकर', 'कुंभ', 'मीन'],
    vara: ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'],
    sam: ['प्रभव', 'विभव', 'शुक्ल', 'प्रमोद', 'प्रजापति', 'आंगिरस', 'श्रीमुख', 'भाव', 'युवा', 'धाता', 'ईश्वर', 'बहुधान्य', 'प्रमाथी', 'विक्रम', 'वृष', 'चित्रभानु', 'स्वभानु', 'तारण', 'पार्थिव', 'व्यय', 'सर्वजित', 'सर्वधारी', 'विरोधी', 'विकृति', 'खर', 'नंदन', 'विजय', 'जय', 'मन्मथ', 'दुर्मुख', 'हेमलंब', 'विलंब', 'विकारी', 'शार्वरी', 'प्लव', 'शुभकृत', 'शोभकृत', 'क्रोधी', 'विश्वावसु', 'पराभव', 'प्लवंग', 'कीलक', 'सौम्य', 'साधारण', 'विरोधकृत', 'परिधावी', 'प्रमादी', 'आनंद', 'राक्षस', 'नल', 'पिंगल', 'कालयुक्त', 'सिद्धार्थी', 'रौद्र', 'दुर्मति', 'दुंदुभि', 'रुधिरोद्गारी', 'रक्ताक्षी', 'क्रोधन', 'अक्षय'],
    samWord: 'संवत्सर', shaka: 'शालिवाहन शक'
  },
  en: {
    tithi: ['Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Purnima (full moon)', 'Amavasya (new moon)'],
    paksha: ['Shukla Paksha (waxing)', 'Krishna Paksha (waning)'],
    nak: ['Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'],
    yoga: ['Vishkambha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana', 'Atiganda', 'Sukarma', 'Dhriti', 'Shula', 'Ganda', 'Vriddhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra', 'Siddhi', 'Vyatipata', 'Variyan', 'Parigha', 'Shiva', 'Siddha', 'Sadhya', 'Shubha', 'Shukla', 'Brahma', 'Indra', 'Vaidhriti'],
    karana: ['Kimstughna', 'Bava', 'Balava', 'Kaulava', 'Taitila', 'Garaja', 'Vanija', 'Vishti', 'Shakuni', 'Chatushpada', 'Naga'],
    masa: ['Chaitra', 'Vaishakha', 'Jyeshtha', 'Ashadha', 'Shravana', 'Bhadrapada', 'Ashwija', 'Kartika', 'Margashira', 'Pushya', 'Magha', 'Phalguna'],
    adhika: 'Adhika', masaWord: 'Masa',
    ritu: ['Vasanta', 'Grishma', 'Varsha', 'Sharad', 'Hemanta', 'Shishira'], rituWord: 'Ritu',
    ayana: ['Uttarayana', 'Dakshinayana'],
    rashi: ['Mesha', 'Vrishabha', 'Mithuna', 'Karka', 'Simha', 'Kanya', 'Tula', 'Vrishchika', 'Dhanu', 'Makara', 'Kumbha', 'Meena'],
    vara: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    sam: ['Prabhava', 'Vibhava', 'Shukla', 'Pramoduta', 'Prajotpatti', 'Angirasa', 'Shrimukha', 'Bhava', 'Yuva', 'Dhatu', 'Ishvara', 'Bahudhanya', 'Pramathi', 'Vikrama', 'Vrisha', 'Chitrabhanu', 'Svabhanu', 'Tarana', 'Parthiva', 'Vyaya', 'Sarvajit', 'Sarvadhari', 'Virodhi', 'Vikriti', 'Khara', 'Nandana', 'Vijaya', 'Jaya', 'Manmatha', 'Durmukhi', 'Hevilambi', 'Vilambi', 'Vikari', 'Sharvari', 'Plava', 'Shubhakrit', 'Shobhakrit', 'Krodhi', 'Vishvavasu', 'Parabhava', 'Plavanga', 'Kilaka', 'Saumya', 'Sadharana', 'Virodhikrit', 'Paridhavi', 'Pramadicha', 'Ananda', 'Rakshasa', 'Nala', 'Pingala', 'Kalayukti', 'Siddharthi', 'Raudri', 'Durmati', 'Dundubhi', 'Rudhirodgari', 'Raktakshi', 'Krodhana', 'Akshaya'],
    samWord: 'Samvatsara', shaka: 'Shalivahana Shaka'
  }
};

/* festivals: masa (0 = Chaitra), tithi number 1–30 (16–30 = Krishna), when the tithi must hold */
const FEST = [
  { id: 'ugadi', m: 0, t: 1, at: 'rise', kn: 'ಯುಗಾದಿ', en: 'Ugadi', hi: 'युगादि' },
  { id: 'ramanavami', m: 0, t: 9, at: 'rise', kn: 'ಶ್ರೀ ರಾಮ ನವಮಿ', en: 'Sri Rama Navami', hi: 'श्री राम नवमी' },
  { id: 'akshaya', m: 1, t: 3, at: 'rise', kn: 'ಅಕ್ಷಯ ತೃತೀಯ', en: 'Akshaya Tritiya', hi: 'अक्षय तृतीया' },
  { id: 'shankara', m: 1, t: 5, at: 'rise', kn: 'ಶಂಕರ ಜಯಂತಿ', en: 'Shankara Jayanti', hi: 'शंकर जयंती' },
  { id: 'narasimha', m: 1, t: 14, at: 'set', kn: 'ನರಸಿಂಹ ಜಯಂತಿ', en: 'Narasimha Jayanti', hi: 'नरसिंह जयंती' },
  { id: 'ashadhi', m: 3, t: 11, at: 'rise', kn: 'ಆಷಾಢ ಏಕಾದಶಿ', en: 'Ashadhi Ekadashi', hi: 'आषाढ़ी एकादशी' },
  { id: 'gurupurnima', m: 3, t: 15, at: 'rise', kn: 'ಗುರು ಪೂರ್ಣಿಮೆ', en: 'Guru Purnima', hi: 'गुरु पूर्णिमा' },
  { id: 'nagapanchami', m: 4, t: 5, at: 'rise', kn: 'ನಾಗರ ಪಂಚಮಿ', en: 'Nagara Panchami', hi: 'नाग पंचमी' },
  { id: 'upakarma', m: 4, t: 15, at: 'rise', kn: 'ರಕ್ಷಾ ಬಂಧನ, ಉಪಾಕರ್ಮ', en: 'Raksha Bandhan, Upakarma', hi: 'रक्षा बंधन, उपाकर्म' },
  { id: 'janmashtami', m: 4, t: 23, at: 'midnight', kn: 'ಶ್ರೀ ಕೃಷ್ಣ ಜನ್ಮಾಷ್ಟಮಿ', en: 'Sri Krishna Janmashtami', hi: 'श्री कृष्ण जन्माष्टमी' },
  { id: 'gowri', m: 5, t: 3, at: 'rise', kn: 'ಸ್ವರ್ಣ ಗೌರಿ ವ್ರತ', en: 'Swarna Gowri Vrata', hi: 'स्वर्ण गौरी व्रत' },
  { id: 'ganesha', m: 5, t: 4, at: 'noon', kn: 'ಗಣೇಶ ಚತುರ್ಥಿ', en: 'Ganesha Chaturthi', hi: 'गणेश चतुर्थी' },
  { id: 'rishipanchami', m: 5, t: 5, at: 'noon', kn: 'ಋಷಿ ಪಂಚಮಿ', en: 'Rishi Panchami', hi: 'ऋषि पंचमी' },
  { id: 'ananta', m: 5, t: 14, at: 'rise', kn: 'ಅನಂತ ಚತುರ್ದಶಿ', en: 'Ananta Chaturdashi', hi: 'अनंत चतुर्दशी' },
  { id: 'mahalaya', m: 5, t: 30, at: 'rise', kn: 'ಮಹಾಲಯ ಅಮಾವಾಸ್ಯೆ', en: 'Mahalaya Amavasya', hi: 'महालया अमावस्या' },
  { id: 'navaratri', m: 6, t: 1, at: 'rise', kn: 'ನವರಾತ್ರಿ ಆರಂಭ', en: 'Navaratri begins', hi: 'नवरात्रि आरंभ' },
  { id: 'saraswati', m: 6, t: 7, at: 'rise', kn: 'ಸರಸ್ವತಿ ಪೂಜೆ', en: 'Saraswati Puja', hi: 'सरस्वती पूजा' },
  { id: 'ayudha', m: 6, t: 9, at: 'rise', kn: 'ಆಯುಧ ಪೂಜೆ, ಮಹಾನವಮಿ', en: 'Ayudha Puja, Mahanavami', hi: 'आयुध पूजा, महानवमी' },
  { id: 'vijayadashami', m: 6, t: 10, at: 'rise', kn: 'ವಿಜಯದಶಮಿ (ದಸರಾ)', en: 'Vijayadashami (Dasara)', hi: 'विजयादशमी (दशहरा)' },
  { id: 'naraka', m: 6, t: 29, at: 'rise', kn: 'ನರಕ ಚತುರ್ದಶಿ', en: 'Naraka Chaturdashi', hi: 'नरक चतुर्दशी' },
  { id: 'deepavali', m: 6, t: 30, at: 'set', kn: 'ದೀಪಾವಳಿ ಲಕ್ಷ್ಮೀ ಪೂಜೆ', en: 'Deepavali Lakshmi Puja', hi: 'दीपावली लक्ष्मी पूजा' },
  { id: 'balipadyami', m: 7, t: 1, at: 'rise', kn: 'ಬಲಿಪಾಡ್ಯಮಿ', en: 'Bali Padyami', hi: 'बलि प्रतिपदा' },
  { id: 'tulasi', m: 7, t: 12, at: 'rise', kn: 'ತುಳಸಿ ಹಬ್ಬ', en: 'Tulasi Habba', hi: 'तुलसी विवाह' },
  { id: 'kartikapurnima', m: 7, t: 15, at: 'rise', kn: 'ಕಾರ್ತಿಕ ಹುಣ್ಣಿಮೆ', en: 'Kartika Purnima', hi: 'कार्तिक पूर्णिमा' },
  { id: 'shashti', m: 8, t: 6, at: 'rise', kn: 'ಸುಬ್ರಹ್ಮಣ್ಯ ಷಷ್ಠಿ', en: 'Subrahmanya Shashti', hi: 'सुब्रह्मण्य षष्ठी' },
  { id: 'hanuman', m: 8, t: 13, at: 'rise', kn: 'ಹನುಮಾನ್ ಜಯಂತಿ', en: 'Hanuman Jayanti', hi: 'हनुमान जयंती' },
  { id: 'datta', m: 8, t: 15, at: 'rise', kn: 'ದತ್ತ ಜಯಂತಿ', en: 'Datta Jayanti', hi: 'दत्त जयंती' },
  { id: 'vasantapanchami', m: 10, t: 5, at: 'rise', kn: 'ವಸಂತ ಪಂಚಮಿ', en: 'Vasanta Panchami', hi: 'वसंत पंचमी' },
  { id: 'rathasaptami', m: 10, t: 7, at: 'rise', kn: 'ರಥಸಪ್ತಮಿ', en: 'Ratha Saptami', hi: 'रथ सप्तमी' },
  { id: 'shivaratri', m: 10, t: 29, at: 'midnight', kn: 'ಮಹಾ ಶಿವರಾತ್ರಿ', en: 'Maha Shivaratri', hi: 'महाशिवरात्रि' },
  { id: 'holi', m: 11, t: 15, at: 'rise', kn: 'ಹೋಳಿ ಹುಣ್ಣಿಮೆ', en: 'Holi', hi: 'होली पूर्णिमा' }
];
/* more lunar festivals kept by other states (same rules: amanta month, tithi, when it must hold). 'moon' = at moonrise */
FEST.push(
  { id: 'hanumanN', m: 0, t: 15, at: 'rise', kn: 'ಹನುಮಾನ್ ಜಯಂತಿ (ಚೈತ್ರ)', en: 'Hanuman Jayanti', hi: 'हनुमान जयंती' },
  { id: 'rathyatra', m: 3, t: 2, at: 'rise', kn: 'ಜಗನ್ನಾಥ ರಥಯಾತ್ರೆ', en: 'Jagannath Rath Yatra', hi: 'जगन्नाथ रथ यात्रा' },
  { id: 'hariyali', m: 4, t: 3, at: 'rise', kn: 'ಹರಿಯಾಲಿ ತೀಜ್', en: 'Hariyali Teej', hi: 'हरियाली तीज' },
  { id: 'kajari', m: 4, t: 18, at: 'moon', kn: 'ಕಜರಿ ತೀಜ್', en: 'Kajari Teej', hi: 'कजरी तीज' },
  { id: 'durgasaptami', m: 6, t: 7, at: 'rise', kn: 'ದುರ್ಗಾ ಪೂಜೆ: ಮಹಾ ಸಪ್ತಮಿ', en: 'Durga Puja: Maha Saptami', hi: 'दुर्गा पूजा: महा सप्तमी' },
  { id: 'durgaashtami', m: 6, t: 8, at: 'rise', kn: 'ದುರ್ಗಾಷ್ಟಮಿ', en: 'Durga Ashtami', hi: 'दुर्गा अष्टमी' },
  { id: 'kojagari', m: 6, t: 15, at: 'midnight', kn: 'ಕೋಜಾಗರಿ ಹುಣ್ಣಿಮೆ', en: 'Kojagari Purnima (Lakshmi Puja)', hi: 'कोजागरी पूर्णिमा (लक्ष्मी पूजा)' },
  { id: 'karvachauth', m: 6, t: 19, at: 'moon', kn: 'ಕರ್ವಾ ಚೌತ್', en: 'Karva Chauth', hi: 'करवा चौथ' },
  { id: 'ahoi', m: 6, t: 23, at: 'set', kn: 'ಅಹೋಯಿ ಅಷ್ಟಮಿ', en: 'Ahoi Ashtami', hi: 'अहोई अष्टमी' },
  { id: 'dhanteras', m: 6, t: 28, at: 'set', kn: 'ಧನ ತ್ರಯೋದಶಿ', en: 'Dhanteras', hi: 'धनतेरस' },
  { id: 'kalipuja', m: 6, t: 30, at: 'midnight', kn: 'ಕಾಳಿ ಪೂಜೆ', en: 'Kali Puja', hi: 'काली पूजा' },
  { id: 'govardhan', m: 7, t: 1, at: 'rise', kn: 'ಗೋವರ್ಧನ ಪೂಜೆ', en: 'Govardhan Puja', hi: 'गोवर्धन पूजा' },
  { id: 'bhaidooj', m: 7, t: 2, at: 'noon', kn: 'ಭಾಯಿ ದೂಜ್ (ಯಮ ದ್ವಿತೀಯ)', en: 'Bhai Dooj', hi: 'भाई दूज' },
  { id: 'chhath', m: 7, t: 6, at: 'rise', kn: 'ಛಠ್ ಪೂಜೆ', en: 'Chhath Puja', hi: 'छठ पूजा' },
  { id: 'devuthani', m: 7, t: 11, at: 'rise', kn: 'ಉತ್ಥಾನ ಏಕಾದಶಿ', en: 'Dev Uthani Ekadashi', hi: 'देवउठनी एकादशी' },
  { id: 'dhulandi', m: 11, t: 16, at: 'rise', kn: 'ಬಣ್ಣದ ಹೋಳಿ', en: 'Holi (colours)', hi: 'रंगों की होली' },
  { id: 'dussehra', m: 6, t: 10, at: 'aparahna', kn: 'ದಸರಾ (ವಿಜಯದಶಮಿ)', en: 'Dussehra (Vijayadashami)', hi: 'दशहरा (विजयादशमी)' },
  { id: 'savitri', m: 1, t: 30, at: 'rise', kn: 'ಸಾವಿತ್ರಿ ಅಮಾವಾಸ್ಯೆ', en: 'Savitri Amavasya', hi: 'सावित्री अमावस्या' },
  { id: 'jhulana', m: 4, t: 15, at: 'set', kn: 'ಝುಲನ ಹುಣ್ಣಿಮೆ', en: 'Jhulana Purnima', hi: 'झूलन पूर्णिमा' },
  { id: 'rangpanchami', m: 11, t: 20, at: 'rise', kn: 'ರಂಗಪಂಚಮಿ', en: 'Rang Panchami', hi: 'रंग पंचमी' }
);
/* one festival, many names: how each culture calls the same day */
const ALIAS = {
  ugadi: { mh: { en: 'Gudi Padwa', kn: 'ಗುಡಿ ಪಾಡ್ವಾ', hi: 'गुड़ी पड़वा' }, north: { en: 'Chaitra Navratri begins, Hindu New Year', kn: 'ಚೈತ್ರ ನವರಾತ್ರಿ ಆರಂಭ', hi: 'चैत्र नवरात्रि आरंभ, हिंदू नववर्ष' }, sindhi: { en: 'Cheti Chand', kn: 'ಚೇಟಿ ಚಾಂದ್', hi: 'चेटी चंड' } },
  vijayadashami: { north: { en: 'Dussehra', kn: 'ದಸರಾ', hi: 'दशहरा' }, bengal: { en: 'Vijaya Dashami', kn: 'ವಿಜಯ ದಶಮಿ', hi: 'विजया दशमी' } },
  deepavali: { north: { en: 'Diwali Lakshmi Puja', kn: 'ದೀಪಾವಳಿ ಲಕ್ಷ್ಮೀ ಪೂಜೆ', hi: 'दिवाली लक्ष्मी पूजा' } },
  naraka: { tn: { en: 'Deepavali', kn: 'ದೀಪಾವಳಿ', hi: 'दीपावली' }, north: { en: 'Choti Diwali', kn: 'ಛೋಟಿ ದೀಪಾವಳಿ', hi: 'छोटी दिवाली' } },
  balipadyami: { gujarat: { en: 'Bestu Varas (Gujarati New Year)', kn: 'ಗುಜರಾತಿ ಹೊಸ ವರ್ಷ', hi: 'बेसतु वरस (गुजराती नववर्ष)' }, mh: { en: 'Diwali Padwa', kn: 'ದೀಪಾವಳಿ ಪಾಡ್ವಾ', hi: 'दिवाली पड़वा' } },
  bhaidooj: { mh: { en: 'Bhau Beej', kn: 'ಭಾವು ಬೀಜ್', hi: 'भाऊ बीज' }, bengal: { en: 'Bhai Phonta', kn: 'ಭಾಯಿ ಫೋಂಟಾ', hi: 'भाई फोंटा' }, gujarat: { en: 'Bhai Beej', kn: 'ಭಾಯಿ ಬೀಜ್', hi: 'भाई बीज' } },
  upakarma: { north: { en: 'Raksha Bandhan', kn: 'ರಕ್ಷಾ ಬಂಧನ', hi: 'रक्षा बंधन' }, mh: { en: 'Raksha Bandhan, Narali Purnima', kn: 'ರಕ್ಷಾ ಬಂಧನ, ನಾರಳಿ ಪೂರ್ಣಿಮೆ', hi: 'रक्षा बंधन, नारली पूर्णिमा' } },
  kartikapurnima: { punjab: { en: 'Guru Nanak Jayanti (Gurpurab)', kn: 'ಗುರು ನಾನಕ್ ಜಯಂತಿ', hi: 'गुरु नानक जयंती (गुरुपर्व)' }, north: { en: 'Kartik Purnima, Dev Deepawali', kn: 'ಕಾರ್ತಿಕ ಹುಣ್ಣಿಮೆ', hi: 'कार्तिक पूर्णिमा, देव दीपावली' } },
  vasantapanchami: { bengal: { en: 'Saraswati Puja', kn: 'ಸರಸ್ವತಿ ಪೂಜೆ', hi: 'सरस्वती पूजा' } },
  ganesha: { tn: { en: 'Vinayaka Chathurthi', kn: 'ವಿನಾಯಕ ಚತುರ್ಥಿ', hi: 'विनायक चतुर्थी' }, ap: { en: 'Vinayaka Chavithi', kn: 'ವಿನಾಯಕ ಚವಿತಿ', hi: 'विनायक चविथि' } },
  holi: { bengal: { en: 'Dol Jatra (Holi)', kn: 'ದೋಲ್ ಜಾತ್ರಾ', hi: 'डोल जात्रा' } },
  mahalaya: { ap: { en: 'Mahalaya Amavasya, Bathukamma begins', kn: 'ಬತುಕಮ್ಮ ಆರಂಭ', hi: 'महालया, बतुकम्मा आरंभ' } },
  dhulandi: { mh: { en: 'Dhulivandan', kn: 'ಧುಳಿವಂದನ', hi: 'धुलिवंदन' }, punjab: { en: 'Holi, Hola Mohalla', kn: 'ಹೋಳಿ, ಹೋಲಾ ಮೊಹಲ್ಲಾ', hi: 'होली, होला मोहल्ला' } }
};


/* ---------- astronomy ---------- */
const ayanamsa = d => { const T = (A.MakeTime(d).ut) / 36525; return 23.85709 + 1.396971 * T + 0.0003086 * T * T }; // Lahiri, degrees
const sunTrop = d => A.SunPosition(d).elon;
const moonTrop = d => A.EclipticGeoMoon(d).lon;
const sunSid = d => mod(sunTrop(d) - ayanamsa(d), 360);
const moonSid = d => mod(moonTrop(d) - ayanamsa(d), 360);
const elong = d => mod(moonTrop(d) - sunTrop(d), 360);       // 0..360, tithi measure
const yogaArc = d => mod(sunSid(d) + moonSid(d), 360);

/* when does f (an increasing angle, wrapping at 360) next reach target? search forward from d */
function reach(f, d, target, maxHours) {
  const gap = x => mod(target - f(x), 360);
  let a = d, ga = gap(a), stepH = 2;
  if (ga < 1e-7) return d;
  let b = null;
  for (let h = stepH; h <= maxHours; h += stepH) {
    const x = new Date(d.getTime() + h * 3600e3), g = gap(x);
    if (g > ga + 180 || g < 1e-9) { b = x; break }      // wrapped past the target
    a = x; ga = g;
  }
  if (!b) return null;
  for (let i = 0; i < 30; i++) { const m = new Date((a.getTime() + b.getTime()) / 2); const g = gap(m); if (g > ga + 180 || g < 1e-9) b = m; else { a = m; ga = g } }
  return b;
}

/* civil day at the chosen place: y, m (0-based), d → its local midnight as a UTC Date */
const istMidnight = (y, m, d) => { const g = Date.UTC(y, m, d); let t = g - tzOff(new Date(g)); t = g - tzOff(new Date(t)); return new Date(t) };
function riseSet(body, dir, from) { const r = A.SearchRiseSet(body, obs, dir, from, 1.2); return r ? r.date : null }

/* new moons, found once and kept (astronomy-engine's own fast search) */
const NM = [];
function newMoonBefore(d) {
  if (!NM.length) NM.push(A.SearchMoonPhase(0, new Date(d.getTime() - 32 * DAY), 32).date);
  while (NM[0] > d) NM.unshift(A.SearchMoonPhase(0, new Date(NM[0].getTime() - 32 * DAY), 31).date); // keep the list unbroken
  while (NM[NM.length - 1] <= d) NM.push(A.SearchMoonPhase(0, new Date(NM[NM.length - 1].getTime() + DAY), 35).date);
  let i = NM.length - 2; while (NM[i] > d) i--;
  return [NM[i], NM[i + 1]];
}
/* the lunar month (amanta) a moment belongs to; Chaitra = 0 */
function lunarMonth(d) {
  const [start, end] = newMoonBefore(d);
  const s1 = Math.floor(sunSid(start) / 30), s2 = Math.floor(sunSid(end) / 30);
  return { idx: (s1 + 1) % 12, adhika: s1 === s2, start, end };
}
/* next time the moon-sun angle reaches a multiple of 12 or 6 degrees */
const phaseReach = (d, target) => { const r = A.SearchMoonPhase(mod(target, 360), d, 3); return r ? r.date : null };

let cache = {};
function day(y, m, d) {
  const key = y + '-' + m + '-' + d; if (cache[key]) return cache[key];
  const mid = istMidnight(y, m, d), nextMid = new Date(mid.getTime() + DAY);
  const rise = riseSet(A.Body.Sun, +1, mid), set = riseSet(A.Body.Sun, -1, rise);
  const nextRise = riseSet(A.Body.Sun, +1, new Date(rise.getTime() + 3600e3));
  const moonrise = riseSet(A.Body.Moon, +1, mid), moonset = riseSet(A.Body.Moon, -1, mid);
  const tithiAt = x => Math.floor(elong(x) / 12);          // 0..29
  // list each limb that holds at sunrise and any that start before the next sunrise
  const seq = (f, size, count, fast) => {
    const out = []; let t = rise, guard = 0;
    while (t < nextRise && guard++ < 4) {
      const i = Math.floor(f(t) / size) % count;
      const end = fast ? phaseReach(t, (i + 1) * size) : reach(f, t, ((i + 1) * size) % 360, 36);
      out.push({ i, end: end && end < nextRise ? end : end, ends: end });
      if (!end || end >= nextRise) break;
      t = new Date(end.getTime() + 60e3);
    }
    return out;
  };
  const tithis = seq(elong, 12, 30, true);
  const naks = seq(moonSid, 360 / 27, 27);
  const yogas = seq(yogaArc, 360 / 27, 27);
  const kar = seq(elong, 6, 60, true);
  const lm = lunarMonth(rise);
  const t0 = tithis[0].i;
  const dayLen = set - rise, part = dayLen / 8;
  const wd = new Date(Date.UTC(y, m, d)).getUTCDay();
  const seg = n => ({ from: new Date(rise.getTime() + (n - 1) * part), to: new Date(rise.getTime() + n * part) });
  const rahu = seg([8, 2, 7, 5, 6, 4, 3][wd]), yama = seg([5, 4, 3, 2, 1, 7, 6][wd]), gulika = seg([7, 6, 5, 4, 3, 2, 1][wd]);
  const muhurta = dayLen / 15;
  const abhijit = { from: new Date(rise.getTime() + 7 * muhurta), to: new Date(rise.getTime() + 8 * muhurta) };
  const ss = sunSid(rise), ssNext = sunSid(nextRise);
  const sign = Math.floor(ss / 30), signNext = Math.floor(ssNext / 30);
  const sankranti = signNext !== sign ? { sign: signNext, at: reach(sunSid, rise, signNext * 30, 30) } : null;
  const gy = y, shakaYear = gy - 78 - ((m < 5 && lm.idx >= 9) ? 1 : 0);
  const sam = mod(shakaYear + 11, 60);
  const ritu = Math.floor(lm.idx / 2);
  const uttarayana = ss >= 270 || ss < 90;
  const paksha = t0 < 15 ? 0 : 1;
  const r = { y, m, d, wd, rise, set, nextRise, moonrise, moonset, tithis, naks, yogas, kar, masa: lm.idx, adhika: lm.adhika, paksha,
    masaP: paksha === 1 && !lm.adhika ? (lm.idx + 1) % 12 : lm.idx,   // purnimanta (North India): the dark half belongs to the next month
    ritu, ayana: uttarayana ? 0 : 1, sam, shaka: shakaYear, sunSign: sign, moonSign: Math.floor(moonSid(rise) / 30), sankranti, rahu, yama, gulika, abhijit,
    tithiAt: x => tithiAt(x), monthAt: x => lunarMonth(x), noon: new Date(rise.getTime() + dayLen / 2), midnight: new Date(nextMid.getTime() - 60e3),
    phase: elong(new Date(mid.getTime() + DAY / 2)) };
  cache[key] = r; return r;
}

/* festivals on one civil day (Karnataka custom): a tithi that touches no sunrise is kept on the day it runs */
let fCache = {};
function rulesHold(p) {
  const out = [];
  FEST.forEach(f => {
    if (f.at === 'rise') {
      // the tithi at sunrise, or a short tithi that starts and ends between this sunrise and the next
      const hits = p.tithis.filter((x, k) => x.i + 1 === f.t && (k === 0 || (x.ends && x.ends < p.nextRise)));
      for (const x of hits) { const at = x === p.tithis[0] ? p.rise : new Date(x.ends.getTime() - 60e3); const lm = p.monthAt(at); if (lm.idx === f.m && !lm.adhika) { out.push(f); break } }
      return;
    }
    const at = f.at === 'noon' ? p.noon : f.at === 'set' ? new Date(p.set.getTime() + 45 * 60e3) : f.at === 'moon' ? (p.moonrise && p.moonrise > p.set ? p.moonrise : new Date(p.set.getTime() + 3 * 3600e3)) : f.at === 'aparahna' ? new Date(p.rise.getTime() + (p.set - p.rise) * 0.7) : p.midnight;
    if (p.tithiAt(at) + 1 !== f.t) return;
    const lm = p.monthAt(at); if (lm.idx === f.m && !lm.adhika) out.push(f);
  });
  return out;
}
function festivalsOn(y, m, d) {
  const key = CUL + y + '-' + m + '-' + d; if (fCache[key]) return fCache[key];
  const res = cultureFest(y, m, d, festivalsAll(y, m, d));
  fCache[key] = res; return res;
}
function festivalsAll(y, m, d) {
  const key = 'all' + y + '-' + m + '-' + d; if (fCache[key]) return fCache[key];
  const p = day(y, m, d);
  const prevD = new Date(Date.UTC(y, m, d - 1)), prev = day(prevD.getUTCFullYear(), prevD.getUTCMonth(), prevD.getUTCDate());
  const nextD = new Date(Date.UTC(y, m, d + 7));
  const prevHold = rulesHold(prev).map(f => f.id);
  const out = rulesHold(p).filter(f => !prevHold.includes(f.id));
  // Varamahalakshmi
  // Varamahalakshmi (Karnataka): the Friday before the Shravana full moon (Karnataka government list 2026: 21 Aug)
  if (p.wd === 5 && p.masa === 4 && !p.adhika && p.tithis[0].i >= 6 && p.tithis[0].i <= 13) {
    const nf = day(nextD.getUTCFullYear(), nextD.getUTCMonth(), nextD.getUTCDate());
    if (!(nf.masa === 4 && !nf.adhika && nf.tithis[0].i <= 13)) out.push({ id: 'varamahalakshmi', kn: 'ವರಮಹಾಲಕ್ಷ್ಮೀ ವ್ರತ', en: 'Varamahalakshmi Vrata', hi: 'वरमहालक्ष्मी व्रत' });
  }
  // Varalakshmi (Tamil Nadu, Andhra, Telangana): the last Friday of Shravana Shukla Paksha, full-moon day included (Drik Tamil/Telugu 2026: 28 Aug)
  if (p.wd === 5 && p.masa === 4 && !p.adhika && p.tithis[0].i >= 6 && p.tithis[0].i <= 14) {
    const nf = day(nextD.getUTCFullYear(), nextD.getUTCMonth(), nextD.getUTCDate());
    if (!(nf.masa === 4 && !nf.adhika && nf.tithis[0].i <= 14)) out.push({ id: 'varalakshmi', kn: 'ವರಲಕ್ಷ್ಮೀ ವ್ರತ', en: 'Varalakshmi Vratam', hi: 'वरलक्ष्मी व्रतम' });
  }
  // Makara Sankranti: kept the next day when the sun enters Makara after noon
  const sk = s => s && s.sign === 9;
  if (sk(p.sankranti) && p.sankranti.at < p.noon) out.push({ id: 'sankranti', kn: 'ಮಕರ ಸಂಕ್ರಾಂತಿ', en: 'Makara Sankranti', hi: 'मकर संक्रांति' });
  if (sk(prev.sankranti) && prev.sankranti.at >= prev.noon) out.push({ id: 'sankranti', kn: 'ಮಕರ ಸಂಕ್ರಾಂತಿ', en: 'Makara Sankranti', hi: 'मकर संक्रांति' });
  // Bhogi (Andhra, Telangana): the day before Makara Sankranti
  const nxD = new Date(Date.UTC(y, m, d + 1)), nx = day(nxD.getUTCFullYear(), nxD.getUTCMonth(), nxD.getUTCDate());
  if ((sk(nx.sankranti) && nx.sankranti.at < nx.noon) || (sk(p.sankranti) && p.sankranti.at >= p.noon)) out.push({ id: 'bhogi', kn: 'ಭೋಗಿ', en: 'Bhogi', hi: 'भोगी' });
  // Vaikuntha Ekadashi: Shukla Ekadashi while the sun is in Dhanu
  if (p.tithis[0].i === 10 && p.sunSign === 8) out.push({ id: 'vaikuntha', kn: 'ವೈಕುಂಠ ಏಕಾದಶಿ', en: 'Vaikuntha Ekadashi', hi: 'वैकुंठ एकादशी' });
  fCache[key] = out; return out;
}
function festivals(y) { const out = {}; for (let i = 0; i < 366; i++) { const dt = new Date(Date.UTC(y, 0, 1 + i)); if (dt.getUTCFullYear() !== y) break; const f = festivalsOn(y, dt.getUTCMonth(), dt.getUTCDate()); if (f.length) out[dt.toISOString().slice(0, 10)] = f } return out }

/* small monthly markers */
function marks(p) {
  const t = p.tithis[0].i, out = [];
  if (t === 14) out.push('purnima'); if (t === 29) out.push('amavasya');
  if (t === 10 || t === 25) out.push('ekadashi');
  if (p.tithiAt(new Date(p.set.getTime() + 90 * 60e3)) === 18) out.push('sankashti');
  return out;
}

/* ---------- cultures: which festivals a circle keeps, what they are called, how months are named ---------- */
const NM3 = (en, kn, hi) => ({ en, kn, hi });
const KA = ['ugadi','ramanavami','akshaya','shankara','narasimha','ashadhi','gurupurnima','nagapanchami','upakarma','janmashtami','gowri','ganesha','rishipanchami','ananta','mahalaya','navaratri','saraswati','ayudha','vijayadashami','naraka','deepavali','balipadyami','tulasi','kartikapurnima','shashti','hanuman','datta','vasantapanchami','rathasaptami','shivaratri','holi','varamahalakshmi','sankranti','vaikuntha'];
const CULTURES = {
  karnataka: { n: NM3('Karnataka', 'ಕರ್ನಾಟಕ', 'कर्नाटक'), months: 'amanta', place: 'blr', fest: KA },
  ap: { n: NM3('Andhra Pradesh & Telangana', 'ಆಂಧ್ರ ಮತ್ತು ತೆಲಂಗಾಣ', 'आंध्र प्रदेश और तेलंगाना'), months: 'amanta', place: 'hyd', alias: 'ap',
    fest: ['bhogi','sankranti','ugadi','ramanavami','akshaya','nagapanchami','upakarma','varalakshmi','janmashtami','ganesha','mahalaya','navaratri','saraswati','vijayadashami','naraka','deepavali','kartikapurnima','vaikuntha','shivaratri','holi'] },
  tn: { n: NM3('Tamil Nadu', 'ತಮಿಳುನಾಡು', 'तमिलनाडु'), months: 'amanta', solar: 'tamil', place: 'maa', alias: 'tn',
    fest: ['tbhogi','pongal','mattupongal','thaipusam','puthandu','ramanavami','akshaya','aadiperukku','varalakshmi','janmashtami','ganesha','navaratri','tnayudha','dussehra','naraka','karthigai','vaikuntha','shivaratri'] },
  kerala: { n: NM3('Kerala', 'ಕೇರಳ', 'केरल'), months: 'amanta', solar: 'malayalam', place: 'cok', alias: 'tn',
    fest: ['vishu','onam','janmashtami','ganesha','navaratri','ayudha','vijayadashami','naraka','vaikuntha','shivaratri'] },
  mh: { n: NM3('Maharashtra', 'ಮಹಾರಾಷ್ಟ್ರ', 'महाराष्ट्र'), months: 'amanta', place: 'bom', alias: 'mh',
    fest: ['makar','ugadi','ramanavami','hanumanN','akshaya','ashadhi','gurupurnima','nagapanchami','upakarma','janmashtami','gowri','ganesha','ananta','navaratri','dussehra','kojagari','dhanteras','naraka','deepavali','balipadyami','bhaidooj','tulasi','shivaratri','holikadahan','dhulandi','rangpanchami'] },
  gujarat: { n: NM3('Gujarat', 'ಗುಜರಾತ್', 'गुजरात'), months: 'amanta', place: 'amd', alias: 'gujarat',
    fest: ['uttarayan','ugadi','ramanavami','akshaya','rathyatra','upakarma','janmashtami','ganesha','navaratri','durgaashtami','dussehra','kojagari','dhanteras','naraka','deepavali','balipadyami','bhaidooj','shivaratri','holikadahan','dhulandi'] },
  north: { n: NM3('North India (Hindi states)', 'ಉತ್ತರ ಭಾರತ (ಹಿಂದಿ ರಾಜ್ಯಗಳು)', 'उत्तर भारत (हिंदी राज्य)'), months: 'purnimanta', place: 'del', alias: 'north',
    fest: ['lohri','makar','vasantapanchami','shivaratri','holikadahan','dhulandi','ugadi','ramanavami','hanumanN','akshaya','gurupurnima','hariyali','nagapanchami','upakarma','kajari','janmashtami','ganesha','navaratri','durgaashtami','dussehra','kojagari','karvachauth','ahoi','dhanteras','naraka','deepavali','govardhan','bhaidooj','chhath','devuthani','kartikapurnima'] },
  bengal: { n: NM3('West Bengal', 'ಪಶ್ಚಿಮ ಬಂಗಾಳ', 'पश्चिम बंगाल'), months: 'purnimanta', solar: 'bengali', place: 'ccu', alias: 'bengal',
    fest: ['vasantapanchami','shivaratri','holi','poilaboishakh','rathyatra','janmashtami','mahalaya','durgasaptami','durgaashtami','ayudha','dussehra','kojagari','kalipuja','bhaidooj'] },
  assam: { n: NM3('Assam', 'ಅಸ್ಸಾಂ', 'असम'), months: 'purnimanta', place: 'gau', alias: 'bengal',
    fest: ['uruka','maghbihu','vasantapanchami','shivaratri','holi','bohagbihu','rathyatra','janmashtami','mahalaya','durgasaptami','durgaashtami','ayudha','dussehra','katibihu','kojagari','kalipuja','deepavali','bhaidooj'] },
  odisha: { n: NM3('Odisha', 'ಒಡಿಶಾ', 'ओडिशा'), months: 'purnimanta', place: 'bbs', alias: 'odisha',
    fest: ['makar','shivaratri','holi','vishuba','ramanavami','akshaya','savitri','pahiliraja','rajasankranti','rathyatra','jhulana','janmashtami','ganesha','rishipanchami','mahalaya','durgaashtami','ayudha','vijayadashami','kojagari','kalipuja','deepavali','kartikapurnima'] },
  punjab: { n: NM3('Punjab', 'ಪಂಜಾಬ್', 'पंजाब'), months: 'purnimanta', place: 'ixc', alias: 'punjab',
    fest: ['lohri','makar','baisakhi','holikadahan','dhulandi','hariyali','upakarma','janmashtami','navaratri','dussehra','karvachauth','deepavali','kartikapurnima'] }
};
CULTURES.ap.alias2 = {};
CULTURES.tn.alias2 = { varalakshmi: NM3('Varalakshmi Nombu', 'ವರಲಕ್ಷ್ಮೀ ನೋಂಬು', 'वरलक्ष्मी नोम्बु'), dussehra: NM3('Vijayadashami', 'ವಿಜಯದಶಮಿ', 'विजयादशमी'), janmashtami: NM3('Gokulashtami', 'ಗೋಕುಲಾಷ್ಟಮಿ', 'गोकुलाष्टमी') };
CULTURES.kerala.alias2 = { janmashtami: NM3('Sreekrishna Jayanthi', 'ಶ್ರೀಕೃಷ್ಣ ಜಯಂತಿ', 'श्रीकृष्ण जयंती'), vijayadashami: NM3('Vijayadashami (Vidyarambham)', 'ವಿಜಯದಶಮಿ (ವಿದ್ಯಾರಂಭ)', 'विजयादशमी (विद्यारंभम)'), ganesha: NM3('Vinayaka Chathurthi', 'ವಿನಾಯಕ ಚತುರ್ಥಿ', 'विनायक चतुर्थी') };
CULTURES.mh.alias2 = { gowri: NM3('Hartalika Teej', 'ಹರತಾಲಿಕಾ', 'हरतालिका तीज'), kojagari: NM3('Kojagiri Purnima', 'ಕೋಜಾಗಿರಿ ಹುಣ್ಣಿಮೆ', 'कोजागिरी पूर्णिमा'), tulasi: NM3('Tulsi Vivah', 'ತುಳಸಿ ವಿವಾಹ', 'तुलसी विवाह') };
CULTURES.gujarat.alias2 = { kojagari: NM3('Sharad Purnima', 'ಶರದ್ ಹುಣ್ಣಿಮೆ', 'शरद पूर्णिमा'), naraka: NM3('Kali Chaudas', 'ಕಾಳಿ ಚೌದಸ್', 'काली चौदस'), ugadi: NM3('Chaitra Navratri begins', 'ಚೈತ್ರ ನವರಾತ್ರಿ ಆರಂಭ', 'चैत्र नवरात्रि आरंभ') };
CULTURES.north.alias2 = { dussehra: NM3('Dussehra', 'ದಸರಾ', 'दशहरा'), navaratri: NM3('Sharad Navratri begins', 'ಶರದ್ ನವರಾತ್ರಿ ಆರಂಭ', 'शारदीय नवरात्रि आरंभ'), kojagari: NM3('Sharad Purnima', 'ಶರದ್ ಹುಣ್ಣಿಮೆ', 'शरद पूर्णिमा'), gowri: NM3('Hartalika Teej', 'ಹರತಾಲಿಕಾ', 'हरतालिका तीज') };
CULTURES.bengal.alias2 = { ayudha: NM3('Durga Puja: Maha Navami', 'ಮಹಾ ನವಮಿ', 'महा नवमी'), dussehra: NM3('Bijoya Dashami', 'ಬಿಜೋಯ ದಶಮಿ', 'बिजोया दशमी'), kojagari: NM3('Kojagori Lakshmi Puja', 'ಲಕ್ಷ್ಮೀ ಪೂಜೆ', 'कोजागरी लक्ष्मी पूजा'), mahalaya: NM3('Mahalaya', 'ಮಹಾಲಯ', 'महालया') };
CULTURES.assam.alias2 = { ayudha: NM3('Durga Puja: Maha Navami', 'ಮಹಾ ನವಮಿ', 'महा नवमी'), dussehra: NM3('Vijaya Dashami', 'ವಿಜಯ ದಶಮಿ', 'विजया दशमी'), kojagari: NM3('Lakshmi Puja', 'ಲಕ್ಷ್ಮೀ ಪೂಜೆ', 'लक्ष्मी पूजा'), bhaidooj: NM3('Bhatri Dwitiya', 'ಭಾತೃ ದ್ವಿತೀಯ', 'भ्रातृ द्वितीया'), holi: NM3('Doul Utsav (Holi)', 'ಹೋಳಿ', 'दौल उत्सव (होली)') };
CULTURES.odisha.alias2 = { ayudha: NM3('Maha Navami', 'ಮಹಾ ನವಮಿ', 'महा नवमी'), vijayadashami: NM3('Dussehra (Vijaya Dashami)', 'ದಸರಾ', 'दशहरा (विजया दशमी)'), kojagari: NM3('Kumar Purnima', 'ಕುಮಾರ ಹುಣ್ಣಿಮೆ', 'कुमार पूर्णिमा'), rishipanchami: NM3('Nuakhai', 'ನುವಾಖಾಯಿ', 'नुआखाई'), holi: NM3('Dola Purnima (Holi)', 'ದೋಲ ಪೂರ್ಣಿಮೆ', 'दोल पूर्णिमा (होली)'), kartikapurnima: NM3('Kartika Purnima, Boita Bandana', 'ಕಾರ್ತಿಕ ಹುಣ್ಣಿಮೆ', 'कार्तिक पूर्णिमा, बोइता बंदाण'), makar: NM3('Makar Sankranti', 'ಮಕರ ಸಂಕ್ರಾಂತಿ', 'मकर संक्रांति'), savitri: NM3('Sabitri Brata', 'ಸಾವಿತ್ರಿ ವ್ರತ', 'सावित्री व्रत') };
CULTURES.punjab.alias2 = { dussehra: NM3('Dussehra', 'ದಸರಾ', 'दशहरा'), upakarma: NM3('Raksha Bandhan', 'ರಕ್ಷಾ ಬಂಧನ', 'रक्षा बंधन'), hariyali: NM3('Teeyan', 'ತೀಯಾನ್', 'तीयां'), deepavali: NM3('Diwali, Bandi Chhor Divas', 'ದೀಪಾವಳಿ', 'दिवाली, बंदी छोड़ दिवस'), makar: NM3('Maghi', 'ಮಾಘಿ', 'माघी') };
/* places: sunrise, tithi times and festival days are worked out for this city (time zone included) */
const PLACES = {
  blr: [NM3('Bengaluru', 'ಬೆಂಗಳೂರು', 'बेंगलुरु'), 12.9716, 77.5946, 920, 'Asia/Kolkata'], mys: [NM3('Mysuru', 'ಮೈಸೂರು', 'मैसूरु'), 12.2958, 76.6394, 770, 'Asia/Kolkata'],
  hbl: [NM3('Hubballi', 'ಹುಬ್ಬಳ್ಳಿ', 'हुब्बल्लि'), 15.3647, 75.124, 670, 'Asia/Kolkata'], mlr: [NM3('Mangaluru', 'ಮಂಗಳೂರು', 'मंगलुरु'), 12.9141, 74.856, 20, 'Asia/Kolkata'],
  hyd: [NM3('Hyderabad', 'ಹೈದರಾಬಾದ್', 'हैदराबाद'), 17.385, 78.4867, 540, 'Asia/Kolkata'], vja: [NM3('Vijayawada', 'ವಿಜಯವಾಡ', 'विजयवाड़ा'), 16.5062, 80.648, 20, 'Asia/Kolkata'],
  maa: [NM3('Chennai', 'ಚೆನ್ನೈ', 'चेन्नई'), 13.0827, 80.2707, 10, 'Asia/Kolkata'], cbe: [NM3('Coimbatore', 'ಕೊಯಮತ್ತೂರು', 'कोयंबटूर'), 11.0168, 76.9558, 410, 'Asia/Kolkata'],
  cok: [NM3('Kochi', 'ಕೊಚ್ಚಿ', 'कोच्चि'), 9.9312, 76.2673, 5, 'Asia/Kolkata'], trv: [NM3('Thiruvananthapuram', 'ತಿರುವನಂತಪುರ', 'तिरुवनंतपुरम'), 8.5241, 76.9366, 10, 'Asia/Kolkata'],
  bom: [NM3('Mumbai', 'ಮುಂಬೈ', 'मुंबई'), 19.076, 72.8777, 10, 'Asia/Kolkata'], pnq: [NM3('Pune', 'ಪುಣೆ', 'पुणे'), 18.5204, 73.8567, 560, 'Asia/Kolkata'],
  amd: [NM3('Ahmedabad', 'ಅಹಮದಾಬಾದ್', 'अहमदाबाद'), 23.0225, 72.5714, 55, 'Asia/Kolkata'], del: [NM3('Delhi', 'ದೆಹಲಿ', 'दिल्ली'), 28.6139, 77.209, 215, 'Asia/Kolkata'],
  lko: [NM3('Lucknow', 'ಲಖನೌ', 'लखनऊ'), 26.8467, 80.9462, 125, 'Asia/Kolkata'], jai: [NM3('Jaipur', 'ಜೈಪುರ', 'जयपुर'), 26.9124, 75.7873, 430, 'Asia/Kolkata'],
  pat: [NM3('Patna', 'ಪಾಟ್ನಾ', 'पटना'), 25.5941, 85.1376, 53, 'Asia/Kolkata'], ccu: [NM3('Kolkata', 'ಕೋಲ್ಕತ್ತಾ', 'कोलकाता'), 22.5726, 88.3639, 10, 'Asia/Kolkata'],
  ixc: [NM3('Chandigarh', 'ಚಂಡೀಗಢ', 'चंडीगढ़'), 30.7333, 76.7794, 320, 'Asia/Kolkata'], atq: [NM3('Amritsar', 'ಅಮೃತಸರ', 'अमृतसर'), 31.634, 74.8723, 230, 'Asia/Kolkata'],
  gau: [NM3('Guwahati', 'ಗುವಾಹಟಿ', 'गुवाहाटी'), 26.1445, 91.7362, 55, 'Asia/Kolkata'], bbs: [NM3('Bhubaneswar', 'ಭುವನೇಶ್ವರ', 'भुवनेश्वर'), 20.2961, 85.8245, 45, 'Asia/Kolkata'],
  dxb: [NM3('Dubai', 'ದುಬೈ', 'दुबई'), 25.2048, 55.2708, 5, 'Asia/Dubai'], mct: [NM3('Muscat', 'ಮಸ್ಕತ್', 'मस्कट'), 23.588, 58.3829, 15, 'Asia/Muscat'],
  doh: [NM3('Doha', 'ದೋಹಾ', 'दोहा'), 25.2854, 51.531, 10, 'Asia/Qatar'], sin: [NM3('Singapore', 'ಸಿಂಗಾಪುರ', 'सिंगापुर'), 1.3521, 103.8198, 15, 'Asia/Singapore'],
  kul: [NM3('Kuala Lumpur', 'ಕೌಲಾಲಂಪುರ', 'कुआलालंपुर'), 3.139, 101.6869, 60, 'Asia/Kuala_Lumpur'], lon: [NM3('London', 'ಲಂಡನ್', 'लंदन'), 51.5074, -0.1278, 15, 'Europe/London'],
  nyc: [NM3('New York / New Jersey', 'ನ್ಯೂಯಾರ್ಕ್ / ನ್ಯೂಜೆರ್ಸಿ', 'न्यूयॉर्क / न्यू जर्सी'), 40.7128, -74.006, 10, 'America/New_York'], chi: [NM3('Chicago', 'ಷಿಕಾಗೋ', 'शिकागो'), 41.8781, -87.6298, 180, 'America/Chicago'],
  hou: [NM3('Houston / Dallas', 'ಹ್ಯೂಸ್ಟನ್ / ಡಲ್ಲಾಸ್', 'ह्यूस्टन / डलास'), 29.7604, -95.3698, 15, 'America/Chicago'], sfo: [NM3('San Francisco Bay Area', 'ಸ್ಯಾನ್ ಫ್ರಾನ್ಸಿಸ್ಕೋ', 'सैन फ़्रांसिस्को'), 37.3382, -121.8863, 25, 'America/Los_Angeles'],
  yyz: [NM3('Toronto', 'ಟೊರೊಂಟೊ', 'टोरंटो'), 43.6532, -79.3832, 80, 'America/Toronto'], syd: [NM3('Sydney', 'ಸಿಡ್ನಿ', 'सिडनी'), -33.8688, 151.2093, 20, 'Australia/Sydney'],
  mel: [NM3('Melbourne', 'ಮೆಲ್ಬರ್ನ್', 'मेलबर्न'), -37.8136, 144.9631, 30, 'Australia/Melbourne'], akl: [NM3('Auckland', 'ಆಕ್ಲೆಂಡ್', 'ऑकलैंड'), -36.8485, 174.7633, 20, 'Pacific/Auckland']
};
let CUL = 'karnataka';
function setCulture(id) { if (!CULTURES[id] || id === CUL) return !!CULTURES[id]; CUL = id; fCache = {}; return true }
/* solar (sankranti) days: which civil day each culture keeps when the sun enters a sign */
const SOLAR = {   // id: [sign, day rule, offset days, names]
  puthandu: [0, 'tamil', 0, NM3('Puthandu (Tamil New Year)', 'ತಮಿಳು ಹೊಸ ವರ್ಷ', 'पुथांडु (तमिल नववर्ष)')],
  vishu: [0, 'kerala', 0, NM3('Vishu', 'ವಿಷು', 'विषु')],
  poilaboishakh: [0, 'bengali', 0, NM3('Pohela Boishakh (Bengali New Year)', 'ಬಂಗಾಳಿ ಹೊಸ ವರ್ಷ', 'पोइला बोइशाख (बंगाली नववर्ष)')],
  baisakhi: [0, 'north', 0, NM3('Baisakhi', 'ಬೈಸಾಖಿ', 'बैसाखी')],
  pongal: [9, 'tamil', 0, NM3('Thai Pongal', 'ಪೊಂಗಲ್', 'थाई पोंगल')], tbhogi: [9, 'tamil', -1, NM3('Bhogi', 'ಭೋಗಿ', 'भोगी')], mattupongal: [9, 'tamil', 1, NM3('Mattu Pongal', 'ಮಾಟ್ಟು ಪೊಂಗಲ್', 'मट्टू पोंगल')],
  makar: [9, 'north', 0, NM3('Makar Sankranti', 'ಮಕರ ಸಂಕ್ರಾಂತಿ', 'मकर संक्रांति')],
  maghbihu: [9, 'bengali', 0, NM3('Magh Bihu (Bhogali Bihu)', 'ಮಾಘ ಬಿಹು', 'माघ बिहू (भोगाली बिहू)')], uruka: [9, 'bengali', -1, NM3('Uruka (Magh Bihu eve)', 'ಉರುಕಾ', 'उरुका')],
  bohagbihu: [0, 'north', 0, NM3('Bohag Bihu (Assamese New Year)', 'ಬೋಹಾಗ್ ಬಿಹು', 'बोहाग बिहू (असमिया नववर्ष)')], katibihu: [6, 'bengali', 0, NM3('Kati Bihu', 'ಕಾತಿ ಬಿಹು', 'काती बिहू')],
  vishuba: [0, 'north', 0, NM3('Maha Vishuba Sankranti (Odia New Year)', 'ಒಡಿಯಾ ಹೊಸ ವರ್ಷ', 'महा विषुव संक्रांति (ओड़िया नववर्ष)')],
  rajasankranti: [2, 'north', 0, NM3('Raja Sankranti', 'ರಾಜ ಸಂಕ್ರಾಂತಿ', 'रज संक्रांति')], pahiliraja: [2, 'north', -1, NM3('Pahili Raja', 'ಪಹಿಲಿ ರಾಜ', 'पहिली रज')],
  aadiperukku: [3, 'tamil', 17, NM3('Aadi Perukku', 'ಆಡಿ ಪೆರುಕ್ಕು', 'आडि पेरुक्कु')]
};
const FIXED = { lohri: ['01-13', NM3('Lohri', 'ಲೋಹ್ರಿ', 'लोहड़ी')], uttarayan: ['01-14', NM3('Uttarayan (kite festival)', 'ಉತ್ತರಾಯಣ (ಗಾಳಿಪಟ ಹಬ್ಬ)', 'उत्तरायण (पतंग उत्सव)')] };
const NAKF = {   // nakshatra festivals in a solar month: id: [nakshatra, sun sign, when, names]
  onam: [21, 4, 'rise', NM3('Thiruvonam (Onam)', 'ಓಣಂ', 'ओणम (तिरुवोणम)')],
  thaipusam: [7, 9, 'rise', NM3('Thaipusam', 'ತೈಪೂಸಂ', 'थाईपूसम')],
  karthigai: [2, 7, 'set', NM3('Karthigai Deepam', 'ಕಾರ್ತಿಗೈ ದೀಪಂ', 'कार्तिगै दीपम')]
};
const dayKey = dt => dt.getUTCFullYear() + '-' + dt.getUTCMonth() + '-' + dt.getUTCDate();
function solarDay(p, rule) {   // civil day (as a UTC date) on which a sankranti that happens on day p is kept
  const at = p.sankranti.at, base = Date.UTC(p.y, p.m, p.d), plus = n => new Date(base + n * DAY);
  if (rule === 'north') return at < p.set ? plus(0) : plus(1);
  if (rule === 'tamil') return at < p.noon ? plus(0) : plus(1);
  if (rule === 'kerala') return at < p.rise ? plus(0) : plus(1);
  if (rule === 'bengali') return plus(1);
  return plus(0);
}
/* checked dates that differ from the plain rule (from Drik Panchang); the rule is used for every other year */
const FIX = { dhulandi: { 2027: '03-22' } };
const isDhulandi = (y, m, d) => { const f = fixHere('dhulandi', y, m, d); return f !== null ? f : festivalsAll(y, m, d).some(x => x.id === 'dhulandi') };
const fixHere = (id, y, m, d) => FIX[id] && FIX[id][y] ? (FIX[id][y] === String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0')) : null;
function cultureFest(y, m, d, base0) {
  const C = CULTURES[CUL], keep = new Set(C.fest);
  // apply fixed dates: drop a festival on its rule date, add it on its checked date
  const base = base0.filter(f => fixHere(f.id, y, m, d) !== false);
  Object.keys(FIX).forEach(id => { if (fixHere(id, y, m, d) && !base.some(f => f.id === id)) { const f = FEST.find(x => x.id === id); if (f) base.push(f) } });
  const out = base.filter(f => keep.has(f.id));
  const here = Date.UTC(y, m, d);
  // solar festivals: look at the sankrantis of the last few days
  const sol = Object.entries(SOLAR).filter(([id]) => keep.has(id));
  if (sol.length) for (let k = -20; k <= 1; k++) {
    const dt = new Date(here + k * DAY), p = day(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate());
    if (!p.sankranti) continue;
    sol.forEach(([id, [sign, rule, off, n]]) => { if (p.sankranti.sign === sign && solarDay(p, rule).getTime() + off * DAY === here) out.push(Object.assign({ id }, n)) });
  }
  if (keep.has('tnayudha')) { const nd = new Date(here + DAY); if (festivalsAll(nd.getUTCFullYear(), nd.getUTCMonth(), nd.getUTCDate()).some(f => f.id === 'dussehra')) out.push({ id: 'tnayudha', en: 'Saraswati Puja, Ayudha Puja', kn: 'ಸರಸ್ವತಿ ಪೂಜೆ, ಆಯುಧ ಪೂಜೆ', hi: 'सरस्वती पूजा, आयुध पूजा' }) }
  if (keep.has('holikadahan')) { const nd = new Date(here + DAY); if (isDhulandi(nd.getUTCFullYear(), nd.getUTCMonth(), nd.getUTCDate())) out.push({ id: 'holikadahan', en: 'Holika Dahan', kn: 'ಹೋಲಿಕಾ ದಹನ', hi: 'होलिका दहन' }) }
  Object.entries(FIXED).forEach(([id, [md, n]]) => { if (keep.has(id) && String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0') === md) out.push(Object.assign({ id }, n)) });
  const nk = Object.entries(NAKF).filter(([id]) => keep.has(id));
  if (nk.length) { const p = day(y, m, d), prevD = new Date(here - DAY), q = day(prevD.getUTCFullYear(), prevD.getUTCMonth(), prevD.getUTCDate());
    const nakAt = (pp, when) => { const t = when === 'set' ? pp.set : pp.rise; const list = pp.naks; let i = list[0].i; for (const x of list) { if (x.ends && x.ends <= t) continue; i = x.i; break } return i };
    nk.forEach(([id, [nak, sign, when, n]]) => { if (nakAt(p, when) === nak && p.sunSign === sign && !(nakAt(q, when) === nak && q.sunSign === sign)) out.push(Object.assign({ id }, n)) }); }
  // names this culture uses
  return out.map(f => { const a = (C.alias2 && C.alias2[f.id]) || (ALIAS[f.id] && C.alias && ALIAS[f.id][C.alias]); return a ? Object.assign({}, f, a) : f });
}
function setPlace(p) {
  if (!p || typeof p.lat !== 'number' || typeof p.lon !== 'number') return false;
  const id = p.id || (p.lat.toFixed(2) + ',' + p.lon.toFixed(2) + ',' + (p.tz || 'Asia/Kolkata'));
  if (id === PL.id) return true;
  PL = { id, lat: p.lat, lon: p.lon, elev: p.elev || 0, tz: p.tz || 'Asia/Kolkata' };
  obs = new A.Observer(PL.lat, PL.lon, PL.elev); cache = {}; fCache = {};
  return true;
}
const api = { N, FEST, CULTURES, PLACES, day, festivals, festivalsOn, marks, setPlace, setCulture, getCulture: () => CUL, tzOff, getPlace: () => PL, place: { kn: 'ಬೆಂಗಳೂರು', en: 'Bengaluru' } };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Panchanga = api;
})(typeof window !== 'undefined' ? window : globalThis);
