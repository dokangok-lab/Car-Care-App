// Fahrzeugwissen: passendes Öl, Mengen, Zahnriemen oder Kette, bekannte Schwächen je Motorfamilie.
// Stand Dezember 2026. Freigaben und Mengen nach den Quellen in WQ, in eigenen Worten.
// Schwächen der Motorfamilien (s) sind allgemeines Fachwissen ohne Einzelquelle, das steht auch in der App.
const WQ={
vw:['findservicehistory.de, VW','https://www.findservicehistory.de/welches-motoroel/volkswagen'],
tig:['Autodoc, Tiguan','https://www.autodoc.de/info/vw-tiguan-welches-motoroel'],
evo:['Autodoc, 1.5 TSI','https://www.autodoc.de/autoteile/motorol-12094/vw/tiguan/tiguan-ad1/134740-1-5-tsi'],
ibi:['carwiki.de, Ibiza','https://carwiki.de/seat-ibiza-oelwechsel-motoroel/'],
norm:['Welches-Öl, Freigaben','https://www.welches-oel.de/faq/was-bedeuten-die-motoroelfreigaben'],
bmw:['blog.mtautoparts.com','https://blog.mtautoparts.com/'],
mb:['findservicehistory.de, Mercedes','https://www.findservicehistory.de/welches-motoroel/mercedes-benz'],
mbp:['motoroel-portal.de','https://www.motoroel-portal.de/'],
mbm:['Autodoc, Mercedes-Mengen','https://www.autodoc.de/s/motorol-fullmenge-tabelle-mercedes'],
ford:['carwiki.de, Focus','https://carwiki.de/ford-focus-welches-oel-nachfuellen/'],
opel:['findservicehistory.de, Opel','https://www.findservicehistory.de/welches-motoroel/opel'],
psa:['aboutthecars.com, Peugeot','https://aboutthecars.com/peugeot/peugeot-engine-oil/'],
psb:['carwiki.de, Peugeot 308','https://carwiki.de/peugeot-308-welches-oel-nachfuellen/'],
ren:['carwiki.de, Kadjar','https://carwiki.de/renault-kadjar-oelwechsel/'],
dac:['carwiki.de, Sandero','https://carwiki.de/dacia-sandero-oelwechsel/'],
toy:['findservicehistory.de, Toyota','https://www.findservicehistory.de/welches-motoroel/toyota'],
hyu:['findservicehistory.de, Hyundai','https://www.findservicehistory.de/welches-motoroel/hyundai'],
i20:['Autodoc, i20','https://www.autodoc.de/info/hyundai-i20-welches-motoroel'],
tab:['Autodoc, Öltabelle','https://www.autodoc.de/s/welches-motorol-fur-welches-auto-tabelle']};

// Alles, was die Regeln über Auto und Motor wissen müssen. e = Eintrag aus MOTOREN
function wx(c,e){const k=katalog(c),L=k&&MOTOREN[k.id]||[];if(!e&&c.motor)e=L.find(y=>y[0]==c.motor&&y[1]==c.ps)||L.find(y=>y[0]==c.motor);
 const n=String(e?.[0]??c.motor??''),kr=e?.[2]||(c.kraft=='Elektro'?'E':c.kraft=='Diesel'?'D':c.kraft=='Hybrid'?'H':c.kraft?'B':''),v=e?.[3]||k?.y0||k?.j0||0,b=e?.[4]||k?.y1||k?.j1||new Date().getFullYear(),ez=c.ez?+c.ez.slice(0,4):0,
 x={ma:mnrm(c.marke),id:`${k?.id||''} ${nrm(c.modell)}`,n,ps:e?.[1]||c.ps||0,kr,v,b,ez,j:ez||Math.round((v+b)/2)||0,cc:e?.[5]||(e?0:c.ccm)||0,e:kr=='E',h:kr=='H'};
 x.d=kr=='D'||x.h&&(/tdi|cdi|dci|hdi|crdi|sdv6|bluetec|\d ?de\b/i.test(n)||/^hybrid4/i.test(n)&&v&&v<2018);x.B=!x.d&&!x.e&&!!kr;
 x.i=r=>r.test(x.id);x.N=r=>r.test(n);x.m=r=>r.test(x.ma);x.l=wLiter(x);return x}
// Hubraum in Litern, auch wenn der Name ihn nicht verrät (35 TFSI, 320d, PureTech 130 …)
function wLiter(x){const a=nenn(x.n);if(a)return a/1000;if(x.cc)return Math.round(x.cc/100)/10;const G=x.n.match(/\b(\d)\.\d\d\b/);if(G)return Math.round(G[0]*10)/10;const z=+(x.n.match(/\d{2,3}/)||[0])[0];if(x.m(/^opel/)&&/GSe|Plug/.test(x.n))return 1.6;
 if(x.m(/^audi/)){const s=x.i(/\b(a1|a3|q2|q3)\b/);if(x.d)return z>=45?3:z==30&&s&&x.j<2020?1.6:2;if(x.h&&s)return x.j>=2024?1.5:1.4;if(x.ps>300)return x.h&&z!=60?2:3;return z&&z<=30&&s?1:z==35&&s?1.5:2}
 if(x.m(/^(bmw|mini)/)){const m=x.n.match(/(?:^|[^\d])\d?(\d\d)(i|d|e|xe|Le)\b/),q=m?+m[1]:0;if(x.m(/^mini/))return x.d?x.N(/SD/)||x.ps>=140?2:(x.v||x.ez)>=2013?1.5:1.6:(x.v||x.ez)>=2013?x.N(/\bS\b|john/i)?2:1.5:1.6;
  if(!q)return 0;if(x.d)return q==45&&x.v<2010?4.4:q>=30?3:q<=16&&!x.i(/bmw-3|3er/)?x.j>=2015?1.5:1.6:x.ps>=197&&x.v<2011&&!x.i(/bmw-(1|x1)-/)?3:2;if(m[2]!='i')return q>=45?3:q==25?1.5:2;if(q==35&&x.v>=2018)return 2;return q==28&&x.ps==258?3:q<=18?x.j>=2015?1.5:x.j>=2011?1.6:0:q<=30?x.j>=2012?2:0:q<=40?3:4.4}
 if(x.m(/^(peugeot|citroen|ds)/)){if(x.d&&x.h)return 2;if(x.d)return /BlueHDi/.test(x.n)?z<=130?x.j>=2018?1.5:1.6:2:z<=70?1.4:1.6;if(x.h)return x.ps<=150?1.2:1.6;return /PureTech|VTi|Turbo/.test(x.n)&&z<=136&&!/VTi (95|120)/.test(x.n)?/VTi (68|72)|PureTech 68/.test(x.n)?1:1.2:z==95?1.4:1.6}
 if(x.m(/^dacia/)){if(x.d)return 1.5;if(x.h)return z>=150?1.8:1.6;if(x.N(/SCe 1(00|15)/))return 1.6;return x.v>=2024&&z>=125?1.2:z==90&&x.N(/TCe/)&&x.v<2020?.9:z==115||z==125?1.2:z>=130?1.3:1}
 return 0}

