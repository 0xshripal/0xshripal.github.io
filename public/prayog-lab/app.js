const glyph={
menu:'M4 6h16M4 12h16M4 18h16',rail:'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2m4 0v16',
help:'M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0M9 9a3 3 0 1 1 4 2.8c-1 .4-1 1-1 2.2m0 3h.01',
notebook:'M7 3h12q2 0 2 2v14q0 2-2 2H7q-2 0-2-2V5q0-2 2-2M3 7h4m-4 5h4m-4 5h4m4-10h6m-6 4h4',
sim:'M4 7h16q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2M9 7V4h6v3M2 13h7m6 0h7M10 12h4v3h-4z',
play:'M7 4 20 12 7 20Z',pause:'M7 5h3v14H7zm7 0h3v14h-3z',
book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
list:'M9 5h12M9 12h12M9 19h12M2 5l1.5 1.5L6 3M2 12l1.5 1.5L6 10M2 19l1.5 1.5L6 17',
table:'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2M3 10h18M3 15h18M10 10v10',
chat:'M21 12a9 9 0 0 1-12 8l-6 1 1-6a9 9 0 1 1 17-3M8 12h.1m4 0h.1m4 0h.1',
reset:'M3 4v6h6M3.5 10a8.5 8.5 0 1 1 1 7',expand:'M8 4H4v4m12-4h4v4m0 8v4h-4M4 16v4h4',
eye:'M2 12Q12 -4 22 12Q12 28 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
settings:'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0m8 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
drop:'M12 2C9 7 5 10 5 14a7 7 0 1 0 14 0c0-4-4-7-7-12ZM9 14q0 3 3 3',
plus:'M5 12h14M12 5v14',check:'M4 12l5 5L20 6',close:'M6 6l12 12M18 6 6 18',
bulb:'M9 17a4 4 0 0 0-1-3 7 7 0 1 1 8 0 4 4 0 0 0-1 3ZM10 21h4',
down:'M7 10l5 5 5-5',print:'M6 9V3h12v6M6 18H3V9h18v9h-3M6 14h12v7H6Z',
atom:'M12 12h.01M20 4C14-2-2 14 4 20S26 10 20 4ZM4 4C-2 10 14 26 20 20S10-2 4 4Z',
flask:'M8 3h8m-6 0v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10',
progress:'M3 20V5m0 15h18M8 16v-4m5 4V8m5 8V4',
record:'M14 4H5q-2 0-2 2v13q0 2 2 2h13q2 0 2-2v-9M11 17l-4 1 1-4L19 3q1-1 2 0l1 1q1 1 0 2Z',
globe:'M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0M2 12h20M12 2Q3 12 12 22Q21 12 12 2',
minus:'M5 12h14',trash:'M4 6h16m-11 0V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7'
};
function icon(k,size=19){return k?`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${['play','pause'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${glyph[k]}"/></svg>`:''}
function mini(i){
let body=[
rect(4,21,30,10,'#bc7744',2)+rect(4,19,30,7,'#efa760',2)+rect(7,20,24,2,'#fff0b4')+rect(11,12,15,12,'#4a67ba',3)+ell(18.5,16,6,5,'#effcfc')+path('M18 19L16 14M7 19V9H30V19','none','#2d498d',1.4),
path('M24 6Q35 17 24 30','none','#536ea5',4)+path('M6 12L27 12L6 25M6 12L27 22H6','none','#ee842a',1.4)+path('M7 21V14','none','#7759dc',3)+path('M5 18H29','none','#3e5385'),
path('M9 8v23M6 31H28M9 13h13','none','#505886',2.6)+rect(19,3,4,16,'#884ce4',1)+ell(21,21,1.4,1.8,'#6932ba')+path('M19 22L14 30H28L23 22Z','#dfd7fc','#6948c4',1)+path('M17 27H25L27 30H15Z','#9f60ea'),
...[0,1].map(n=>seq(2,k=>G(k*12+12,16,`<g transform="rotate(${n?14:0})">${rect(-4,-10,8,25,'#ffffff81',4,'stroke="#7d98b5" stroke-width="1.3"')}${rect(-5,-11,10,3,'#8b9ebd',1)}${rect(-3,1,6,13,[['#ffbf13','#ff9622'],['#8251e5','#bf70e6']][n][k],3)}${rect(-3,1,6,4,[['#ffbf13','#ff9622'],['#8251e5','#bf70e6']][n][k])}</g>`))),
path('M12 6H24M15 7v9L7 30H31L21 16V7','#fff','#678aa1',1.7)+path('M13 22Q18 19 23 22L28 29H9Z','#08b9ac')+ell(17,25,1.5,1.5,'white')+ell(19,17,1.3,1.3,'#20afa6')
][i];return `<span class="mini m${i}"><svg viewBox="0 0 36 36" aria-hidden="true">${body}</svg></span>`}
const btn=(label,action,ic='',cls='',disabled=false)=>`<button class="${cls}" onclick="${action}" ${disabled?'disabled':''}>${icon(ic)}${label}</button>`;
const ib=(ic,name,action,cls='')=>`<button class="ib ${cls}" aria-label="${name}" title="${name}" onclick="${action}">${icon(ic,21)}</button>`;
if(new URLSearchParams(location.search).get('lang')==='hi' && get('hindi',null)===null)hi=true;
const slug=()=>defs.findIndex(d=>d[0]===location.hash.slice(1));
let current=slug()<0?2:slug(),tab=0,labels=true,records=get('records',[]),notes=get('notes',{}),wide=false;
function fresh(){return {trial:0,cell:0,pos:520,locked:[null,null],u:45,screen:34,acid:false,vol:0,speed:1,run:false,test:0,added:false,sample:0,phase:0,temp:0,time:0,fast:true}}
let st=fresh(),clock,toastId,lastTick,carry=0;
const endpoint=()=>st.acid?19:18.5;
const modes=()=>[t('Redox titration','रेडॉक्स अनुमापन'),t('Acid–base titration','अम्ल–क्षार अनुमापन')];
const tabs=()=>[t('Simulation','सिमुलेशन'),t('Theory','सिद्धांत'),t('Procedure','विधि'),t('Observations','प्रेक्षण'),t('Viva','मौखिक प्रश्न')];
const rowsFor=i=>records.filter(x=>x.i===i);
function render(){
document.documentElement.lang=hi?'hi':'en';
document.title=nameOf(current)+' · PrayogLab';
$('head').innerHTML=ib('menu',t('Experiments','प्रयोग'),"drawer(true)",'mobile')+`<div class="brand"><img src="mark.svg" width="38" height="38" alt="">Prayog<span>Lab</span></div><span class="grade">${t('Class 12','कक्षा 12')}</span><div class="right"></div>`+
btn(`<span>${t('My notebook','मेरी कॉपी')}</span>`,'notebook()','notebook','notebook')+`<span class="sep"></span><div class="lang">${btn('EN','language(false)','',hi?'':'on')}${btn('हिन्दी','language(true)','',hi?'on':'')}</div>`+ib('help',t('Help','सहायता'),'help()','help');
$('head').querySelector('.notebook').ariaLabel=t('My notebook','मेरी कॉपी');
rail();
$('page').innerHTML=`<div class="heading"><div><div class="kicker">${icon(current<2?'atom':'flask',16)}${current<2?t('Physics','भौतिक विज्ञान'):t('Chemistry','रसायन विज्ञान')} <b>·</b> ${sub(current)}</div><h1>${nameOf(current)}</h1></div>${btn(t('Reset','रीसेट'),'resetLab()','reset','outline reset')}</div>
<p class="aim" id="aim">${aim(current,st.acid)}</p>
<nav class="tabs">${tabs().map((l,i)=>btn(l,'chooseTab('+i+')',['flask','book','list','table','chat'][i],i===tab?'active':'')).join('')}</nav><div id="content"></div>`;
if(tab===0)simulation();else learn();
}
function language(val){hi=val;put('hindi',hi);render()}
function rail(){
let n=defs.filter((d,i)=>rowsFor(i).length).length;
$('rail').innerHTML=`<div class="railhead"><h2>${t('Experiments','प्रयोग')}</h2>${ib('rail',t('Collapse sidebar','मेन्यू छोटा करें'),"document.body.classList.toggle('compact')",'fold')}{close}</div>`.replace('{close}',ib('close',t('Close','बंद करें'),'drawer(false)','mobile'))+
defs.map((d,i)=>(i===0||i===2?`<h3 class="${i?'chem':''}">${icon(i?'flask':'atom',17)}${i?t('Chemistry','रसायन विज्ञान'):t('Physics','भौतिक विज्ञान')}</h3>`:'')+
`<a class="item ${current===i?'selected':''}" href="#${d[0]}" onclick="drawer(false);if(current===${i})chooseTab(0)" title="${nameOf(i)}" ${current===i?'aria-current="page"':''}>${mini(i)}<span>${nameOf(i)}<small>${sub(i)}</small></span>${rowsFor(i).length?icon('check',16):''}</a>`).join('')+
`<div class="progress"><div><strong>${t('Lab progress','प्रयोग प्रगति')}</strong><b>${n}/6</b></div><div class="track"><i style="width:${n/6*100}%"></i></div><small>${t('Experiments with saved readings','सहेजे गए प्रेक्षण वाले प्रयोग')}</small></div>`;
}
function drawer(on){document.body.classList.toggle('draw',on)}
function chooseTab(i){pause();tab=i;render();if(i)$('page').querySelector('.active').scrollIntoView({block:'nearest',inline:'nearest'});if(!i&&window.scrollY>140)window.scrollTo(0,0)}
window.onhashchange=()=>{let id=slug();if(id===current){chooseTab(0);return}pause();current=id<0?2:id;st=fresh();tab=0;expand(false);drawer(false);render();window.scrollTo(0,0)};
function resetLab(){pause();st={...fresh(),acid:st.acid};tab=0;render();toast(t('Setup reset. Saved readings are unchanged.','उपकरण रीसेट हुए। सहेजी गई रीडिंग सुरक्षित हैं।'))}
function expand(go){wide=go;document.body.classList.toggle('wide',go);if($('tools'))toolsBar()}
function toolsBar(){$('tools').innerHTML=btn(t('Labels','लेबल')+`<span class="switch ${labels?'yes':''}"></span>`,"toggleLabels()",'','labelBtn')+ib(wide?'close':'expand',wide?t('Exit full view','वापस जाएँ'):t('Full view','बड़ा देखें'),'expand(!wide)')}
function toggleLabels(){labels=!labels;toolsBar();$('drawing').classList.toggle('no-labels',!labels)}
function simulation(){
$('content').innerHTML=`<div class="lab lab${current}"><section class="stage"><div id="drawing" class="${labels?'':'no-labels'}"></div><div id="tools"></div></section>
<section class="controls"><h2>${icon('settings',21)}${t('Controls','नियंत्रण')}</h2><div id="settings"></div></section>
<div id="hint"></div></div>`;
toolsBar();update()
}
function update(controls=true){
const oldDrop=st.run&&current===2?$('drop'):null;
$('drawing').innerHTML=[emf,mirror,titration,sampleScene,sampleScene,kinetics][current](st);
if(oldDrop&&$('drop')&&oldDrop.classList.contains('running')){
  const drop=$('drop');
  const passed=Number(oldDrop.getAttribute('data-since')||performance.now());
  drop.setAttribute('data-since',passed);
  drop.style.animationDelay=-(performance.now()-passed)+'ms';
}
if(controls)$('settings').innerHTML=panel();
$('hint').innerHTML=`<span class="bubble">${icon('bulb',21)}</span><div>${guidance()}</div>`;
}
function options(title,list,i,change){
return `<label>${title}<span class="select"><select onchange="${change}">${list.map((v,j)=>`<option value="${j}" ${j===i?'selected':''}>${v}</option>`).join('')}</select>${icon('down')}</span></label>`}
function range(key,title,min,max,step,unit){
let value=st[key];
return `<label class="range"><span>${title}<output id="o${key}">${value}${unit}</output></span><input type="range" min="${min}" max="${max}" step="${step}" value="${value}" style="--fill:${100*(value-min)/(max-min)}%" oninput="slide(this,'${key}','${unit}')" aria-label="${title}"></label>`}
const metric=(label,value,unit='',caption='')=>`<div class="metric"><div>${label}</div><strong id="metric">${value}</strong> <span>${unit}</span>${caption?`<small id="caption">${caption}</small>`:''}</div>`;
const group=(items,key,action)=>`<div class="group">${items.map((v,i)=>btn(v,action+'('+i+')','',i===key?'chosen':'')).join('')}</div>`;
function panel(){
let s=st,out='',okay=true,record=t('Record reading','रीडिंग सहेजें'),start=s.run?t('Pause','रोकें'):t('Start','शुरू करें');
switch(current){
case 0:
out=options(t('Trial','प्रेक्षण'),lengths.map((v,i)=>t('Trial ','प्रेक्षण ')+(i+1)),s.trial,'trial(+this.value)')+
group(['E₁','E₂'],s.cell,'cell')+range('pos',t('Jockey position','जॉकी की स्थिति'),0,1000,1,' cm')+
`<div class="row">${btn('−1 cm','fine(-1)','','outline')+btn('+1 cm','fine(1)','','outline')}</div>`+
`<div class="pair" id="locked">ℓ₁ = ${s.locked[0]||'—'} cm　 ℓ₂ = ${s.locked[1]||'—'} cm</div>`+
btn(t('Lock length','लंबाई दर्ज करें'),'lockLength()','check','primary');
okay=s.locked.every(Boolean);break;
case 1:{
let m=mirrorData(s.u);
out=options(t('Candle position','मोमबत्ती की स्थिति'),[t('At infinity','अनंत पर'),'u > 2f','u = 2f','f < u < 2f','u = f','u < f'],mirrorIndex(s.u),'setU([1000,45,30,22,15,9][+this.value])')+
(s.u===1000?'':range('u',t('Object distance','वस्तु की दूरी'),5,64,1,' cm'))+
metric(t('Image distance','प्रतिबिम्ब दूरी'),num(m.v),'cm',m.type+' · '+m.size)+
range('screen',t('Screen distance','पर्दे की दूरी'),5,65,.1,' cm')+
btn(t('Focus screen','पर्दा फोकस करें'),'focusScreen()','eye','primary',m.v>65||m.v<0);break}
case 2:
out=options(t('Titration type','अनुमापन का प्रकार'),modes(),+s.acid,'setMode(+this.value)')+
metric(t('Burette reading','ब्यूरेट की रीडिंग'),s.vol.toFixed(2),'mL')+
range('speed',t('Flow rate','प्रवाह दर'),.25,3,.25,' mL/s')+
`<div class="ticks"><span>${t('Slow','धीमा')}</span><span>${t('Fast','तेज़')}</span></div>`+
btn(s.run?t('Pause flow','प्रवाह रोकें'):s.vol?t('Resume flow','प्रवाह जारी रखें'):t('Start titration','अनुमापन शुरू करें'),"act('flow')",s.run?'pause':'play','primary',s.vol>=50)+
`<div class="row">${btn(t('1 drop','1 बूँद'),"act('drop')",'drop','outline',s.run||s.vol>=50)}${btn('1 mL',"act('ml')",'plus','outline',s.run||s.vol>=50)}</div>`;
okay=s.vol>0&&!s.run;break;
case 3:
out=options(t('Test reagent','परीक्षण अभिकर्मक'),tests().map(x=>x[1]),s.test,'chooseTest(+this.value)')+
metric(t('Salt sample','लवण का नमूना'),'Pb(CH₃COO)₂')+`<div class="result">${s.added?tests()[s.test][2]+' · '+tests()[s.test][3]:t('A fresh sample is ready.','नया नमूना तैयार है।')}</div>`+
btn(s.added?t('Fresh sample','नया नमूना'):t('Add ','डालें ')+tests()[s.test][0],"act('add')",s.added?'reset':'drop','primary');
okay=s.added;break;
case 4:
out=options(t('Food sample','खाद्य नमूना'),samples(),s.sample,'chooseTest(+this.value)')+
metric(t('Control','नियंत्रण'),'H₂O')+`<div class="result">${[t('Compare with the water control.','नियंत्रण जल से तुलना करें।'),t('Reagent added to both tubes.','दोनों में अभिकर्मक मिला।'),proteinResult(s.sample)][s.phase]}</div>`+
btn([t('Add Biuret reagent','बायूरेट अभिकर्मक डालें'),t('Mix solutions','विलयन मिलाएँ'),t('Fresh sample','नया नमूना')][s.phase],"act('mix')",['drop','flask','reset'][s.phase],'primary');okay=s.phase===2;break;
case 5:
out=`<label>${t('Temperature (°C)','तापमान (°C)')}</label>`+group(temps,s.temp,'changeTemp')+
metric(t('Reaction time','अभिक्रिया का समय'),s.time.toFixed(1),'s',s.time===times[s.temp]?'1/t = '+(1/s.time).toFixed(4)+' s⁻¹':t('Cross visible','क्रॉस दिखाई दे रहा है'))+
`<label>${t('Playback speed','घड़ी की गति')}</label>`+group(['1×','4×'],+s.fast,'speedUp')+
btn(s.time===times[s.temp]?t('Repeat','दोहराएँ'):s.run?start:s.time?t('Resume','जारी रखें'):t('Start reaction','अभिक्रिया शुरू करें'),"act('flow')",s.run?'pause':'play','primary');
okay=s.time===times[s.temp];break
}
return out+`<div class="save">${btn(record,'saveReading()','record','saveBtn',!okay)}</div>`}

