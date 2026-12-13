#!/usr/bin/env python3
"""Build Classe A1-1 Markdown lessons from guide-francais-a1-1-v3.tex."""
import json
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
# Source guide: argument, then $GUIDE_V3_TEX, then a copy in the repo (sources/), then Ali's Mac folder.
# Without the source, the committed content/classe-*.md lessons are kept (so CI and other machines build fine).
CANDIDATES = [ROOT / "sources" / "guide-francais-a1-1-v3.tex", Path.home() / "Documents/01 Education/Languages/French/guide-francais-a1-1-v3.tex"]
TEX = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(os.environ["GUIDE_V3_TEX"]) if os.environ.get("GUIDE_V3_TEX") else next((c for c in CANDIDATES if c.exists()), CANDIDATES[0])
CONTENT = ROOT / "content"
MEDIA_MAP = ROOT / "scripts" / "classe" / "media-map.json"

EMOJIS = {
    0: "🎒", 1: "👋", 2: "🔤", 3: "🌍", 4: "🔢", 5: "⚙️", 6: "✏️", 7: "💼",
    8: "🕐", 9: "📅", 10: "📞", 11: "🌅", 12: "👨‍👩‍👧", 13: "⏭️", 14: "🌤️",
    15: "🏠", 16: "🧹", 17: "🚆", 18: "⚖️", 19: "🍎", 20: "🔁", 21: "💬",
    22: "🗂️", 23: "⚠️",
}


def strip_latex(text: str) -> str:
    text = text.replace("\\blank", "___")
    text = text.replace("~", " ")
    text = text.replace("\\%", "%")
    text = text.replace("\\&", "&")
    text = text.replace("\\_", "_")
    text = re.sub(r"\\(?:textbf|textit|emph|footnotesize|small|large|sym)\{([^{}]*)\}", r"\1", text)
    # nested once
    text = re.sub(r"\\(?:textbf|textit|emph)\{([^{}]*)\}", r"\1", text)
    text = re.sub(r"\\textcolor\{[^{}]*\}\{([^{}]*)\}", r"\1", text)
    text = re.sub(r"\\hfill\{?[^{}]*\}?", " ", text)
    text = re.sub(r"\\[a-zA-Z]+\*?(?:\[[^\]]*\])?(?:\{[^{}]*\})?", " ", text)
    text = text.replace("{", "").replace("}", "")
    text = text.replace("\\", "")
    text = re.sub(r"\s+", " ", text).strip()
    return text


def items(block: str) -> list[str]:
    parts = re.split(r"\\item\s*", block)
    out = []
    for part in parts[1:]:
        part = re.split(r"\\end\{", part)[0]
        cleaned = strip_latex(part)
        if cleaned:
            out.append(cleaned)
    return out


def cell(value: str) -> str:
    return str(value or "").replace("|", "\\|").replace("\n", " ").strip()


def slug_for(number: int) -> str:
    names = {
        0: "classe-00-en-classe",
        1: "classe-01-salutations",
        2: "classe-02-alphabet",
        3: "classe-03-nationalites",
        4: "classe-04-nombres",
        5: "classe-05-verbes",
        6: "classe-06-verbes-er",
        7: "classe-07-professions",
        8: "classe-08-heure",
        9: "classe-09-calendrier",
        10: "classe-10-rendez-vous",
        11: "classe-11-routine",
        12: "classe-12-famille",
        13: "classe-13-futur",
        14: "classe-14-meteo",
        15: "classe-15-maison",
        16: "classe-16-menage",
        17: "classe-17-transports",
        18: "classe-18-comparatifs",
        19: "classe-19-aliments",
        20: "classe-20-revision",
        21: "classe-21-messages",
        22: "classe-22-materiel",
        23: "classe-23-limites",
    }
    return names[number]


def web_path(src: str, mapping: dict) -> str:
    src = src.strip()
    if src in mapping:
        return mapping[src]
    name = Path(src).name
    stem = Path(name).stem
    folder = "class" if "/class/" in src else "gen" if "/gen/" in src else "tw"
    dest = f"assets/classe/{folder}/{stem}.webp"
    mapping[src] = dest
    return dest


def hors_caption(caption: str) -> bool:
    low = caption.lower()
    return "hors diapositive" in low or "ajout" in low or "hors cours" in low


def figure_md(src: str, caption: str, mapping: dict) -> str:
    dest = web_path(src, mapping)
    marked = hors_caption(caption)
    label = f"Hors cours — {caption}" if marked else caption
    badge = "Hors cours. " if marked else ""
    if "/class/" in src:
        kind = "Matériel de la classe."
    elif "/gen/" in src:
        kind = "Schéma original du guide."
    else:
        kind = "Icône Twemoji, CC BY 4.0."
    return f"![{label}]({dest})\n\n*{badge}{caption}* {kind}\n"


