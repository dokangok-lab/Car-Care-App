# Meine Garage

Fahrzeug-App fürs Handy: Fahrtenbuch, Tankbuch, Kosten, Wartungsplaner, Rückrufe, Öle, Reifen, Dokumente. Alle Daten bleiben auf dem Gerät.

**Installieren**
- iPhone/iPad: in Safari öffnen, Teilen, „Zum Home-Bildschirm“
- Android: in Chrome öffnen, Menü, „App installieren“
- Windows: in Edge oder Chrome auf das Installieren-Symbol in der Adressleiste
- Mac: in Safari „Ablage → Zum Dock hinzufügen“ oder in Chrome installieren

## Nur Hochformat
Auf dem Handy bleibt die App immer im Hochformat. Android sperrt das über das Manifest. iPhones erlauben das nicht, dort dreht die App ihr Bild zurück.

## Design und Farben
Neun Designs (Standard, Pur, Sport, Weich, Glas, Klassik, Lucid Glass, 80er Terminal, 80er Vektor), jeweils hell und dunkel, dazu neun Farben, eigene Farbe oder die Farbe vom Auto. Zu finden unter Konto oder im Menü.

## Tipps und Tricks
Pflege, Reinigung und Technik passend zu Kraftstoff, Karosserie, Lack, Alter und Ausstattung. Eigene Texte nach ADAC, AUTO BILD, The AA und den in der App genannten Seiten.

## Fahrten mit Standort
Nur nach Zustimmung: Strecke über routing.openstreetmap.de (OSRM), Ortsnamen über photon.komoot.io oder nominatim.openstreetmap.org, Karte über tile.openstreetmap.org. Daten © OpenStreetMap-Mitwirkende (ODbL).

## Fahrzeugwissen
`wissen.js`: Ölfreigaben, Mengen, Zahnriemen oder Kette, Kühlmittel, Bremsflüssigkeit und bekannte Schwächen je Motorfamilie. Freigaben und Mengen nach den in der App verlinkten Quellen, in eigenen Worten. Schwächen ohne Quelle sind allgemeines Fachwissen. Alles ohne Gewähr, verbindlich ist die Betriebsanleitung.

