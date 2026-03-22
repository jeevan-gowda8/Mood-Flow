/* ══════════════════════════════════════════
   DATA — CORRECT KANNADA SONGS FROM REAL KANNADA FILMS
   ══════════════════════════════════════════ */
const data={
  en:{
    happy:{
      quotes:["Every day is a new beginning. Take a deep breath and start again.","You are stronger than you think and more capable than you imagine.","Small steps every day create big change over time.","Joy is not in things — it is in you. Carry it everywhere.","Happiness is a direction, not a destination. Keep moving.","Let your smile change the world, but never let the world change your smile.","The present moment is the only time you truly own. Make it beautiful.","Life is short — dance more, worry less, laugh louder.","You are exactly where you need to be. Trust the journey.","Gratitude turns what you have into enough.","A single spark of joy can light up an entire room. Be that spark.","Count your blessings, not your problems."],
      songs:[{title:"Happy",artist:"Pharrell Williams",url:"https://youtu.be/ZbZSe6N_BXs"},{title:"Best Day Of My Life",artist:"American Authors",url:"https://youtu.be/Y66j_BUCBMY"},{title:"Can't Stop The Feeling",artist:"Justin Timberlake",url:"https://youtu.be/ru0K8uYEZWw"},{title:"Uptown Funk",artist:"Bruno Mars ft. Mark Ronson",url:"https://youtu.be/OPf0YbXqDm0"},{title:"Walking On Sunshine",artist:"Katrina & The Waves",url:"https://youtu.be/iPUmE-tne5U"},{title:"Good As Hell",artist:"Lizzo",url:"https://youtu.be/SmbmeOgWsqE"},{title:"September",artist:"Earth, Wind & Fire",url:"https://youtu.be/Gs069dndIYk"},{title:"Shake It Off",artist:"Taylor Swift",url:"https://youtu.be/nfWlot6h_JM"}]
    },
    sad:{
      quotes:["It is okay to feel down. This moment will pass and brighter days will come.","Sometimes resting and feeling your emotions is the bravest thing you can do.","Storms make trees take deeper roots. You are growing through this.","Tears water the seeds of your future strength.","Even the darkest night will end, and the sun will rise again.","You don't have to be okay right now. Healing takes time.","The wound is the place where the light enters you.","Pain is temporary. Your story is permanent, and it isn't over yet.","One day you will tell this chapter as a story of how you survived.","Let yourself feel it. You can't heal what you won't feel.","You are not alone in feeling this. Many have walked this road.","After rain, the sky always clears."],
      songs:[{title:"Fix You",artist:"Coldplay",url:"https://youtu.be/k4V3Mo61fJM"},{title:"Stronger",artist:"Kelly Clarkson",url:"https://youtu.be/Xn676-fLq7I"},{title:"Rise Up",artist:"Andra Day",url:"https://youtu.be/lwgr_IMeEgA"},{title:"Hall Of Fame",artist:"The Script ft. will.i.am",url:"https://youtu.be/mk48xbyK6jY"},{title:"Beautiful Day",artist:"U2",url:"https://youtu.be/co6WMzDOh1o"},{title:"Here Comes The Sun",artist:"The Beatles",url:"https://youtu.be/KQetemT1sWc"},{title:"Brave",artist:"Sara Bareilles",url:"https://youtu.be/QUQsqBqxoR4"},{title:"Eye Of The Tiger",artist:"Survivor",url:"https://youtu.be/btPJPFnesV4"}]
    },
    stressed:{
      quotes:["Pause, breathe, and focus on one small thing you can do right now.","You do not have to control everything; just take the next right step.","Even on busy days, you deserve a moment of calm.","Tension is who you think you should be. Relaxation is who you are.","You cannot pour from an empty cup. Rest is productive.","Breathe in peace, breathe out pressure. You've handled hard before.","One thing at a time. Right now, just this.","Stress is a signal, not a sentence. Listen, then let go.","The calmer you become, the clearer your path appears.","Progress, not perfection. You are doing better than you think.","Not all storms come to disrupt your life — some clear your path.","Take a step back. The view is often better from there."],
      songs:[{title:"Chill Lofi Beats",artist:"Study / Relax",url:"https://youtu.be/pXRviuL6vMY"},{title:"Weightless",artist:"Marconi Union",url:"https://youtu.be/UfcAVejslrU"},{title:"Sound Of Silence",artist:"Simon & Garfunkel",url:"https://youtu.be/4zLfCnGVeL4"},{title:"River Flows In You",artist:"Yiruma",url:"https://youtu.be/7maJOI3QMu0"},{title:"Somewhere Over The Rainbow",artist:"Israel Kamakawiwo'ole",url:"https://youtu.be/V1bFr2SWP1I"},{title:"Let It Be",artist:"The Beatles",url:"https://youtu.be/QDYfEBY9NM4"},{title:"Breathe (2 AM)",artist:"Anna Nalick",url:"https://youtu.be/0OR6ioNnNSw"},{title:"Calm Piano Mix",artist:"3 Hours",url:"https://youtu.be/2OEL4P1Rz04"}]
    },
    low:{
      quotes:["Your energy may be low, but your worth is still high.","Go gently today; small actions still move you forward.","You do not have to be perfect, just present.","Rest is not quitting. It is recharging for what comes next.","You have survived every hard day so far. Today is no different.","Sometimes slow is still forward. Keep going.","Be patient with yourself. Growth is not always visible from the outside.","Your current situation is not your final destination.","Even seeds take time to bloom. So do you.","You don't need a big leap today. One small step is enough.","Low days are part of the journey, not a detour from it.","You are allowed to take it slow today."],
      songs:[{title:"Good Life",artist:"OneRepublic",url:"https://youtu.be/jZhQOvvV45w"},{title:"On Top Of The World",artist:"Imagine Dragons",url:"https://youtu.be/w5tWYmIOWGk"},{title:"Thunder",artist:"Imagine Dragons",url:"https://youtu.be/fKopy74weus"},{title:"Roar",artist:"Katy Perry",url:"https://youtu.be/CevxZvSJLk8"},{title:"Fight Song",artist:"Rachel Platten",url:"https://youtu.be/xo1VInw-SKc"},{title:"Unstoppable",artist:"Sia",url:"https://youtu.be/eAGhvSVy2D0"},{title:"Don't Stop Me Now",artist:"Queen",url:"https://youtu.be/HgzGwKwLmgM"},{title:"Believer",artist:"Imagine Dragons",url:"https://youtu.be/7wtfhZwyrcc"}]
    }
  },
  hi:{
    happy:{
      quotes:["Har naya din ek nayi shuruaat hai. Muskuraiye aur aage badhiye.","Khud par vishwas rakho, tum soch se zyada mazboot ho.","Chhote chhote kadam hi bade sapne sach karte hain.","Zindagi ka har pal anmol hai — use khushiyon se bhar do.","Muskurahat ek aisa tohfa hai jo dene se bhi badhta hai.","Jo beet gaya woh seekh tha, jo aane wala hai woh mausam hai.","Khushi ek aadat hai — ise roz apnao.","Har subah ek naya mauka lekar aati hai — use gale lagao.","Dil se jiyo, clock se nahi.","Hasna sabse sasti dawa hai, aur kaam bhi karta hai.","Tumhare andar ek jharna hai khushiyon ka — bas use bahne do.","Apni roshan ankhon se duniya dekho — sab kuch sundar lagta hai."],
      songs:[{title:"London Thumakda",artist:"Queen (Film)",url:"https://youtu.be/udra3Mfw2oo"},{title:"Badtameez Dil",artist:"YJHD",url:"https://youtu.be/II2EO3Nw4m0"},{title:"Gallan Goodiyaan",artist:"Dil Dhadakne Do",url:"https://youtu.be/M3GJ5RQGwE0"},{title:"Balam Pichkari",artist:"YJHD",url:"https://youtu.be/tNGrg5Wm0Jo"},{title:"Kar Gayi Chull",artist:"Kapoor & Sons",url:"https://youtu.be/nKbHAZFOGg4"},{title:"Swag Se Swagat",artist:"Tiger Zinda Hai",url:"https://youtu.be/7_sxBBnoxYg"},{title:"Nashe Si Chadh Gayi",artist:"Befikre",url:"https://youtu.be/YXPB3DtGRGM"},{title:"Ghungroo",artist:"War",url:"https://youtu.be/qFBnPDMGbR0"}]
    },
    sad:{
      quotes:["Udaas pal hamesha ke liye nahi hote, waqt sab kuch badal deta hai.","Rone se dil halka hota hai, lekin haar maan lena zaroori nahi.","Tumhari kahani yahin khatam nahi hoti, yeh sirf ek mushkil adhyaay hai.","Toota hua dil bhi dhadakta hai — yeh teri taakat hai.","Aandhi ke baad hi ambar saaf hota hai.","Dard ko mehsoos karo, par use apna pehchaan mat banao.","Har raat ki subah hoti hai — teri bhi hogi.","Aansoo bhi ek awaaz hain dil ki — unhe sunne do.","Waqt ke saath zaakhm bhi bhar jaate hain — thoda sabr rakh.","Mushkilein tujhe todte nahi, tujhe ghadti hain.","Tere andar jo dard hai, kal woh himmat ban jaayega.","Tu akela nahi hai — hum sab ek hi safar par hain."],
      songs:[{title:"Zinda",artist:"Bhaag Milkha Bhaag",url:"https://youtu.be/Ax0G_P2dSBw"},{title:"Love You Zindagi",artist:"Dear Zindagi",url:"https://youtu.be/bw7bVpI5VcM"},{title:"Jeena Jeena",artist:"Badlapur",url:"https://youtu.be/9pDZ4aJfFig"},{title:"Channa Mereya",artist:"Ae Dil Hai Mushkil",url:"https://youtu.be/ODrMIFD3dz0"},{title:"Phir Se Ud Chala",artist:"Rockstar",url:"https://youtu.be/yk3_5nT5xsc"},{title:"Kabira",artist:"YJHD",url:"https://youtu.be/lCH7dYjlqCM"},{title:"Ik Vaari Aa",artist:"Raazi",url:"https://youtu.be/dTwKMOzIjxc"},{title:"Kun Faya Kun",artist:"Rockstar",url:"https://youtu.be/T94PHkuydcw"}]
    },
    stressed:{
      quotes:["Ek gehri saans lo, sab thik hone lagega.","Jo tum control nahi kar sakte, use chhodna seekho.","Aaj thoda dheere chalo, lekin rukna mat.","Takleef sirf ek signal hai — yeh sentence nahi.","Ek waqt mein ek kaam. Abhi sirf yahi.","Tension khatam ho sakti hai — bas saans lene se shuru karo.","Sab kuch ek baar mein nahi hoga. Sabr rakho.","Apna khayal rakhna zimmedari hai, kamzori nahi.","Har mushkil ke peeche ek rasta chhupa hota hai.","Shanti andar se aati hai — bahar dhundna band karo.","Jo khatam nahi hota, woh toot nahi sakta.","Khud ko waqt do — seedhi sochne ke liye jagah banaao."],
      songs:[{title:"Ilahi",artist:"Yeh Jawaani Hai Deewani",url:"https://youtu.be/AicKz1ISNjU"},{title:"Dil Dhadakne Do",artist:"ZNMD",url:"https://youtu.be/WuMWwPHTSoY"},{title:"Iktara",artist:"Wake Up Sid",url:"https://youtu.be/g_oCCkIqoTI"},{title:"Tum Se Hi",artist:"Jab We Met",url:"https://youtu.be/R9-K7eAn1_E"},{title:"Tu Jaane Na",artist:"APKGK",url:"https://youtu.be/E8qhLJH0MgM"},{title:"Kun Faya Kun",artist:"Rockstar",url:"https://youtu.be/T94PHkuydcw"},{title:"Aaoge Jab Tum",artist:"Jab We Met",url:"https://youtu.be/Xy-VNFYVKM4"},{title:"Tere Liye",artist:"Prince",url:"https://youtu.be/pXRviuL6vMY"}]
    },
    low:{
      quotes:["Tum thak gaye ho, kamzor nahi hue.","Aaj kam kar pao to bhi theek hai, kal phir se koshish karna.","Tumhari mehnat ka phal zaroor milega, bas rukna mat.","Ek chhoti si koshish bhi aage badhna hoti hai.","Aaj ka thaka hua tum, kal ka himmat wala tum bana raha hai.","Neend aur aaraam bhi tayyari ka hissa hai.","Dheeraj rakh — beej bote waqt fasal nahi dikti.","Tum abhi bhi chal rahe ho — yahi kaafi hai.","Apne aap se pyaar se baat karo.","Har bada safar chhote kadam se shuru hota hai.","Tum jaante ho kitna jhela hai — aaj bhi jhel loge.","Tera waqt aayega — tab tak apna khayal rakh."],
      songs:[{title:"Kar Har Maidan Fateh",artist:"Sanju",url:"https://youtu.be/GKMkBrGeSi4"},{title:"Aashayein",artist:"Iqbal",url:"https://youtu.be/JLR4BhfHqr0"},{title:"Jeet Jayenge Hum",artist:"Yeh Hai Jalwa",url:"https://youtu.be/Ci16gNVGHkI"},{title:"Hindi Motivational Playlist",artist:"Mix",url:"https://youtu.be/UBBHpoW3AKA"},{title:"Feel Good Hindi Songs",artist:"Playlist",url:"https://youtu.be/jMfvlh0tjyo"},{title:"Haan Main Galat",artist:"Love Aaj Kal",url:"https://youtu.be/FJGNOgijdsg"},{title:"Sooraj Dooba Hai",artist:"Roy",url:"https://youtu.be/s4GmqAp5nKk"},{title:"Zindagi Na Milegi Dobara",artist:"Title Track",url:"https://youtu.be/m9gMbnfG8dI"}]
    }
  },

  /* ══ KANNADA — REAL KANNADA FILM SONGS ══ */
  kn:{
    happy:{
      quotes:["Prati dina hosa avakasha — nagu mukhadi mele mundu nadi.","Nee ninna nenapiginta hecchu shakthi shali.","Sanna sanna prayatnagaLu dodda phalagaLa moola.","Khushi ondu chaturya — pratidina adannu aerisu.","Ninna naguve ondu lokadalli beLaku hogi.","Jeevana chikkadiddu — adannu dooradalliru.","Ninna ananda heraLisu — adannu yarig aadru taaGalu.","Ee kshana ninnadu — adannu sundaravaagi baaLisu.","Prati subah hosa avakasha ninage ee jagadinda.","Nee iruva sthithi ninna poorna yatranalla ondu hejje mattre.","Ninna agaLiku nee kaLe — adu ninnalli irutte sada.","Ee jana channagide — ninna hrudaya tumbi."],
      songs:[
        {title:"Anisuthide Yaako Indu",artist:"Mungaru Male — Sonu Nigam",url:"https://www.youtube.com/watch?v=nlsLKA6hlVQ"},
        {title:"Onde Ondu Saari",artist:"Mungaru Male — Mano Murthy",url:"https://www.youtube.com/watch?v=XGIKhfOWNsM"},
        {title:"Bombe Heluthaite",artist:"Mungaru Male — SPB & Udit Narayan",url:"https://www.youtube.com/results?search_query=Bombe+Heluthaite+Mungaru+Male+kannada+official"},
        {title:"Cheluvina Chittara Title Song",artist:"Cheluvina Chittara — Rajesh Krishnan",url:"https://www.youtube.com/results?search_query=Cheluvina+Chittara+title+song+kannada+official"},
        {title:"Gaalipata Song",artist:"Gaalipata — Nakash Aziz",url:"https://www.youtube.com/results?search_query=Gaalipata+title+song+kannada+official"},
        {title:"Lucky Lucky Song",artist:"Lucky — Ganesh, Harikrishna",url:"https://www.youtube.com/results?search_query=Lucky+lucky+song+ganesh+kannada+official"},
        {title:"Aa Karaoke Haadu",artist:"Ulidavaru Kandanthe — Raghu Dixit",url:"https://www.youtube.com/results?search_query=Aa+Karaoke+Haadu+Ulidavaru+Kandanthe+Raghu+Dixit+kannada"},
        {title:"Singara Siriye",artist:"Kantara — Vijay Prakash",url:"https://www.youtube.com/results?search_query=Singara+Siriye+Kantara+kannada+official"}
      ]
    },
    sad:{
      quotes:["Kashta dinaLu sada iralla, bega mugiyuttave.","Nee bidde andre ninna kathe alli innoo tumba ide.","Ivattu kadime anisutte, naLe balavaagi edeyuttia.","KaaNike ninna hrudayakke koduva — avugaLu ninnannu baLesutthave.","Ee iraLu heLide, baLaku baruttade.","Beeluvike nayana gunta aaguttade — adannu hoLevadu saahasa.","Ninna novu ninna shakthiyaagi parivarthanegottide.","Ee kashta ninna nija shakthiya maathanaaDisuttade.","Horasaagabeda — ninna kathe innoo mugidilla.","AashruvugaLu sadbalav alla, adannu baralu biDu.","Nee thaaLikonde baaLidaakke, naLe channagaaguttade.","Ninna novinalli nee ekanta aagabeda — yella katettu hoguttade."],
      songs:[
        {title:"Ivanu Geleyalla",artist:"Mungaru Male — Shreya Ghoshal",url:"https://www.youtube.com/results?search_query=Ivanu+Geleyalla+Mungaru+Male+Shreya+Ghoshal+kannada"},
        {title:"Araluthiru Haadugalu",artist:"Mungaru Male — Kunal Ganjawala",url:"https://www.youtube.com/results?search_query=Araluthiru+haadugalu+Mungaru+Male+Kunal+Ganjawala+kannada"},
        {title:"Yaake Ee Vedane",artist:"Preethse — Sonu Nigam",url:"https://www.youtube.com/results?search_query=Yaake+Ee+Vedane+Preethse+kannada+official"},
        {title:"Ninna Nenapu Baruthe",artist:"Kannada Sad Songs — SPB",url:"https://www.youtube.com/results?search_query=Ninna+Nenapu+Baruthe+sad+kannada+SPB+official"},
        {title:"Ee Hrudaya Ninna Hrudaya",artist:"Mungaru Male — Sonu Nigam",url:"https://www.youtube.com/results?search_query=Ee+Hrudaya+Ninna+Hrudaya+Mungaru+Male+kannada"},
        {title:"Kaadidhe Kaadidhe",artist:"Kannada Hits — Rajesh Krishnan",url:"https://www.youtube.com/results?search_query=Kaadidhe+Kaadidhe+sad+kannada+Rajesh+Krishnan"},
        {title:"Onde Maathu Helu",artist:"Preethse — SPB",url:"https://www.youtube.com/results?search_query=Onde+Maathu+Helu+Preethse+SPB+kannada+official"},
        {title:"Ninna Mareyalare",artist:"Preethse — Sonu Nigam",url:"https://www.youtube.com/results?search_query=Ninna+Mareyalare+Preethse+Sonu+Nigam+kannada+official"}
      ]
    },
    stressed:{
      quotes:["Ondu nishvaasa tegeduko, manasige swalpa vishraanti kodu.","Ellavannu niyantrana maduvudu agatayilla, mundina sanna hejje melai gamana kodi.","Ninna shramavu vyarthavalla, nidhana vagiyoo muundagade hogu.","Shraanta manasige aaraamave aushadha.","Mana haraLuvante iDu — salaagilive.","Ninna samaadhaana ninna olage ide — baaharagade haaDabeda.","Yochane biddttu, ushiru tegeduko — utara siguttade.","Eke aadru aagu, prashantagaagi iruvude ninna shakti.","Ivattu idu saaku — naLe innoo baLavaagirutte.","Uliyuva gaali ninnanna baagisu alla, ninnanna baLavaagu maaDuttade.","Kadime thoda ittakke ninna beLe kadimeyaagalla.","Swalpa naDe, swalpa ushiru tegeduko, naLe channagaaguttade."],
      songs:[
        {title:"Jothe Jotheyali",artist:"Jothe Jotheyali Film — V. Harikrishna",url:"https://www.youtube.com/results?search_query=Jothe+Jotheyali+kannada+movie+title+song+official"},
        {title:"Summane Summane",artist:"Jothe Jotheyali — Bombay Jayashri",url:"https://www.youtube.com/results?search_query=Summane+Summane+Jothe+Jotheyali+Bombay+Jayashri+kannada"},
        {title:"Kannadada Kotyadhipati",artist:"Kannada Devotional — SPB",url:"https://www.youtube.com/results?search_query=Naadu+Kannada+naadu+SPB+devotional+kannada+official"},
        {title:"Mungaru Maleye Enu Ninna",artist:"Mungaru Male — Sonu Nigam",url:"https://www.youtube.com/results?search_query=Mungaru+Maleye+Enu+Ninna+Hanigala+Leele+Sonu+Nigam+kannada"},
        {title:"Hrudayada Hendathi",artist:"Kannada Soft — Rajesh Krishnan",url:"https://www.youtube.com/results?search_query=Hrudayada+Hendathi+Rajesh+Krishnan+soft+kannada+official"},
        {title:"Sihi Kahi Chandamama",artist:"Kannada Folk — Traditional",url:"https://www.youtube.com/results?search_query=Sihi+Kahi+Chandamama+kannada+folk+song+official"},
        {title:"Siri Siri Muvva",artist:"Kannada Classical — SPB",url:"https://www.youtube.com/results?search_query=Siri+Siri+Muvva+kannada+SPB+official+classic"},
        {title:"Neenade Naa",artist:"Kannada Melody — K.J. Yesudas",url:"https://www.youtube.com/results?search_query=Neenade+Naa+K.J.Yesudas+kannada+official+melody"}
      ]
    },
    low:{
      quotes:["Nee swalpa daurbalya anisutte, adare ninna bele kadime aagilla.","Ivattu neevu slow iddaru, nadeyuttiddira andre saku.","Sanna sanna hejjegaLu kooda guriya bagge karetave.","Beeja boreyuvudu tamasavilla — nee kooda haage.","Ninakke aaraamavendu anisuttade — adu shaktiyannu tirugi koDutte.","Ninna prayatna kanisadiddaroo aaguttide.","Ivattu ninna kaLeyade hogi — naLe channagaaguttade.","Thoda thoda mele badukuvudu — adu dodda saadhanea.","Ninna hrudaya baLavaagirutte — ade saaku.","Mundina hejje idu saaku — naDe.","Ninna prayatnagaLu gosthu agaLuvudu tamasavilla.","Ee kashta ninna baaLige baaNa aaguttade."],
      songs:[
        {title:"Singara Siriye",artist:"Kantara — Vijay Prakash",url:"https://www.youtube.com/results?search_query=Singara+Siriye+Kantara+Vijay+Prakash+official+kannada"},
        {title:"Naanu Aadavanu",artist:"Rajakumara — Armaan Malik",url:"https://www.youtube.com/results?search_query=Naanu+Aadavanu+Rajakumara+Armaan+Malik+kannada+official"},
        {title:"Ee Kathe Ondu Kanasu",artist:"Kannada Motivational — Rajesh Krishnan",url:"https://www.youtube.com/results?search_query=Ee+Kathe+Ondu+Kanasu+motivational+kannada+Rajesh+Krishnan"},
        {title:"Onde Ondu Nimisha",artist:"Kannada Melody — Armaan Malik",url:"https://www.youtube.com/results?search_query=Onde+Ondu+Nimisha+kannada+Armaan+Malik+official"},
        {title:"Mugulunage Mugulunage",artist:"Mungaru Male — Kunal Ganjawala",url:"https://www.youtube.com/results?search_query=Mugulunage+Mugulunage+Mungaru+Male+Kunal+Ganjawala+kannada"},
        {title:"Aa Karaoke Haadu",artist:"Ulidavaru Kandanthe — Raghu Dixit",url:"https://www.youtube.com/results?search_query=Aa+Karaoke+Haadu+Ulidavaru+Kandanthe+Raghu+Dixit+official"},
        {title:"Endendu Mareyalare",artist:"Kannada Evergreen — SPB",url:"https://www.youtube.com/results?search_query=Endendu+Mareyalare+SPB+kannada+evergreen+official"},
        {title:"Jogi Kannada Title Song",artist:"Jogi — Vijay Prakash",url:"https://www.youtube.com/results?search_query=Jogi+title+song+Vijay+Prakash+kannada+official"}
      ]
    }
  }
};

