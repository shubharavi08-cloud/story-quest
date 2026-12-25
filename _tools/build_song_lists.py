#!/usr/bin/env python3
"""Write the song lists inside songs.js from _tools/library/videos.json. Run again after new albums are uploaded.

  python3 _tools/build_song_lists.py

Each game starts on its own theme song (THEME in songs.js) and runs on through one of these lists, each song once.
"""
import json, os, re

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
videos = [v for v in json.load(open(os.path.join(ROOT, "_tools/library/videos.json"), encoding="utf-8"))["wow"] if not v.get("s")]
ids = {v["id"] for v in videos}

LONG = r"jukebox|Full Movie|Full Album|पूरा एल्बम|Full Story|ಸಂಪೂರ್ಣ|सम्पूर्ण|\d+ ?min|ನಿಮಿಷ"
STORY = r"Story|ಕಥೆ|कथा|కథ|Why |Who |Ep ?\d|Satsang|ಸತ್ಸಂಗ"
AYYAPPA = r"Ayyappa|ಅಯ್ಯಪ್ಪ|ஐயப்ப|அய்யப்ப|అయ్యప్ప|അയ്യപ്പ|Manikant|ಮಣಿಕಂಠ|மணிகண்ட"


def ayyappa():
    songs = [v for v in videos if v["c"] in ("albums", "ayyappa", "scripture") and re.search(AYYAPPA, v["t"])
             and not re.search(LONG, v["t"], re.I) and not re.search(STORY, v["t"])]

    def order(v):
        m = re.search(r"Album (\d+) Song (\d+)", v["t"])
        return (0, int(m.group(1)), int(m.group(2))) if m else (1, 0, 0)
    return [v["id"] for v in sorted(songs, key=order)]


LISTS = {
    "PLS77U4di8irM": ayyappa(),
    # Lakshmi and Deepavali songs
    "PLY-WJTm-aVW4": "se41d3jmqw8 Uv1SA1I2LnE cYWI8bYghWo wPmdkWNJP2o YE4N82lUPqE 0XkpE5ACYj8 J8tuOKUbTso JSKJcQuO9kM vZ_yBmTygjg JnclM8eKr6Q GvV_FnnKU2M m6Vml3Vmbak".split(),
    # Navratri, day by day
    "PLWhcZy7RCIhk": "T96jKddkIhw w82yu_nCdC8 LZaBZ8X3VfY lgTVdgoBnQ0 H2eKJBSJWgs 1sxdqdk1-Ic 24KpyntW_PI tt-YkG1QcRI JFBAewcgXAw wf90fUvO0CI UdkvXp0aGn4 O5hzHeRdcuk ENnj9owzuTo BjGvA4_Ao0E RvEnFEjnCCg hWY3vC7N6jg".split(),
    # Karnataka songs
    "PLGBFO4BIjuYQ": "XDAHfYgld78 0g9qxEbZgxs HAOko8Lr2Ws HI6SFdi_Rfk m6Vml3Vmbak hWY3vC7N6jg GvV_FnnKU2M".split(),
    # saints' songs
    "PLEmkD0GYQomg": "HI6SFdi_Rfk m6Vml3Vmbak GvV_FnnKU2M HAOko8Lr2Ws XDAHfYgld78 0g9qxEbZgxs".split(),
    # a god for each day
    "PLPyA8deMXko8": "r9jLG_E8MHY vVYSq8Ba7MY uAAIYy-uPKM YmBxjjq_Olg GYXA58mC2eY J8tuOKUbTso".split(),
}

if __name__ == "__main__":
    for key, lst in LISTS.items():
        missing = [i for i in lst if i not in ids]
        if missing:
            print("not in videos.json (kept anyway):", key, missing)
        print(key, len(lst))
    block = "  /* lists:start (written by _tools/build_song_lists.py) */\n  var LISTS={\n" + ",\n".join(
        "   '%s':'%s'" % (k, " ".join(v)) for k, v in LISTS.items()) + "};\n  /* lists:end */\n"
    path = os.path.join(ROOT, "songs.js")
    s = open(path, encoding="utf-8").read()
    s, n = re.subn(r"  /\* lists:start.*?/\* lists:end \*/\n", lambda m: block, s, flags=re.S)
    assert n == 1, "no lists markers in songs.js"
    open(path, "w", encoding="utf-8").write(s)
    print("songs.js updated")
