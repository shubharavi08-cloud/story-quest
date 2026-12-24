# -*- coding: utf-8 -*-
"""Builds ayyappa-mandala.html: the one-page 41-day Ayyappa guide (Kannada first, English switch).
Reuses the story chapters in ayyappa-stories.html and the game cards in ayyappa.html,
so run it again after those change:  python3 _tools/ayy_mandala.py
Official season facts were checked on 25 Dec 2026 (see FACTS below) -- recheck before editing them."""
import re, json, os, html
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd = lambda f: open(os.path.join(ROOT, f), encoding='utf-8').read()

def T(kn, en, tag='span'):
    return f'<{tag} class="kn" lang="kn">{kn}</{tag}><{tag} class="en" lang="en">{en}</{tag}>'
def P(kn, en): return T(kn, en, 'p')
def L(pairs, tag='ul'):
    return f'<{tag}>' + ''.join(f'<li>{T(k, e)}</li>' for k, e in pairs) + f'</{tag}>'

# ---------- stories: English from the stories page, Kannada retold here ----------
KN = {
 'birth': ('ಅಯ್ಯಪ್ಪ ಯಾರು? ಹರಿಹರ ಸುತ', ['ಅಯ್ಯಪ್ಪ ಸ್ವಾಮಿಯನ್ನು ಹರಿ (ವಿಷ್ಣು) ಮತ್ತು ಹರ (ಶಿವ) ಇವರ ಮಗನಾದ ಹರಿಹರ ಸುತನೆಂದು ಪೂಜಿಸುತ್ತಾರೆ. ಅವರೇ ಧರ್ಮಶಾಸ್ತಾ, ಕೊರಳಲ್ಲಿ ಮಣಿ ಧರಿಸಿದ ಮಣಿಕಂಠ.', 'ವಿಷ್ಣು ಮತ್ತು ಶಿವನ ಅಂಶದಿಂದ ಹುಟ್ಟಿದ ಮಗುವಿನಿಂದ ಮಾತ್ರ ತನಗೆ ಸೋಲು ಎಂದು ಮಹಿಷಿ ವರ ಪಡೆದಿದ್ದಳು. ಮೋಹಿನಿ ರೂಪದ ವಿಷ್ಣು ಮತ್ತು ಶಿವನಿಂದ ದಿವ್ಯ ಶಿಶು ಜನಿಸಿದ. ಆದ್ದರಿಂದ ಶಬರಿಮಲೆಯಲ್ಲಿ ಶೈವ, ವೈಷ್ಣವ ಭಕ್ತರೆಲ್ಲ ಒಂದೇ.']),
 'pandalam': ('ಪಂಪಾ ತೀರದಲ್ಲಿ ಸಿಕ್ಕ ರಾಜಕುಮಾರ', ['ಮಕ್ಕಳಿಲ್ಲದ ಪಂದಳದ ರಾಜ ರಾಜಶೇಖರನಿಗೆ ಪಂಪಾ ನದಿಯ ಬಳಿ ಕೊರಳಲ್ಲಿ ಚಿನ್ನದ ಮಣಿಯಿರುವ ತೇಜಸ್ವಿ ಮಗು ಸಿಕ್ಕಿತು. ಅವನಿಗೆ ಮಣಿಕಂಠ ಎಂದು ಹೆಸರಿಟ್ಟು ಸಾಕಿದ.', 'ನಂತರ ರಾಣಿಗೂ ಮಗ ಹುಟ್ಟಿದ. ರಾಜ ಮಣಿಕಂಠನಿಗೇ ಪಟ್ಟ ಕಟ್ಟಲು ಬಯಸಿದಾಗ ಒಬ್ಬ ಮಂತ್ರಿ ಅಸೂಯೆಯಿಂದ ಸಂಚು ಹೂಡಿದ. ಇಂದಿಗೂ ಮಕರವಿಳಕ್ಕಿಗೆ ಮುನ್ನ ಪಂದಳದಿಂದ ತಿರುವಾಭರಣಗಳನ್ನು ಕಾಲ್ನಡಿಗೆಯಲ್ಲಿ ತರುತ್ತಾರೆ.']),
 'manikanta': ('ಹುಲಿ ಹಾಲು ಮತ್ತು ಹುಲಿ ಸವಾರಿ', ['ಮಂತ್ರಿಯ ಮಾತು ಕೇಳಿ ರಾಣಿ ಕಾಯಿಲೆಯ ನಾಟಕವಾಡಿದಳು. ಹುಲಿ ಹಾಲಿನಿಂದ ಮಾತ್ರ ಗುಣ ಎಂದು ವೈದ್ಯ ಹೇಳಿದ. ಬಾಲಕ ಮಣಿಕಂಠ ಒಬ್ಬನೇ ಕಾಡಿಗೆ ಹೊರಟ.', 'ಕಾಡಿನಲ್ಲಿ ಮಹಿಷಿಯನ್ನು ಸೋಲಿಸಿ, ಹುಲಿಯೇರಿ, ಹುಲಿಗಳ ಹಿಂಡಿನೊಂದಿಗೆ ಮರಳಿದ. ಇವನು ಸಾಮಾನ್ಯ ಮಗುವಲ್ಲ ಎಂದು ಎಲ್ಲರಿಗೂ ತಿಳಿಯಿತು. ಸಂಚು ಮಾಡಿದವರು ಕ್ಷಮೆ ಕೇಳಿದರು.']),
 'malikappuram': ('ಮಾಳಿಗಪ್ಪುರತ್ತಮ್ಮ ಮತ್ತು ಕನ್ನಿ ಸ್ವಾಮಿಗಳು', ['ಮಹಿಷಿ ಸೋತಾಗ ಶಾಪಮುಕ್ತಳಾದ ಸುಂದರ ಕನ್ಯೆ ಕಾಣಿಸಿಕೊಂಡಳು. ಅಯ್ಯಪ್ಪನನ್ನು ವರಿಸಲು ಬಯಸಿದಳು. ತಾನು ಬ್ರಹ್ಮಚಾರಿ, ಯಾವ ವರ್ಷ ಒಬ್ಬ ಕನ್ನಿ ಸ್ವಾಮಿಯೂ ಬರುವುದಿಲ್ಲವೋ ಆ ವರ್ಷ ಮದುವೆಯಾಗುತ್ತೇನೆ ಎಂದು ಸ್ವಾಮಿ ಹೇಳಿದರು.', 'ಆಕೆ ದೇವಸ್ಥಾನದ ಬಳಿಯೇ ಮಾಳಿಗಪ್ಪುರತ್ತಮ್ಮನಾಗಿ ನೆಲೆಸಿದ್ದಾಳೆ. ಮೊದಲ ಬಾರಿ ಬರುವ ಭಕ್ತರು ಶರಂಕುತ್ತಿಯಲ್ಲಿ ಬಾಣ ಇಡುತ್ತಾರೆ.']),
 'vavar': ('ಎರುಮೇಲಿಯ ಸ್ನೇಹಿತ ವಾವರ್', ['ಮೊದಲು ಅಯ್ಯಪ್ಪನೊಂದಿಗೆ ಹೋರಾಡಿದ ವೀರ ವಾವರ್, ನಂತರ ಆಪ್ತ ಸ್ನೇಹಿತನಾದ ಎಂದು ಸಂಪ್ರದಾಯ ಹೇಳುತ್ತದೆ. ಎರುಮೇಲಿಯಲ್ಲಿ ಮತ್ತು ಸನ್ನಿಧಾನದಲ್ಲಿ ಅವರ ಗುಡಿಗಳಿವೆ.', 'ಭಕ್ತರು ಎರಡನ್ನೂ ದರ್ಶನ ಮಾಡುತ್ತಾರೆ. ಇದು ಧರ್ಮಗಳ ನಡುವಿನ ಸ್ನೇಹ, ಗೌರವದ ಜೀವಂತ ಉದಾಹರಣೆ.']),
 'mandala': ('41 ದಿನಗಳ ವ್ರತ ಮತ್ತು ಮಾಲೆ', ['ತುಳಸಿ ಅಥವಾ ರುದ್ರಾಕ್ಷಿ ಮಾಲೆ ಧರಿಸಿದ ದಿನದಿಂದ ಭಕ್ತ "ಸ್ವಾಮಿ" ಆಗುತ್ತಾನೆ, ಎಲ್ಲರೂ ಹಾಗೆಯೇ ಕರೆಯುತ್ತಾರೆ.', 'ಸುಮಾರು 41 ದಿನ ಸರಳ ಬದುಕು: ಬೆಳಗ್ಗೆ ಸಂಜೆ ಸ್ನಾನ ಮತ್ತು ಪೂಜೆ, ಸರಳ ಸಸ್ಯಾಹಾರ, ಮದ್ಯ-ತಂಬಾಕು ಇಲ್ಲ, ಸಿಹಿ ಮಾತು, ಬ್ರಹ್ಮಚರ್ಯ, ಕಪ್ಪು, ನೀಲಿ ಅಥವಾ ಕೇಸರಿ ಉಡುಪು.']),
 'irumudi': ('ಕೆಟ್ಟು ನಿರ: ಇರುಮುಡಿ ಕಟ್ಟುವುದು', ['ಹೊರಡುವ ಮುನ್ನ ಗುರುಸ್ವಾಮಿಗಳ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಇರುಮುಡಿ, ಅಂದರೆ ಎರಡು ಗಂಟುಗಳನ್ನು ಕಟ್ಟುತ್ತಾರೆ.', 'ಮುಂದಿನ ಗಂಟಿನಲ್ಲಿ ಸ್ವಾಮಿಗೆ ಅರ್ಪಣೆ: ಮುಖ್ಯವಾಗಿ ತುಪ್ಪದ ತೆಂಗಿನಕಾಯಿ. ಹಿಂದಿನ ಗಂಟಿನಲ್ಲಿ ಯಾತ್ರೆಗೆ ಬೇಕಾದವು. ಇರುಮುಡಿ ಇರುವ ಸ್ವಾಮಿ ಮಾತ್ರ 18 ಮೆಟ್ಟಿಲು ಏರಬಹುದು. ಆ ತುಪ್ಪದಿಂದ ನೆಯ್ಯಾಭಿಷೇಕ ನಡೆಯುತ್ತದೆ.']),
 'route': ('ಯಾತ್ರೆ: ಎರುಮೇಲಿಯಿಂದ ನೀಲಿಮಲೆಗೆ', ['ಅನೇಕರು ಎರುಮೇಲಿಯಲ್ಲಿ ಪೇಟ್ಟ ತುಳ್ಳಲ್ ಕುಣಿದು, ವಾವರ್ ಗುಡಿ ದರ್ಶನ ಮಾಡಿ ಹೊರಡುತ್ತಾರೆ. ಹಳೆಯ ಕಾಡುದಾರಿ ಪೆರುವಳಿ 40 ಕಿ.ಮೀ. ಗೂ ಹೆಚ್ಚು: ಕಾಳಕೆಟ್ಟಿ, ಅಳುತಾ ನದಿ, ಕಲ್ಲಿಡುಂಕುನ್ನು, ಕರಿಮಲೆ, ನಂತರ ಪಂಪಾ.', 'ಪಂಪೆಯಿಂದ ಸುಮಾರು 5 ಕಿ.ಮೀ. ಏರುದಾರಿ. ನೀಲಿಮಲೆ, ಶಬರಿ ಪೀಠ, ಶರಂಕುತ್ತಿ, ನಂತರ ಸನ್ನಿಧಾನ. ದಾರಿಯುದ್ದಕ್ಕೂ "ಸ್ವಾಮಿಯೇ ಶರಣಂ ಅಯ್ಯಪ್ಪ!"']),
 'pamba': ('ಪವಿತ್ರ ಪಂಪಾ ನದಿ', ['ಪಂಪೆಯನ್ನು ದಕ್ಷಿಣ ಗಂಗೆ ಎನ್ನುತ್ತಾರೆ. ಬೆಟ್ಟ ಏರುವ ಮುನ್ನ ಭಕ್ತರು ಇಲ್ಲಿ ಸ್ನಾನ ಮಾಡುತ್ತಾರೆ. ಪಂಪಾ ವಿಳಕ್ಕು ದೀಪಗಳನ್ನು ತೇಲಿಬಿಡುತ್ತಾರೆ, ಪಂಪಾ ಸದ್ಯ ಊಟ ಹಂಚಿಕೊಳ್ಳುತ್ತಾರೆ.', 'ಈ ನದಿ, ಕಾಡು ಪೆರಿಯಾರ್ ಹುಲಿ ಅಭಯಾರಣ್ಯದ ಭಾಗ. ಪ್ಲಾಸ್ಟಿಕ್ ಒಯ್ಯಬೇಡಿ, ಕಸ ಬಿಡಬೇಡಿ.']),
 'sabari': ('ಶಬರಿಯ ಬೆಟ್ಟ', ['ಭಕ್ತೆ ಶಬರಿಯ ಹೆಸರಿನಿಂದಲೇ ಶಬರಿಮಲೆ. ರಾಮಾಯಣದಲ್ಲಿ ಆಕೆ ಜೀವನವಿಡೀ ರಾಮನಿಗಾಗಿ ಕಾದಳು, ರುಚಿ ನೋಡಿ ಸಿಹಿ ಹಣ್ಣುಗಳನ್ನೇ ಕೊಟ್ಟಳು.', 'ದಾರಿಯ ಶಬರಿ ಪೀಠದಲ್ಲಿ ಆಕೆಯ ತಾಳ್ಮೆಯ ಭಕ್ತಿಯನ್ನು ನೆನೆಯುತ್ತಾರೆ. ದೇವಸ್ಥಾನ ಪಶ್ಚಿಮ ಘಟ್ಟದಲ್ಲಿ ಸುಮಾರು 914 ಮೀಟರ್ ಎತ್ತರದಲ್ಲಿದೆ.']),
 'padi': ('ಪದಿನೆಟ್ಟಾಂ ಪಡಿ: 18 ಪವಿತ್ರ ಮೆಟ್ಟಿಲುಗಳು', ['ವ್ರತ ಪಾಲಿಸಿ ಇರುಮುಡಿ ಹೊತ್ತವರು ಮಾತ್ರ 18 ಮೆಟ್ಟಿಲು ಏರುತ್ತಾರೆ. ಏರುವ ಮುನ್ನ ತೆಂಗಿನಕಾಯಿ ಒಡೆಯುತ್ತಾರೆ.', '18 ಮೆಟ್ಟಿಲು ನಾವು ದಾಟಬೇಕಾದವು ಎಂದು ಅನೇಕರು ವಿವರಿಸುತ್ತಾರೆ: ಐದು ಇಂದ್ರಿಯಗಳು, ಕಾಮ-ಕ್ರೋಧ-ಅಹಂಕಾರದಂಥ ಎಂಟು ಭಾವಗಳು, ಮೂರು ಗುಣಗಳು, ಜ್ಞಾನ ಮತ್ತು ಅಜ್ಞಾನ. ಇಳಿಯುವಾಗ ಸ್ವಾಮಿಗೆ ಮುಖ ಮಾಡಿ ಹಿಮ್ಮುಖವಾಗಿ ಇಳಿಯುತ್ತಾರೆ.']),
 'temple': ('ಸನ್ನಿಧಾನ: ತತ್ವಮಸಿ', ['ಗರ್ಭಗುಡಿಯ ಮೇಲೆ "ತತ್ವಮಸಿ" ಎಂದು ಬರೆದಿದೆ: "ಅದು ನೀನೇ". ನೀವು ಹುಡುಕಿ ಬಂದ ಸ್ವಾಮಿ ನಿಮ್ಮೊಳಗೂ, ಪಕ್ಕದ ಸ್ವಾಮಿಯೊಳಗೂ ಇದ್ದಾರೆ.', 'ಅಯ್ಯಪ್ಪ ಸ್ವಾಮಿ ಯೋಗಾಸನದಲ್ಲಿ ಧ್ಯಾನ ಮುದ್ರೆಯಲ್ಲಿ ಕುಳಿತಿದ್ದಾರೆ. ಅರವಣ ಪಾಯಸ, ಅಪ್ಪಂ ಪ್ರಸಾದ.']),
 'rituals': ('ದೇವಸ್ಥಾನದ ಒಂದು ದಿನ', ['ನಸುಕಿನಲ್ಲಿ ನೆಯ್ಯಾಭಿಷೇಕ; ಆ ತುಪ್ಪ ಭಕ್ತರಿಗೆ ಪ್ರಸಾದವಾಗಿ ಮರಳುತ್ತದೆ. ಸಂಜೆ ದೀಪಾರಾಧನೆ. ಮಂಡಲ ಪೂಜೆಗೆ ತಂಕ ಅಂಗಿ, ಮಕರವಿಳಕ್ಕಿಗೆ ತಿರುವಾಭರಣ.', 'ರಾತ್ರಿ "ಹರಿವರಾಸನಂ" ಹಾಡುತ್ತಾ, ದೀಪಗಳನ್ನು ಒಂದೊಂದಾಗಿ ಆರಿಸುತ್ತಾ ಸ್ವಾಮಿಯನ್ನು ನಿದ್ರೆಗೆ ಕಳುಹಿಸುತ್ತಾರೆ.']),
 'sharanam': ('ಶರಣಂ ವಿಳಿ: ಯಾತ್ರಿಕರ ಕೂಗು', ['ಒಬ್ಬ ಸ್ವಾಮಿ "ಸ್ವಾಮಿಯೇ!" ಎಂದರೆ ಎಲ್ಲರೂ "ಶರಣಂ ಅಯ್ಯಪ್ಪ!" ಎನ್ನುತ್ತಾರೆ. ಇದೇ ಯಾತ್ರೆಯ ಹೃದಯಬಡಿತ.', 'ಚೆಂಡೆ, ಇಲತ್ತಾಳ, ಶಂಖ, ಗಂಟೆ ಎಲ್ಲವೂ ಒಂದೇ ಲಯದಲ್ಲಿ ಮೊಳಗುತ್ತವೆ.']),
 'values': ('ವ್ರತ ಕಲಿಸುವ ಗುಣಗಳು', ['ವ್ರತ ಎಂದರೆ ನಿಯಮ ಮಾತ್ರವಲ್ಲ: ತಾಳ್ಮೆ, ಅನ್ನದಾನ, ಹಿರಿಯರು ಮಕ್ಕಳ ಕಾಳಜಿ, ಕೋಪದ ಹಿಡಿತ, ಕಾಡಿನ ಸ್ವಚ್ಛತೆ, ಎಲ್ಲ ಧರ್ಮಗಳಿಗೆ ಗೌರವ.', 'ಕೆಲಸ, ಹಣ ಏನೇ ಇರಲಿ, ಎಲ್ಲರೂ "ಸ್ವಾಮಿ". ಶಬರಿಮಲೆ ಯಾತ್ರೆ ನಮ್ಮೊಳಗಿನ ಯಾತ್ರೆ.']),
 'names': ('108 ನಾಮಗಳು', ['ಜಪಮಾಲೆಯಲ್ಲಿ 108 ಮಣಿಗಳು. ಅಯ್ಯಪ್ಪ ಅಷ್ಟೋತ್ತರ ಶತನಾಮಾವಳಿಯ ಪ್ರತಿ ನಾಮವನ್ನು "ಓಂ … ನಮಃ" ಎಂದು ಒಂದೊಂದು ಮಣಿಗೆ ಜಪಿಸುತ್ತಾರೆ.', 'ನಮ್ಮ 108 ನಾಮ ಮಾಲೆ ಆಟ "ಓಂ ಮಹಾಶಾಸ್ತ್ರೇ ನಮಃ" ಇಂದ ಆರಂಭವಾಗುವ ಸಾಂಪ್ರದಾಯಿಕ ಪಟ್ಟಿಯನ್ನು ಬಳಸುತ್ತದೆ.']),
 'home': ('ಮನೆಗೆ ಮರಳುವ ದಾರಿ', ['ದರ್ಶನದ ನಂತರ ಪ್ರಸಾದದೊಂದಿಗೆ ಮನೆಗೆ ಮರಳುತ್ತಾರೆ. ವ್ರತ ಮುಗಿಯುವುದು ಮನೆಯಲ್ಲೇ.', 'ದೇವರ ಮುಂದೆ, ಸಾಮಾನ್ಯವಾಗಿ ಗುರುಸ್ವಾಮಿಗಳ ಸಹಾಯದಿಂದ, ಮಾಲೆ ತೆಗೆಯುತ್ತಾರೆ. ಬದುಕು ಮತ್ತೆ ಸಾಮಾನ್ಯ, ಆದರೆ ಸ್ವಲ್ಪ ಬದಲಾಗಿ.']),
}
src = rd('ayyappa-stories.html')
EN = {}
for m in re.finditer(r'<(section|article|div)[^>]*id="(\w+)"[^>]*>(.*?)</\1>\s*(?=<(?:section|article|div)[^>]*id="\w+"|<p class="note|<footer|<div class="row|<section)', src, re.S):
    k, body = m.group(2), m.group(3)
    if k not in KN: continue
    h = re.search(r'<h2[^>]*>(.*?)</h2>', body, re.S)
    ps = re.findall(r'<p(?: [^>]*)?>(.*?)</p>', body, re.S)
    EN[k] = (re.sub('<[^>]+>', '', h.group(1)).strip(), [re.sub('<(?!/?(b|strong|i|em)\\b)[^>]+>', '', p).strip() for p in ps if 'eyebrow' not in p])