// Regeln für das Motoröl. o = [Freigabe, Viskosität, ab Baujahr, bis Baujahr, Hinweis], r = 1: Richtwert ohne Herstellerfreigabe
const OE={
vwB:[['VW 502 00','5W-40',0,2000,'Alte Freigabe für feste Abstände.'],['VW 504 00','5W-30',2001,0,'Für flexible Abstände (LongLife), geht auch bei festen.'],['VW 502 00','5W-40 oder 5W-30',2001,2017,'Nur bei festem Abstand: jedes Jahr oder alle 15.000 km.'],['VW 508 00','0W-20',2018,0,'Nur wenn Bordbuch oder Serviceplan genau diese Nummer nennt. Nie in ältere Motoren füllen.']],
vwD:[['VW 505 00','5W-40',0,2004,'Ältere Diesel ohne Pumpe-Düse.'],['VW 507 00','5W-30',2005,0,'Für alle Diesel mit Partikelfilter.'],['VW 509 00','0W-20',2019,0,'Nur wenn Bordbuch oder Serviceplan genau diese Nummer nennt. Nie in ältere Motoren füllen.']],
vwPD:[['VW 505 01','5W-40',0,0,'Pumpe-Düse-Motor ohne Partikelfilter: Nur Öl mit dieser oder der neueren Nummer nehmen.'],['VW 507 00','5W-30',0,0,'Pflicht mit Partikelfilter, geht auch ohne.']],
vwVP:[['VW 505 00','5W-40',0,0,'Ältere Diesel ohne Pumpe-Düse.']],
bmwB:[['BMW Longlife-01','5W-30 oder 0W-40',0,2014,'Für die älteren Benziner.'],['BMW Longlife-04','5W-30',2014,0,'Üblich bei den neueren Motoren.'],['BMW Longlife-17 FE+','0W-20',2019,0,'Benziner mit Partikelfilter. Nur wenn das Handbuch diese Nummer nennt.']],
bmwD:[['BMW Longlife-01','5W-30 oder 5W-40',0,2005,'Nur ohne Partikelfilter.'],['BMW Longlife-04','5W-30',2004,0,'Für Diesel mit Partikelfilter.'],['BMW Longlife-12 FE','0W-30',2018,0,'Nur wenn das Handbuch diese Nummer nennt.']],
mbB:[['MB 229.5','5W-40 oder 0W-40',0,2017,'MB 229.3 ist die ältere Fassung, 229.5 ist besser.'],['MB 229.51 oder 229.52','5W-30',2018,0,'Mit Partikelfilter.'],['MB 229.71 oder 229.72','0W-20',2018,0,'Nur wenn das Handbuch diese Nummer nennt.']],
mbD:[['MB 229.5','5W-40',0,2006,'Nur ohne Partikelfilter.'],['MB 229.51 oder 229.52','5W-30',2005,0,'Für Diesel mit Partikelfilter.'],['MB 229.71 oder 229.72','0W-20',2019,0,'Nur wenn das Handbuch diese Nummer nennt.']],
fordEB:[['Ford WSS-M2C948-B','5W-20',0,0,'Für die EcoBoost-Motoren.']],
fordB:[['Ford WSS-M2C913-D','5W-30',0,0,'Ersetzt die ältere 913-C.'],['Ford WSS-M2C948-B','5W-20',0,0,'Bei vielen Benzinern auch erlaubt. Schau ins Handbuch.']],
fordE:[['Ford WSS-M2C952-A1','0W-20',0,0,'Der 1.5 EcoBlue braucht dieses dünne Öl.']],
fordD:[['Ford WSS-M2C913-D','5W-30',0,2015,'Ersetzt die ältere 913-C.'],['Ford WSS-M2C950-A','0W-30',2015,0,'Für die neueren Diesel, auch EcoBlue.']],
fordH:[['Ford-Norm im Handbuch (WSS-M2C…)','0W-20',0,0,'Vollhybride haben eine eigene Nummer. Schau vor dem Kauf ins Handbuch.']],
gmB:[['GM dexos2','5W-30',0,2017,'Ersetzt die alten Nummern GM-LL-A-025 und B-025.'],['GM dexos1 Gen 2','5W-30',2018,0,''],['Opel OV0401547','0W-20',2019,0,'Nur wenn das Handbuch diese Nummer nennt.']],
gmD:[['GM dexos2','5W-30',0,0,'Für Diesel mit und ohne Partikelfilter.'],['Opel OV0401547','0W-20',2019,0,'Nur wenn das Handbuch diese Nummer nennt.']],
psaPT:[['Stellantis FPW9.55535/03','5W-30',0,0,'So empfiehlt es der Hersteller seit März 2025 für Motoren mit Riemen im Öl.'],['PSA B71 2312','0W-30',0,0,'Bis dahin üblich. Falsches Öl kann den Riemen auflösen.']],
psa15:[['Stellantis FPW9.55535/03','5W-30',0,0,'So empfiehlt es der Hersteller seit März 2025.'],['PSA B71 2312','0W-30',0,0,'Bis dahin üblich.']],
psaTH:[['PSA B71 2312','0W-30',0,0,''],['PSA B71 2290','5W-30',0,2014,'Bei älteren Motoren möglich.']],
psaHY:[['PSA B71 2010','0W-20',0,0,'']],
psaPH:[['PSA B71 2010','0W-20',0,0,''],['PSA B71 2312','0W-30',0,0,'Beides ist vom Hersteller genannt.']],
psaB:[['PSA B71 2290','5W-30',0,0,''],['PSA B71 2300 oder 2296','5W-40',0,2012,'Für ältere Benziner.']],
psaD:[['PSA B71 2290','5W-30',0,2017,'Für Diesel mit Partikelfilter.'],['PSA B71 2312','0W-30',2013,0,'Für die BlueHDi-Motoren.']],
mj3:[['Fiat 9.55535/02','0W-30',0,0,'']],
renB:[['Renault RN0700 oder RN0710','5W-40 oder 5W-30',0,2017,'RN17 ersetzt beide und passt auch.'],['Renault RN17','5W-30',2018,0,'']],
renD:[['Renault RN0710','5W-40',0,2009,'Nur ohne Partikelfilter.'],['Renault RN0720','5W-30',2006,0,'Für Diesel mit Partikelfilter.']],
renH:[['Renault RN17','5W-30',0,0,'Die neuen Vollhybride können ein dünneres 0W-20 brauchen. Schau ins Handbuch.']],
toyB:[['API SP oder ILSAC GF-6','0W-20',2009,0,'Neuere Klassen ersetzen die älteren (SN, GF-5).'],['API SL, SM oder neuer','5W-30',0,2012,'']],
jD:[['ACEA C2 oder C3','5W-30 oder 0W-30',2005,0,'Für Diesel mit Partikelfilter.'],['ACEA B3/B4','5W-40 oder 5W-30',0,2008,'Nur ohne Partikelfilter.']],
hkB:[['ACEA A5/B5','5W-30',0,2017,''],['ACEA C2 oder C5, API SN Plus oder SP','0W-20 oder 0W-30',2018,0,'Welche Sorte gilt, hängt am Baujahr. Schau ins Handbuch.']],
hkT:[['ACEA C2','0W-30 oder 5W-30',0,2019,''],['API SN Plus, SP oder ILSAC GF-6','0W-20',2020,0,'']],
hkD:[['ACEA C2 oder C3','5W-30',0,2017,'Für Diesel mit Partikelfilter.'],['ACEA C5, C2 oder C3','0W-20',2018,0,'']],
maz:[['API SN oder neuer, ACEA A5/B5','0W-20 oder 5W-30',0,0,'']],
jB:[['API SN, SP oder ILSAC GF-6','0W-20',2012,0,''],['API SM oder neuer, ACEA A5/B5','5W-30',0,0,'Für ältere Motoren.']],
vol:[['Volvo VCC RBS0-2AE','0W-20',2014,0,'Für die 2,0-Liter-Vierzylinder.'],['ACEA A5/B5','0W-30 oder 5W-30',0,2016,'Für die älteren Motoren.']],
fcaB:[['Fiat-Norm 9.55535 mit Zusatz','5W-40 oder 5W-30',0,0,'Der Zusatz hinter der Nummer (zum Beispiel S2) entscheidet. Er steht im Handbuch.']],
fcaD:[['Fiat-Norm 9.55535 mit Zusatz','5W-30 oder 0W-30',0,0,'Mit Partikelfilter nur aschearmes Öl (ACEA C2 oder C3). Der Zusatz steht im Handbuch.']],
jlrD:[['Jaguar Land Rover STJLR.03.5005','5W-30',0,2017,'Für Diesel mit Partikelfilter.'],['Norm im Handbuch (STJLR.03…)','0W-30',2015,0,'Die neuen Ingenium-Diesel haben eine eigene Nummer.']],
jlrB:[['Norm im Handbuch (STJLR…)','0W-20 oder 5W-20',0,0,'']],
porB:[['Porsche A40','0W-40 oder 5W-40',0,2020,''],['Porsche C20','0W-20',2017,0,'Nur wenn das Handbuch diese Nummer nennt.']],
porD:[['Porsche C30','5W-30 oder 0W-30',0,0,'']],
allB:[['ACEA A3/B4 oder A5/B5','5W-30 oder 5W-40',0,2017,''],['ACEA C2, C3 oder C5','5W-30 oder 0W-20',2018,0,'Benziner mit Partikelfilter brauchen aschearmes Öl.']],
allD:[['ACEA C2 oder C3','5W-30',2006,0,'Für Diesel mit Partikelfilter.'],['ACEA B3/B4','5W-40',0,2008,'Nur ohne Partikelfilter.']]};

// Ältere Baureihen im VW-Konzern, die auch nach 2012 noch alte Motoren hatten
const WALT=/jetta-6|scirocco|beetle|tiguan-1|sharan|alhambra|passat-b7|-cc\b|golf-(5|6|plus|cabrio)|touran-1|caddy-3|rapid|toledo|superb-2|yeti|octavia-2|fabia-2|roomster|citigo|ibiza-(4|6)|leon-2|altea|exeo|a1-8x|a3-8p|a4-b8|a5-8t|a6-c7|q3-8u|q5-8r|tt-8j/,
wVG=x=>x.m(/^(vw|audi|skoda|seat|cupra|man)$/)||x.i(/(tourneo|transit)-connect-3/),
wPSA=x=>x.m(/^(peugeot|citroen|ds)/)||x.m(/^opel/)&&x.i(/corsa-f|mokka-b|crossland|grandland|astra-l|combo-e|combo-2|vivaro-c|zafira-life|movano-(c|2)|frontera/)||x.i(/proace/)||x.m(/^(fiat|alfa romeo|jeep|lancia)/)&&(x.N(/BlueHDi/)||x.N(/^1\.2 (Turbo|T3|Hybrid|e-Hybrid|4xe|Ibrida)/)),
wREN=x=>x.m(/^(renault|dacia)/)||x.m(/^smart/)&&x.j>=2014||x.N(/dCi/)||x.m(/^nissan/)&&x.N(/DIG-T|IG-T/)&&!x.N(/1\.6 DIG/)||x.i(/opel-(vivaro-b|movano-b)|fiat-talento|mitsubishi-(asx-2|colt-7)/)||x.m(/^infiniti/)&&x.N(/1\.5d/);
// Marke → [Benziner, Diesel, Quelle, Richtwert]
function wOel(x){const g=(b,d,q,r)=>({o:x.d?OE[d]:OE[b],q,r});
 if(x.i(/\b(107|108)\b|citroen-c1/)&&x.l==1)return g('toyB','jD',['toy']);
 if(wVG(x))return g('vwB','vwD',['vw','norm']);
 if(wPSA(x)&&x.B&&x.i(/4007|4008-1|\b4008\b|c-crosser|c4-aircross/))return g('jB','',['norm'],1);
 if(wPSA(x))return x.i(/boxer|jumper|movano|ducato|proace-max/)&&x.l==2.2&&x.j>=2021?{o:OE.mj3,q:['opel']}:g('psaB','psaD',['psb','psa']);
 if(wREN(x))return x.h?{o:OE.renH,q:['ren'],r:1}:g('renB','renD',['ren','dac']);
 if(x.m(/^(bmw|mini)$/))return g('bmwB','bmwD',['bmw','norm']);
 if(x.m(/^mercedes|^freightliner|^smart/)||x.m(/^infiniti/)&&x.N(/1\.6t|2\.0t|2\.2d/))return g('mbB','mbD',['mb','norm']);
 if(x.m(/^(ssangyong|kgm)/))return{o:x.d?OE.mbD.slice(1,2):OE.allB,q:['norm'],r:1};
 if(x.m(/^ford/))return x.h&&!x.N(/EcoBoost/)?{o:OE.fordH,q:['ford'],r:1}:x.d?g('','fordD',['ford']):g(x.N(/EcoBoost/)&&x.l<=1.5?'fordEB':'fordB','',['ford','norm']);
 if(x.m(/^(opel|chevrolet|saab|cadillac)/))return g('gmB','gmD',['opel'],!x.m(/^opel/));
 if(x.m(/^(toyota|lexus|daihatsu)/)||x.i(/suzuki-(across|swace)|subaru-trezia/))return g('toyB','jD',['toy']);
 if(x.m(/^(hyundai|kia|genesis)/))return g(x.N(/T-GDI/i)?'hkT':'hkB','hkD',['hyu','i20']);
 if(x.m(/^mazda/))return g('maz','jD',['tab'],x.d);
 if(x.m(/^(honda|suzuki|subaru|mitsubishi|nissan|infiniti)/))return x.d&&x.cc==1968?{o:OE.vwPD,q:['norm'],r:1}:g('jB','jD',['norm'],1);
 if(x.m(/^volvo/))return{o:x.l>2.1||x.cc>2100||x.j<2014?OE.vol.slice(1).map(o=>[o[0],o[1],0,0,'']):OE.vol,q:['norm'],r:1};
 if(x.m(/^(fiat|alfa romeo|jeep|lancia|chrysler|dodge|abarth|maserati|iveco)/))return x.d&&(/MultiJet ?3/i.test(x.n)||x.l==2.2&&x.v>=2021&&x.i(/ducato/))?{o:OE.mj3,q:['opel']}:g('fcaB','fcaD',['opel'],1);
 if(x.m(/^(land rover|jaguar)/))return g('jlrB','jlrD',['norm'],1);
 if(x.m(/^porsche/))return g('porB','porD',['norm','vw']);
 return g('allB','allD',['norm'],1)}