const affirmations={happy:["Keep spreading that radiant energy — the world needs it.","Your joy is contagious. Cherish this feeling.","You deserve every bit of happiness coming your way."],sad:["Being gentle with yourself today is an act of courage.","You took a step towards healing by pausing here.","Every storm runs out of rain. You are not alone."],stressed:["Taking a breath is always the right first move.","You don't have to solve everything today. One step is enough.","Rest is not laziness — it is wisdom in action."],low:["Showing up, even on hard days, matters more than you know.","Small steps still count. You are moving forward.","Your worth never changes with your energy level."]};
const moodWords={happy:"wonderful",sad:"heavy",stressed:"overwhelmed",low:"drained"};
const moodEmojis={happy:"✨",sad:"🌧",stressed:"🔥",low:"🌙"};
const moodColors={happy:"var(--happy)",sad:"var(--sad)",stressed:"var(--stressed)",low:"var(--low)"};
const albumBg={happy:["rgba(232,160,32,0.25)","rgba(232,160,32,0.06)","🎵"],sad:["rgba(58,143,212,0.25)","rgba(58,143,212,0.06)","🎶"],stressed:["rgba(217,64,96,0.25)","rgba(217,64,96,0.06)","🎸"],low:["rgba(96,64,208,0.25)","rgba(96,64,208,0.06)","🎹"]};