missing = [k for k in KN if k not in EN or not EN[k][1]]
assert not missing, 'story chapters not found: %s' % missing
ORDER = list(KN)

# ---------- games from the Ayyappa page ----------
page = rd('ayyappa.html')
GAMES = re.findall(r'<a class="gm" href="([^"]+)"><img src="([^"]+)"[^>]*><div><i>([^<]*)</i><b>([^<]*)</b><span>([^<]*)</span>', page)
assert len(GAMES) == 18, len(GAMES)
GKN = ['ಮಂಡಲ ದೀಪ','ಹುಲಿ ಸವಾರಿ','ಶರಣಂ ಮೆಟ್ಟಿಲು','ಇರುಮುಡಿ ಕಟ್ಟು','ಶಬರಿಮಲೆ ಯಾತ್ರೆ','ಇರುಮುಡಿ ಹೊತ್ತು ನಡೆ','ಮಲೆಯ ದಾರಿ','ಪಂಪಾ ದೀಪ','ಮೆಟ್ಟಿಲು ಒಗಟು','ಮನೆಯ ದಾರಿ','ಹರಿಹರ ಜೋಡಿ','ದೀಪಾರಾಧನೆ','ಧರ್ಮ ದೀಪ','ಶಬರಿಗಿರಿ ಏರು','ಶರಣಂ ಪ್ರತಿಧ್ವನಿ','ಪಂದಳ ಅರಮನೆ','ಶಬರಿಮಲೆ ಚಿತ್ರಬಂಧ','108 ನಾಮ ಮಾಲೆ']

