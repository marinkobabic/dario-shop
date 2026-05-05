import React, { useState, useEffect, useCallback } from "react";
import { fetchCatalog } from "../lib/catalogApi";
import { imageSrc } from "../lib/imageSrc";
import { Btn, FImg, Kick, Lightbox as LB, Logo, ProductCard as PC, Swirl } from "../components/shop/ShopUi";

var DARK={bg:"#0F0F0D",sur:"#181714",sur2:"#1E1C18",txt:"#EDE8DC",txt2:"#BFB9AD",mid:"#8A8478",muted:"#5C564E",brd:"#272420",terra:"#C0501F",nav:"rgba(15,15,13,.94)"};
var LIGHT={bg:"#FFFFFF",sur:"#F8F6F1",sur2:"#F2EFE9",txt:"#0E0E0C",txt2:"#2C2B27",mid:"#706E67",muted:"#9C9A93",brd:"#DDD9CE",terra:"#B5451A",nav:"rgba(255,255,255,.95)"};

var LANGS={
EN:{
  nav:["Shop","Atelier","Contact"],
  tick:"Handcrafted by Biljana Andjelkovic  *  Worldwide shipping  *  14-22 hours per piece  *  Unique Pieces  *  Croatia  *  Un filo alla volta  *  ",
  heroSub:"Each B.bags piece is crocheted by Biljana Andjelkovic in Croatia. Fourteen to twenty-two hours. One stitch after another.",
  cta:["Enter the shop ->","Our story"],
  introQ:"Small batches, unique pieces pieces - and a second life for vintage clasps found at antique markets along the Croatian coast.",
  meta:[["Made to order","5-14 day lead time"],["Materials","Cotton cord, silk, brass"],["Ships from","Croatia, worldwide"]],
  featH:"The things we love most.",
  atelierH:"The atelier is a small room with tall windows.",
  atelierB:"Inside - a 1923 Singer, spools of cord in three dozen colours, vintage clasps, and a window onto an overgrown courtyard in Croatia.",
  readStory:"Read the story ->",
  swirlH:"We begin every piece at the centre.",
  swirlB:"The flap is crocheted in concentric circles from a single stitch. Three hours. Leaves a subtle raised swirl you will find yourself tracing.",
  newH:"Latest drops",
  vals:[
    ["By a single pair of hands","No workshops. Each bag carries the signature of Biljana Andjelkovic."],
    ["Slow on purpose","A rushed stitch is a stitch undone six months from now."],
    ["Unique Bag - truly unique","Each piece is one of a kind. Once sold, it is gone. We never make the same bag twice."],
    ["Heirloom in mind","We design for the ten-year photograph, not the one-day story."]
  ],
  shopH:"The collection.",
  shopDesc:"Every piece made to order by Biljana Andjelkovic. Each ships with a handwritten note.",
  colLbl:"Colour",
  cf:{all:"All",neutral:"Neutrals",brown:"Browns",black:"Black",blue:"Blues",green:"Green",burgundy:"Burgundy",gold:"Gold"},
  cof:{all:"All",Everyday:"Everyday",Occasion:"Occasion",Evening:"Evening",Signature:"Signature"},
  newTag:"New",
  noMatch:"No pieces match.",
  craft:"hours of craft",
  addBasket:"Add to basket ->",
  shipNote:"Made to order  *  Ships 5-14 days  *  Free shipping over EUR 250",
  alsoIn:"Also in",
  tapView:"Tap to view",
  acc:[
    ["Materials & details",null],
    ["Care","Spot-clean with damp cloth and neutral soap. Store filled with tissue paper."],
    ["Shipping & returns","DHL or UPS from Croatia. Free shipping over EUR 250. Custom orders are final sale."],
    ["Heritage","Hand-signed, dated and numbered by Biljana Andjelkovic on a brass plate inside. Comes with a personal handwritten note."]
  ],
  relH:"You may also love",
  aRoomH:"A room, a Singer, a pair of hands.",
  story:[
    "B.bags began as a hobby in Croatia - one bag, then two, then a commission from a friend-of-a-friend who saw it at a dinner in Zagreb.",
    "The 1923 Singer was inherited. It still runs. Every lining is finished on it.",
    "Biljana works in small batches and refuses to grow quickly. A bag that takes twenty hours cannot be made in two.",
    "Each unique bag leaves the atelier signed, dated, numbered, with a handwritten note. We know where every one of them lives."
  ],
  procH:"Four days, sometimes five.",
  proc:[
    ["Day 01","Materials","Cord chosen by hand. Colour matched against samples on the wall."],
    ["Day 02","The swirl","Signature flap begun from the centre, spiralling outward. Three hours."],
    ["Day 03","The body","Bag crocheted in one continuous piece. Hardware installed."],
    ["Day 04","Finishing","Lining sewn on the Singer. Signature plate. A personal note. A box."]
  ],
  matH:"Nothing made in a hurry.",
  mat:[
    ["Cotton cord","From specialist mills. Dyed in small lots - no two are exactly alike."],
    ["Silks & linings","Satin from leftover stock at weaving houses - fabric that would otherwise be discarded."],
    ["Hardware","Solid brass push-locks. Evening frames are vintage, sourced one-of-one at antique markets."]
  ],
  commH:"Commission a unique bag of your own.",
  commB:"Biljana makes a small number of bespoke pieces each year. Choose your cord, lining, or bring your own heirloom hardware.",
  commCta:"Begin a commission ->",
  corrH:"Write to the atelier.",
  corrB:"For bespoke orders, press enquiries, or simply to say hello - Biljana answers every letter personally within 48 hours.",
  flds:["Name","Email","Subject","Message"],
  subjs:["Bespoke commission","General enquiry","Press / editorial","Stockist / wholesale","Repair or care"],
  selPh:"Select...",
  msgPh:"Tell us what you have in mind...",
  sendBtn:"Send letter ->",
  cInfo:[
    ["The atelier","By appointment only","Visitors on Thursdays by arrangement."],
    ["Write","hello@bbags.atelier","Biljana replies to every letter."],
    ["Instagram","@b_bags_atelje","New unikats posted first to the feed."],
    ["Bespoke","From EUR 395","4-8 weeks. Include inspiration and heirloom details."]
  ],
  sent:"Thank you.",
  sentB:"Your letter has reached the atelier. Biljana replies personally within 48 hours.",
  basket:"Your basket",selections:"Selections",
  emptyB:"A quiet basket.",nothingYet:"Nothing here yet.",
  sub:"Subtotal",ship:"Shipping",compl:"Complimentary",
  freeNote:"Free shipping over EUR 250. Ships in 5-14 days.",
  coBtn:"Checkout ->",
  coS:["Contact","Shipping","Payment"],
  coH:["A few details","Where shall it travel?","Almost yours"],
  co1:[["Email","email","you@example.com"],["Full name","text",""],["Phone (optional)","tel",""]],
  co2:[["Address","text",""],["City","text",""],["Postcode","text",""],["Country","text","Croatia"]],
  co3:[["Card number","text",""],["Expires","text","MM/YY"],["CVC","text",""]],
  contShip:"Continue to shipping ->",cont:"Continue ->",back:"<- Back",place:"Place order",
  stripe:"Demo checkout - click to simulate a completed order.",
  received:"Order received",grazie:"Thank you very much.",
  orderB:"Your unique bag enters the atelier schedule. A handwritten note from Biljana is on its way.",
  contBrowse:"Continue browsing",
  oLbl:"Your order",total:"Total",
  ftLinks:[["All pieces","shop"],["Our story","about"],["Bespoke","contact"]],
  ftCare:["Shipping","Returns","Care guide"],
  ftCopy:"2025 B.bags  *  Biljana Andjelkovic  *  All pieces handmade in Croatia."
},
DE:{
  nav:["Shop","Atelier","Kontakt"],
  tick:"Handgefertigt von Biljana Andjelkovic  *  Weltweiter Versand  *  14-22 Stunden pro Stuck  *  Unique Pieces  *  Kroatien  *  Un filo alla volta  *  ",
  heroSub:"Jede B.bags-Tasche wird von Biljana Andjelkovic in Kroatien gehakelt. Vierzehn bis zweiundzwanzig Stunden. Ein Stich nach dem anderen.",
  cta:["In den Shop ->","Unsere Geschichte"],
  introQ:"Kleine Auflagen, Unique Pieces - und ein zweites Leben fur Vintage-Verschlusse von kroatischen Antikmarkten.",
  meta:[["Auf Bestellung","5-14 Tage"],["Materialien","Kordel, Seide, Messing"],["Versand aus","Kroatien, weltweit"]],
  featH:"Die Stucke, die wir am meisten lieben.",
  atelierH:"Das Atelier ist ein kleines Zimmer mit hohen Fenstern.",
  atelierB:"Darin - eine Singer von 1923, Garnspulen in Dutzenden Farben, Vintage-Verschlusse und ein Fenster zu einem verwilderten Hof.",
  readStory:"Geschichte lesen ->",
  swirlH:"Jedes Stuck beginnt in der Mitte.",
  swirlB:"Die Klappe wird in konzentrischen Kreisen gehakelt. Drei Stunden Handarbeit.",
  newH:"Neueste Stucke",
  vals:[
    ["Von einem einzigen Paar Handen","Kein Outsourcing. Jede Tasche tragt die Unterschrift von Biljana Andjelkovic."],
    ["Bewusst langsam","Ein gehetzter Stich ist in sechs Monaten wieder aufgetrennt."],
    ["Unique Bag - wirklich einzigartig","Einmal verkauft, ist es weg. Dieselbe Tasche fertigen wir nie zweimal."],
    ["Erbstuck im Sinn","Wir gestalten fur das Zehnjahresfoto."]
  ],
  shopH:"Die Kollektion.",
  shopDesc:"Jedes Stuck auf Bestellung von Biljana Andjelkovic. Mit handgeschriebener Notiz.",
  colLbl:"Farbe",
  cf:{all:"Alle",neutral:"Neutrale",brown:"Braun",black:"Schwarz",blue:"Blau",green:"Grun",burgundy:"Burgund",gold:"Gold"},
  cof:{all:"Alle",Everyday:"Alltag",Occasion:"Anlass",Evening:"Abend",Signature:"Signature"},
  newTag:"Neu",
  noMatch:"Keine passenden Stucke.",
  craft:"Stunden Handarbeit",
  addBasket:"In den Warenkorb ->",
  shipNote:"Auf Bestellung  *  5-14 Tage  *  Kostenlos ab EUR 250",
  alsoIn:"Auch in",
  tapView:"Tippen zum Vergrossern",
  acc:[
    ["Materialien & Details",null],
    ["Pflege","Mit feuchtem Tuch und mildem Seifenwasser reinigen."],
    ["Versand & Ruckgabe","DHL oder UPS aus Kroatien. Kostenloser Versand ab EUR 250."],
    ["Herkunft","Von Biljana Andjelkovic handgesigniert, datiert und nummeriert. Mit personlicher Notiz."]
  ],
  relH:"Das konnte Ihnen gefallen",
  aRoomH:"Ein Zimmer, eine Singer, ein Paar Hande.",
  story:[
    "B.bags begann als Hobby in Kroatien - eine Tasche, dann zwei, dann ein Auftrag von einer Bekannten.",
    "Die Singer von 1923 ist ein Erbstuck. Sie lauft noch. Jedes Innenfutter wird darauf vernaht.",
    "Biljana arbeitet in kleinen Auflagen und wachst bewusst langsam.",
    "Jedes Unique Bag verlasst das Atelier signiert, datiert, nummeriert, mit einer personlichen Notiz."
  ],
  procH:"Vier Tage, manchmal funf.",
  proc:[
    ["Tag 01","Materialien","Kordel wird von Hand ausgewahlt."],
    ["Tag 02","Die Spirale","Von der Mitte nach aussen hakeln. Drei Stunden."],
    ["Tag 03","Korper","In einem Stuck gehakelt. Beschlage montiert."],
    ["Tag 04","Fertigstellung","Futter auf der Singer. Signaturplatte. Personliche Notiz. Schachtel."]
  ],
  matH:"Nichts in Eile gemacht.",
  mat:[
    ["Baumwollkordel","In kleinen Chargen gefarbt - keine zwei sind exakt gleich."],
    ["Seide & Futter","Seidensatin aus Restbestanden von Webereien."],
    ["Beschlage","Messing-Verschlusse. Abendtaschen-Rahmen vintage, ein Stuck nach dem anderen."]
  ],
  commH:"Bestellen Sie Ihr eigenes Unique Bag.",
  commB:"Biljana fertigt jedes Jahr eine kleine Anzahl von Massanfertigungen.",
  commCta:"Auftrag starten ->",
  corrH:"Schreiben Sie ans Atelier.",
  corrB:"Fur Massanfertigungen oder einfach ein Hallo - Biljana antwortet innerhalb von 48 Stunden.",
  flds:["Name","E-Mail","Betreff","Nachricht"],
  subjs:["Massanfertigung","Allgemeine Anfrage","Presse","Handler","Reparatur"],
  selPh:"Wahlen...",msgPh:"Was haben Sie im Sinn...",sendBtn:"Brief senden ->",
  cInfo:[
    ["Atelier","Nur nach Vereinbarung","Donnerstags nach Absprache."],
    ["Schreiben","hello@bbags.atelier","Biljana antwortet auf jeden Brief."],
    ["Instagram","@b_bags_atelje","Neue Unique Pieces zuerst im Feed."],
    ["Massanfertigung","Ab EUR 395","4-8 Wochen."]
  ],
  sent:"Danke.",
  sentB:"Ihr Brief hat das Atelier erreicht. Biljana antwortet personlich innerhalb von 48 Stunden.",
  basket:"Ihr Warenkorb",selections:"Auswahl",
  emptyB:"Leerer Warenkorb.",nothingYet:"Noch nichts hier.",
  sub:"Zwischensumme",ship:"Versand",compl:"Kostenlos",
  freeNote:"Kostenloser Versand ab EUR 250. Lieferung 5-14 Tage.",
  coBtn:"Zur Kasse ->",
  coS:["Kontakt","Versand","Zahlung"],
  coH:["Ihre Daten","Wohin?","Fast Ihres"],
  co1:[["E-Mail","email","sie@beispiel.de"],["Name","text",""],["Telefon","tel",""]],
  co2:[["Adresse","text",""],["Stadt","text",""],["PLZ","text",""],["Land","text","Kroatien"]],
  co3:[["Kartennummer","text",""],["Lauft ab","text","MM/JJ"],["CVC","text",""]],
  contShip:"Weiter zum Versand ->",cont:"Weiter ->",back:"<- Zuruck",place:"Bestellung aufgeben",
  stripe:"Demo-Kasse - klicken zum Simulieren.",
  received:"Bestellung eingegangen",grazie:"Vielen Dank.",
  orderB:"Ihr Unique Bag tritt in den Atelierplan ein. Eine personliche Notiz von Biljana ist unterwegs.",
  contBrowse:"Weiter stobern",
  oLbl:"Ihre Bestellung",total:"Gesamt",
  ftLinks:[["Alle Stucke","shop"],["Unsere Geschichte","about"],["Massanfertigung","contact"]],
  ftCare:["Versand","Ruckgabe","Pflegeguide"],
  ftCopy:"2025 B.bags  *  Biljana Andjelkovic  *  Handgefertigt in Kroatien."
},
HR:{
  nav:["Trgovina","Atelje","Kontakt"],
  tick:"Rucna izrada Biljane Andjelkovic  *  Dostava diljem svijeta  *  14-22 sata po komadu  *  Unikati  *  Hrvatska  *  Un filo alla volta  *  ",
  heroSub:"Svaka B.bags torba rucno je kukicana od Biljane Andjelkovic u Hrvatskoj. Cetrnest do dvadeset i dva sata. Bod po bod.",
  cta:["Udi u trgovinu ->","Nasa prica"],
  introQ:"Male serije, unikati - i drugi zivot za vintage kopce s antiknih trznica duz jadranske obale.",
  meta:[["Izrada po naruddzbi","5-14 dana"],["Materijali","Pamucna uzica, svila, mesing"],["Dostava iz","Hrvatske, diljem svijeta"]],
  featH:"Stvari koje najvise volimo.",
  atelierH:"Atelje je mala soba s visokim prozorima.",
  atelierB:"U njoj - Singerica iz 1923., kalemovi uzice, staklenka s vintage kopcama i prozor prema zaraslom dvorisu.",
  readStory:"Procitaj pricu ->",
  swirlH:"Svaki komad pocinjemo od sredine.",
  swirlB:"Zaklopac se izraduje kukicanjem u koncentricnim krugovima od jednog boda. Tri sata.",
  newH:"Najnoviji komadi",
  vals:[
    ["Jedan par ruku","Bez vanjskih suradnika. Svaka torba nosi potpis Biljane Andjelkovic."],
    ["Namjerno sporo","Zurni bod se rasplete za sest mjeseci."],
    ["Unique Bag - zaista jedinstven","Jednom prodan, otisao je zauvijek. Iste torbe ne izradujemo dva puta."],
    ["Namijenjen nasljedu","Dizajniramo za fotografiju za deset godina."]
  ],
  shopH:"Kolekcija.",
  shopDesc:"Svaki komad izraduje Biljana Andjelkovic po narudzbi. Uz svaki dolazi rukom pisana biljeska.",
  colLbl:"Boja",
  cf:{all:"Sve",neutral:"Neutralne",brown:"Smedze",black:"Crna",blue:"Plave",green:"Zelena",burgundy:"Bordo",gold:"Zlatna"},
  cof:{all:"Sve",Everyday:"Svakodnevna",Occasion:"Prigodna",Evening:"Vecernja",Signature:"Signature"},
  newTag:"Novo",
  noMatch:"Nema odgovarajucih komada.",
  craft:"sati rucnog rada",
  addBasket:"Dodaj u kosaricu ->",
  shipNote:"Izrada po narudzbi  *  5-14 dana  *  Besplatno iznad EUR 250",
  alsoIn:"Dostupno i u",
  tapView:"Dodirni za prikaz",
  acc:[
    ["Materijali i detalji",null],
    ["Njega","Cisti vlaznom krpom i blagim sapunom."],
    ["Dostava i povrat","DHL ili UPS iz Hrvatske. Besplatna dostava iznad EUR 250."],
    ["Nasljedje","Biljana Andjelkovic rucno potpisuje, datira i numerira svaki komad. S osobnom biljeskom."]
  ],
  relH:"Mozda ce ti se i ovo svidjeti",
  aRoomH:"Soba, Singerica, jedan par ruku.",
  story:[
    "B.bags je poceo kao hobi u Hrvatskoj - jedna torba, pa dvije, pa narudzba od poznanice koja ju je vidjela na veceri u Zagrebu.",
    "Singerica iz 1923. naslijedjena je. Jos uvijek radi. Svaka postava siva se na njoj.",
    "Biljana radi u malim serijama i svjesno odbija brz rast.",
    "Svaki unique bag odlazi potpisan, datiran, numeriran, s rukom pisanom biljeskom Biljane."
  ],
  procH:"Cetiri dana, ponekad pet.",
  proc:[
    ["Dan 01","Materijali","Uzica se bira rukom. Boja se uskladjuje prema uzorcima na zidu."],
    ["Dan 02","Spirala","Zaklopac od sredine prema van. Tri sata kukicanja."],
    ["Dan 03","Tijelo","Torba u jednom komadu. Okovi montirani."],
    ["Dan 04","Zavrsna obrada","Postava na Singeru. Potpis ploca. Biljeska od Biljane. Kutija."]
  ],
  matH:"Nista napravljeno na brzinu.",
  mat:[
    ["Pamucna uzica","Bojena u malim serijama - ni dvije serije nisu iste."],
    ["Svila i postave","Svileni saten iz ostataka tkaonica."],
    ["Okovi","Mjedene brave. Okviri za vecernje torbice vintage, jedan po jedan."]
  ],
  commH:"Naruci vlastiti unique bag.",
  commB:"Biljana svake godine izraduje mali broj komada po mjeri.",
  commCta:"Pokreni narudzbu ->",
  corrH:"Pisi ateljeu.",
  corrB:"Za narudzbe po mjeri ili jednostavno pozdrav - Biljana osobno odgovara unutar 48 sati.",
  flds:["Ime","E-mail","Tema","Poruka"],
  subjs:["Unique Bag po narudzbi","Opci upit","Tisak","Distributer","Popravak"],
  selPh:"Odaberi...",msgPh:"Sto imate na umu...",sendBtn:"Posalji pismo ->",
  cInfo:[
    ["Atelje","Samo uz dogovor","Cetvrtkom uz najavu."],
    ["Pisi","hello@bbags.atelier","Biljana odgovara na svako pismo."],
    ["Instagram","@b_bags_atelje","Novi unikati prvo na feedu."],
    ["Po narudzbi","Od EUR 395","4-8 tjedana."]
  ],
  sent:"Hvala.",
  sentB:"Tvoje pismo je stiglo u atelje. Biljana odgovara osobno unutar 48 sati.",
  basket:"Tvoja kosarica",selections:"Odabir",
  emptyB:"Prazna kosarica.",nothingYet:"Jos nista ovdje.",
  sub:"Meduzbroj",ship:"Dostava",compl:"Besplatno",
  freeNote:"Besplatna dostava iznad EUR 250. 5-14 dana.",
  coBtn:"Na blagajnu ->",
  coS:["Kontakt","Dostava","Placanje"],
  coH:["Tvoji podaci","Kamo putuje?","Gotovo tvoje"],
  co1:[["E-mail","email","vi@primjer.hr"],["Puno ime","text",""],["Telefon","tel",""]],
  co2:[["Adresa","text",""],["Grad","text",""],["Postanski broj","text",""],["Drzava","text","Hrvatska"]],
  co3:[["Broj kartice","text",""],["Vrijedi do","text","MM/GG"],["CVC","text",""]],
  contShip:"Nastavi na dostavu ->",cont:"Nastavi ->",back:"<- Natrag",place:"Naruci",
  stripe:"Demo-blagajna - klikni za simulaciju.",
  received:"Narudzba zaprimljena",grazie:"Hvala lijepa.",
  orderB:"Tvoj unique bag ulazi u raspored ateljea. Rukom pisana biljeska Biljane je na putu.",
  contBrowse:"Nastavi pregledavati",
  oLbl:"Tvoja narudzba",total:"Ukupno",
  ftLinks:[["Svi komadi","shop"],["Nasa prica","about"],["Po narudzbi","contact"]],
  ftCare:["Dostava","Povrat","Njega"],
  ftCopy:"2025 B.bags  *  Biljana Andjelkovic  *  Rucna izrada u Hrvatskoj."
}};

