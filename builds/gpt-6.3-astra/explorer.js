/*! The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.


ISC License

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 */
(()=>{function d(e,t,r=42,o=1){return{eye:e,to:t,fov:r,coverage:o}}var y=d([-241,134,215],[-15,70,0],39.5,1.04),At=d([-5,46,213],[-5,47,0],34.6,1.64),Pt=d([-154,124,252],[-9,67,0],41.2,1.26),Bt=d([-173,119,268],[-12,64,0],40.6,1.39),Se=[{id:"overview",name:"Southwest overview",p:y},{id:"west",name:"West front",p:d([-292,34,.03],[-63,71,0],42,.52)},{id:"square",name:"Cathedral square",p:d([-103,3.2,45.9],[-54.5,49.2,-.7],89,1.04)},{id:"south",name:"South elevation",p:d([-5,68,279],[-5,74,0],38,1.04)},{id:"east",name:"Chevet from the east",p:d([239,62,22],[36,58,0],39.3,.95)},{id:"aerial",name:"Aerial plan",p:d([-13,513,.12],[-13,0,0],13.1,2.01)},{id:"rhine",name:"Rhine & bridge",p:d([296,25,-106],[4,47,-23],37.8,1.3)},{id:"nave",name:"Nave looking east",p:d([-54.3,1.86,0],[-8,13.1,0],62,1.02),inside:!0},{id:"vaults",name:"Rib vaults",p:d([-17,5.6,0],[1.4,39.4,0],88,.9),inside:!0},{id:"choir",name:"High choir",p:d([16.13,2.27,0],[43,9.63,0],72,.91),inside:!0},{id:"attic",name:"Roof attic",p:d([-44.32,49.22,.97],[-17,53.2,.44],69,.97),inside:!0},{id:"bells",name:"Bell chamber",p:d([-63.62,54.07,21.06],[-62.96,54.39,16.2],66,1.08),inside:!0},{id:"platform",name:"South tower viewing platform",p:d([-53.23,99.17,18.27],[4,75,2.4],71,1),level:"deck"},{id:"lace",name:"Spire tracery",p:d([-102.1,119,43.2],[-63,119,15],37,.92)},{id:"grave",name:"Crypt chapel",p:d([18.08,-2.39,0],[34.5,-2.93,0],62,1),level:"crypt",cut:-.5,inside:!0},{id:"remains",name:"Excavation walkway",p:d([-46.53,-5.17,0],[-32,-7.28,0],73,1),level:"dig",cut:-4.5,inside:!0}],q=e=>Se.find(t=>t.id===e),re=[{id:"all",name:"All levels",height:"Full model",cut:158,p:y},{id:"tips",name:"Spire tips",height:"157 m",cut:157.5,p:d([-140,160,56],[-63,126,0],44,1.1)},{id:"star",name:"Crossing tower",height:"109 m",cut:110,p:d([40,101,68],[0,81,0],48,.87)},{id:"deck",name:"Viewing platform",height:"97 m",cut:99,p:d([-79,115,34],[-63,97,16.2],54,1.14)},{id:"landing",name:"Stair landing",height:"75 m",cut:86,p:d([-71,99,26],[-63,76.9,16.3],52,1)},{id:"bells",name:"Bell frame",height:"53 m",cut:59,p:d([-71.6,71.72,25.36],[-63,53.1,16.2],53,1.16)},{id:"roof",name:"Roof attic",height:"47 m",cut:62,p:d([-47.5,87.4,26.58],[-29,49.11,0],48,1.36)},{id:"glass",name:"Clerestory",height:"27 m",cut:44,p:d([-8.5,63.2,16.6],[5,26.26,0],71,1.34)},{id:"gallery",name:"Triforium",height:"20 m",cut:26.5,p:d([-29,64.23,20.1],[-23,19,0],55,1.32)},{id:"floor",name:"Cathedral floor",height:"0 m",cut:14.5,p:d([-14,146,18],[-5,1,0],44,1.83)},{id:"crypt",name:"Crypt",height:"\u22124 m",cut:-.5,p:d([25,22,14],[31,-3,0],55,1.59)},{id:"dig",name:"Excavations",height:"\u22128 m",cut:-4.5,p:d([-32,54,29],[-24,-7,0],49,1.85)}],F=e=>re.find(t=>t.id===e);function m(e,t,r,o,l,u,p,x=!1,i=""){let n=typeof p=="string"?q(p):{p,inside:!x||e==="richter"};return r==="dig"&&!n.level&&Object.assign(n,{level:r,cut:F(r).cut}),{id:e,name:t,level:r,zone:o,anchor:l,fact:u,view:n,outside:x,aliases:i}}var H=[m("portal","Main west portal","floor","West front",[-75.62,7.4,0],"Look up from the central doors. The pointed arches step back towards the entrance, while the sculpted gable draws the eye up between the two towers. The medieval drawing known as Plan F helped the nineteenth-century builders complete this front.",d([-98.2,4.88,5.69],[-73,11.9,0],58,1.04),!0,"entrance central doorway"),m("peter","St Peter\u2019s Portal","floor","West front",[-75.4,6.2,16.21],"Under the south tower is the only cathedral portal partly completed in the Middle Ages. Its surviving medieval figures inspired the other portals. Cast-stone copies now protect the originals from the weather.",d([-94.1,3.62,19.44],[-73,8.2,16.2],54,.99),!0,"Petersportal"),m("nave","Nave","floor","Nave",[-41,3.47,0],"Stand on the central axis and follow the shafts up to the ribs. The centre vessel rises to 43.35 m, more than twice the height of its flanking aisles. There are two side aisles on each side.","nave",!1,"vaults"),m("bavarian","Bavarian windows","floor","Nave",[-34.2,10.21,22.62],"Bavaria\u2019s King Ludwig I gave five windows for the south aisle in 1848, six centuries after the foundation stone was laid. The painted glass was made in Munich.",d([-36.7,3.29,9.56],[-34.2,10.74,22.79],64,.92),!1,"Bayernfenster"),m("crossing","Crossing","floor","Transept",[0,2.74,0],"At this square bay the nave meets the north and south arms. Four large bundles of stone shafts frame the crossing altar. The slender star-topped tower stands directly overhead.",d([-12.8,2.04,-2.84],[1.62,9.2,.87],81,1)),m("christopher","St Christopher statue","floor","Transept",[9.12,4.99,15.26],"This painted tuff figure, carved about 1470, is 3.73 m tall. Christopher carries the Christ Child. His position makes sense when you picture the medieval entrance in the eastern aisle of the south transept.",d([14.05,2.34,17.33],[9.07,4.18,15.2],57,.87),!1,"Christophorus Saint Christopher"),m("stalls","Choir stalls","floor","High choir",[20.76,2.09,-4.97],"Two banks of carved oak seats face one another across the choir. There are 104 seats, including places once reserved for the pope and the emperor. Tree rings date the supporting timbers to 1308\u201311.",d([12.37,2.33,1.91],[21,1.93,-4.64],57,1.28)),m("altar","High altar","floor","High choir",[40.87,1.79,0],"The high altar was consecrated to St Peter in 1322. Small white Carrara marble arcades stand out against the black marble facing. A single slab forms the top.",d([35.46,2.28,1.91],[42,1.98,0],46,1.33)),m("shrine","Shrine of the Three Kings","floor","High choir",[46.7,3.79,0],"Behind the altar, three reliquaries form a little golden basilica. The relics came from Milan in 1164. The workshop of Nicholas of Verdun and its successors made the shrine around 1190\u20131220.",d([42.08,3.39,3.51],[46.87,2.91,0],56,1.27),!1,"Magi Dreik\xF6nigenschrein"),m("gero","Gero Cross","floor","Chapel of the Cross",[36.89,5.61,-19.1],"Archbishop Gero donated this monumental wooden crucifix in the tenth century. It survived the old cathedral. The radiant sun and marble altar were added in 1683.",d([29.3,2.31,-19.92],[37,4.45,-19.1],57,.91),!1,"Gerokreuz"),m("madonna","Milan Madonna","floor","Lady Chapel",[34.08,3.38,16.04],"The cathedral workshop carved this painted wooden Madonna around 1280\u201390. Tradition links its name to an earlier figure brought from Milan and lost in the fire of the old cathedral.",d([33.33,2.22,11.75],[34.1,3.17,16.02],53,.98),!1,"Mail\xE4nder Mary"),m("lochner","Stefan Lochner\u2019s Altarpiece of the City Patrons","floor","Lady Chapel",[36.96,2.77,19.09],"Lochner painted the winged altarpiece about 1442 for Cologne\u2019s council chapel. It moved to the cathedral in 1810. During Advent and Lent the wings are closed.",d([31.46,2.28,19.29],[37.24,2.4,19.1],48,1.32),!1,"triptych"),m("ambulatory","Choir ambulatory","floor","Chevet",[54,1.72,4.77],"This passage curves behind the high choir. It lets visitors reach the chapel entrances without crossing the sanctuary or interrupting the choir.",d([55.56,1.9,6.62],[55.89,3.72,-5.82],69,1)),m("chapels","Chevet chapels","floor","Chevet",[65.84,9.78,1.47],"Seven polygonal chapels radiate from the ambulatory. A second, much taller arc of windows rises above them. The double flights of stone arches carry the thrust of the upper vaults out to the piers.",d([132.2,46.36,25.17],[45.6,25.4,0],43,1.2),!0,"apse eastern end"),m("gallery","Inner triforium","gallery","Nave",[-26.6,22.91,-7.07],"A narrow passage runs behind this band of small arches, about 20 m above the church floor. It separates the great arcade from the light of the clerestory.",d([-30.2,19.69,3.4],[-26.6,23.18,-7.3],47,1.28)),m("organ","Swallow\u2019s-nest organ","gallery","Nave",[-34.2,23.3,-4.08],"The nave organ hangs in front of the north wall. Steel rods suspend the case from the roof structure rather than loading the slender masonry below it.",d([-38.11,20.3,6.12],[-34.2,26.3,-5.26],76,1),!1,"swallow's nest organ Schwalbennestorgel"),m("richter","Gerhard Richter window","glass","South transept",[0,33.53,39.77],"Gerhard Richter\u2019s south transept window was installed in 2007. It uses 11,263 squares of mouth-blown glass in 72 colours. Parts of the chance arrangement are mirrored across the window.",d([2.64,22.58,17.99],[0,33.27,39.22],53,.97),!0,"S\xFCdquerhausfenster stained glass"),m("kings","Clerestory of kings","glass","High choir",[52.84,32.1,0],"In the lower part of the high choir windows stand 48 kings, alternately old and young. Light ornament rises above them, turning the east end into a wall of glass.",d([32,24.21,0],[51.13,32.79,0],68,1.22)),m("buttress","Flying buttresses","glass","South aisle",[-30.4,34.43,18.4],"Each inclined arch spans the space above an aisle roof. The loads travel down through a succession of piers, weighted at their tops with carved pinnacles.",d([-47.31,44.79,45.1],[-30.4,31.91,16.99],47,1.12),!0),m("vault","Rib vaults","glass","Nave",[-18.92,42.75,0],"The dark diagonal ribs meet at bosses high above the floor. The narrow rectangular bays of the nave open into a square vault over the crossing.","vaults"),m("truss","Roof truss","roof","Nave roof",[-29.47,53.41,0],"The steep lead covering rests on nineteenth-century ironwork rather than the traditional timber frame. A catwalk runs between the repeated triangular trusses above the vaults.","attic",!1,"iron roof attic"),m("eaves","Roof gallery","roof","North aisle",[-22.81,47.19,-8.35],"The exterior roof walk runs about 47 m above the square. The stone parapet is pierced, like a miniature version of the tracery in the windows below.",d([-42.31,53.87,-26.58],[-21.26,45.53,-7.59],45,1.2),!0,"lead roof"),m("bell","St Peter\u2019s Bell (Petersglocke)","bells","South tower",[-63,54.2,16.22],"Cologne\u2019s \u201CDicker Pitter\u201D weighs about 24 tonnes and measures 3.22 m across. Heinrich Ulrich cast it in Apolda in May 1923, despite the date 1922 on the inscription.","bells",!1,"St Peter's Bell Petersglocke"),m("stair","Metal stair","landing","South tower",[-62,79.1,17.13],"Just under 75 m up, the narrow spiral gives way to a metal stair. The change of material marks the last stage of the climb inside the octagonal tower.",d([-68.6,76,20.52],[-63.1,82.03,16.19],67,1)),m("platform","South tower viewing platform","deck","South tower",[-65.81,97.98,24.67],"After 533 steps the platform circles the south tower at 97.25 m. From here the nave roof lies far below, with the crossing tower, the Rhine and the railway bridge beyond.","platform",!0,"lookout climb"),m("lantern","Crossing tower","star","Roof crossing",[0,85.47,0],"An open lantern and a needle-like spire mark the intersection of nave and transept. Its gilded star reaches 109.12 m, well below the twin western spires.",d([24.8,91.35,37.06],[0,87.26,0],61,.88),!0,"gilded star Vierungsturm"),m("spire","Openwork spires","tips","West towers",[-68.15,120.23,17.66],"Eight ribs climb each spire. Between them, stone circles and lobed openings replace a solid roof. Small projecting leaves, called crockets, mark the edges all the way up.","lace",!0,"tracery"),m("crown","North tower finial","tips","West towers",[-63,154.9,-16.2],"A stone cross-flower crowns each spire. The north tower stands 157.18 m high, just four centimetres lower than the south tower.",d([-75.61,155.77,-7.98],[-63,153.14,-16.21],42,.89),!0,"Kreuzblume"),m("crypt","Crypt","crypt","Beneath the choir",[35.2,-2.75,0],"The present crypt is modern. Built in 1960 to a design by Willy Weyres, its three aisles lead to an iron screen in front of the archbishops\u2019 burial vault.","grave"),m("excavations","Excavations","dig","Below the nave",[-29.4,-6.19,1.25],"Excavation beneath the church began in 1946. The passages now cover about 4,000 m\xB2 and reveal structures dating back to Roman Cologne.","remains",!1,"Domgrabung"),m("old","Old Cathedral","dig","Below the crossing",[5.83,-7.1,3.47],"The Carolingian church, consecrated in 873, had a choir and apse at each end. Look for the smaller, double-ended footprint among the later Gothic foundations.",d([-1,4.61,8.9],[2,-7.31,0],61,1.41))],be=e=>H.find(t=>t.id===e),P=["portal","nave","crossing","shrine","richter","chapels","truss","platform"].map(be),k=[{name:"Spiral stair",height:"0 m",text:"Enter the south tower. The stone steps wind tightly round a central shaft.",pos:[-69.36,1.16,22.2],p:d([-122,55,82],[-63,48,16.2],68,.7)},{name:"Bell frame",height:"\u224853 m",text:"The stair passes St Peter\u2019s Bell, the largest bell in the cathedral.",pos:[-69.36,53,22.2],p:d([-95,54,51],[-63,53,16.2],50,.91)},{name:"Metal stair",height:"\u224875 m",text:"Leave the spiral and cross to the open metal flights inside the octagon.",pos:[-65.8,74.6,17.17],p:d([-90,85,42],[-63,80,16.2],57,.98)},{name:"Viewing platform",height:"97.25 m",text:"Step out at the base of the openwork spire. The Rhine is to the east.",pos:[-63,97.68,24.61],p:d([-88,107,41],[-63,96,16.2],49,1.04)}],oe=[{name:"South tower",value:"157.22 m",at:[-63,156.6,16.2],offset:[-128,17]},{name:"Crossing tower",value:"109.12 m",at:[0,108.87,0],offset:[107,-34]},{name:"Tower climb",value:"533 steps",at:[-65,97.3,24],offset:[-143,-9]},{name:"Nave vault",value:"43.35 m",at:[-26.6,43.35,7.6],offset:[-36,-64]},{name:"Overall width",value:"86.25 m",at:[0,4,42.85],offset:[71,48]},{name:"Overall length",value:"144.58 m",at:[65.9,2,0],offset:[109,12]},{name:"West fa\xE7ade",value:"61.54 m",at:[-74,12,0],offset:[-106,-13]}];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Lt=(e,t,r=[])=>{let o=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(t).forEach(l=>{o.setAttribute(l,String(t[l]))}),r.length&&r.forEach(l=>{let u=Lt(...l);o.appendChild(u)}),o},ye=([e,t,r])=>Lt(e,t,r);/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var f={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ke=["svg",f,[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Me=["svg",f,[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ae=["svg",f,[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Pe=["svg",f,[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"}],["circle",{cx:"12",cy:"13",r:"3"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Be=["svg",f,[["path",{d:"M20 6 9 17l-5-5"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Le=["svg",f,[["path",{d:"m6 9 6 6 6-6"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Te=["svg",f,[["path",{d:"m15 18-6-6 6-6"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Fe=["svg",f,[["path",{d:"m9 18 6-6-6-6"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var De=["svg",f,[["path",{d:"M10 9h4"}],["path",{d:"M12 7v5"}],["path",{d:"M14 22v-4a2 2 0 0 0-4 0v4"}],["path",{d:"M18 22V5.618a1 1 0 0 0-.553-.894l-4.553-2.277a2 2 0 0 0-1.788 0L6.553 4.724A1 1 0 0 0 6 5.618V22"}],["path",{d:"m18 7 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.618a1 1 0 0 1 .553-.894L6 7"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var fe=["svg",f,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Re=["svg",f,[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var qe=["svg",f,[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var He=["svg",f,[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $e=["svg",f,[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var le=["svg",f,[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Oe=["svg",f,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var se=["svg",f,[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ue=["svg",f,[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ee=["svg",f,[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ie=["svg",f,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ve=["svg",f,[["line",{x1:"4",x2:"20",y1:"12",y2:"12"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ze=["svg",f,[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ge=["svg",f,[["path",{d:"M5 12h14"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var We=["svg",f,[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ne=["svg",f,[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Xe=["svg",f,[["polygon",{points:"3 11 22 2 13 21 11 13 3 11"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ke=["svg",f,[["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}],["path",{d:"M10.4 21.9a10 10 0 0 0 9.941-15.416"}],["path",{d:"M13.5 2.1a10 10 0 0 0-9.841 15.416"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var je=["svg",f,[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ze=["svg",f,[["polygon",{points:"6 3 20 12 6 21 6 3"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _e=["svg",f,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Je=["svg",f,[["circle",{cx:"6",cy:"19",r:"3"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"}],["circle",{cx:"18",cy:"5",r:"3"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Qe=["svg",f,[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"}],["path",{d:"m14.5 12.5 2-2"}],["path",{d:"m11.5 9.5 2-2"}],["path",{d:"m8.5 6.5 2-2"}],["path",{d:"m17.5 15.5 2-2"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ye=["svg",f,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var et=["svg",f,[["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var tt=["svg",f,[["path",{d:"M11 16.586V19a1 1 0 0 1-1 1H2L18.37 3.63a1 1 0 1 1 3 3l-9.663 9.663a1 1 0 0 1-1.414 0L8 14"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var at=["svg",f,[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var rt=["svg",f,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var sa={ArrowLeft:ke,ArrowRight:Me,Box:Ae,Camera:Pe,Check:Be,ChevronDown:Le,ChevronLeft:Te,ChevronRight:Fe,Church:De,CircleHelp:fe,Compass:Re,Eye:qe,Footprints:He,Hand:$e,House:le,Info:Oe,Layers:se,Map:Ee,MapPin:Ue,Maximize:Ie,Menu:Ve,Minimize:ze,Minus:Ge,Moon:We,Mouse:Ne,Navigation:Xe,Orbit:Ke,Pause:je,Play:Ze,Plus:_e,Route:Je,Ruler:Qe,ScanEye:Ye,Search:et,Slice:tt,Sun:at,X:rt},ot={};function v(e){if(!ot[e]){let t=ye(sa[e]);t.classList.add("icon"),t.setAttribute("aria-hidden","true"),ot[e]=t.outerHTML}return ot[e]}var ft=(e,t="")=>`<span class="end">${t}${v(e)}</span>`,Dt='<span class="end"><span class="switch"></span></span>',de=(e,t,r,o="")=>`<button data-action="${e}" class="square" title="${t}" aria-label="${t}" ${o}>${v(r)}</button>`,W=(e,t="main")=>`<div class="drawer-head">
  ${de(t,t==="places"?"Back to places":"Back to menu","ArrowLeft")}<h2 tabindex="-1">${e}</h2>
  ${de("dismiss","Close panel","X")}</div>`,Tt=(e,t,r,o)=>`<button class="menu-item pick" data-action="${e}">${v(o)}
  <span><small>${t}</small><strong>${r}</strong></span>${ft("ChevronDown")}</button>`,Q=(e,t,r,o=ft("ChevronRight"),l="")=>`<button class="menu-item" data-action="${e}" ${l}>${v(r)}${t}${o}</button>`,lt=e=>e.id==="all"?"Full model":`\u2248 ${e.height}`,Rt=e=>`<div class="kicker">${e.zone}</div>
  <h3>${e.name}</h3><div class="byline">${v("Layers")}${F(e.level).name} \xB7 ${lt(F(e.level))}</div>
  <p>${e.fact}</p>`,da=`<button class="primary wide" data-action="fly">${v("Navigation")}Fly to</button>`;function qt(e,t){let r=F(e.level),o=e.manual&&e.cut<158?`Cut at ${e.cut} m`:r.name;return`
    ${t?'<div class="small-label">Interactive floor plan</div>':Tt("views","Viewpoint",e.name,"Camera")}
    ${Tt("levels","Level",o,"Layers")}
    <hr>
    ${Q("places","Places","MapPin",ft("ChevronRight",`<span class="count">${H.length}</span>`))}
    ${t?"":`${Q("section","Sections","Slice")}
    ${Q("facts","Key facts","Ruler",Dt,`aria-pressed="${e.facts}"`)}
    ${Q("climb","Tower climb","Footprints")}
    <button class="primary tour-start" data-action="tour">${v("Route")}Guided tour</button>`}
    <button data-action="collapse" class="collapse" title="Collapse menu" aria-label="Collapse menu">${v("ChevronLeft")}</button>`}function Ht(e){return`${W("Sections")}
    <div class="story">
      <label class="cut-label" for="cut">Horizontal cut<output for="cut" id="height">${e.cut===158?"Full height":e.cut+" m"}</output></label>
      <input type="range" id="cut" class="wide" aria-label="Horizontal cut height in metres" min="-8" max="${158}" step="0.5" value="${e.cut}">
      <div class="ends"><span>\u22128 m</span><span>${158} m</span></div>
      <p>Slide down to remove the layers above the cut. Below zero, explore the crypt and excavations.</p>
    </div>
    <hr>
    ${Q("long","Longitudinal cut","Slice",Dt,`aria-pressed="${e.long}"`)}
    <div class="subnote">Open the south side along the east\u2013west axis to see the nave, galleries and roof frame.</div>
    <button data-action="uncut" class="primary wide">Remove cuts</button>`}function st(e,t){let r=t?re:Se,o="";for(let[l,u]of r.entries()){let p=t?u.id===e.level&&!e.manual:u.name===e.name;!t&&[0,7,14].includes(l)&&(o+=`<div class="small-label">${l===0?"From outside":l===7?"Inside & above":"Below ground"}</div>`),o+=`<button class="choice" data-${t?"level":"view"}="${u.id}" aria-current="${p}">
      ${u.name}<span class="end">${t?lt(u):""}${p?v("Check"):""}</span></button>`}return`${W(t?"Levels":"Viewpoints")}
    <div class="scroll">${o}</div>
    ${t?'<div class="subnote">Approximate heights above the cathedral floor. Underground depths are estimates.</div>':""}`}function $t(){return`${W("Places")}
    <label class="search-box">${v("Search")}
      <input type="search" aria-label="Search places" id="search" autocomplete="off" placeholder="Search places or levels">
    </label>
    <div class="sr-only" id="result-count" aria-live="polite"></div>
    <div class="scroll" id="index"></div>`}var Ft=e=>e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’\-]/g,"");function dt(e,t){let r=Ft(e.trim()),o=re.slice(1).reverse().sort((x,i)=>+(i.id===t)-+(x.id===t)),l="",u=0;for(let x of o){let i=H.filter(n=>n.level===x.id&&Ft([n.name,n.zone,x.name,n.aliases].join(" ")).includes(r));if(i.length){u+=i.length,l+=`<h3 class="small-label">${x.name} \xB7 ${lt(x)}</h3>`;for(let n of new Set(i.map(h=>h.zone))){l+=`<div class="zone-title">${n}</div>`;for(let h of i.filter(C=>C.zone===n))l+=`<button class="result" data-place="${h.id}">${h.name}${v("ChevronRight")}</button>`}}}document.getElementById("result-count").textContent=`${u} matching places`;let p=document.getElementById("index");p.innerHTML=l||'<p class="subnote">No matches. Try a name such as \u201CGero\u201D or a zone such as \u201CNave\u201D.</p>',p.scrollTop=0}function Ot(e,t){return`${W("Place details","places")}<div class="story">${Rt(e)}
    ${t?"":da}<button class="text-action" data-action="reveal">${v("Layers")}Show this level</button></div>`}function Ut(e){let t=P[e.step];return`${W(`Guided tour \xB7 ${e.step+1} / ${P.length}`)}
    <div class="story">
      ${Rt(t)}
      <button class="text-action" data-action="repeat">${v("Navigation")}Return to viewpoint</button>
      <div class="stops" aria-hidden="true">${P.map((r,o)=>`<span class="${o<=e.step?"visited":""}"></span>`).join("")}</div>
    </div>
    <div class="actions">
      ${de("previous","Previous stop","ChevronLeft",e.step?"":"disabled")}
      <button class="primary" data-action="play">${e.playing?v("Pause")+"Pause":v("Play")+"Play"}</button>
      ${e.step<P.length-1?de("next","Next stop","ChevronRight"):'<button data-action="finish">Finish</button>'}
    </div>`}function Et(e){return`${W("Tower climb")}
    <div class="story"><div class="kicker">South tower</div>
      <h3>533 steps</h3>
      <p>Follow the gold line from the square to the viewing platform.</p></div>
    ${k.map((t,r)=>`<button data-stage="${r}" aria-current="${e.step===r}" class="stage">
      <span class="num">${r+1}</span>${t.name}<span class="end">${t.height}</span></button>`).join("")}
    <div class="story"><p>${k[e.step].text}</p>
    <button class="primary wide" data-action="${e.step===k.length-1?"lookout":"up"}">
      ${e.step===k.length-1?"See the view":"Next stage"}${v("ArrowRight")}</button></div>`}var It=`<p>Work on the Gothic cathedral began in 1248. The builders completed the twin towers in 1880, and UNESCO inscribed the cathedral on the World Heritage List in 1996.</p>
  <p><strong>An approximate educational model, not a survey.</strong> Heights in the guide are published figures or rounded estimates. The underground layout, stair route, cityscape and lighting are interpretive.</p>
  <h3>Sources &amp; credits</h3>
  <ul>
    <li><a href="https://www.koelner-dom.de/erleben/der-dom-in-zahlen" target="_blank" rel="noopener noreferrer">Cologne Cathedral \xB7 The cathedral in figures</a> \u2014 dimensions and tower heights.</li>
    <li>Cathedral guide: <a href="https://www.koelner-dom.de/kunstwerke" target="_blank" rel="noopener noreferrer">works of art</a>,
      <a href="https://www.koelner-dom.de/besuchen/turmbesteigung" target="_blank" rel="noopener noreferrer">tower climb</a>,
      <a href="https://www.koelner-dom.de/erleben/petersglocke" target="_blank" rel="noopener noreferrer">St Peter\u2019s Bell</a> and
      <a href="https://www.koelner-dom.de/erleben/domgrabung" target="_blank" rel="noopener noreferrer">excavations</a>.</li>
    <li><a href="https://whc.unesco.org/en/list/292/" target="_blank" rel="noopener noreferrer">UNESCO World Heritage Centre</a> and
      <a href="https://en.wikipedia.org/wiki/Cologne_Cathedral" target="_blank" rel="noopener noreferrer">Wikipedia</a> \u2014 history and architecture.</li>
    <li>Wikimedia Commons study material: Hasak\u2019s 1911 plan, the medieval west elevation (Plan F), Boisser\xE9e\u2019s sections and the supplied cathedral photographs.</li>
  </ul>
  <p class="subnote">All building geometry, glass patterns, materials and plans are generated here in code. No reference photographs, artwork reproductions or external 3D models are bundled. Rendered with Three.js (MIT); icons by Lucide (ISC).</p>`,Vt=`<p>Use the mouse or touch the cathedral to explore. Select a place marker for its story, then choose <strong>Fly to</strong> for a closer view.</p>
  <dl><dt>Orbit</dt><dd>Drag or arrow keys</dd><dt>Pan</dt><dd>Shift + drag or Shift + arrows</dd>
    <dt>Zoom</dt><dd>Scroll or + / \u2212</dd><dt>Focus</dt><dd>Double-click a surface</dd>
    <dt>Touch</dt><dd>Drag, two-finger pan, pinch</dd><dt>Home / reset</dt><dd>H</dd>
    <dt>Hotspots / map</dt><dd>P / M</dd><dt>Hide controls</dt><dd>F</dd>
    <dt>Back / show controls</dt><dd>Esc</dd><dt>Help</dt><dd>?</dd></dl>
  <p>Tab to the scene to use the camera keys. In the minimap, use the arrows to pick a spot and Enter to move there. The arrow shows your position and direction; distant views are shown at the edge.</p>
  <p>Levels remove the structure above each storey. Switch to <strong>Exterior</strong> for the complete silhouette, or use <strong>Sections</strong> for a continuous cut.</p>`;var ut=45.599999999999994,N=[-1,1],zt=Math.PI,nt=zt/7,ua=Array.from({length:7},(e,t)=>(t-3)*nt),it=(e,t,r)=>[e+r*Math.cos(t),r*Math.sin(t)],Gt=21.4,ue=Math.tan(nt/2)*Gt,ia=[[-ue,0],[-ue,2.4],[-3.8,5.1],[-1.47,6.52],[1.47,6.52],[3.8,5.1],[ue,2.4],[ue,0]],pt=ua.map(e=>{let[t,r]=it(38,e,Gt);return ia.map(([o,l])=>[t+l*Math.cos(e)-o*Math.sin(e),r+l*Math.sin(e)+o*Math.cos(e)])}),mt=Array.from({length:6},(e,t)=>[-7*7.6+t*7.6,-6*7.6+t*7.6]),xt=Array.from({length:5},(e,t)=>[(t+1)*7.6,(t+2)*7.6]),Oo=[[-72.8,-63],[-63,-7*7.6]],na=[[7.6,2*7.6],[2*7.6,3*7.6],[3*7.6,4*7.6],[4*7.6,39.2]],Y=Array.from({length:8},(e,t)=>{let r=t*nt-zt/2;return{a:r,inner:it(ut,r,7.6),outer:it(38,r,2*7.6)}}),E=[];for(let e of N){for(let t of[-63,...mt.map(r=>r[0]),-7.6,...xt.map(r=>r[0]),ut])E.push([t,e*7.6,!0]),t<ut&&Math.abs(t)>7.6&&E.push([t,e*2*7.6,!1]);for(let t of N)for(let[,r]of na.slice(0,-1))E.push([t*7.6,e*r,!0]),r>2*7.6&&E.push([t*2*7.6,e*r,!1])}for(let e of Y.slice(1,-1))E.push([...e.inner,!0],[...e.outer,!1]);var Wt=[[-72.8,-25.3],[-7*7.6,-25.3],[-7*7.6,-3*7.6],[-2*7.6,-3*7.6],[-2*7.6,-39.2],[2*7.6,-39.2],[2*7.6,-3*7.6],[38,-3*7.6],...pt.flat(),[38,3*7.6],[2*7.6,3*7.6],[2*7.6,39.2],[-2*7.6,39.2],[-2*7.6,3*7.6],[-7*7.6,3*7.6],[-7*7.6,25.3],[-72.8,25.3]];var Kt=e=>e.map(t=>t.map(r=>+r.toFixed(2)).join(",")).join(" "),B=e=>`<polyline points="${Kt(e)}"/>`,$=(e,t,r)=>`<circle cx="${e}" cy="${t}" r="${r}"/>`,ie=(e,t)=>Math.min(t,Math.max(-t,e));function pa(){let e="";for(let t of N){for(let r of[1,2]){let o=t*r*7.6;e+=B([[-71.83,o],[-7.6,o]])+B([[7.6,o],[r===1?6*7.6:5*7.6,o]]),e+=B([[o,-39.2],[o,-7.6]])+B([[o,7.6],[o,39.2]])}for(let[r,o]of[...mt,...xt])e+=B([[r,t*7.6],[o,-t*7.6]]),Math.abs(r)>7.6&&Math.abs(r)<=38+2*7.6&&(e+=B([[r,t*7.6],[r,t*3*7.6]]));e+=`<rect x="${-72}" y="${t*16.2-9}" height="18" width="18"/>${$(-63,t*16.2,6.7)}`,e+=B([[t*7.6,7.6],[-t*7.6,-7.6]])}e+=B(Y.map(t=>t.inner))+B(Y.map(t=>t.outer));for(let t of Y)e+=B([[38+7.6,0],t.inner,t.outer]);for(let t of pt)e+=B([t[0],t.at(-1)]);return`<polygon points="${Kt(Wt)}" class="walls"/>
    <g class="bays">${e}</g>
    <g class="piers">${E.map(([t,r,o])=>$(t,r,o?1.02:.76)).join("")}</g>`}function ma(e){return e==="crypt"?`<rect class="walls active" x="16" y="-8.6" width="30" height="17.2"/>
    <g class="piers">${N.map(t=>Array.from({length:5},(r,o)=>$(18.4+5.1*o,t*3.44,.65)).join("")).join("")}</g>
    <path class="bays" d="M40 -8v16 M35 -2v4"/>`:e==="dig"?`<rect class="walls active" x="-64" y="-18" width="80" height="36"/>
    <g class="piers">${N.map(t=>Array.from({length:9},(r,o)=>$(-56+o*7.6,t*7.6,1.69)).join("")).join("")}</g>
    <path class="bays" d="M-55 -5H3a5 5 0 0 1 0 10h-58a5 5 0 0 1 0 -10zM-61 0H14"/>`:["deck","landing","bells","tips"].includes(e)?`<g class="zone">${$(-63,16.2,9.2)}${e==="tips"?$(-63,-16.2,9.2):""}</g>`:e==="star"?`<g class="zone">${$(0,0,7.6)}</g>`:["glass","gallery","roof"].includes(e)?'<path class="zone" d="M-72 -7H-7V-39H7V-7H45a7 7 0 0 1 0 14H7V39H-7V7H-72Z"/>':""}var ee=class{constructor(t,r,o=!1){if(this.el=t,this.big=o,t.innerHTML=`<svg class="plan" viewBox="-106 -59 204 118" aria-hidden="true">
      <g class="outline">${pa()}</g><g class="highlight"></g>
      <g class="directions"><text x="-4" y="-48">N</text><text x="88" y="3">E</text>
      <text x="-4" y="55">S</text><text x="-95" y="3">W</text></g>
      <g class="dots"></g>
      ${o?"":`<g class="cursor"><path d="M0 0L24 -14A28 28 0 0 1 24 14Z" class="cone"/>
      <path d="M10 0L-4 5L-1 0L-4 -5Z" class="heading"/></g>
      <path class="reticle" d="M-5 0H5M0 -5V5"/>`}</svg>`,this.svg=t.querySelector("svg"),this.cursor=this.svg.querySelector(".cursor"),this.dots=this.svg.querySelector(".dots"),o)return;let l=-3,u=0,p=()=>this.svg.querySelector(".reticle").setAttribute("transform",`translate(${l} ${u})`);this.reset=()=>{l=-3,u=0,p()},p(),t.addEventListener("click",x=>{if(x.detail){let i=new DOMPoint(x.clientX,x.clientY).matrixTransform(this.svg.getScreenCTM().inverse());l=ie(i.x+4,80)-4,u=ie(i.y,49),p()}r(l,u)}),t.addEventListener("keydown",x=>{let i=x.shiftKey?2:7.6,n={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[x.key];n&&(x.preventDefault(),l=ie(l+4+n[0]*i,80)-4,u=ie(u+n[1]*i,49),p())})}show(t,r,o){this.el.dataset.level=t,this.svg.querySelector(".highlight").innerHTML=ma(t),this.dots.innerHTML=r.map(l=>`<g data-id="${l.id}" class="${l.id===o?"here":""}">
      ${$(l.anchor[0],l.anchor[2],l.id===o?3.34:1.94)}</g>`).join("")}position(t,r){let[o,,l]=t,u=Math.max(1,Math.abs(o+4)/81,Math.abs(l)/43.5),p=Math.atan2(r[2]-l,r[0]-o)*180/Math.PI;this.cursor.setAttribute("transform",`translate(${(o+4)/u-4} ${l/u}) rotate(${p})`),this.el.dataset.edge=String(u>1)}};function ct(e,t,r){e.style.transform=`translate(${Math.round(t)}px,${Math.round(r)}px) translate(-50%,-50%)`}function ht([e,t,r,o],l){return l.some(u=>e<u[2]&&r>u[0]&&t<u[3]&&o>u[1])}function jt(e,t){let r=document.createElement("button");return r.className="pin",r.hidden=!0,r.dataset.poi=e.id,r.setAttribute("aria-label",e.name),r.addEventListener("click",()=>t(e)),r}function Zt(e,t,r,o,l){e.classList.toggle("active",l),e.classList.toggle("below",r<78),e.classList.toggle("at-left",t<112),e.classList.toggle("at-right",t>o-112),ct(e,t,r),e.hidden=!1}function xa(e,t,r){let[o,l,u]=r,p=e.mode==="interior"&&e.cut===158,x=e.mode==="exterior"&&e.cut===158&&!e.long;return t.filter(i=>{if(i.id===e.selected?.id||e.level!=="all")return!0;if(x){if(!i.outside)return!1;if(i.id==="crown")return l>145&&o>-175;if(["peter","portal"].includes(i.id))return o<-74;if(i.id==="richter")return u>38;if(i.id==="chapels")return o>8||l>160;if(i.id==="eaves")return u<-3;if(i.id==="buttress")return u>5;if(i.id==="platform")return u>=0||l>111}if(p){if(l>45)return Math.abs(l-i.anchor[1])<14;if(i.outside&&i.id!=="richter"||i.level==="roof"||i.anchor[1]>44||Math.hypot(i.anchor[0]-o,i.anchor[2]-u)>62)return!1}return!0}).sort((i,n)=>+(n.id===e.selected?.id)-+(i.id===e.selected?.id)||(i.id==="portal"?-1:n.id==="portal"?1:0))}var me=class{constructor(t){this.root=document.getElementById("labels"),this.pinNodes=new Map;for(let r of H){let o=jt(r,t);this.pinNodes.set(r,o),document.getElementById("pins").append(o)}this.lines=document.getElementById("leaders"),this.notes=document.getElementById("figures"),this.notes.innerHTML=oe.map(r=>`<div class="annotation"><strong>${r.value}</strong>${r.name}</div>`).join(""),this.lines.innerHTML=oe.map(()=>'<g><line/><circle r="4"/></g>').join(""),this.stages=document.getElementById("stage-markers"),this.stages.innerHTML=k.map((r,o)=>`<div class="stage-marker">${o+1}</div>`).join(""),this.cards=[...document.querySelectorAll("main .card,#move-help")]}measure(){let t=this.root.getBoundingClientRect();this.w=t.width,this.h=t.height,this.reserved=this.cards.map(r=>r.getBoundingClientRect()).filter(r=>r.width>0).map(r=>[r.left-4,r.top-t.top-4,r.right+4,r.bottom-t.top+4])}update(t,r,o,l){if(t.clean)return;let u=[...this.reserved],p=this.w,x=this.h;if(this.stages.hidden=!t.route,this.lines.style.display=t.facts?"":"none",this.notes.hidden=!t.facts,t.route&&k.forEach(({pos:n},h)=>{let C=this.stages.children[h],b=l(n);C.hidden=!b,C.classList.toggle("current",t.step===h),b&&ct(C,...b)}),t.facts){let n=p>970?59:51;oe.forEach(({at:h,offset:C},b)=>{let D=this.notes.children[b],V=this.lines.children[b],Z=l(h),[T,z]=Z||[-1,-1],ve=!1;if(T>=0&&T<p&&z>=0&&z<x){let yt=[C,[-C[0],C[1]],[0,-82],[0,82]];for(let G=1;G<=3;G++)for(let _=0;_<10;_++){let R=Math.PI*.2*_;yt.push([Math.cos(R)*(74+G*35),Math.sin(R)*(45+G*26)])}for(let[G,_]of yt){let R=Math.min(p-n-7,Math.max(n+7,T+G)),J=Math.min(x-34,Math.max(34,z+_)),kt=[R-n,J-28,R+n,J+28];if(Math.abs(R-T)<n+6&&Math.abs(J-z)<31||ht(kt,u))continue;u.push(kt),ct(D,R,J);let[ae,Mt]=V.children;ae.setAttribute("x1",T),ae.setAttribute("y1",z),ae.setAttribute("x2",R),ae.setAttribute("y2",J),Mt.setAttribute("cx",T),Mt.setAttribute("cy",z),ve=!0;break}}D.hidden=!ve,V.style.display=ve?"":"none"})}let i=new Set;if(t.pins&&!t.route&&!t.facts&&t.panel!=="tour")for(let n of xa(t,r,o)){if(t.focused&&t.selected)continue;let h=l(n.anchor);if(!h)continue;let[C,b]=h,D=[C-19,b-19,C+19,b+19];C<17||C>p-17||b<17||b>x-17||ht(D,u)||(i.add(n),u.push(D),Zt(this.pinNodes.get(n),C,b,p,n===t.selected))}for(let[n,h]of this.pinNodes)!i.has(n)&&!h.hidden&&(h.hidden=!0)}};function _t(e,t,r,o){let l=document.getElementById("flat-pins"),u=e.svg,p=l.getBoundingClientRect(),x=u.getScreenCTM(),i=[];l.replaceChildren();for(let n of[...t].sort((h,C)=>+(C===r)-+(h===r))){let h=jt(n,o),[C,,b]=n.anchor,D=new DOMPoint(C,b).matrixTransform(x),V=D.x-p.left,Z=D.y-p.top,T=[V-14,Z-14,V+14,Z+14];ht(T,i)||(i.push(T),l.append(h),Zt(h,V,Z,p.width,n===r))}}var s=e=>document.getElementById(e),M=s("drawer"),Jt=s("world"),Qt=[...document.querySelectorAll("[data-mode]")],I=matchMedia("(max-width:660px)"),Ct=()=>({panel:"main",collapsed:I.matches,clean:!1,mode:"exterior",name:q("overview").name,level:"all",cut:158,manual:!1,long:!1,night:!1,hour:15.5,pins:!0,map:!0,facts:!1,selected:null,focused:!1,query:"",playing:!1,step:0,route:!1}),a=Ct(),S,wt,ge,K=[],ce=y.eye,he=y.to,j=!1,A=!1,vt=new ee(s("map"),Ca),St=new me(ra);document.querySelectorAll("[data-icon]").forEach(e=>e.outerHTML=v(e.dataset.icon));s("seal").append(document.querySelector(".identity svg").cloneNode(!0));function bt(){let e=Math.round(a.hour*60),t=`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`;s("clock").textContent=a.night?"Night":t,s("time").setAttribute("aria-valuetext",t),s("night").setAttribute("aria-pressed",a.night),s("night").title=a.night?"Return to daylight":"Night lighting"}function ca(e,t,r){ce=e,he=t,a.clean||(a.map&&vt.position(e,t),St.update(a,K,e,r)),j||(j=!0,s("loading").hidden=!0,document.body.inert=!1)}function Yt(){if(A){_t(wt,K,a.selected,ra);return}if(!S)return;let e=Jt.clientWidth,t=a.clean||a.collapsed?0:M.offsetWidth,r=a.clean?0:Math.max(0,(t-66)*.49);S.resize(I.matches?Math.min(r,e*.136):r),St.measure()}function U(e,t=!1){let r=F(a.level);s("level-name").textContent=a.manual&&a.cut<158?`Cut at ${a.cut} m`:r.name,s("level-name").title=`${r.name}${a.level==="all"?"":" \xB7 \u2248 "+r.height}`,Qt.forEach(l=>l.setAttribute("aria-pressed",l.dataset.mode===a.mode));let o=a.pins&&!a.facts&&!a.route&&a.panel!=="tour"&&!a.focused;s("markers").setAttribute("aria-pressed",o),s("markers").title=(o?"Hide":"Show")+" hotspots (P)",s("markers").disabled=a.route||a.panel==="tour",s("map-toggle").setAttribute("aria-pressed",a.map),s("guide").hidden=!a.map,s("time").value=a.hour,bt(),document.body.classList.toggle("clean",a.clean),s("restore").hidden=!a.clean,M.hidden=a.collapsed,s("show-menu").hidden=!a.collapsed,s("move-help").hidden=a.panel!=="main"||a.facts||a.name!==q("overview").name,K=H.filter(l=>a.long&&l.anchor[2]>.02||a.manual&&l.anchor[1]>a.cut?!1:a.level==="all"?l.anchor[1]>=0:l.level===a.level),A?wt.show(a.level,K,a.selected?.id):(vt.show(a.level,K,a.selected?.id),S.configure(a),e&&S.fly(e,t)),Yt()}function ha(e){M.hidden?s("show-menu").focus({preventScroll:!0}):(M.querySelector(e)||M.querySelector("button"))?.focus({preventScroll:!0})}function c(e,t="h2",r=null,o=!1){let l=M.dataset.panel;e!=="tour"&&te(),e!=="detail"&&e!=="tour"&&(a.selected=null,a.focused=!1),e!=="climb"&&a.route&&(a.route=!1,r||(L(),r=y)),a.panel=e,M.dataset.panel=e,e!=="main"&&(a.collapsed=!1);let u={main:()=>qt(a,A),views:()=>st(a,!1),levels:()=>st(a,!0),places:$t,detail:()=>Ot(a.selected,A),tour:()=>Ut(a),climb:()=>Et(a),section:()=>Ht(a)}[e];if(M.innerHTML=u(),M.scrollTop=0,e==="places"&&(s("search").value=a.query,dt(a.query,a.level)),U(r,o),t){let p=t;e==="main"&&t==="h2"&&(p=`[data-action="${{tour:"tour",climb:"climb",detail:"places",section:"section",views:"views",levels:"levels",places:"places"}[l]||"views"}"]`),ha(p)}}function L(){Object.assign(a,{mode:"exterior",level:"all",cut:158,long:!1,manual:!1,name:q("overview").name,route:!1,facts:!1,focused:!1})}function ea(){clearTimeout(ge),Object.assign(a,Ct()),vt.reset(),A&&(a.level="floor"),c("main",null,y),s("status").textContent="Back at the starting view.",document.activeElement===document.body&&s("home").focus()}function we(e){L(),a.level=e.level||"all",a.cut=e.cut??158,a.mode=e.inside?"interior":"exterior",a.name=e.name}function ta(e){let t=q(e);we(t),I.matches&&(a.collapsed=!0),c("main",void 0,t.p),s("status").textContent=t.name}function ga(e){L();let t=y;if(e==="interior"){let r=q("nave");we(r),t=r.p}else e==="xray"&&(a.mode=e,a.name="X-ray overview",t=Pt);c("main",null,t)}function aa(e){let t=F(e);L(),a.pins=!0,a.level=e,a.cut=t.cut,t.cut<0&&(a.mode="interior"),e!=="all"&&(a.name=`${t.name} view`),I.matches&&(a.collapsed=!0),c("main",'[data-action="levels"]',t.p),s("status").textContent=`${t.name}. ${K.length} places.`}function Ca(e,t){let r=a.cut<0,o=a.cut===158;if(a.route&&L(),r){let i=a.level==="crypt";e=i?Math.min(45,Math.max(17,e)):Math.min(15,Math.max(-62,e)),t=Math.max(i?-8:-17,Math.min(i?8:17,t))}let l=o&&a.mode==="interior",u=r?a.level==="crypt"?-3.42:-7.2:o?29:Math.max(.15,a.cut-8),p=o?178:r?u+24:u+44,x=l?d([e,ce[1],t],[e+he[0]-ce[0],he[1],t+he[2]-ce[2]],66):d([e,p,t],[e,u,t-(o?3.6:2.2)],o?50:63);a.name="Plan location",a.facts=!1,c("main",null,x),s("status").textContent="Camera moved to the chosen location."}function ra(e){a.selected=e,a.focused=!1,c("detail")}function oa(e){we(e.view),a.name=e.name,a.selected=e,a.focused=!0,A&&(a.level=e.level),c("detail","h2",e.view.p),s("status").textContent=e.name}function wa(e){let t=a.cut;a.cut=e,a.manual=e<158,a.facts=!1,a.level=e<-4.25?"dig":e<0?"crypt":"all",a.name=a.long&&e>=0?"Longitudinal section":e===158?q("overview").name:"Horizontal section";let r;if(e<0){let o=F(a.level);(t>=0||t<-4.25!=e<-4.25)&&(r=o.p),a.mode="interior",a.long=!1}else(t<0||a.mode==="interior"||t===158&&!a.long)&&(a.mode="exterior",r=d([-78,164,123],[-4,Math.max(1,e*.21),0],48,1.27));e===158&&!a.long&&(r=y),s("height").textContent=e===158?"Full height":e+" m",M.querySelector('[data-action="long"]').setAttribute("aria-pressed",a.long),U(r)}function va(){let e=!a.long;L(),a.long=e,e&&(a.name="Longitudinal section"),c("section",'[data-action="long"]',e?At:y)}function Sa(){let e=!a.facts;L(),a.facts=e,e&&(a.name="Dimensions"),I.matches&&e&&(a.collapsed=!0),c("main",'[data-action="facts"]',e?Bt:y)}function te(){clearTimeout(ge),a.playing=!1}function X(e,t="h2"){clearTimeout(ge);let r=P[e];we(r.view),a.selected=r,a.focused=!0,a.name=r.name,a.step=e,c("tour",t,r.view.p),s("status").textContent=`Stop ${e+1} of ${P.length}: ${r.name}`,a.playing&&(ge=setTimeout(()=>{let o=document.activeElement?.dataset.action;a.step===P.length-1?(te(),c("tour",o?'[data-action="play"]':null)):X(a.step+1,o?`[data-action="${o}"]`:null)},9800))}function ba(){a.playing?(te(),S.stop(),c("tour",'[data-action="play"]')):(a.playing=!0,X(a.step===P.length-1?0:a.step,'[data-action="play"]'))}function gt(e,t="h2"){L(),a.step=e,a.mode="xray",a.route=!0,a.name="Tower climb",c("climb",t,k[e].p),s("status").textContent=`Stage ${e+1}. ${k[e].name}. ${k[e].height}`}var fa={main:()=>c("main"),dismiss:()=>c("main"),collapse:()=>{a.collapsed=!0,U(),s("show-menu").focus()},views:()=>c("views"),levels:()=>c("levels"),places:()=>c("places","#search"),section:()=>{a.facts=!1,c("section")},uncut:()=>{L(),c("section",'[data-action="uncut"]',y)},long:va,facts:Sa,reveal:()=>aa(a.selected.level),fly:()=>oa(a.selected),tour:()=>X(0),play:ba,next:()=>X(a.step+1,a.step===P.length-2?'[data-action="finish"]':'[data-action="next"]'),previous:()=>X(a.step-1,a.step===1?'[data-action="next"]':'[data-action="previous"]'),repeat:()=>X(a.step,'[data-action="repeat"]'),finish:()=>{L(),c("main",void 0,y)},climb:()=>gt(0),up:()=>gt(a.step+1,a.step===k.length-2?'[data-action="lookout"]':'[data-action="up"]'),lookout:()=>ta("platform")};M.addEventListener("click",e=>{let t=e.target.closest("button");if(!t)return;let{action:r,level:o,view:l,place:u,stage:p}=t.dataset;r&&fa[r](),o&&aa(o),l&&ta(l),u&&oa(be(u)),p&&gt(Number(p),`[data-stage="${p}"]`)});M.addEventListener("input",e=>{e.target.id==="search"?(a.query=e.target.value,dt(a.query,a.level)):e.target.id==="cut"&&wa(e.target.valueAsNumber)});s("show-menu").onclick=()=>{a.collapsed=!1,c("main","button")};for(let e of Qt)e.onclick=()=>ga(e.dataset.mode);s("home").onclick=ea;s("near").onclick=()=>S.zoom(-.223);s("far").onclick=()=>S.zoom(.223);s("markers").onclick=()=>{a.facts||a.focused?(a.facts=!1,a.focused=!1,a.pins=!0,a.panel==="main"&&c("main",null)):a.pins=!a.pins,U()};s("map-toggle").onclick=()=>{a.map=!a.map,U()};s("close-map").onclick=()=>{a.map=!1,U(),s("map-toggle").focus()};s("time").oninput=e=>{a.hour=e.target.valueAsNumber,a.night=!1,bt(),S.configure(a)};s("night").onclick=()=>{a.night=!a.night,bt(),S.configure(a)};function Ce(e){a.clean=e,U(),s(e?"restore":"expand").focus({preventScroll:!0})}s("expand").onclick=()=>Ce(!0);s("restore").onclick=()=>Ce(!1);var O=s("modal");function la(e,t){a.playing&&(te(),c("tour",null)),s("modal-title").textContent=e,s("modal-content").innerHTML=t,O.showModal(),O.scrollTop=0}s("about").onclick=()=>la("About & credits",It);s("help").onclick=()=>la("Explore the cathedral",A?"<p>Pick a level and select a dot on the plan, or open Places to search the full index. Use Tab to move between controls, Enter to select, Esc to go back and H to reset.</p>":Vt);s("dismiss").onclick=()=>O.close();O.addEventListener("click",e=>{if(e.target!==O)return;let t=O.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&O.close()});document.addEventListener("keydown",e=>{if(!j||O.open||e.ctrlKey||e.altKey||e.metaKey||e.defaultPrevented)return;let t=e.key.toLowerCase();if(t==="escape"){a.clean?Ce(!1):a.panel!=="main"?c("main"):a.collapsed?s("show-menu").click():fa.collapse(),e.preventDefault();return}if(!e.target.matches("input[type=search]")){if(t==="h")ea();else if(t==="?")s("help").click();else if(!A&&t==="p")s("markers").click();else if(!A&&t==="m")s("map-toggle").click();else if(!A&&t==="f")Ce(!a.clean);else if(!A&&(t==="+"||t==="="||t==="-"||t==="_"))S.zoom(t==="-"||t==="_"?.223:-.223);else return;e.preventDefault()}});new ResizeObserver(Yt).observe(document.querySelector("main"));new ResizeObserver(()=>{S&&j&&(St.measure(),S.redraw())}).observe(M);I.addEventListener("change",()=>{a.panel==="main"&&(a.collapsed=I.matches),j&&U()});function xe(e){A=!0,S=null,te(),document.body.classList.add("fallback"),document.body.inert=!1,s("flat").hidden=!1,s("failure").textContent=`${e} Use the interactive 2D plan instead.`,wt=new ee(s("big-plan"),null,!0),Object.assign(a,Ct(),{level:"floor"}),c("main",null),j=!0,s("loading").hidden=!0}function ya(e,t){s("phase").textContent=e,s("meter").value=t}async function ka(){if(document.body.inert=!0,!window.createCathedral)return xe("The 3D library could not load.");try{S=await window.createCathedral(Jt,ya,ca,()=>xe("The WebGL connection was lost."))}catch(e){return console.error("3D initialization failed:",e),xe("The 3D scene could not start.")}if(!S)return xe("WebGL 2 is not available in this browser.");c("main",null,y,!0)}ka();})();