# ---------- 41 days: (story, game index, practice kn, practice en) ----------
D = [
('birth',0,'ದೇವರ ಮುಂದೆ ದೀಪ ಹಚ್ಚಿ, 41 ದಿನದ ಸಂಕಲ್ಪ ಮಾಡಿ.','Light a lamp and make your 41-day sankalpa.'),
('mandala',0,'108 ಬಾರಿ "ಸ್ವಾಮಿಯೇ ಶರಣಂ ಅಯ್ಯಪ್ಪ" ಜಪಿಸಿ.','Chant "Swamiye Sharanam Ayyappa" 108 times.'),
('pandalam',15,'ತಂದೆ ತಾಯಿಗೆ ನಮಸ್ಕರಿಸಿ.','Bow to your parents or elders.'),
('manikanta',1,'ಮನೆಯವರ ಒಂದು ಕೆಲಸವನ್ನು ಕೇಳದೆಯೇ ಮಾಡಿ.','Do one job at home without being asked.'),
('malikappuram',10,'ಇಂದು ಯಾರ ಬಗ್ಗೆಯೂ ಕೆಟ್ಟದಾಗಿ ಮಾತನಾಡಬೇಡಿ.','Speak no ill of anyone today.'),
('vavar',9,'ಬೇರೆ ಧರ್ಮದ ಸ್ನೇಹಿತರಿಗೆ ಪ್ರೀತಿಯಿಂದ ಮಾತನಾಡಿಸಿ.','Greet a friend of another faith warmly.'),
('names',17,'108 ನಾಮಗಳನ್ನು ಓದಿ ಅಥವಾ ಕೇಳಿ.','Read or listen to the 108 names.'),
('values',12,'ಹಸಿದ ಒಬ್ಬರಿಗೆ ಊಟ ಕೊಡಿ.','Give one hungry person a meal.'),
('sharanam',2,'ಕುಟುಂಬದೊಂದಿಗೆ ಶರಣಂ ಕೂಗಿ.','Call the Sharanams with your family.'),
('values',14,'ಕೋಪ ಬಂದಾಗ ಮೂರು ಬಾರಿ ಉಸಿರಾಡಿ, ಶರಣಂ ಹೇಳಿ.','When angry, breathe three times and say Sharanam.'),
('rituals',11,'ಸಂಜೆ ದೀಪಾರಾಧನೆ ಮಾಡಿ.','Do deeparadhana this evening.'),
('sabari',13,'ಒಂದು ಹಣ್ಣನ್ನು ಯಾರಿಗಾದರೂ ಹಂಚಿ, ಶಬರಿಯನ್ನು ನೆನೆಯಿರಿ.','Share a fruit and remember Sabari.'),
('padi',2,'ಇಂದು ಒಂದು ಕೆಟ್ಟ ಅಭ್ಯಾಸವನ್ನು ಬಿಡುವ ನಿರ್ಧಾರ ಮಾಡಿ.','Choose one bad habit to leave behind.'),
('pamba',7,'ನೀರನ್ನು ಪೋಲು ಮಾಡಬೇಡಿ.','Waste no water today.'),
('irumudi',3,'ಇರುಮುಡಿಯ ಸಾಮಗ್ರಿಗಳ ಪಟ್ಟಿ ಓದಿ ತಿಳಿಯಿರಿ.','Read the Irumudi list and learn each item.'),
('route',4,'30 ನಿಮಿಷ ನಡೆಯಿರಿ: ಯಾತ್ರೆಗೆ ದೇಹ ಸಿದ್ಧವಾಗಲಿ.','Walk 30 minutes, if your health allows.'),
('temple',16,'ಎದುರಿನವರಲ್ಲೂ ಸ್ವಾಮಿಯನ್ನು ಕಾಣಿ: "ತತ್ವಮಸಿ".','See Swami in the person before you.'),
('manikanta',1,'ಮಕ್ಕಳಿಗೆ ಹುಲಿ ಸವಾರಿ ಕಥೆ ಹೇಳಿ.','Tell a child the tiger-ride story.'),
('values',12,'ನಿಮ್ಮ ಸುತ್ತಲಿನ ಜಾಗ ಸ್ವಚ್ಛ ಮಾಡಿ.','Clean the space around you.'),
('rituals',11,'ಹತ್ತಿರದ ದೇವಸ್ಥಾನಕ್ಕೆ ಹೋಗಿ ಬನ್ನಿ.','Visit a nearby temple.'),
('mandala',0,'ಅರ್ಧ ದಾರಿ! ಮೊದಲ 20 ದಿನದಲ್ಲಿ ಏನು ಬದಲಾಯಿತು ಎಂದು ಬರೆಯಿರಿ.','Half way! Write what has changed in you.'),
('names',17,'ಮಾಲೆ ಹಿಡಿದು ಒಂದು ಸುತ್ತು ಜಪ ಮಾಡಿ.','Do one full round of japa on a mala.'),
('vavar',5,'ಒಬ್ಬರೊಂದಿಗಿನ ಮನಸ್ತಾಪ ಮರೆತು ಮಾತನಾಡಿ.','Make up with someone.'),
('pamba',7,'ಇಂದು ಪ್ಲಾಸ್ಟಿಕ್ ಬಳಸಬೇಡಿ.','Use no single-use plastic today.'),
('sabari',13,'ತಾಳ್ಮೆಯ ದಿನ: ಸರದಿಯಲ್ಲಿ ನಗುತ್ತಾ ಕಾಯಿರಿ.','Practise patience: wait with a smile.'),
('padi',8,'ಅಹಂಕಾರ ಬಿಡಿ: ಒಬ್ಬರಲ್ಲಿ ಕ್ಷಮೆ ಕೇಳಿ.','Drop pride: say sorry to someone.'),
('irumudi',5,'ತಂದೆ ತಾಯಿ, ಗುರುಗಳನ್ನು ನೆನೆದು ಕೃತಜ್ಞತೆ ಹೇಳಿ.','Thank your parents and teachers.'),
('route',6,'ವರ್ಚುವಲ್ ಕ್ಯೂ ಬುಕಿಂಗ್ ಮತ್ತು ಪ್ರಯಾಣ ಪರಿಶೀಲಿಸಿ.','Check your Virtual Queue booking and travel.'),
('values',12,'ಹಳೆಯ ಬಟ್ಟೆ ಅಥವಾ ಕಂಬಳಿ ದಾನ ಮಾಡಿ.','Donate clothes or a blanket.'),
('sharanam',14,'ಅರ್ಥ ತಿಳಿದು ಶರಣಂಗಳನ್ನು ಕೂಗಿ.','Call each Sharanam thinking of its meaning.'),
('birth',10,'ಶಿವ ಮತ್ತು ವಿಷ್ಣು ಇಬ್ಬರನ್ನೂ ಪೂಜಿಸಿ.','Pray to both Shiva and Vishnu.'),
('malikappuram',9,'ಕೊಟ್ಟ ಮಾತೊಂದನ್ನು ಈಡೇರಿಸಿ.','Keep one promise you have made.'),
('temple',16,'10 ನಿಮಿಷ ಮೌನವಾಗಿ ಧ್ಯಾನ ಮಾಡಿ.','Sit in silence for 10 minutes.'),
('rituals',11,'"ಹರಿವರಾಸನಂ" ಕೇಳಿ ಮಲಗಿ.','Listen to Harivarasanam before sleep.'),
('padi',8,'18 ಮೆಟ್ಟಿಲುಗಳ ಅರ್ಥವನ್ನು ಮನೆಯವರಿಗೆ ಹೇಳಿ.','Explain the 18 steps to your family.'),
('pandalam',15,'ತಿರುವಾಭರಣ ಯಾತ್ರೆಯ ಕಥೆ ಹಂಚಿಕೊಳ್ಳಿ.','Share the story of the Thiruvabharanam.'),
('values',12,'ಕುಟುಂಬ ಭಜನೆ ಮಾಡಿ.','Sing bhajans together at home.'),
('route',4,'ಆರೋಗ್ಯ ತಪಾಸಣೆ, ನಿತ್ಯದ ಔಷಧಿ ಸಿದ್ಧಪಡಿಸಿ.','Check your health and pack regular medicines.'),
('irumudi',3,'ಗುರುಸ್ವಾಮಿಗಳೊಂದಿಗೆ ಕೆಟ್ಟು ನಿರ ಸಿದ್ಧತೆ ಮಾಡಿ.','Plan Kettunira with your Guruswami.'),
('padi',2,'ನಿಮ್ಮ ಬೇಡಿಕೆಯನ್ನು ಸ್ವಾಮಿಯ ಮುಂದೆ ಇಡಿ.','Place your prayer before Swami.'),
('home',9,'41 ದಿನ ಪೂರ್ಣ! ಕೃತಜ್ಞತೆ ಸಲ್ಲಿಸಿ. ಒಳ್ಳೆಯ ಅಭ್ಯಾಸ ಮುಂದುವರಿಸಿ.','41 days complete! Give thanks and keep the good habits.'),
]
assert len(D) == 41
DAYS = [dict(s=s, g=g, kn=k, en=e) for s, g, k, e in D]

