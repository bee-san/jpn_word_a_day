#!/usr/bin/env python3

import html
import json
import re
import sys
import urllib.parse
import urllib.request


API_URL = "http://127.0.0.1:8765"
API_VERSION = 5
SUPPORTED_NOTE_TYPES = {"kiku": "Kiku", "lapis": "Lapis"}


def normalize_note_type(value):
    return SUPPORTED_NOTE_TYPES.get(str(value or "").strip().lower(), "Kiku")


def decode_payload(raw):
    if not raw:
        return {}
    return json.loads(urllib.parse.unquote(raw))


def call(action, params=None):
    payload = json.dumps({
        "action": action,
        "version": API_VERSION,
        "params": params or {},
    }).encode("utf-8")
    request = urllib.request.Request(
        API_URL,
        data=payload,
        headers={"Content-Type": "application/json"},
    )

    try:
        with urllib.request.urlopen(request, timeout=10) as response:
            body = json.loads(response.read().decode("utf-8"))
    except Exception as error:
        return {"error": f"Could not talk to AnkiConnect on {API_URL}: {error}"}

    if body.get("error"):
        return {"error": str(body["error"])}

    return {"error": "", "result": body.get("result")}


def clean_field_value(value):
    text = str(value or "")
    text = re.sub(r"<style\b[^>]*>.*?</style>", " ", text, flags=re.IGNORECASE | re.DOTALL)
    text = re.sub(r"<script\b[^>]*>.*?</script>", " ", text, flags=re.IGNORECASE | re.DOTALL)
    text = re.sub(r"<br\s*/?>", "\n", text, flags=re.IGNORECASE)
    text = re.sub(r"</(?:div|p|li|h[1-6])>", "\n", text, flags=re.IGNORECASE)
    text = re.sub(r"<[^>]+>", " ", text)
    text = html.unescape(text)
    text = text.replace("\r", "")
    text = re.sub(r"[ \t]+\n", "\n", text)
    text = re.sub(r"\n[ \t]+", "\n", text)
    text = re.sub(r"[ \t]{2,}", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def get_field_value(fields, target_name):
    target = str(target_name or "").lower()
    for key, value in fields.items():
        if str(key).lower() != target:
            continue
        field_value = value.get("value", "") if isinstance(value, dict) else value
        return str(field_value or "")
    return ""


def extract_reading_from_furigana(value, expression):
    raw = str(value or "")
    if not raw:
        return ""

    ruby_matches = re.findall(r"<rt\b[^>]*>(.*?)</rt>", raw, flags=re.IGNORECASE | re.DOTALL)
    if ruby_matches:
        return clean_field_value("".join(ruby_matches))

    for pattern in (r"\{([^{}]+)\}", r"\[([^\[\]]+)\]"):
        matches = re.findall(pattern, raw)
        if not matches:
            continue
        candidate = clean_field_value("".join(matches))
        if candidate:
            return candidate

    candidate = clean_field_value(raw)
    cleaned_expression = clean_field_value(expression)
    if cleaned_expression and candidate.startswith(cleaned_expression):
        candidate = candidate[len(cleaned_expression):].strip(" \t\r\n-:()[]{}")

    return candidate


def normalize_note(note):
    if not isinstance(note, dict):
        return None

    fields = note.get("fields")
    if not isinstance(fields, dict):
        return None

    expression = clean_field_value(
        get_field_value(fields, "expression")
        or get_field_value(fields, "Expression")
    )
    definition = clean_field_value(
        get_field_value(fields, "definition")
        or get_field_value(fields, "MainDefinition")
        or get_field_value(fields, "Glossary")
    )
    kana = clean_field_value(
        get_field_value(fields, "reading")
        or get_field_value(fields, "ExpressionReading")
    ) or extract_reading_from_furigana(
        get_field_value(fields, "ExpressionFurigana"),
        expression,
    )
    if not expression or not definition:
        return None

    note_id = int(note.get("noteId") or 0)
    return {
        "id": f"anki-{note_id}",
        "noteId": note_id,
        "category": "anki",
        "kanji": expression,
        "kana": kana,
        "meaning": definition,
    }


def find_note_ids(deck_name, note_type):
    deck_name = str(deck_name or "").strip()
    note_type = normalize_note_type(note_type)

    if not deck_name:
        return {"error": "Choose an Anki deck name in the widget settings.", "noteIds": []}

    query = f'deck:"{deck_name.replace(chr(34), r"\"")}" note:"{note_type.replace(chr(34), r"\"")}"'
    response = call("findNotes", {"query": query})
    if response["error"]:
        return {"error": response["error"], "noteIds": []}

    note_ids = response.get("result") or []
    if not note_ids:
        return {"error": "No notes matched the selected deck and note type.", "noteIds": []}

    return {"error": "", "noteIds": note_ids}


def index_for_date(timestamp_ms, count, interval_seconds):
    if count <= 0:
        return -1

    safe_interval_ms = max(1000, int(interval_seconds or 3600) * 1000)
    slot = int(timestamp_ms // safe_interval_ms)
    return ((slot % count) + count) % count


def command_deck_names(payload):
    note_type = normalize_note_type(payload.get("noteType"))
    response = call("deckNames")
    if response["error"]:
        return {"error": response["error"], "deckNames": []}

    deck_names = response.get("result") or []
    filtered = []
    for deck_name in deck_names:
        result = find_note_ids(deck_name, note_type)
        if result["error"] or not result["noteIds"]:
            continue
        filtered.append(deck_name)

    return {"error": "", "deckNames": filtered}


def command_word(payload):
    deck_name = payload.get("deckName")
    note_type = payload.get("noteType")
    interval_seconds = int(payload.get("intervalSeconds") or 3600)
    timestamp_ms = int(payload.get("timestampMs") or 0)

    result = find_note_ids(deck_name, note_type)
    if result["error"]:
        return {"error": result["error"], "word": None}

    note_ids = result["noteIds"]
    note_index = index_for_date(timestamp_ms, len(note_ids), interval_seconds)
    if note_index < 0:
        return {"error": "No usable Anki notes were found.", "word": None}

    response = call("notesInfo", {"notes": [note_ids[note_index]]})
    if response["error"]:
        return {"error": response["error"], "word": None}

    notes = response.get("result") or []
    if not notes:
        return {"error": "AnkiConnect did not return note details.", "word": None}

    word = normalize_note(notes[0])
    if not word:
        return {"error": "The Anki note type must include expression and definition fields.", "word": None}

    return {"error": "", "word": word}


def command_browse(payload):
    note_id = int(payload.get("noteId") or 0)
    if not note_id:
        return {"error": "Missing Anki note ID.", "opened": False}

    response = call("guiBrowse", {"query": f"nid:{note_id}"})
    if response["error"]:
        return {"error": response["error"], "opened": False}

    return {"error": "", "opened": True}


def main():
    command = sys.argv[1] if len(sys.argv) > 1 else ""
    payload = decode_payload(sys.argv[2] if len(sys.argv) > 2 else "")

    if command == "deck-names":
        result = command_deck_names(payload)
    elif command == "word":
        result = command_word(payload)
    elif command == "browse":
        result = command_browse(payload)
    else:
        result = {"error": f"Unknown command: {command}"}

    print(json.dumps(result, ensure_ascii=False))


if __name__ == "__main__":
    main()
