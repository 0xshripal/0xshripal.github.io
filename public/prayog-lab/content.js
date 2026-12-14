const $=id=>document.getElementById(id);
function get(key, fallback){try{return JSON.parse(localStorage.getItem('prayog.2.'+key))??fallback}catch{return fallback}}
function put(key,value){try{localStorage.setItem('prayog.2.'+key,JSON.stringify(value));return true}catch{return false}}
let hi=get('hindi',false);
const t=(a,b)=>hi?b:a;
const defs=[
['emf','Potentiometer','विभवमापी','Experiment 5','प्रयोग 5','Compare the EMFs of two primary cells using a potentiometer.','विभवमापी की सहायता से दो प्राथमिक सेलों के विद्युत वाहक बलों की तुलना करें।'],
['mirror','Concave Mirror','अवतल दर्पण','Activity 7','क्रियाकलाप 7','Move a candle to study the position, size and nature of its image.','मोमबत्ती की दूरी बदलकर प्रतिबिम्ब की स्थिति, आकार और प्रकृति का अध्ययन करें।'],
['titration','Titration','अनुमापन','Volumetric analysis','आयतनमितीय विश्लेषण','Determine the concentration of Mohr’s salt using standard KMnO₄ solution.','मानक KMnO₄ विलयन से मोहर लवण की मोलरता ज्ञात करें।'],
['lead','Lead Acetate','लेड एसीटेट','Experiment 16','प्रयोग 16','Identify the acidic and basic radicals in a sample of lead acetate.','दिए गए लवण में एसीटेट ऋणायन और लेड धनायन की पुष्टि करें।'],
['protein','Protein Test','प्रोटीन परीक्षण','Biuret test','बायूरेट परीक्षण','Test food samples for proteins using the Biuret reaction.','बायूरेट अभिक्रिया से खाद्य नमूनों में प्रोटीन की जाँच करें।'],
['rate','Rate of Reaction','अभिक्रिया वेग','Experiment 27','प्रयोग 27','Study how temperature affects the reaction between Na₂S₂O₃ and HCl.','Na₂S₂O₃ और HCl की अभिक्रिया के वेग पर ताप का प्रभाव देखें।']
];
const nameOf=i=>defs[i][hi?2:1], sub=i=>defs[i][hi?4:3];
const lengths=[[914,657],[896,654],[854,610],[811,591],[794,575],[768,564]];
const temps=[30,40,50,60],times=[48,24,16,12];
const samples=()=>[t('Egg white','अंडे की सफेदी'),t('Milk','दूध'),t('Sugar solution','चीनी का घोल'),t('Water','जल')];
const tests=()=>[
['FeCl₃',t('Neutral ferric chloride','उदासीन फेरिक क्लोराइड'),t('Deep red solution','गहरा लाल विलयन'),'CH₃COO⁻','#b73223'],
['HCl',t('Dilute hydrochloric acid','तनु हाइड्रोक्लोरिक अम्ल'),t('White precipitate of PbCl₂','PbCl₂ का श्वेत अवक्षेप'),t('Group I · Pb²⁺ possible','समूह I · Pb²⁺ सम्भव'),'#fff'],
['K₂CrO₄',t('Potassium chromate','पोटैशियम क्रोमेट'),t('Yellow precipitate of PbCrO₄','PbCrO₄ का पीला अवक्षेप'),'Pb²⁺','#ffd21d'],
['KI',t('Potassium iodide','पोटैशियम आयोडाइड'),t('Golden yellow precipitate of PbI₂','PbI₂ का सुनहरा पीला अवक्षेप'),'Pb²⁺','#ffb305']];
const aim=(i,acid)=>i===2&&acid?t('Determine the concentration of HCl using standard NaOH and phenolphthalein.','मानक NaOH और फ़ीनॉल्फ़्थेलीन से HCl की मोलरता ज्ञात करें।'):defs[i][hi?6:5];
const manual=(i,acid)=>[
{
eq:'E₁ / E₂ = ℓ₁ / ℓ₂',
theory:t('The potential drop along a uniform wire is proportional to its length at constant current. When the galvanometer reads zero, no current flows through the selected test cell. Its EMF equals the potential drop along the balancing length.','नियत धारा पर एकसमान तार में विभव पतन उसकी लंबाई के समानुपाती होता है। गैल्वेनोमीटर का विक्षेप शून्य होने पर चुने गए सेल में धारा नहीं बहती। उसका विद्युत वाहक बल संतुलन लंबाई के विभव पतन के बराबर होता है।'),
kit:t('10 m potentiometer wire, driver cell, rheostat, two cells, galvanometer and jockey.','10 m विभवमापी तार, चालक सेल, धारा नियंत्रक, दो सेल, गैल्वेनोमीटर और जॉकी।'),
steps:t(['Choose a trial. The current stays fixed for both cells in this trial.','Select E₁. Drag the jockey along AB until the needle is near zero. Use the fine controls to find the exact null point.','Lock ℓ₁, then repeat with E₂ and lock ℓ₂.','Record the pair. Change the trial and compare the ratios in Observations.'],['एक प्रेक्षण चुनें। इस प्रेक्षण में दोनों सेलों के लिए धारा नियत रहेगी।','E₁ चुनें। जॉकी को AB पर सरकाकर सुई शून्य के पास लाएँ। सूक्ष्म नियंत्रण से ठीक शून्य विक्षेप पाएँ।','ℓ₁ दर्ज करें। अब E₂ के लिए यही प्रक्रिया दोहराकर ℓ₂ दर्ज करें।','जोड़ी सहेजें। अगला प्रेक्षण लें और प्रेक्षण सारणी में अनुपातों की तुलना करें।']),
note:t('The six pairs are based on the practical notebook. Their recalculated mean is 1.38 to two decimal places. The notebook reports 1.37.','छह जोड़ियाँ प्रैक्टिकल कॉपी से ली गई हैं। गणना करने पर दो दशमलव तक माध्य 1.38 है। कॉपी में 1.37 लिखा है।'),
q:t('What is zero at the balance point?','संतुलन बिंदु पर क्या शून्य होता है?'),options:t(['Cell EMF','Galvanometer current','Wire length'],['सेल का विद्युत वाहक बल','गैल्वेनोमीटर की धारा','तार की लंबाई']),answer:1
},
{
eq:'1/f = 1/u + 1/v    ·    m = −v/u',
theory:t('Here u and f are positive distances in front of the mirror. A positive v denotes a real image in front. A negative v denotes a virtual image behind the mirror. The magnitude of m gives the size ratio.','यहाँ दर्पण के सामने की दूरियाँ u और f धनात्मक ली गई हैं। धनात्मक v सामने वास्तविक प्रतिबिम्ब बताता है। ऋणात्मक v पीछे आभासी प्रतिबिम्ब बताता है। |m| से आकार का अनुपात मिलता है।'),
kit:t('Concave mirror of focal length 15 cm, candle, screen and optical bench.','15 cm फोकस दूरी का अवतल दर्पण, मोमबत्ती, पर्दा और प्रकाशीय बेंच।'),
steps:t(['Set the candle beyond C. Trace the ray parallel to the axis as it reflects through F.','Move the screen until the real image comes into focus, or choose Focus screen.','Compare the image at C, between C and F, and at F. Then move inside F.','Record each case and compare with the reference table.'],['मोमबत्ती C के बाहर रखें। मुख्य अक्ष के समानांतर किरण परावर्तन के बाद F से जाती है।','पर्दा खिसकाकर वास्तविक प्रतिबिम्ब को स्पष्ट करें या पर्दा फोकस करें चुनें।','वस्तु को C पर, C और F के बीच, F पर और फिर F के भीतर रखकर देखें।','हर स्थिति दर्ज करके संदर्भ सारणी से मिलाएँ।']),
note:t('At F the reflected rays are parallel. A virtual image cannot be caught on a screen. Near F the image may lie beyond the displayed bench.','F पर परावर्तित किरणें समानांतर हैं। आभासी प्रतिबिम्ब पर्दे पर नहीं बनता। F के पास प्रतिबिम्ब दिखाई गई बेंच से बाहर हो सकता है।'),
q:t('Where does the image form when the candle is at C?','मोमबत्ती C पर हो तो प्रतिबिम्ब कहाँ बनता है?'),options:t(['At C','At F','Behind the mirror'],['C पर','F पर','दर्पण के पीछे']),answer:0
},
{
eq:acid?'HCl + NaOH → NaCl + H₂O':'MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O',
theory:acid?t('At equivalence, moles of HCl equal moles of NaOH. Phenolphthalein changes from colourless to pink just beyond equivalence. The first faint pink tint is the endpoint.','तुल्यता बिंदु पर HCl और NaOH के मोल बराबर होते हैं। इसके ठीक बाद फ़ीनॉल्फ़्थेलीन रंगहीन से गुलाबी होता है। पहला स्थायी हल्का गुलाबी रंग अंतिम बिंदु है।'):t('In acidic solution, one permanganate ion oxidises five Fe²⁺ ions. The purple colour disappears while Fe²⁺ is present. The first slight excess of permanganate gives a persistent pale pink tint. KMnO₄ acts as its own indicator.','अम्लीय विलयन में एक परमैंगनेट आयन पाँच Fe²⁺ आयनों को ऑक्सीकृत करता है। Fe²⁺ रहने तक बैंगनी रंग गायब होता है। KMnO₄ की पहली हल्की अधिकता से स्थायी हल्का गुलाबी रंग मिलता है। KMnO₄ स्वयं सूचक है।'),
kit:acid?t('Burette with 0.100 M NaOH, conical flask with 20.00 mL HCl and phenolphthalein.','ब्यूरेट में 0.100 M NaOH, शंक्वाकार फ्लास्क में 20.00 mL HCl और फ़ीनॉल्फ़्थेलीन।'):t('Burette with 0.020 M KMnO₄, conical flask with 20.00 mL Mohr’s salt solution and dilute H₂SO₄.','ब्यूरेट में 0.020 M KMnO₄, शंक्वाकार फ्लास्क में 20.00 mL मोहर लवण का विलयन और तनु H₂SO₄।'),
steps:t(['The flask is prepared and the burette starts at 0.00 mL. Check the solutions using the labels.','Start the flow. The flask mixes automatically. Pause as the reading approaches 18 mL.','Add one drop at a time near the endpoint. Stop at the first persistent pale pink colour.','Record the reading. Use Reset for another trial. A deep pink colour means that excess titrant was added.'],['फ्लास्क तैयार है और ब्यूरेट की प्रारंभिक रीडिंग 0.00 mL है। लेबल से विलयन जाँचें।','प्रवाह शुरू करें। मिश्रण अपने आप होता है। 18 mL के पास प्रवाह रोकें।','अंतिम बिंदु के पास एक बार में एक बूँद डालें। पहला स्थायी हल्का गुलाबी रंग आते ही रुकें।','रीडिंग सहेजें। नए प्रयास के लिए रीसेट करें। गहरा गुलाबी रंग बताता है कि अनुमापक अधिक डाला गया है।']),
note:(acid?'M(HCl) ≈ 0.100 × V(NaOH) / 20.00':'M(Fe²⁺) ≈ 5 × 0.020 × V(KMnO₄) / 20.00')+t(' with both volumes in mL. One simulated drop is 0.05 mL.','। दोनों आयतन mL में हैं। एक आभासी बूँद 0.05 mL की है।'),
q:acid?t('Which indicator is used in this acid–base titration?','इस अम्ल–क्षार अनुमापन में कौन सा सूचक है?'):t('What acts as the indicator in this redox titration?','इस रेडॉक्स अनुमापन में सूचक कौन है?'),options:['KMnO₄',t('Phenolphthalein','फ़ीनॉल्फ़्थेलीन'),'H₂SO₄'],answer:acid?1:0
},
{
eq:'Pb²⁺ + 2I⁻ → PbI₂↓',
theory:t('Lead acetate dissociates into Pb²⁺ and CH₃COO⁻. The neutral ferric chloride test gives a deep red colour with acetate. A white chloride precipitate suggests a Group I ion. Golden yellow lead iodide or yellow lead chromate confirms lead in this sample.','लेड एसीटेट से Pb²⁺ और CH₃COO⁻ मिलते हैं। उदासीन फेरिक क्लोराइड से एसीटेट गहरा लाल रंग देता है। श्वेत क्लोराइड अवक्षेप प्रथम समूह का संकेत है। सुनहरा पीला लेड आयोडाइड या पीला लेड क्रोमेट लेड की पुष्टि करता है।'),
kit:t('Virtual salt sample, separate test tubes and four test reagents.','आभासी लवण, अलग-अलग परखनलियाँ और चार परीक्षण अभिकर्मक।'),
steps:t(['Choose a test and add the virtual reagent. Note the colour or precipitate.','Record the observation. Each new test uses a fresh portion of the solution.','Run the acetate test and at least one confirmatory lead test to identify both ions.'],['परीक्षण चुनकर आभासी अभिकर्मक डालें। रंग या अवक्षेप देखें।','प्रेक्षण दर्ज करें। हर नए परीक्षण में विलयन का अलग भाग मिलता है।','दोनों आयनों को पहचानने के लिए एसीटेट और कम से कम एक पुष्टिकारी लेड परीक्षण करें।']),
note:t('Simulation only. Lead and chromate compounds are toxic. Never handle or dispose of these chemicals at home.','केवल आभासी अभ्यास। लेड और क्रोमेट के यौगिक विषैले हैं। इन्हें घर पर न छुएँ और न ही नाली में डालें।'),
q:t('Which precipitate forms in the iodide test?','आयोडाइड परीक्षण में कौन सा अवक्षेप बनता है?'),options:['PbCl₂','PbCrO₄','PbI₂'],answer:2
},
{
eq:t('Peptide bonds + Cu²⁺ in alkali → violet complex','पेप्टाइड बंध + क्षारीय माध्यम में Cu²⁺ → बैंगनी संकुल'),
theory:t('In alkaline solution copper(II) ions form a violet complex with molecules containing at least two peptide bonds. A negative sample stays blue. Water is a negative control.','क्षारीय माध्यम में कॉपर(II) आयन कम से कम दो पेप्टाइड बंध वाले अणुओं के साथ बैंगनी संकुल बनाते हैं। ऋणात्मक नमूना नीला रहता है। जल ऋणात्मक नियंत्रण है।'),
kit:t('Sample tubes, Biuret reagent and water for comparison.','नमूने की परखनलियाँ, बायूरेट अभिकर्मक और तुलना के लिए जल।'),
steps:t(['Select a sample. A second tube contains water.','Add Biuret reagent to both tubes, then mix. Compare the two colours.','Record the result and repeat with a different food sample.'],['नमूना चुनें। दूसरी परखनली में जल है।','दोनों में बायूरेट अभिकर्मक डालकर मिलाएँ। रंगों की तुलना करें।','परिणाम सहेजें और अन्य खाद्य नमूने के साथ दोहराएँ।']),
note:t('Blue indicates no detectable protein in this model. Never taste laboratory samples.','इस मॉडल में नीला रंग दर्शाता है कि प्रोटीन का पता नहीं चला। प्रयोगशाला के नमूने कभी न चखें।'),
q:t('Which colour is a positive Biuret test?','बायूरेट परीक्षण का धनात्मक रंग क्या है?'),options:t(['Blue','Violet','Orange'],['नीला','बैंगनी','नारंगी']),answer:1
},
{
eq:'Na₂S₂O₃ + 2HCl → 2NaCl + H₂O + SO₂ + S↓',
theory:t('Sulfur particles make the solution cloudy until the cross underneath disappears. For the same amount of cloudiness, 1/t measures relative rate. Increasing temperature usually increases the fraction of collisions with enough energy for reaction.','सल्फर के कण विलयन को धुँधला करते हैं और नीचे का क्रॉस दिखना बंद हो जाता है। समान धुँधलेपन के लिए 1/t आपेक्षिक वेग बताता है। ताप बढ़ने पर पर्याप्त ऊर्जा वाले टकरावों का अनुपात सामान्यतः बढ़ता है।'),
kit:t('Virtual flask containing sodium thiosulfate, hydrochloric acid, thermometer, cross and stopwatch.','सोडियम थायोसल्फेट वाला आभासी फ्लास्क, हाइड्रोक्लोरिक अम्ल, थर्मामीटर, क्रॉस और विराम घड़ी।'),
steps:t(['Select 30 °C. Use the same volumes and concentrations for every trial.','Start the reaction and watch the cross from above. The timer stops when the cross disappears.','Save the time and repeat at 40, 50 and 60 °C. Compare the graph of 1/t against temperature.'],['30 °C चुनें। हर बार समान आयतन और सांद्रता रखें।','अभिक्रिया शुरू करें और ऊपर से क्रॉस देखें। क्रॉस गायब होते ही घड़ी रुकेगी।','समय सहेजें और 40, 50 व 60 °C पर दोहराएँ। ताप और 1/t के ग्राफ की तुलना करें।']),
note:t('Times come from the supplied notebook. They illustrate these four trials only. This reaction releases irritating SO₂ gas. Use the simulation for home practice.','समय प्रैक्टिकल कॉपी के चार प्रेक्षणों से लिए गए हैं। इस अभिक्रिया में जलन पैदा करने वाली SO₂ गैस निकलती है। घर पर केवल आभासी अभ्यास करें।'),
q:t('Why does the cross disappear?','क्रॉस क्यों गायब होता है?'),options:t(['Sulfur forms','The acid evaporates','The flask changes shape'],['सल्फर बनता है','अम्ल वाष्पित होता है','फ्लास्क का आकार बदलता है']),answer:0
}][i];