let currentLang='en',currentMood=null,boostCount=0;
let usedQ={},usedS={};
let moodHistory={happy:0,sad:0,stressed:0,low:0};
let journalEntries=[];
let journalMood=null;
let isDark=true;

function key(l,m){return l+'_'+m}
function getUnique(arr,s){if(s.size>=arr.length)s.clear();let i;do{i=Math.floor(Math.random()*arr.length)}while(s.has(i));s.add(i);return arr[i]}

/* ── THEME ── */
function toggleTheme(){
  isDark=!isDark;
  document.documentElement.setAttribute('data-theme',isDark?'dark':'light');
  document.getElementById('themeBtn').textContent=isDark?'🌙':'☀️';
  showToast(isDark?'Dark mode on':'Light mode on');
}

/* ── LANG ── */
function setLang(btn){document.querySelectorAll('.lang-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');currentLang=btn.dataset.lang;document.getElementById('statLang').textContent=currentLang.toUpperCase();showToast('Language: '+{en:'English',hi:'Hindi',kn:'Kannada'}[currentLang])}

/* ── TAB ── */
function switchTab(btn){
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const t=btn.dataset.tab;
  document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
  document.getElementById('tab-'+t).classList.add('active');
  if(t==='history')renderChart();
  if(t==='journal')document.getElementById('journalDate').textContent=new Date().toLocaleDateString('en-IN',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
}

/* ── MOOD SELECT ── */
function selectMood(card){
  document.querySelectorAll('.mood-card').forEach(c=>c.classList.remove('active'));
  card.classList.add('active');currentMood=card.dataset.mood;
  const w=document.getElementById('heroMoodWord');w.style.animation='none';void w.offsetWidth;w.style.animation='fadeWord 0.4s ease forwards';
  w.textContent=moodWords[currentMood];
}

/* ── SLIDER ── */
function updateSlider(el){
  const pct=((el.value-1)/9*100).toFixed(1)+'%';
  el.style.setProperty('--pct',pct);
  document.getElementById('intensityVal').textContent=el.value+' / 10';
}

/* ── BOOST ── */
function boostMood(e){
  if(!currentMood){selectMood(document.querySelector('.mood-card[data-mood="happy"]'))}
  if(e){const btn=e.currentTarget;const r=document.createElement('span');r.className='btn-ripple';const rect=btn.getBoundingClientRect();const sz=Math.max(rect.width,rect.height);r.style.cssText=`width:${sz}px;height:${sz}px;left:${e.clientX-rect.left-sz/2}px;top:${e.clientY-rect.top-sz/2}px`;btn.appendChild(r);setTimeout(()=>r.remove(),700)}
  const k=key(currentLang,currentMood);
  if(!usedQ[k])usedQ[k]=new Set();if(!usedS[k])usedS[k]=new Set();
  const md=data[currentLang][currentMood];
  const quote=getUnique(md.quotes,usedQ[k]);
  const song=getUnique(md.songs,usedS[k]);
  boostCount++;moodHistory[currentMood]++;
  // Quote
  document.getElementById('quoteCard').className='quote-card mood-'+currentMood;
  const qt=document.getElementById('quoteText');qt.textContent='';
  quote.split(' ').forEach((word,i)=>{const sp=document.createElement('span');sp.className='fade-word';sp.style.animationDelay=(i*0.04)+'s';sp.style.opacity=0;sp.textContent=word+' ';qt.appendChild(sp)});
  const ml={happy:'Happy',sad:'Sad',stressed:'Stressed',low:'Low Energy'};
  const ll={en:'English',hi:'Hindi',kn:'Kannada'};
  document.getElementById('tagMood').textContent=moodEmojis[currentMood]+' '+ml[currentMood];
  document.getElementById('tagLang').textContent='🌐 '+ll[currentLang];
  // Song
  document.getElementById('songName').textContent=song.title;
  const isSearch=song.url.includes('/results');
  document.getElementById('songSub').textContent=song.artist+(isSearch?' · Search on YouTube':' · Play on YouTube');
  document.getElementById('playBtn').href=song.url;
  const col=albumBg[currentMood];
  const ai=document.getElementById('albumInner');
  ai.style.cssText=`background:radial-gradient(circle at 40% 35%,${col[0]},${col[1]});border-radius:16px;width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:26px`;
  ai.textContent=col[2];
  // Waveform
  const wf=document.getElementById('waveform');wf.innerHTML='';
  document.getElementById('waveform').style.setProperty('--mood-color',moodColors[currentMood]);
  for(let i=0;i<18;i++){const b=document.createElement('div');b.className='wave-bar';const h=Math.random()*13+4;b.style.cssText=`height:${h}px;animation:wave ${0.5+Math.random()}s ease-in-out ${Math.random()*0.5}s infinite alternate`;wf.appendChild(b)}
  // Progress
  const total=md.quotes.length,done=usedQ[k].size;
  document.getElementById('progressLabel').textContent=done+' / '+total;
  document.getElementById('progressFill').style.width=(done/total*100)+'%';
  // Stats
  document.getElementById('statBoosts').textContent=boostCount;
  document.getElementById('statMood').textContent=moodEmojis[currentMood];
  document.getElementById('statLang').textContent=currentLang.toUpperCase();
  document.getElementById('statIntensity').textContent=document.getElementById('intensitySlider').value;
  document.getElementById('affirmText').textContent=affirmations[currentMood][Math.floor(Math.random()*3)];
  updateStreak();
  const rs=document.getElementById('resultSection');rs.classList.remove('show');void rs.offsetWidth;rs.classList.add('show');
  rs.scrollIntoView({behavior:'smooth',block:'nearest'});
  showToast('Boost generated! ✨');
}

/* ── COPY / SHARE ── */
function copyQuote(){const t=document.getElementById('quoteText').textContent;navigator.clipboard.writeText(t).then(()=>{const l=document.getElementById('copyLabel');l.textContent='Copied!';setTimeout(()=>l.textContent='Copy',2000)});showToast('Quote copied!')}
function shareQuote(){const t=document.getElementById('quoteText').textContent;if(navigator.share){navigator.share({title:'MoodFlow Quote',text:t})}else{copyQuote()}}

/* ── STREAK ── */
function updateStreak(){
  const days=['M','T','W','T','F','S','S'];
  const adj=(new Date().getDay()+6)%7;
  const container=document.getElementById('streakDays');container.innerHTML='';
  const sl=Math.min(boostCount+2,7);document.getElementById('streakCount').textContent=sl;
  days.forEach((d,i)=>{const dot=document.createElement('div');dot.className='day-dot'+(i===adj?' today':i<adj&&i>=adj-sl+1?' done':'');dot.textContent=d;container.appendChild(dot)});
}

/* ── TOAST ── */
function showToast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}

