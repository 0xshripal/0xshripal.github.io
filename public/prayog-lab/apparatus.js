// Vector glassware is shared by the simulations and responds to the current reading.
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const grad=(id,colors,vertical=false)=>`<linearGradient id="${id}" ${vertical?'x2="0" y2="1"':''}>${colors.split(' ').map((x,i,a)=>{let [c,o]=x.split('/');return `<stop offset="${i/(a.length-1)}" stop-color="#${c}" stop-opacity="${o||1}"/>`}).join('')}</linearGradient>`;
const G=(x,y,html,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${html}</g>`;
const rect=(x,y,w,h,c,r=0,more='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${more}/>`;
const ell=(x,y,w,h,c,more='')=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" ${more}/>`;
const path=(d,c='none',stroke='none',w=1,more='')=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${more}/>`;
const txt=(x,y,value,n=15,c='#23354c',more='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${n}" fill="${c}" font-weight="700" ${more}>${value}</text>`;
const steel='url(#steel)',glass='url(#glass)',black='url(#black)',blue='url(#blue)',bar='url(#bar)';
const defsSvg=`<defs>
${grad('steel','293640 b0c3d5 f5fcff 9eaab3 495563 73899a 303e4e')}
${grad('bar','293640 aabbce ffffff a0abb5 687885 313d4c',true)}
${grad('glass','677f91/.9 c1e5f8/.48 ffffff/.84 f8ffff/.22 ffffff/.08 dceff7/.09 98b6cd/.26 6b91aa/.51 ffffff/.77 7595a8/.79')}
${grad('black','0e1921 444d5d 626e81 222d39 18212c 3a4758 121924')}
${grad('blue','122889 264cc6 5176ea 274bbf 1d389c 16368d 061454')}
${grad('violet','3c065b 8022a2 b637d9 8d1cb3 641184 3f035a')}
${grad('amber','3c1708 a7500b d37917 984006 6d2b06 411802 391706')}
${grad('paper','c1cbd0 eaf0f3 ffffff fffefe f0f1f5 bac5cd')}
${grad('shadow','5b758c/.1 2b445a/.35 12283f/.28 5b758c/.18 5b758c/0')}
${grad('tile','fcfefe e6eaef d6dfe6',true)}
${grad('base','66778b 4b5969 323f50',true)}
${grad('water','87c4db 99e1f9 d0f6ff 8cd8f2 67c2e8 438aaa')}
<filter id="soft" x="-60%" y="-150%" width="240%" height="400%"><feGaussianBlur stdDeviation="5"/></filter>
</defs>`;
const shadow=(x,y,w)=>`<g filter="url(#soft)">${ell(x+w*.35,y+2,w*1.43,w*.17,'url(#shadow)')}${ell(x,y+1,w*.9,w*.09,'#16293b66')}</g>`;
const scene=(art,v='0 0 640 520')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v}" class="art" role="img" aria-label="${nameOf(current)}">${defsSvg}${art}</svg>`;
function label(x,y,a,b,line,p,q,w=148){
return `<g class="callout">${path(line,'none','#606d88',1.5)}${ell(p,q,4,'4','#5260ca','stroke="white" stroke-width="1.5"')}${rect(x,y,w,b?53:34,'#ffffffef',9,'stroke="#c7d2dd"')}${txt(x+w/2,y+21,a,15)}${b?txt(x+w/2,y+40,b,13.5,'#586784','style="font-weight:400"'):''}</g>`}
function bottle(x,y,s,title,strength,cap=blue,tint='url(#amber)'){
return G(x,y,shadow(0,-1,56)+ell(0,-7,47,9,'#271d16')+
path('M-48 -9V-114Q-48 -130 -27 -135L-22 -149H22L27 -135Q48 -130 48 -114V-9Q44 6 0 2Q-46 3 -48 -9',tint,'#263745',1.2)+
path('M-20 -136Q-41 -129 -41 -116V-16','none','#fffbec80',4)+path('M-12 -134Q-29 -127 -29 -120V-16','none','#fffeef42',9)+path('M36 -118V-15','none','#fff7d63d',4)+
rect(-25,-151,50,6,tint,2)+rect(-29,-180,58,30,cap,5)+ell(0,-180,27,3.4,cap)+seq(18,i=>path(`M${-26+i*3} -176v22`,'none','#ffffff38',1.2))+
rect(-28,-153,56,4,cap,2)+path('M-44 -100Q0 -94 44 -100V-34Q0 -25 -44 -34Z','url(#paper)')+path('M-44 -99Q0 -93 44 -99v8q-44 6 -88 0Z',cap)+txt(0,-65,title,title.length<7?18:13,'#1d2433')+txt(0,-45,strength,13,'#424b58')+path('M-38 -8Q0 -2 36 -8','none','#fad3b863',2),s)}
function flask(x,y,s,color,level=44,code='flask'){
let body='M-18 -135V-99L-67 -20Q-74 -6 -61 -2Q0 8 61 -2Q74 -6 67 -20L18 -99V-135Z',r=70-(level-13)*.62;
return G(x,y,shadow(0,-1,70)+
`<clipPath id="${code}"><path d="${body}"/></clipPath>`+ell(0,-7,66,10,'#446479a3','stroke="#50677c"')+path(body,'#f8ffff42','#4c728b',2.3)+
`<g clip-path="url(#${code})">${rect(-68,-level,136,level,color,0,'opacity=".9"')}${ell(0,-level,r,7,color,'stroke="#ffffffab" stroke-width="1.4"')}${ell(0,-level,r*.98,6,'#fff5')}${path(body,glass)}${ell(0,-5,67,10,'#11446230')}${path('M-14 -133V-101L-61 -20Q-70 -6 -52 -6','none','#fff',3.5)}${path('M-7 -125V-100L-45 -21','none','#fff9',6)}${path('M13 -133V-99L62 -19Q70 -7 43 -6','none','#fff9',2.5)}${seq(5,i=>path(`M${12+i*4} ${-79+i*13}h${i%2?11:17}`,'none','#fff',2))}${path('M-50 -6Q5 1 50 -6','none','#fff',2.1)}</g>`+
ell(0,-136,21,4.6,'#c1dcea','stroke="#59768c" stroke-width="1.6"')+ell(0,-136,18,2.6,'#7d96a7','stroke="#fff" stroke-width="1.4"'),s)}
function beaker(x,y,s){
return G(x,y,shadow(0,0,52)+ell(0,-6,50,8,'#748d9f')+
path('M-50 -8V-107L-59 -115Q-40 -125 44 -117Q50 -116 50 -112V-9Q47 6 -36 0Z','#ffffff40','#58778d',2)+
rect(-48,-61,96,53,'url(#water)',0,'opacity=".62"')+ell(0,-61,49,6,'#b9ecf3','stroke="#edfaff" stroke-width="1.6"')+
rect(-50,-114,100,108,glass,4)+ell(0,-113,51,6,glass,'stroke="#557792" stroke-width="1.4"')+
path('M-45 -107V-10Q-29 -3 41 -9M35 -105V-12','none','#fff',3.1)+seq(7,i=>path(`M10 ${-93+11*i}h${i%2?10:18}`,'none','white',2))+txt(-11,-72,'100 mL',12,'white'),s)}
function titration(st){
let {acid,vol,run}=st,purple=acid?'url(#water)':'url(#violet)',height=51+vol*3.5,ep=endpoint(),titrant=acid?'NaOH':'KMnO₄',liquid=vol>ep+.10?'#df4594':vol>ep?'#ffb8d5':acid?'#d0eff8':vol>14?'#e3f4ec':'#9de4d3';
const frame=shadow(307,479,124)+
path('M168 458L194 411H408L442 459V474Q442 480 433 480H177Q168 480 168 473Z','#263345')+
path('M170 455L195 409Q197 405 204 405H402Q409 405 412 410L440 456Q443 463 435 463H175Q166 463 170 455','url(#base)','#718190')+
path('M179 465H432','none','#768494',1.4)+path('M241 453L254 410H390L417 453V459H241Z','#a7b3bc')+path('M241 453L254 410H390L417 453Z','url(#tile)')+
ell(211,436,21,6,'#222e3a')+rect(193,421,36,15,black,4)+ell(211,422,18,5,'#526270')+rect(204,39,14,387,steel,3)+ell(211,40,7,2,'#8499a9');
const clamp=y=>G(0,y,rect(184,-5,142,10,bar,3)+rect(194,-16,33,32,black,6)+ell(210,0,11,11,steel)+ell(210,0,7,7,'#23313f')+rect(178,-12,10,24,black,3)+rect(274,-7,26,14,steel,2)+path('M298 0L325 -9V9Z','#344859'));
return scene(frame+beaker(94,454,.86)+bottle(529,464,.88,titrant,acid?'0.100 M':'0.020 M',blue,acid?glass:'url(#amber)')+
clamp(102)+clamp(173)+
G(328,0,path('M-13 24V231L-6 243V270L-2 286H2L6 270V243L13 231V24Z','#faffff90','#58718b',1.8)+
path(`M-11 ${height}V231L-3 243V269H3V243L11 231V${height}`,purple)+ell(0,height,11,2,purple)+rect(-13,24,26,208,glass,2,'opacity=".68"')+
ell(0,24,15,3,glass,'stroke="#577891" stroke-width="1.6"')+path('M-9 29V228M10 28V228','none','#fff9',2)+
seq(51,i=>path(`M-12 ${51+i*3.5}h${i%5?5:12}`,'none',i>=vol&&!acid?'#ffefff':'#22324a',1))+
seq(6,i=>txt(29,55+i*35,i*10,12.5))+
[102,173].map(y=>G(0,y,rect(-29,-8,17,16,black,3)+rect(-17,-6,33,12,bar,4)+rect(9,-9,8,18,black,3)+ell(-21,0,5,5,steel))).join('')+
`<g class="action" onclick="act('flow')">${rect(-24,242,50,15,bar,4)}${rect(-26,240,8,20,blue,2)}${rect(13,238,11,24,blue,2)}${rect(22,246,21,7,blue,2)}${rect(39,231,9,37,blue,4,run?'transform="rotate(90 44 250)"':'')}${ell(0,249,9,10,blue)}${ell(0,249,5,5,'#4769d3')}</g>`+
`<g id="drop" class="${run?'running':''}">${path('M0 285Q-10 300 0 300Q10 300 0 285',acid?'#72bae0':'#8e20c6')}${ell(-1,296,1,2,'#fff9')}</g>`)+
flask(328,449,.97,liquid,39+vol*.63)+
label(436,70,t('Burette','ब्यूरेट'),titrant+(acid?' · 0.100 M':' · 0.020 M'),'M436 98H406L367 132H342',342,132,157)+
label(439,211,t('Stopcock','टोंटी'),'','M439 228H406L379 250H372',372,250,115)+
label(21,268,t('Conical flask','शंक्वाकार फ्लास्क'),acid?'20 mL HCl':t('20 mL Mohr’s salt','20 mL मोहर लवण'),'M179 295H244L293 345L307 375',307,375,158))}