var PRODUCTS=[
  {id:"circolo-sand",  n:"Il Circolo", v:"Sand",          col:"Everyday", price:245,imgs:["circolo-sand","sand2"],   hex:"#C9A882",h:16,tags:["new","crossbody","neutral"],feat:true,
   desc:"A quiet everyday piece built on the signature swirl flap. Hand-crocheted in sand cotton cord, closed with a brass push-lock and finished with a beaded wood and leather tassel.",
   mat:"Cotton cord  *  Brass push-lock  *  Cotton twill lining  *  Beaded leather tassel  *  Adjustable jacquard guitar strap"},
  {id:"circolo-cognac",n:"Il Circolo", v:"Cognac",         col:"Everyday", price:245,imgs:["circolo-cognac","cognac2"],hex:"#9A5A30",h:16,tags:["crossbody","warm","brown"],feat:true,
   desc:"The Circolo in deep autumn cognac with a polished gold chain drape and a beaded butterfly charm.",
   mat:"Cotton cord  *  Gold-tone push-lock and curb chain  *  Cotton lining  *  Beaded tassel charm  *  Adjustable jacquard strap"},
  {id:"festa-emerald", n:"La Festa",   v:"Emerald",        col:"Occasion", price:295,imgs:["festa-emerald","emerald2"],hex:"#1F4A3A",h:22,tags:["occasion","statement","green"],feat:true,
   desc:"Emerald rope shaped into generous volumes tied through with flowing red silk ribbons. Inside - a lining the colour of Tuscan sunflowers.",
   mat:"Heavy emerald cotton rope  *  Red silk satin ribbons  *  Sunflower-yellow lining  *  Gold-tone hardware  *  Rhinestone butterfly charm"},
  {id:"festa-nero",    n:"La Festa",   v:"Nero and Fuchsia",col:"Occasion",price:295,imgs:["festa-nero","nero2"],     hex:"#141212",h:22,tags:["occasion","statement","black"],
   desc:"La Festa in deep night with flashes of fuchsia. Scattered black sequins catch candlelight.",
   mat:"Black rope with scattered sequins  *  Fuchsia silk satin ribbons  *  Gunmetal hardware and curb chain"},
  {id:"notte",         n:"La Notte",  v:"Black Sequin",    col:"Evening",  price:325,imgs:["notte","notte2"],         hex:"#0A0A0A",h:20,tags:["evening","black","statement"],feat:true,
   desc:"The atelier's purest evening bag. Beneath each sequin a single stitch - placed, not glued. The gunmetal chain drapes softly across the flap.",
   mat:"Sequin-scattered black cord  *  Gunmetal push-lock  *  Gunmetal curb chain  *  Black satin lining  *  Geometric jacquard crossbody strap"},
  {id:"luna-bone",     n:"La Luna",   v:"Bone",            col:"Everyday", price:275,imgs:["luna-bone","bone2"],      hex:"#DDD2BC",h:18,tags:["new","tote","neutral"],feat:true,
   desc:"A study in cream. Three shades of undyed cotton cord for gentle dimension. Spacious and structured enough to hold its shape for years.",
   mat:"Raw cotton cord in three tonal shades  *  Ivory lining  *  Gold push-lock  *  Rope handles  *  Adjustable jacquard strap"},
  {id:"luna-burgundy", n:"La Luna",   v:"Burgundy",        col:"Everyday", price:265,imgs:["luna-burgundy","burg2"],  hex:"#6C2A38",h:18,tags:["tote","warm","burgundy"],
   desc:"Luna in the shade of a northern Italian red - somewhere between barolo and dried rose.",
   mat:"Burgundy cotton cord  *  Silver push-lock  *  Rhinestone butterfly charm  *  Cotton lining"},
  {id:"marina-sky",    n:"La Marina", v:"Sky Blue",        col:"Signature",price:285,imgs:["marina-sky","sky2"],      hex:"#A5BCD1",h:20,tags:["signature","blue","statement"],feat:true,
   desc:"The Marina reveals a flash of electric blue silk within its cutout silhouette - a detail borrowed from couture.",
   mat:"Sky-blue cord with lurex thread  *  Royal-blue silk satin lining  *  Silver push-lock  *  Woven check crossbody strap"},
  {id:"marina-navy",   n:"La Marina", v:"Navy and Ivory",  col:"Signature",price:285,imgs:["marina-navy","navy2"],    hex:"#1B2740",h:20,tags:["signature","navy","blue"],
   desc:"The Marina in deep navy, trimmed in ivory, with a removable tropical silk scarf.",
   mat:"Midnight navy rope with ivory trim  *  Tropical printed silk scarf (removable)  *  Silver hardware"},
  {id:"torre-lurex",   n:"La Torre",  v:"Lurex Navy",      col:"Evening",  price:255,imgs:["torre","torre2"],         hex:"#1D2A3F",h:16,tags:["evening","navy","top-handle"],
   desc:"A top-handle piece for evenings that begin in a bar and end at a concert. Gold lurex woven into navy cord.",
   mat:"Navy cord with gold lurex thread  *  Beechwood top handles  *  Cotton lining  *  Brass nameplate"},
  {id:"eredita-oro",   n:"L Eredita", v:"Oro",             col:"Evening",  price:345,imgs:["eredita","gold2"],        hex:"#AE8F4E",h:24,tags:["evening","gold","one-of-a-kind"],feat:true,
   desc:"Gold crochet over a vintage filigree frame - each frame sourced one at a time, never duplicated.",
   mat:"Gold metallic crochet thread  *  Antique brass filigree frame (vintage-sourced)  *  Gold silk lining  *  Brass curb chain"},
  {id:"eredita-argento", n:"L'Eredita", v:"Argento",        col:"Evening",  price:335, imgs:["eredita-argento-1","eredita-argento-1"], hex:"#C0C0C8", h:22, tags:["evening","statement","silver"], feat:false, desc:"The Eredita in pure silver lurex cord. Antique silver frame and diamante-set handle.", mat:"Silver lurex cord  *  Antique silver frame  *  Rhinestone handle  *  Curb chain strap"},
  {id:"eredita-bronzo",  n:"L'Eredita", v:"Bronzo",         col:"Evening",  price:335, imgs:["eredita-bronzo-1","eredita-bronzo-1"],   hex:"#A0845C", h:22, tags:["evening","statement","gold"],   feat:false, desc:"Champagne and bronze lurex. Faceted gunmetal ball clasp, silver curb chain.", mat:"Bronze lurex cord  *  Faceted gunmetal clasp  *  Silver curb chain  *  Silk lining"},
  {id:"eredita-bordeaux",n:"L'Eredita", v:"Bordeaux",       col:"Evening",  price:335, imgs:["eredita-bordeaux-1","eredita-bordeaux-1"],hex:"#5C1A2E", h:22, tags:["evening","statement","burgundy"],feat:false, desc:"Deep bordeaux lurex, silver rhinestone frame. The most dramatic in the Eredita family.", mat:"Bordeaux lurex cord  *  Crystal-set silver frame  *  Curb chain  *  Silk lining"},
  {id:"eredita-nera",    n:"L'Eredita", v:"Nera",           col:"Evening",  price:335, imgs:["eredita-nera-1","eredita-nera-1"],       hex:"#0A0A0A",  h:22, tags:["evening","statement","black"],  feat:false, desc:"Matte black crochet cord with antique brass frame. The quietest of the collection.", mat:"Black cotton cord  *  Antique brass frame and handle  *  Brass chain  *  Black lining"},
  {id:"eredita-bianca",  n:"L'Eredita", v:"Bianca",         col:"Evening",  price:335, imgs:["eredita-bianca-1","eredita-bianca-1"],   hex:"#F5F0E8",  h:22, tags:["evening","statement","neutral"],feat:false, desc:"Ivory cotton cord with silver frame, butterfly charm. Bridal-ready.", mat:"Ivory cotton cord  *  Silver frame  *  Butterfly charm  *  Curb chain"},
  {id:"la-foresta",      n:"La Foresta", v:"Verde",          col:"Everyday", price:285, imgs:["foresta-verde-1","foresta-verde-2"],    hex:"#2A5C42",  h:20, tags:["new","backpack","green"],       feat:true,  desc:"A deep forest green backpack in cotton rope. Convertible carry: hand, shoulder or back.", mat:"Dark teal cotton rope  *  Silver push-lock  *  Adjustable textile strap  *  Canvas lining"},
  {id:"marina-notte",    n:"La Marina",  v:"Notte",          col:"Everyday", price:275, imgs:["marina-navy-2-1","marina-navy-2-1"],    hex:"#1A1F2E",  h:19, tags:["shoulder","blue","new"],        feat:false, desc:"Midnight navy rope tote with swirl flap and rope handles. Simple, structured, everyday.", mat:"Dark navy cotton rope  *  Silver push-lock  *  Rope handles  *  Adjustable nylon strap"},
  {id:"luna-sabbia",     n:"La Luna",    v:"Sabbia",         col:"Everyday", price:265, imgs:["luna-sabbia-1","luna-sabbia-1"],        hex:"#D4C9A8",  h:18, tags:["new","shoulder","neutral"],     feat:false, desc:"Raw sand cord in the classic Luna circular silhouette, brand new with tags.", mat:"Raw sand cotton rope  *  Gold clasp  *  Rope handles  *  Charm detail"},
  {id:"luna-menta",      n:"La Luna",    v:"Menta e Rosa",   col:"Everyday", price:275, imgs:["luna-menta-1","luna-menta-1"],          hex:"#A8C5BB",  h:18, tags:["new","shoulder","green"],       feat:true,  desc:"Mint and blush in a two-tone swirl. The freshest colourway in the Luna family.", mat:"Mint and blush cotton rope  *  Silver push-lock  *  Monogram guitar strap"},
  {id:"luna-arancio",    n:"La Luna",    v:"Crema e Arancio",col:"Occasion", price:285, imgs:["luna-arancio-1","luna-arancio-1"],     hex:"#E8E0CC",  h:18, tags:["occasion","shoulder","neutral"],feat:false, desc:"Cream rope with a burst of orange silk ribbon. Inside, a matching tangerine lining.", mat:"Cream cotton rope  *  Orange silk ribbons  *  Tangerine lining  *  Silver push-lock"},
  {id:"marina-celeste",  n:"La Marina",  v:"Celeste",        col:"Everyday", price:275, imgs:["marina-celeste-1","marina-celeste-1"],  hex:"#9EC8CC",  h:19, tags:["new","shoulder","blue"],        feat:false, desc:"Pale sky blue with open swirl work. Photographed by a Vespa in Croatia.", mat:"Pale blue cotton rope  *  Gold hardware  *  Monogram jacquard strap"},
  {id:"luna-bordeaux-2", n:"La Luna",    v:"Bordeaux",       col:"Everyday", price:275, imgs:["luna-bordeaux-1","luna-bordeaux-1"],    hex:"#5C1A2E",  h:18, tags:["shoulder","burgundy"],         feat:false, desc:"A generous tote in deep bordeaux. Sculptural flap, rope handles, gold hardware.", mat:"Bordeaux cotton rope  *  Gold push-lock  *  Rope handles  *  Black leather strap"}];

function useW(){
  var w=useState(typeof window!="undefined"?window.innerWidth:1200);
  var width=w[0],setW=w[1];
  useEffect(function(){
    function h(){setW(window.innerWidth);}
    window.addEventListener("resize",h);
    return function(){window.removeEventListener("resize",h);};
  },[setW]);
  return {mob:width<700,tab:width<1024};
}

