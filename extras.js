/* Numerology, remedies, names, extra KP tables, Lal Kitab debts, the twelve houses and the running dasha in detail. Rows: key | English | Tamil | Hindi | Telugu. */
{
const J = window.Jyotish, F = window.Feat, K = window.K, T = k => K.T(k), mod = J.mod, P9 = J.PLANETS, LORD = J.SIGN_LORD;
for (const row of `
Numerology|Numerology|எண் கணிதம்|अंक ज्योतिष|సంఖ్యా శాస్త్రం
Remedies|Gemstones and remedies|ரத்தினம், பரிகாரம்|रत्न और उपाय|రత్నాలు, పరిహారాలు
Names|Baby names and Ishta Devata|குழந்தை பெயர், இஷ்ட தெய்வம்|शिशु नाम और इष्ट देवता|శిశువు పేర్లు, ఇష్ట దైవం
KPextra|KP: 4-step and cuspal links|கே.பி: 4 படி, பாவத் தொடர்பு|केपी: 4 चरण और भाव संबंध|కేపీ: 4 మెట్లు, భావ సంబంధాలు
KPnow|KP now|இப்போதைய கே.பி|केपी अभी|ప్రస్తుత కేపీ
Debts|Lal Kitab debts and teva|லால் கிதாப் கடன்கள், தேவா|लाल किताब ऋण और टेवा|లాల్ కితాబ్ ఋణాలు, తేవా
Radical number|Radical number (birth day)|பிறவி எண் (பிறந்த நாள்)|मूलांक (जन्म दिन)|మూల సంఖ్య (పుట్టిన రోజు)
Name number|Name number|பெயர் எண்|नामांक|నామ సంఖ్య
Ruling planet|Ruling planet|ஆளும் கிரகம்|स्वामी ग्रह|పాలక గ్రహం
Friendly numbers|Friendly numbers|நட்பு எண்கள்|मित्र अंक|మిత్ర సంఖ్యలు
Neutral numbers|Neutral numbers|சம எண்கள்|सम अंक|సమ సంఖ్యలు
Unfriendly numbers|Unfriendly numbers|பகை எண்கள்|शत्रु अंक|శత్రు సంఖ్యలు
Good dates|Good dates in each month|ஒவ்வொரு மாதமும் நல்ல தேதிகள்|हर महीने की शुभ तिथियाँ|ప్రతి నెల శుభ తేదీలు
Good day|Good weekday|நல்ல கிழமை|शुभ वार|శుభ వారం
Good direction|Good direction|நல்ல திசை|शुभ दिशा|శుభ దిశ
Good colours|Good colours|நல்ல நிறங்கள்|शुभ रंग|శుభ రంగులు
Fast day|Fast day|விரத நாள்|व्रत का दिन|ఉపవాస దినం
NUMTX|Number {a} is linked with {b}: {c}. Work and study that use these qualities suit you well.|எண் {a} {b} கிரகத்துடன் தொடர்புடையது: {c}. இந்தக் குணங்களைப் பயன்படுத்தும் வேலையும் படிப்பும் உங்களுக்குப் பொருந்தும்.|अंक {a} का संबंध {b} से है: {c}। इन गुणों वाले काम और पढ़ाई आपके लिए अच्छे हैं।|సంఖ్య {a} {b} గ్రహానికి చెందినది: {c}. ఈ లక్షణాలను ఉపయోగించే పని, చదువు మీకు సరిపోతాయి.
NAMENO|Write the name in English letters to get the name number.|பெயர் எண்ணைப் பெற பெயரை ஆங்கில எழுத்தில் எழுதவும்.|नामांक के लिए नाम अंग्रेज़ी अक्षरों में लिखें।|నామ సంఖ్య కోసం పేరును ఆంగ్ల అక్షరాలలో రాయండి.
East|East|கிழக்கு|पूर्व|తూర్పు
West|West|மேற்கு|पश्चिम|పడమర
North|North|வடக்கு|उत्तर|ఉత్తరం
South|South|தெற்கு|दक्षिण|దక్షిణం
North-east|North-east|வடகிழக்கு|उत्तर-पूर्व|ఈశాన్యం
North-west|North-west|வடமேற்கு|उत्तर-पश्चिम|వాయవ్యం
South-east|South-east|தென்கிழக்கு|दक्षिण-पूर्व|ఆగ్నేయం
South-west|South-west|தென்மேற்கு|दक्षिण-पश्चिम|నైరుతి
CL_Sun|Orange, gold|ஆரஞ்சு, பொன்|नारंगी, सुनहरा|నారింజ, బంగారు
CL_Moon|White, cream|வெள்ளை, கிரீம்|सफ़ेद, क्रीम|తెలుపు, క్రీమ్
CL_Mars|Red|சிவப்பு|लाल|ఎరుపు
CL_Mercury|Green|பச்சை|हरा|ఆకుపచ్చ
CL_Jupiter|Yellow|மஞ்சள்|पीला|పసుపు
CL_Venus|White, pink|வெள்ளை, இளஞ்சிவப்பு|सफ़ेद, गुलाबी|తెలుపు, గులాబీ
CL_Saturn|Dark blue, black|கருநீலம், கருப்பு|गहरा नीला, काला|ముదురు నీలం, నలుపు
CL_Rahu|Grey, smoky|சாம்பல், புகை நிறம்|स्लेटी, धुएँ जैसा|బూడిద, పొగ రంగు
CL_Ketu|Brown, mixed|பழுப்பு, பல நிறம்|भूरा, चितकबरा|గోధుమ, మిశ్రమ
Life stone|Life stone|வாழ்க்கை ரத்தினம்|जीवन रत्न|జీవన రత్నం
Lucky stone|Lucky stone|அதிர்ஷ்ட ரத்தினம்|कारक रत्न|అదృష్ట రత్నం
Fortune stone|Fortune stone|பாக்கிய ரத்தினம்|भाग्य रत्न|భాగ్య రత్నం
Finger|Finger|விரல்|उँगली|వేలు
Ring finger|Ring finger|மோதிர விரல்|अनामिका|ఉంగరపు వేలు
Little finger|Little finger|சுண்டு விரல்|कनिष्ठा|చిటికెన వేలు
Index finger|Index finger|ஆள்காட்டி விரல்|तर्जनी|చూపుడు వేలు
Middle finger|Middle finger|நடு விரல்|मध्यमा|మధ్య వేలు
Hessonite|Hessonite|கோமேதகம்|गोमेद|గోమేధికం
Cats eye|Cat's eye|வைடூரியம்|लहसुनिया|వైడూర్యం
Rudraksha|Rudraksha|ருத்ராட்சம்|रुद्राक्ष|రుద్రాక్ష
faces|faces|முகம்|मुखी|ముఖాలు
Yantra|Yantra|யந்திரம்|यंत्र|యంత్రం
Root|Root (worn, not eaten)|வேர் (அணிய மட்டும், உண்ணக் கூடாது)|जड़ (पहनने के लिए, खाने के लिए नहीं)|వేరు (ధరించడానికే, తినకూడదు)
Japa count|Mantra count|மந்திர எண்ணிக்கை|मंत्र जप संख्या|మంత్ర జప సంఖ్య
RT_Sun|Bael|வில்வம்|बेल|మారేడు
RT_Moon|Khirni|கிர்ணி|खिरनी|ఖిర్ని
RT_Mars|Anantmool|நன்னாரி|अनंतमूल|సుగంధిపాల
RT_Mercury|Vidhara|விதாரா|विधारा|విధారా
RT_Jupiter|Banana|வாழை|केला|అరటి
RT_Venus|Castor|ஆமணக்கு|अरंडी|ఆముదం
RT_Saturn|Shami|வன்னி|शमी|జమ్మి
RT_Rahu|White sandal|வெண் சந்தனம்|सफ़ेद चंदन|తెల్ల చందనం
RT_Ketu|Ashwagandha|அமுக்கரா|अश्वगंधा|అశ్వగంధ
GEMNOTE|These follow the lords of houses 1, 5 and 9. They are traditional beliefs, not proven treatment. You never need to spend money on them.|இவை 1, 5, 9 ஆம் பாவ அதிபதிகளைப் பின்பற்றுகின்றன. இவை பாரம்பரிய நம்பிக்கைகள், நிரூபிக்கப்பட்ட சிகிச்சை அல்ல. இவற்றுக்காகப் பணம் செலவழிக்கத் தேவையில்லை.|ये भाव 1, 5 और 9 के स्वामियों पर आधारित हैं। ये पारंपरिक मान्यताएँ हैं, सिद्ध उपचार नहीं। इन पर पैसा खर्च करना ज़रूरी नहीं।|ఇవి 1, 5, 9 భావాధిపతుల ఆధారంగా ఉంటాయి. ఇవి సాంప్రదాయ నమ్మకాలు, నిరూపిత చికిత్స కాదు. వీటికి డబ్బు ఖర్చు చేయాల్సిన అవసరం లేదు.
First sounds|First sounds for the name|பெயரின் முதல் எழுத்துகள்|नाम के पहले अक्षर|పేరు మొదటి అక్షరాలు
Your pada|Your pada|உங்கள் பாதம்|आपका चरण|మీ పాదం
Ishta Devata|Ishta Devata|இஷ்ட தெய்வம்|इष्ट देवता|ఇష్ట దైవం
ISHTA|The sign 12th from Karakamsa is {a}. Its planet is {b}, so tradition points to {c}.|காரகாம்சத்திலிருந்து 12 ஆம் ராசி {a}. அதன் கிரகம் {b}; எனவே மரபின்படி {c}.|कारकांश से 12वीं राशि {a} है। उसका ग्रह {b} है, इसलिए परंपरा के अनुसार {c}।|కారకాంశ నుండి 12వ రాశి {a}. దాని గ్రహం {b}; కాబట్టి సాంప్రదాయం ప్రకారం {c}.
DV_Sun|Shiva or Rama|சிவன் அல்லது ராமர்|शिव या राम|శివుడు లేదా రాముడు
DV_Moon|Krishna or Parvati|கிருஷ்ணர் அல்லது பார்வதி|कृष्ण या पार्वती|కృష్ణుడు లేదా పార్వతి
DV_Mars|Murugan, Hanuman or Narasimha|முருகன், அனுமன் அல்லது நரசிம்மர்|कार्तिकेय, हनुमान या नरसिंह|సుబ్రహ్మణ్యుడు, హనుమంతుడు లేదా నరసింహుడు
DV_Mercury|Vishnu|விஷ்ணு|विष्णु|విష్ణువు
DV_Jupiter|Vishnu as Vamana, or your guru|வாமனர் அல்லது உங்கள் குரு|वामन या आपके गुरु|వామనుడు లేదా మీ గురువు
DV_Venus|Lakshmi|லட்சுமி|लक्ष्मी|లక్ష్మి
DV_Saturn|Venkateswara or Ayyappa|வெங்கடேஸ்வரர் அல்லது ஐயப்பன்|वेंकटेश्वर या अय्यप्पा|వేంకటేశ్వరుడు లేదా అయ్యప్ప
DV_Rahu|Durga|துர்கை|दुर्गा|దుర్గ
DV_Ketu|Ganesha|விநாயகர்|गणेश|గణేశుడు
4-step|4-step significators|4 படி குறிகாட்டிகள்|4 चरण कारक|4 మెట్ల కారకాలు
Step|Step|படி|चरण|మెట్టు
Cuspal links|Cuspal links (sub lord)|பாவத் தொடர்பு (உப அதிபதி)|भाव संबंध (उप स्वामी)|భావ సంబంధం (ఉప అధిపతి)
Linked houses|Linked houses|தொடர்புடைய பாவங்கள்|संबंधित भाव|సంబంధిత భావాలు
Nakshatra Nadi|Nakshatra Nadi|நட்சத்திர நாடி|नक्षत्र नाड़ी|నక్షత్ర నాడి
Debt|Debt|கடன்|ऋण|ఋణం
D_self|Own debt|சொந்தக் கடன்|स्व ऋण|స్వ ఋణం
D_mother|Mother's debt|தாய்க் கடன்|मातृ ऋण|మాతృ ఋణం
D_kin|Relatives' debt|உறவினர் கடன்|रिश्तेदारी का ऋण|బంధు ఋణం
D_girl|Daughter's or sister's debt|மகள் / சகோதரி கடன்|पुत्री / बहन का ऋण|కుమార్తె / సోదరి ఋణం
D_father|Ancestral debt|பித்ரு கடன்|पितृ ऋण|పితృ ఋణం
D_wife|Wife's debt|மனைவிக் கடன்|स्त्री ऋण|భార్య ఋణం
D_harsh|Debt of harshness|கொடுமைக் கடன்|निर्दयी ऋण|నిర్దయ ఋణం
D_unborn|Debt of the unborn|பிறவாதவர் கடன்|अजन्मे का ऋण|అజన్మ ఋణం
D_nature|Nature's debt|இயற்கைக் கடன்|कुदरती ऋण|ప్రకృతి ఋణం
Teva|Teva (chart type)|தேவா (ஜாதக வகை)|टेवा (कुंडली का प्रकार)|తేవా (జాతక రకం)
V_blind|Blind teva|குருட்டு தேவா|अंधा टेवा|అంధ తేవా
V_half|Night-blind teva|அரைக் குருட்டு தேவா|रतांध टेवा|రేచీకటి తేవా
V_dharma|Dharmi teva|தர்ம தேவா|धर्मी टेवा|ధర్మ తేవా
V_minor|Minor teva|இளம் தேவா|नाबालिग टेवा|మైనర్ తేవా
Houses in detail|Twelve houses in detail|பன்னிரண்டு வீடுகளின் பலன்|बारह भावों का विवरण|పన్నెండు భావాల వివరణ
Running dasha|Current and next dasha: sub-periods in detail|நடப்பு, அடுத்த தசை: புக்தி பலன்கள்|वर्तमान और अगली दशा: अंतर्दशा फल|ప్రస్తుత, తదుపరి దశ: అంతర్దశ ఫలాలు
PLHERE|Planets here: {a}.|இங்குள்ள கிரகங்கள்: {a}.|यहाँ स्थित ग्रह: {a}।|ఇక్కడ ఉన్న గ్రహాలు: {a}.
PLNONE|No planets here, so its ruler tells most of the story.|இங்கு கிரகங்கள் இல்லை; அதன் அதிபதியே முக்கியமாகப் பலன் தருகிறார்.|यहाँ कोई ग्रह नहीं है, इसलिए इसका स्वामी ही मुख्य फल देता है।|ఇక్కడ గ్రహాలు లేవు, కాబట్టి దీని అధిపతి ప్రధానంగా ఫలితమిస్తాడు.
PLLOOK|It is aspected by {a}.|இதைப் பார்க்கும் கிரகங்கள்: {a}.|इस पर दृष्टि डालने वाले ग्रह: {a}।|దీన్ని చూసే గ్రహాలు: {a}.
LKNOTE|Lal Kitab traditions differ on these rules. The list shows the placements counted here.|இவ்விதிகளில் லால் கிதாப் மரபுகள் வேறுபடும். இங்கு கணக்கிடப்பட்ட நிலைகள் காட்டப்பட்டுள்ளன.|इन नियमों पर लाल किताब की परंपराएँ अलग हैं। यहाँ गिनी गई स्थितियाँ दिखाई गई हैं।|ఈ నియమాలపై లాల్ కితాబ్ సంప్రదాయాలు వేరుగా ఉంటాయి. ఇక్కడ లెక్కించిన స్థానాలు చూపబడ్డాయి.
`.trim().split('\n')) { const [k, en, ta, hi, te] = row.split('|'); window.DICT[k] = { en, ta, hi, te }; }

const table = (head, rows, title) => ({ t: 'table', title, head, rows }), kv = (rows, title) => ({ t: 'kv', rows, title }), p = s => ({ t: 'p', s }), h = s => ({ t: 'h', s }), panel = (title, text, icon) => ({ t: 'panel', title, text, icon, color: K.COLORS[icon] }), fx = (k, o) => T(k).replace(/\{(\w)\}/g, (_, x) => o[x]);
const NUM = [0, 'Sun', 'Moon', 'Jupiter', 'Rahu', 'Mercury', 'Venus', 'Ketu', 'Saturn', 'Mars'], root = n => { while (n > 9) n = [...String(n)].reduce((a, b) => a + +b, 0); return n; }, as = n => n === 'Rahu' ? 'Saturn' : n === 'Ketu' ? 'Mars' : n;
const rel = (a, b) => a === b ? 1 : as(a) === as(b) ? 1 : F.nat(as(a), as(b));
const DAY = { Sun: 0, Moon: 1, Mars: 2, Mercury: 3, Jupiter: 4, Venus: 5, Saturn: 6, Rahu: 6, Ketu: 2 }, DIR = { Sun: 'East', Moon: 'North-west', Mars: 'South', Mercury: 'North', Jupiter: 'North-east', Venus: 'South-east', Saturn: 'West', Rahu: 'South-west', Ketu: 'South-west' };
const CH = { 1: 'aijqy', 2: 'bkr', 3: 'cgls', 4: 'dmt', 5: 'ehnx', 6: 'uvw', 7: 'oz', 8: 'fp' }, nameNo = F.nameNo = s => { const v = [...s.toLowerCase()].map(c => +Object.keys(CH).find(k => CH[k].includes(c)) || 0).reduce((a, b) => a + b, 0); return v ? [v, root(v)] : null; };
const GEM = { Sun: 'Ruby', Moon: 'Pearl', Mars: 'Coral', Mercury: 'Emerald', Jupiter: 'Yellow sapphire', Venus: 'Diamond', Saturn: 'Blue sapphire', Rahu: 'Hessonite', Ketu: 'Cats eye' }, MET = { Sun: 'Gold', Moon: 'Silver', Mars: 'Copper', Mercury: 'Gold', Jupiter: 'Gold', Venus: 'Silver', Saturn: 'Silver', Rahu: 'Silver', Ketu: 'Silver' }, FIN = { Sun: 'Ring finger', Moon: 'Little finger', Mars: 'Ring finger', Mercury: 'Little finger', Jupiter: 'Index finger', Venus: 'Middle finger', Saturn: 'Middle finger', Rahu: 'Middle finger', Ketu: 'Ring finger' };
const RUD = { Sun: 12, Moon: 2, Mars: 3, Mercury: 4, Jupiter: 5, Venus: 6, Saturn: 7, Rahu: 8, Ketu: 9 }, JAP = { Sun: 7000, Moon: 11000, Mars: 10000, Mercury: 9000, Jupiter: 19000, Venus: 16000, Saturn: 23000, Rahu: 18000, Ketu: 17000 };
const SY = 'Chu Che Cho La|Li Lu Le Lo|A I U E|O Va Vi Vu|Ve Vo Ka Ki|Ku Gha Nga Chha|Ke Ko Ha Hi|Hu He Ho Da|Di Du De Do|Ma Mi Mu Me|Mo Ta Ti Tu|Te To Pa Pi|Pu Sha Na Tha|Pe Po Ra Ri|Ru Re Ro Ta|Ti Tu Te To|Na Ni Nu Ne|No Ya Yi Yu|Ye Yo Bha Bhi|Bhu Dha Pha Dha|Bhe Bho Ja Ji|Khi Khu Khe Kho|Ga Gi Gu Ge|Go Sa Si Su|Se So Da Di|Du Tha Jha Na|De Do Cha Chi'.split('|').map(x => x.split(' '));
/* placements counted for each Lal Kitab debt: planets, houses */
const DEBT = F.DEBT = [['D_self', 'Venus Saturn Rahu Ketu', [5]], ['D_mother', 'Ketu', [4]], ['D_kin', 'Mercury Ketu', [1, 8]], ['D_girl', 'Moon', [3, 6]], ['D_father', 'Venus Mercury Rahu', [2, 5, 9, 12]], ['D_wife', 'Sun Moon Rahu', [2, 7]], ['D_harsh', 'Sun Moon Mars', [10, 11]], ['D_unborn', 'Venus Sun Mars', [12]], ['D_nature', 'Moon Mars', [6]]];

const base = K.sections;
K.sections = x => {
  const { p: P, c, o } = x, S = base(x), q = c.planets, L = c.asc.sign, mo = q.Moon.sign, kp = () => F.kp(c, P, o), tone = n => { const d = F.dignity(n, q[n].sign); return T(['exalted', 'own'].includes(d) ? 'Strong here; results come more easily.' : ['enemy', 'debilitated'].includes(d) ? 'Needs extra care and patience here.' : 'Average strength; steady effort brings results.'); };
  return { ...S,
    numero: () => {
      const d = +P.date.slice(8), a = root(d), b = root([...P.date.replace(/\D/g, '')].reduce((s, v) => s + +v, 0)), nn = nameNo(P.name || ''), r = NUM[a], f = v => [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(i => rel(r, NUM[i]) === v).join(', ') || '–', txt = n => fx('NUMTX', { a: n, b: T(NUM[n]), c: T('T_' + NUM[n]) });
      return [{ t: 'info', title: T('Numerology'), items: [[T('Radical number'), a], [T('Destiny number'), b], [T('Name number'), nn ? `${nn[1]} (${nn[0]})` : '–'], [T('Ruling planet'), T(r)]] },
        kv([['Friendly numbers', f(1)], ['Neutral numbers', f(0)], ['Unfriendly numbers', f(-1)], ['Good dates', [a, a + 9, a + 18, a + 27].filter(v => v < 32).join(', ')], ['Good day', T(K.WD[DAY[r]])], ['Good direction', T(DIR[r])], ['Good colours', T('CL_' + r)], ['Gemstone', T(GEM[r])], ['Fast day', T(K.WD[DAY[r]])], ['Ishta Devata', T('DV_' + r)]].map(([k, v]) => [T(k), v])),
        panel(`${T('Radical number')}: ${a}`, txt(a), r), panel(`${T('Destiny number')}: ${b}`, txt(b), NUM[b]), ...(nn ? [panel(`${T('Name number')}: ${nn[1]}`, txt(nn[1]), NUM[nn[1]])] : [p(T('NAMENO'))]), panel(T('Traditional remedies'), T('R_' + r), r)];
    },
    remedy: () => {
      const st = [['Life stone', 1], ['Lucky stone', 5], ['Fortune stone', 9]].map(([k, i]) => { const l = LORD[(L + i - 1) % 12]; return [T(k), `${T(l)} (${i})`, T(GEM[l]), T(MET[l]), T(FIN[l]), T(K.WD[DAY[l]])]; });
      return [table(['Gemstone', 'Planets', 'Name', 'Lucky metal', 'Finger', 'Day'].map(T), st, T('Gemstone')), p(T('GEMNOTE')), table(['Planets', 'Gemstone', 'Rudraksha', 'Root', 'Japa count', 'Fast day'].map(T), P9.map(n => [T(n), T(GEM[n]), `${RUD[n]} ${T('faces')}`, T('RT_' + n), JAP[n], T(K.WD[DAY[n]])]), T('Remedies')), kv(P9.map(n => [T(n), T('R_' + n)]), T('Traditional remedies'))];
    },
    names: () => {
      const m = q.Moon, ak = F.karakas(c)[0].planet, s12 = mod(F.varga(9, q[ak].lon) - 1, 12), inn = P9.filter(n => F.varga(9, q[n].lon) === s12), g = inn.sort((a, b) => q[b].deg - q[a].deg)[0] || LORD[s12];
      return [{ t: 'info', title: `${T('First sounds')}: ${K.nk(m.nak)}`, items: SY[m.nak].map((v, i) => [`${T('Pada')} ${i + 1}${i + 1 === m.pada ? ` (${T('Your pada')})` : ''}`, v]) }, panel(T('Ishta Devata'), fx('ISHTA', { a: K.sg(s12), b: T(g), c: T('DV_' + g) }), g), table(['Nakshatra', ...[1, 2, 3, 4]].map((v, i) => i ? `${T('Pada')} ${v}` : T(v)), SY.map((v, i) => Object.assign([K.nk(i), ...v], { now: i === m.nak })), T('First sounds'))];
    },
    kpx: () => {
      const k = kp(), LD = n => k.planets[n].lords, f = n => k.planets[n].all.join(', ') || '–', w = n => `${T(n)}: ${f(n)}`, nw = { ms: Date.now() }, now = J.chartAt(nw.ms, P, o), kn = F.kp(now, { ...P, kpn: '' }, o);
      const own = n => { const a = new Set([q[n].house]); k.cusps.forEach((v, i) => LORD[Math.floor(v.lon / 30)] === n && a.add(i + 1)); return [...a].sort((a, b) => a - b).join(', '); };
      return [table([T('Planets'), ...[1, 2, 3, 4].map(i => `${T('Step')} ${i}`)], P9.map(n => { const [, st, sb] = LD(n); return [T(n), w(n), w(st), w(sb), w(LD(sb)[1])]; }), T('4-step')), table(['Planets', 'Houses', 'Star lord', 'Sub lord'].map(T), P9.map(n => [T(n), own(n), `${T(LD(n)[1])}: ${own(LD(n)[1])}`, `${T(LD(n)[2])}: ${own(LD(n)[2])}`]), T('Nakshatra Nadi')),
        table(['House', 'Sub lord', 'Star lord', 'Linked houses'].map(T), k.cusps.map((v, i) => { const sb = v.lords[2], st = LD(sb)[1]; return [i + 1, T(sb), T(st), [...new Set([...k.planets[sb].all, ...k.planets[st].all])].sort((a, b) => a - b).join(', ')]; }), T('Cuspal links')),
        h(`${T('KPnow')}: ${K.day(nw.ms, P.tz)}, ${K.clock(nw.ms, P.tz)}`), kv(kn.ruling.map(([a, b]) => [T(a), T(b)]), T('Ruling planets')), table(['House', 'Sign', 'Degree', 'Star lord', 'Sub lord'].map(T), kn.cusps.map((v, i) => [i + 1, K.sg(Math.floor(v.lon / 30)), K.dms(v.lon % 30, true), T(v.lords[1]), T(v.lords[2])]), T('Cusps'))];
    },
    debts: () => {
      const H = n => q[n].house, rows = DEBT.map(([k, ps, hs]) => { const a = ps.split(' ').filter(n => hs.includes(H(n))); return [T(k), T(a.length ? 'Yes' : 'No'), a.map(n => `${T(n)} ${H(n)}`).join(', ') || '–']; }), tv = F.teva(c);
      return [table(['Debt', 'Status', 'Planets'].map(T), rows, T('Debts')), kv(tv.map(([k, v]) => [T(k), T(v ? 'Yes' : 'No')]), T('Teva')), p(T('LKNOTE'))];
    },
    houses: () => { const see = { Mars: [4, 7, 8], Jupiter: [5, 7, 9], Saturn: [3, 7, 10], Rahu: [5, 7, 9], Ketu: [5, 7, 9] }; return Array.from({ length: 12 }, (_, k) => { const i = k + 1, s = (L + k) % 12, l = LORD[s], inn = P9.filter(n => q[n].house === i), look = P9.filter(n => (see[n] || [7]).some(a => (q[n].house + a - 2) % 12 + 1 === i));
      return { ...panel(`${T('House')} ${i}: ${K.sg(s)}`, [`${T('H' + i)}.`, fx('LORDIN', { a: T(l), b: q[l].house, c: T('H' + q[l].house) }), tone(l), inn.length ? `${fx('PLHERE', { a: inn.map(T).join(', ') })} ${inn.map(n => `${T(n)}: ${T('T_' + n)}.`).join(' ')} ${T('G' + i)}` : T('PLNONE'), look.length ? fx('PLLOOK', { a: look.map(T).join(', ') }) : ''].filter(Boolean).join(' '), s), chips: [[K.sg(s), T('Sign')], [T(l), T('lord')], [q[l].house, `${T('lord')}: ${T('House')}`], [T(F.dignity(l, q[l].sign)), T('Status')]] }; }); },
    antar: () => { const now = Math.max(Date.now(), c.ms), i0 = Math.max(0, c.dasha.findIndex(a => a.end > now)), day = a => K.day(Math.max(a, c.ms), P.tz); return c.dasha.slice(i0, i0 + 2).flatMap(d => [h(`${T(d.name)}: ${day(d.start)} – ${day(d.end)}`), ...J.sub(d.lord, d.start, d.years).filter(a => a.end > c.ms).map(a => { const own = LORD.map((l, s) => l === a.name ? mod(s - L, 12) + 1 : 0).filter(Boolean), hs = [...new Set([q[a.name].house, ...own])]; return { ...panel(`${T(d.name)} – ${T(a.name)}: ${day(a.start)} – ${day(a.end)}`, `${T('T_' + a.name)}. ${T('G' + q[a.name].house)} ${T('Topics in focus')}: ${hs.map(i => T('H' + i)).join('; ')}. ${F.P7.includes(a.name) ? tone(a.name) : ''}`, a.name), chips: [[q[a.name].house, T('House')], [K.sg(q[a.name].sign), T('Sign')], [F.P7.includes(a.name) ? T(F.dignity(a.name, q[a.name].sign)) : '–', T('Status')], [K.nk(q[a.name].nak), T('Nakshatra')]] }; })]); }
  };
};
/* chart types named in Lal Kitab */
F.teva = c => { const q = c.planets, H = n => q[n].house, at = h => P9.filter(n => H(n) === h), foe = (a, b) => F.P7.includes(a) && F.P7.includes(b) ? F.nat(a, b) < 0 || F.nat(b, a) < 0 : ['Rahu', 'Ketu'].includes(a) !== ['Rahu', 'Ketu'].includes(b) && ['Sun', 'Moon', 'Mars'].some(x => x === a || x === b); const ten = at(10);
  return [['V_blind', ten.some((a, i) => ten.slice(i + 1).some(b => foe(a, b)))], ['V_half', H('Sun') === 4 && H('Saturn') === 7], ['V_dharma', H('Jupiter') === H('Saturn') || ['Rahu', 'Ketu'].some(n => H(n) === 4 || H(n) === H('Moon')) || H('Saturn') === 11], ['V_minor', [1, 4, 7, 10].every(h => !at(h).length) || [1, 4, 7, 10].every(h => at(h).every(n => ['Saturn', 'Rahu', 'Ketu', 'Mercury'].includes(n)))]]; };

const add = (g, a, after) => { K.GROUPS.find(v => v[0] === g)[1].push(...a); K.ORDER.splice(after ? K.ORDER.indexOf(after) + 1 : K.ORDER.length, 0, ...a.map(v => v[0])); };
add('Basics', [['numero', 'Numerology'], ['names', 'Names'], ['remedy', 'Remedies']], 'lucky'); add('Other systems', [['kpx', 'KPextra']], 'kp'); add('Other systems', [['debts', 'Debts']], 'lal');
const G = K.GROUPS.find(v => v[1].some(a => a[0] === 'predict'))[0]; add(G, [['houses', 'Houses in detail']], 'predict'); add(G, [['antar', 'Running dasha']], 'dashar');
}
