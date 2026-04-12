import QtQuick 2.15
import QtQuick.Controls 2.15
import QtQuick.Layouts

import org.kde.kcmutils
import org.kde.kirigami 2.20 as Kirigami
import org.kde.plasma.plasma5support as Plasma5Support

SimpleKCM {
    id: root

    property int cfg_refreshIntervalSeconds
    property int cfg_refreshIntervalSecondsDefault: 3600
    property string cfg_wordSource
    property string cfg_wordSourceDefault: "bundled"
    property string cfg_ankiDeckName
    property string cfg_ankiDeckNameDefault: ""
    property string cfg_ankiNoteType
    property string cfg_ankiNoteTypeDefault: "Kiku"
    property var deckOptions: []
    property string deckLoadMessage: ""

    readonly property var intervalOptions: [
        { value: 10, label: i18n("Every 10 seconds") },
        { value: 60, label: i18n("Every minute") },
        { value: 600, label: i18n("Every 10 minutes") },
        { value: 3600, label: i18n("Every hour") },
        { value: 36000, label: i18n("Every 10 hours") },
        { value: 86400, label: i18n("Every day") }
    ]
    readonly property var sourceOptions: [
        { value: "bundled", label: i18n("Local words") },
        { value: "anki", label: i18n("Anki deck") }
    ]
    readonly property var noteTypeOptions: ["Kiku", "Lapis"]
    readonly property bool usingAnki: cfg_wordSource === "anki"

    function optionIndex(value) {
        for (let index = 0; index < intervalOptions.length; index += 1) {
            if (intervalOptions[index].value === value) {
                return index;
            }
        }

        return 3;
    }

    function sourceIndex(value) {
        for (let index = 0; index < sourceOptions.length; index += 1) {
            if (sourceOptions[index].value === value) {
                return index;
            }
        }

        return 0;
    }

    function noteTypeIndex(value) {
        const normalized = String(value || "").trim().toLowerCase() === "lapis" ? "Lapis" : "Kiku";

        for (let index = 0; index < noteTypeOptions.length; index += 1) {
            if (noteTypeOptions[index] === normalized) {
                return index;
            }
        }

        return 0;
    }

    function deckIndex(value) {
        for (let index = 0; index < deckOptions.length; index += 1) {
            if (deckOptions[index].value === value) {
                return index;
            }
        }

        return -1;
    }

    function refreshDeckOptions() {
        const noteType = root.noteTypeOptions[root.noteTypeIndex(cfg_ankiNoteType)];
        cfg_ankiNoteType = noteType;
        root.deckLoadMessage = i18n("Loading Anki decks for %1...", noteType);
        ankiDeckSource.exec("deck-names", {
            noteType: noteType
        });
    }

    function helperScriptPath() {
        return decodeURIComponent(String(Qt.resolvedUrl("../code/anki_helper.py")).replace(/^file:\/\//, ""));
    }

    function shellQuote(value) {
        return "'" + String(value || "").replace(/'/g, "'\\''") + "'";
    }

    function helperCommand(command, payload) {
        return "/usr/bin/python3 "
            + root.shellQuote(root.helperScriptPath())
            + " "
            + root.shellQuote(command)
            + " "
            + root.shellQuote(encodeURIComponent(JSON.stringify(payload || {})));
    }

    Component.onCompleted: {
        cfg_ankiNoteType = root.noteTypeOptions[root.noteTypeIndex(cfg_ankiNoteType)];

        if (root.usingAnki) {
            root.refreshDeckOptions();
        }
    }

    Plasma5Support.DataSource {
        id: ankiDeckSource
        engine: "executable"
        connectedSources: []

        onNewData: function(sourceName, data) {
            disconnectSource(sourceName);

            const stdout = String(data["stdout"] || "").trim();
            let result = {
                error: i18n("Anki helper returned no data."),
                deckNames: []
            };

            if (stdout.length > 0) {
                try {
                    result = JSON.parse(stdout);
                } catch (error) {
                    result = {
                        error: i18n("Could not parse the Anki helper response: %1", error),
                        deckNames: []
                    };
                }
            }

            if (result.error) {
                root.deckOptions = [];
                root.deckLoadMessage = i18n("Could not load Anki decks. The widget will fall back to local words.")
                    + " " + result.error;
                return;
            }

            root.deckOptions = (result.deckNames || []).map(function(deckName) {
                return {
                    value: deckName,
                    label: deckName
                };
            });

            if (root.deckOptions.length === 0) {
                cfg_ankiDeckName = "";
                root.deckLoadMessage = i18n("No decks with %1 notes were found. The widget will fall back to local words.", cfg_ankiNoteType);
                return;
            }

            if (root.deckIndex(cfg_ankiDeckName) < 0) {
                cfg_ankiDeckName = root.deckOptions[0].value;
            }

            root.deckLoadMessage = i18n("%1 deck(s) available for %2.", root.deckOptions.length, cfg_ankiNoteType);
        }

        function exec(command, payload) {
            connectSource(root.helperCommand(command, payload));
        }
    }

    Kirigami.FormLayout {
        ComboBox {
            id: sourceCombo
            Kirigami.FormData.label: i18n("Word source:")
            model: root.sourceOptions
            textRole: "label"
            currentIndex: root.sourceIndex(cfg_wordSource)
            onActivated: function(index) {
                cfg_wordSource = root.sourceOptions[index].value;
                if (cfg_wordSource === "anki") {
                    root.refreshDeckOptions();
                }
            }
        }

        ComboBox {
            id: intervalCombo
            Kirigami.FormData.label: i18n("Schedule:")
            model: root.intervalOptions
            textRole: "label"
            currentIndex: root.optionIndex(cfg_refreshIntervalSeconds)
            onActivated: function(index) {
                cfg_refreshIntervalSeconds = root.intervalOptions[index].value;
            }
        }

        ComboBox {
            id: noteTypeCombo
            Kirigami.FormData.label: i18n("Note type:")
            visible: root.usingAnki
            model: root.noteTypeOptions
            currentIndex: root.noteTypeIndex(cfg_ankiNoteType)
            onActivated: function(index) {
                cfg_ankiNoteType = root.noteTypeOptions[index];
                root.refreshDeckOptions();
            }
        }

        RowLayout {
            Kirigami.FormData.label: i18n("Deck:")
            visible: root.usingAnki

            ComboBox {
                id: deckCombo
                Layout.fillWidth: true
                model: root.deckOptions
                textRole: "label"
                enabled: root.deckOptions.length > 0
                currentIndex: root.deckIndex(cfg_ankiDeckName)
                onActivated: function(index) {
                    if (index >= 0 && index < root.deckOptions.length) {
                        cfg_ankiDeckName = root.deckOptions[index].value;
                    }
                }
            }

            Button {
                text: i18n("Refresh")
                onClicked: root.refreshDeckOptions()
            }
        }

        Label {
            Kirigami.FormData.label: i18n("Anki fields:")
            visible: root.usingAnki
            text: i18n("expression / definition")
            opacity: 0.7
            wrapMode: Text.WordWrap
        }

        Label {
            Kirigami.FormData.label: i18n("Anki status:")
            visible: root.usingAnki
            text: root.deckLoadMessage
            opacity: 0.7
            wrapMode: Text.WordWrap
        }

        Label {
            Kirigami.FormData.label: i18n("Default schedule:")
            text: i18n("Every hour")
            opacity: 0.7
        }
    }
}