function euro(n){return "EUR "+n;}
var _prodOverride=null;
function setProductOverride(prods){_prodOverride=prods;}
function getProducts(){return _prodOverride||PRODUCTS;}
function byId(id){return getProducts().find(function(p){return p.id===id;});}

var GCSS="@import url('https://fonts.googleapis.com/css2?family=Playfair+Display"
+":ital,wght@0,400;0,500;1,400;1,500&family=Outfit:wght@300;400;500;600&display=swap');"
+"*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}"
+"html,body{overflow-x:hidden;}body{font-family:Outfit,system-ui,sans-serif;"
+"-webkit-font-smoothing:antialiased;}img{max-width:100%;display:block;}"
+"button,select,input,textarea{font-family:Outfit,sans-serif;}"
+".pf{font-family:'Playfair Display',Georgia,serif;}"
+"@keyframes spin{to{transform:rotate(360deg);}}"
+"@keyframes ticker{from{transform:translateX(0);}to{transform:translateX(-50%);}}"
+"@keyframes fadeUp{from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:translateY(0);}}"
+"@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}"
+"@keyframes scaleIn{from{opacity:0;transform:scale(.96);}to{opacity:1;transform:scale(1);}}"
+"details summary{list-style:none;cursor:pointer;}"
+"details summary::-webkit-details-marker{display:none;}"
+"::-webkit-scrollbar{width:3px;height:3px;}"
+"::-webkit-scrollbar-thumb{border-radius:3px;}"
+"button:active{transform:scale(.97);}";

function CartDrawer(props){
  var cart=props.cart;var onClose=props.onClose;var onQty=props.onQty;var onRem=props.onRem;var onCo=props.onCo;var C=props.C;var T=props.T;
  var tot=cart.reduce(function(s,i){var p=byId(i.id);return s+(p?p.price*i.qty:0);},0);
  return React.createElement(React.Fragment,null,
    React.createElement("div",{onClick:onClose,style:{position:"fixed",inset:0,background:"rgba(0,0,0,.5)",zIndex:60}}),
    React.createElement("aside",{style:{position:"fixed",top:0,right:0,height:"100%",width:"min(460px,100%)",background:C.sur,zIndex:70,display:"flex",flexDirection:"column",boxShadow:"0 4px 40px rgba(0,0,0,.3)"}},
      React.createElement("div",{style:{padding:"20px 24px",borderBottom:"1px solid "+C.brd,display:"flex",justifyContent:"space-between",alignItems:"center",flexShrink:0}},
        React.createElement("div",null,
          React.createElement("div",{style:{fontSize:10,letterSpacing:"0.2em",textTransform:"uppercase",color:C.muted,marginBottom:3}},T.basket),
          React.createElement("div",{className:"pf",style:{fontSize:22,color:C.txt}},T.selections)
        ),
        React.createElement("button",{onClick:onClose,style:{background:"none",border:"none",cursor:"pointer",fontSize:24,color:C.mid,lineHeight:1,padding:4}},"x")
      ),
      React.createElement("div",{style:{flex:1,overflowY:"auto",padding:"20px 24px"}},
        !cart.length?React.createElement("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:280,textAlign:"center",gap:14}},
          React.createElement("svg",{width:52,height:52,viewBox:"0 0 24 24",fill:"none",stroke:C.muted,strokeWidth:1.3,strokeLinecap:"round",strokeLinejoin:"round"},
            React.createElement("path",{d:"M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"}),
            React.createElement("line",{x1:"3",y1:"6",x2:"21",y2:"6"}),
            React.createElement("path",{d:"M16 10a4 4 0 0 1-8 0"})
          ),
          React.createElement("div",{className:"pf",style:{fontSize:20,color:C.txt}},T.emptyB),
          React.createElement("div",{style:{fontSize:13,color:C.mid}},T.nothingYet)
        ):cart.map(function(item){
          var p=byId(item.id);if(!p)return null;
          return React.createElement("div",{key:item.id,style:{display:"flex",gap:12,paddingBottom:18,marginBottom:18,borderBottom:"1px solid "+C.brd}},
            React.createElement("img",{src:imageSrc(p.imgs[0]),alt:p.n,style:{width:68,height:82,objectFit:"cover",flexShrink:0}}),
            React.createElement("div",{style:{flex:1,minWidth:0}},
              React.createElement("div",{style:{fontSize:9.5,letterSpacing:"0.18em",textTransform:"uppercase",color:C.muted,marginBottom:2}},p.col),
              React.createElement("div",{className:"pf",style:{fontSize:15,color:C.txt,marginBottom:2}},p.n),
              React.createElement("div",{style:{fontSize:12,color:C.mid,marginBottom:9}},p.v),
              React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"}},
                React.createElement("div",{style:{display:"flex",alignItems:"center",border:"1px solid "+C.brd}},
                  React.createElement("button",{onClick:function(){onQty(item.id,-1);},style:{width:28,height:28,background:"none",border:"none",cursor:"pointer",fontSize:15,color:C.txt}},"- "),
                  React.createElement("span",{style:{width:26,textAlign:"center",fontSize:13,color:C.txt}},item.qty),
                  React.createElement("button",{onClick:function(){onQty(item.id,1);},style:{width:28,height:28,background:"none",border:"none",cursor:"pointer",fontSize:15,color:C.txt}},"+")
                ),
                React.createElement("div",{className:"pf",style:{fontSize:15,color:C.txt}},euro(p.price*item.qty))
              )
            ),
            React.createElement("button",{onClick:function(){onRem(item.id);},style:{background:"none",border:"none",cursor:"pointer",color:C.muted,fontSize:12,alignSelf:"flex-start",paddingTop:2}},"x")
          );
        })
      ),
      React.createElement("div",{style:{padding:"18px 24px",borderTop:"1px solid "+C.brd,background:C.sur2,flexShrink:0}},
        React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}},
          React.createElement("span",{style:{fontSize:13,color:C.mid}},T.sub),
          React.createElement("span",{className:"pf",style:{fontSize:22,color:C.txt}},euro(tot))
        ),
        React.createElement("div",{style:{fontSize:11,color:C.muted,lineHeight:1.65,marginBottom:14}},T.freeNote),
        React.createElement(Btn,{ch:T.coBtn,onClick:onCo,full:true,C:C})
      )
    )
  );
}

var DIALCODES=[
  {f:"\uD83C\uDDE6\uD83C\uDDEB",n:"Afghanistan",d:"+93"},
  {f:"\uD83C\uDDE6\uD83C\uDDF1",n:"Albania",d:"+355"},
  {f:"\uD83C\uDDE6\uD83C\uDDF2",n:"Algeria",d:"+213"},
  {f:"\uD83C\uDDE6\uD83C\uDDF4",n:"Angola",d:"+244"},
  {f:"\uD83C\uDDE6\uD83C\uDDF7",n:"Argentina",d:"+54"},
  {f:"\uD83C\uDDE6\uD83C\uDDF2",n:"Armenia",d:"+374"},
  {f:"\uD83C\uDDE6\uD83C\uDDFA",n:"Australia",d:"+61"},
  {f:"\uD83C\uDDE6\uD83C\uDDF9",n:"Austria",d:"+43"},
  {f:"\uD83C\uDDE6\uD83C\uDDFF",n:"Azerbaijan",d:"+994"},
  {f:"\uD83C\uDDE7\uD83C\uDDED",n:"Bahrain",d:"+973"},
  {f:"\uD83C\uDDE7\uD83C\uDDE9",n:"Bangladesh",d:"+880"},
  {f:"\uD83C\uDDE7\uD83C\uDDEA",n:"Belgium",d:"+32"},
  {f:"\uD83C\uDDE7\uD83C\uDDE6",n:"Bosnia",d:"+387"},
  {f:"\uD83C\uDDE7\uD83C\uDDF7",n:"Brazil",d:"+55"},
  {f:"\uD83C\uDDE7\uD83C\uDDEC",n:"Bulgaria",d:"+359"},
  {f:"\uD83C\uDDE8\uD83C\uDDE6",n:"Canada",d:"+1"},
  {f:"\uD83C\uDDE8\uD83C\uDDF1",n:"Chile",d:"+56"},
  {f:"\uD83C\uDDE8\uD83C\uDDF3",n:"China",d:"+86"},
  {f:"\uD83C\uDDE8\uD83C\uDDF4",n:"Colombia",d:"+57"},
  {f:"\uD83C\uDDED\uD83C\uDDF7",n:"Croatia",d:"+385"},
  {f:"\uD83C\uDDE8\uD83C\uDDFE",n:"Cyprus",d:"+357"},
  {f:"\uD83C\uDDE8\uD83C\uDDFF",n:"Czech Republic",d:"+420"},
  {f:"\uD83C\uDDE9\uD83C\uDDF0",n:"Denmark",d:"+45"},
  {f:"\uD83C\uDDEA\uD83C\uDDEC",n:"Egypt",d:"+20"},
  {f:"\uD83C\uDDEA\uD83C\uDDF8",n:"Estonia",d:"+372"},
  {f:"\uD83C\uDDEA\uD83C\uDDF9",n:"Ethiopia",d:"+251"},
  {f:"\uD83C\uDDEB\uD83C\uDDEE",n:"Finland",d:"+358"},
  {f:"\uD83C\uDDEB\uD83C\uDDF7",n:"France",d:"+33"},
  {f:"\uD83C\uDDEC\uD83C\uDDEA",n:"Georgia",d:"+995"},
  {f:"\uD83C\uDDE9\uD83C\uDDEA",n:"Germany",d:"+49"},
  {f:"\uD83C\uDDEC\uD83C\uDDED",n:"Ghana",d:"+233"},
  {f:"\uD83C\uDDEC\uD83C\uDDF7",n:"Greece",d:"+30"},
  {f:"\uD83C\uDDED\uD83C\uDDF3",n:"Hungary",d:"+36"},
  {f:"\uD83C\uDDEE\uD83C\uDDF3",n:"India",d:"+91"},
  {f:"\uD83C\uDDEE\uD83C\uDDE9",n:"Indonesia",d:"+62"},
  {f:"\uD83C\uDDEE\uD83C\uDDF7",n:"Iran",d:"+98"},
  {f:"\uD83C\uDDEE\uD83C\uDDF6",n:"Iraq",d:"+964"},
  {f:"\uD83C\uDDEE\uD83C\uDDEA",n:"Ireland",d:"+353"},
  {f:"\uD83C\uDDEE\uD83C\uDDF1",n:"Israel",d:"+972"},
  {f:"\uD83C\uDDEE\uD83C\uDDF9",n:"Italy",d:"+39"},
  {f:"\uD83C\uDDEF\uD83C\uDDF5",n:"Japan",d:"+81"},
  {f:"\uD83C\uDDEF\uD83C\uDDF4",n:"Jordan",d:"+962"},
  {f:"\uD83C\uDDF0\uD83C\uDDFF",n:"Kazakhstan",d:"+7"},
  {f:"\uD83C\uDDF0\uD83C\uDDEA",n:"Kenya",d:"+254"},
  {f:"\uD83C\uDDF0\uD83C\uDDF7",n:"South Korea",d:"+82"},
  {f:"\uD83C\uDDF0\uD83C\uDDFC",n:"Kuwait",d:"+965"},
  {f:"\uD83C\uDDF1\uD83C\uDDE7",n:"Lebanon",d:"+961"},
  {f:"\uD83C\uDDF1\uD83C\uDDE6",n:"Laos",d:"+856"},
  {f:"\uD83C\uDDF1\uD83C\uDDFB",n:"Latvia",d:"+371"},
  {f:"\uD83C\uDDF1\uD83C\uDDF9",n:"Lithuania",d:"+370"},
  {f:"\uD83C\uDDF1\uD83C\uDDFA",n:"Luxembourg",d:"+352"},
  {f:"\uD83C\uDDF2\uD83C\uDDF0",n:"North Macedonia",d:"+389"},
  {f:"\uD83C\uDDF2\uD83C\uDDFE",n:"Malaysia",d:"+60"},
  {f:"\uD83C\uDDF2\uD83C\uDDF9",n:"Malta",d:"+356"},
  {f:"\uD83C\uDDF2\uD83C\uDDFD",n:"Mexico",d:"+52"},
  {f:"\uD83C\uDDF2\uD83C\uDDE9",n:"Moldova",d:"+373"},
  {f:"\uD83C\uDDF2\uD83C\uDDE6",n:"Morocco",d:"+212"},
  {f:"\uD83C\uDDF3\uD83C\uDDF1",n:"Netherlands",d:"+31"},
  {f:"\uD83C\uDDF3\uD83C\uDDFF",n:"New Zealand",d:"+64"},
  {f:"\uD83C\uDDF3\uD83C\uDDEC",n:"Nigeria",d:"+234"},
  {f:"\uD83C\uDDF3\uD83C\uDDF4",n:"Norway",d:"+47"},
  {f:"\uD83C\uDDF5\uD83C\uDDF0",n:"Pakistan",d:"+92"},
  {f:"\uD83C\uDDF5\uD83C\uDDED",n:"Philippines",d:"+63"},
  {f:"\uD83C\uDDF5\uD83C\uDDF1",n:"Poland",d:"+48"},
  {f:"\uD83C\uDDF5\uD83C\uDDF9",n:"Portugal",d:"+351"},
  {f:"\uD83C\uDDF6\uD83C\uDDE6",n:"Qatar",d:"+974"},
  {f:"\uD83C\uDDF7\uD83C\uDDF4",n:"Romania",d:"+40"},
  {f:"\uD83C\uDDF7\uD83C\uDDFA",n:"Russia",d:"+7"},
  {f:"\uD83C\uDDF8\uD83C\uDDE6",n:"Saudi Arabia",d:"+966"},
  {f:"\uD83C\uDDF7\uD83C\uDDF8",n:"Serbia",d:"+381"},
  {f:"\uD83C\uDDF8\uD83C\uDDEC",n:"Singapore",d:"+65"},
  {f:"\uD83C\uDDF8\uD83C\uDDF0",n:"Slovakia",d:"+421"},
  {f:"\uD83C\uDDF8\uD83C\uDDEE",n:"Slovenia",d:"+386"},
  {f:"\uD83C\uDDFF\uD83C\uDDE6",n:"South Africa",d:"+27"},
  {f:"\uD83C\uDDEA\uD83C\uDDF8",n:"Spain",d:"+34"},
  {f:"\uD83C\uDDF1\uD83C\uDDF0",n:"Sri Lanka",d:"+94"},
  {f:"\uD83C\uDDF8\uD83C\uDDEA",n:"Sweden",d:"+46"},
  {f:"\uD83C\uDDE8\uD83C\uDDED",n:"Switzerland",d:"+41"},
  {f:"\uD83C\uDDF8\uD83C\uDDFE",n:"Syria",d:"+963"},
  {f:"\uD83C\uDDF9\uD83C\uDDFC",n:"Taiwan",d:"+886"},
  {f:"\uD83C\uDDF9\uD83C\uDDFF",n:"Tanzania",d:"+255"},
  {f:"\uD83C\uDDF9\uD83C\uDDED",n:"Thailand",d:"+66"},
  {f:"\uD83C\uDDF9\uD83C\uDDF3",n:"Tunisia",d:"+216"},
  {f:"\uD83C\uDDF9\uD83C\uDDF7",n:"Turkey",d:"+90"},
  {f:"\uD83C\uDDFA\uD83C\uDDE6",n:"Ukraine",d:"+380"},
  {f:"\uD83C\uDDE6\uD83C\uDDEA",n:"United Arab Emirates",d:"+971"},
  {f:"\uD83C\uDDEC\uD83C\uDDE7",n:"United Kingdom",d:"+44"},
  {f:"\uD83C\uDDFA\uD83C\uDDF8",n:"United States",d:"+1"},
  {f:"\uD83C\uDDFA\uD83C\uDDFE",n:"Uruguay",d:"+598"},
  {f:"\uD83C\uDDFA\uD83C\uDDFF",n:"Uzbekistan",d:"+998"},
  {f:"\uD83C\uDDFB\uD83C\uDDEA",n:"Venezuela",d:"+58"},
  {f:"\uD83C\uDDFB\uD83C\uDDF3",n:"Vietnam",d:"+84"},
  {f:"\uD83C\uDDFE\uD83C\uDDEA",n:"Yemen",d:"+967"},
  {f:"\uD83C\uDDFF\uD83C\uDDF2",n:"Zimbabwe",d:"+263"}
];