## Fahrzeugschein einlesen
`lesen.js` liest ein Foto der Zulassungsbescheinigung Teil I direkt auf dem Gerät (Worker, keine Übertragung). `schein.js` ordnet die Felder zu, zeigt sie zum Prüfen und übernimmt sie. Aufbau des Formulars nach Anlage 6 FZV, Prüfziffer der FIN nach dem Verfahren des KBA. Alles ohne Gewähr, bitte immer mit dem Schein vergleichen.
- Texterkennung `lesen-1.onnx` bis `lesen-3.onnx`: PP-OCRv6 aus PaddleOCR (https://github.com/PaddlePaddle/PaddleOCR), Apache License 2.0. Geändert: auf lateinische Zeichen gekürzt, Gewichte in halber Genauigkeit gespeichert.
- Rechenwerk `ort.wasm.min.js`, `ort-wasm-simd.wasm`: ONNX Runtime Web 1.18.0 (https://github.com/microsoft/onnxruntime), Copyright Microsoft Corporation, MIT.
- Lizenztexte in `LIZENZEN Texterkennung.txt`.

## Abschlussbericht
`bericht.js` rechnet Ausgaben, Arbeiten, Verbrauch und Wertverlust für einen Zeitraum zusammen und schreibt daraus direkt auf dem Gerät eine PDF-Datei. Nichts wird hochgeladen.

## Motordaten
`motoren.js`: Spiel „Autohändler“, eigene Ergänzungen und VCA Car Fuel Data 2000–2013 (Contains public sector information licensed under the Open Government Licence v2.0, https://www.nationalarchives.gov.uk/doc/open-government-licence/version/2/). Angaben ohne Gewähr, es gilt der Fahrzeugschein.

## Bilder
- Räder (`rad-*.webp`): eigene 3D-Bilder, selbst modelliert und mit Blender gerendert, ohne Marken und Logos.
- Seitenansichten (`autos/`, 940 Bilder, Liste in `autos.js`): Herstelleransichten, © jeweiliger Hersteller, übernommen aus dem Spiel „Autohändler“ (Car-Dealer-Mobile). Freigestellt und umfärbbar gemacht. Nur für diese private, kostenlose und nicht-kommerzielle App, keine Weiterverwendung. Auf Wunsch der Rechteinhaber werden Bilder sofort entfernt.
- Range Rover (L405), 3D-Modell: Sloftm_Carz, CC BY 4.0, https://sketchfab.com/3d-models/range-rover-l405-69710b943776432b9f7b9f75842c15ff (freigestellt, Farbe angepasst, Schatten ergänzt)
- 2018 Volkswagen Tiguan R-Line Front: Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2018_Volkswagen_Tiguan_R-Line_TSi_BlueMotion_4Motion_2.0_Front.jpg
- 2018 SEAT Ibiza SE Technology Front: Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2018_SEAT_Ibiza_SE_Technology_MPi_1.0_Front.jpg
- 2020 Volkswagen Golf Style 1.5 Front: Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2020_Volkswagen_Golf_Style_1.5_Front.jpg
- 2013 Volkswagen Golf SE BlueMotion Technology 1.4 Front: Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2013_Volkswagen_Golf_SE_BlueMotion_Technology_1.4_Front.jpg
- 2018 Volkswagen Polo SE TSi 1.0 Front: Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2018_Volkswagen_Polo_SE_TSi_1.0_Front.jpg
- 2018 Volkswagen T-Roc Front (1): Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2018_Volkswagen_T-Roc_Front_(1).jpg
- 2019 Volkswagen Passat R-Line TDi 2.0 Front: Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2019_Volkswagen_Passat_R-Line_TDi_2.0_Front.jpg
- 2019 Audi Q3 S Line 35 TDi S-A 2.0 Front: Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2019_Audi_Q3_S_Line_35_TDi_S-A_2.0_Front.jpg
- 2019 BMW 318d SE Automatic 2.0 Front: Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2019_BMW_318d_SE_Automatic_2.0_Front.jpg
- 2018 BMW X3 xDrive20d M Sport Automatic 2.0 Front: Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2018_BMW_X3_xDrive20d_M_Sport_Automatic_2.0_Front.jpg
- 2018 Mercedes-Benz A200 AMG Line Premium+ 1.3 Front: Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2018_Mercedes-Benz_A200_AMG_Line_Premium%2B_1.3_Front.jpg
- 2019 Mercedes-Benz C200 AMG Line Premium Automatic 1.5 Front: Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2019_Mercedes-Benz_C200_AMG_Line_Premium_Automatic_1.5_Front.jpg
- 2019 Vauxhall Corsa SE NAV 1.2 Front: Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2019_Vauxhall_Corsa_SE_NAV_1.2_Front.jpg
- 2018 Ford Focus Titanium EcoBoost 1.0 Front: Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2018_Ford_Focus_Titanium_EcoBoost_1.0_Front.jpg
- 2017 Ford Fiesta Zetec Turbo 1.0 Front: Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2017_Ford_Fiesta_Zetec_Turbo_1.0_Front.jpg
- 2017 Skoda Octavia SE L TDi S-A Estate 2.0 Front: Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2017_Skoda_Octavia_SE_L_TDi_S-A_Estate_2.0_Front.jpg
- 2017 SEAT Leon FR Technology TSi facelift 1.4 Front: Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2017_SEAT_Leon_FR_Technology_TSi_facelift_1.4_Front.jpg
- 2016 Fiat 500 Lounge 1.2 Front: Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2016_Fiat_500_Lounge_1.2_Front.jpg
- 2020 Toyota Yaris Design HEV CVT 1.5 Front: Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2020_Toyota_Yaris_Design_HEV_CVT_1.5_Front.jpg
- 2019 Tesla Model 3 Performance AWD Front: Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2019_Tesla_Model_3_Performance_AWD_Front.jpg
- 2019 Renault Clio Iconic TCE 1.0 Front: Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2019_Renault_Clio_Iconic_TCE_1.0_Front.jpg
- 2017 Hyundai i30 Premium T-GDi Estate 1.4 Front: Vauxford, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2017_Hyundai_i30_Premium_T-GDi_Estate_1.4_Front.jpg

Fotos freigestellt, Kennzeichen geleert, umfärbbar gemacht und mit Schatten versehen, Lizenz der Bearbeitungen wie beim Original.

Kennzeichen-Schrift `kennzeichen-*.woff2`: GL-Nummernschild von Gutenberg Labo (https://github.com/Gutenberg-Labo/GL-Nummernschild, frei nutzbar und änderbar, ohne Gewähr), auf die nötigen Zeichen gekürzt. Symbole: Phosphor Icons (MIT). Schrift `schrift-80er.woff2`: VT323 von Peter Hull (SIL Open Font License 1.1, https://openfontlicense.org). QR-Code: qrcode-generator von Kazuhiko Arase (MIT).