// Bekannte Schwächen, die mehrere Motoren teilen: [Titel, Risiko, Beschreibung, Anzeichen]
const WS={
nass:['Zahnriemen im Ölbad','hoch','Der Riemen läuft im Motoröl. Altes oder falsches Öl weicht ihn auf, Abrieb kann das Ölsieb verstopfen.','Warnung zum Öldruck, Riemen mit Rissen (durch den Öleinfüllstutzen zu sehen), schwacher Bremskraftverstärker. Ölwechsel nie überziehen.'],
agr:['AGR-Ventil und AGR-Kühler','mittel','Ruß setzt das Ventil zu, der Kühler kann undicht werden. Kurzstrecke macht es schlimmer.','Motorlampe, Ruckeln, weniger Leistung, Kühlwasser verschwindet.'],
dpf:['Partikelfilter','mittel','Auf Kurzstrecke wird der Filter nicht heiß genug und setzt sich zu.','Filterlampe, höherer Verbrauch, Lüfter läuft nach. Alle paar Wochen 20 Minuten zügig fahren.'],
adb:['AdBlue-Tank und Pumpe','mittel','Bei vielen Euro-6-Dieseln fällt die Pumpe oder der Geber im AdBlue-Tank aus. Oft wird der ganze Tank getauscht.','Meldung „Start in … km nicht möglich“ trotz vollem Tank.'],
kette:['Steuerkette','mittel','Die Kette kann sich längen oder der Spanner nachgeben. Springt sie über, droht ein Motorschaden.','Rasseln in den ersten Sekunden nach dem Kaltstart, Motorlampe.'],
oel:['Hoher Ölverbrauch','mittel','Der Motor kann zwischen den Wechseln deutlich Öl verbrauchen.','Ölstand sinkt schnell. Alle 1.000 km nachsehen und aufschreiben.']};