def sec(id_, icon, kn, en, body, img=None):
    pic = f'<img class="band" src="{img}" alt="" loading="lazy">' if img else ''
    return f'<section id="{id_}" class="card">{pic}<h2><span aria-hidden="true">{icon}</span> {T(kn, en)}</h2>{body}</section>'
def fold(kn, en, inner, open_=False):
    return f'<details{" open" if open_ else ""}><summary>{T(kn, en)}</summary><div>{inner}</div></details>'

NAV = [('days','🪔','ನನ್ನ 41 ದಿನ','My 41 days','#e85d04'),('start','📿','ಮಾಲಾ ಧಾರಣೆ','Mala Dharana','#9d0208'),('rules','🌿','ನಿಯಮಗಳು','Vratha rules','#2d6a4f'),('puja','🔔','ನಿತ್ಯ ಪೂಜೆ','Daily puja','#b5179e'),
       ('irumudi','🥥','ಇರುಮುಡಿ','Irumudi','#7f5539'),('yatra','⛰️','ಯಾತ್ರೆ & ಬುಕಿಂಗ್','Yatra & booking','#0077b6'),('stories','📖','ಕಥೆಗಳು','Stories','#5a189a'),('songs','🎵','ಹಾಡುಗಳು','Songs','#c9184a'),('games','🎮','ಆಟಗಳು','Games','#087f5b'),('faq','❓','ಪ್ರಶ್ನೆಗಳು','Questions','#4361ee')]
nav = '<nav class="tiles" aria-label="Sections">' + ''.join(f'<a href="#{i}" style="--c:{c}"><b aria-hidden="true">{ic}</b>{T(k, e)}</a>' for i, ic, k, e, c in NAV) + '</nav>'

days = sec('days','🪔','ನನ್ನ 41 ದಿನಗಳ ಮಂಡಲ','My 41-day Mandala',
 P('ನೀವು ವ್ರತ ಆರಂಭಿಸಿದ ದಿನ ಆರಿಸಿ. ಪ್ರತಿ ದಿನದ ದೀಪ ಒತ್ತಿ: ಒಂದು ಸಣ್ಣ ನಡೆ, ಒಂದು ಕಥೆ, ಒಂದು ಆಟ.','Choose the day your vratha began. Tap a lamp: one small act, one story, one game.')+
 f'<div class="row"><label class="date">{T("ಆರಂಭ ದಿನ","Start date")} <input type="date" id="start-date"></label><button class="btn" id="today">{T("ಇಂದಿನಿಂದ ಆರಂಭ","Start today")}</button></div>'
 '<p class="count" id="count" aria-live="polite"></p><div class="lamps" id="lamps"></div><div class="day" id="day"></div>')

