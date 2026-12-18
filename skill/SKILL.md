---
name: "numerity-profil-demo"
description: "Eines der 20 Profile der Numerity-Messedemo ausarbeiten: Profilanalyse mit Fachsystemen und Kopplung, Dashboard, Messe-Führung, Handy-App, Arbeitslast, Datensicherheit, Lead-CTA; FR zuerst, dann DE."
---

# Profil für die Numerity-Demo ausarbeiten

Ziel: Ein Besucher am Stand wählt sein Profil, bekommt eine nette Ansprache, erlebt 10 bis 20 Sekunden lang seinen Alltag und landet in einer maßgeschneiderten Arbeitsumgebung. Er soll in etwa 90 Sekunden einen Aha-Effekt haben. Muster ist Profil 1 „Population & État civil“.

## Vorlage und Ablage

- Demo-Vorlage: `/mnt/project-files/numerity-profils/index.html`. Das ist eine einzige Datei ohne Build. Neue Profile kommen in dieselbe Datei, nicht in eine Kopie. Vor jeder Änderung die Datei neu lesen, weil andere Threads sie ändern können.
- Live-Ansicht: Artifact „Démo Numerity · Profils“ (slug `26c20b00-333e-4067-a543-ed43fecf4fe3`). Nach jeder Änderung mit `publish_files` und der aktuellen `base_version` neu einspielen.
- Analyse: ein Claude Doc je Profil mit den Reitern „Français“ (a0) und „Deutsch“ (a1). Muster: „Profil 01 · Population & État civil“ (https://claude.ai/artifact/MJj9P2mHBaW4k5YmLsyg26).
- Projektgedächtnis: `/channel_private/numerity-profil-demo.md` lesen und den Stand je Profil dort nachtragen.

## Die 20 Profile (Nummern bleiben fest)

1. Fachdienst: 1 Population & État civil · 2 Accueil citoyen · 3 Communication · 4 Urbanisme · 5 Secrétariat
2. Verwaltungsspitze: 6 Directeur·rice général·e · 7 Directeur·rice financier·ère · 8 Direction du CPAS
3. Politik: 9 Bourgmestre · 10 Échevin·e · 11 Mandataire provincial·e
4. IT & Datenschutz: 12 Responsable IT (commune ou intercommunale) · 13 DPO · 14 Conseiller·ère en sécurité
5. Paralokale: 15 CPAS · 16 ADL · 17 Office du tourisme · 18 Régies · 19 Intercommunales · 20 Zones de police

Im Array `GROUPS` der Demo ein fertiges Profil auf `true` setzen (4. Feld), damit es „Démo disponible“ zeigt.

## Feste Regeln

- **FR ist die Hauptsprache.** Erst FR schreiben, dann nach DE übersetzen. Jeder Text liegt als `{fr, de}` vor. Französische Leerzeichen vor `: ; ? !` erledigt die Funktion `nb()`.
- **Mustergemeinde:** „Commune de La Calamine (fictive)“ / „Gemeinde Kelmis (fiktiv)“. Personen und Vorgänge sind erfunden, es gibt kein Wappen und keine Anfrage bei der Gemeinde.
- **Keine Anbindung in der Demo.** Jede Aktion zeigt nur einen Toast, der sagt, was im Betrieb passieren würde.
- **Zwei Designs** über den Knopf „Design“ im Band: bits & bots CI als Standard und neutral (Petrol). Neue Bausteine bekommen CSS in beiden `<style>`-Blöcken (`#ds-bb` und `#ds-neutre`).
- **bits & bots CI:** vor dem Gestalten den Wissenseintrag `charte-graphique-fr` lesen. Merriweather für Titel und Kennzahlen, Poppins für alles andere. Farben Ivoire, Blanc, Vert profond, Vert frais, Rose, Jaune fluo, Filet #C9C8BF. Pillen-Buttons mit 48 px, volle Formen ohne Überlappung. Keine Emojis, Schatten, Verläufe oder dekorativen Großbuchstaben. Zahlen ab 2 in Ziffern, Sätze mit höchstens 20 Wörtern.
- **Ehrlich bleiben.** Keine Zeitgewinne in Zahlen, solange sie nicht gemessen sind. Für Vorschriften, Fristen und Systemnamen die Quelle im Web prüfen. Was unsicher ist, kommt in der Analyse unter „Points ouverts“. Assistenten-Antworten als Demo-Antworten kennzeichnen.

## Ablauf je Profil

1. **Profilanalyse (recherchieren):**
    - Wer ist die Person, was sind ihre Aufgaben, wie gut kennt sie sich mit Technik aus?
    - Bedarf und Reibungspunkte, nach Gewicht geordnet.
    - Was wir nach unseren Grundsätzen beitragen: Der Mensch gibt frei, die Daten bleiben in der EU, wir docken an Bestehendes an, die Umgebung hat ein Gedächtnis der Gemeinde.
    - Eine möglichst vollständige Tabelle der Informatiksysteme mit Hersteller, Rolle, Kopplungsweg und Stufe. Die Stufen sind **Connecté** (Standard-API), **Via l'éditeur** (Schnittstelle oder Export des Herstellers) und **Guidé** (föderale oder geschlossene Anwendung, wir bereiten nur vor). Typische Kandidaten sind Civadis (Saphir, Onyx, Phenix, Persée, e-Guichet), IMIO (iA.Délib, iA.Docs, iA.Urban, iA.Téléservices, iA.Smartweb), Odoo, M365 und föderale Anwendungen. Jeden Namen per Websuche prüfen.
2. **Immersion:** 5 kurze Sätze im Vollbild über einen echten Morgen dieser Person, mit Zahlen-Pillen. Der letzte Satz lautet sinngemäß „Und wenn all das schon vorbereitet wäre?“. Dazu eine Begrüßung in einem Satz, die die Person würdigt.
3. **Top-Dashboard:**
    - 4 Kennzahlen, die erste davon ist „bereit zur Freigabe“.
    - „À traiter, préparé pour vous“ mit 4 bis 5 Vorgängen. Jeder Vorgang sagt, was geprüft wurde oder was fehlt, und hat die Gesten Valider et envoyer, Modifier und Ouvrir.
    - Dazu Assistent mit 3 Fragen samt Quelle, Fristen, Tagesagenda und Protokoll.
    - Navigation: Vue d'ensemble · À traiter · Assistant · Échéances · Intégrations · Application mobile · Charge de travail · Sécurité des données.
4. **Messe-Führung:** genau 5 Schritte, die den Bereichen der Übersicht folgen. In Schritt 2 gibt der Besucher selbst etwas mit einem Klick frei. Schritt 5 lautet immer „Rien ne part sans vous“ und führt danach zu den Integrationen.
5. **Handy-App:** ein Telefon-Mockup mit 4 Karten und 6 bis 7 Funktionskarten. Es liegen nie Daten aus dem Nationalregister oder andere sensible Stammdaten auf dem Gerät.
6. **Charge de travail:** eine Tabelle mit Aufgabe, was die Umgebung übernimmt, was bei der Person bleibt und dem übernommenen Anteil (Élevée, Moyenne, Faible oder Aucune). Darunter steht, was sich nicht ändert. Es geht um die Arbeitslast, nicht um den Job.
7. **Sécurité des données:** Datenfluss bis zur Freigabe und 4 Blöcke (Ort, Zugriff, was die KI sieht, Kontrolle), dazu die Unterlagen für die DSB. Profilspezifische Sonderdaten nennen, etwa Sozialdaten beim CPAS oder Polizeidaten bei den Polizeizonen.
8. **Lead-CTA:** „Recevoir la fiche solution (PDF)“ mit Formular (E-Mail, Name, Organisation, Einwilligung). Den Wert `profil` im Lead auf die Profilnummer setzen.
9. **Prüfen:** mit Playwright und Chromium (`/opt/pw-browsers/chromium-*/chrome-linux64/chrome`, 1366×860) den ganzen Weg in beiden Sprachen und beiden Designs durchklicken. Es dürfen keine Fehler in der Konsole stehen. Screenshots nach `/mnt/project-files/numerity-profils/screenshots/`.
10. **Liefern:** Artifact aktualisieren, das Claude Doc des Profils anlegen (FR, dann DE als zweiter Reiter) und den Stand im Projektgedächtnis vermerken. Die Antwort an Boris hält sich kurz, mit beiden Links und den offenen Punkten.

## Noch offen über alle Profile

- Leads liegen nur im Speicher des Tablets (`nm-leads`). Es braucht eine zentrale Sammlung mit PDF-Versand (EU-Server oder n8n-Webhook).
- Das echte bits & bots Logo fehlt. Es darf nicht nachgezeichnet werden.
- Später werden die echten Produkte statt der Demos gebaut. Die Demo ist der Vorlauf, nicht der Endzustand.