// Motorfamilien: t = passt?, n = Name, st = R Zahnriemen, K Kette, N Zahnriemen im Ölbad, m = Ölmenge mit Filter in Litern, o = eigene Ölregel, s = Schwächen, q = Quellen für Menge
const MFAM=[
// VW-Konzern, Benziner
{t:x=>wVG(x)&&x.B&&x.l==1&&x.N(/TSI|TFSI/),n:'EA211',st:'R',m:[4,4],q:['ibi']},
{t:x=>wVG(x)&&x.B&&x.l==1&&(x.v>=2011||x.N(/MPI/)&&x.j>=2012),n:'EA211',st:'R',m:[3.4,3.4],q:['ibi']},
{t:x=>wVG(x)&&x.B&&x.l==1.2&&x.N(/TSI|TFSI/)&&(x.v>=2012&&!(x.i(/rapid|toledo/)&&/^(86|105)$/.test(x.ps))||x.ps==90&&x.v>=2012||x.ps==110),n:'EA211',st:'R',m:[4,4],q:['vw']},
{t:x=>wVG(x)&&x.B&&x.l==1.2&&x.N(/TSI|TFSI/),n:'EA111',st:'K',m:[3.6,3.9],q:['vw'],s:[['Steuerkette','hoch','Die Kette der frühen 1.2 TSI kann sich längen und überspringen. Spätere Motoren haben einen besseren Satz.','Rasseln in den ersten Sekunden nach dem Kaltstart, Motorlampe.']]},
{t:x=>wVG(x)&&x.B&&x.l==1.2,n:'EA111, drei Zylinder',st:'K',m:[2.8,3.2],q:['vw'],s:[['Steuerkette und Ventile','hoch','Beim Dreizylinder kann die Kette überspringen, vor allem beim Abstellen mit eingelegtem Gang am Hang. Auch verbrannte Ventile sind bekannt.','Rasseln nach dem Start, läuft nur auf zwei Zylindern, Motorlampe blinkt.']]},
{t:x=>wVG(x)&&x.h&&x.l==1.4,n:'EA211 mit Elektromotor',st:'R',m:[4,4],q:['vw']},
{t:x=>wVG(x)&&x.B&&x.l==1.4&&x.N(/TSI|TFSI/)&&(x.v>=2012&&!x.i(WALT)||x.N(/BlueGT|ACT|COD/)||x.cc==1395||/^(125|150)$/.test(x.ps)&&(x.v>=2014||x.j>=2015)),n:'EA211',st:'R',m:[4,4],q:['vw'],sb:'Für den 1.4 TSI nennt VW 210.000 km.'},
{t:x=>wVG(x)&&x.B&&x.l==1.4&&x.N(/TSI|TFSI/),n:'EA111',st:'K',m:[3.3,3.6],q:['vw'],s:[['Steuerkette','hoch','Kette und Spanner sind bei den 1.4 TSI bis etwa 2012 die bekannteste Schwäche.','Rasseln in den ersten Sekunden nach dem Kaltstart, Motorlampe.'],['Kolben beim Doppelaufgeladenen','mittel','Die Motoren mit Kompressor und Turbo (140 bis 185 PS) können Kolbenschäden bekommen.','Ungleichmäßiger Lauf, Leistungsverlust, Ölverbrauch.']]},
{t:x=>wVG(x)&&x.l==1.5&&!x.d,n:'EA211 evo',st:'R',m:[4.3,4.3],q:['evo','ibi'],s:[['Ruckeln bei kaltem Motor','mittel','Frühe 1.5 TSI (2017 bis etwa 2020) ruckeln beim Anfahren, solange der Motor kalt ist. Dafür gibt es neue Software.','Ruckeln beim Anfahren in den ersten Minuten, vor allem mit Schaltgetriebe.']]},
{t:x=>wVG(x)&&x.B&&x.l==1.4&&x.N(/FSI/)||wVG(x)&&x.B&&x.l==1.6&&x.N(/FSI/),n:'EA111 FSI',st:'K',s:[WS.kette,['Ablagerungen an den Ventilen','mittel','Bei Direkteinspritzern setzt sich Ruß an den Einlassventilen ab.','Unruhiger Leerlauf, Leistung fehlt.']]},
{t:x=>wVG(x)&&x.B&&x.l==1.4,n:'EA111 16V',st:'R'},
{t:x=>wVG(x)&&x.B&&x.l==1.6,n:'EA113',st:'R',m:[4.1,4.5],q:['vw']},
{t:x=>wVG(x)&&x.B&&x.l==1.8&&!x.N(/TSI|TFSI/),n:'EA113 1.8 T',st:'R',s:[['Ölschlamm','mittel','Bei zu seltenen Ölwechseln verstopft das Ölsieb.','Warnung zum Öldruck. Öl spätestens jedes Jahr wechseln.']]},
{t:x=>wVG(x)&&x.B&&x.l==2&&x.v<2008&&!x.N(/FSI|TSI/),n:'EA113',st:'R'},
{t:x=>wVG(x)&&x.B&&x.l==2&&(x.N(/ FSI/)||x.N(/TFSI|TSI/)&&x.v<2008&&x.j<2008),n:'EA113',st:'R',s:[['Nocken der Hochdruckpumpe','mittel','Beim 2.0 TFSI verschleißt der kleine Stößel zwischen Nockenwelle und Benzinpumpe.','Leistung fehlt, Fehler zum Kraftstoffdruck. Stößel vorsorglich ansehen lassen.']]},
{t:x=>x.i(/tiguan-(2|allspace)/)&&x.B&&x.l==2,n:'EA888 Gen. 3',st:'K',m:[5.7,5.7],q:['tig'],o:[['VW 504 00','5W-30',0,0,'So nennt es Autodoc für den Tiguan 2 mit 2.0 TSI.'],['VW 508 00','0W-20',2018,0,'Nur wenn Bordbuch oder Serviceplan genau diese Nummer nennt.']],s:[['Wasserpumpe mit Thermostat','hoch','Das Bauteil aus Kunststoff wird undicht. Es gibt eine verbesserte Fassung.','Kühlwasser fehlt, süßlicher Geruch, Spuren unter dem Ansaugrohr.']]},
{t:x=>wVG(x)&&x.B&&(x.l==2||x.l==1.8)&&x.j>=2013&&(x.v>=2015||!/^(160|170|200|210|211)$/.test(x.ps)),n:'EA888 Gen. 3',st:'K',m:x=>x.l==1.8?[5.2,5.2]:[5.2,5.7],q:['vw'],s:[['Wasserpumpe mit Thermostat','mittel','Das Bauteil aus Kunststoff wird gern undicht.','Kühlwasser fehlt, süßlicher Geruch, Spuren am Motor.']]},
{t:x=>wVG(x)&&x.B&&(x.l==2||x.l==1.8),n:'EA888 Gen. 1 und 2',st:'K',m:[4.6,4.6],q:['vw'],s:[['Hoher Ölverbrauch','hoch','Bei Motoren von etwa 2008 bis 2011 sind die Ölabstreifringe zu fein. Sie verkleben, der Motor verbraucht viel Öl.','Mehr als ein halber Liter auf 1.000 km. Beim Kauf nach Rechnungen für neue Kolben fragen.'],['Kettenspanner','hoch','Der frühe Spanner kann beim Start nachgeben. Dann springt die Kette über.','Rasseln nach dem Kaltstart. Es gibt einen verbesserten Spanner.']]},
{t:x=>wVG(x)&&x.B&&(x.N(/V5|V6|W8|R32|R36/)&&x.v<2015&&!x.N(/TFSI/)||x.l==3.2||x.l==3.6),n:'VR- oder V-Motor',st:'K',s:[['Steuerkette auf der Getriebeseite','mittel','Die Kette längt sich mit den Kilometern. Zum Wechsel muss das Getriebe ab, das ist teuer.','Rasseln, Motorlampe mit Fehler zur Nockenwelle.']]},
{t:x=>wVG(x)&&x.B&&x.l>=2.5,n:'',st:'K'},
// VW-Konzern, Diesel
{t:x=>x.i(/tiguan-(2|allspace)/)&&x.d&&x.ps==122,n:'EA288 evo',st:'R',m:[5.5,5.5],q:['tig'],o:[['VW 508 00 / 509 00','0W-20',0,0,'Der 122-PS-Diesel ab 2020 braucht dieses dünne Öl.']],s:[WS.agr,WS.adb]},
{t:x=>x.i(/tiguan-(2|allspace)/)&&x.d&&x.l==2,n:'EA288',st:'R',m:[4.7,4.9],q:['tig'],o:[['VW 507 00','5W-30',0,0,'Gilt für 115, 150, 190, 200 und 240 PS.']],s:[WS.agr,WS.adb,WS.dpf]},
{t:x=>wVG(x)&&x.d&&(x.l==1.9||x.l==1.4&&x.v<2009||x.l==1.2&&x.v<2008||x.l==2&&x.v<2008&&x.j<=2008),n:'Pumpe-Düse',st:'R',m:x=>x.l==1.4?[3.8,3.8]:0,q:['vw'],pd:1,s:[['Nockenwelle und Stößel','mittel','Bei falschem Öl laufen Nocken und Stößel ein.','Tickern, weniger Leistung, Metall im Ölfilter.'],['Zweimassenschwungrad','mittel','Verschleißt mit den Kilometern, oft zusammen mit der Kupplung.','Rasseln im Leerlauf, Ruck beim Abstellen.']]},
{t:x=>wVG(x)&&x.d&&x.l==2.5&&!x.N(/V6/),n:'2.5 TDI, fünf Zylinder',o:[['VW 507 00','5W-30',2006,0,'Mit Partikelfilter und ab etwa Mitte 2006.'],['VW 506 01 oder 505 01','0W-30 oder 5W-40',0,2006,'Für ältere Motoren. Lass dir die Nummer mit der FIN bestätigen.']],q:['norm'],sb:'Dieser Motor hat Zahnräder statt Riemen oder Kette. Kein fester Wechsel.'},
{t:x=>wVG(x)&&x.d&&x.l==1.6&&/^(75|90|102|105)$/.test(x.ps)&&(x.v<2012||x.i(WALT))&&(!x.ez||x.ez<2015),n:'EA189',st:'R',m:[4.3,4.5],q:['vw'],ea:1,s:[WS.agr,WS.dpf]},
{t:x=>wVG(x)&&x.d&&x.l==1.6,n:'EA288',st:'R',m:[4.6,4.7],q:['vw','ibi'],s:[WS.agr,WS.dpf]},
{t:x=>wVG(x)&&x.d&&x.l==2&&!/^(75|102|116|122|150|184|190|200|204|240)$/.test(x.ps)&&(x.v<2012||x.i(WALT))&&(!x.ez||x.ez<2015),n:'EA189',st:'R',m:[4.3,4.8],q:['vw'],ea:1,s:[WS.agr,WS.dpf]},
{t:x=>wVG(x)&&x.d&&x.l==2,n:'EA288',st:'R',m:x=>x.b<=2019||x.ez&&x.ez<=2018?[4.6,4.9]:[4.6,5.5],q:['vw','tig'],s:[WS.agr,WS.adb,WS.dpf]},
{t:x=>wVG(x)&&x.d&&x.l==1.4,n:'EA288, drei Zylinder',st:'R',s:[WS.agr,WS.dpf]},
{t:x=>wVG(x)&&x.d&&(x.l==2.7||x.l==3),n:'V6 TDI',st:'K',s:[['Steuerkette','mittel','Bei frühen V6 TDI (bis etwa 2010) können Kettenspanner nachgeben. Die Kette sitzt auf der Getriebeseite, das wird teuer.','Rasseln nach dem Kaltstart.'],WS.agr,WS.dpf]},
// BMW und MINI
{t:x=>x.m(/^bmw/)&&x.d&&x.l==1.5||x.m(/^mini/)&&x.d&&x.l==1.5,n:'B37',st:'K',m:[4.4,4.4],q:['bmw'],s:[['AGR-Kühler, Rückruf','hoch','BMW hat Diesel von etwa 2010 bis 2017 zurückgerufen. Der Kühler kann undicht werden, im schlimmsten Fall brennt es.','Kühlwasser fehlt, Brandgeruch. Mit der FIN bei BMW fragen, ob der Rückruf erledigt ist.']]},
{t:x=>x.m(/^(bmw|mini)/)&&x.d&&x.l==2&&!/^(150|190|224|231|197|122)$/.test(x.ps)&&(x.ez?x.ez>=2007&&x.ez<=2014:x.v>=2007&&x.v<2015&&(x.b<=2015||/^(143|163|184|204|218)$/.test(x.ps))||x.v<2007&&x.b>=2009&&x.ps==177),n:'N47',st:'K',m:[5,5.2],q:['bmw'],s:[['Steuerkette hinten','hoch','Kette und Führung sitzen auf der Getriebeseite und verschleißen, besonders bei Baujahren bis 2011. Reißt sie, ist der Motor kaputt.','Schleifen oder Rasseln hinten am Motor bei etwa 1.500 Umdrehungen.'],['AGR-Kühler, Rückruf','hoch','BMW hat Diesel von etwa 2010 bis 2017 zurückgerufen. Der Kühler kann undicht werden, im schlimmsten Fall brennt es.','Kühlwasser fehlt, Brandgeruch. Mit der FIN bei BMW nachfragen.']]},
{t:x=>x.m(/^(bmw|mini)/)&&x.d&&x.l==2&&(x.j>=2013||x.v>=2010&&/^(150|190)$/.test(x.ps)),n:'B47',st:'K',m:[5,5.5],q:['bmw'],s:[['AGR-Kühler, Rückruf','hoch','BMW hat Diesel bis etwa 2017 zurückgerufen. Der Kühler kann undicht werden, im schlimmsten Fall brennt es.','Kühlwasser fehlt, Brandgeruch. Mit der FIN bei BMW fragen, ob der Rückruf erledigt ist.'],WS.adb]},
{t:x=>x.m(/^bmw/)&&x.d&&x.l==2,n:'M47',st:'K',s:[['Drallklappen','mittel','Kleine Klappen im Ansaugrohr können brechen und in den Motor fallen.','Beim Kauf fragen, ob sie entfernt oder erneuert sind.'],['Turbolader','mittel','Verstopfte Kurbelgehäuse-Entlüftung kostet oft den Turbo.','Blauer Rauch, Pfeifen, Leistung fehlt.']]},
{t:x=>x.m(/^bmw/)&&x.d&&x.l==3&&(x.v>=2015||x.j>=2016)&&!/^(245|258|299|306|313|381)$/.test(x.ps),n:'B57',st:'K',m:[6.5,6.5],q:['bmw'],s:[WS.agr]},
{t:x=>x.m(/^bmw/)&&x.d&&x.l>=2.5&&x.l<=3,n:'Reihensechszylinder',st:'K',s:[WS.agr,['Steuerkette','mittel','Beim N57 (2008 bis 2015) sitzt die Kette auf der Getriebeseite. Bei hoher Laufleistung hinhören.','Rasseln nach dem Kaltstart.']]},
{t:x=>x.m(/^(bmw|mini)/)&&!x.d&&!x.e&&x.l==1.5,n:'B38',st:'K',m:[4.25,4.25],q:['bmw']},
{t:x=>x.m(/^bmw/)&&x.B&&x.l==1.6&&x.j>=2011,n:'N13',st:'K',m:[4.25,4.25],q:['bmw']},
{t:x=>x.m(/^mini/)&&x.B&&x.l==1.6,n:'N12, N14, N16 und N18',st:'K',s:[['Kettenspanner','hoch','Vor allem beim Cooper S bis 2010 (N14) gibt der Spanner nach.','Rasseln nach dem Kaltstart.'],WS.oel,['Thermostat und Wasserpumpe','mittel','Kunststoffteile werden undicht.','Kühlwasser fehlt, Flecken unter dem Auto.']]},
{t:x=>x.m(/^bmw/)&&x.B&&x.l==2&&(x.i(/-e(46|6\d|8[17]|9\d)/)||x.j<2011),n:'N42, N43 oder N46',st:'K',s:[['Steuerkette','mittel','Kette und Führung verschleißen mit den Kilometern.','Rasseln nach dem Kaltstart.'],['Ventilschaftdichtungen und Ölverbrauch','mittel','Mit dem Alter werden Dichtungen hart.','Blauer Rauch nach dem Leerlauf an der Ampel.']]},
{t:x=>x.m(/^(bmw|mini)/)&&!x.d&&!x.e&&x.l==2&&(x.v>=2015||x.ez>=2016||/^(178|192|224|252)$/.test(x.ps)||x.m(/^mini/)),n:'B48',st:'K',m:[5.25,5.25],q:['bmw']},
{t:x=>x.m(/^bmw/)&&!x.d&&!x.e&&x.l==2,n:x=>x.ez||x.b<=2015||/^(218|245)$/.test(x.ps)?'N20':'N20, ab etwa 2015 B48',st:'K',m:x=>x.ez||x.b<=2015||/^(218|245)$/.test(x.ps)?[5,5]:[5,5.25],q:['bmw'],s:[['Führung der Steuerkette','hoch','Beim N20 bis etwa Anfang 2015 kann die Führung aus Kunststoff brechen.','Heulen oder Rasseln, das mit der Drehzahl steigt. Kunststoffteile in der Ölwanne.']]},
{t:x=>x.m(/^bmw/)&&!x.d&&!x.e&&x.l==3&&(x.v>=2015||x.N(/(^|\D)[1-4]40i/)&&x.b>=2015)&&!x.N(/35i/),n:'B58',st:'K',m:[6.5,6.5],q:['bmw']},
{t:x=>x.m(/^bmw/)&&x.B&&x.l>=2.2&&x.l<=3,n:'Reihensechszylinder',st:'K',s:[['Elektrische Wasserpumpe','mittel','Fällt oft ohne Vorwarnung aus, meist ab 100.000 km. Thermostat gleich mitwechseln.','Temperaturwarnung, Notlauf. Sofort anhalten.'],['Undichte Dichtungen','mittel','Ventildeckel und Ölfiltergehäuse schwitzen mit dem Alter.','Ölgeruch bei warmem Motor, Flecken.']]},
{t:x=>x.m(/^(bmw|mini)/)&&!x.e&&x.kr,n:'',st:'K'},
// Mercedes
{t:x=>x.m(/^mercedes/)&&x.d&&x.i(/\b(a|b|cla|gla)[ -]|mercedes-(a|b|cla|gla)/)&&x.N(/1[68]0/)&&x.ps<=116&&x.j<=2019&&x.j>=2012,n:'OM607 / OM608 (1,5 Liter von Renault)',st:'R',o:[['MB 226.51, 229.51 oder 229.52','5W-30',0,0,'Der 1,5-Liter-Diesel stammt von Renault.']],q:['mb'],s:[WS.agr,WS.dpf]},
{t:x=>x.m(/^mercedes/)&&x.d&&x.cc!=2685&&!x.i(/vito|sprinter|viano|v-klasse|citan|t-klasse|eqt/)&&(x.cc==2987||x.N(/\b(280|300|320|350)\b.*(CDI|BlueTEC|d\b)/i)&&x.ps>=190&&x.ps<=265&&!x.h&&!x.N(/300 d/)&&x.j<=2017),n:'OM642, V6',st:'K',m:[8,8.5],q:['mbm'],s:[['Undichter Ölkühler','hoch','Die Dichtungen sitzen tief zwischen den Zylindern. Das Teil ist billig, die Arbeit teuer.','Öl läuft hinten am Motor herunter, Ölgeruch.'],['Klappen im Ansaugrohr','mittel','Der Stellmotor fällt oft aus, weil Öl darauf tropft.','Notlauf, Motorlampe.'],WS.agr]},
{t:x=>x.m(/^mercedes/)&&x.d&&!x.i(/vito|sprinter|viano|v-klasse|citan|t-klasse|eqt/)&&x.N(/\b(180|200|220|250|300)\b/)&&x.j>=2009&&x.j<=2018&&!/^(150|160|190|194|195|197|245|265)$/.test(x.ps)&&!(x.i(/205/)&&x.ps<=136),n:'OM651',st:'K',m:x=>x.i(/glc/)?0:[6.5,6.5],mh:x=>x.i(/glc/)?'Autodoc nennt 7,5 bis 8,0 l, andere 6,5 l. Das ist zu ungenau, schau ins Handbuch.':'',q:['mbp','mbm'],s:[['Injektoren','mittel','Bei frühen Motoren (bis etwa 2011) fielen Injektoren reihenweise aus.','Ruckeln, Notlauf, schlechter Start.'],['Steuerkette','mittel','Sitzt auf der Getriebeseite. Bei frühen Motoren hinhören.','Rasseln nach dem Kaltstart.'],WS.adb]},
{t:x=>x.m(/^mercedes/)&&x.d&&!x.i(/vito|sprinter|viano|v-klasse|citan|t-klasse|eqt/)&&x.N(/\b(180|200|220|250|300)\b/)&&x.j>=2016&&!(x.i(/205/)&&x.ps<=136),n:'OM654',st:'K',m:[6.5,6.5],q:['mbp'],s:[WS.adb,WS.dpf]},
{t:x=>x.m(/^mercedes/)&&x.B&&x.N(/Kompressor|CGI/)&&x.j>=2002&&x.j<=2014&&x.N(/\b(160|180|200|230|250)\b/),n:'M271',st:'K',m:[5.5,6],q:['mbm'],s:[['Steuerkette und Nockenwellenversteller','hoch','Kette längt sich, die Räder der Versteller verschleißen. Besonders bis etwa 2010.','Rasseln nach dem Kaltstart, Motorlampe.']]},
{t:x=>x.m(/^mercedes/)&&x.B&&x.N(/\b(230|280|300|350|450|500|550)\b/)&&x.j>=2004&&x.j<=2008,n:'M272 / M273',st:'K',s:[['Rad der Ausgleichswelle','hoch','Bei Motoren bis etwa 2006/2007 verschleißen Zahnräder im Motor. Die Reparatur ist sehr teuer.','Motorlampe mit Fehlern zur Nockenwelle. Vor dem Kauf die Motornummer prüfen lassen.']]},
{t:x=>x.m(/^mercedes/)&&!x.e&&x.kr&&!x.i(/citan|t-klasse/),n:'',st:x=>x.N(/\b\d* ?(180 d)\b/)&&x.ps<=116?'':'K',s:x=>x.d?[WS.dpf,WS.adb]:[]},
// Ford
{t:x=>x.m(/^ford/)&&x.B&&!x.h&&x.l==1&&x.N(/EcoBoost/),n:'1.0 EcoBoost',st:'N',m:[4.5,4.6],q:['ford'],sb:'Die Motoren mit 48-Volt-Hybrid ab etwa 2020 haben eine Kette für die Nockenwellen.',s:[WS.nass,['Kühlwasserschlauch','hoch','Bei den ersten Baujahren (bis etwa 2013) kann ein kleiner Schlauch platzen. Dafür gab es eine Aktion von Ford.','Kühlwasser fehlt, Temperaturwarnung. Sofort anhalten.']]},
{t:x=>x.m(/^ford/)&&x.h&&x.l==1&&x.N(/EcoBoost/),n:'1.0 EcoBoost Hybrid',st:'',m:[4.5,4.6],q:['ford'],sb:'Je nach Baujahr Zahnriemen im Öl oder Kette. Mit der FIN bei Ford fragen.',s:[WS.nass]},
{t:x=>x.m(/^ford/)&&x.B&&x.l==1.5&&x.N(/EcoBoost/)&&(x.v>=2018||x.i(/fiesta|puma|focus-4|kuga-3/)),n:'1.5 EcoBoost, drei Zylinder',st:'N',m:[4.75,4.75],q:['ford'],s:[WS.nass]},
{t:x=>x.m(/^ford/)&&x.B&&x.l==1.5&&x.N(/EcoBoost/),n:'1.5 EcoBoost, vier Zylinder',st:'R',m:[4.05,4.05],q:['ford']},
{t:x=>x.m(/^ford/)&&x.B&&x.l==1.6&&x.N(/EcoBoost/),n:'1.6 EcoBoost',st:'R',m:[4.05,4.05],q:['ford'],s:[['Überhitzung, Rückruf','hoch','Fehlt Kühlwasser, kann der Zylinderkopf reißen. Ford hat viele Autos zurückgerufen.','Kühlwasser sinkt, Temperaturwarnung. Mit der FIN bei Ford fragen, ob der Rückruf erledigt ist.']]},
{t:x=>x.m(/^ford/)&&x.d&&x.l==2&&x.N(/EcoBlue/),n:'2.0 EcoBlue',st:'N',m:[6.4,6.4],q:['ford'],s:[WS.nass,WS.adb]},
{t:x=>x.m(/^ford/)&&x.d&&x.l==1.5&&x.N(/EcoBlue/),n:'1.5 EcoBlue',st:'',m:[3.83,3.83],q:['ford'],o:OE.fordE,s:[WS.agr,WS.adb]},
{t:x=>x.m(/^ford/)&&x.d&&x.l==1.5&&x.N(/TDCi/),n:'1.5 TDCi (von PSA)',st:'R',m:[3.85,3.85],q:['ford'],o:OE.fordD.slice(1).map(o=>[o[0],o[1],0,0,o[4]]),s:[WS.agr,WS.dpf]},
{t:x=>x.m(/^ford/)&&x.d&&x.l==1.6,n:'1.6 TDCi (von PSA)',st:'R',m:x=>/^(90|109)$/.test(x.ps)&&x.v<2011?[3.8,3.8]:0,q:['ford'],s:[['Turbolader und Ölschlamm','hoch','Undichte Injektoren lassen Ruß ins Öl. Dann bekommt der Turbo zu wenig Öl.','Pfeifen, Leistung fehlt, Rußspuren an den Injektoren. Öl jedes Jahr wechseln.'],WS.dpf]},
{t:x=>x.m(/^ford/)&&x.d&&x.l==2,n:'2.0 TDCi (von PSA)',st:'R',m:x=>x.i(/focus-2|c-max-1/)?[5.5,5.5]:x.i(/focus/)?[5.65,5.65]:[5.65,6.1],q:['ford'],s:[WS.agr,WS.dpf]},
{t:x=>x.m(/^ford/)&&x.d&&x.l==1.8,n:'1.8 TDCi',st:'',m:[5.6,5.6],q:['ford']},
{t:x=>x.m(/^ford/)&&x.B&&x.l==1.6,n:'1.6 Benziner',st:'R',m:x=>x.ps==85||x.ps>=117?[4.6,4.6]:[4.05,4.1],q:['ford']},
{t:x=>x.m(/^ford/)&&x.B&&x.l==1.8,n:'1.8 Benziner',st:'K',m:[4.3,4.3],q:['ford']},
// Stellantis (Peugeot, Citroën, DS und neue Opel, Fiat, Jeep)
{t:x=>x.i(/\b(107|108)\b|citroen-c1/)&&x.B&&x.l==1,n:'1KR-FE (von Toyota)',st:'K',m:[3.1,3.3],q:['toy']},
{t:x=>wPSA(x)&&x.h&&x.l==1.2,n:'1.2 Hybrid',st:'K',m:[3.5,3.5],q:['psa'],o:OE.psaHY},
{t:x=>x.m(/^opel/)&&!x.d&&!x.e&&x.l==1.2&&x.N(/Turbo/)&&x.i(/astra-k/),n:'1.2 Turbo von Opel',st:'',o:[['Opel OV0401547','0W-20',0,0,'Der Dreizylinder im Astra K ab 2019 ist nicht der PureTech.']],q:['opel']},
{t:x=>wPSA(x)&&x.B&&(x.l==1.2||x.l==1&&x.v>=2012),n:'PureTech',st:'N',m:[3.25,3.5],q:['psa','opel'],o:OE.psaPT,sb:'Seit etwa 2023 gibt es den Motor auch mit Kette. Was deiner hat, sagt die Werkstatt anhand der FIN.',s:[['Zahnriemen im Ölbad','hoch','Der Riemen löst sich auf, wenn Öl oder Abstand nicht stimmen. Abrieb verstopft dann das Ölsieb. Der Hersteller hat Abstände verkürzt und die Garantie für viele Autos verlängert.','Warnung zum Öldruck, harter Bremstritt, Risse im Riemen (durch den Öleinfüllstutzen zu sehen).'],WS.oel]},
{t:x=>wPSA(x)&&x.h&&!x.d&&x.l==1.6,n:'EP6 mit Elektromotor',st:'K',m:[4.25,4.3],q:['opel'],o:OE.psaPH},
{t:x=>wPSA(x)&&x.B&&x.l==1.6&&x.N(/THP|PureTech|VTi/),n:'EP6',st:'K',m:[4.25,4.25],q:['psa'],o:OE.psaTH,s:[['Steuerkette und Spanner','hoch','Vor allem bei Motoren bis etwa 2012 längt sich die Kette.','Rasseln nach dem Kaltstart, Motorlampe.'],WS.oel,['Hochdruckpumpe','mittel','Beim THP fällt die Benzinpumpe am Motor aus.','Schlechter Start, Leistung fehlt.']]},
{t:x=>wPSA(x)&&x.d&&x.l==1.5,n:'DV5',st:'R',m:[3.75,4],q:['opel','psb'],o:OE.psa15,s:[['Kette zwischen den Nockenwellen','hoch','Neben dem Zahnriemen gibt es eine dünne Kette. Sie kann sich längen und reißen. Neuere Motoren haben eine breitere.','Rasseln oben am Motor nach dem Kaltstart.'],WS.adb]},
{t:x=>wPSA(x)&&x.d&&x.l==1.6,n:'DV6',st:'R',m:[3.75,3.75],q:['psb'],s:x=>[['Turbolader und Ölschlamm','hoch','Undichte Injektoren lassen Ruß ins Öl. Dann bekommt der Turbo zu wenig Öl. Vor allem bei Motoren bis etwa 2010.','Pfeifen, Leistung fehlt, Rußspuren an den Injektoren. Öl jedes Jahr wechseln.'],...(x.j>=2014?[WS.adb]:[WS.dpf])]},
{t:x=>wPSA(x)&&x.d&&x.l==2,n:'DW10',st:'R',m:x=>x.N(/Blue|Diesel|D-4D/)?0:[5.25,5.25],q:['psb'],o:x=>x.N(/Blue|Diesel|D-4D/)?OE.psa15:0,s:x=>x.N(/Blue/)?[WS.adb,WS.dpf]:[WS.agr,WS.dpf]},
{t:x=>(wPSA(x)||x.i(/fiat-ducato/))&&x.d&&x.l==2.2&&x.j>=2019&&x.i(/boxer|jumper|movano|ducato|proace-max/),n:'2,2-Liter-Diesel',st:'R',m:[6,6.6],mv:1,q:['opel'],s:[WS.adb]},
{t:x=>wPSA(x)&&x.d&&x.l==1.4,n:'DV4',st:'R'},
{t:x=>wPSA(x)&&x.B&&(x.l==1.4||x.l==1.6)&&x.N(/16V|1\.4$/),n:'',st:'R'},
// Opel (GM)
{t:x=>x.m(/^opel/)&&x.d&&wREN(x),n:'von Renault',st:'K',s:[WS.agr,WS.dpf]},
{t:x=>x.m(/^opel/)&&x.B&&x.l==1&&x.N(/Turbo/),n:'1.0 Turbo',st:'K',m:[4,4],q:['opel']},
{t:x=>x.m(/^opel/)&&x.B&&x.l==1&&!x.i(/agila-b/),n:'1.0 Dreizylinder',st:'K',m:x=>x.i(/karl|adam/)?0:[3,3],q:['opel'],s:x=>x.i(/karl|adam/)?[]:[WS.kette]},
{t:x=>x.m(/^opel/)&&x.B&&(x.l==1.2||x.l==1.4)&&!x.N(/Turbo/)&&!x.i(/agila-b/),n:'Ecotec',st:'K',m:[3.5,4],q:['opel'],s:[WS.kette]},
{t:x=>x.m(/^opel/)&&x.B&&x.l==1.4,n:'1.4 Turbo',st:'K',m:[4,4],q:['opel'],s:[['Ventildeckel mit Entlüftung','mittel','Eine Membran im Deckel reißt. Dann zieht der Motor falsche Luft.','Zischen am Ventildeckel, unruhiger Leerlauf, Ölverbrauch.'],['Wasserpumpe','mittel','Wird gern undicht.','Kühlwasser fehlt, Spuren an der Riemenseite.']]},
{t:x=>x.m(/^opel/)&&x.B&&x.l==1.5,n:'1.5 Turbo',st:'K',m:[4,4],q:['opel']},
{t:x=>x.m(/^opel/)&&x.B&&x.l==1.6&&x.N(/Turbo/)&&x.v>=2012,n:'1.6 SIDI Turbo',st:'K',m:[5.5,5.5],q:['opel']},
{t:x=>x.m(/^opel/)&&x.B&&(x.l==1.6||x.l==1.8),n:'Ecotec',st:'R',m:[4.5,4.5],q:['opel']},
{t:x=>x.m(/^opel/)&&x.B&&x.l==2&&x.v<2008,n:'2.0 Turbo',st:'R',m:[4.25,5],q:['opel']},
{t:x=>x.m(/^opel/)&&x.B&&x.l==2,n:'2.0 SIDI Turbo',st:'K',m:x=>x.v>=2020?0:[4.7,6],q:['opel']},
{t:x=>x.m(/^(opel|fiat|chevrolet|suzuki|alfa romeo|lancia|chrysler)/)&&x.d&&x.l==1.3,n:'1.3 MultiJet / CDTI',st:'K',m:[3.2,3.5],q:['opel'],s:[['Steuerkette','mittel','Bei zu seltenen Ölwechseln längt sich die Kette.','Rasseln nach dem Kaltstart. Öl jedes Jahr wechseln.'],WS.dpf]},
{t:x=>x.m(/^opel/)&&x.d&&x.l==1.6,n:'1.6 CDTI',st:'K',m:[4.5,5],q:['opel'],s:[['Steuerkette hinten','hoch','Die Kette sitzt auf der Getriebeseite. Bei einem Teil der Motoren längt sie sich früh.','Rasseln nach dem Kaltstart.'],WS.adb]},
{t:x=>x.m(/^(opel|chevrolet)/)&&x.d&&x.l==1.7,n:'1.7 CDTI (von Isuzu)',st:'R',m:[5,5.4],q:['opel'],s:[WS.agr,WS.dpf]},
{t:x=>x.m(/^opel/)&&x.d&&x.l==2&&x.j<2015&&!x.i(/antara/),n:'2.0 CDTI',st:'R',m:[4.5,4.5],q:['opel'],s:[['Dichtring am Ölsieb','hoch','Ein kleiner Gummiring in der Ölwanne wird hart. Die Pumpe saugt dann Luft statt Öl, das kann den Motor kosten.','Öldrucklampe geht nach dem Start spät aus. Sofort prüfen lassen, das Teil kostet wenig.'],WS.agr]},
{t:x=>x.m(/^opel/)&&x.d&&x.l==2&&!x.i(/antara/),n:'2.0 CDTI ab 2014',st:'R',m:[4.5,5.25],q:['opel'],s:[WS.agr,WS.adb]},
// Renault, Dacia, Nissan
{t:x=>x.m(/^smart/)&&x.B&&x.j>=2014,n:'von Renault',st:'K'},
{t:x=>wREN(x)&&x.B&&x.l==.9,n:'0.9 TCe',st:'K',m:[4.1,4.1],q:['dac']},
{t:x=>wREN(x)&&x.B&&x.l==1&&x.N(/SCe/),n:'1.0 SCe',st:'K',m:[3,3],q:['dac']},
{t:x=>wREN(x)&&x.B&&x.l==1,n:'1.0 Turbo',st:'K'},
{t:x=>wREN(x)&&x.B&&x.l==1.2&&(x.N(/16V/)||x.ps<113&&(x.cc==1149||x.v<2010)),n:'1.2 16V',st:'R'},
{t:x=>wREN(x)&&x.B&&x.l==1.2&&(x.v>=2021||x.ez>=2023),n:'1.2 Dreizylinder',st:'K'},
{t:x=>wREN(x)&&x.B&&x.l==1.2,n:'1.2 TCe',st:'K',m:[4.6,4.6],q:['ren'],s:[['Hoher Ölverbrauch','hoch','Motoren von etwa 2012 bis 2016 verbrauchen teils so viel Öl, dass ein Motorschaden droht.','Ölstand sinkt schnell, Rasseln der Kette. Alle 1.000 km nachsehen und aufschreiben.']]},
{t:x=>wREN(x)&&x.B&&x.l==1.3,n:'1.3 TCe',st:'K',m:[5.5,5.5],q:['ren']},
{t:x=>wREN(x)&&x.B&&x.l==1.6&&x.N(/16V/),n:'1.6 16V',st:'R'},
{t:x=>wREN(x)&&x.d&&x.l==1.5,n:'K9K',st:'R',m:x=>x.j>=2018?0:[4.4,4.5],q:['ren','dac'],s:x=>[...(x.j<2012?[['Pleuellager','hoch','Bei den Motoren bis etwa 2010 verschleißen die Lager der Pleuel, oft nach zu langen Ölabständen.','Klopfen von unten, Metall im Ölfilter. Öl jedes Jahr wechseln.']]:[]),WS.agr,WS.dpf]},
{t:x=>wREN(x)&&x.d&&(x.l==1.6||x.l==1.7||x.l==2||x.l==2.3),n:x=>({1.6:'R9M',1.7:'R9N',2:'M9R',2.3:'M9T'})[x.l],st:'K',s:[WS.agr,WS.dpf]},
{t:x=>wREN(x)&&x.d&&x.l==1.9,n:'F9Q',st:'R',s:[['Turbolader','mittel','Fällt oft nach zu langen Ölabständen aus.','Pfeifen, blauer Rauch, Leistung fehlt.'],WS.agr]},
// Toyota und Lexus
{t:x=>x.m(/^(toyota|lexus)/)&&!x.d&&!x.e&&x.l==1,n:'1KR-FE',st:'K',m:[3.1,3.3],q:['toy']},
{t:x=>x.m(/^toyota/)&&x.B&&x.l==1.3&&x.j>=2009,n:'1NR-FE',st:'K',m:[3.4,3.4],q:['toy']},
{t:x=>x.m(/^toyota/)&&x.d&&x.l==1.4,n:'1ND-TV',st:'K',m:[3.9,3.9],q:['toy']},
{t:x=>x.m(/^toyota/)&&x.B&&x.l==1.6&&x.v>=2006,n:'1ZR',st:'K',m:[4.2,4.2],q:['toy']},
{t:x=>x.m(/^(toyota|lexus)/)&&x.h&&x.l==1.8||x.i(/suzuki-swace/),n:'2ZR-FXE Hybrid',st:'K',m:[4.2,4.2],q:['toy'],s:x=>[...(x.j<2016?[['Zylinderkopfdichtung und AGR','mittel','Bei hohen Laufleistungen setzt sich der AGR-Kühler zu. Danach kann die Kopfdichtung leiden.','Ruckeln nach dem Kaltstart, Kühlwasser sinkt.']]:[]),['Lüfterfilter der Hybridbatterie','mittel','Das Sieb am Lufteinlass neben oder unter der Rückbank setzt sich mit Staub zu. Dann wird die Batterie zu heiß.','Warnung zum Hybridsystem, lauter Lüfter hinten. Einmal im Jahr absaugen.']]},
{t:x=>x.m(/^(toyota|lexus)/)&&x.d&&x.cc==2231,n:'2AD',st:'K',s:[['Zylinderkopfdichtung und Ölverbrauch','hoch','Bei Motoren von etwa 2005 bis 2009 frisst sich die Dichtfläche ein. Toyota hat viele auf Kulanz ersetzt.','Kühlwasser sinkt, Schaum im Ausgleichsbehälter, weißer Rauch.']]},
{t:x=>x.m(/^(toyota|lexus)/)&&!x.d&&!x.e&&x.kr&&x.j>=2004,n:'',st:'K',s:x=>x.h?[['Lüfterfilter der Hybridbatterie','mittel','Das Sieb am Lufteinlass der Batterie setzt sich mit Staub zu.','Warnung zum Hybridsystem, lauter Lüfter hinten. Einmal im Jahr absaugen.']]:[]},
// Hyundai und Kia
{t:x=>x.m(/^(hyundai|kia)/)&&x.B&&x.l==1&&x.N(/T-GDI/i),n:'Kappa 1.0 T-GDI',st:'K',m:[3.6,3.8],q:['hyu','i20']},
{t:x=>x.m(/^(hyundai|kia)/)&&x.d&&x.l==1.6,n:x=>x.j>=2018?'Smartstream':'U2',st:x=>x.j>=2018?'':'K',m:x=>x.j>=2018?[4.4,4.4]:[5.3,5.3],q:['hyu'],s:[WS.dpf]},
{t:x=>x.m(/^(hyundai|kia)/)&&x.d&&x.l==1.1,n:'U2, drei Zylinder',st:'K',m:[3.5,3.5],q:['i20'],s:[WS.dpf]},
{t:x=>x.m(/^(hyundai|kia)/)&&x.h&&x.l==1.6&&x.N(/ GDI|^1\.6 Plug/)&&!x.N(/T-GDI/i),n:'Kappa 1.6 GDI Hybrid',st:'K',m:[3.8,3.8],q:['hyu']},
{t:x=>x.m(/^(hyundai|kia)/)&&x.d&&(x.l==1.4||x.l==1.7||x.l==2.2),n:'',st:'K',s:[WS.dpf]},
{t:x=>x.m(/^(hyundai|kia)/)&&x.B&&x.j>=2012,n:'',st:'K'},
// Mazda, Honda, Subaru, Volvo, Land Rover, Jaguar, Porsche, Fiat
{t:x=>x.m(/^mazda/)&&x.B&&x.l==2&&x.N(/Skyactiv-G/),n:'Skyactiv-G',st:'K',m:[4.2,4.2],q:['tab']},
{t:x=>x.m(/^mazda/)&&x.d&&x.l==2.2,n:x=>x.N(/Skyactiv/)?'Skyactiv-D':'MZR-CD',st:'K',s:[['Öl wird dünner und steigt','hoch','Beim Reinigen des Partikelfilters gelangt Diesel ins Öl. Steigt der Stand über die obere Marke, muss das Öl raus.','Ölstand steigt statt zu sinken. Alle 1.000 km nachsehen.'],['Rußablagerungen','mittel','Einlass und AGR setzen sich zu, vor allem auf Kurzstrecke.','Leistung fehlt, unruhiger Lauf, Motorlampe.']]},
{t:x=>x.m(/^mazda/)&&x.N(/Skyactiv/i)&&!x.e,n:'Skyactiv',st:'K',s:x=>x.d?[WS.dpf]:[]},
{t:x=>x.m(/^honda/)&&x.B&&x.l==1&&x.N(/VTEC/),n:'1.0 VTEC Turbo',st:'N',s:[WS.nass]},
{t:x=>x.m(/^honda/)&&x.B&&x.l==1.5&&x.N(/Turbo/),n:'1.5 VTEC Turbo',st:'K',s:[['Benzin im Öl','mittel','Bei viel Kurzstrecke und Kälte kann sich Benzin im Öl sammeln.','Ölstand steigt, Öl riecht nach Benzin. Öl öfter wechseln.']]},
{t:x=>x.m(/^honda/)&&!x.e&&x.kr,n:'',st:'K'},
{t:x=>x.m(/^subaru/)&&x.d&&x.l==2,n:'Boxer-Diesel',st:'K',s:[['Kurbelwelle','hoch','Bei Motoren bis etwa 2012 kann die Kurbelwelle brechen.','Kaum Vorzeichen. Beim Kauf nach Motor-Arbeiten fragen.'],WS.dpf]},
{t:x=>x.m(/^volvo/)&&!x.e&&x.kr&&x.j>=2015&&!(x.cc>2100),n:'Drive-E',st:'R',s:x=>x.d?[WS.agr,WS.adb]:x.j<=2017?[WS.oel]:[]},
{t:x=>x.m(/^volvo/)&&x.kr&&!x.e&&(x.cc==2400||x.cc==2497||x.cc==2521),n:'Fünfzylinder',st:'R',s:x=>x.d?[['Drallklappen','mittel','Das Gestänge am Ansaugrohr springt ab oder klemmt.','Motorlampe, Leistung fehlt.'],WS.dpf]:[]},
{t:x=>x.m(/^(land rover|jaguar)/)&&x.d&&(/TDV6|SDV6|TD6/.test(x.n)||x.N(/3\.0 V6 D/)),n:'3.0 V6',st:'R',s:[['Kurbelwellenlager','hoch','Die Lager der Kurbelwelle können versagen, die Welle kann brechen. Das kostet meist den Motor.','Klopfen von unten, Öldruck-Warnung, Metall im Ölfilter. Bei Öldruck-Warnung sofort anhalten.'],['Zwei Zahnriemen','mittel','Vorn für die Nockenwellen, hinten für die Dieselpumpe. Beide zusammen wechseln.','Kein Vorzeichen, nur der Termin zählt.']]},
{t:x=>x.m(/^(land rover|jaguar)/)&&x.d&&x.j>=2015&&!x.i(/defender|sport-3|x-type/)&&x.N(/TD4|SD4|eD4|D1\d\d|D200|2[05]d|2\.0/),n:'Ingenium 2,0 Liter',st:'K',s:[['Steuerkette und dünnes Öl','hoch','Bei Motoren bis etwa 2019 gelangt Diesel ins Öl. Das verkürzt das Leben von Kette und Lagern.','Rasseln nach dem Kaltstart, Anzeige zum Ölwechsel kommt früh. Öl jedes Jahr wechseln.'],WS.adb]},
{t:x=>x.m(/^(land rover|jaguar)/)&&x.B&&x.N(/5\.0|3\.0 V6 S|Si6/),n:'AJ-V8 / V6',st:'K',s:[['Kettenspanner','hoch','Vor allem beim 5.0 V8 bis etwa 2012 verschleißen Spanner und Führungen.','Rasseln nach dem Kaltstart.'],['Wasserpumpe und Kunststoffrohre','mittel','Werden mit dem Alter undicht.','Kühlwasser fehlt, süßlicher Geruch.']]},
{t:x=>x.m(/^(fiat|alfa romeo|jeep|lancia|chrysler)/)&&x.B&&x.l==.9,n:'TwinAir',st:'K',s:[WS.oel]},
{t:x=>x.m(/^(fiat|alfa romeo|jeep|lancia|suzuki|opel)/)&&x.d&&(x.l==1.6||x.l==2||x.l==1.9),n:'MultiJet',st:'R',s:[WS.agr,WS.dpf]},
{t:x=>x.m(/^(fiat|alfa romeo|jeep|lancia)/)&&x.B&&(x.l==1.2||x.l==1.4),n:'FIRE',st:'R',s:x=>x.N(/MultiAir/)?[['MultiAir-Einheit','mittel','Die Ventilsteuerung arbeitet mit Motoröl. Verstopft ihr kleines Sieb, fällt sie aus.','Läuft unrund, Motorlampe. Öl pünktlich wechseln, Sieb mit erneuern.']]:[]},
{t:x=>x.m(/^(nissan|infiniti|suzuki|mitsubishi|subaru)/)&&!x.d&&!x.e&&x.kr&&x.j>=2012&&!x.i(/wrx/),n:'',st:'K'}];