/* ══ BREATHING ══ */
const techniques={
  '478':{name:'4-7-8',phases:[{label:'Inhale',secs:4,cls:'inhale'},{label:'Hold',secs:7,cls:'hold'},{label:'Exhale',secs:8,cls:'exhale'}]},
  'box':{name:'Box',phases:[{label:'Inhale',secs:4,cls:'inhale'},{label:'Hold',secs:4,cls:'hold'},{label:'Exhale',secs:4,cls:'exhale'},{label:'Hold',secs:4,cls:''}]},
  'simple':{name:'Simple',phases:[{label:'Inhale',secs:4,cls:'inhale'},{label:'Exhale',secs:6,cls:'exhale'}]}
};
let breathTech='478',breathRunning=false,breathTimer=null,breathCycles=0,breathPhaseIdx=0,breathSecs=0;
let breathTotalSecs=0,breathElapsed=0;

function setTechnique(btn){document.querySelectorAll('.tech-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');breathTech=btn.dataset.tech;resetBreath()}

function getTechTotal(){return techniques[breathTech].phases.reduce((a,p)=>a+p.secs,0)}

function toggleBreath(){
  if(breathRunning){pauseBreath()}else{startBreath()}
}
function startBreath(){
  breathRunning=true;document.getElementById('breathStartBtn').textContent='Pause';
  runBreathPhase();
}
function pauseBreath(){
  breathRunning=false;clearTimeout(breathTimer);document.getElementById('breathStartBtn').textContent='Resume';
}
function resetBreath(){
  clearTimeout(breathTimer);breathRunning=false;breathCycles=0;breathPhaseIdx=0;breathSecs=0;breathElapsed=0;
  document.getElementById('breathStartBtn').textContent='Start';
  document.getElementById('breathText').textContent='Ready';
  document.getElementById('breathCount').textContent='—';
  document.getElementById('breathPhase').textContent='press start';
  document.getElementById('breathCycles').textContent='Cycles: 0';
  document.getElementById('breathProgressFill').style.width='0%';
  const c=document.getElementById('breathCircle');c.className='breath-circle';
}
function runBreathPhase(){
  if(!breathRunning)return;
  const phases=techniques[breathTech].phases;
  const phase=phases[breathPhaseIdx];
  breathSecs=phase.secs;
  const c=document.getElementById('breathCircle');
  c.className='breath-circle '+(phase.cls||'');
  document.getElementById('breathText').textContent=phase.label;
  document.getElementById('breathPhase').textContent=phase.label.toLowerCase();
  tickBreath(phase);
}
function tickBreath(phase){
  if(!breathRunning)return;
  if(breathSecs<=0){
    breathElapsed+=phase.secs;
    const phases=techniques[breathTech].phases;
    breathPhaseIdx=(breathPhaseIdx+1)%phases.length;
    if(breathPhaseIdx===0)breathCycles++;
    document.getElementById('breathCycles').textContent='Cycles: '+breathCycles;
    runBreathPhase();return;
  }
  document.getElementById('breathCount').textContent=breathSecs;
  const total=getTechTotal();
  const phaseDone=phase.secs-breathSecs;
  const pct=((breathElapsed+phaseDone)/(total)*100).toFixed(1);
  document.getElementById('breathProgressFill').style.width=Math.min(pct,100)+'%';
  breathSecs--;
  breathTimer=setTimeout(()=>tickBreath(phase),1000);
}

