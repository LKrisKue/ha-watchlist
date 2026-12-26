# Watchlist für Home Assistant

Ausgewählte **Kryptowährungen und ETFs** als Charts mit wählbarem Zeitraum und Kennzahlen – mit eigenem Menüpunkt
**„Watchlist“** in der Seitenleiste, einer Dashboard-Karte und Sensoren für Automationen.

## Was drin ist

- **Übersicht** aller Werte mit Kurs, Veränderung und Chart; Zeitraum oben für alle zugleich umschalten
- **Zeiträume:** 1 Tag, 1 Woche, 1, 3 und 6 Monate, seit Jahresanfang, 1 Jahr, 5 Jahre, gesamt
- **Kennzahlen Krypto:** Marktkapitalisierung, Rang, Handelsvolumen, Umlauf und Höchstmenge, Allzeithoch
- **Kennzahlen ETFs:** Spanne 52 Wochen, Ausschüttungen und Rendite, Börse, Handelsvolumen
- **Für beide:** Tagesspanne, Entwicklung über mehrere Zeiträume, Hoch, Tief und größter Rückgang im Zeitraum

## Installation

1. **Einstellungen → Marketplace** → ⋮ → **Eigene Repositories** →
   `https://github.com/LKrisKue/ha-watchlist` eintragen, Typ **Integration** → herunterladen.
2. Home Assistant **neu starten**.
3. **Einstellungen → Geräte & Dienste → Integration hinzufügen → Watchlist**.
4. In der Seitenleiste **Watchlist** öffnen und über **+** Werte hinzufügen. ETFs findet die Suche nach Name,
   Kürzel oder ISIN.

Über das **Zahnrad** oben rechts stellst du die Größe der Charts ein, getrennt für Übersicht und
Detailansicht, und die Reihenfolge der Werte: alphabetisch oder eine eigene, per Ziehen sortiert.

Ändern können die Liste nur Administratoren, ansehen alle.

## Dashboard-Karte

**Dashboard bearbeiten → Karte hinzufügen → „Watchlist“**, oder als YAML:

```yaml
type: custom:watchlist-card
title: Meine Werte                       # optional
assets: [crypto_bitcoin, etf_eunl_de]    # optional, sonst alle
range: 1m                                # 1d, 1w, 1m, 3m, 6m, ytd, 1y, 5y, max
size: m                                  # Größe des Charts: s, m, l, xl
show_ranges: true                        # Zeiträume zur Auswahl
show_info: false                         # Kennzahlen darunter
```

## Sensoren

Je Wert gibt es ein Gerät mit zwei Sensoren, zum Beispiel für Hinweise bei einem bestimmten Kurs:

- `sensor.watchlist_crypto_bitcoin_price` – Kurs
- `sensor.watchlist_crypto_bitcoin_change` – Veränderung heute (Krypto: 24 Stunden) in Prozent

Antwortet eine Quelle sechs Stunden lang nicht, werden ihre Sensoren „nicht verfügbar“.

## Woher die Daten kommen

| Was | Quelle |
|---|---|
| Kurse und Kennzahlen Krypto | CoinGecko |
| Kurse, Kennzahlen und Charts ETFs | Yahoo Finance |
| Charts Krypto | Yahoo Finance, wenn der Kurs dort höchstens 3 % abweicht (sonst wäre es ein anderer Coin), sonst CoinGecko mit höchstens einem Jahr |

- **CoinGecko** geht ohne Schlüssel, erlaubt dann aber nur wenige Anfragen pro Minute. Mit einem kostenlosen
  Demo-Schlüssel (in den Einstellungen der Integration) läuft es zuverlässiger.
- **Yahoo Finance** hat keine offizielle Schnittstelle. Der Zugang kann sich ohne Ankündigung ändern, und Kurse
  können verzögert sein. TER und Zusammensetzung eines ETFs liefert sie nicht mehr frei.
- ETFs stehen in der Währung ihres Handelsplatzes, Kryptowährungen in der eingestellten.
- Prozentwerte sind reine Kursentwicklung ohne Ausschüttungen.
- Beide Quellen bekommen nur die Kürzel der Werte, nie Stückzahlen oder Beträge.

Nur zur Information, keine Anlageberatung.

## Entwicklung

```bash
cd frontend && npm ci && npm run check      # Typen, Tests, Build nach custom_components/watchlist/frontend
node preview/build.mjs                      # Vorschau ohne Home Assistant mit erfundenen Daten
python -m pytest tests                      # Integration in einem Test-Home-Assistant
```

Eine neue Version in `manifest.json` und `const.py` auf `main` erzeugt automatisch ein Release.
