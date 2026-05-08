// Grammar, Sentence Rules & Translation Data for Days 1-10
const GRAMMAR_DATA_1 = {

1: {
    grammarRules: [
        {title:"বর্ণমালা পরিচিতি (Alphabet Introduction)",
        explanation:"ইংরেজিতে মোট ২৬টি অক্ষর আছে। ৫টি Vowel (A,E,I,O,U) এবং ২১টি Consonant। প্রতিটি অক্ষরের একটি নাম এবং একটি sound আছে। পড়ার সময় sound ব্যবহার করতে হয়।",
        formula:"Vowels: A, E, I, O, U | Consonants: বাকি ২১টি",
        examples:[{en:"A is for Apple",bn:"A মানে Apple (আপেল)"},{en:"B is for Ball",bn:"B মানে Ball (বল)"}]},
        {title:"বড় হাতের ও ছোট হাতের অক্ষর (Uppercase & Lowercase)",
        explanation:"প্রতিটি অক্ষরের দুটি রূপ আছে: বড় হাতের (A,B,C) এবং ছোট হাতের (a,b,c)। বাক্যের শুরুতে এবং নামের আগে বড় হাতের অক্ষর বসে।",
        formula:"Capital Letter → বাক্যের শুরু, নাম | Small Letter → বাকি সব জায়গায়",
        examples:[{en:"My name is Rahim.",bn:"আমার নাম রহিম। (M এবং R বড় হাতের)"},{en:"I have a cat.",bn:"আমার একটি বিড়াল আছে। (I সবসময় বড় হাতের)"}]}
    ],
    translations:[
        {type:"bn2en",bn:"এটি একটি আপেল।",en:"This is an apple."},
        {type:"bn2en",bn:"আমি একটি বিড়াল দেখি।",en:"I see a cat."},
        {type:"en2bn",en:"This is a ball.",bn:"এটি একটি বল।"},
        {type:"en2bn",en:"I have a pen.",bn:"আমার একটি কলম আছে।"}
    ]
},

2: {
    grammarRules: [
        {title:"Vowel ও Consonant চেনা",
        explanation:"Vowel (স্বরবর্ণ) = A, E, I, O, U — এগুলো ছাড়া কোনো শব্দ উচ্চারণ করা যায় না। Consonant (ব্যঞ্জনবর্ণ) = বাকি ২১টি অক্ষর।",
        formula:"প্রতিটি শব্দে কমপক্ষে ১টি Vowel থাকতেই হবে",
        examples:[{en:"cat → c(C) a(V) t(C)",bn:"cat এ a হলো vowel"},{en:"sun → s(C) u(V) n(C)",bn:"sun এ u হলো vowel"}]},
        {title:"অক্ষরের ক্রম (Alphabetical Order)",
        explanation:"A থেকে Z পর্যন্ত একটি নির্দিষ্ট ক্রম আছে। Dictionary তে শব্দ এই ক্রমে সাজানো থাকে।",
        formula:"A B C D E F G H I J K L M N O P Q R S T U V W X Y Z",
        examples:[{en:"Apple comes before Ball",bn:"Apple, Ball এর আগে আসে (A < B)"},{en:"Cat comes before Dog",bn:"Cat, Dog এর আগে আসে (C < D)"}]}
    ],
    translations:[
        {type:"bn2en",bn:"এটি একটি কলম।",en:"This is a pen."},
        {type:"bn2en",bn:"সূর্য বড়।",en:"The sun is big."},
        {type:"en2bn",en:"This is a dog.",bn:"এটি একটি কুকুর।"},
        {type:"en2bn",en:"The sky is blue.",bn:"আকাশ নীল।"}
    ]
},

3: {
    grammarRules: [
        {title:"Short Vowel নিয়ম",
        explanation:"যখন একটি vowel দুটি consonant এর মাঝে বসে (CVC pattern), তখন vowel টি short sound দেয়। যেমন: cat এ 'a' = /æ/, not /eɪ/।",
        formula:"Consonant + Vowel + Consonant = Short Vowel Sound",
        examples:[{en:"cat /kæt/ — 'a' is short",bn:"cat এ 'a' ছোট করে উচ্চারণ হয় = অ্যা"},{en:"sit /sɪt/ — 'i' is short",bn:"sit এ 'i' ছোট করে উচ্চারণ হয় = ই"}]},
        {title:"CVC Pattern",
        explanation:"CVC = Consonant-Vowel-Consonant। এটি সবচেয়ে সহজ শব্দ গঠন। প্রতিটি অক্ষরের sound আলাদা করে বলুন, তারপর জোড়া লাগান।",
        formula:"C + V + C → শব্দ | যেমন: c + a + t → cat",
        examples:[{en:"b-a-t → bat",bn:"ব-অ্যা-ট → ব্যাট"},{en:"p-e-n → pen",bn:"প-এ-ন → পেন"}]}
    ],
    translations:[
        {type:"bn2en",bn:"বিড়াল বসে আছে।",en:"The cat sits."},
        {type:"bn2en",bn:"বাস লাল।",en:"The bus is red."},
        {type:"en2bn",en:"The dog is big.",bn:"কুকুরটি বড়।"},
        {type:"en2bn",en:"I run fast.",bn:"আমি দ্রুত দৌড়াই।"}
    ]
},

4: {
    grammarRules: [
        {title:"Magic E / Silent E নিয়ম",
        explanation:"শব্দের শেষে যখন 'e' থাকে এবং মাঝে একটি consonant থাকে, তখন আগের vowel টি long sound দেয়। শেষের 'e' নীরব (silent) থাকে।",
        formula:"CVC + E → CVCe (Vowel becomes Long) | cap → cape, pin → pine",
        examples:[{en:"cap /kæp/ → cape /keɪp/",bn:"cap (টুপি) → cape (আবরণ) — a ছোট থেকে বড় হলো"},{en:"hop /hɒp/ → hope /hoʊp/",bn:"hop (লাফ) → hope (আশা) — o ছোট থেকে বড় হলো"}]},
        {title:"Long Vowel Sounds",
        explanation:"Long vowel এ অক্ষরের নাম উচ্চারণ হয়। A = /eɪ/, I = /aɪ/, O = /oʊ/, U = /juː/, E = /iː/।",
        formula:"Long A = এই | Long I = আই | Long O = ও | Long U = ইউ | Long E = ঈ",
        examples:[{en:"cake — long A /eɪ/",bn:"cake এ A = এই"},{en:"bike — long I /aɪ/",bn:"bike এ I = আই"}]}
    ],
    translations:[
        {type:"bn2en",bn:"এটি একটি সুন্দর নাম।",en:"This is a nice name."},
        {type:"bn2en",bn:"আমি বাড়িতে আশা করি।",en:"I hope to go home."},
        {type:"en2bn",en:"I like cake.",bn:"আমি কেক পছন্দ করি।"},
        {type:"en2bn",en:"She can ride a bike.",bn:"সে বাইক চালাতে পারে।"}
    ]
},

5: {
    grammarRules: [
        {title:"তিন অক্ষরের শব্দ পড়ার কৌশল (Decoding CVC Words)",
        explanation:"ধাপ ১: প্রথম অক্ষরের sound বলুন। ধাপ ২: মাঝের vowel এর sound বলুন। ধাপ ৩: শেষ অক্ষরের sound বলুন। ধাপ ৪: তিনটি sound দ্রুত একসাথে বলুন।",
        formula:"Sound 1 + Sound 2 + Sound 3 → Blend করুন → শব্দ!",
        examples:[{en:"/k/ + /æ/ + /t/ → cat",bn:"ক + অ্যা + ট → ক্যাট = বিড়াল"},{en:"/d/ + /ɒ/ + /ɡ/ → dog",bn:"ড + অ + গ → ডগ = কুকুর"}]},
        {title:"Word Family (শব্দ পরিবার)",
        explanation:"একই শেষাংশ আছে এমন শব্দগুলো একটি family। -at family: cat, bat, hat, mat, sat। একটি family শিখলে অনেক শব্দ পড়তে পারবেন!",
        formula:"-at: cat, bat, hat | -en: pen, hen, ten | -ig: big, dig, pig",
        examples:[{en:"cat, bat, hat, mat — all end in '-at'",bn:"cat, bat, hat, mat — সবগুলো '-at' দিয়ে শেষ"},{en:"pen, hen, ten — all end in '-en'",bn:"pen, hen, ten — সবগুলো '-en' দিয়ে শেষ"}]}
    ],
    translations:[
        {type:"bn2en",bn:"বিড়াল মাদুরের উপর বসে।",en:"The cat sits on the mat."},
        {type:"bn2en",bn:"কুকুর বড়।",en:"The dog is big."},
        {type:"bn2en",bn:"সূর্য গরম।",en:"The sun is hot."},
        {type:"en2bn",en:"I have a red pen.",bn:"আমার একটি লাল কলম আছে।"},
        {type:"en2bn",en:"The cup is on the bed.",bn:"কাপটি বিছানার উপরে।"}
    ]
},

6: {
    grammarRules: [
        {title:"Consonant Blend কী? (What is a Blend?)",
        explanation:"Blend হলো যখন দুটি বা তিনটি consonant পাশাপাশি বসে এবং প্রতিটির sound আলাদাভাবে শোনা যায়। Digraph থেকে আলাদা — blend এ প্রতিটি অক্ষরের sound থাকে।",
        formula:"bl, br, cl, cr, dr, fl, fr, gl, gr, pl, pr, sl, sm, sn, sp, st, tr",
        examples:[{en:"bl → black: b + l sound both heard",bn:"bl → black: b এবং l দুটোর sound ই শোনা যায়"},{en:"st → stop: s + t sound both heard",bn:"st → stop: s এবং t দুটোর sound ই শোনা যায়"}]},
        {title:"Beginning vs Ending Blends",
        explanation:"Blend শব্দের শুরুতে বা শেষে থাকতে পারে। Beginning: bl(black), tr(tree)। Ending: nd(hand), st(fast), mp(jump)।",
        formula:"Beginning: br, cl, fl, gr, st | Ending: nd, nk, st, mp, lt",
        examples:[{en:"tree (tr- beginning blend)",bn:"tree তে tr শুরুতে blend"},{en:"hand (-nd ending blend)",bn:"hand এ nd শেষে blend"}]}
    ],
    translations:[
        {type:"bn2en",bn:"গাছ সবুজ।",en:"The tree is green."},
        {type:"bn2en",bn:"আমার পরিকল্পনা আছে।",en:"I have a plan."},
        {type:"en2bn",en:"Please stop here.",bn:"দয়া করে এখানে থামুন।"},
        {type:"en2bn",en:"The flag is blue and green.",bn:"পতাকাটি নীল ও সবুজ।"}
    ]
},

7: {
    grammarRules: [
        {title:"Digraph কী? (What is a Digraph?)",
        explanation:"Digraph হলো যখন দুটি অক্ষর মিলে সম্পূর্ণ নতুন একটি sound তৈরি করে। Blend এর মতো না — এখানে আলাদা sound শোনা যায় না।",
        formula:"sh = /ʃ/ শ | ch = /tʃ/ চ | th = /θ/ থ or /ð/ দ | wh = /w/ হোয় | ph = /f/ ফ",
        examples:[{en:"sh: ship — /ʃ/ not /s/+/h/",bn:"sh: ship — 'শ' sound, 's'+'h' আলাদা না"},{en:"ph: phone — /f/ not /p/+/h/",bn:"ph: phone — 'ফ' sound, 'p'+'h' আলাদা না"}]},
        {title:"Voiced vs Voiceless TH",
        explanation:"th এর দুটি sound আছে: Voiceless /θ/ (think, three) — জিভ দাঁতের মাঝে, শ্বাস দিন। Voiced /ð/ (this, that) — একই position, কিন্তু গলা কাঁপান।",
        formula:"Voiceless th /θ/: think, three, thank | Voiced th /ð/: this, that, the",
        examples:[{en:"think /θɪŋk/ — voiceless",bn:"think — জিভ দাঁতের মাঝে, শুধু শ্বাস"},{en:"this /ðɪs/ — voiced",bn:"this — জিভ দাঁতের মাঝে, গলা কাঁপে"}]}
    ],
    translations:[
        {type:"bn2en",bn:"সে একটি মাছ ধরেছে।",en:"She caught a fish."},
        {type:"bn2en",bn:"আমি ভাবছি।",en:"I am thinking."},
        {type:"en2bn",en:"The ship is big.",bn:"জাহাজটি বড়।"},
        {type:"en2bn",en:"Which one is yours?",bn:"কোনটি তোমার?"}
    ]
},

8: {
    grammarRules: [
        {title:"Sight Words কী? (What are Sight Words?)",
        explanation:"Sight Words হলো এমন শব্দ যেগুলো phonics নিয়ম মানে না, তাই এগুলো দেখে দেখে মুখস্থ করতে হয়। যেমন: 'the' কে /t-h-e/ বলা যায় না, এটা /ðə/।",
        formula:"Phonics দিয়ে পড়া যায় না → চোখে দেখে চিনতে হবে (Sight = দৃষ্টি)",
        examples:[{en:"the — cannot be sounded out with phonics",bn:"the — phonics দিয়ে পড়া যায় না, মুখস্থ করুন"},{en:"said — looks like /saɪd/ but is /sɛd/",bn:"said — দেখতে 'সাইড' মনে হয় কিন্তু আসলে 'সেড'"}]},
        {title:"Dolch Sight Words (সবচেয়ে কমন শব্দ)",
        explanation:"ইংরেজির সবচেয়ে বেশি ব্যবহৃত ২২০টি শব্দের তালিকা হলো Dolch List। এই শব্দগুলো ইংরেজি লেখার প্রায় ৫০-৭৫% তৈরি করে!",
        formula:"Top 10: the, of, and, a, to, in, is, you, that, it",
        examples:[{en:"'the' is the most used English word",bn:"'the' ইংরেজির সবচেয়ে বেশি ব্যবহৃত শব্দ"},{en:"'of, and, a, to' are in top 5",bn:"'of, and, a, to' শীর্ষ ৫ এ আছে"}]}
    ],
    translations:[
        {type:"bn2en",bn:"তুমি কোথায় যাচ্ছো?",en:"Where are you going?"},
        {type:"bn2en",bn:"কিছু মানুষ এখানে আছে।",en:"Some people are here."},
        {type:"en2bn",en:"What is your name?",bn:"তোমার নাম কী?"},
        {type:"en2bn",en:"There are many books.",bn:"অনেক বই আছে।"}
    ]
},

9: {
    grammarRules: [
        {title:"Subject (কর্তা) কী?",
        explanation:"Subject হলো যে কাজ করে। বাক্যের প্রথমে থাকে। প্রশ্ন করুন: 'কে?' বা 'কী?' — উত্তরই Subject।",
        formula:"Subject + Verb (+ Object) | Subject = কে/কী কাজ করছে",
        examples:[{en:"I run. — Subject: I",bn:"আমি দৌড়াই। — কর্তা: আমি (I)"},{en:"The dog barks. — Subject: The dog",bn:"কুকুর ডাকে। — কর্তা: কুকুর (The dog)"}]},
        {title:"Verb (ক্রিয়া) কী?",
        explanation:"Verb হলো কাজ বোঝায় এমন শব্দ। প্রশ্ন করুন: 'কী করে?' — উত্তরই Verb।",
        formula:"Subject + VERB | run, eat, play, read, write = সব Verb",
        examples:[{en:"She reads. — Verb: reads",bn:"সে পড়ে। — ক্রিয়া: পড়ে (reads)"},{en:"Birds fly. — Verb: fly",bn:"পাখি ওড়ে। — ক্রিয়া: ওড়ে (fly)"}]}
    ],
    sentenceRules: [
        {title:"সহজ বাক্য গঠন (Simple Sentence)",
        explanation:"সবচেয়ে সহজ বাক্য: Subject + Verb। মাত্র দুটি শব্দ দিয়ে বাক্য হয়!",
        formula:"Subject + Verb → I run. She sings. They play.",
        examples:[{en:"I eat.",bn:"আমি খাই।"},{en:"He sleeps.",bn:"সে ঘুমায়।"}]}
    ],
    translations:[
        {type:"bn2en",bn:"আমি দৌড়াই।",en:"I run."},
        {type:"bn2en",bn:"সে গান গায়।",en:"She sings."},
        {type:"bn2en",bn:"তারা খেলে।",en:"They play."},
        {type:"en2bn",en:"He eats.",bn:"সে খায়।"},
        {type:"en2bn",en:"We read.",bn:"আমরা পড়ি।"},
        {type:"en2bn",en:"Birds fly.",bn:"পাখি ওড়ে।"}
    ]
},

10: {
    grammarRules: [
        {title:"Object (কর্ম) কী?",
        explanation:"Object হলো যার উপর কাজ হয়। Verb এর পরে বসে। প্রশ্ন করুন: 'কী?' বা 'কাকে?' — উত্তরই Object।",
        formula:"Subject + Verb + OBJECT | I eat RICE. She reads A BOOK.",
        examples:[{en:"I eat rice. — Object: rice",bn:"আমি ভাত খাই। — কর্ম: ভাত (rice)"},{en:"She reads a book. — Object: a book",bn:"সে বই পড়ে। — কর্ম: বই (a book)"}]},
        {title:"SVO Pattern (কর্তা + ক্রিয়া + কর্ম)",
        explanation:"ইংরেজি বাক্যের মূল গঠন হলো SVO — Subject + Verb + Object। বাংলায় SOV (কর্তা + কর্ম + ক্রিয়া) হয়, কিন্তু ইংরেজিতে Verb আগে, Object পরে!",
        formula:"বাংলা: আমি ভাত খাই (SOV) | ইংরেজি: I eat rice (SVO)",
        examples:[{en:"Bengali: আমি বই পড়ি (S+O+V) → English: I read books (S+V+O)",bn:"বাংলায় ক্রিয়া শেষে, ইংরেজিতে মাঝে"},{en:"Bengali: সে পানি পান করে → English: He drinks water",bn:"He(S) drinks(V) water(O)"}]}
    ],
    sentenceRules: [
        {title:"Article ব্যবহার (a/an/the সহ Object)",
        explanation:"Object এর আগে সাধারণত a, an বা the বসে। a = consonant sound এর আগে, an = vowel sound এর আগে।",
        formula:"Verb + a/an/the + Object | eat an apple, read a book, see the sun",
        examples:[{en:"I see the sun.",bn:"আমি সূর্য দেখি।"},{en:"She eats an orange.",bn:"সে একটি কমলা খায়।"}]}
    ],
    translations:[
        {type:"bn2en",bn:"আমি ভাত খাই।",en:"I eat rice."},
        {type:"bn2en",bn:"সে একটি বই পড়ে।",en:"She reads a book."},
        {type:"bn2en",bn:"তারা ফুটবল খেলে।",en:"They play football."},
        {type:"en2bn",en:"He drinks water.",bn:"সে পানি পান করে।"},
        {type:"en2bn",en:"We love our country.",bn:"আমরা আমাদের দেশকে ভালোবাসি।"},
        {type:"en2bn",en:"I see the sun.",bn:"আমি সূর্য দেখি।"}
    ]
}

};

// Merge grammar data into LESSONS
if(typeof LESSONS !== 'undefined') {
    LESSONS.forEach(lesson => {
        const gData = GRAMMAR_DATA_1[lesson.day];
        if(gData) {
            if(gData.grammarRules && !lesson.grammarRules) lesson.grammarRules = gData.grammarRules;
            if(gData.sentenceRules && !lesson.sentenceRules) lesson.sentenceRules = gData.sentenceRules;
            if(gData.translations && !lesson.translations) lesson.translations = gData.translations;
        }
    });
}