start = sec('start','📿','ಆರಂಭ: ಮಾಲಾ ಧಾರಣೆ','Begin: wearing the mala',
 L([('ಗುರುಸ್ವಾಮಿ ಅಥವಾ ದೇವಸ್ಥಾನದ ಅರ್ಚಕರಿಂದ ಮಾಲೆ ಧರಿಸುವುದು ರೂಢಿ. ತುಳಸಿ ಅಥವಾ ರುದ್ರಾಕ್ಷಿ ಮಾಲೆ.','A mala of tulasi or rudraksha is usually given by a Guruswami or a temple priest.'),
    ('ವೃಶ್ಚಿಕ ಮಾಸದ ಮೊದಲ ದಿನ (ಕಾರ್ತಿಕ) ಬಹಳ ಜನ ಆರಂಭಿಸುತ್ತಾರೆ. ಯಾತ್ರೆಗೆ 41 ದಿನ ಮುಂಚೆ ಬೇರೆ ಒಳ್ಳೆಯ ದಿನವೂ ಆಗುತ್ತದೆ.','Many begin on the first day of Vrischikam (Karthika). Another good day, 41 days before the journey, also works.'),
    ('ಸ್ನಾನ ಮಾಡಿ, ಮನೆಯ ಹಿರಿಯರಿಗೆ ನಮಸ್ಕರಿಸಿ, ದೇವರ ಮುಂದೆ ದೀಪ ಹಚ್ಚಿ ಮಾಲೆ ಧರಿಸಿ.','Bathe, take the blessings of elders, light a lamp and receive the mala.')])+
 '<div class="mantra"><b>'+T('ಮಾಲಾ ಧಾರಣ ಮಂತ್ರ','Mala Dharana mantra')+'</b><p lang="sa">ಜ್ಞಾನಮುದ್ರಾಂ ಶಾಸ್ತ್ರಮುದ್ರಾಂ ಗುರುಮುದ್ರಾಂ ನಮಾಮ್ಯಹಮ್ ।<br>ವನಮುದ್ರಾಂ ಶುದ್ಧಮುದ್ರಾಂ ರುದ್ರಮುದ್ರಾಂ ನಮಾಮ್ಯಹಮ್ ॥<br>ಶಾಂತಮುದ್ರಾಂ ಸತ್ಯಮುದ್ರಾಂ ವ್ರತಮುದ್ರಾಂ ನಮಾಮ್ಯಹಮ್ ।<br>ಶಬರ್ಯಾಶ್ರಮಸತ್ಯೇನ ಮುದ್ರಾಂ ಪಾತು ಸದಾಪಿ ಮಾಮ್ ॥</p></div>', 'img/ayyappa_lamps.jpg')

rules = sec('rules','🌿','ವ್ರತದ ನಿಯಮಗಳು','Vratha rules',
 '<div class="two"><div class="do"><h3>✅ '+T('ಮಾಡಿ','Do')+'</h3>'+L([('ದಿನಕ್ಕೆ ಎರಡು ಬಾರಿ ಸ್ನಾನ ಮತ್ತು ಪೂಜೆ','Bathe and pray morning and evening'),('ಸರಳ ಸಸ್ಯಾಹಾರ; ಮನೆಯ ತಾಜಾ ಅಡುಗೆ','Simple, fresh vegetarian food'),('ಕಪ್ಪು, ನೀಲಿ ಅಥವಾ ಕೇಸರಿ ಉಡುಪು','Wear black, blue or saffron'),('ಎಲ್ಲರನ್ನೂ "ಸ್ವಾಮಿ" ಎಂದು ಗೌರವಿಸಿ','Treat everyone as "Swami"'),('ಬ್ರಹ್ಮಚರ್ಯ, ಸಿಹಿ ಮಾತು, ಸೇವೆ','Celibacy, kind words, service')])+
 '</div><div class="dont"><h3>🚫 '+T('ಬಿಡಿ','Avoid')+'</h3>'+L([('ಮದ್ಯ, ತಂಬಾಕು','Alcohol and tobacco'),('ಮಾಂಸಾಹಾರ','Non-vegetarian food'),('ಕೋಪ, ಸುಳ್ಳು, ಜಗಳ','Anger, lies and quarrels'),('ಅನೇಕರು ಕ್ಷೌರ, ಪಾದರಕ್ಷೆ ಬಿಡುತ್ತಾರೆ','Many stop shaving and walk barefoot')])+'</div></div>'+
 P('ಕೆಲಸ, ಶಾಲೆ, ಆರೋಗ್ಯದ ಕಾರಣ ಏನಾದರೂ ಪಾಲಿಸಲಾಗದಿದ್ದರೆ ಗುರುಸ್ವಾಮಿಗಳನ್ನು ಕೇಳಿ. ಔಷಧಿ ನಿಲ್ಲಿಸಬೇಡಿ.','If work, school or health makes a rule hard, ask your Guruswami. Never stop your medicines.'))

calls = ['ಸ್ವಾಮಿಯೇ','ಹರಿಹರ ಸುತನೇ','ಕನ್ನಿಮೂಲ ಗಣಪತಿಯೇ','ಮಾಳಿಗಪ್ಪುರತ್ತಮ್ಮನೇ','ವಾವರ್ ಸ್ವಾಮಿಯೇ','ಪಂದಳ ರಾಜಕುಮಾರನೇ','ಅನ್ನದಾನ ಪ್ರಭುವೇ','ವನವಾಸನೇ','ಪಂಪಾ ವಾಸನೇ','ಪದಿನೆಟ್ಟಾಂ ಪಡಿಯೇ']
puja = sec('puja','🔔','ನಿತ್ಯ ಪೂಜೆ','Daily puja at home',
 L([('ಸ್ನಾನ, ಶುಭ್ರ ಉಡುಪು, ಹಣೆಗೆ ವಿಭೂತಿ / ಚಂದನ','Bathe, wear clean clothes, apply vibhuti or sandal'),('ದೀಪ ಹಚ್ಚಿ; ಮೊದಲು ಗಣಪತಿ ಪ್ರಾರ್ಥನೆ','Light the lamp; pray to Ganesha first'),('ಹೂವು, ಊದುಬತ್ತಿ, ಸರಳ ನೈವೇದ್ಯ (ಹಣ್ಣು, ಬೆಲ್ಲ)','Offer flowers, incense and fruit or jaggery'),('ಶರಣಂ ವಿಳಿ, 108 ನಾಮ ಅಥವಾ ಭಜನೆ','Sharanam calls, the 108 names or a bhajan'),('ಆರತಿ, ಪ್ರಾರ್ಥನೆ; ರಾತ್ರಿ "ಹರಿವರಾಸನಂ" ಕೇಳಿ','Aarti and prayer; at night listen to Harivarasanam')],'ol')+
 '<h3>'+T('ಶರಣಂ ಕೂಗು — ಒತ್ತಿ ಹೇಳಿ','Sharanam calls — tap and answer')+'</h3><div class="calls">'+''.join(f'<button lang="kn">{c}</button>' for c in calls)+'</div><p class="answer" id="answer" lang="kn" aria-live="polite">ಶರಣಂ ಅಯ್ಯಪ್ಪ 🙏</p>')

IRU = [('ಮುಂದಿನ ಗಂಟು (ಸ್ವಾಮಿಗೆ)','Front pouch (for Swami)',[('ತುಪ್ಪ ತುಂಬಿದ ತೆಂಗಿನಕಾಯಿ','Coconut filled with ghee'),('ಅಕ್ಕಿ','Rice'),('ಕರ್ಪೂರ, ಅರಿಶಿನ','Camphor, turmeric'),('ವೀಳ್ಯದೆಲೆ, ಅಡಿಕೆ','Betel leaves and areca nut'),('ನಾಣ್ಯ, ಬೆಲ್ಲ, ಅವಲಕ್ಕಿ','Coins, jaggery, beaten rice')]),
       ('ಹಿಂದಿನ ಗಂಟು (ದಾರಿಗೆ)','Back pouch (for the journey)',[('ಒಡೆಯಲು ತೆಂಗಿನಕಾಯಿಗಳು','Coconuts to break on the way'),('ಸ್ವಲ್ಪ ಅಕ್ಕಿ, ಒಣ ತಿಂಡಿ','Some rice and dry food')])]
irumudi = sec('irumudi','🥥','ಇರುಮುಡಿ','The Irumudi',
 '<div class="two">'+''.join(f'<div class="do"><h3>{T(k,e)}</h3><div class="checks">'+''.join(f'<label><input type="checkbox" data-k="i{n}-{j}"> {T(a,b)}</label>' for j,(a,b) in enumerate(items))+'</div></div>' for n,(k,e,items) in enumerate(IRU))+'</div>'+
 P('ಸಾಮಗ್ರಿಗಳು ಪ್ರದೇಶ ಮತ್ತು ಸಂಪ್ರದಾಯದಂತೆ ಸ್ವಲ್ಪ ಬದಲಾಗುತ್ತವೆ. ಗುರುಸ್ವಾಮಿಗಳ ಪಟ್ಟಿಯೇ ಅಂತಿಮ.','Items differ a little by region. Your Guruswami\'s list is the final one.'), 'img/ayyappa_steps.jpg')