function PhoneInput(p){
  var TXT=p.TXT,BRDCLR=p.BRDCLR,BG=p.BG,MID=p.MID,W=p.W;
  var ds=useState(false);var open=ds[0],setOpen=ds[1];
  var cs=useState({f:"\uD83C\uDDED\uD83C\uDDF7",n:"Croatia",d:"+385"});var country=cs[0],setCountry=cs[1];
  var qs=useState("");var query=qs[0],setQuery=qs[1];
  var sv=useState("");var phone=sv[0],setPhone=sv[1];
  var filtered=DIALCODES.filter(function(c){return c.n.toLowerCase().indexOf(query.toLowerCase())>-1;});
  return React.createElement("div",{style:{marginBottom:16}},
    React.createElement("div",{style:{fontSize:13,color:TXT,fontWeight:500,marginBottom:10,fontFamily:"Outfit,sans-serif"}},"Save my information for a faster checkout"),
    React.createElement("div",{style:{display:"flex",gap:0,border:"1px solid "+BRDCLR,borderRadius:8,overflow:"hidden",background:W}},
      React.createElement("button",{
        onClick:function(){setOpen(true);setQuery("");},
        style:{display:"flex",alignItems:"center",gap:8,padding:"12px 14px",background:BG,border:"none",borderRight:"1px solid "+BRDCLR,cursor:"pointer",flexShrink:0,fontFamily:"Outfit,sans-serif",minWidth:96}
      },
        React.createElement("span",{style:{fontSize:20,lineHeight:1}},country.f),
        React.createElement("span",{style:{fontSize:14,color:TXT,fontWeight:600,letterSpacing:"-.3px"}},country.d),
        React.createElement("svg",{width:10,height:6,viewBox:"0 0 10 6",fill:"none",style:{flexShrink:0,marginLeft:2}},
          React.createElement("path",{d:"M1 1l4 4 4-4",stroke:MID,strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})
        )
      ),
      React.createElement("input",{
        type:"tel",value:phone,
        onChange:function(e){setPhone(e.target.value);},
        placeholder:"Phone (optional)",
        style:{flex:1,padding:"14px 12px",border:"none",outline:"none",fontSize:14,fontFamily:"Outfit,sans-serif",color:TXT,background:"transparent"}
      })
    ),
    open&&React.createElement(React.Fragment,null,
      React.createElement("div",{onClick:function(){setOpen(false);},style:{position:"fixed",inset:0,background:"rgba(0,0,0,.4)",zIndex:200}}),
      React.createElement("div",{style:{position:"fixed",bottom:0,left:0,right:0,background:W,zIndex:210,borderRadius:"16px 16px 0 0",maxHeight:"70vh",display:"flex",flexDirection:"column",boxShadow:"0 -8px 40px rgba(0,0,0,.2)"}},
        React.createElement("div",{style:{padding:"16px 16px 8px",flexShrink:0}},
          React.createElement("div",{style:{fontSize:15,fontWeight:600,color:TXT,fontFamily:"Outfit,sans-serif",marginBottom:10,textAlign:"center"}},"Select country"),
          React.createElement("input",{
            autoFocus:true,value:query,
            onChange:function(e){setQuery(e.target.value);},
            placeholder:"Search country...",
            style:{width:"100%",padding:"10px 14px",border:"1px solid "+BRDCLR,borderRadius:8,fontSize:14,fontFamily:"Outfit,sans-serif",color:TXT,background:BG,outline:"none",boxSizing:"border-box"}
          })
        ),
        React.createElement("div",{style:{overflowY:"auto",WebkitOverflowScrolling:"touch",paddingBottom:20}},
          filtered.map(function(c){
            return React.createElement("div",{
              key:c.n,
              onClick:function(){setCountry(c);setOpen(false);},
              style:{display:"flex",alignItems:"center",gap:12,padding:"13px 16px",borderBottom:"1px solid #f0f0f0",cursor:"pointer",background:country.n===c.n?"#f5f5f5":W,WebkitTapHighlightColor:"transparent"}
            },
              React.createElement("span",{style:{fontSize:20,lineHeight:1,flexShrink:0}},c.f),
              React.createElement("span",{style:{flex:1,fontSize:14,color:TXT,fontFamily:"Outfit,sans-serif"}},c.n),
              React.createElement("span",{style:{fontSize:13,color:MID,fontFamily:"Outfit,sans-serif",fontWeight:500}},c.d)
            );
          })
        )
      )
    )
  );
}

function DiscountSection(p){
  var TXT=p.TXT,BRDCLR=p.BRDCLR,W=p.W,BG=p.BG;
  var ds=useState(false);var open=ds[0],setOpen=ds[1];
  var dv=useState("");var val=dv[0],setVal=dv[1];
  var dr=useState(null);var result=dr[0],setResult=dr[1];
  function apply(){
    if(!val.trim()){setResult("error");return;}
    setResult("ok");
    setTimeout(function(){setOpen(false);},1500);
  }
  if(!open)return React.createElement("div",{style:{marginBottom:20}},
    React.createElement("button",{onClick:function(){setOpen(true);},style:{display:"flex",alignItems:"center",gap:8,padding:"12px 20px",border:"1px solid "+BRDCLR,borderRadius:22,background:W,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"Outfit,sans-serif",color:TXT}},
      React.createElement("svg",{width:14,height:14,viewBox:"0 0 24 24",fill:"none",stroke:TXT,strokeWidth:2},
        React.createElement("rect",{x:2,y:7,width:20,height:14,rx:2}),
        React.createElement("path",{d:"M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"})
      ),
      "Add discount"
    )
  );
  return React.createElement("div",{style:{marginBottom:20,padding:"16px",background:BG,borderRadius:8,border:"1px solid "+BRDCLR}},
    React.createElement("div",{style:{fontSize:13,fontWeight:600,color:TXT,marginBottom:10,fontFamily:"Outfit,sans-serif"}},"Discount code"),
    React.createElement("div",{style:{display:"flex",gap:8}},
      React.createElement("input",{
        value:val,
        onChange:function(e){setVal(e.target.value);setResult(null);},
        placeholder:"Enter code",
        autoFocus:true,
        style:{flex:1,padding:"11px 14px",border:"1px solid "+(result==="error"?"#e53e3e":result==="ok"?"#38a169":BRDCLR),borderRadius:6,fontSize:14,fontFamily:"Outfit,sans-serif",background:W,color:TXT,outline:"none"}
      }),
      React.createElement("button",{onClick:apply,style:{padding:"11px 16px",background:TXT,color:W,border:"none",borderRadius:6,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"Outfit,sans-serif"}},"Apply")
    ),
    result==="error"&&React.createElement("div",{style:{fontSize:12,color:"#e53e3e",marginTop:6}},"Invalid or expired discount code."),
    result==="ok"&&React.createElement("div",{style:{fontSize:12,color:"#38a169",marginTop:6,fontWeight:600}},"Discount applied!"),
    React.createElement("button",{onClick:function(){setOpen(false);setVal("");setResult(null);},style:{marginTop:8,background:"none",border:"none",cursor:"pointer",fontSize:12,color:TXT,textDecoration:"underline",fontFamily:"Outfit,sans-serif",padding:0}},"Cancel")
  );
}