def parse_answers(corriges: str) -> dict[str, list[str]]:
    found = {}
    for match in re.finditer(r"\\textbf\{([^{}]+)\}\\par\\begin\{enumerate\}.*?\\end\{enumerate\}", corriges, re.S):
        title = strip_latex(match.group(1))
        found[title] = items(match.group(0))
    return found


def parse_units(tex: str):
    corriges_at = tex.find("\\section*{Corrigés}")
    body, corriges = tex[:corriges_at], tex[corriges_at:]
    answers = parse_answers(corriges)
    chunks = re.split(r"\\section\*\{", body)
    units = []
    for chunk in chunks[1:]:
        title = strip_latex(chunk.split("}", 1)[0])
        if not title.startswith("Unité"):
            continue
        number = int(re.match(r"Unité\s+(\d+)", title).group(1))
        units.append((number, title, chunk, answers))
    return units


def vocab_from(chunk: str, mapping: dict) -> list[tuple]:
    rows = []
    seen = set()

    def add(fr, en, note=""):
        fr, en = strip_latex(fr), strip_latex(en)
        if not fr or not en or len(fr) > 80 or len(en) > 80:
            return
        key = fr.lower()
        if key in seen:
            return
        seen.add(key)
        rows.append((fr, en, note))

    for match in re.finditer(
        r"\\(?:textbf\{)?([^{}&\\]{1,60})\}?\s*&\s*\\textcolor\{gray\}\{([^{}]*)\}",
        chunk,
    ):
        add(match.group(1), match.group(2))
    # plain two-column tables: Phrase & Sens
    for row in re.findall(r"^([^\\&\n][^&\n]{0,70})\s*&\s*([^&\n\\][^&\n]{0,80})\\\\", chunk, re.M):
        left, right = strip_latex(row[0]), strip_latex(row[1])
        if right[:1].isascii() and any(ch.isalpha() for ch in right) and not left.lower().startswith("question"):
            add(left, right)
    for icon in re.finditer(r"\\iconcell\{([^{}]+)\}\{([^{}]*)\}", chunk):
        dest = web_path(icon.group(1), mapping)
        label = strip_latex(icon.group(2))
        if label:
            add(label, label, dest)
    return rows[:40]


def images_from(chunk: str, mapping: dict) -> list[str]:
    blocks = []
    for match in re.finditer(
        r"\\includegraphics\[[^\]]*\]\{([^{}]+)\}.{0,40}?\\textit\{([^{}]*)\}",
        chunk,
        re.S,
    ):
        blocks.append(figure_md(match.group(1), strip_latex(match.group(2)), mapping))
    return blocks


def dialogue_from(chunk: str) -> list[tuple]:
    lines = []
    section = chunk
    marker = "Dialogue de la séance"
    if marker not in section and "dialogue" not in section.lower():
        return lines
    for match in re.finditer(r"\\textbf\{([^{}]+)\}\s*&\s*([^\\]{3,400}?)\\\\", section):
        who = strip_latex(match.group(1))
        said = strip_latex(match.group(2))
        if who.lower() in {"phrase", "question", "mot", "français", "french"}:
            continue
        if len(said) < 2 or len(who) > 30:
            continue
        lines.append((f"{who} : {said}", "", who))
    return lines[:12]


def split_alts(answer: str) -> tuple[str, str]:
    note = ""
    text = answer
    personal = "réponse personnelle" in text.lower() or text.lower().startswith("réponse personnelle")
    match = re.search(r"\((?:ou|par ex\.|ex\.)\s*:?\s*([^)]*)\)", text, re.I)
    alts = [text]
    if match:
        extra = match.group(1).strip()
        text = (text[: match.start()] + text[match.end() :]).strip(" .")
        alts = [text]
        if extra:
            alts.append(extra)
        note = "Autre forme acceptée."
    text = re.sub(r"\([^)]*réponse personnelle[^)]*\)", "", text, flags=re.I).strip()
    alts[0] = text or alts[0]
    if personal:
        note = (note + " " if note else "") + "Exemple."
    cleaned = []
    for alt in alts:
        alt = re.sub(r"\s+", " ", alt).strip(" .")
        if alt and alt not in cleaned:
            cleaned.append(alt)
    return "|".join(cleaned), note


def question_type(title: str, prompt: str, answer: str) -> str:
    low = f"{title} {prompt}".lower()
    if "ordre" in low or "→" in answer:
        words = re.sub(r"\s*→\s*", " ", answer).split()
        if 2 < len(words) <= 16:
            return "order"
        return "write"
    if "réponse personnelle" in answer.lower() or "libre" in low:
        return "write"
    if len(answer) > 90:
        return "write"
    return "fill"