# FACTS checked 25 Dec 2026: TDB virtual queue, spot booking stopped from 25 Dec (Kerala HC), season dates, cardiac advisory
photos = ''.join(f'<img src="img/ayyappa/{f}.jpg" alt="" loading="lazy">' for f in ['forest_walk','river_bath','hill_climb','lamps_river','forest_crowd','temple_steps'])
yatra = sec('yatra','⛰️','ಯಾತ್ರೆ ಮತ್ತು ದರ್ಶನ ಬುಕಿಂಗ್','The journey and booking',
 '<div class="alert"><b>'+T('2026–27 ಸೀಸನ್ (25 ಡಿಸೆಂಬರ್ 2026 ರಂದು ಪರಿಶೀಲಿಸಿದ್ದು)','2026–27 season (checked 25 December 2026)')+'</b>'+
 L([('ಮಂಡಲ ಪೂಜೆ: 27 ಡಿಸೆಂಬರ್ 2026','Mandala Pooja: 27 December 2026'),('ಮಕರವಿಳಕ್ಕಿಗೆ ದೇವಸ್ಥಾನ ಮತ್ತೆ ತೆರೆಯುವುದು: 30 ಡಿಸೆಂಬರ್','Temple reopens for Makaravilakku: 30 December'),('ಮಕರವಿಳಕ್ಕು: 14 ಜನವರಿ 2027','Makaravilakku: 14 January 2027'),('25 ಡಿಸೆಂಬರ್‌ನಿಂದ ಸ್ಪಾಟ್ ಬುಕಿಂಗ್ ಇಲ್ಲ: ವರ್ಚುವಲ್ ಕ್ಯೂ ಬುಕಿಂಗ್ ಕಡ್ಡಾಯ','From 25 December there is no spot booking: Virtual Queue booking is compulsory')])+
 '<a class="btn" href="https://sabarimalaonline.org" target="_blank" rel="noopener">'+T('ಅಧಿಕೃತ ಉಚಿತ ಬುಕಿಂಗ್: sabarimalaonline.org','Official free booking: sabarimalaonline.org')+'</a></div>'+
 '<h3>'+T('ಬುಕಿಂಗ್ ಹೇಗೆ','How to book')+'</h3>'+L([('ಮೊಬೈಲ್ ಮತ್ತು ಇಮೇಲ್‌ನಿಂದ ನೋಂದಣಿ','Register with mobile number and email'),('ಪ್ರತಿ ಯಾತ್ರಿಕನ ಫೋಟೋ, ಆಧಾರ್ ಅಥವಾ ವೋಟರ್ ಐಡಿ','Add each pilgrim with photo and Aadhaar or Voter ID'),('ದಿನ, ಸಮಯ ಆರಿಸಿ; ಪಾಸ್ ಮತ್ತು ಅದೇ ಮೂಲ ಐಡಿ ಜೊತೆಗಿರಲಿ','Pick date and time; carry the pass and the same original ID')],'ol')+
 '<h3>'+T('ತಲುಪುವ ದಾರಿ','How to reach')+'</h3>'+L([('ರೈಲು: ಚೆಂಗನ್ನೂರು ಅಥವಾ ಕೊಟ್ಟಾಯಂ; ವಿಮಾನ: ಕೊಚ್ಚಿ','Train: Chengannur or Kottayam; air: Kochi'),('ವಾಹನಗಳು ನಿಲಕ್ಕಲ್‌ನಲ್ಲಿ; ಅಲ್ಲಿಂದ ಪಂಪೆಗೆ ಬಸ್','Vehicles park at Nilakkal; buses run to Pamba'),('ಪಂಪೆಯಿಂದ ಸನ್ನಿಧಾನಕ್ಕೆ ಸುಮಾರು 5 ಕಿ.ಮೀ. ನಡಿಗೆ','About 5 km on foot from Pamba to the Sannidhanam')])+
 '<div class="health">❤️ '+P('ಕೇರಳ ಆರೋಗ್ಯ ಇಲಾಖೆ: ಹೃದಯ ಸಮಸ್ಯೆ ಇರುವವರು ಬೆಟ್ಟ ಏರುವ ಮುನ್ನ ವೈದ್ಯರ ಅನುಮತಿ ಪಡೆಯಿರಿ. ಎದೆನೋವು ಅಥವಾ ಉಸಿರುಕಟ್ಟಿದರೆ ತಕ್ಷಣ ನಿಂತು ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ. ನಿತ್ಯದ ಔಷಧಿ ಬಿಡಬೇಡಿ.','Kerala Health Department advice: with a heart condition, get a doctor\'s clearance before the climb. Stop at once and get medical help for chest pain or breathlessness. Keep taking regular medicines.')+'</div>'+
 f'<div class="photos">{photos}</div>')

stories = sec('stories','📖','ಅಯ್ಯಪ್ಪ ಸ್ವಾಮಿಯ ಕಥೆಗಳು ಮತ್ತು ಆಚರಣೆಗಳು','Stories and rituals',
 ''.join(f'<details id="s-{k}"><summary><span class="num">{n+1}</span>{T(KN[k][0], EN[k][0])}</summary><div>'+''.join(f'<p class="kn" lang="kn">{p}</p>' for p in KN[k][1])+''.join(f'<p class="en" lang="en">{p}</p>' for p in EN[k][1])+'</div></details>' for n,k in enumerate(ORDER))+
 P('ಭಕ್ತರು ಹೇಳುವಂತೆ ಕಥೆಗಳನ್ನು ಹೇಳಲಾಗಿದೆ; ಕುಟುಂಬ, ಪ್ರದೇಶಗಳಲ್ಲಿ ಕೆಲವು ಭಾಗ ಬೇರೆಯಿರಬಹುದು.','Told as devotees tell them; families and regions differ in places.'))

SONGS = [('UOGXzfLW8vc','ಹರಿಹರ ಸುತನೇ'),('hfIpmrnAiIk','ಹುಲಿಯೇರಿ ಬಂದ ಮಣಿಕಂಠ'),('_Ig9Mpqf9hc','ಹದಿನೆಂಟಾಂ ಪಡಿ'),('KplILYGBovg','ಕರುಣಾಮಯ ಅಯ್ಯಪ್ಪ'),('1Zo3yL76uYg','மலை அழைக்குதடா ஐயப்பா'),('rn5pubakWH8','என்னைத் தாங்கும் மணிகண்டா')]
songs = sec('songs','🎵','ಅಯ್ಯಪ್ಪ ಹಾಡುಗಳು','Ayyappa songs',
 '<div class="video"><iframe loading="lazy" src="https://www.youtube.com/embed/videoseries?list=PLS77U4di8irM&rel=0&playsinline=1" title="Ayyappa songs playlist" allow="encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>'
 '<div class="grid">'+''.join(f'<button class="song" data-yt="{y}"><img src="https://i.ytimg.com/vi/{y}/hqdefault.jpg" alt="" loading="lazy"><b>▶ {t}</b></button>' for y,t in SONGS)+'</div>')

games = sec('games','🎮','18 ಮೆಟ್ಟಿಲು, 18 ಆಟಗಳು','18 steps, 18 games',
 '<div class="grid">'+''.join(f'<a class="gm" href="{h}"><img src="{im}" alt="" loading="lazy"><b>{n+1}. {T(GKN[n], nm)}</b></a>' for n,(h,im,_,nm,_d) in enumerate(GAMES))+'</div>'
 '<a class="btn" href="ayyappa.html#steps">🪜 '+T('18 ಮೆಟ್ಟಿಲು ಏರಿ','Climb the 18 steps')+'</a>')

home = sec('home','🏠','ಮನೆಗೆ ಮರಳಿ: ಮಾಲಾ ವಿಸರ್ಜನೆ','Coming home: removing the mala',
 P('ದರ್ಶನದ ನಂತರ ಮನೆಗೆ ಬಂದು, ದೀಪ ಹಚ್ಚಿ, ಗುರುಸ್ವಾಮಿ ಅಥವಾ ತಾಯಿಯ ಕೈಯಿಂದ ಮಾಲೆ ತೆಗೆಸುವುದು ರೂಢಿ. ಕೆಲವರು ದೇವಸ್ಥಾನದಲ್ಲೇ ತೆಗೆಯುತ್ತಾರೆ.','After darshan, light the lamp at home and have the mala removed by your Guruswami or your mother. Some remove it at a temple.')+
 '<div class="mantra"><b>'+T('ಮಾಲಾ ವಿಸರ್ಜನ ಮಂತ್ರ','Mala removal mantra')+'</b><p lang="sa">ಅಪೂರ್ವಮಚಲಾರೋಹ ದಿವ್ಯದರ್ಶನಕಾರಣ ।<br>ಶಾಸ್ತೃಮುದ್ರಾತ್ ಮಹಾದೇವ ದೇಹಿ ಮೇ ವ್ರತಮೋಚನಮ್ ॥</p></div>')