function COModal(props){
  var cart=props.cart;var onClose=props.onClose;var onDone=props.onDone;var C=props.C;var T=props.T;
  var sd=useState(false);var done=sd[0],setDone=sd[1];
  var pm=useState("card");var payMethod=pm[0],setPayMethod=pm[1];
  var sm=useState(0);var shipMethod=sm[0],setShipMethod=sm[1];
  var sc=useState(true);var summOpen=sc[0],setSummOpen=sc[1];
  var receiptState=useState(function(){
    var eta=new Date(Date.now()+10*24*60*60*1000);
    return {
      ordNum:"BB-"+Math.floor(Math.random()*90000+10000),
      etaStr:(eta.getMonth()+1)+"/"+eta.getDate()+"/"+eta.getFullYear()
    };
  });
  var receipt=receiptState[0];
  var sub=cart.reduce(function(s,i){var p=byId(i.id);return s+(p?p.price*i.qty:0);},0);
  var ship=sub>250?0:18;var tot=sub+ship;
  var W="#FFFFFF";var BG="#F5F5F5";var BRDCLR="#D9D9D9";var TXT="#1A1A1A";var MID="#717171";
  var fldStyle={width:"100%",padding:"14px 16px",border:"1px solid "+BRDCLR,borderRadius:8,fontSize:14,fontFamily:"Outfit,sans-serif",background:W,color:TXT,outline:"none",boxSizing:"border-box"};
  var Fld=function(fp){return React.createElement("input",{type:fp.t||"text",placeholder:fp.ph,required:fp.req,style:fldStyle,onFocus:function(e){var el=e.target as HTMLInputElement;el.style.border="2px solid "+TXT;el.style.padding="13px 15px";},onBlur:function(e){var el=e.target as HTMLInputElement;el.style.border="1px solid "+BRDCLR;el.style.padding="14px 16px";}});};
  var Sec=function(sp){return React.createElement("div",{style:{marginBottom:28}},React.createElement("h3",{style:{fontSize:20,fontWeight:700,color:TXT,marginBottom:16,fontFamily:"Outfit,sans-serif"}},sp.title),sp.children);};
  var PayOpt=function(pp){return React.createElement("div",{onClick:function(){setPayMethod(pp.id);},style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 16px",border:"1px solid "+(payMethod===pp.id?TXT:BRDCLR),borderRadius:payMethod===pp.id&&pp.id==="card"?"8px 8px 0 0":8,background:W,cursor:"pointer",marginBottom:payMethod===pp.id&&pp.id!=="card"?0:-1}},
    React.createElement("div",{style:{display:"flex",alignItems:"center",gap:12}},
      React.createElement("div",{style:{width:20,height:20,borderRadius:"50%",border:"2px solid "+(payMethod===pp.id?TXT:BRDCLR),display:"flex",alignItems:"center",justifyContent:"center"}},
        payMethod===pp.id&&React.createElement("div",{style:{width:10,height:10,borderRadius:"50%",background:TXT}})
      ),
      React.createElement("div",null,
        React.createElement("div",{style:{fontSize:14,fontWeight:500,color:TXT}},pp.label),
        pp.sub&&React.createElement("div",{style:{fontSize:12,color:MID}},pp.sub)
      )
    ),
    React.createElement("div",{style:{fontSize:13,fontWeight:700,color:pp.color||TXT,fontFamily:pp.font||"Outfit,sans-serif",letterSpacing:pp.ls||0}},
      pp.badge==="SHOPPAY_BADGE"?React.createElement("span",{style:{fontFamily:"Outfit,sans-serif",fontWeight:800,fontSize:16,color:"#5A31F4",letterSpacing:".5px"}},"shop"):pp.badge==="APPLEPAY_BADGE"?React.createElement("div",{style:{display:"flex",alignItems:"center",gap:4,color:"#000"}},
        React.createElement("svg",{width:14,height:17,viewBox:"0 0 814 1000",fill:"currentColor"},
          React.createElement("path",{d:"M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-42.3-150.3-110.3C161.1 731.5 116.1 626.7 116.1 526c0-169.2 109.8-258.3 220-258.3 55.9 0 102.3 36.6 137.2 36.6 33.5 0 85.5-38.8 148.7-38.8 23.5.1 108.2 2.6 168.7 71.4zm-251.4-186.2c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"})
        ),
        React.createElement("span",null,"Pay")
      ):pp.badge
    )
  );};
  if(done){
    var ordNum=receipt.ordNum;
    var etaStr=receipt.etaStr;
    return React.createElement("div",{onClick:onClose,style:{position:"fixed",inset:0,background:"rgba(0,0,0,.6)",zIndex:280,display:"flex",alignItems:"flex-start",justifyContent:"center",padding:"16px",overflowY:"auto"}},
      React.createElement("div",{onClick:function(e){e.stopPropagation();},style:{background:W,width:"100%",maxWidth:480,borderRadius:12,overflow:"hidden",marginTop:16}} as any,
        React.createElement("div",{style:{padding:"32px 24px 20px",textAlign:"center",display:"flex",flexDirection:"column",alignItems:"center",gap:10}},
          React.createElement("div",{style:{width:72,height:72,borderRadius:"50%",background:"#22c55e",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:4}},
            React.createElement("svg",{width:38,height:38,viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:2.5,strokeLinecap:"round",strokeLinejoin:"round"},
              React.createElement("polyline",{points:"20 6 9 17 4 12"})
            )
          ),
          React.createElement("div",{style:{fontSize:11,letterSpacing:"0.2em",textTransform:"uppercase",color:MID}},T.received),
          React.createElement("div",{className:"pf",style:{fontSize:30,color:TXT,lineHeight:1}},T.grazie),
          React.createElement("p",{style:{fontSize:14,color:MID,lineHeight:1.7,maxWidth:300}},T.orderB)
        ),
        React.createElement("div",{style:{background:"#f9f9f9",padding:"20px 24px",borderTop:"1px solid "+BRDCLR}},
          React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}},
            React.createElement("div",{style:{fontSize:11,letterSpacing:"0.14em",textTransform:"uppercase",color:MID,fontFamily:"Outfit,sans-serif"}},"Receipt"),
            React.createElement("div",{style:{fontSize:13,fontWeight:700,color:TXT,fontFamily:"Outfit,sans-serif"}},ordNum)
          ),
          cart.map(function(item){var p=byId(item.id);if(!p)return null;return React.createElement("div",{key:item.id,style:{display:"flex",gap:10,marginBottom:10,alignItems:"center"}},
            React.createElement("img",{src:imageSrc(p.imgs[0]),style:{width:44,height:44,objectFit:"cover",borderRadius:4,border:"1px solid "+BRDCLR},alt:""}),
            React.createElement("div",{style:{flex:1,fontFamily:"Outfit,sans-serif"}},
              React.createElement("div",{style:{fontSize:13,fontWeight:500,color:TXT}},p.n),
              React.createElement("div",{style:{fontSize:12,color:MID}},p.v+" x"+item.qty)
            ),
            React.createElement("div",{style:{fontSize:13,fontWeight:500,color:TXT,fontFamily:"Outfit,sans-serif"}},"EUR "+(p.price*item.qty))
          );}),
          React.createElement("div",{style:{borderTop:"1px solid "+BRDCLR,paddingTop:10,marginTop:6}}),
          React.createElement("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,color:MID,marginBottom:3,fontFamily:"Outfit,sans-serif"}},React.createElement("span",null,T.sub),React.createElement("span",null,"EUR "+sub)),
          React.createElement("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,color:MID,marginBottom:10,fontFamily:"Outfit,sans-serif"}},React.createElement("span",null,T.ship),React.createElement("span",null,ship===0?"Free":"EUR 18")),
          React.createElement("div",{style:{display:"flex",justifyContent:"space-between",fontSize:15,fontWeight:700,color:TXT,marginBottom:14,fontFamily:"Outfit,sans-serif"}},React.createElement("span",null,T.total),React.createElement("span",null,"EUR "+tot)),
          React.createElement("div",{style:{fontSize:12,color:MID,marginBottom:3,fontFamily:"Outfit,sans-serif"}},"Estimated delivery: "+etaStr),
          React.createElement("div",{style:{fontSize:12,color:MID,marginBottom:16,fontFamily:"Outfit,sans-serif"}},"Confirmation sent to your email."),
          React.createElement("button",{onClick:onClose,style:{width:"100%",padding:"13px",background:TXT,color:W,border:"none",borderRadius:8,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"Outfit,sans-serif"}},T.contBrowse)
        )
      )
    );
  }
  return React.createElement("div",{onClick:onClose,style:{position:"fixed",inset:0,background:"rgba(0,0,0,.5)",zIndex:280,display:"flex",alignItems:"flex-start",justifyContent:"center",overflowY:"auto",animation:"fadeIn .2s ease"}},
    React.createElement("div",{onClick:function(e){e.stopPropagation();},style:{background:W,width:"100%",maxWidth:520,minHeight:"100%",position:"relative",fontFamily:"Outfit,sans-serif"}} as any,
      React.createElement("button",{onClick:onClose,style:{position:"absolute",top:16,right:16,background:"none",border:"none",cursor:"pointer",fontSize:24,color:MID,zIndex:1,lineHeight:1,padding:4}},"x"),
      React.createElement("div",{style:{background:BG,borderBottom:"1px solid "+BRDCLR,padding:"0 20px"}},
        React.createElement("button",{onClick:function(){setSummOpen(function(v){return !v;});},style:{width:"100%",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 0",background:"none",border:"none",cursor:"pointer",fontFamily:"Outfit,sans-serif"}},
          React.createElement("div",{style:{display:"flex",alignItems:"center",gap:8,fontSize:14,color:TXT,fontWeight:500}},
            React.createElement("span",null,"Summary & Discount Code"),
            React.createElement("span",{style:{transition:"transform .3s",display:"inline-block",transform:summOpen?"rotate(180deg)":"rotate(0deg)"}},"v")
          ),
          React.createElement("div",{style:{textAlign:"right"}},
            React.createElement("div",{style:{fontSize:20,fontWeight:700,color:TXT}},"EUR "+tot)
          )
        ),
        summOpen&&React.createElement("div",{style:{paddingBottom:16,animation:"fadeUp .3s ease"}},
          cart.map(function(item){var p=byId(item.id);if(!p)return null;return React.createElement("div",{key:item.id,style:{display:"flex",gap:12,marginBottom:12,alignItems:"center"}},
            React.createElement("div",{style:{position:"relative",flexShrink:0}},
              React.createElement("img",{src:imageSrc(p.imgs[0]),style:{width:52,height:52,objectFit:"cover",borderRadius:4,border:"1px solid "+BRDCLR},alt:""}),
              React.createElement("span",{style:{position:"absolute",top:2,right:2,background:MID,color:W,borderRadius:"50%",width:18,height:18,fontSize:10,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:600}},item.qty)
            ),
            React.createElement("div",{style:{flex:1,fontSize:13,color:TXT}},React.createElement("div",{style:{fontWeight:500}},p.n),React.createElement("div",{style:{color:MID}},p.v)),
            React.createElement("div",{style:{fontSize:13,fontWeight:500,color:TXT}},"EUR "+(p.price*item.qty))
          );})
          ,
          React.createElement("div",{style:{borderTop:"1px solid "+BRDCLR,paddingTop:10,marginTop:4}},
            React.createElement("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,color:MID,marginBottom:4}},React.createElement("span",null,"Subtotal"),React.createElement("span",null,"EUR "+sub)),
            React.createElement("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,color:MID,marginBottom:8}},React.createElement("span",null,"Shipping"),React.createElement("span",null,ship===0?"Free":"EUR "+ship)),
            React.createElement("div",{style:{display:"flex",justifyContent:"space-between",fontSize:15,fontWeight:700,color:TXT}},React.createElement("span",null,"Total"),React.createElement("span",null,"EUR "+tot))
          ),
          React.createElement("div",{style:{display:"flex",gap:8,marginTop:12}},
            React.createElement("input",{type:"text",placeholder:"Discount code",style:{flex:1,padding:"11px 14px",border:"1px solid "+BRDCLR,borderRadius:6,fontSize:13,fontFamily:"Outfit,sans-serif",background:W,color:TXT,outline:"none"}}),
            React.createElement("button",{style:{padding:"11px 16px",background:TXT,color:W,border:"none",borderRadius:6,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"Outfit,sans-serif"}},"Apply")
          )
        )
      ),
      React.createElement("div",{style:{padding:"24px 20px"}},
        React.createElement("div",{style:{marginBottom:20}},
          React.createElement("div",{style:{fontSize:12,color:MID,textAlign:"center",marginBottom:12,letterSpacing:"0.05em"}},"Express checkout"),
          React.createElement("button",{style:{width:"100%",padding:"12px",background:"#5A31F4",color:W,border:"none",borderRadius:6,fontSize:15,fontWeight:700,cursor:"pointer",fontFamily:"Outfit,sans-serif",marginBottom:8,display:"flex",alignItems:"center",justifyContent:"center",gap:8}},React.createElement("svg",{width:40,height:20,viewBox:"0 0 80 32",fill:"white"},React.createElement("text",{x:4,y:23,fontFamily:"Outfit,sans-serif",fontWeight:700,fontSize:22},"shop"))),
          React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}},
            React.createElement("button",{onClick:function(){setPayMethod("paypal");},style:{padding:"10px 6px",background:"#FFC439",border:payMethod==="paypal"?"2px solid #003087":"2px solid transparent",borderRadius:6,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",height:46,flex:1}},
              React.createElement("span",{style:{fontFamily:"Arial,Helvetica,sans-serif",fontWeight:800,fontSize:16,letterSpacing:".3px"}},React.createElement("span",{style:{color:"#003087"}},"Pay"),React.createElement("span",{style:{color:"#009CDE"}},"Pal"))
            ),
            React.createElement("button",{onClick:function(){setPayMethod("applepay");},style:{
              padding:"10px 6px",background:"#000",
              border:payMethod==="applepay"?"2px solid #fff":"2px solid transparent",
              borderRadius:6,cursor:"pointer",display:"flex",alignItems:"center",
              justifyContent:"center",height:46,flex:1,gap:4,color:"#fff",
              fontFamily:"-apple-system,BlinkMacSystemFont,Helvetica,Arial,sans-serif",
              fontSize:15,fontWeight:600,letterSpacing:"-.3px"
            }},
              React.createElement("svg",{width:15,height:18,viewBox:"0 0 814 1000",fill:"white"},
                React.createElement("path",{d:"M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-42.3-150.3-110.3C161.1 731.5 116.1 626.7 116.1 526c0-169.2 109.8-258.3 220-258.3 55.9 0 102.3 36.6 137.2 36.6 33.5 0 85.5-38.8 148.7-38.8 23.5.1 108.2 2.6 168.7 71.4zm-251.4-186.2c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"})
              ),
              React.createElement("span",null,"Pay")
            ),
            React.createElement("button",{onClick:function(){setPayMethod("gpay");},style:{padding:"10px 6px",background:"#fff",border:payMethod==="gpay"?"2px solid #4285F4":"2px solid #e0e0e0",borderRadius:6,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",height:46,gap:3,flex:1}},
              React.createElement("svg",{width:18,height:18,viewBox:"0 0 18 18"},React.createElement("path",{d:"M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z",fill:"#4285F4"}),React.createElement("path",{d:"M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z",fill:"#34A853"}),React.createElement("path",{d:"M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z",fill:"#FBBC05"}),React.createElement("path",{d:"M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z",fill:"#EA4335"})),
              React.createElement("span",{style:{color:"#3c4043",fontFamily:"Helvetica,Arial",fontWeight:500,fontSize:14}},"Pay")
            )
          ),
          React.createElement("div",{style:{display:"flex",alignItems:"center",gap:12,margin:"16px 0"}},
            React.createElement("div",{style:{flex:1,height:1,background:BRDCLR}}),
            React.createElement("span",{style:{fontSize:12,color:MID,letterSpacing:"0.05em"}},"OR"),
            React.createElement("div",{style:{flex:1,height:1,background:BRDCLR}})
          )
        ),
        React.createElement(Sec,{title:"Contact",children:React.createElement("div",{style:{display:"flex",flexDirection:"column",gap:10}},
          React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}},
            React.createElement("span",null),
            React.createElement("a",{href:"#",style:{fontSize:13,color:TXT,textDecoration:"underline"}},"Sign in")
          ),
          React.createElement(Fld,{t:"email",ph:"Email",req:true}),
          React.createElement("label",{style:{display:"flex",alignItems:"center",gap:8,fontSize:13,color:TXT,cursor:"pointer"}},
            React.createElement("input",{type:"checkbox",defaultChecked:true,style:{width:16,height:16,accentColor:TXT}}),
            "Email me with news and offers"
          )
        )}),
        React.createElement(Sec,{title:"Delivery",children:React.createElement("div",{style:{display:"flex",flexDirection:"column",gap:8}},
          React.createElement("select",{style:Object.assign({},fldStyle)},
            React.createElement("option",null,"Croatia"),
            React.createElement("option",null,"Germany"),
            React.createElement("option",null,"Austria"),
            React.createElement("option",null,"Switzerland"),
            React.createElement("option",null,"France"),
            React.createElement("option",null,"Italy"),
            React.createElement("option",null,"United Kingdom"),
            React.createElement("option",null,"United States")
          ),
          React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}},
            React.createElement(Fld,{ph:"First name",req:true}),
            React.createElement(Fld,{ph:"Last name",req:true})
          ),
          React.createElement(Fld,{ph:"Address",req:true}),
          React.createElement(Fld,{ph:"Apartment, suite, etc. (optional)"}),
          React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}},
            React.createElement(Fld,{ph:"Postal code",req:true}),
            React.createElement(Fld,{ph:"City",req:true})
          ),
          React.createElement(Fld,{t:"tel",ph:"Phone"}),
          React.createElement("label",{style:{display:"flex",alignItems:"center",gap:8,fontSize:13,color:TXT,cursor:"pointer",marginTop:4}},
            React.createElement("input",{type:"checkbox",style:{width:16,height:16,accentColor:TXT}}),
            "Text me with news and offers"
          )
        )}),
        React.createElement(Sec,{title:"Shipping method",children:React.createElement("div",{style:{border:"1px solid "+BRDCLR,borderRadius:8,overflow:"hidden"}},
          [["0","Please ship all products together","Free"],["1","Please split ship products as ready","Free"]].map(function(opt,i){
            return React.createElement("div",{key:i,onClick:function(){setShipMethod(i);},style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 16px",background:shipMethod===i?"#F7F7F7":W,cursor:"pointer",borderTop:i>0?"1px solid "+BRDCLR:"none"}},
              React.createElement("div",{style:{display:"flex",alignItems:"center",gap:12}},
                React.createElement("div",{style:{width:20,height:20,borderRadius:"50%",border:"2px solid "+(shipMethod===i?TXT:BRDCLR),display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}},
                  shipMethod===i&&React.createElement("div",{style:{width:10,height:10,borderRadius:"50%",background:TXT}})
                ),
                React.createElement("span",{style:{fontSize:14,color:TXT}},opt[1])
              ),
              React.createElement("span",{style:{fontSize:14,fontWeight:500,color:TXT}},sub>250?"Free":"EUR 18")
            );
          })
        )}),
        React.createElement(Sec,{title:"Payment",children:React.createElement("div",null,
          React.createElement("div",{style:{fontSize:13,color:MID,marginBottom:12}},"All transactions are secure and encrypted."),
          React.createElement("div",{style:{border:"1px solid "+BRDCLR,borderRadius:8,overflow:"hidden"}},
            React.createElement("div",{onClick:function(){setPayMethod("card");},style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 16px",background:payMethod==="card"?"#F7F7F7":W,cursor:"pointer",borderBottom:payMethod==="card"?"1px solid "+BRDCLR:"none"}},
              React.createElement("div",{style:{display:"flex",alignItems:"center",gap:12}},
                React.createElement("div",{style:{width:20,height:20,borderRadius:"50%",border:"2px solid "+(payMethod==="card"?TXT:BRDCLR),display:"flex",alignItems:"center",justifyContent:"center"}},
                  payMethod==="card"&&React.createElement("div",{style:{width:10,height:10,borderRadius:"50%",background:TXT}})
                ),
                React.createElement("span",{style:{fontSize:14,fontWeight:500,color:TXT}},"Credit card")
              ),
              React.createElement("div",{style:{display:"flex",gap:4,alignItems:"center"}},
                ["VISA","MC","AMEX"].map(function(card){return React.createElement("span",{key:card,style:{fontSize:9,fontWeight:700,border:"1px solid "+BRDCLR,borderRadius:3,padding:"2px 4px",color:TXT}},card);}),
                React.createElement("span",{style:{fontSize:11,color:MID}},"+5")
              )
            ),
            payMethod==="card"&&React.createElement("div",{style:{padding:"14px",background:W,display:"flex",flexDirection:"column",gap:8}},
              React.createElement("div",{style:{position:"relative"}},
                React.createElement(Fld,{ph:"Card number",req:true}),
                React.createElement("span",{style:{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",fontSize:16,color:MID}},"[=]")
              ),
              React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}},
                React.createElement(Fld,{ph:"Expiration date (MM / YY)",req:true}),
                React.createElement("div",{style:{position:"relative"}},
                  React.createElement(Fld,{ph:"Security code",req:true}),
                  React.createElement("span",{style:{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",fontSize:14,color:MID}},"?")
                )
              ),
              React.createElement(Fld,{ph:"Name on card",req:true}),
              React.createElement("label",{style:{display:"flex",alignItems:"center",gap:8,fontSize:13,color:TXT,cursor:"pointer",marginTop:4}},
                React.createElement("input",{type:"checkbox",defaultChecked:true,style:{width:16,height:16,accentColor:TXT}}),
                "Use shipping address as billing address"
              )
            ),
            [["shopay","Shop Pay","Pay in full or in installments","SHOPPAY_BADGE","#5A31F4"],
             ["applepay","Apple Pay","","APPLEPAY_BADGE","#000"],
             ["paypal","PayPal","","PayPal","#0070BA"],
             ["klarna","Klarna","Flexible payments","Klarna","#FFB3C7"],
             ["afterpay","Afterpay","","$","#B2FCE4"],
             ["zip","Zip","Pay in installments","zip","#AA8FF0"]
            ].map(function(opt,i){
              return React.createElement("div",{key:opt[0],onClick:function(){setPayMethod(opt[0]);},style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 16px",background:payMethod===opt[0]?"#F7F7F7":W,cursor:"pointer",borderTop:"1px solid "+BRDCLR}},
                React.createElement("div",{style:{display:"flex",alignItems:"center",gap:12}},
                  React.createElement("div",{style:{width:20,height:20,borderRadius:"50%",border:"2px solid "+(payMethod===opt[0]?TXT:BRDCLR),display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}},
                    payMethod===opt[0]&&React.createElement("div",{style:{width:10,height:10,borderRadius:"50%",background:TXT}})
                  ),
                  React.createElement("div",null,
                    React.createElement("div",{style:{fontSize:14,fontWeight:500,color:TXT}},opt[1]),
                    opt[2]&&React.createElement("div",{style:{fontSize:12,color:MID}},opt[2])
                  )
                ),
                React.createElement("span",{style:{fontSize:13,fontWeight:700,background:i>=3?opt[4]:"transparent",padding:i>=3?"3px 8px":"0",borderRadius:4,color:i>=3?TXT:(opt[4]||TXT)}},opt[3])
              );
            })
          )
        )}),
        React.createElement(PhoneInput,{TXT:TXT,BRDCLR:BRDCLR,BG:BG,MID:MID,W:W}),
        React.createElement(DiscountSection,{TXT:TXT,BRDCLR:BRDCLR,W:W,BG:BG}),
        React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 0",borderTop:"1px solid "+BRDCLR,marginBottom:8}},
          React.createElement("div",{style:{display:"flex",gap:10,alignItems:"center"}},
            cart.length>0&&byId(cart[0].id)&&React.createElement("img",{src:imageSrc((byId(cart[0].id)||{imgs:[]}).imgs[0]),style:{width:44,height:44,objectFit:"cover",borderRadius:4,border:"1px solid "+BRDCLR},alt:""}),
            React.createElement("div",null,
              React.createElement("div",{style:{fontSize:15,fontWeight:700,color:TXT}},"Total"),
              React.createElement("div",{style:{fontSize:12,color:MID}},cart.reduce(function(s,i){return s+i.qty;},0)+" item(s)")
            )
          ),
          React.createElement("div",{style:{textAlign:"right"}},
            React.createElement("div",{style:{fontSize:22,fontWeight:700,color:TXT}},"EUR "+tot),
            sub>250&&React.createElement("div",{style:{fontSize:12,color:"#00843D"}},"Free shipping applied")
          )
        ),
        React.createElement("button",{onClick:function(){onDone();setDone(true);},style:{
  width:"100%",padding:"16px",border:"none",borderRadius:6,fontSize:16,fontWeight:700,
  cursor:"pointer",fontFamily:"Outfit,sans-serif",letterSpacing:"0.02em",marginBottom:12,
  transition:"all .3s",
  background:payMethod==="applepay"?"#000":payMethod==="shopay"?"#5A31F4":payMethod==="paypal"?"#FFC439":payMethod==="klarna"?"#FFB3C7":payMethod==="zip"?"#AA8FF0":payMethod==="afterpay"?"#B2FCE4":"#1A1A1A",
  color:payMethod==="paypal"||payMethod==="klarna"||payMethod==="zip"||payMethod==="afterpay"?"#1A1A1A":"#fff"
}},
payMethod==="paypal"?"Continue with PayPal ->":payMethod==="applepay"?"Pay with Apple Pay":payMethod==="shopay"?"Buy with Shop Pay":payMethod==="klarna"?"Pay with Klarna ->":payMethod==="afterpay"?"Pay with Afterpay ->":payMethod==="zip"?"Pay with Zip ->":("Pay now  EUR "+tot)),
        React.createElement("div",{style:{display:"flex",justifyContent:"center",gap:16,fontSize:12,color:MID,flexWrap:"wrap"}},
          ["Refund policy","Shipping policy","Privacy policy","Terms of service"].map(function(l){return React.createElement("a",{key:l,href:"#",style:{color:MID,textDecoration:"underline"}},l);})
        )
      )
    )
  );
}



function Home(props){
  var nav=props.nav;var mob=props.mob;var tab=props.tab;var C=props.C;var T=props.T;var liveProducts=props.liveProducts||getProducts();
  var px=mob?16:tab?28:48;
  var feat=liveProducts.filter(function(p){return p.feat;});
  return React.createElement("div",null,
    React.createElement("section",{style:{display:"grid",gridTemplateColumns:mob?"1fr":"1fr 1fr",minHeight:mob?"auto":"calc(100vh - 108px)"}},
      React.createElement("div",{key:"l",style:{display:"flex",flexDirection:"column",justifyContent:"space-between",padding:mob?"40px 16px 36px":("64px "+px+"px 52px"),animation:"fadeUp .6s ease both"}},
        React.createElement(Kick,{txt:"Atelier collection - Autumn",C:C}),
        React.createElement("div",null,
          React.createElement("h1",{className:"pf",style:{fontSize:mob?44:tab?62:"clamp(48px,5vw,92px)",lineHeight:.94,letterSpacing:"-.02em",color:C.txt}},React.createElement("span",null,"Un filo"),React.createElement("br",null),React.createElement("em",null,"alla volta.")),
          React.createElement("p",{style:{marginTop:16,fontSize:mob?14:15,lineHeight:1.8,color:C.txt2,maxWidth:mob?"100%":420}},T.heroSub),
          React.createElement("div",{style:{marginTop:20,display:"flex",gap:12,flexWrap:"wrap"}},
            React.createElement(Btn,{ch:T.cta[0],onClick:function(){nav("shop");},C:C}),
            React.createElement("button",{onClick:function(){nav("about");},style:{background:"none",border:"none",cursor:"pointer",fontSize:13,fontFamily:"Outfit,sans-serif",textDecoration:"underline",textUnderlineOffset:4,color:C.mid}},T.cta[1])
          )
        ),
        React.createElement("div",{style:{display:"flex",gap:mob?20:32,marginTop:mob?26:0}},
          [["11","Silhouettes"],["22h","Per piece"],["1","Pair of hands"]].map(function(x,i){
            return React.createElement("div",{key:i,style:{display:"flex",alignItems:"center",gap:mob?20:32}},
              i>0&&React.createElement("div",{style:{width:1,height:34,background:C.brd}}),
              React.createElement("div",{style:{paddingLeft:i>0?(mob?20:32):0}},
                React.createElement("div",{className:"pf",style:{fontSize:mob?26:30,fontWeight:500,lineHeight:1,color:C.txt}},x[0]),
                React.createElement("div",{style:{fontSize:9.5,letterSpacing:"0.18em",textTransform:"uppercase",color:C.muted,marginTop:4}},x[1])
              )
            );
          })
        )
      ),
      React.createElement("div",{key:"r",style:{position:"relative",overflow:"hidden",minHeight:mob?340:"auto",order:mob?-1:0}},
        React.createElement(FImg,{src:imageSrc("hero"),alt:"La Festa Emerald",style:{width:"100%",height:"100%",objectFit:"cover",maxHeight:mob?360:"none"}}),
        React.createElement("button",{onClick:function(){nav("product","festa-emerald");},style:{position:"absolute",bottom:16,left:16,background:C.bg==="#0F0F0D"?"rgba(15,15,13,.9)":"rgba(255,255,255,.94)",padding:"13px 16px",border:"1px solid "+C.brd,cursor:"pointer",textAlign:"left",maxWidth:240,backdropFilter:"blur(8px)"}},
          React.createElement("div",{style:{fontSize:9.5,letterSpacing:"0.18em",textTransform:"uppercase",color:C.muted,marginBottom:4}},"Featured"),
          React.createElement("div",{className:"pf",style:{fontSize:16,color:C.txt}},"La Festa - Emerald"),
          React.createElement("div",{style:{display:"flex",justifyContent:"space-between",marginTop:8,fontSize:12}},React.createElement("span",{style:{color:C.txt}},"EUR 295"),React.createElement("span",{style:{color:C.terra}},"->"))
        )
      )
    ),
    React.createElement("section",{style:{padding:("48px "+px+"px"),borderTop:"1px solid "+C.brd,borderBottom:"1px solid "+C.brd,background:C.sur}},
      React.createElement("div",{style:{maxWidth:1480,margin:"0 auto",display:"grid",gridTemplateColumns:mob?"1fr":tab?"1fr":"1.5fr 1fr",gap:mob?28:64,alignItems:"center"}},
        React.createElement("p",{className:"pf",style:{fontSize:mob?18:tab?24:32,lineHeight:1.25,color:C.txt}},T.introQ),
        React.createElement("div",null,T.meta.map(function(m){return React.createElement("div",{key:m[0],style:{padding:"14px 0",borderBottom:"1px solid "+C.brd}},React.createElement("div",{style:{fontSize:10,letterSpacing:"0.18em",textTransform:"uppercase",color:C.muted,marginBottom:3}},m[0]),React.createElement("div",{style:{fontSize:14,color:C.txt2}},m[1]));})
        )
      )
    ),
    React.createElement("section",{style:{padding:("56px "+px+"px"),background:C.bg}},
      React.createElement("div",{style:{maxWidth:1480,margin:"0 auto"}},
        React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:32}},
          React.createElement("div",null,React.createElement(Kick,{txt:"Selected pieces",C:C}),React.createElement("h2",{className:"pf",style:{fontSize:mob?30:tab?46:64,lineHeight:.95,letterSpacing:"-.02em",color:C.txt}},React.createElement("em",null,T.featH))),
          !mob&&React.createElement("button",{onClick:function(){nav("shop");},style:{background:"none",border:"none",cursor:"pointer",fontSize:13,textDecoration:"underline",textUnderlineOffset:4,fontFamily:"Outfit,sans-serif",color:C.mid}},"View all ->")
        ),
        React.createElement("div",{style:{display:"grid",gridTemplateColumns:mob?"1fr 1fr":tab?"1fr 1fr 1fr":"repeat(3,1fr)",gap:mob?14:22}},
          feat.filter(function(p){return p&&p.id&&p.imgs;}).map(function(p){return React.createElement(PC,{key:p.id,p:p,onClick:function(){nav("product",p.id);},mob:mob,C:C});})
        ),
        mob&&React.createElement("div",{style:{textAlign:"center",marginTop:24}},React.createElement(Btn,{ch:"View all ->",onClick:function(){nav("shop");},variant:"gh",C:C}))
      )
    ),
    React.createElement("section",{style:{display:"grid",gridTemplateColumns:mob?"1fr":"1fr 1fr",minHeight:mob?"auto":"64vh"}},
      React.createElement("div",{key:"img",style:{overflow:"hidden",position:"relative",minHeight:mob?240:"auto"}},React.createElement(FImg,{src:imageSrc("about1"),alt:"The 1923 Singer",style:{width:"100%",height:"100%",objectFit:"cover",maxHeight:mob?260:"none"}})),
      React.createElement("div",{key:"txt",style:{background:"#111110",color:"#EDE8DC",padding:mob?"36px 16px":tab?"44px 28px":"56px 48px",display:"flex",flexDirection:"column",justifyContent:"space-between",gap:mob?20:0}},
        React.createElement(Kick,{txt:"Since 2019",C:C,light:true}),
        React.createElement("div",null,
          React.createElement("h2",{className:"pf",style:{fontSize:mob?24:tab?30:44,lineHeight:1.05,marginBottom:14,color:"#EDE8DC"}},React.createElement("em",null,T.atelierH)),
          React.createElement("p",{style:{fontSize:mob?13.5:14,lineHeight:1.8,color:"rgba(237,232,220,.7)",maxWidth:400,marginBottom:20}},T.atelierB),
          React.createElement("button",{onClick:function(){nav("about");},style:{background:"none",border:"none",borderBottom:"1px solid rgba(237,232,220,.35)",paddingBottom:4,cursor:"pointer",fontSize:11,letterSpacing:"0.2em",textTransform:"uppercase",color:"#EDE8DC",fontFamily:"Outfit,sans-serif"}},T.readStory)
        ),
        React.createElement("div",{style:{fontSize:10,letterSpacing:"0.16em",textTransform:"uppercase",color:"rgba(237,232,220,.3)"}},"Every piece signed, dated, numbered.")
      )
    ),
    React.createElement("section",{style:{padding:("56px "+px+"px"),background:C.bg}},
      React.createElement("div",{style:{maxWidth:1480,margin:"0 auto",display:"grid",gridTemplateColumns:mob?"1fr":"1fr 1fr",gap:mob?28:64,alignItems:"center"}},
        React.createElement("div",{style:{order:mob?0:1,position:"relative"}},
          React.createElement(FImg,{src:imageSrc("luna-bone"),alt:"Signature swirl flap",style:{width:"100%",aspectRatio:"1/1",objectFit:"cover"}}),
          React.createElement("div",{style:{position:"absolute",top:-14,right:-14}},React.createElement(Swirl,{s:mob?60:90,color:C.terra,speed:28}))
        ),
        React.createElement("div",{style:{order:mob?1:0}},
          React.createElement(Kick,{txt:"The signature flap",C:C}),
          React.createElement("h2",{className:"pf",style:{fontSize:mob?26:tab?38:56,lineHeight:.95,letterSpacing:"-.02em",marginBottom:18,color:C.txt}},React.createElement("em",null,T.swirlH)),
          React.createElement("p",{style:{fontSize:mob?13.5:15,lineHeight:1.8,color:C.txt2,maxWidth:420}},T.swirlB)
        )
      )
    ),
    React.createElement("section",{style:{padding:("48px 0"),background:C.sur,borderTop:"1px solid "+C.brd,borderBottom:"1px solid "+C.brd}},
      React.createElement("div",{style:{maxWidth:1480,margin:"0 auto",padding:("0 "+px+"px 22px"),display:"flex",justifyContent:"space-between",alignItems:"flex-end"}},
        React.createElement("div",null,React.createElement(Kick,{txt:"Newly out of the atelier",C:C}),React.createElement("h2",{className:"pf",style:{fontSize:mob?26:44,lineHeight:.95,color:C.txt,fontStyle:"italic"}},T.newH)),
        React.createElement("button",{onClick:function(){nav("shop");},style:{background:"none",border:"none",cursor:"pointer",fontSize:13,textDecoration:"underline",textUnderlineOffset:4,fontFamily:"Outfit,sans-serif",color:C.mid}},"See all ->")
      ),
      React.createElement("div",{style:{paddingLeft:px,overflowX:"auto",scrollbarWidth:"none"}},
        React.createElement("div",{style:{display:"flex",gap:16,paddingRight:px,paddingBottom:4}},
          liveProducts.map(function(p){return React.createElement("div",{key:p.id,style:{width:mob?"74vw":tab?"43vw":"264px",flexShrink:0}},React.createElement(PC,{p:p,onClick:function(){nav("product",p.id);},mob:mob,C:C}));})
        )
      )
    ),
    React.createElement("section",{style:{padding:("56px "+px+"px"),background:C.bg}},
      React.createElement("div",{style:{maxWidth:1480,margin:"0 auto",display:"grid",gridTemplateColumns:mob?"1fr":"1fr 1fr",gap:0}},
        T.vals.map(function(v,i){return React.createElement("div",{key:i,style:{padding:(mob?18:24)+"px 0",borderTop:"1px solid "+C.brd,paddingRight:mob?0:22,borderBottom:(mob&&i===3)||(!mob&&i>=2)?"1px solid "+C.brd:"none"}},
          React.createElement("div",{className:"pf",style:{fontStyle:"italic",fontSize:13,color:C.terra,marginBottom:7}},"0"+(i+1)+"."),
          React.createElement("h3",{className:"pf",style:{fontSize:mob?17:19,marginBottom:7,color:C.txt}},v[0]),
          React.createElement("p",{style:{fontSize:13,color:C.mid,lineHeight:1.75}},v[1])
        );})
      )
    ),
    React.createElement("section",{style:{padding:("48px 0 0"),borderTop:"1px solid "+C.brd,background:C.sur}},
      React.createElement("div",{style:{maxWidth:1480,margin:"0 auto",padding:("0 "+px+"px 22px"),display:"flex",justifyContent:"space-between",alignItems:"flex-end"}},
        React.createElement("div",null,React.createElement(Kick,{txt:"From the atelier daily",C:C}),React.createElement("h2",{className:"pf",style:{fontSize:mob?20:38,fontStyle:"italic",color:C.txt}},"@b_bags_atelje")),
        React.createElement("a",{href:"https://instagram.com/b_bags_atelje",target:"_blank",rel:"noopener noreferrer",style:{fontSize:13,textDecoration:"underline",textUnderlineOffset:4,color:C.mid}},"Follow ->")
      ),
      React.createElement("div",{style:{display:"grid",gridTemplateColumns:mob?"repeat(3,1fr)":"repeat(6,1fr)",gap:2}},
        ["circolo-sand","festa-emerald","notte","marina-sky","luna-burgundy","eredita"].map(function(k,i){
          return React.createElement("div",{key:i,style:{aspectRatio:"1",overflow:"hidden"}},
            React.createElement("img",{src:imageSrc(k),alt:"",loading:"lazy",style:{width:"100%",height:"100%",objectFit:"cover",filter:"contrast(1.05) saturate(1.1)"},onMouseEnter:function(e){(e.target as HTMLImageElement).style.transform="scale(1.07)";},onMouseLeave:function(e){(e.target as HTMLImageElement).style.transform="scale(1)";}} as any)
          );
        })
      )
    )
  );
}

