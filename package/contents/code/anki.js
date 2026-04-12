.pragma library

var API_URL = "http://127.0.0.1:8765";
var API_VERSION = 5;
var SUPPORTED_NOTE_TYPES = ["Kiku", "Lapis"];

function invoke(action, params) {
    var xhr = new XMLHttpRequest();
    var payload = JSON.stringify({
        action: action,
        version: API_VERSION,
        params: params || {}
    });

    try {
        xhr.open("POST", API_URL, false);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.send(payload);
    } catch (error) {
        console.log("[jpnwordaday] anki invoke failed", action, String(error));
        return {
            error: "Could not talk to AnkiConnect on " + API_URL
                + ". If Anki is already open, AnkiConnect may be rejecting the plasmoid origin: "
                + error,
            result: null
        };
    }

    if (xhr.status !== 0 && (xhr.status < 200 || xhr.status >= 300)) {
        console.log("[jpnwordaday] anki http status", action, xhr.status);
        return {
            error: "AnkiConnect returned HTTP " + xhr.status
                + ". If this is a permissions issue, allow the plasmoid origin in AnkiConnect.",
            result: null
        };
    }

    try {
        var parsed = JSON.parse(xhr.responseText);

        if (!parsed || typeof parsed !== "object") {
            return {
                error: "AnkiConnect returned an invalid response.",
                result: null
            };
        }

        if (parsed.error) {
            return {
                error: String(parsed.error),
                result: null
            };
        }

        return {
            error: "",
            result: parsed.result
        };
    } catch (error) {
        console.log("[jpnwordaday] anki parse failed", action, String(error), xhr.responseText);
        return {
            error: "Could not parse the AnkiConnect response: " + error,
            result: null
        };
    }
}

function escapeQueryValue(value) {
    return String(value || "")
        .replace(/\\/g, "\\\\")
        .replace(/"/g, "\\\"");
}

function supportedNoteTypes() {
    return SUPPORTED_NOTE_TYPES.slice(0);
}

function normalizeSupportedNoteType(noteType) {
    var normalized = String(noteType || "").trim().toLowerCase();
    return normalized === "lapis" ? "Lapis" : "Kiku";
}

function getFieldValue(fields, name) {
    var target = String(name || "").toLowerCase();
    var key;
    var field;

    for (key in fields) {
        if (!fields.hasOwnProperty(key)) {
            continue;
        }

        if (String(key).toLowerCase() !== target) {
            continue;
        }

        field = fields[key];
        return field && field.value !== undefined ? String(field.value) : "";
    }

    return "";
}

function decodeEntities(value) {
    return String(value || "")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, "\"")
        .replace(/&#39;/g, "'");
}

function cleanFieldValue(value) {
    return decodeEntities(String(value || "")
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<\/(?:div|p|li|h[1-6])>/gi, "\n")
        .replace(/<[^>]+>/g, " ")
        .replace(/\r/g, "")
        .replace(/[ \t]+\n/g, "\n")
        .replace(/\n[ \t]+/g, "\n")
        .replace(/[ \t]{2,}/g, " ")
        .replace(/\n{3,}/g, "\n\n"))
        .trim();
}

function normalizeNote(note) {
    if (!note || !note.fields) {
        return null;
    }

    var expression = cleanFieldValue(getFieldValue(note.fields, "expression"));
    var definition = cleanFieldValue(getFieldValue(note.fields, "definition"));

    if (expression.length === 0 || definition.length === 0) {
        return null;
    }

    return {
        id: "anki-" + String(note.noteId || ""),
        noteId: Number(note.noteId || 0),
        category: "anki",
        kanji: expression,
        kana: "",
        meaning: definition
    };
}

function findNoteIds(deckName, noteType) {
    var trimmedDeckName = String(deckName || "").trim();
    var trimmedNoteType = normalizeSupportedNoteType(noteType);
    var queryParts;
    var response;
    var noteIds;

    if (trimmedDeckName.length === 0) {
        return {
            error: "Choose an Anki deck name in the widget settings.",
            noteIds: []
        };
    }

    queryParts = [
        "deck:\"" + escapeQueryValue(trimmedDeckName) + "\""
    ];

    if (trimmedNoteType.length > 0) {
        queryParts.push("note:\"" + escapeQueryValue(trimmedNoteType) + "\"");
    }

    response = invoke("findNotes", {
        query: queryParts.join(" ")
    });

    if (response.error) {
        return {
            error: response.error,
            noteIds: []
        };
    }

    noteIds = Array.isArray(response.result) ? response.result : [];
    if (noteIds.length === 0) {
        return {
            error: trimmedNoteType.length > 0
                ? "No notes matched the selected deck and note type."
                : "No notes matched the selected deck.",
            noteIds: []
        };
    }

    return {
        error: "",
        noteIds: noteIds
    };
}

function deckNamesForNoteType(noteType) {
    var normalizedNoteType = normalizeSupportedNoteType(noteType);
    var response = invoke("deckNames");
    var deckNames;
    var filteredDeckNames = [];
    var i;
    var notesResponse;

    if (response.error) {
        return {
            error: response.error,
            deckNames: []
        };
    }

    deckNames = Array.isArray(response.result) ? response.result : [];
    for (i = 0; i < deckNames.length; i += 1) {
        notesResponse = findNoteIds(deckNames[i], normalizedNoteType);
        if (notesResponse.error || notesResponse.noteIds.length === 0) {
            continue;
        }

        filteredDeckNames.push(deckNames[i]);
    }

    return {
        error: "",
        deckNames: filteredDeckNames
    };
}

function loadWordForNoteId(noteId) {
    var response = invoke("notesInfo", {
        notes: [noteId]
    });
    var notes;
    var word;

    if (response.error) {
        return {
            error: response.error,
            word: null
        };
    }

    notes = Array.isArray(response.result) ? response.result : [];
    if (notes.length === 0) {
        return {
            error: "AnkiConnect did not return note details.",
            word: null
        };
    }

    word = normalizeNote(notes[0]);
    if (!word) {
        return {
            error: "The Anki note type must include expression and definition fields.",
            word: null
        };
    }

    return {
        error: "",
        word: word
    };
}

function showNoteInBrowser(noteId) {
    var numericNoteId = Number(noteId || 0);
    var response;

    if (!numericNoteId) {
        return {
            error: "Missing Anki note ID.",
            opened: false
        };
    }

    response = invoke("guiBrowse", {
        query: "nid:" + String(numericNoteId)
    });

    if (response.error) {
        return {
            error: response.error,
            opened: false
        };
    }

    return {
        error: "",
        opened: true
    };
}