/* ══ JOURNAL ══ */
function selectJMood(el){document.querySelectorAll('.j-mood').forEach(m=>m.classList.remove('selected'));el.classList.add('selected');journalMood=el.dataset.jmood}
function saveJournal(){
  const txt=document.getElementById('journalText').value.trim();
  if(!txt){showToast('Please write something first');return}
  const entry={id:Date.now(),text:txt,mood:journalMood||'happy',date:new Date().toLocaleString('en-IN',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})};
  journalEntries.unshift(entry);
  document.getElementById('journalText').value='';
  document.querySelectorAll('.j-mood').forEach(m=>m.classList.remove('selected'));
  journalMood=null;renderJournal();showToast('Entry saved! 📓');
}
function renderJournal(){
  const container=document.getElementById('journalEntries');
  if(!journalEntries.length){container.innerHTML='<div style="color:var(--text3);font-size:13px;padding:12px 0">No entries yet. Write your first one above.</div>';return}
  const dotColor={happy:'var(--happy)',sad:'var(--sad)',stressed:'var(--stressed)',low:'var(--stressed)',grateful:'#50d8a0',excited:'var(--accent2)'};
  const moodLabel={happy:'😊 Happy',sad:'😢 Sad',stressed:'😤 Stressed',low:'😴 Low',grateful:'🙏 Grateful',excited:'🤩 Excited'};
  container.innerHTML=journalEntries.map(e=>`
    <div class="journal-entry">
      <div class="entry-header">
        <div class="entry-meta"><div class="entry-mood-dot" style="background:${dotColor[e.mood]||'var(--accent)'}"></div><span>${moodLabel[e.mood]||e.mood}</span><span>·</span><span>${e.date}</span></div>
        <button class="entry-delete" onclick="deleteEntry(${e.id})">✕</button>
      </div>
      <div class="entry-text">${e.text.replace(/</g,'&lt;')}</div>
    </div>`).join('');
}
function deleteEntry(id){journalEntries=journalEntries.filter(e=>e.id!==id);renderJournal();showToast('Entry deleted')}