// Eigenheiten ganzer Modelle, mit Quellen
const MODW=[
{t:x=>x.i(/tiguan-(2|allspace)|\bad1\b|\bbw2\b/),n:'Tiguan 2',q:[['gebrauchtwagenberater.de','https://gebrauchtwagenberater.de/vw-tiguan-mk2-probleme/'],['au7o.io','https://au7o.io/de/known-issues/volkswagen-tiguan']],l:[
['DSG: Ruckeln und Mechatronik','mittel','Das Doppelkupplungsgetriebe kann beim Anfahren ruckeln. Regelmäßiger Ölwechsel hilft: beim 1.4 TSI (6 Gänge) alle 60.000 km, beim 1.5 TSI (7 Gänge) alle 120.000 km. Beim 2.0 TDI hängt es vom Getriebe ab.','Ruckeln beim Anfahren und Rangieren, Getriebemeldung im Display.'],
['Panoramadach undicht oder laut','mittel','Verstopfte Abläufe lassen Wasser in den Innenraum. Das Dach kann auch knarzen.','Feuchte Fußmatten, Geruch, Knarzen auf schlechter Straße.'],
['Fahrwerk und Bremsscheiben','mittel','Achsaufhängung und Bremsscheiben fallen bei der HU öfter auf.','Poltern über Bodenwellen, Rillen oder Rostrand an der Scheibe.']],r:'Panoramadach (gebaut bis Juli 2018), Frontairbag (bis September 2018), Anhängerkupplung (2015 bis 2018), Dachspoiler der R-Line (2015 bis 2019), 1.5 TSI mit Schaltgetriebe (Mai und Juni 2019), Bremspedal (2020), Radlager (2021), Motorabdeckung (2020 bis 2022) und Hybrid-Batterie (bis 2022).'},
{t:x=>x.i(/ibiza-(kj|5)|\bkj1?\b/),n:'Ibiza 5',q:[['carwiki.de','https://carwiki.de/seat-ibiza-probleme/']],l:[
['Bremsscheiben und Licht bei der HU','mittel','Bei der HU fallen beim Ibiza oft Bremsscheiben, Abblendlicht und Gummis an den Lenkgelenken auf.','Rillen oder Rostrand an der Scheibe, ungleiches Licht an der Wand.']]}];
// Schwächen nach Antrieb, für alle Autos
const WALL={E:[['Bremsscheiben rosten','mittel','Beim Rekuperieren arbeitet die Bremse wenig. Ohne Nutzung rosten die Scheiben, vor allem hinten.','Rost auf der Scheibe, Schleifen, ungleiche Bremswerte bei der HU. Ab und zu kräftig bremsen.'],['12-Volt-Batterie','mittel','Auch ein Elektroauto hat eine kleine Batterie. Ist sie leer, geht nichts mehr.','Viele Warnmeldungen auf einmal, Auto lässt sich nicht öffnen.'],['Reifen','mittel','Elektroautos sind schwer und ziehen stark. Reifen halten kürzer.','Profil an der Antriebsachse alle 10.000 km messen.']],
H:[['Bremsscheiben rosten','mittel','Die Bremse arbeitet wenig, weil der Elektromotor mitbremst.','Rost auf der Scheibe, Schleifen. Ab und zu kräftig bremsen.'],['12-Volt-Batterie','mittel','Auch ein Hybrid braucht die kleine Batterie zum Aufwachen.','Viele Warnmeldungen auf einmal, startet nicht.']]};