function FilterDrawer(props){
  var onClose=props.onClose;var filters=props.filters;var onChange=props.onChange;var onApply=props.onApply;var C=props.C;var T=props.T;
  var f=T.cf;var g=T.cof;
  var colors=[
    [f.neutral,"neutral"],[f.brown,"brown"],[f.black,"black"],
    [f.blue,"blue"],[f.green,"green"],[f.burgundy,"burgundy"],[f.gold,"gold"]
  ];
  var cols=[
    [g.Everyday,"Everyday"],[g.Occasion,"Occasion"],
    [g.Evening,"Evening"],[g.Signature,"Signature"]
  ];
  function CBox(cp){
    var checked=cp.checked;
    return React.createElement("label",{style:{display:"flex",alignItems:"center",gap:12,padding:"11px 0",borderBottom:"1px solid "+C.brd,cursor:"pointer"}},
      React.createElement("div",{style:{width:20,height:20,border:"1.5px solid "+(checked?C.terra:C.brd),borderRadius:4,background:checked?C.terra:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all .2s"}},
        checked&&React.createElement("svg",{width:11,height:9,viewBox:"0 0 11 9",fill:"none"},
          React.createElement("path",{d:"M1 4l3 3 6-6",stroke:"#fff",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})
        )
      ),
      React.createElement("span",{style:{fontSize:14,color:C.txt}},cp.label)
    );
  }
  return React.createElement(React.Fragment,null,
    React.createElement("div",{onClick:onClose,style:{position:"fixed",inset:0,background:"rgba(0,0,0,.45)",zIndex:80}}),
    React.createElement("div",{style:{position:"fixed",bottom:0,left:0,right:0,background:C.sur,zIndex:90,borderRadius:"16px 16px 0 0",maxHeight:"80vh",display:"flex",flexDirection:"column",boxShadow:"0 -8px 40px rgba(0,0,0,.2)"}},
      React.createElement("div",{style:{padding:"16px 20px",borderBottom:"1px solid "+C.brd,display:"flex",justifyContent:"space-between",alignItems:"center",flexShrink:0}},
        React.createElement("button",{onClick:onApply,style:{fontSize:13,color:C.terra,background:"none",border:"none",cursor:"pointer",fontFamily:"Outfit,sans-serif",fontWeight:600,letterSpacing:"0.05em"}},"Clear all"),
        React.createElement("div",{className:"pf",style:{fontSize:18,color:C.txt}},"Filters"),
        React.createElement("button",{onClick:onApply,style:{fontSize:13,color:C.txt,background:"none",border:"none",cursor:"pointer",fontFamily:"Outfit,sans-serif",fontWeight:600,letterSpacing:"0.05em"}},"Done")
      ),
      React.createElement("div",{style:{overflowY:"auto",padding:"0 20px 20px"}},
        React.createElement("div",{style:{paddingTop:16,marginBottom:8}},
          React.createElement("div",{style:{fontSize:11,letterSpacing:"0.18em",textTransform:"uppercase",color:C.muted,marginBottom:4}},T.colLbl)
        ),
        colors.map(function(c){return React.createElement(CBox,{key:c[1],label:c[0],checked:filters.colors.indexOf(c[1])>-1,onChange:function(){onChange("color",c[1]);}});}),
        React.createElement("div",{style:{paddingTop:16,marginBottom:8}},
          React.createElement("div",{style:{fontSize:11,letterSpacing:"0.18em",textTransform:"uppercase",color:C.muted,marginBottom:4}},"Collection")
        ),
        cols.map(function(c){return React.createElement(CBox,{key:c[1],label:c[0],checked:filters.cols.indexOf(c[1])>-1,onChange:function(){onChange("col",c[1]);}});}),
        React.createElement("div",{style:{height:16}}),
        React.createElement("label",{style:{display:"flex",alignItems:"center",gap:12,padding:"11px 0",cursor:"pointer"}},
          React.createElement("div",{style:{width:20,height:20,border:"1.5px solid "+(filters.newOnly?C.terra:C.brd),borderRadius:4,background:filters.newOnly?C.terra:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all .2s"}},
            filters.newOnly&&React.createElement("svg",{width:11,height:9,viewBox:"0 0 11 9",fill:"none"},React.createElement("path",{d:"M1 4l3 3 6-6",stroke:"#fff",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"}))
          ),
          React.createElement("span",{style:{fontSize:14,color:C.txt}},"New arrivals only")
        )
      ),
      React.createElement("div",{style:{padding:"14px 20px",borderTop:"1px solid "+C.brd,flexShrink:0}},
        React.createElement("button",{onClick:onApply,style:{width:"100%",padding:"15px",background:C.terra,color:"#fff",border:"none",borderRadius:8,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"Outfit,sans-serif",letterSpacing:"0.05em"}},"Show results")
      )
    )
  );
}

function ShopView(props){
  var nav=props.nav;var mob=props.mob;var tab=props.tab;var C=props.C;var T=props.T;var liveProducts=props.liveProducts||getProducts();
  var fs=useState({colors:[],cols:[],newOnly:false});var filters=fs[0],setFilters=fs[1];
  var ds=useState(false);var drawerOpen=ds[0],setDrawerOpen=ds[1];
  var px=mob?16:tab?28:48;
  var activeCount=filters.colors.length+filters.cols.length+(filters.newOnly?1:0);
  var filt=liveProducts.filter(function(p){
    if(filters.colors.length>0&&!filters.colors.some(function(c){return p.tags.indexOf(c)>-1;}))return false;
    if(filters.cols.length>0&&filters.cols.indexOf(p.col)<0)return false;
    if(filters.newOnly&&!p.tags.includes("new"))return false;
    return true;
  });
  function handleChange(type,val){
    setFilters(function(prev){
      if(type==="color"){
        var colors=prev.colors.indexOf(val)>-1?prev.colors.filter(function(c){return c!==val;}):prev.colors.concat([val]);
        return {colors:colors,cols:prev.cols,newOnly:prev.newOnly};
      }
      if(type==="col"){
        var cols=prev.cols.indexOf(val)>-1?prev.cols.filter(function(c){return c!==val;}):prev.cols.concat([val]);
        return {colors:prev.colors,cols:cols,newOnly:prev.newOnly};
      }
      return prev;
    });
  }
  return React.createElement("div",{style:{background:C.bg,minHeight:"100vh"}},
    drawerOpen&&React.createElement(FilterDrawer,{
      onClose:function(){setDrawerOpen(false);},
      filters:filters,
      onChange:handleChange,
      onApply:function(){setDrawerOpen(false);},
      C:C,T:T
    }),
    React.createElement("section",{style:{padding:("44px "+px+"px 28px"),background:C.bg}},
      React.createElement("div",{style:{maxWidth:1480,margin:"0 auto"}},
        React.createElement(Kick,{txt:T.colLbl+" - 11 pieces",C:C}),
        React.createElement("h1",{className:"pf",style:{fontSize:mob?44:tab?68:104,lineHeight:.92,letterSpacing:"-.02em",color:C.txt}},React.createElement("em",null,T.shopH)),
        React.createElement("p",{style:{marginTop:12,maxWidth:500,fontSize:mob?13.5:15,color:C.txt2,lineHeight:1.75}},T.shopDesc)
      )
    ),
    React.createElement("div",{style:{position:"sticky",top:68,zIndex:40,background:C.nav,backdropFilter:"blur(12px)",borderBottom:"1px solid "+C.brd}},
      React.createElement("div",{style:{maxWidth:1480,margin:"0 auto",padding:("12px "+px+"px"),display:"flex",alignItems:"center",justifyContent:"space-between",gap:12}},
        React.createElement("button",{onClick:function(){setDrawerOpen(true);},style:{
          display:"flex",alignItems:"center",gap:8,padding:"9px 18px",
          background:activeCount>0?C.terra:"transparent",
          color:activeCount>0?"#fff":C.txt,
          border:"1.5px solid "+(activeCount>0?C.terra:C.brd),
          borderRadius:100,fontSize:12,letterSpacing:"0.14em",
          textTransform:"uppercase",cursor:"pointer",fontFamily:"Outfit,sans-serif",
          fontWeight:500,transition:"all .25s"
        }},
          React.createElement("svg",{width:14,height:14,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2"},
            React.createElement("line",{x1:"4",y1:"6",x2:"20",y2:"6"}),
            React.createElement("line",{x1:"8",y1:"12",x2:"20",y2:"12"}),
            React.createElement("line",{x1:"12",y1:"18",x2:"20",y2:"18"})
          ),
          activeCount>0?"Filter ("+activeCount+")":"Filter"
        ),
        React.createElement("div",{style:{fontSize:12.5,color:C.muted}},
          filt.length+" of 11 pieces"
        ),
        activeCount>0&&React.createElement("button",{onClick:function(){setFilters({colors:[],cols:[],newOnly:false});},style:{background:"none",border:"none",cursor:"pointer",fontSize:12,color:C.terra,fontFamily:"Outfit,sans-serif",textDecoration:"underline"}},
          "Clear"
        )
      )
    ),
    React.createElement("section",{style:{padding:("32px "+px+"px 64px"),background:C.bg}},
      React.createElement("div",{style:{maxWidth:1480,margin:"0 auto"}},
        !filt.length?React.createElement("div",{style:{textAlign:"center",padding:"64px 0",display:"flex",flexDirection:"column",alignItems:"center",gap:14}},
          React.createElement(Swirl,{s:48,color:C.muted,speed:28}),
          React.createElement("div",{className:"pf",style:{fontSize:26,color:C.txt}},T.noMatch),
          React.createElement("button",{onClick:function(){setFilters({colors:[],cols:[],newOnly:false});},style:{marginTop:8,background:"none",border:"none",cursor:"pointer",fontSize:13,color:C.terra,textDecoration:"underline",fontFamily:"Outfit,sans-serif"}},"Clear filters")
        ):React.createElement("div",{style:{display:"grid",gridTemplateColumns:mob?"1fr 1fr":tab?"1fr 1fr 1fr":"repeat(3,1fr)",gap:mob?14:22}},
          filt.filter(function(p){return p&&p.id&&p.imgs;}).map(function(p){return React.createElement(PC,{key:p.id,p:p,onClick:function(){nav("product",p.id);},mob:mob,C:C});})
        )
      )
    )
  );
}

function PDP(props){
  var id=props.id;var nav=props.nav;var addCart=props.addCart;var mob=props.mob;var liveProducts=props.liveProducts||getProducts();var tab=props.tab;var C=props.C;var T=props.T;
  var p=liveProducts.find(function(x){return x.id===id;})||byId(id);
  var lb=useState(null);var lbv=lb[0],setLb=lb[1];
  var px=mob?16:tab?28:48;
  if(!p)return React.createElement("div",{style:{padding:60,textAlign:"center",color:C.txt}},"Not found.");
  var rel=liveProducts.filter(function(x){return x.id!==id&&(x.col===p.col||x.tags.some(function(t){return p.tags.includes(t);}));}).slice(0,4);
  var vars=liveProducts.filter(function(x){return x.n===p.n&&x.id!==id;});
  return React.createElement("div",{style:{background:C.bg}},
    lbv&&React.createElement(LB,{imgs:lbv.imgs,start:lbv.idx,onClose:function(){setLb(null);}}),
    React.createElement("div",{style:{maxWidth:1480,margin:"0 auto",padding:("16px "+px+"px 8px"),fontSize:11,letterSpacing:"0.15em",textTransform:"uppercase",color:C.muted}},
      React.createElement("button",{onClick:function(){nav("home");},style:{background:"none",border:"none",cursor:"pointer",fontFamily:"Outfit,sans-serif",fontSize:11,letterSpacing:"0.15em",textTransform:"uppercase",color:C.muted}},"Home"),
      " - ",
      React.createElement("button",{onClick:function(){nav("shop");},style:{background:"none",border:"none",cursor:"pointer",fontFamily:"Outfit,sans-serif",fontSize:11,letterSpacing:"0.15em",textTransform:"uppercase",color:C.muted}},"Shop"),
      " - ",
      React.createElement("span",{style:{color:C.txt}},p.n)
    ),
    React.createElement("section",{style:{padding:(mob?"80px "+px+"px 48px":"12px "+px+"px 48px")}},
      React.createElement("div",{style:{maxWidth:1480,margin:"0 auto",display:"grid",gridTemplateColumns:mob?"1fr":tab?"1fr":"1.15fr 1fr",gap:mob?24:tab?32:56,alignItems:"start"}},
        React.createElement("div",null,
          React.createElement("div",{onClick:function(){setLb({imgs:p.imgs,idx:0});},style:{cursor:"zoom-in",position:"relative",overflow:"hidden",marginBottom:8}},
            React.createElement(FImg,{src:imageSrc(p.imgs[0]),alt:p.n,style:{width:"100%",aspectRatio:"4/5",objectFit:"cover",transition:"transform 1.8s"},onMouseEnter:function(e){e.target.style.transform="scale(1.03)";},onMouseLeave:function(e){e.target.style.transform="scale(1)";}}),
            React.createElement("div",{style:{position:"absolute",bottom:10,right:10,background:"rgba(0,0,0,.5)",color:"#fff",fontSize:9.5,letterSpacing:"0.16em",textTransform:"uppercase",padding:"4px 9px",backdropFilter:"blur(4px)",pointerEvents:"none"}},T.tapView)
          ),
          p.imgs.length>1&&React.createElement("div",{style:{display:"flex",gap:7,overflowX:"auto",scrollbarWidth:"none"}},
            p.imgs.map(function(k,i){return React.createElement("div",{key:i,onClick:function(){setLb({imgs:p.imgs,idx:i});},style:{width:mob?70:84,height:mob?86:104,flexShrink:0,cursor:"zoom-in",overflow:"hidden",border:"2px solid "+(i===0?C.terra:"transparent"),transition:"border-color .25s"}},React.createElement("img",{src:imageSrc(k),style:{width:"100%",height:"100%",objectFit:"cover"},alt:""}));})
          )
        ),
        React.createElement("div",{style:{position:mob?"static":"sticky",top:88}},
          React.createElement("div",{style:{fontSize:10,letterSpacing:"0.2em",textTransform:"uppercase",color:C.terra,marginBottom:9}},p.col+" - "+p.h+" "+T.craft),
          React.createElement("h1",{className:"pf",style:{fontSize:mob?32:tab?40:52,lineHeight:.95,letterSpacing:"-.015em",color:C.txt}},p.n,React.createElement("br",null),React.createElement("em",{style:{color:C.terra}},p.v+".")),
          React.createElement("div",{className:"pf",style:{fontSize:mob?30:34,fontWeight:500,margin:"14px 0 18px",color:C.txt}},euro(p.price)),
          React.createElement("p",{style:{fontSize:mob?13.5:15,lineHeight:1.8,color:C.txt2,marginBottom:18}},p.desc),
          vars.length>0&&React.createElement("div",{style:{marginBottom:18}},
            React.createElement("div",{style:{fontSize:10,letterSpacing:"0.16em",textTransform:"uppercase",color:C.muted,marginBottom:8}},T.alsoIn),
            React.createElement("div",{style:{display:"flex",gap:10}},
              React.createElement("div",{style:{width:30,height:30,borderRadius:"50%",background:p.hex,border:"1.5px solid "+C.brd,boxShadow:"0 0 0 2px "+C.bg+",0 0 0 3.5px "+C.txt,flexShrink:0}}),
              vars.map(function(vv){return React.createElement("button",{key:vv.id,onClick:function(){nav("product",vv.id);},style:{width:30,height:30,borderRadius:"50%",background:vv.hex,border:"1.5px solid "+C.brd,cursor:"pointer"},title:vv.v});})
            )
          ),
          React.createElement(Btn,{ch:T.addBasket,onClick:function(){addCart(p.id);},full:true,C:C}),
          React.createElement("div",{style:{fontSize:11,color:C.muted,textAlign:"center",margin:"10px 0 20px",lineHeight:1.6}},T.shipNote),
          T.acc.map(function(a,i){
            return React.createElement("details",{key:i,style:{borderBottom:"1px solid "+C.brd}},
              React.createElement("summary",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"15px 0",fontSize:11,letterSpacing:"0.16em",textTransform:"uppercase",fontWeight:500,color:C.txt,fontFamily:"Outfit,sans-serif",cursor:"pointer"}},a[0],React.createElement("span",{style:{fontSize:18,fontWeight:300,color:C.muted}},"+") ),
              React.createElement("div",{style:{padding:"11px 0 16px",fontSize:13.5,lineHeight:1.75,color:C.txt2}},a[1]||p.mat)
            );
          })
        )
      )
    ),
    rel.length>0&&React.createElement("section",{style:{padding:("48px "+px+"px"),background:C.sur,borderTop:"1px solid "+C.brd}},
      React.createElement("div",{style:{maxWidth:1480,margin:"0 auto"}},
        React.createElement("div",{style:{marginBottom:24}},React.createElement(Kick,{txt:"Also crafted",C:C}),React.createElement("h2",{className:"pf",style:{fontSize:mob?24:42,color:C.txt,fontStyle:"italic"}},T.relH)),
        React.createElement("div",{style:{display:"grid",gridTemplateColumns:mob?"1fr 1fr":"repeat(4,1fr)",gap:mob?14:20}},
          rel.map(function(r){return React.createElement(PC,{key:r.id,p:r,onClick:function(){nav("product",r.id);},mob:mob,C:C});})
        )
      )
    )
  );
}

function AboutView(props){
  var nav=props.nav;var mob=props.mob;var tab=props.tab;var C=props.C;var T=props.T;
  var px=mob?16:tab?28:48;
  return React.createElement("div",{style:{background:C.bg}},
    React.createElement("section",{style:{padding:("44px "+px+"px 36px")}},
      React.createElement("div",{style:{maxWidth:1480,margin:"0 auto",display:"grid",gridTemplateColumns:mob?"1fr":"1fr 1fr",gap:mob?24:64,alignItems:"end"}},
        React.createElement("div",null,React.createElement(Kick,{txt:"The atelier",C:C}),React.createElement("h1",{className:"pf",style:{fontSize:mob?48:tab?68:104,lineHeight:.9,letterSpacing:"-.02em",color:C.txt}},React.createElement("em",null,T.aRoomH))),
        React.createElement(FImg,{src:imageSrc("about1"),alt:"The 1923 Singer",style:{width:"100%",aspectRatio:"4/5",objectFit:"cover"}})
      )
    ),
    React.createElement("section",{style:{padding:("48px "+px+"px"),borderTop:"1px solid "+C.brd,background:C.sur}},
      React.createElement("div",{style:{maxWidth:780,margin:"0 auto"}},
        React.createElement("div",{style:{textAlign:"center",marginBottom:28}},React.createElement(Logo,{h:32,C:C}),React.createElement("div",{style:{fontSize:11,letterSpacing:"0.2em",textTransform:"uppercase",color:C.mid,marginTop:10}},"Biljana Andjelkovic  -  Croatia")),
        T.story.map(function(t,i){return React.createElement("p",{key:i,className:"pf",style:{fontSize:mob?17:26,lineHeight:1.35,marginBottom:20,color:C.txt}},t);})
      )
    ),
    React.createElement("section",{style:{padding:("52px "+px+"px"),background:C.sur2,borderTop:"1px solid "+C.brd,borderBottom:"1px solid "+C.brd}},
      React.createElement("div",{style:{maxWidth:1480,margin:"0 auto"}},
        React.createElement("div",{style:{marginBottom:36}},React.createElement(Kick,{txt:"How a bag is made",C:C}),React.createElement("h2",{className:"pf",style:{fontSize:mob?28:52,lineHeight:.95,color:C.txt}},T.procH)),
        React.createElement("div",{style:{display:"grid",gridTemplateColumns:mob?"1fr 1fr":tab?"1fr 1fr":"repeat(4,1fr)",gap:mob?22:28}},
          T.proc.map(function(d,i){return React.createElement("div",{key:i},React.createElement("div",{className:"pf",style:{fontSize:mob?34:42,color:C.brd,lineHeight:1,marginBottom:10}},"0"+(i+1)),React.createElement("div",{style:{fontSize:10,letterSpacing:"0.2em",textTransform:"uppercase",color:C.terra,marginBottom:6}},d[0]),React.createElement("h3",{className:"pf",style:{fontSize:mob?17:21,marginBottom:8,color:C.txt}},d[1]),React.createElement("p",{style:{fontSize:13,color:C.mid,lineHeight:1.75}},d[2]));})
        )
      )
    ),
    React.createElement("section",{style:{padding:("52px "+px+"px"),background:C.bg}},
      React.createElement("div",{style:{maxWidth:1480,margin:"0 auto",display:"grid",gridTemplateColumns:mob?"1fr":"1fr 1fr",gap:mob?28:64,alignItems:"center"}},
        React.createElement("div",null,React.createElement(Kick,{txt:"Materials",C:C}),React.createElement("h2",{className:"pf",style:{fontSize:mob?26:48,lineHeight:.95,marginBottom:24,color:C.txt}},React.createElement("em",null,T.matH)),T.mat.map(function(m){return React.createElement("div",{key:m[0],style:{marginBottom:16}},React.createElement("div",{style:{fontSize:10,letterSpacing:"0.16em",textTransform:"uppercase",fontWeight:500,marginBottom:4,color:C.txt}},m[0]),React.createElement("p",{style:{fontSize:13.5,color:C.mid,lineHeight:1.75}},m[1]));})),
        React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}},React.createElement(FImg,{src:imageSrc("eredita"),alt:"",style:{aspectRatio:"4/5",objectFit:"cover",width:"100%"}}),React.createElement(FImg,{src:imageSrc("bone2"),alt:"",style:{aspectRatio:"4/5",objectFit:"cover",width:"100%",marginTop:24}}))
      )
    ),
    React.createElement("section",{style:{padding:"56px 16px",background:"#111110",color:"#EDE8DC",textAlign:"center"}},
      React.createElement("div",{style:{maxWidth:560,margin:"0 auto",display:"flex",flexDirection:"column",alignItems:"center",gap:16}},
        React.createElement(Logo,{h:40,C:{txt:"#EDE8DC"}}),
        React.createElement(Swirl,{s:36,color:C.terra,speed:28}),
        React.createElement("h2",{className:"pf",style:{fontSize:mob?24:46,lineHeight:1,color:"#EDE8DC"}},T.commH),
        React.createElement("p",{style:{fontSize:14,color:"rgba(237,232,220,.6)",lineHeight:1.8,maxWidth:380}},T.commB),
        React.createElement(Btn,{ch:T.commCta,onClick:function(){nav("contact");},variant:"tr",C:C})
      )
    )
  );
}

function ContactView(props){
  var mob=props.mob;var tab=props.tab;var C=props.C;var T=props.T;
  var ss=useState(false);var sent=ss[0],setSent=ss[1];
  var px=mob?16:tab?28:48;
  return React.createElement("section",{style:{padding:("44px "+px+"px 56px"),background:C.bg}},
    React.createElement("div",{style:{maxWidth:1480,margin:"0 auto",display:"grid",gridTemplateColumns:mob?"1fr":tab?"1fr":"1fr 1fr",gap:mob?32:64}},
      React.createElement("div",null,
        React.createElement(Kick,{txt:"Correspondence",C:C}),
        React.createElement("h1",{className:"pf",style:{fontSize:mob?42:tab?60:84,lineHeight:.9,letterSpacing:"-.02em",marginBottom:18,color:C.txt}},React.createElement("em",null,T.corrH)),
        React.createElement("p",{style:{fontSize:mob?13.5:15,color:C.txt2,lineHeight:1.75,maxWidth:380,marginBottom:26}},T.corrB),
        sent?React.createElement("div",{style:{display:"flex",alignItems:"flex-start",gap:14,padding:"18px 0"}},
          React.createElement(Swirl,{s:30,color:C.terra,speed:28}),
          React.createElement("div",null,React.createElement("div",{className:"pf",style:{fontSize:22,fontStyle:"italic",color:C.terra,marginBottom:6}},T.sent),React.createElement("div",{style:{fontSize:14,color:C.mid,lineHeight:1.7}},T.sentB))
        ):React.createElement("form",{onSubmit:function(e: React.FormEvent<HTMLFormElement>){e.preventDefault();setSent(true);},style:{display:"flex",flexDirection:"column",gap:18}},
          React.createElement("div",{style:{display:"grid",gridTemplateColumns:mob?"1fr":"1fr 1fr",gap:13}},
            T.flds.slice(0,2).map(function(l,i){return React.createElement("div",{key:l},React.createElement("label",{style:{display:"block",fontSize:10,letterSpacing:"0.16em",textTransform:"uppercase",color:C.mid,fontWeight:500,marginBottom:4}},l),React.createElement("input",{type:i===1?"email":"text",required:true,style:{border:"none",borderBottom:"1.5px solid "+C.brd,padding:"11px 0",fontSize:14,background:"transparent",color:C.txt,outline:"none",width:"100%"}}));})
          ),
          React.createElement("div",null,
            React.createElement("label",{style:{display:"block",fontSize:10,letterSpacing:"0.16em",textTransform:"uppercase",color:C.mid,fontWeight:500,marginBottom:4}},T.flds[2]),
            React.createElement("select",{required:true,style:{border:"none",borderBottom:"1.5px solid "+C.brd,padding:"11px 0",fontSize:14,background:C.bg,color:C.txt,outline:"none",width:"100%"}},
              React.createElement("option",{value:""},T.selPh),
              T.subjs.map(function(o){return React.createElement("option",{key:o},o);})
            )
          ),
          React.createElement("div",null,
            React.createElement("label",{style:{display:"block",fontSize:10,letterSpacing:"0.16em",textTransform:"uppercase",color:C.mid,fontWeight:500,marginBottom:4}},T.flds[3]),
            React.createElement("textarea",{rows:5,required:true,placeholder:T.msgPh,style:{border:"none",borderBottom:"1.5px solid "+C.brd,padding:"11px 0",fontSize:14,background:"transparent",color:C.txt,outline:"none",width:"100%",resize:"none"}})
          ),
          React.createElement("div",{style:{paddingTop:4}},React.createElement(Btn,{ch:T.sendBtn,C:C}))
        )
      ),
      React.createElement("div",{style:{borderTop:mob?"1px solid "+C.brd:"none",paddingTop:mob?28:0,borderLeft:mob?"none":"1px solid "+C.brd,paddingLeft:mob?0:28}},
        React.createElement("div",{style:{marginBottom:24,textAlign:mob?"left":"center"}},React.createElement(Logo,{h:32,C:C})),
        React.createElement(FImg,{src:imageSrc("craft"),alt:"Atelier",style:{width:"100%",aspectRatio:"4/5",objectFit:"cover",marginBottom:24}}),
        T.cInfo.map(function(x){return React.createElement("div",{key:x[0],style:{padding:"13px 0",borderBottom:"1px solid "+C.brd}},React.createElement("div",{style:{fontSize:10,letterSpacing:"0.16em",textTransform:"uppercase",color:C.muted,marginBottom:3}},x[0]),React.createElement("div",{className:"pf",style:{fontSize:mob?15:17,color:C.txt,marginBottom:3}},x[1]),React.createElement("div",{style:{fontSize:13,color:C.mid}},x[2]));})
      )
    )
  );
}

export default function App(){
  var pds=useState(getProducts());var liveProducts=pds[0],setLiveProducts=pds[1];
  useEffect(function(){
      fetchCatalog().then(function(catalog){
          var loaded=Array.isArray(catalog.products)?catalog.products:[];
          function normalize(p){
              var out=Object.assign({},p);
              var fallback=PRODUCTS.find(function(x){return x.id===out.id;});
              if(!out.n&&out.name) out.n=out.name;
              if(!out.v&&out.variant) out.v=out.variant;
              if(!out.col&&out.collection) out.col=out.collection;
              if(out.h===undefined&&out.hours!==undefined) out.h=out.hours;
              if(out.feat===undefined&&out.featured!==undefined) out.feat=out.featured;
              if(!out.tags) out.tags=[];
              if(!out.imgs||!out.imgs.length){
                var uploaded=[out.img1,out.img2].filter(Boolean);
                out.imgs=uploaded.length?uploaded:(fallback&&fallback.imgs?fallback.imgs:[out.id,out.id]);
              }
              return out;
            }
            var validLoaded=loaded.filter(function(p){return p&&p.id;}).map(normalize);
          if(validLoaded.length){
            setProductOverride(validLoaded);
            setLiveProducts(validLoaded);
          }
      }).catch(function(){});
  },[setLiveProducts]);

  var rs=useState("home");var route=rs[0],setRoute=rs[1];
  var ps=useState(null);var pid=ps[0],setPid=ps[1];
  var cs=useState([]);var cart=cs[0],setCart=cs[1];
  var cos=useState(false);var cartOpen=cos[0],setCartOpen=cos[1];
  var coos=useState(false);var coOpen=coos[0],setCoOpen=coos[1];
  var ms=useState(false);var menuOpen=ms[0],setMenuOpen=ms[1];
  var ths=useState("dark");var theme=ths[0],setTheme=ths[1];
  var ls=useState("EN");var lang=ls[0],setLang=ls[1];
  var bp=useW();var mob=bp.mob;var tab=bp.tab;
  var C=theme==="dark"?DARK:LIGHT;
  var T=LANGS[lang];
  var px=mob?16:tab?28:48;

  useEffect(function(){
    if(!document.getElementById("bbg")){var s=document.createElement("style");s.id="bbg";s.textContent=GCSS;document.head.appendChild(s);}
    document.body.style.background=C.bg;document.body.style.color=C.txt;
  },[C.bg,C.txt]);

  var nav=useCallback(function(r: string, id?: string){
    setRoute(r);setPid(id||null);setMenuOpen(false);
    window.scrollTo(0,0);document.documentElement.scrollTop=0;document.body.scrollTop=0;
    setTimeout(function(){window.scrollTo(0,0);},0);
  },[setMenuOpen,setPid,setRoute]);

  var addCart=useCallback(function(id){
    setCart(function(c){var e=c.find(function(i){return i.id===id;});if(e)return c.map(function(i){return i.id===id?{id:i.id,qty:i.qty+1}:i;});return c.concat([{id:id,qty:1}]);});
    setCartOpen(true);
  },[setCart,setCartOpen]);

  var cartCount=cart.reduce(function(s,i){return s+i.qty;},0);

  return React.createElement("div",{style:{minHeight:"100vh",background:C.bg,color:C.txt,transition:"background .3s,color .3s"}},
    React.createElement("div",{style:{background:"#0A0A08",color:"rgba(237,232,220,.75)",height:32,overflow:"hidden",display:"flex",alignItems:"center",flexShrink:0}},
      React.createElement("div",{style:{display:"flex",whiteSpace:"nowrap",animation:"ticker 44s linear infinite"}},
        [0,1].map(function(k){return React.createElement("div",{key:k,style:{display:"flex",alignItems:"center",gap:32,padding:"0 16px",fontSize:9.5,letterSpacing:"0.2em",textTransform:"uppercase"},["aria-hidden"]:k>0},T.tick);})
      )
    ),
    React.createElement("nav",{style:{position:"sticky",top:0,zIndex:50,background:C.nav,backdropFilter:"blur(16px)",borderBottom:"1px solid "+C.brd,transition:"background .3s"}},
      React.createElement("div",{style:{maxWidth:1480,margin:"0 auto",padding:("0 "+px+"px"),height:68,display:"grid",gridTemplateColumns:"1fr auto 1fr",alignItems:"center"}},
        React.createElement("div",{style:{display:"flex",alignItems:"center"}},
          mob?React.createElement("button",{onClick:function(){setMenuOpen(function(v){return !v;});},style:{background:"none",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",gap:5,padding:4}},
            React.createElement("span",{style:{display:"block",width:22,height:1.5,background:C.txt}}),
            React.createElement("span",{style:{display:"block",width:22,height:1.5,background:C.txt}}),
            !menuOpen&&React.createElement("span",{style:{display:"block",width:22,height:1.5,background:C.txt}})
          ):React.createElement("div",{style:{display:"flex",alignItems:"center",gap:26}},
            T.nav.map(function(l,i){var r=["shop","about","contact"][i];return React.createElement("button",{key:r,onClick:function(){nav(r);},style:{background:"none",border:"none",cursor:"pointer",fontSize:13,fontFamily:"Outfit,sans-serif",color:route===r?C.terra:C.txt,fontWeight:route===r?500:400,letterSpacing:"0.02em"}},l);})
          )
        ),
        React.createElement("button",{onClick:function(){nav("home");},style:{background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}},
          React.createElement(Logo,{h:mob?34:44,C:C})
        ),
        React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"flex-end",gap:mob?8:14}},
          React.createElement("div",{style:{display:"flex",alignItems:"center",gap:mob?4:5}},
            ["EN","DE","HR"].map(function(l,i){return React.createElement("span",{key:l,style:{display:"flex",alignItems:"center",gap:mob?4:5}},i>0&&React.createElement("span",{style:{color:C.brd,fontSize:10}},"|"),React.createElement("button",{onClick:function(){setLang(l);},style:{background:"none",border:"none",cursor:"pointer",fontSize:mob?10:11,fontFamily:"Outfit,sans-serif",fontWeight:lang===l?600:400,color:lang===l?C.terra:C.muted,letterSpacing:"0.08em",transition:"color .2s"}},l));})
          ),
          React.createElement("button",{onClick:function(){setTheme(function(t){return t==="dark"?"light":"dark";});},style:{background:"none",border:"none",cursor:"pointer",color:C.mid,fontSize:16,lineHeight:1,display:"flex",alignItems:"center",transition:"color .2s"}},theme==="dark"?"o":"*"),
          React.createElement("button",{onClick:function(){setCartOpen(true);},style:{display:"flex",alignItems:"center",gap:5,background:"none",border:"none",cursor:"pointer",color:C.txt}},
            React.createElement("svg",{width:19,height:19,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.4"},
              React.createElement("path",{d:"M6 8h12l-1 12H7L6 8Z"}),React.createElement("path",{d:"M9 8V6a3 3 0 0 1 6 0v2"})
            ),
            cartCount>0&&React.createElement("span",{style:{background:C.terra,color:"#fff",borderRadius:"50%",width:18,height:18,fontSize:10,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:600}},cartCount)
          )
        )
      ),
      mob&&menuOpen&&React.createElement("div",{style:{background:C.sur,borderTop:"1px solid "+C.brd,padding:"18px 16px",display:"flex",flexDirection:"column",gap:16}},
        T.nav.map(function(l,i){var r=["shop","about","contact"][i];return React.createElement("button",{key:r,onClick:function(){nav(r);},style:{background:"none",border:"none",cursor:"pointer",fontSize:17,fontFamily:"Outfit,sans-serif",color:C.txt,textAlign:"left",padding:"3px 0"}},l);}),
        React.createElement("a",{href:"https://instagram.com/b_bags_atelje",target:"_blank",rel:"noopener noreferrer",style:{fontSize:17,color:C.txt,textDecoration:"none"}},"Instagram")
      )
    ),
    React.createElement("main",null,
      route==="home"&&React.createElement(Home,{nav:nav,addCart:addCart,mob:mob,tab:tab,C:C,T:T,liveProducts:liveProducts}),
      route==="shop"&&React.createElement(ShopView,{nav:nav,mob:mob,tab:tab,C:C,T:T,liveProducts:liveProducts}),
      route==="product"&&React.createElement(PDP,{id:pid,nav:nav,addCart:addCart,mob:mob,tab:tab,C:C,T:T,liveProducts:liveProducts}),
      route==="about"&&React.createElement(AboutView,{nav:nav,mob:mob,tab:tab,C:C,T:T}),
      route==="contact"&&React.createElement(ContactView,{mob:mob,tab:tab,C:C,T:T})
    ),
    React.createElement("footer",{style:{background:"#0A0A08",color:"rgba(237,232,220,.8)",padding:("48px 0 20px")}},
      React.createElement("div",{style:{maxWidth:1480,margin:"0 auto",padding:("0 "+px+"px")}},
        React.createElement("div",{style:{display:"grid",gridTemplateColumns:mob?"1fr 1fr":tab?"1fr 1fr":"1.4fr 1fr 1fr 1.2fr",gap:mob?24:36,paddingBottom:28,borderBottom:"1px solid rgba(237,232,220,.07)"}},
          React.createElement("div",{style:{gridColumn:mob?"1/-1":"auto"}},
            React.createElement("div",{style:{marginBottom:12}},React.createElement(Logo,{h:28,C:{txt:"#EDE8DC"}})),
            React.createElement("p",{className:"pf",style:{fontStyle:"italic",fontSize:14,lineHeight:1.35,opacity:.7,maxWidth:200,marginBottom:4}},"Un filo alla volta."),
            React.createElement("p",{style:{fontSize:11,opacity:.4}},"Biljana Andjelkovic")
          ),
          React.createElement("div",null,
            React.createElement("div",{style:{fontSize:10,letterSpacing:"0.18em",textTransform:"uppercase",opacity:.38,marginBottom:10}},"Atelier"),
            T.ftLinks.map(function(x){return React.createElement("button",{key:x[1],onClick:function(){nav(x[1]);},style:{display:"block",background:"none",border:"none",cursor:"pointer",fontSize:13,fontFamily:"Outfit,sans-serif",color:"rgba(237,232,220,.65)",marginBottom:8,textAlign:"left",padding:0}},x[0]);})
          ),
          React.createElement("div",null,
            React.createElement("div",{style:{fontSize:10,letterSpacing:"0.18em",textTransform:"uppercase",opacity:.38,marginBottom:10}},"Care"),
            T.ftCare.map(function(t){return React.createElement("div",{key:t,style:{fontSize:13,opacity:.65,marginBottom:8}},t);})
          ),
          React.createElement("div",null,
            React.createElement("div",{style:{fontSize:10,letterSpacing:"0.18em",textTransform:"uppercase",opacity:.38,marginBottom:10}},"Follow"),
            React.createElement("a",{href:"https://instagram.com/b_bags_atelje",target:"_blank",rel:"noopener noreferrer",style:{display:"block",color:"rgba(237,232,220,.65)",textDecoration:"none",fontSize:13,marginBottom:4}},"@b_bags_atelje"),
            React.createElement("div",{style:{fontSize:13,opacity:.65,marginTop:10}},"hello@bbags.atelier")
          )
        ),
        React.createElement("div",{style:{display:"flex",justifyContent:"space-between",paddingTop:14,fontSize:11,opacity:.32,flexWrap:"wrap",gap:8}},
          React.createElement("div",null,T.ftCopy)
        )
      )
    ),
    cartOpen&&React.createElement(CartDrawer,{cart:cart,onClose:function(){setCartOpen(false);},onQty:function(id,d){setCart(function(c){return c.map(function(i){return i.id===id?{id:i.id,qty:Math.max(1,i.qty+d)}:i;});});},onRem:function(id){setCart(function(c){return c.filter(function(i){return i.id!==id;});});},onCo:function(){setCartOpen(false);setCoOpen(true);},C:C,T:T}),
    coOpen&&React.createElement(COModal,{cart:cart,onClose:function(){setCoOpen(false);},onDone:function(){setCart([]);},C:C,T:T})
  );
}