FAQ = [('ಯಾತ್ರೆಗೆ ಹೋಗದೆ ಮನೆಯಲ್ಲಿ 41 ದಿನ ಪೂಜೆ ಮಾಡಬಹುದೇ?','Can I keep 41 days of prayer without travelling?','ಹೌದು. ಭಕ್ತಿಯ ದಿನಚರಿಯಾಗಿ ಯಾರಾದರೂ ದೀಪ, ಜಪ, ಸೇವೆ ಮಾಡಬಹುದು. ಮಾಲಾ ವ್ರತ ಮಾತ್ರ ಯಾತ್ರೆಗೆ ಸಂಬಂಧಿಸಿದ್ದು.','Yes. Anyone can keep lamp, japa and service as a devotion. The mala vratha itself belongs to the pilgrimage.'),
 ('ಮಹಿಳೆಯರು ಹೋಗಬಹುದೇ?','Can women go?','ಸಂಪ್ರದಾಯದಂತೆ ಸುಮಾರು 10 ರಿಂದ 50 ವರ್ಷದ ಹೆಣ್ಣುಮಕ್ಕಳು ಶಬರಿಮಲೆ ಏರುವುದಿಲ್ಲ. 2018 ರಲ್ಲಿ ಸುಪ್ರೀಂ ಕೋರ್ಟ್ ಎಲ್ಲ ವಯಸ್ಸಿನವರಿಗೂ ಅವಕಾಶ ನೀಡಿತು; ನಂತರ ಸಂಬಂಧಿತ ಪ್ರಶ್ನೆಗಳು ದೊಡ್ಡ ಪೀಠಕ್ಕೆ ಹೋದವು. ಹೊರಡುವ ಮುನ್ನ ಇತ್ತೀಚಿನ ಸ್ಥಿತಿ ತಿಳಿಯಿರಿ.','By tradition, girls and women of about 10 to 50 do not make the climb. In 2018 the Supreme Court opened the temple to all ages; related questions then went to a larger bench. Check the latest position before you plan.'),
 ('ಕನ್ನಿ ಸ್ವಾಮಿ ಎಂದರೆ ಯಾರು?','Who is a Kanni swami?','ಮೊದಲ ಬಾರಿ ಶಬರಿಮಲೆ ಯಾತ್ರೆ ಮಾಡುವವರು.','A first-time pilgrim.'),
 ('ವ್ರತದ ಮಧ್ಯೆ ತೊಂದರೆ ಅಥವಾ ಸೂತಕ ಬಂದರೆ?','What if there is illness or a death in the family?','ಸಂಪ್ರದಾಯಗಳು ಬೇರೆ ಬೇರೆ. ಗುರುಸ್ವಾಮಿಗಳನ್ನು ಕೇಳಿ. ಅನಾರೋಗ್ಯದಲ್ಲಿ ಮೊದಲು ವೈದ್ಯರ ಮಾತು.','Customs differ, so ask your Guruswami. In illness, follow your doctor first.')]
faq = sec('faq','❓','ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು','Common questions', ''.join(fold(q,qe,P(a,ae)) for q,qe,a,ae in FAQ))

CSS = """
:root{--ink:#fff4da;--muted:#e3d3f5;--gold:#ffd35a;--saf:#f6a723;color-scheme:dark}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:12px}
body{margin:0;background:linear-gradient(180deg,#2b0a3d,#1c1442 30%,#2a0f2e);color:var(--ink);font:19px/1.6 "Mukta","Noto Sans Kannada",system-ui,sans-serif;padding:0 12px 80px}
body.l-kn .en,body.l-en .kn{display:none!important}
.wrap{max-width:980px;margin:0 auto;display:grid;gap:18px}.wrap>*{min-width:0}
h1,h2,h3{font-family:"Baloo 2","Baloo Tamma 2",system-ui,sans-serif;line-height:1.25;margin:0 0 10px}
h1{font-size:clamp(30px,7vw,54px);color:var(--gold)}h2{font-size:clamp(24px,5vw,32px);color:var(--gold)}h3{font-size:21px;margin-top:14px}
p{margin:0 0 10px}a{color:var(--gold)}ul,ol{margin:0 0 10px;padding-left:22px}
.top{display:flex;justify-content:space-between;align-items:center;padding:10px 0 0;gap:8px}
.hero{border-radius:24px;overflow:hidden;border:2px solid #ffd35a77;background:#1c1442}.hero img{width:100%;height:auto;display:block}.hero div{padding:16px 18px}
.btn{display:inline-block;background:linear-gradient(90deg,#f6a723,#ffd35a);color:#2b1700;border:0;border-radius:99px;padding:9px 18px;font:700 17px "Mukta",sans-serif;text-decoration:none;cursor:pointer}
.tiles{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}@media(max-width:640px){.tiles{grid-template-columns:repeat(2,1fr)}}
.tiles a{background:var(--c);color:#fff;border-radius:16px;padding:10px 8px;text-align:center;text-decoration:none;font-weight:700;line-height:1.25;box-shadow:inset 0 0 0 2px #ffffff33}.tiles b{display:block;font-size:30px}
.card{background:linear-gradient(160deg,#3a2268,#241a52);border:1px solid #ffd35a44;border-radius:22px;padding:18px;overflow:hidden}
.band{display:block;width:calc(100% + 36px);margin:-18px -18px 14px;aspect-ratio:16/7;object-fit:cover}
.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.date input{font:inherit;border-radius:10px;border:0;padding:4px 8px;color-scheme:light;background:#fff4da;color:#2b1700}
.count{font-weight:700;color:var(--gold);margin:12px 0}
.lamps{display:grid;grid-template-columns:repeat(auto-fill,minmax(46px,1fr));gap:6px}
.lamps button{border:1px solid #ffd35a55;background:#1c1442;color:var(--ink);border-radius:12px;padding:4px 0;font:700 16px "Baloo 2",sans-serif;cursor:pointer;line-height:1.2}
.lamps button.done{background:linear-gradient(180deg,#ffd35a,#f6a723);color:#2b1700}.lamps button.now{outline:3px solid #ff5d8f}.lamps button.sel{border-color:#fff;border-width:3px}
.day{margin-top:14px;background:#fff4da;color:#2b1700;border-radius:18px;padding:16px}.day h3{margin-top:0;color:#9d0208}.day a{color:#7a1c00;font-weight:700}.day .act{font-size:22px;font-weight:700}
.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}@media(max-width:640px){.two{grid-template-columns:1fr}}
.do,.dont,.alert,.health,.mantra{border-radius:16px;padding:12px 16px}.do{background:#1f5a45}.dont{background:#6d1a2c}.alert{background:#7a3b00}.health{background:#6d1a2c;margin-top:12px}
.mantra{background:#1c1442;border:1px dashed var(--gold);text-align:center;margin-top:10px}.mantra p{font-size:19px;margin:8px 0 0}
.calls{display:flex;flex-wrap:wrap;gap:8px}.calls button{background:#b5179e;color:#fff;border:0;border-radius:99px;padding:7px 14px;font:600 17px "Mukta",sans-serif;cursor:pointer}
.answer{text-align:center;font:800 30px "Baloo Tamma 2",sans-serif;color:var(--gold);margin:14px 0 0;transition:transform .2s}.answer.pop{transform:scale(1.18)}
.checks{display:grid;gap:6px}.checks input{width:20px;height:20px;vertical-align:-3px;accent-color:#f6a723}
.photos{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}.photos img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:14px;display:block}
details{background:#1c144299;border:1px solid #ffd35a33;border-radius:14px;margin-bottom:8px}summary{cursor:pointer;padding:10px 14px;font-weight:700}details>div{padding:0 14px 8px}
.num{display:inline-block;min-width:30px;color:var(--gold)}
.video{aspect-ratio:16/9;border-radius:16px;overflow:hidden;margin-bottom:12px}.video iframe{width:100%;height:100%;border:0;display:block}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin-bottom:12px}
.gm,.song{background:#1c1442;border:1px solid #ffd35a44;border-radius:16px;overflow:hidden;text-decoration:none;color:var(--ink);padding:0;cursor:pointer;font:600 16px/1.35 "Mukta",sans-serif;text-align:left}
.gm img,.song img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block}.gm b,.song b{display:block;padding:8px 10px}.song iframe{width:100%;aspect-ratio:16/9;border:0;display:block}
footer{text-align:center;color:var(--muted);font-size:15px}
.up{position:fixed;right:12px;bottom:14px;background:var(--saf);color:#2b1700;border-radius:99px;padding:8px 14px;font-weight:800;text-decoration:none}
"""