function tube(x,y,c,precip=false){
let d='M-30 -224V-30a30 30 0 0 0 60 0V-224Z';
return G(x,y,shadow(0,28,46)+path(d,'#ebfbff7a','#59778b',2)+
path('M-28 -122V-30a28 28 0 0 0 56 0V-122',precip?'#e3f4fa':c)+ell(0,-122,28,6,precip?'#e3f4fa':c,'stroke="white"')+
(precip?path('M-28 -54q14 -12 26 1t30 -5V-30a28 28 0 0 1 -56 0Z',c)+seq(28,i=>ell((i*23)%51-25,-48-i*2.6,i%3+1,i%3+1,c)):'')+
path(d,glass)+ell(0,-224,33,6,glass,'stroke="#58758d" stroke-width="2"')+path('M-24 -215V-27Q-23 -5 -5 -5M21 -213V-18','none','#ffffffde',3))}
function sampleScene(st){
let lead=current===3,k=st.sample,j=st.test,r=tests()[j],c=lead?(st.added?r[4]:'#deedf4'):st.phase===0?['#fff5db','#fff','#dfedf3','#dfedf3'][k]:st.phase===1||k>1?'#48aeeb':'#9c48cd',control=st.phase?'#48aeeb':'#dfedf3';
return scene(shadow(315,468,239)+path('M65 454L100 397H547L576 454V470H65Z','#965d34')+path('M65 454L100 397H547L576 454Z','#ddb181')+
rect(106,243,21,197,steel,5)+rect(378,243,21,197,steel,5)+rect(98,255,309,16,'#92522d',5)+tube(186,409,c,lead&&st.added&&j>0)+tube(315,409,lead?'#dfedf3':control)+
rect(98,266,309,23,'#bf8150',4)+rect(98,267,309,5,'#e8b588',2)+
bottle(493,434,1.08,lead?r[0]:'Biuret',t('Reagent','अभिकर्मक'),blue,lead?'url(#amber)':'url(#blue)')+
label(81,83,lead?t('Test tube','परखनली'):samples()[k],lead?'Pb(CH₃COO)₂':t('Sample','नमूना'),'M157 136L186 184',186,184,152)+
label(260,83,lead?t('Original','मूल विलयन'):t('Control','नियंत्रण'),lead?'Pb(CH₃COO)₂':'H₂O','M328 136L315 184',315,184,136)+
label(427,120,lead?r[0]:t('Biuret','बायूरेट'),t('Reagent','अभिकर्मक'),'M493 173V234',493,234,132)+
(st.drops?`<g class="fall">${ell(186,160,5,9,c)}${!lead?ell(315,160,5,9,control):''}</g>`:''))}
function kinetics(st){
let p=st.time/times[st.temp],y=347-st.temp*46;
return scene(flask(241,441,1.65,'#ece6a6',70)+
`<g opacity="${p}">${path('M163 326Q240 346 319 326L349 407Q355 428 327 432Q225 446 149 432Q122 429 134 405Z','#fff6a1')}</g>`+
rect(97,114,26,292,glass,12,'stroke="#819aaa" stroke-width="2"')+ell(110,402,18,18,'#e84b42')+rect(106,y,8,402-y,'#dc4642',4)+
seq(31,i=>path(`M101 ${347-i*4.6}h${i%10?7:15}`,'none','#17263b',1.3))+
seq(4,i=>txt(78,353-i*46,temps[i],16))+
shadow(483,450,88)+rect(399,349,172,101,black,18)+rect(410,365,150,64,'#d1eedc',7)+txt(485,404,st.time.toFixed(1)+' s',30,'#2f493c')+
ell(457,182,108,108,'#ffffffcc','stroke="#fff" stroke-width="6"')+ell(457,182,90,90,glass,'stroke="#7095a9" stroke-width="3"')+
path('M424 149L490 215M490 149L424 215','none','#142439',9,`opacity="${(1-p**3).toFixed(3)}"`)+ell(457,182,86,86,'#fff09a',`opacity="${p*.75}"`)+
`<g class="callout">${txt(457,319,t('View from above','ऊपर से दृश्य'),18)}${txt(108,90,temps[st.temp]+' °C',20)}</g>`)}
function emf(st){
let x=54+.532*st.pos,def=Math.max(-1,Math.min(1,(st.pos-lengths[st.trial][st.cell])/240)),r=def*1.05;
let wire=(d,col)=>path(d,'none','#1d2c43',6)+path(d,'none',col,4);
return scene(rect(22,65,596,418,'#f9fcfff2',20,'stroke="#b7cbd9"')+
wire('M54 379V122H170M302 122H430M560 122H586V378','#f1755e')+
rect(170,102,132,40,black,7)+rect(170,102,42,40,'#ed9d4e',6)+txt(190,128,'+',22,'white')+txt(279,128,'−',22,'white')+
rect(430,100,130,43,steel,8)+seq(24,i=>rect(433+5*i,101,3,41,'#474858',1))+rect(448+st.trial*15,87,13,63,blue,4)+
wire(`M54 204H91M54 275H91M187 204H218M187 275H218M218 ${204+71*st.cell}L258 240H283M408 240H${Math.max(435,x)}Q${Math.min(590,Math.max(465,x))} 315 ${Math.max(420,x)} 316L${x} 318V365`,'#477acb')+
seq(2,i=>G(139,204+i*71,rect(-48,-20,96,40,i===st.cell?blue:black,8)+txt(0,6,i?'E₂':'E₁',20,'white')+txt(-34,6,'+',16,'white')+txt(32,6,'−',16,'white')+ell(79,0,6,6,steel)))+
ell(345,240,66,66,black)+ell(345,240,58,58,'#fffdf3')+
seq(11,i=>path(`M${345+49*Math.sin((i-5)*.21)} ${255-49*Math.cos((i-5)*.21)}L${345+42*Math.sin((i-5)*.21)} ${255-42*Math.cos((i-5)*.21)}`,'none','#283545',2))+
txt(345,200,'0',15)+txt(345,281,'G',18)+path(`M345 255L${345+53*Math.sin(r)} ${255-53*Math.cos(r)}`,'none','#e43d2c',3)+ell(345,255,6,6,black)+
rect(39,349,562,67,'#d19b60',8)+rect(54,364,532,10,bar,4)+rect(54,378,532,32,'#fff1c5',1)+
seq(101,i=>path(`M${54+i*5.32} 378v${i%10?7:14}`,'none','#473932'))+seq(11,i=>txt(54+i*53.2,405,i*100,11))+
txt(40,340,'A',18)+txt(600,340,'B',18)+G(x,370,rect(-11,-60,22,38,black,5)+path('M-8 -23L0 0L8 -23Z',steel))+
txt(320,453,`ℓ${st.cell?'₂':'₁'} = ${st.pos} cm`,22)+
`<g class="callout">${txt(236,89,t('Driver cell','चालक सेल'))}${txt(504,173,t('Rheostat','धारा नियंत्रक'))}${txt(339,164,t('Galvanometer','गैल्वेनोमीटर'))}</g><rect x="32" y="310" width="575" height="107" style="cursor:ew-resize;touch-action:none" fill="transparent" data-drag="pos"/>`)}
function mirrorData(u){
let v=u===15?Infinity:u===1000?15:15*u/(u-15),m=u===1000?0:-v/u;
let type=v<0?t('Virtual, upright','आभासी, सीधा'):!isFinite(v)?t('At infinity','अनंत पर'):t('Real, inverted','वास्तविक, उल्टा');
let size=u===1000?t('Point','बिंदु'):u===30?t('Same size','समान आकार'):u>30?t('Diminished','छोटा'):t('Magnified','बड़ा');
return {v,m,type,size}}
function mirror(st){
const {u,screen}=st,{v,m}=mirrorData(u),p=456,y=266,s=6.1,X=p-u*s,Y=y-52,x=p-v*s;
let candle=G(0,0,rect(-8,-35,16,35,'#ec9f4d',3)+rect(-6,-35,4,35,'#ffdf90',2)+path('M0 -35Q-13 -42 0 -52Q13 -40 0 -35','#ff6516')+ell(0,-41,3,5,'#fff7b2'));
let ray=(d,col,ex=false)=>path(d,'none',col,2.7,ex?'stroke-dasharray="7 6"':'');
let line=(a,b,c)=>ray(`M${a} ${b}H456L20 ${b+(y-b)*436/(s*15)}`,c)+(v<0?ray(`M456 ${b}L${x} ${y-52*m}`,c,true):'');
return scene(rect(20,68,600,404,'#ffffffed',16)+
`<clipPath id="optic"><rect x="25" y="75" width="590" height="380"/></clipPath><g clip-path="url(#optic)">`+
rect(p-screen*s-4,117,8,301,'#8791ab7a',3)+
path('M28 266H605','none','#7886a5',1.5,'stroke-dasharray="7 5"')+path('M424 105Q497 262 424 426','none','#45608c',12)+path('M419 105Q492 262 419 426','none','#a8d8f3',5)+
line(Math.max(26,X),Y,'#f5862b')+(u===1000?line(26,y+52,'#277cde'):ray(`M${X} ${Y}L456 266L20 ${y+52*436/(u*s)}`,'#277cde')+(v<0?ray(`M456 266L${x} ${y-52*m}`,'#277cde',true):''))+
(isFinite(v)?`<g opacity=".82" transform="translate(${x} 266) scale(1 ${m})">${candle}</g>`:'')+
(u<1000?G(X,266,candle):txt(123,185,t('Distant object','दूरस्थ वस्तु'),16))+
seq(3,i=>ell(p-i*s*15,266,4,4,'#243c56')+txt(p-i*s*15,290,['P','F','C'][i],17))+
`</g>`+rect(43,420,520,9,bar,3)+txt(320,455,'f = 15 cm',16)+
rect(p-screen*s-11,117,22,301,'transparent',0,'data-drag="screen" style="cursor:ew-resize;touch-action:none"')+
(u<1000?rect(X-19,199,38,75,'transparent',0,'data-drag="candle" style="cursor:ew-resize;touch-action:none"'):'')+
`<g class="callout">${txt(506,97,t('Mirror','दर्पण'),16)}${txt(Math.max(82,p-screen*s),103,t('Screen','पर्दा'),16,'#586284')}${u<1000?txt(Math.max(88,X),195,t('Candle','मोमबत्ती'),16):''}</g>`)}