/* ══ CHART ══ */
function renderChart(){
  const container=document.getElementById('barChart');container.innerHTML='';
  const max=Math.max(...Object.values(moodHistory),1);
  const colors={happy:'var(--happy)',sad:'var(--sad)',stressed:'var(--stressed)',low:'var(--low)'};
  const labels={happy:'Happy',sad:'Sad',stressed:'Stressed',low:'Low'};
  Object.entries(moodHistory).forEach(([mood,count])=>{
    const pct=count/max*100;
    const wrap=document.createElement('div');wrap.className='bar-wrap';
    const bar=document.createElement('div');bar.className='bar';
    bar.style.cssText=`height:${pct}%;background:${colors[mood]};opacity:0.8`;
    bar.setAttribute('data-tip',count+' boost'+(count!==1?'s':''));
    const lbl=document.createElement('div');lbl.className='bar-label';lbl.textContent=labels[mood];
    wrap.appendChild(bar);wrap.appendChild(lbl);container.appendChild(wrap);
  });
  // History stats
  document.getElementById('hTotal').textContent=boostCount;
  const favMood=Object.entries(moodHistory).sort((a,b)=>b[1]-a[1])[0];
  document.getElementById('hFavMood').textContent=favMood[1]>0?moodEmojis[favMood[0]]:'—';
  document.getElementById('hJournals').textContent=journalEntries.length;
}