def exercises(chunk: str, answers: dict, sticky: str) -> list[dict]:
    out = []
    last_tip = ""
    pos = 0
    pattern = re.compile(r"\\begin\{tcolorbox\}\[tipbox,title=\{([^{}]+)\}\]|\\begin\{tcolorbox\}\[exobox,title=\{([^{}]+)\}\](.*?)\\end\{tcolorbox\}", re.S)
    for match in pattern.finditer(chunk):
        if match.group(1):
            last_tip = strip_latex(match.group(1))
            continue
        title = strip_latex(match.group(2))
        prompts = items(match.group(3))
        key = answers.get(title) or answers.get(title.rstrip(".")) or []
        for index, prompt in enumerate(prompts):
            raw = key[index] if index < len(key) else ""
            if not raw:
                continue
            answer, note = split_alts(raw)
            qtype = question_type(title, prompt, raw)
            if qtype == "order":
                answer = re.sub(r"\s*→\s*", " ", answer)
            explanation = note or title
            if last_tip:
                explanation = f"{last_tip}. {explanation}"
            out.append({
                "type": qtype,
                "question": f"{title} {prompt}" if title.lower() not in prompt.lower() else prompt,
                "answer": answer,
                "explanation": explanation[:240],
                "tip": last_tip,
                "title": title,
            })
        last_tip = ""
    return out


def lesson_md(number, title, chunk, answers, mapping) -> str:
    subtitle = ""
    sub = re.search(r"\\textit\{([^{}]+)\}", chunk)
    if sub:
        subtitle = strip_latex(sub.group(1))
    pics = images_from(chunk, mapping)
    voc = vocab_from(chunk, mapping)
    dialogue = dialogue_from(chunk)
    qs = exercises(chunk, answers, "")
    tip_bodies = []
    for match in re.finditer(r"\\begin\{tcolorbox\}\[tipbox,title=\{([^{}]+)\}\](.*?)\\end\{tcolorbox\}", chunk, re.S):
        tip_bodies.append((strip_latex(match.group(1)), strip_latex(match.group(2))))
    flags = []
    for match in re.finditer(r"\\begin\{tcolorbox\}\[flagbox,title=\{([^{}]+)\}\](.*?)\\end\{tcolorbox\}", chunk, re.S):
        flags.append(strip_latex(match.group(2))[:500])

    overview = [
        f"**{title}.** {subtitle}" if subtitle else f"**{title}.**",
        "",
        "Leçon du cours Français A1-1, reprise du guide v3 (explications, images, exercices corrigés).",
        "",
    ]
    if pics:
        overview.append(pics[0])
    overview.append("Les images marquées **Hors cours** ne viennent pas d’une diapositive de la classe.")
    grammar = ["## Points du guide", ""]
    for name, body in tip_bodies[:8]:
        grammar.append(f"### {name}")
        grammar.append("")
        grammar.append(body)
        grammar.append("")
    if not tip_bodies:
        grammar.append("Relisez les images et le vocabulaire, puis faites l’examen.")
    if len(pics) > 1:
        grammar.append("## Images")
        grammar.append("")
        grammar.extend(pics[1:])

    notes = []
    if flags:
        notes.append("## À vérifier")
        notes.append("")
        for flag in flags[:4]:
            notes.append(f"- {flag}")
    notes.append("")
    notes.append("Crédits : photos de classe du groupe (étude personnelle) · schémas originaux du guide · icônes Twemoji CC BY 4.0. Détail dans Crédits.")

    vocab_lines = ["| French | English | Type | Note |", "|---|---|---|---|"]
    if not voc:
        vocab_lines.append("| — | — | note | |")
    for fr, en, note in voc:
        image = f"![{cell(fr)}]({note}) " if note.startswith("assets/") else ""
        vocab_lines.append(f"| {image}{cell(fr)} | {cell(en)} | vocab | {cell('' if note.startswith('assets/') else note)} |")

    transcript = ["| French | English | Notes |", "|---|---|---|"]
    if dialogue:
        for fr, en, who in dialogue:
            transcript.append(f"| {cell(fr)} | {cell(en)} | {cell(who)} |")
    else:
        transcript.append("| — | — | pas de dialogue dans cette unité |")

    cards = ["| Front | Back | Hint |", "|---|---|---|"]
    card_rows = voc[:8] or [("voir les images", title, "")]
    for fr, en, note in card_rows:
        front = fr.split("/")[0].strip()
        cards.append(f"| {cell(front)} | {cell(en)} | {cell('image' if note.startswith('assets/') else '')} |")

    exam = ["| Type | Question | A | B | C | D | Answer | Explanation |", "|---|---|---|---|---|---|---|---|"]
    for q in qs:
        exam.append(
            f"| {q['type']} | {cell(q['question'])} |  |  |  |  | {cell(q['answer'])} | {cell(q['explanation'])} |"
        )
    if not qs:
        exam.append("| fill | Cette unité n'a pas d'exercice écrit dans le guide. Écrivez OK pour continuer. |  |  |  |  | OK | Pas d'exercice dans le guide. |")

    slug = slug_for(number)
    tags = ["A1", "classe", "v3", f"u{number}"]
    return f"""---
title: {json.dumps(title, ensure_ascii=False)}
slug: {json.dumps(slug)}
type: "guide"
level: "A1"
emoji: {json.dumps(EMOJIS.get(number, "📘"), ensure_ascii=False)}
description: {json.dumps(subtitle or title, ensure_ascii=False)}
author: "Classe Français A1-1"
duration: "25 min"
order: {50 + number}
series: "Classe A1-1"
tags: [{", ".join(json.dumps(t) for t in tags)}]
draft: false
---

# Overview

{chr(10).join(overview)}

# Grammar

{chr(10).join(grammar)}

# Vocabulary

{chr(10).join(vocab_lines)}

# Transcript

{chr(10).join(transcript)}

# Important notes

{chr(10).join(notes)}

# Flashcards

{chr(10).join(cards)}

# Exam practice

{chr(10).join(exam)}
""", qs


