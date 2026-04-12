/**
 * SPDX-License-Identifier: MIT
 */

pragma ComponentBehavior: Bound

import QtQuick
import QtQuick.Layouts

import org.kde.kirigami as Kirigami
import org.kde.plasma.components as PlasmaComponents
import org.kde.plasma.core as PlasmaCore
import org.kde.plasma.extras as PlasmaExtras
import org.kde.plasma.plasma5support as Plasma5Support
import org.kde.plasma.plasmoid

import "../code/date.js" as DateTools
import "../data/words.js" as WordData

PlasmoidItem {
    id: root

    width: Kirigami.Units.gridUnit * 16
    height: Kirigami.Units.gridUnit * 12

    property var bundledEntries: []
    property var todayWord: null
    property string loadError: ""
    property string sourceNotice: ""
    property string activeSource: "bundled"
    readonly property int refreshIntervalSeconds: {
        const configured = Number(Plasmoid.configuration.refreshIntervalSeconds);
        return configured > 0 ? configured : 3600;
    }
    readonly property string wordSource: {
        const configured = String(Plasmoid.configuration.wordSource || "").trim().toLowerCase();
        return configured === "anki" ? "anki" : "bundled";
    }
    readonly property string ankiDeckName: {
        return String(Plasmoid.configuration.ankiDeckName || "").trim();
    }
    readonly property string ankiNoteType: {
        const configured = String(Plasmoid.configuration.ankiNoteType || "").trim().toLowerCase();
        return configured === "lapis" ? "Lapis" : "Kiku";
    }

    Plasmoid.title: i18n("Japanese Word a Day")
    Plasmoid.icon: "tools-check-spelling"

    preferredRepresentation: fullRepresentation
    compactRepresentation: compactCard
    fullRepresentation: fullCard

    Component {
        id: compactCard

        Item {
            implicitWidth: Kirigami.Units.gridUnit * 8
            implicitHeight: Kirigami.Units.gridUnit * 4

            Rectangle {
                anchors.fill: parent
                radius: Kirigami.Units.cornerRadius
                color: Qt.tint(Kirigami.Theme.backgroundColor, Qt.rgba(1, 0.85, 0.4, 0.08))
                border.color: Qt.tint(Kirigami.Theme.textColor, Qt.rgba(1, 1, 1, 0.1))
            }

            ColumnLayout {
                anchors.fill: parent
                anchors.margins: Kirigami.Units.smallSpacing * 2
                spacing: Kirigami.Units.smallSpacing / 2

                PlasmaComponents.Label {
                    Layout.fillWidth: true
                    text: root.todayWord ? root.todayWord.kanji : i18n("No word loaded")
                    font.bold: true
                    font.pointSize: Kirigami.Theme.defaultFont.pointSize + 3
                    elide: Text.ElideRight
                }

                PlasmaComponents.Label {
                    Layout.fillWidth: true
                    visible: root.todayWord !== null
                    text: root.todayWord ? root.todayWord.meaning : ""
                    opacity: 0.75
                    elide: Text.ElideRight
                }
            }

            MouseArea {
                anchors.fill: parent
                acceptedButtons: Qt.LeftButton
                enabled: root.hasSearchTarget()
                hoverEnabled: enabled
                cursorShape: enabled ? Qt.PointingHandCursor : Qt.ArrowCursor
                onClicked: root.openCurrentWord()
            }
        }
    }

    Component {
        id: fullCard

        Item {
            anchors.fill: parent

            Rectangle {
                anchors.fill: parent
                radius: Kirigami.Units.largeSpacing
                gradient: Gradient {
                    GradientStop {
                        position: 0.0
                        color: Qt.tint(Kirigami.Theme.backgroundColor, Qt.rgba(1, 0.86, 0.55, 0.08))
                    }
                    GradientStop {
                        position: 1.0
                        color: Qt.tint(Kirigami.Theme.alternateBackgroundColor, Qt.rgba(0.96, 0.58, 0.19, 0.05))
                    }
                }
                border.width: 1
                border.color: Qt.tint(Kirigami.Theme.textColor, Qt.rgba(1, 1, 1, 0.08))
            }

            Rectangle {
                width: Math.max(Kirigami.Units.gridUnit * 3, parent.width * 0.24)
                height: width
                radius: width / 2
                anchors.left: parent.left
                anchors.bottom: parent.bottom
                anchors.leftMargin: -width * 0.25
                anchors.bottomMargin: -width * 0.3
                color: Qt.tint(Kirigami.Theme.highlightColor, Qt.rgba(1, 1, 1, 0.85))
                opacity: 0.12
            }

            ColumnLayout {
                anchors.fill: parent
                anchors.margins: Kirigami.Units.largeSpacing
                spacing: Kirigami.Units.largeSpacing / 2

                Item {
                    Layout.fillWidth: true
                    Layout.fillHeight: true

                    ColumnLayout {
                        anchors.fill: parent
                        spacing: Kirigami.Units.smallSpacing

                        PlasmaComponents.Label {
                            Layout.fillWidth: true
                            visible: root.todayWord !== null
                            text: root.todayWord ? root.todayWord.kanji : ""
                            wrapMode: Text.WordWrap
                            font.bold: true
                            font.pixelSize: Math.max(34, Math.min(root.width * 0.18, root.height * 0.26))
                            lineHeight: 1.0
                        }

                        PlasmaComponents.Label {
                            Layout.fillWidth: true
                            visible: root.todayWord !== null && String(root.todayWord.kana || "").trim().length > 0
                            text: root.todayWord ? root.todayWord.kana : ""
                            opacity: 0.72
                            font.pixelSize: Math.max(16, Math.min(root.width * 0.07, root.height * 0.1))
                            wrapMode: Text.WordWrap
                        }

                        PlasmaExtras.Heading {
                            Layout.fillWidth: true
                            level: 4
                            visible: root.todayWord !== null
                            text: root.todayWord ? root.todayWord.meaning : ""
                            wrapMode: Text.WordWrap
                            opacity: 0.9
                        }

                        Item {
                            Layout.fillHeight: true
                        }

                        PlasmaComponents.Label {
                            Layout.fillWidth: true
                            text: root.footerText()
                            opacity: 0.58
                            wrapMode: Text.WordWrap
                        }
                    }
                }
            }

            MouseArea {
                anchors.fill: parent
                acceptedButtons: Qt.LeftButton
                enabled: root.hasSearchTarget()
                hoverEnabled: enabled
                cursorShape: enabled ? Qt.PointingHandCursor : Qt.ArrowCursor
                onClicked: root.openCurrentWord()
            }
        }
    }

    Timer {
        id: rolloverTimer
        repeat: false
        running: false
        onTriggered: {
            root.refreshWord();
            root.scheduleRollover();
        }
    }

    Connections {
        target: Plasmoid.configuration
        function onRefreshIntervalSecondsChanged() {
            root.refreshWord();
            root.scheduleRollover();
        }

        function onWordSourceChanged() {
            root.refreshWord();
        }

        function onAnkiDeckNameChanged() {
            root.refreshWord();
        }

        function onAnkiNoteTypeChanged() {
            root.refreshWord();
        }
    }

    Plasma5Support.DataSource {
        id: ankiWordSource
        engine: "executable"
        connectedSources: []

        onNewData: function(sourceName, data) {
            disconnectSource(sourceName);

            const stdout = String(data["stdout"] || "").trim();
            let result = {
                error: i18n("Anki helper returned no data."),
                word: null
            };

            if (stdout.length > 0) {
                try {
                    result = JSON.parse(stdout);
                } catch (error) {
                    result = {
                        error: i18n("Could not parse the Anki helper response: %1", error),
                        word: null
                    };
                }
            }

            if (result.word) {
                root.todayWord = result.word;
                root.activeSource = "anki";
                root.loadError = "";
                root.sourceNotice = "";
                return;
            }

            root.activeSource = "bundled";
            root.loadError = result.error || i18n("Could not load an Anki word.");
            root.sourceNotice = root.ankiDeckName.length > 0
                ? i18n("Using local words because the Anki source is unavailable.")
                : i18n("Using local words until an Anki deck is configured.");
        }

        function exec(command, payload) {
            connectSource(root.helperCommand(command, payload));
        }
    }

    Plasma5Support.DataSource {
        id: ankiBrowseSource
        engine: "executable"
        connectedSources: []

        onNewData: function(sourceName, data) {
            disconnectSource(sourceName);

            const stdout = String(data["stdout"] || "").trim();
            let result = {
                error: i18n("Anki helper returned no data."),
                opened: false
            };

            if (stdout.length > 0) {
                try {
                    result = JSON.parse(stdout);
                } catch (error) {
                    result = {
                        error: i18n("Could not parse the Anki helper response: %1", error),
                        opened: false
                    };
                }
            }

            if (!result.opened) {
                root.openCurrentWordInJisho();
            }
        }

        function exec(command, payload) {
            connectSource(root.helperCommand(command, payload));
        }
    }

    function categoryColor(category) {
        switch (category) {
        case "funny":
            return "#c96723";
        case "concept":
            return "#1f6f78";
        case "object":
            return "#5b6c2f";
        default:
            return Kirigami.Theme.highlightColor;
        }
    }

    function refreshIntervalLabel(intervalSeconds) {
        switch (intervalSeconds) {
        case 10:
            return i18n("10 seconds");
        case 60:
            return i18n("minute");
        case 600:
            return i18n("10 minutes");
        case 3600:
            return i18n("hour");
        case 36000:
            return i18n("10 hours");
        case 86400:
            return i18n("day");
        default:
            return i18n("%1 seconds", intervalSeconds);
        }
    }

    function footerText() {
        if (!root.todayWord) {
            return root.loadError || i18n("Could not load the local word list.");
        }

        const changeText = i18n("Changes every %1", root.refreshIntervalLabel(root.refreshIntervalSeconds));
        if (root.activeSource === "anki") {
            return i18n("Anki word. %1", changeText);
        }

        if (root.wordSource === "anki" && root.sourceNotice.length > 0) {
            return root.sourceNotice + " " + changeText;
        }

        return changeText;
    }

    function searchTerm() {
        if (!root.todayWord) {
            return "";
        }

        const primaryTerm = String(root.todayWord.kanji || "").trim();
        if (primaryTerm.length > 0) {
            return primaryTerm;
        }

        return String(root.todayWord.kana || "").trim();
    }

    function hasSearchTarget() {
        return root.searchTerm().length > 0;
    }

    function openCurrentWordInJisho() {
        const term = root.searchTerm();
        if (!term) {
            return;
        }

        Qt.openUrlExternally("https://jisho.org/search/%20" + encodeURIComponent(term));
    }

    function openCurrentWord() {
        if (root.activeSource === "anki" && root.todayWord && Number(root.todayWord.noteId || 0) > 0) {
            ankiBrowseSource.exec("browse", {
                noteId: Number(root.todayWord.noteId || 0)
            });
            return;
        }

        root.openCurrentWordInJisho();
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

    function refreshWord() {
        const now = new Date();
        const bundledWord = DateTools.dailyEntry(root.bundledEntries, now, root.refreshIntervalSeconds * 1000);

        root.activeSource = "bundled";
        root.todayWord = bundledWord;
        root.sourceNotice = "";
        root.loadError = bundledWord ? "" : i18n("Could not load the local word list.");

        if (root.wordSource === "anki") {
            if (root.ankiDeckName.length === 0) {
                root.sourceNotice = i18n("Using local words until an Anki deck is configured.");
                return;
            }

            ankiWordSource.exec("word", {
                deckName: root.ankiDeckName,
                noteType: root.ankiNoteType,
                intervalSeconds: root.refreshIntervalSeconds,
                timestampMs: now.getTime()
            });
            return;
        }
    }

    function scheduleRollover() {
        rolloverTimer.interval = DateTools.millisecondsUntilNextMidnight(new Date(), root.refreshIntervalSeconds * 1000);
        rolloverTimer.restart();
    }

    Component.onCompleted: {
        const bundledWords = Array.isArray(WordData.WORDS) ? WordData.WORDS : [];
        root.bundledEntries = bundledWords;
        root.refreshWord();
        root.scheduleRollover();
    }
}