JS = r"""
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let lang=get('ayy-lang','kn'),st=get('ayy-mandala',{start:null,done:{}}),sel=null;
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=iso(new Date());
if(!st.start)st.start=(today>='2026-11-17'&&today<='2026-12-27')?'2026-11-17':today;
const dayNo=()=>Math.round((Date.parse(today)-Date.parse(st.start))/864e5)+1;
const t=(k,e)=>lang==='kn'?k:e;
function openStory(k){const d=$('#s-'+k);d.open=true;d.scrollIntoView()}
function show(i){sel=i;const d=DAYS[i],g=GAMES[d.g],s=STORY[d.s];
 $('#day').innerHTML=`<h3>${t('ದಿನ','Day')} ${i+1} / 41</h3><p class="act">🌼 ${t(d.kn,d.en)}</p>
 <p>📖 <a href="#s-${d.s}" id="ds">${t(s[0],s[1])}</a><br>🎮 <a href="${g[0]}">${t(g[1],g[2])}</a><br>🎵 <a href="#songs">${t('ಇಂದಿನ ಭಜನೆ ಕೇಳಿ','Listen to a bhajan')}</a></p>
 <button class="btn" id="mark">${st.done[i]?t('✓ ಮುಗಿದಿದೆ — ತೆಗೆಯಿರಿ','✓ Done — undo'):t('🪔 ಇಂದಿನ ದೀಪ ಹಚ್ಚಿ','🪔 Light today\'s lamp')}</button>`;
 $('#ds').onclick=e=>{e.preventDefault();openStory(d.s)};
 $('#mark').onclick=()=>{if(st.done[i])delete st.done[i];else st.done[i]=1;put('ayy-mandala',st);draw()};
 $$('#lamps button').forEach((b,j)=>b.classList.toggle('sel',j===i))}
function draw(){const n=dayNo(),done=Object.keys(st.done).length;
 $('#start-date').value=st.start;
 $('#count').textContent=(n<1?t(`ವ್ರತ ಆರಂಭಕ್ಕೆ ${1-n} ದಿನ`,`${1-n} days until your vratha begins`):n>41?t('41 ದಿನ ಕಳೆದಿವೆ','Your 41 days are over'):t(`ಇಂದು ದಿನ ${n}`,`Today is day ${n}`))+' · '+t(`${done} ದೀಪ ಬೆಳಗಿವೆ`,`${done} lamps lit`);
 $('#lamps').innerHTML=DAYS.map((d,i)=>`<button class="${st.done[i]?'done':''} ${i+1===n?'now':''}" aria-label="Day ${i+1}">${st.done[i]?'🪔':'○'}<br>${i+1}</button>`).join('');
 $$('#lamps button').forEach((b,i)=>b.onclick=()=>show(i));
 show(sel??Math.min(40,Math.max(0,n-1)))}
function setLang(l){lang=l;put('ayy-lang',l);document.body.className='l-'+l;document.documentElement.lang=l;$('#lang').textContent=l==='kn'?'English':'ಕನ್ನಡ';draw()}
$('#lang').onclick=()=>setLang(lang==='kn'?'en':'kn');
const restart=v=>{if(!v)return;st={start:v,done:{}};sel=null;put('ayy-mandala',st);draw()};
const change=v=>{if(v&&v!==st.start){if(Object.keys(st.done).length&&!confirm(t('ಹೊಸ ದಿನಾಂಕದಿಂದ ಆರಂಭಿಸಿದರೆ ಬೆಳಗಿದ ದೀಪಗಳು ಅಳಿಯುತ್ತವೆ. ಮುಂದುವರಿಸಲೇ?','A new start date clears your lit lamps. Continue?'))){draw();return}restart(v)}};
$('#start-date').onchange=e=>change(e.target.value);$('#today').onclick=()=>change(today);
$$('.calls button').forEach(b=>b.onclick=()=>{const a=$('#answer');a.textContent=b.textContent+'… ಶರಣಂ ಅಯ್ಯಪ್ಪ 🙏';a.classList.add('pop');setTimeout(()=>a.classList.remove('pop'),250);try{navigator.vibrate&&navigator.vibrate(15)}catch(e){}});
const ticks=get('ayy-irumudi',{});$$('.checks input').forEach(c=>{c.checked=!!ticks[c.dataset.k];c.onchange=()=>{ticks[c.dataset.k]=c.checked;put('ayy-irumudi',ticks)}});
$$('button.song').forEach(b=>b.onclick=()=>{const d=document.createElement('div');d.className='song';d.innerHTML=`<iframe src="https://www.youtube.com/embed/${b.dataset.yt}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; fullscreen" referrerpolicy="strict-origin-when-cross-origin" title="Song"></iframe>`;b.replaceWith(d)});
$('#share').onclick=async()=>{const url='https://worldofwondersstudio.com/ayyappa-mandala.html';try{if(navigator.share)await navigator.share({title:document.title,url});else{await navigator.clipboard.writeText(url);$('#share').textContent='✓'}}catch(e){}};
setLang(lang);
"""

data = 'const DAYS=%s,STORY=%s,GAMES=%s;' % (
    json.dumps(DAYS, ensure_ascii=False),
    json.dumps({k: [KN[k][0], EN[k][0]] for k in ORDER}, ensure_ascii=False),
    json.dumps([[g[0], GKN[i], g[3]] for i, g in enumerate(GAMES)], ensure_ascii=False))
TITLE = 'ಅಯ್ಯಪ್ಪ 41 ದಿನದ ಮಂಡಲ ವ್ರತ — Ayyappa 41-Day Mandala Guide'
DESC = 'ಮಾಲಾ ಧಾರಣೆಯಿಂದ ಮಾಲಾ ವಿಸರ್ಜನೆವರೆಗೆ: 41 ದಿನ, ನಿಯಮ, ಪೂಜೆ, ಇರುಮುಡಿ, ಯಾತ್ರೆ, ಕಥೆ, ಹಾಡು, ಆಟ. The full Sabarimala vratha guide in one page.'
OUT = f"""<!doctype html>
<html lang="kn">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{TITLE} | World of Wonders Studio</title>
<meta name="description" content="{DESC}">
<meta property="og:title" content="{TITLE}">
<meta property="og:description" content="{DESC}">
<meta property="og:image" content="https://worldofwondersstudio.com/img/ayyappa_hero.jpg">
<meta property="og:url" content="https://worldofwondersstudio.com/ayyappa-mandala.html">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="https://worldofwondersstudio.com/ayyappa-mandala.html">
<link rel="icon" href="img/wow_logo.png">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Baloo+Tamma+2:wght@700;800&family=Mukta:wght@400;600;700&family=Noto+Sans+Kannada:wght@400;600;700&display=swap">
<style>{CSS}</style>
</head>
<body class="l-kn">
<div class="wrap" id="top">
<div class="top"><a href="index.html">← World of Wonders</a><button class="btn" id="lang">English</button></div>
<header class="hero"><img src="img/ayyappa_hero.jpg" alt="Lord Ayyappa" width="1400" height="787"><div>
<h1>{T('ಸ್ವಾಮಿ ಅಯ್ಯಪ್ಪ: 41 ದಿನದ ಮಂಡಲ', 'Swami Ayyappa: the 41-day Mandala')}</h1>
{P('ಮಾಲಾ ಧಾರಣೆಯಿಂದ ಮನೆಗೆ ಮರಳುವವರೆಗೆ ತಿಳಿಯಬೇಕಾದ ಎಲ್ಲವೂ ಒಂದೇ ಪುಟದಲ್ಲಿ. ಸ್ವಾಮಿಯೇ ಶರಣಂ ಅಯ್ಯಪ್ಪ 🙏', 'Everything from wearing the mala to coming home, on one page. Swamiye Sharanam Ayyappa 🙏')}
<button class="btn" id="share">↗ {T('ಹಂಚಿಕೊಳ್ಳಿ', 'Share')}</button></div></header>
{nav}{days}{start}{rules}{puja}{irumudi}{yatra}{stories}{songs}{games}{home}{faq}
<footer><p>{T('ಆಚರಣೆಗಳು ಕುಟುಂಬ, ಪ್ರದೇಶಗಳಂತೆ ಬದಲಾಗುತ್ತವೆ: ನಿಮ್ಮ ಗುರುಸ್ವಾಮಿಗಳನ್ನು ಅನುಸರಿಸಿ.', 'Customs vary by family and region: follow your own Guruswami.')}</p>
<p><a href="https://www.youtube.com/@WorldofWondersstudio?sub_confirmation=1" target="_blank" rel="noopener">▶ YouTube</a> · <a href="https://whatsapp.com/channel/0029VbDbyex4o7qNAsIg0H21" target="_blank" rel="noopener">WhatsApp</a> · <a href="ayyappa.html">{T('18 ಮೆಟ್ಟಿಲು', '18 steps')}</a> · <a href="privacy.html">Privacy</a> · <a href="terms.html">Terms</a></p>
<p>© 2026 World of Wonders Studio · by OurSchoolHouse · <a href="https://ourschoolhouse.in">ourschoolhouse.in</a></p></footer>
</div>
<a class="up" href="#top" aria-label="Top">↑</a>
<script>{data}{JS}</script>
</body>
</html>
"""
open(os.path.join(ROOT, 'ayyappa-mandala.html'), 'w', encoding='utf-8').write(OUT)
print('built', len(OUT), 'bytes')
