function loadWords(url) {
    const xhr = new XMLHttpRequest();

    try {
        xhr.open("GET", url, false);
        xhr.send();
    } catch (error) {
        return {
            error: "Could not load words.json: " + error,
            words: [],
        };
    }

    if (xhr.status !== 0 && (xhr.status < 200 || xhr.status >= 300)) {
        return {
            error: "Could not load words.json: HTTP " + xhr.status,
            words: [],
        };
    }

    try {
        const parsed = JSON.parse(xhr.responseText);

        if (!Array.isArray(parsed)) {
            return {
                error: "words.json must contain a JSON array.",
                words: [],
            };
        }

        return {
            error: "",
            words: parsed,
        };
    } catch (error) {
        return {
            error: "Could not parse words.json: " + error,
            words: [],
        };
    }
}

function localAlignedTime(date) {
    return date.getTime() - (date.getTimezoneOffset() * 60000);
}

function indexForDate(date, count, intervalMs) {
    if (count <= 0) {
        return -1;
    }

    const safeIntervalMs = Math.max(1000, intervalMs || 3600000);
    const slot = Math.floor(localAlignedTime(date) / safeIntervalMs);
    return ((slot % count) + count) % count;
}

function dailyEntry(words, date, intervalMs) {
    const index = indexForDate(date, words.length, intervalMs);

    if (index < 0) {
        return null;
    }

    return words[index];
}

function millisecondsUntilNextMidnight(now, intervalMs) {
    const safeIntervalMs = Math.max(1000, intervalMs || 3600000);
    const aligned = localAlignedTime(now);
    const remainder = aligned % safeIntervalMs;
    const untilNextSlot = remainder === 0 ? safeIntervalMs : (safeIntervalMs - remainder);
    return Math.max(1000, untilNextSlot + 50);
}