/* ══ CANVAS BG ══ */
(function(){
  const canvas=document.getElementById('bg-canvas');const ctx=canvas.getContext('2d');let W,H;
  const resize=()=>{W=canvas.width=innerWidth;H=canvas.height=innerHeight};resize();window.addEventListener('resize',resize);
  const orbs=[{x:.2,y:.25,h:265,s:.0025},{x:.82,y:.7,h:285,s:.002},{x:.5,y:.45,h:255,s:.0035},{x:.15,y:.78,h:275,s:.003}].map(o=>({...o,x:o.x*innerWidth,y:o.y*innerHeight,r:Math.min(innerWidth,innerHeight)*(0.18+Math.random()*.12),a:Math.random()*Math.PI*2,ax:(Math.random()-.5)*.06,ay:(Math.random()-.5)*.06}));
  const draw=()=>{ctx.clearRect(0,0,W,H);orbs.forEach(o=>{o.a+=o.s;o.x+=Math.sin(o.a)*.4+o.ax;o.y+=Math.cos(o.a)*.4+o.ay;if(o.x<-o.r)o.x=W+o.r;if(o.x>W+o.r)o.x=-o.r;if(o.y<-o.r)o.y=H+o.r;if(o.y>H+o.r)o.y=-o.r;const g=ctx.createRadialGradient(o.x,o.y,0,o.x,o.y,o.r);g.addColorStop(0,`hsla(${o.h},70%,58%,0.13)`);g.addColorStop(1,`hsla(${o.h},70%,58%,0)`);ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,Math.PI*2);ctx.fillStyle=g;ctx.fill()});requestAnimationFrame(draw)};draw();
})();

/* ══ CURSOR ══ */
(function(){
  const dot=document.getElementById('cursor'),ring=document.getElementById('cursor-ring');
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;dot.style.left=mx+'px';dot.style.top=my+'px'});
  const anim=()=>{rx+=(mx-rx)*.11;ry+=(my-ry)*.11;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(anim)};anim();
  document.querySelectorAll('button,a,.mood-card,.lang-btn,.q-action,.j-mood,.tech-btn,.tab-btn').forEach(el=>{
    el.addEventListener('mouseenter',()=>{ring.style.width='56px';ring.style.height='56px';ring.style.borderColor='rgba(139,92,246,0.7)'});
    el.addEventListener('mouseleave',()=>{ring.style.width='34px';ring.style.height='34px';ring.style.borderColor='rgba(139,92,246,0.5)'});
  });
})();

/* ── INIT ── */
updateStreak();
document.getElementById('journalDate').textContent=new Date().toLocaleDateString('en-IN',{weekday:'long',year:'numeric',month:'long',day:'numeric'});