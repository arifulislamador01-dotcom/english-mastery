// Grammar, Sentence Rules & Translation Data for Days 21-30
// Days 21-26 already have grammarRules/sentenceRules, Days 27-28 have translations
// This file fills in the MISSING pieces

const GRAMMAR_DATA_3 = {

21: {
    // grammarRules already exists — adding translations & sentenceRules
    sentenceRules: [
        {title:"Noun চেনার কৌশল",
        explanation:"বাক্যে 'কে?' বা 'কী?' প্রশ্ন করলে যে উত্তর পাবেন, সেটাই Noun। 'a/an/the' এর পরের শব্দ সাধারণত Noun।",
        formula:"a/an/the + _____ = Noun | কে?/কী? = Noun",
        examples:[{en:"I saw a bird. → 'bird' is a noun (কী দেখলাম? bird)",bn:"আমি একটি পাখি দেখলাম। — 'পাখি' noun"}]}
    ],
    translations:[
        {type:"bn2en",bn:"ঢাকা একটি বড় শহর।",en:"Dhaka is a big city."},
        {type:"bn2en",bn:"সে আমার বোন।",en:"She is my sister."},
        {type:"bn2en",bn:"তারা খেলছে।",en:"They are playing."},
        {type:"en2bn",en:"The team won the match.",bn:"দলটি ম্যাচ জিতেছিল।"},
        {type:"en2bn",en:"Happiness is important.",bn:"সুখ গুরুত্বপূর্ণ।"}
    ]
},

22: {
    // grammarRules already exists — adding sentenceRules & translations
    sentenceRules: [
        {title:"Tense পরিবর্তন অনুশীলন",
        explanation:"একটি বাক্যকে তিন tense এ লিখুন: Present → Past → Future।",
        formula:"Present: I eat. | Past: I ate. | Future: I will eat.",
        examples:[{en:"Present: She reads. Past: She read. Future: She will read.",bn:"বর্তমান: সে পড়ে। অতীত: সে পড়েছিল। ভবিষ্যৎ: সে পড়বে।"}]}
    ],
    translations:[
        {type:"bn2en",bn:"আমি ভাত খাই।",en:"I eat rice."},
        {type:"bn2en",bn:"সে গতকাল বই পড়েছিল।",en:"She read a book yesterday."},
        {type:"bn2en",bn:"আমি আগামীকাল যাবো।",en:"I will go tomorrow."},
        {type:"en2bn",en:"He is playing now.",bn:"সে এখন খেলছে।"},
        {type:"en2bn",en:"They went to school.",bn:"তারা স্কুলে গিয়েছিল।"}
    ]
},

23: {
    // grammarRules already exists — adding sentenceRules & translations
    sentenceRules: [
        {title:"Article ব্যবহারের নিয়ম",
        explanation:"A: consonant sound এর আগে (a book, a university)। An: vowel sound এর আগে (an apple, an hour)। The: নির্দিষ্ট/একমাত্র (the sun, the moon)।",
        formula:"a + consonant sound | an + vowel sound | the + নির্দিষ্ট/unique",
        examples:[{en:"an hour (h silent, vowel sound 'au')",bn:"an hour — h নীরব, তাই an"},{en:"a university (starts with /juː/ consonant sound)",bn:"a university — 'ইউ' sound, তাই a (an না)"}]}
    ],
    translations:[
        {type:"bn2en",bn:"আমি একটি বিড়াল দেখলাম।",en:"I saw a cat."},
        {type:"bn2en",bn:"বইটি টেবিলের উপরে।",en:"The book is on the table."},
        {type:"bn2en",bn:"চাঁদ উজ্জ্বল।",en:"The moon is bright."},
        {type:"en2bn",en:"I go to school at 8 AM.",bn:"আমি সকাল ৮টায় স্কুলে যাই।"},
        {type:"en2bn",en:"She lives in Dhaka.",bn:"সে ঢাকায় থাকে।"}
    ]
},

24: {
    // grammarRules already exists — adding sentenceRules & translations
    sentenceRules: [
        {title:"Adjective এর Degree (তুলনা)",
        explanation:"Positive: tall (লম্বা)। Comparative: taller (আরো লম্বা)। Superlative: tallest (সবচেয়ে লম্বা)।",
        formula:"Positive: big | Comparative: bigger (+ -er) | Superlative: biggest (+ -est)",
        examples:[{en:"She is taller than me.",bn:"সে আমার চেয়ে লম্বা।"},{en:"He is the tallest in the class.",bn:"সে ক্লাসে সবচেয়ে লম্বা।"}]}
    ],
    translations:[
        {type:"bn2en",bn:"সে সুন্দরভাবে গায়।",en:"She sings beautifully."},
        {type:"bn2en",bn:"সে দ্রুত দৌড়ায়।",en:"He runs quickly."},
        {type:"bn2en",bn:"খাবারটি সুস্বাদু।",en:"The food is delicious."},
        {type:"en2bn",en:"She is taller than me.",bn:"সে আমার চেয়ে লম্বা।"},
        {type:"en2bn",en:"This is the biggest house.",bn:"এটি সবচেয়ে বড় বাড়ি।"}
    ]
},

25: {
    // sentenceRules already exists — adding grammarRules & translations
    grammarRules: [
        {title:"Subordinating Conjunctions",
        explanation:"if(যদি), when(যখন), while(যখন/যতক্ষণ), although(যদিও), because(কারণ), that(যে), until(যতক্ষণ না) — এগুলো dependent clause তৈরি করে।",
        formula:"Main clause + Subordinating conjunction + Dependent clause",
        examples:[{en:"I will help you because you are my friend.",bn:"আমি তোমাকে সাহায্য করবো কারণ তুমি আমার বন্ধু।"},{en:"While I was sleeping, the phone rang.",bn:"যখন আমি ঘুমাচ্ছিলাম, ফোন বেজেছিল।"}]}
    ],
    translations:[
        {type:"bn2en",bn:"যদি বৃষ্টি হয়, আমি বাড়িতে থাকব।",en:"If it rains, I will stay home."},
        {type:"bn2en",bn:"যদিও সে গরীব, সে সুখী।",en:"Although he is poor, he is happy."},
        {type:"bn2en",bn:"যখন আমি ছোট ছিলাম, আমি ক্রিকেট খেলতাম।",en:"When I was young, I played cricket."},
        {type:"en2bn",en:"I will wait until you come.",bn:"তুমি না আসা পর্যন্ত আমি অপেক্ষা করবো।"},
        {type:"en2bn",en:"While she was cooking, he was reading.",bn:"যখন সে রান্না করছিল, সে পড়ছিল।"}
    ]
},

26: {
    // sentenceRules already exists — adding grammarRules & translations
    grammarRules: [
        {title:"Voice কী? (What is Voice?)",
        explanation:"Active Voice: কর্তা কাজ করে — I eat rice। Passive Voice: কর্মের উপর জোর — Rice is eaten by me। ইংরেজি তে Active বেশি ব্যবহৃত।",
        formula:"Active: S + V + O | Passive: O + be + V3 + by + S",
        examples:[{en:"Active: She writes a letter.",bn:"সে চিঠি লেখে। (কর্তার উপর জোর)"},{en:"Passive: A letter is written by her.",bn:"চিঠি তার দ্বারা লেখা হয়। (কর্মের উপর জোর)"}]}
    ],
    translations:[
        {type:"bn2en",bn:"চিঠি তার দ্বারা লেখা হয়।",en:"A letter is written by him."},
        {type:"bn2en",bn:"ভাত আমার দ্বারা খাওয়া হয়।",en:"Rice is eaten by me."},
        {type:"en2bn",en:"The book was read by her.",bn:"বইটি তার দ্বারা পড়া হয়েছিল।"},
        {type:"en2bn",en:"Food was cooked by her.",bn:"খাবার তার দ্বারা রান্না করা হয়েছিল।"},
        {type:"bn2en",bn:"সে চিঠি লেখে।",en:"He writes a letter."}
    ]
},

27: {
    // translations already exist — adding grammarRules & sentenceRules
    grammarRules: [
        {title:"অনুবাদের মূলনীতি (Translation Principles)",
        explanation:"বাংলা থেকে ইংরেজি অনুবাদে মনে রাখুন: বাংলায় SOV (কর্তা+কর্ম+ক্রিয়া), ইংরেজিতে SVO (কর্তা+ক্রিয়া+কর্ম)। Verb এর আগে Object বসাবেন না!",
        formula:"বাংলা: আমি ভাত খাই (SOV) → ইংরেজি: I eat rice (SVO)",
        examples:[{en:"❌ I rice eat. ✅ I eat rice.",bn:"ভুল: I rice eat। সঠিক: I eat rice।"},{en:"❌ She book reads. ✅ She reads a book.",bn:"ভুল: She book reads। সঠিক: She reads a book।"}]},
        {title:"Tense নির্ধারণ (Identifying Tense for Translation)",
        explanation:"বাংলা বাক্য পড়ে tense চিনুন: 'করি/খাই' = Present, 'করেছিলাম/খেয়েছিলাম' = Past, 'করবো/যাবো' = Future।",
        formula:"করি → V1 | করেছি → have+V3 | করেছিলাম → V2 | করবো → will+V1",
        examples:[{en:"আমি যাই → I go (Present)",bn:"'যাই' = বর্তমান = Present Simple"},{en:"আমি গিয়েছিলাম → I went (Past)",bn:"'গিয়েছিলাম' = অতীত = Past Simple"}]}
    ],
    sentenceRules: [
        {title:"Common Translation Mistakes",
        explanation:"সবচেয়ে কমন ভুল: word-by-word অনুবাদ করা। ইংরেজিতে শব্দের order আলাদা!",
        formula:"❌ Word-by-word | ✅ Meaning-based translation",
        examples:[{en:"❌ 'আমার নাম করিম' = My name Karim (wrong!) ✅ My name is Karim.",bn:"'is' ভুলে গেলে চলবে না!"},{en:"❌ 'সে স্কুলে যায়' = She school goes (wrong!) ✅ She goes to school.",bn:"'to' preposition দরকার!"}]}
    ]
},

28: {
    // translations already exist — adding grammarRules & sentenceRules
    grammarRules: [
        {title:"ইংরেজি থেকে বাংলা অনুবাদ কৌশল",
        explanation:"ধাপ ১: পুরো বাক্য পড়ুন। ধাপ ২: Subject চিনুন। ধাপ ৩: Verb চিনুন। ধাপ ৪: Object/Complement চিনুন। ধাপ ৫: বাংলায় SoV ক্রমে সাজান।",
        formula:"Read → Find S+V+O → Rearrange as বাংলা SOV",
        examples:[{en:"'The children are playing in the park' → S: children, V: playing, Where: park",bn:"শিশুরা পার্কে খেলছে (SOV order)"}]},
        {title:"Idiomatic Expressions (বাগধারা)",
        explanation:"কিছু ইংরেজি expression শব্দে শব্দে অনুবাদ করা যায় না। এগুলোর নির্দিষ্ট বাংলা অর্থ মুখস্থ করুন।",
        formula:"look forward to = অপেক্ষায় থাকা | break down = ভেঙে পড়া | give up = ছেড়ে দেওয়া",
        examples:[{en:"I look forward to hearing from you.",bn:"আপনার উত্তরের অপেক্ষায় আছি। (শব্দে শব্দে: 'সামনে দেখা' না!)"},{en:"Don't give up!",bn:"হাল ছাড়বেন না!"}]}
    ],
    sentenceRules: [
        {title:"Complex Sentence অনুবাদ",
        explanation:"বড় বাক্য ভাগ করে অনুবাদ করুন। প্রতিটি clause আলাদা করুন, তারপর জোড়া লাগান।",
        formula:"If you work hard, you will succeed. → যদি তুমি পরিশ্রম করো, তুমি সফল হবে।",
        examples:[{en:"Break: [If you work hard] + [you will succeed]",bn:"ভাগ করুন: [যদি পরিশ্রম করো] + [সফল হবে]"}]}
    ]
},

29: {
    // conversations already exist — adding grammarRules & translations
    grammarRules: [
        {title:"Formal vs Informal English",
        explanation:"Formal: Please, Could you, Would you, Thank you, Sir/Madam। Informal: Hey, Can you, Thanks, Bro/Dude। দোকানে informal, অফিসে formal ব্যবহার করুন।",
        formula:"Informal: Hi! Can you help? | Formal: Good morning, Sir. Could you please help me?",
        examples:[{en:"Informal: Hey, what's up?",bn:"অনানুষ্ঠানিক: হেই, কী খবর?"},{en:"Formal: Good morning. How are you today?",bn:"আনুষ্ঠানিক: সুপ্রভাত। আজ আপনি কেমন আছেন?"}]},
        {title:"Polite Requests (বিনীত অনুরোধ)",
        explanation:"Could you please...? / Would you mind...? / May I...? — এগুলো বিনীত অনুরোধ। Can you...? এর চেয়ে বেশি polite।",
        formula:"Could you please + V1? | Would you mind + V-ing? | May I + V1?",
        examples:[{en:"Could you please open the door?",bn:"দয়া করে কি দরজা খুলবেন?"},{en:"May I sit here?",bn:"আমি কি এখানে বসতে পারি?"}]}
    ],
    sentenceRules: [
        {title:"Greeting Patterns",
        explanation:"সময় অনুযায়ী: Good morning (সকাল), Good afternoon (দুপুর), Good evening (সন্ধ্যা)। বিদায়: Goodbye, See you, Take care।",
        formula:"Meet: Hello/Hi + How are you? | Leave: Goodbye/See you later",
        examples:[{en:"Hello! Nice to meet you. — Goodbye! See you tomorrow.",bn:"হ্যালো! আপনার সাথে দেখা হয়ে ভালো লাগলো। — বিদায়! আগামীকাল দেখা হবে।"}]}
    ],
    translations:[
        {type:"bn2en",bn:"আপনার সাথে পরিচিত হয়ে ভালো লাগলো।",en:"Nice to meet you."},
        {type:"bn2en",bn:"এই শার্টটির দাম কত?",en:"How much is this shirt?"},
        {type:"bn2en",bn:"আমার মাথা ব্যথা এবং জ্বর আছে।",en:"I have a headache and fever."},
        {type:"bn2en",bn:"দয়া করে একটু কম করবেন?",en:"Could you please give me a discount?"},
        {type:"en2bn",en:"How long have you been sick?",bn:"কতদিন ধরে অসুস্থ?"},
        {type:"en2bn",en:"Where are you from?",bn:"আপনি কোথা থেকে এসেছেন?"}
    ]
},

30: {
    // conversations & passages already exist — adding grammarRules, sentenceRules & translations
    grammarRules: [
        {title:"Professional English Tips",
        explanation:"পেশাদার ইংরেজিতে: ১) ছোট ও পরিষ্কার বাক্য ব্যবহার করুন ২) Slang এড়িয়ে চলুন ৩) Please/Thank you ব্যবহার করুন ৪) Active voice ব্যবহার করুন।",
        formula:"Short sentences + Formal words + Active voice = Professional English",
        examples:[{en:"❌ 'Gonna do it ASAP' → ✅ 'I will complete it as soon as possible.'",bn:"অনানুষ্ঠানিক → আনুষ্ঠানিক"}]},
        {title:"Email Structure (ইমেইল কাঠামো)",
        explanation:"Subject → Greeting (Dear Sir/Madam) → Body (মূল কথা) → Closing (Thank you) → Sign-off (Yours sincerely)।",
        formula:"Subject → Dear... → Body → Thank you → Yours sincerely, [Name]",
        examples:[{en:"Dear Sir, I am writing to apply for the position of...",bn:"মহোদয়, আমি ... পদের জন্য আবেদন করছি..."}]}
    ],
    sentenceRules: [
        {title:"Job Interview Sentences",
        explanation:"ইন্টারভিউতে কমন প্রশ্ন ও উত্তর: Tell me about yourself → নিজের পরিচয়, শিক্ষা, অভিজ্ঞতা বলুন।",
        formula:"Name → Education → Experience → Skills → Why this job?",
        examples:[{en:"My name is Karim. I graduated from Dhaka University. I have 2 years of experience in marketing.",bn:"আমার নাম করিম। আমি ঢাকা বিশ্ববিদ্যালয় থেকে স্নাতক। মার্কেটিং এ ২ বছরের অভিজ্ঞতা আছে।"}]},
        {title:"Formal Closing Phrases",
        explanation:"ইমেইল/চিঠির শেষে: Yours sincerely (পরিচিত), Yours faithfully (অপরিচিত), Best regards (semi-formal)।",
        formula:"Known: Yours sincerely | Unknown: Yours faithfully | Semi-formal: Best regards",
        examples:[{en:"I look forward to hearing from you. Yours sincerely, Karim.",bn:"আপনার উত্তরের অপেক্ষায়। বিনীত, করিম।"}]}
    ],
    translations:[
        {type:"bn2en",bn:"আপনার সম্পর্কে বলুন।",en:"Tell me about yourself."},
        {type:"bn2en",bn:"আমি পরিশ্রমী এবং সৎ।",en:"I am hardworking and honest."},
        {type:"bn2en",bn:"আমরা আপনাকে কেন নিয়োগ দেবো?",en:"Why should we hire you?"},
        {type:"bn2en",bn:"আপনার সময়ের জন্য ধন্যবাদ।",en:"Thank you for your time."},
        {type:"en2bn",en:"I am confident that I can contribute to your team.",bn:"আমি আত্মবিশ্বাসী যে আমি আপনার দলে অবদান রাখতে পারব।"},
        {type:"en2bn",en:"I look forward to hearing from you.",bn:"আপনার উত্তরের অপেক্ষায় আছি।"}
    ]
}

};

// Merge grammar data into LESSONS
if(typeof LESSONS !== 'undefined') {
    LESSONS.forEach(lesson => {
        const gData = GRAMMAR_DATA_3[lesson.day];
        if(gData) {
            if(gData.grammarRules && !lesson.grammarRules) lesson.grammarRules = gData.grammarRules;
            if(gData.sentenceRules && !lesson.sentenceRules) lesson.sentenceRules = gData.sentenceRules;
            if(gData.translations && !lesson.translations) lesson.translations = gData.translations;
        }
    });
}