DRILL_META = [
    ("classe-drill-au", "Atelier — au, à la, en, à", "🧭", "au / à la"),
    ("classe-drill-negation", "Atelier — la négation ne… pas", "🚫", "négation"),
    ("classe-drill-possessifs", "Atelier — mon, ma, mes", "🪪", "mon/ma/mes"),
    ("classe-drill-moins", "Atelier — moins", "➖", "moins"),
    ("classe-drill-etre-avoir", "Atelier — être ou avoir", "⚖️", "être / avoir"),
    ("classe-drill-apostrophes", "Atelier — les apostrophes", "✏️", "apostrophe"),
]


def drill_md(slug, title, emoji, needle, questions, order) -> str:
    picked = [q for q in questions if needle.lower() in (q["tip"] + " " + q["explanation"]).lower()]
    exam = ["| Type | Question | A | B | C | D | Answer | Explanation |", "|---|---|---|---|---|---|---|---|"]
    for q in picked:
        exam.append(
            f"| {q['type']} | {cell(q['question'])} |  |  |  |  | {cell(q['answer'])} | {cell(q['explanation'])} |"
        )
    if len(picked) < 4:
        exam.append("| write | Réécrivez la règle de cet atelier avec un exemple du cours. |  |  |  |  | Voir la leçon. | Exemple. |")
    return f"""---
title: {json.dumps(title, ensure_ascii=False)}
slug: {json.dumps(slug)}
type: "guide"
level: "A1"
emoji: {json.dumps(emoji, ensure_ascii=False)}
description: {json.dumps("Point difficile du guide v3 : " + needle, ensure_ascii=False)}
author: "Classe Français A1-1"
duration: "20 min"
order: {order}
series: "Classe A1-1"
tags: ["A1", "classe", "v3", "drill", "sticky"]
draft: false
---

# Overview

Atelier supplémentaire. Les questions viennent des exercices du guide v3 marqués **{needle}**.

# Grammar

## {needle}

Refaites les phrases du cours. La règle est dans l’explication de chaque réponse.

# Vocabulary

| French | English | Type | Note |
|---|---|---|---|
| {needle} | sticky point | grammar | guide v3 |

# Flashcards

| Front | Back | Hint |
|---|---|---|
| {needle} | point difficile | v3 |

# Exam guide

Répondez sans rouvrir la leçon. Les accents comptent : *à* n’est pas *a*.

# Exam practice

{chr(10).join(exam)}
"""


def main():
    if not TEX.exists():
        print(f"build-v3-lessons: source guide not found ({TEX}); keeping the committed Classe lessons.")
        return
    tex = TEX.read_text(encoding="utf-8")
    mapping = {}
    all_q = []
    CONTENT.mkdir(exist_ok=True)
    written = []
    for number, title, chunk, answers in parse_units(tex):
        md, qs = lesson_md(number, title, chunk, answers, mapping)
        path = CONTENT / f"{slug_for(number)}.md"
        path.write_text(md, encoding="utf-8")
        written.append(path.name)
        all_q.extend(qs)
    for index, (slug, title, emoji, needle) in enumerate(DRILL_META):
        (CONTENT / f"{slug}.md").write_text(
            drill_md(slug, title, emoji, needle, all_q, 80 + index),
            encoding="utf-8",
        )
        written.append(f"{slug}.md")
    MEDIA_MAP.parent.mkdir(parents=True, exist_ok=True)
    MEDIA_MAP.write_text(json.dumps(mapping, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Wrote {len(written)} lessons, {len(mapping)} images")


if __name__ == "__main__":
    main()