// Transporter haben oft mehr Öl als der gleiche Motor im Pkw, deshalb dort keine Menge
const wVan=x=>x.i(/transporter|multivan|caravelle|california|crafter|amarok|touareg|transit|tourneo-custom|ranger|expert|jumpy|traveller|citroen-spacetourer|vivaro|zafira-life|proace-(?!city)|trafic|master|scudo|ulysse|sprinter|vito|viano|v-klasse|man-tge|hiace/)&&!x.i(/connect/)||x.m(/^vw/)&&x.i(/-t[567]\b|(^| )t[567]( |$)/);
// Zum Weiterlesen, je Motorfamilie
const WLES=F=>{const b='https://gebrauchtwagenberater.de/';return/^EA211/.test(F.n)?['Mehr zum EA211',b+'vw-ea211-probleme/']:/^EA288/.test(F.n)?['Mehr zum EA288',b+'vw-ea288-probleme/']:F.n=='Pumpe-Düse'&&F.x.l==1.9?['Mehr zum 1.9 TDI',b+'probleme-schwachstellen-beim-1-9-tdi-ea188/']:null};
// Zugang für die App
const wFam=(c,e)=>{const x=wx(c,e),f=x.kr&&!x.e?MFAM.find(y=>{try{return y.t(x)}catch(_){return 0}}):null,z=k=>typeof f?.[k]=='function'?f[k](x):f?.[k];return{x,n:z('n')||'',st:z('st')||'',m:!f?.mv&&wVan(x)?null:z('m')||null,mh:z('mh')||'',s:z('s')||[],sb:f?.sb||'',o:f?.pd?/^(68|90|110)$/.test(x.ps)&&x.l==1.9?OE.vwVP:OE.vwPD:z('o')||null,q:f?.q||[],ea:f?.ea}};
const lText=m=>m?m[0]==m[1]?nf(m[0],2).replace(/(,\d*?)0+$/,'$1').replace(/,$/,'')+' l':`${nf(m[0],2).replace(/(,\d*?)0+$/,'$1').replace(/,$/,'')} bis ${nf(m[1],2).replace(/(,\d*?)0+$/,'$1').replace(/,$/,'')} l`:'';
// Motoröl zu einem Motor: {o Sorten, m Menge, r Richtwert, q Quellen}
function wMotoroel(c,e){const F=wFam(c,e),x=F.x;if(x.e||!x.kr)return null;if(c.typ=='L405')return null;const g=wOel(x),lo=x.ez||x.v||0,hi=x.ez||x.b||9999,o=(F.o||g.o).filter(y=>(!y[3]||y[3]>=lo)&&(!y[2]||y[2]<=hi)).map(([f,v,a,b,h])=>({f,v,h,j:x.ez?'':a>lo&&b&&b<hi?`${a} bis ${b}`:a>lo?`ab ${a}`:b&&b<hi?`bis ${b}`:''}));
 return{F,x,o:o.length?o:[{f:'Norm im Handbuch nachsehen',v:'–',h:'',j:''}],m:F.m,mh:F.mh,r:!F.o&&!!g.r,q:[...new Set([...(F.m||F.o?F.q:[]),...g.q])].map(k=>WQ[k])}}
