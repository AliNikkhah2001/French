#!/usr/bin/env python3
"""Build a tiny synthetic Anki .apkg for unit tests. No third-party deck content."""
import json
import os
import sqlite3
import tempfile
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "fixtures", "tiny-french.apkg")

NOTES = [
    (1, "bonjour", "hello", "Tiny French"),
    (2, "merci", "<b>thank you</b> [sound:merci.mp3]", "Tiny French"),
    (3, "au revoir", "خداحافظ", "Tiny French"),
    (4, "s'il vous plaît", "please", "Tiny French"),
]


def main():
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        db_path = os.path.join(tmp, "collection.anki2")
        db = sqlite3.connect(db_path)
        db.executescript(
            """
            CREATE TABLE col (
              id integer primary key, crt integer, mod integer, scm integer, ver integer,
              dty integer, usn integer, ls integer, conf text, models text, decks text,
              dconf text, tags text
            );
            CREATE TABLE notes (
              id integer primary key, guid text, mid integer, mod integer, usn integer,
              tags text, flds text, sfld text, csum integer, flags integer, data text
            );
            CREATE TABLE cards (
              id integer primary key, nid integer, did integer, ord integer, mod integer,
              usn integer, type integer, queue integer, due integer, ivl integer,
              factor integer, reps integer, lapses integer, left integer, odue integer,
              odid integer, flags integer, data text
            );
            CREATE TABLE graves (usn integer, oid integer, type integer);
            CREATE TABLE revlog (
              id integer primary key, cid integer, usn integer, ease integer, ivl integer,
              lastIvl integer, factor integer, time integer, type integer
            );
            """
        )
        models = {
            "1": {
                "id": 1,
                "name": "Basic",
                "flds": [{"name": "Front", "ord": 0}, {"name": "Back", "ord": 1}],
            }
        }
        decks = {"1": {"id": 1, "name": "Tiny French"}}
        db.execute(
            "INSERT INTO col VALUES (1,0,0,0,11,0,0,0,'{}',?,?, '{}','{}')",
            (json.dumps(models), json.dumps(decks)),
        )
        for nid, front, back, _deck in NOTES:
            flds = front + "\x1f" + back
            db.execute(
                "INSERT INTO notes VALUES (?,?,1,0,-1,' tiny ',?,?,?,0,'')",
                (nid, "guid" + str(nid), flds, front, nid),
            )
            db.execute(
                "INSERT INTO cards VALUES (?,?,1,0,0,-1,0,0,0,0,0,0,0,0,0,0,0,'')",
                (nid, nid),
            )
        db.commit()
        db.close()
        media_path = os.path.join(tmp, "media")
        with open(media_path, "w", encoding="utf-8") as fh:
            fh.write("{}")
        dummy = os.path.join(tmp, "0")
        with open(dummy, "wb") as fh:
            fh.write(b"not-a-real-sound")
        with zipfile.ZipFile(OUT, "w", compression=zipfile.ZIP_DEFLATED) as zf:
            zf.write(db_path, "collection.anki2")
            zf.write(media_path, "media")
            zf.write(dummy, "0")
    print("wrote", OUT)


if __name__ == "__main__":
    main()