const num=n=>isFinite(n)?+n.toFixed(2):'∞';
const mirrorIndex=u=>u===1000?0:u>30?1:u===30?2:u>15?3:u===15?4:5;
const balanced=()=>st.pos===lengths[st.trial][st.cell];
const proteinResult=k=>k<2?t('Violet · Protein detected','बैंगनी · प्रोटीन मिला'):t('Blue · No protein detected','नीला · प्रोटीन नहीं मिला');
function titState(v,ep){return v<=ep?t('Before endpoint','अंतिम बिंदु से पहले'):v<=ep+.10?t('Pale pink · Endpoint','हल्का गुलाबी · अंतिम बिंदु'):t('Overshot','अंतिम बिंदु पार')}
function guidance(){
let s=st,v=s.vol,ep=endpoint();
switch(current){
case 0:return s.locked.every(Boolean)?t('Both lengths locked. Record this pair to calculate the EMF ratio.','दोनों लंबाइयाँ दर्ज हैं। अनुपात ज्ञात करने के लिए जोड़ी सहेजें।'):balanced()?t('Zero deflection! Lock the balancing length for this cell.','शून्य विक्षेप! इस सेल की संतुलन लंबाई दर्ज करें।'):(s.pos<lengths[s.trial][s.cell]?t('Move the jockey to the right until the needle reads zero.','सुई शून्य पर आने तक जॉकी को दाईं ओर खिसकाएँ।'):t('Move the jockey to the left until the needle reads zero.','सुई शून्य पर आने तक जॉकी को बाईं ओर खिसकाएँ।'));
case 1:{let {v}=mirrorData(s.u);return v<0?t('The image is behind the mirror. It cannot be projected on a screen.','प्रतिबिम्ब दर्पण के पीछे है। इसे पर्दे पर नहीं ले सकते।'):!isFinite(v)?t('The rays are parallel. The image is at infinity.','किरणें समानांतर हैं। प्रतिबिम्ब अनंत पर है।'):v>65?t('The image lies beyond the screen’s range. Move the candle farther from F.','प्रतिबिम्ब पर्दे की सीमा से बाहर है। मोमबत्ती F से और दूर रखें।'):Math.abs(v-s.screen)<.11?t('The image is in focus on the screen. Record your observation.','पर्दे पर प्रतिबिम्ब स्पष्ट है। प्रेक्षण सहेजें।'):t('Move the screen onto the image or use Focus screen to align it.','पर्दा प्रतिबिम्ब तक खिसकाएँ या पर्दा फोकस करें चुनें।')}
case 2:return v>ep+.10?t('Too much titrant. Save this as a rough reading or reset and try again.','अनुमापक अधिक है। इसे कच्ची रीडिंग की तरह सहेजें या रीसेट करें।'):v>ep?t('A pale pink colour persists. Stop the flow and record the endpoint.','हल्का गुलाबी रंग स्थायी है। प्रवाह रोकें और अंतिम बिंदु सहेजें।'):v>=17?t('Near the endpoint. Pause the flow and add one drop at a time.','अंतिम बिंदु पास है। प्रवाह रोकें और एक बार में एक बूँद डालें।'):s.run?t('Watch the burette reading. Pause near 18 mL and finish drop by drop.','ब्यूरेट देखें। 18 mL के पास रोककर एक-एक बूँद डालें।'):v>0?t('Resume the flow or add one drop at a time.','प्रवाह फिर शुरू करें या एक बार में एक बूँद डालें।'):t('Start the titration and watch for a persistent pale pink colour in the flask.','अनुमापन शुरू करें और फ्लास्क में स्थायी हल्का गुलाबी रंग देखें।');
case 3:return s.added?t('Record the change, then choose another reagent for a fresh portion.','परिवर्तन सहेजें और अगले भाग के लिए दूसरा अभिकर्मक चुनें।'):t('Choose a reagent to test the salt. Lead compounds are toxic. Practise only in the simulation.','परीक्षण के लिए अभिकर्मक चुनें। लेड यौगिक विषैले हैं। केवल सिमुलेशन में अभ्यास करें।');
case 4:return s.phase===2?t('Compare the sample with the blue control. Violet indicates protein.','नीले नियंत्रण से नमूना मिलाएँ। बैंगनी रंग प्रोटीन दर्शाता है।'):t('Add the reagent to both tubes and mix to compare the colours.','दोनों परखनलियों में अभिकर्मक डालकर मिलाएँ और रंगों की तुलना करें।');
case 5:return s.time===times[s.temp]?t('The cross has disappeared. Save your time to plot the reaction rate.','क्रॉस गायब है। ग्राफ बनाने के लिए समय सहेजें।'):t('Watch the cross from above. The timer stops as soon as it disappears.','ऊपर से क्रॉस देखें। उसके गायब होते ही घड़ी रुक जाएगी।')
}}
function slide(el,key,unit){
st[key]=+el.value;el.style.setProperty('--fill',100*(el.value-el.min)/(el.max-el.min)+'%');$('o'+key).textContent=el.value+unit;
if(key==='u'){let d=mirrorData(st.u);$('metric').textContent=num(d.v);$('caption').textContent=d.type+' · '+d.size;document.querySelector('#settings select').value=mirrorIndex(st.u);document.querySelector('#settings .primary').disabled=d.v<0||d.v>65}
if(key!=='speed')update(false)}
function lockLength(){
if(!balanced())return toast(t('Find zero deflection first.','पहले शून्य विक्षेप खोजें।'));
st.locked[st.cell]=st.pos;if(!st.locked[1-st.cell])st.cell=1-st.cell;update()}
function fine(n){st.pos=Math.min(1000,Math.max(0,st.pos+n));update()}
function trial(n){st={...fresh(),trial:n};update()}
function cell(n){st.cell=n;st.pos=st.locked[n]||st.pos;update()}
function setU(u){st.u=u;update()}
function focusScreen(){st.screen=+mirrorData(st.u).v.toFixed(1);update()}
function setMode(a){pause();st={...fresh(),acid:!!a};$('aim').textContent=aim(current,st.acid);update()}
function chooseTest(n){st.test=st.sample=n;st.phase=0;st.added=false;st.drops=false;update()}
function changeTemp(n){pause();st.temp=n;st.time=0;update()}
function speedUp(n){st.fast=!!n;update()}
function pause(){clearInterval(clock);st.run=false;carry=0}
function advance(delta){
if(current===2){
carry+=delta*st.speed;let n=Math.floor((carry+1e-7)*20);if(!n)return;
carry-=n/20;st.vol=Math.min(50,+(st.vol+n/20).toFixed(2));

if(st.vol===50)pause();
$('metric').textContent=st.vol.toFixed(2)
}else{
st.time=Math.min(times[st.temp],st.time+delta*(st.fast?4:1));if(st.time===times[st.temp])pause();
$('metric').textContent=st.time.toFixed(1)
}
update(!st.run)
}
function act(action){
if(action==='flow'){
if(st.run)pause();
else{
if(current===2&&st.vol>=50)return;
if(current===5&&st.time===times[st.temp])st.time=0;
st.run=true;lastTick=performance.now();
clock=setInterval(()=>{let now=performance.now();advance(Math.min(.2,(now-lastTick)/1000));lastTick=now},80)
}
}else if(action==='drop'||action==='ml'){pause();st.vol=Math.min(50,+(st.vol+(action==='drop'?.05:1)).toFixed(2))}
else if(action==='add'){st.added=!st.added;st.drops=st.added}
else if(action==='mix'){st.phase=(st.phase+1)%3;st.drops=st.phase===1}
update();if($('drop')&&['drop','ml'].includes(action))$('drop').classList.add('once')
}
let dragging=false;
document.addEventListener('pointerdown',e=>{if(e.target.dataset.drag){dragging=e.target.dataset.drag;moveJockey(e)}});
function moveJockey(e){if(!dragging||current>1||tab)return;let pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(document.querySelector('.art').getScreenCTM().inverse());if(dragging==='pos')st.pos=Math.max(0,Math.min(1000,Math.round((pt.x-54)/.532)));else if(dragging==='candle')st.u=Math.max(5,Math.min(64,Math.round((456-pt.x)/6.1)));else st.screen=Math.max(5,Math.min(65,Math.round((456-pt.x)/6.1*10)/10));update()}
window.addEventListener('pointermove',moveJockey);window.addEventListener('pointerup',()=>dragging=false);window.addEventListener('pointercancel',()=>dragging=false);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&st.run){pause();update()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('modal').open)return;drawer(false);expand(false)}});
function toast(msg){let el=$('toast');el.textContent=msg;el.classList.add('visible');clearTimeout(toastId);toastId=setTimeout(()=>el.classList.remove('visible'),2900)}
function saveReading(){
let s=st,obj={i:current};
switch(current){
case 0:if(!s.locked.every(Boolean))return;obj.data=[s.trial,...s.locked];break;
case 1:obj.data=[s.u];break;
case 2:if(!s.vol||s.run)return;obj.data=[s.acid,s.vol];break;
case 3:if(!s.added)return;obj.data=[s.test];break;
case 4:if(s.phase!==2)return;obj.data=[s.sample];break;
case 5:if(s.time!==times[s.temp])return;obj.data=[s.temp];break}
if(current!==2&&records.some(r=>JSON.stringify(r)===JSON.stringify(obj)))return toast(t('This reading is already in your notebook.','यह रीडिंग पहले ही सहेजी गई है।'));
records.push(obj);const saved=put('records',records);rail();toast(saved?t('Reading saved to My notebook','रीडिंग मेरी कॉपी में सहेजी गई'):t('Storage unavailable. Saved for this session only.','केवल इस सत्र के लिए सहेजा गया।'));
}
function columns(i){return [
[t('Trial','प्रेक्षण'),'ℓ₁ (cm)','ℓ₂ (cm)','E₁/E₂'],
['u (cm)','v (cm)',t('Nature','प्रकृति'),t('Size','आकार')],
[t('Titrant','अनुमापक'),t('Initial (mL)','प्रारंभ (mL)'),t('Final (mL)','अंतिम (mL)'),t('Result','परिणाम'),t('Molarity','मोलरता')],
[t('Reagent','अभिकर्मक'),t('Observation','प्रेक्षण'),t('Inference','निष्कर्ष')],
[t('Sample','नमूना'),t('Result','परिणाम')],
['T (°C)','t (s)','1/t (s⁻¹)']][i]}
function entry({i,data:[a,b,c]}){
switch(i){
case 0:return [a+1,b,c,(b/c).toFixed(3)];
case 1:{let d=mirrorData(a);return [a===1000?'∞':a,num(d.v),d.type,d.size]}
case 2:{let e=a?19:18.5;return [a?'NaOH':'KMnO₄','0.00',b.toFixed(2),titState(b,e),b>e&&b<=e+.10?(b*.1/20).toFixed(4)+' M':'—']}
case 3:return [tests()[a][0],tests()[a][2],tests()[a][3]];
case 4:return [samples()[a],proteinResult(a)];
case 5:return [temps[a],times[a],(1/times[a]).toFixed(4)]
}}
function table(i,rows,ref=false){
return `<div class="scroll"><table><thead><tr>${columns(i).map(h=>`<th>${h}</th>`).join('')}${ref?'':'<th></th>'}</tr></thead><tbody>${rows.map(row=>`<tr>${entry(row).map(x=>`<td>${x}</td>`).join('')}${ref?'':'<td>'+ib('trash',t('Delete reading','रीडिंग हटाएँ'),'removeRow('+records.indexOf(row)+')')+'</td>'}</tr>`).join('')}</tbody></table></div>`+
(i===0?`<p>${t('Mean ratio','माध्य अनुपात')} = <b>${(rows.reduce((v,r)=>v+r.data[1]/r.data[2],0)/rows.length).toFixed(2)}</b></p>`:'')+
(i===5?graph(rows):'')+(i===3&&rows.some(r=>r.data[0]===0)&&rows.some(r=>r.data[0]>1)?`<p>${t('Both ions identified','दोनों आयनों की पुष्टि')} · Pb²⁺ + 2CH₃COO⁻</p>`:'')}
function removeRow(n){
if(!confirm(t('Delete this reading?','यह रीडिंग हटाएँ?')))return;
records.splice(n,1);put('records',records);rail();if(tab===3)learn();if($('modal').open)notebook()}
function graph(rows){
const pts=rows.map(r=>r.data[0]).sort().map(k=>[100+k*110,220-2000/times[k]]);
return `<svg viewBox="0 0 520 280" class="plot" role="img" aria-label="1/t vs T">${txt(64,22,'1/t (s⁻¹)')}${seq(5,k=>path(`M65 ${220-40*k}H479`,'none','#d3d8e5')+txt(32,225-40*k,(k*.02).toFixed(2),13))}${path('M65 36V220H484','none','#68788b',2)}${seq(4,k=>txt(100+k*110,241,temps[k],14))}${txt(272,268,'T (°C)')}${path('M'+pts.map(p=>p.join(' ')).join(' L'),'none','#554ce4',3)}${pts.map(p=>ell(...p,6,6,'#554ce4')).join('')}</svg>`}
function observations(i,ref=true){
let rows=rowsFor(i),reference=[[...lengths.map((x,k)=>[k,...x])],[[1000],[45],[30],[22],[15],[9]],null,[[0],[1],[2],[3]],null,[[0],[1],[2],[3]]][i];
return (rows.length?table(i,rows):`<p>${t('No readings yet. Use Record reading in the simulation.','अभी कोई रीडिंग नहीं है। सिमुलेशन में रीडिंग सहेजें।')}</p>`)+
(ref&&reference?`<h3>${t('Reference observations','संदर्भ प्रेक्षण')}</h3>${table(i,reference.map(data=>({i,data})),true)}<p>${manual(i,st.acid).note}</p>`:'')+
(ref&&i===2?`<p>${manual(2,false).note}</p><p>${manual(2,true).note}</p>`:'')}
function extraTheory(){
if(current===3)return '<h3>'+t('Preliminary and confirmatory tests','प्रारम्भिक और निश्चयात्मक परीक्षण')+'</h3><p>'+t('The notebook also describes the characteristic vinegar odour of acetic acid as a preliminary clue. Never smell a reagent directly. The red ferric acetate colour and yellow lead precipitates are the observations used for confirmation here.','कॉपी में एसिटिक अम्ल की सिरके जैसी गंध को प्रारम्भिक संकेत बताया गया है। किसी भी रसायन को सीधे न सूँघें। यहाँ लाल फेरिक एसीटेट और पीले लेड अवक्षेप से पुष्टि होती है।')+'</p><div class="formula">Pb²⁺ + CrO₄²⁻ → PbCrO₄↓<br>Pb²⁺ + 2Cl⁻ → PbCl₂↓</div>';
if(current===5)return '<h3>'+t('Interpreting the graph','ग्राफ का अर्थ')+'</h3><p>'+t('The recorded time falls from 48 s to 12 s as the temperature rises from 30 °C to 60 °C. The relative rate rises fourfold. A straight line through these observations does not establish a general linear law.','ताप 30 °C से 60 °C तक बढ़ने पर समय 48 s से 12 s हो गया। आपेक्षिक वेग चार गुना हो गया। इन चार प्रेक्षणों से मिलने वाली सीधी रेखा हर परिस्थिति में लागू नहीं होती।')+'</p>';
return ''
}
function learn(){
let m=manual(current,st.acid);
$('content').innerHTML=`<article class="sheet"><h2>${tabs()[tab]}</h2>${tab===1?`<p>${m.theory}</p><div class="formula">${m.eq}</div><h3>${t('Apparatus','उपकरण')}</h3><p>${m.kit}</p>${extraTheory()}<p>${m.note}</p>`:
tab===2?`<ol>${m.steps.map(l=>`<li>${l}</li>`).join('')}</ol><p class="note">${m.note}</p>`:
tab===3?observations(current):
`<p>${m.q}</p>${m.options.map((l,i)=>btn(l,'answer('+i+')','','option outline')).join('')}<p id="feedback" role="status"></p>`}
${btn(t('Open simulation','सिमुलेशन खोलें'),'chooseTab(0)','play','primary inline')}</article>`}
function answer(n){
let m=manual(current,st.acid),yes=n===m.answer;
document.querySelectorAll('.option').forEach((b,i)=>b.className='option outline '+(i===n?yes?'correct':'wrong':''));
$('feedback').textContent=yes?t('Correct! ','सही! ')+m.theory:t('Try again. Review the theory for a hint.','फिर कोशिश करें। संकेत के लिए सिद्धांत पढ़ें।')}
function dialog(title,html){
if(st.run){pause();update()}
$('modal').innerHTML=`<div class="modalTitle"><h2>${title}</h2>${ib('close',t('Close','बंद करें'),"$('modal').close()")}</div>${html}`;
if(!$('modal').open)$('modal').showModal()}
function help(){
dialog(t('Using PrayogLab','प्रयोगशाला का उपयोग'),`<p>${t('Choose an experiment from the menu. Theory explains the science and Procedure walks you through each control.','मेन्यू में प्रयोग चुनें। सिद्धांत से विषय समझें और विधि में चरण पढ़ें।')}</p><p>${t('Change the settings, watch the apparatus and save a reading. Compare results under Observations. Reset restores the apparatus and keeps your notebook.','नियंत्रण बदलें, उपकरण देखें और रीडिंग सहेजें। प्रेक्षण में तुलना करें। रीसेट करने पर कॉपी सुरक्षित रहेगी।')}</p><p>${t('These models simplify real experiments. Only practise real chemistry under qualified supervision in a laboratory.','ये वास्तविक प्रयोगों के सरल मॉडल हैं। रसायनों का प्रयोग केवल प्रयोगशाला में प्रशिक्षित शिक्षक की देखरेख में करें।')}</p><p>${t('Readings and notes are stored in this browser on this device. Print a copy to keep them.','रीडिंग और नोट इसी डिवाइस के ब्राउज़र में रहते हैं। स्थायी प्रति के लिए प्रिंट करें।')}</p>`)}
function notebook(){
dialog(t('My notebook','मेरी कॉपी'),`<div class="row printbar"><span>${records.length} ${t('saved readings','सहेजी गई रीडिंग')}</span>${btn(t('Print / PDF','प्रिंट / PDF'),'window.print()','print','outline')}</div>`+
[current,...defs.map((_,i)=>i).filter(i=>i!==current&&(rowsFor(i).length||notes[i]))].map(i=>`<section class="notes"><h3>${nameOf(i)}</h3>${observations(i,false)}<label>${t('Notes','नोट्स')}<textarea id="note${i}" rows="3" placeholder="${t('Write your conclusion…','अपना निष्कर्ष लिखें…')}" oninput="editNote(${i},this)"></textarea></label><p class="printed" id="printed${i}"></p></section>`).join('')+`<small>${t('Saved in this browser on this device.','इसी डिवाइस के ब्राउज़र में सहेजा गया।')}</small>`);
defs.forEach((d,i)=>{if($('note'+i))$('note'+i).value=$('printed'+i).textContent=notes[i]||''})}
function editNote(i,el){notes[i]=el.value;$('printed'+i).textContent=el.value;if(!put('notes',notes))toast(t('Note saved for this session only.','नोट केवल इस सत्र में सहेजा गया।'))}
render()