// Ohne gewählten Motor: alle Motoren des Modells, gleiche Angaben zusammengefasst
function wAlle(c){const k=katalog(c),j=c.ez?+c.ez.slice(0,4):0,L=(k&&MOTOREN[k.id]||[]).filter(e=>e[2]!='E'&&(!j||(!e[3]||j>=e[3])&&(!e[4]||j<=e[4]))),G=new Map;
 for(const e of L){const w=wMotoroel(c,e);if(!w)continue;const s=JSON.stringify([w.o,w.m]);if(!G.has(s))G.set(s,{w,l:new Map});const M=G.get(s).l;M.set(e[0],[...(M.get(e[0])||[]),e[1]])}
 return[...G.values()].map(({w,l})=>({w,t:[...l].map(([n,p])=>`${n} (${[...new Set(p)].join(', ')} PS)`).join(' · ')}))}
// Ölmenge fürs Rechnen: eigener Wert zuerst, sonst die belegte Menge, wenn sie eindeutig ist
const wMenge=c=>c.oelL||(()=>{const m=c.motor&&wFam(c).m;return m&&m[1]-m[0]<=.3?(m[0]+m[1])/2:null})();
const wKurz=c=>{if(c.kraft=='Elektro')return'Kühlmittel, Bremse';if(!c.motor)return'Passend zum Motor';const w=wMotoroel(c);return w?`${w.o[0].v.split(' ')[0]}${w.m?' · '+lText(w.m):''}`:'Passend zum Motor'};
// Zahnriemen oder Kette für den Wartungsplaner
const ST={R:'Zahnriemen',K:'Steuerkette',N:'Zahnriemen im Ölbad'};
function wRiemen(c){if(!c.motor||c.typ=='L405')return{};const F=wFam(c);if(!F.st&&!F.sb)return{};const m=esc(c.motor);
 return F.st=='K'?{n:'Steuerkette',p:1,w:0,b:`Der ${m} hat eine Kette statt Zahnriemen. Einen festen Wechsel gibt es meist nicht. Rasselt es in den ersten Sekunden nach dem Kaltstart, lass sie bald prüfen.`}
 :F.st=='R'?{n:'Zahnriemen',b:`Der ${m} hat einen Zahnriemen. Lass dir den Abstand für deine FIN nennen und trag ihn im Wartungsplaner ein. Wasserpumpe und Spannrollen gleich mitwechseln. Reißt der Riemen, ist der Motor meist kaputt.${F.sb?' '+F.sb:''}`}
 :{n:F.st?'Zahnriemen im Ölbad':'Zahnriemen oder Steuerkette',b:`${F.st?`Beim ${m} läuft der Riemen im Motoröl. Nur Öl mit der richtigen Freigabe nehmen und den Ölwechsel nie überziehen. Lass dir den Abstand für deine FIN nennen, er wurde teils verkürzt.`:''} ${F.sb}`.trim()}}
// Übrige Flüssigkeiten
function wRest(c){const x=wx(c),mb=x.m(/^mercedes/),vg=wVG(x),fi=x.m(/^(fiat|alfa romeo|abarth|lancia)/),j=x.j,R=[],L=c.typ=='L405';
 if(!L)R.push({a:'kuehl',n:'Kühlmittel',f:vg?'G12evo (VW TL 774 L)':mb?'Mittel aus der Mercedes-Liste 320.1':fi?'Fiat 9.55523':'Norm im Handbuch',b:vg?'Nachfolger von G13 und G12++. Halb Konzentrat, halb destilliertes Wasser reicht bis etwa −35 °C.':'Nicht nach der Farbe kaufen, nur die Norm zählt. Falsch gemischt kann es verklumpen. Halb Konzentrat, halb destilliertes Wasser reicht meist bis etwa −35 °C.',x:'Deckel nie bei heißem Motor öffnen.',r:!vg&&!mb,q:vg?['vw']:mb?['mb']:fi?['opel']:[]});
 if(!L)R.push({a:'brems',n:'Bremsflüssigkeit',f:vg?'DOT 4 nach VW 501 14':mb?'DOT 4 nach MB 331.0':fi?'DOT 4 nach Fiat 9.55597':x.m(/^(toyota|lexus|honda|subaru|suzuki|mitsubishi|nissan|infiniti|daihatsu|mazda)/)?'DOT 3 oder DOT 4':'DOT 4',b:'Die Sorte steht auf dem Deckel des Behälters. Alle zwei Jahre wechseln. Nur aus frisch geöffneten Flaschen nachfüllen.',x:'Nie DOT 5 nehmen. Greift Lack an, Spritzer sofort mit Wasser abspülen.',r:!vg&&!mb&&!fi&&!x.m(/^opel/),q:vg?['vw']:mb?['mb']:fi||x.m(/^opel/)?['opel']:[]});
 const ad=FLUESS.find(f=>f.k=='adblue');if(ad&&(!ad.nur||ad.nur(c)))R.push({a:'sonst',n:'AdBlue',f:'ISO 22241',b:'Gibt es an vielen Zapfsäulen, dort ist es am günstigsten. Hält nur etwa ein Jahr und friert bei −11 °C.',x:'Nie in den Dieseltank füllen. Ist es passiert: Motor nicht starten, abschleppen lassen.'});
 if(!L)R.push(x.e?{a:'getr',n:'Getriebeöl',f:'Norm im Handbuch',b:'Auch der Elektromotor hat ein kleines Getriebe mit Öl. Viele Hersteller planen keinen festen Wechsel.',r:1}:{a:'getr',n:'Getriebeöl',f:'Nur das vom Hersteller genannte Öl',b:`${vg?'DSG mit Kupplung im Öl: je nach Getriebe alle 60.000 oder 120.000 km. ':''}Automatik: üblich sind 80.000 bis 100.000 km oder 6 bis 8 Jahre. Schaltgetriebe: oft kein fester Wechsel, bei hohen Laufleistungen trotzdem sinnvoll.`,x:'Automatiköl ist nie allgemein austauschbar. Das falsche kann das Getriebe zerstören.',r:1});
 if(j)R.push({a:'sonst',n:'Kältemittel der Klimaanlage',f:j>=2017?'R1234yf':j<=2010?'R134a':'R134a oder R1234yf',b:`${j>=2017?'Seit 2017 ist es für neue Pkw in der EU Pflicht. Das Füllen ist deutlich teurer als beim alten Mittel.':j<=2010?'Das alte Mittel. Nachfüllen darf nur ein Betrieb mit Schein.':'In dieser Zeit gab es beide.'} Sorte und Menge stehen auf einem Aufkleber im Motorraum.`});
 return R.map(y=>({...y,q:(y.q||[]).map(k=>WQ[k])}))}
// Schwächen zum Auto: Modell, Motor, Antrieb
function wSchwach(c){const x=wx(c),F=c.motor?wFam(c):{s:[],st:''},M=MODW.find(m=>m.t(x)),s=[...F.s];if(F.ea&&x.j>=2009)s.unshift(['Software-Update nach dem Abgasskandal','mittel','Diesel vom Typ EA189 brauchten ein Update. Ohne den Nachweis kann es Ärger bei HU und Zulassung geben.','In den Papieren nach der Bestätigung suchen oder mit der FIN bei der Marke fragen.']);
 return{x,F,M,s,a:WALL[x.e?'E':x.h?'H':'']||[]}}
