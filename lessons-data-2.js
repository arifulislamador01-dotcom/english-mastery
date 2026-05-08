// Days 21-30 Data
const LESSONS_2 = [
{day:21,title:"Nouns & Pronouns",subtitle:"বিশেষ্য ও সর্বনাম",phase:4,
bangla:"Noun হলো নাম — যেকোনো ব্যক্তি, স্থান, বস্তু বা ধারণার নাম। Pronoun হলো Noun এর বদলে ব্যবহৃত শব্দ। যেমন: Rahim → He, Book → It।",
grammarRules:[
{title:"Noun (বিশেষ্য)",explanation:"Noun হলো কোনো কিছুর নাম। ৫ প্রকার: Proper (Dhaka), Common (city), Collective (team), Material (water), Abstract (love)।",
formula:"Proper | Common | Collective | Material | Abstract",
examples:[{en:"Dhaka is a big city.",bn:"ঢাকা একটি বড় শহর।"},{en:"The team won the match.",bn:"দলটি ম্যাচ জিতেছিল।"}]},
{title:"Pronoun (সর্বনাম)",explanation:"Noun এর বদলে ব্যবহৃত শব্দ: I, you, he, she, it, we, they, me, him, her, us, them।",
formula:"I/He/She/It/We/They + Verb",
examples:[{en:"She is my sister.",bn:"সে আমার বোন।"},{en:"They are playing.",bn:"তারা খেলছে।"}]}
],
quiz:[
{q:"'Dhaka' কোন ধরনের Noun?",o:["Common","Proper","Abstract","Collective"],a:1},
{q:"'She' কোন parts of speech?",o:["Noun","Verb","Pronoun","Adjective"],a:2},
{q:"'happiness' কোন ধরনের Noun?",o:["Proper","Common","Abstract","Material"],a:2},
{q:"'They are playing' — 'They' কী?",o:["Noun","Pronoun","Verb","Adjective"],a:1}
]},

{day:22,title:"Verbs & Tenses Basics",subtitle:"ক্রিয়া ও কাল",phase:5,
bangla:"Verb মানে কাজ বোঝায়। Tense মানে সময়। ৩টি মূল Tense: Present (বর্তমান), Past (অতীত), Future (ভবিষ্যৎ)। প্রতিটির ৪টি রূপ আছে।",
grammarRules:[
{title:"Present Tense",explanation:"এখন যা হচ্ছে বা নিয়মিত হয়।",formula:"Subject + V1/V1+s + Object",
examples:[{en:"I eat rice.",bn:"আমি ভাত খাই।"},{en:"She reads books.",bn:"সে বই পড়ে।"}]},
{title:"Past Tense",explanation:"আগে যা হয়েছে।",formula:"Subject + V2 + Object",
examples:[{en:"I ate rice.",bn:"আমি ভাত খেয়েছিলাম।"},{en:"She read a book.",bn:"সে বই পড়েছিল।"}]},
{title:"Future Tense",explanation:"ভবিষ্যতে যা হবে।",formula:"Subject + will/shall + V1 + Object",
examples:[{en:"I will eat rice.",bn:"আমি ভাত খাবো।"},{en:"She will read.",bn:"সে পড়বে।"}]}
],
quiz:[
{q:"Present Tense এ কোন verb form ব্যবহার হয়?",o:["V2","V3","V1","V4"],a:2},
{q:"'She went home' কোন Tense?",o:["Present","Past","Future","None"],a:1},
{q:"Future Tense এ কী ব্যবহার হয়?",o:["did","was","will","has"],a:2},
{q:"'I am eating' কোন Tense?",o:["Present Continuous","Past","Future","Simple Present"],a:0}
]},

{day:23,title:"Articles & Prepositions",subtitle:"আর্টিকেল ও অব্যয়",phase:5,
bangla:"Article: a, an, the — এগুলো Noun এর আগে বসে। a/an = অনির্দিষ্ট, the = নির্দিষ্ট। Preposition: in, on, at, to, from, with — এগুলো স্থান/সময় বোঝায়।",
grammarRules:[
{title:"Articles (a, an, the)",explanation:"A = consonant sound এর আগে (a book)। An = vowel sound এর আগে (an apple)। The = নির্দিষ্ট কিছু বোঝাতে (the sun)।",
formula:"A/An + Noun (অনির্দিষ্ট) | The + Noun (নির্দিষ্ট)",
examples:[{en:"I saw a cat.",bn:"আমি একটি বিড়াল দেখলাম।"},{en:"The moon is bright.",bn:"চাঁদ উজ্জ্বল।"}]},
{title:"Prepositions",explanation:"in = ভিতরে, on = উপরে, at = এ/তে, to = দিকে, from = থেকে, with = সাথে, by = দ্বারা।",
formula:"Noun/Pronoun + Preposition + Noun",
examples:[{en:"The book is on the table.",bn:"বইটি টেবিলের উপরে।"},{en:"I go to school at 8 AM.",bn:"আমি সকাল ৮টায় স্কুলে যাই।"}]}
],
quiz:[
{q:"'___ apple' এ কোনটি বসবে?",o:["a","an","the","no article"],a:1},
{q:"'The book is ___ the table' এ কোনটি বসবে?",o:["in","at","on","to"],a:2},
{q:"'I go ___ school' এ কোনটি বসবে?",o:["in","on","at","to"],a:3},
{q:"'___ sun rises in the east' এ কোনটি বসবে?",o:["A","An","The","No article"],a:2}
]},

{day:24,title:"Adjectives & Adverbs",subtitle:"বিশেষণ ও ক্রিয়া-বিশেষণ",phase:5,
bangla:"Adjective = Noun কে বর্ণনা করে (big, small, good)। Adverb = Verb কে বর্ণনা করে (quickly, slowly, very)। Adjective Noun এর আগে বসে, Adverb Verb এর পরে।",
grammarRules:[
{title:"Adjective (বিশেষণ)",explanation:"Noun এর গুণ/দোষ/অবস্থা বর্ণনা করে।",formula:"Adjective + Noun | Noun + is/are + Adjective",
examples:[{en:"She is a beautiful girl.",bn:"সে একটি সুন্দরী মেয়ে।"},{en:"The food is delicious.",bn:"খাবারটি সুস্বাদু।"}]},
{title:"Adverb (ক্রিয়া-বিশেষণ)",explanation:"Verb কীভাবে হচ্ছে তা বোঝায়। বেশিরভাগ Adverb এ -ly যোগ হয়।",formula:"Subject + Verb + Adverb",
examples:[{en:"He runs quickly.",bn:"সে দ্রুত দৌড়ায়।"},{en:"She sings beautifully.",bn:"সে সুন্দরভাবে গায়।"}]}
],
quiz:[
{q:"'big' কোন parts of speech?",o:["Noun","Verb","Adjective","Adverb"],a:2},
{q:"'quickly' কোন parts of speech?",o:["Noun","Verb","Adjective","Adverb"],a:3},
{q:"Adjective কাকে বর্ণনা করে?",o:["Verb","Noun","Adverb","Preposition"],a:1},
{q:"'She is very tall' — 'tall' কী?",o:["Noun","Adverb","Adjective","Verb"],a:2}
]},

{day:25,title:"Complex Sentences",subtitle:"জটিল বাক্য তৈরি",phase:5,
bangla:"এখন সহজ বাক্য জোড়া লাগিয়ে বড় বাক্য তৈরি করবেন। if, when, while, although, because, that — এগুলো দিয়ে complex sentence তৈরি হয়।",
sentenceRules:[
{title:"If (যদি)",explanation:"শর্ত বোঝাতে if ব্যবহার হয়।",formula:"If + condition, + result",
examples:[{en:"If it rains, I will stay home.",bn:"যদি বৃষ্টি হয়, আমি বাড়িতে থাকব।"}]},
{title:"When (যখন)",explanation:"সময় বোঝাতে when ব্যবহার হয়।",formula:"When + event, + action",
examples:[{en:"When I was young, I played cricket.",bn:"যখন আমি ছোট ছিলাম, আমি ক্রিকেট খেলতাম।"}]},
{title:"Although (যদিও)",explanation:"বিপরীত কিছু বোঝাতে although ব্যবহার হয়।",formula:"Although + fact, + contrast",
examples:[{en:"Although he is poor, he is happy.",bn:"যদিও সে গরীব, সে সুখী।"}]}
],
quiz:[
{q:"'If it rains, I will stay' — 'if' মানে কী?",o:["কারণ","যখন","যদি","যদিও"],a:2},
{q:"'Although' মানে কী?",o:["কারণ","যদিও","তাই","কিন্তু"],a:1},
{q:"'When I came, he left' — 'when' মানে?",o:["যদি","কিন্তু","যখন","তাই"],a:2},
{q:"Complex sentence এ কতটি clause থাকে?",o:["1টি","2টি বা বেশি","শুধু verb","কোনোটি না"],a:1}
]},

{day:26,title:"Active & Passive Voice",subtitle:"কর্তৃবাচ্য ও কর্মবাচ্য",phase:5,
bangla:"Active Voice: কর্তা কাজ করে (I eat rice)। Passive Voice: কর্মের উপর জোর দেওয়া হয় (Rice is eaten by me)। Passive এ be + V3 ব্যবহার হয়।",
sentenceRules:[
{title:"Active to Passive",explanation:"Active: Subject + Verb + Object → Passive: Object + be + V3 + by + Subject",
formula:"Object + am/is/are/was/were + V3 + by + Subject",
examples:[
{en:"Active: He writes a letter. → Passive: A letter is written by him.",bn:"সে চিঠি লেখে। → চিঠি তার দ্বারা লেখা হয়।"},
{en:"Active: She cooked food. → Passive: Food was cooked by her.",bn:"সে রান্না করেছিল। → খাবার তার দ্বারা রান্না করা হয়েছিল।"}
]}
],
quiz:[
{q:"Passive Voice এ কোনটি ব্যবহার হয়?",o:["V1","V2","V3","V4"],a:2},
{q:"'A letter is written by him' কোন voice?",o:["Active","Passive"],a:1},
{q:"'Rice is eaten by me' এর Active কী?",o:["I eat rice","Rice eats me","I am eaten","Me eat rice"],a:0},
{q:"Passive এ 'by' কেন ব্যবহার হয়?",o:["সময় বোঝাতে","কর্তা বোঝাতে","স্থান বোঝাতে","কারণ বোঝাতে"],a:1}
]},

{day:27,title:"Bangla to English Translation",subtitle:"বাংলা থেকে ইংরেজি অনুবাদ",phase:6,
bangla:"এখন আপনি যথেষ্ট grammar জানেন! এবার বাংলা থেকে ইংরেজি অনুবাদ করুন। প্রথমে Subject চিনুন, তারপর Verb, তারপর Object বসান।",
translations:[
{type:"bn2en",bn:"আমি স্কুলে যাই।",en:"I go to school."},
{type:"bn2en",bn:"সে একটি বই পড়ছে।",en:"She is reading a book."},
{type:"bn2en",bn:"তারা ফুটবল খেলে।",en:"They play football."},
{type:"bn2en",bn:"আমার নাম করিম।",en:"My name is Karim."},
{type:"bn2en",bn:"বাংলাদেশ একটি সুন্দর দেশ।",en:"Bangladesh is a beautiful country."},
{type:"bn2en",bn:"আমি তোমাকে ভালোবাসি।",en:"I love you."},
{type:"bn2en",bn:"সে গতকাল এসেছিল।",en:"He came yesterday."},
{type:"bn2en",bn:"আমরা আগামীকাল যাবো।",en:"We will go tomorrow."}
],
quiz:[
{q:"'আমি স্কুলে যাই' এর ইংরেজি কী?",o:["I go to school","I am school","I school go","School I go"],a:0},
{q:"'সে বই পড়ছে' এর ইংরেজি কী?",o:["She read book","She is reading a book","She book reads","Book she reads"],a:1},
{q:"'তারা খেলে' এর ইংরেজি?",o:["They plays","They play","They playing","Them play"],a:1},
{q:"'আমি ভালোবাসি' এর ইংরেজি?",o:["I likes","I loving","I love","Me love"],a:2}
]},

{day:28,title:"English to Bangla Translation",subtitle:"ইংরেজি থেকে বাংলা অনুবাদ",phase:6,
bangla:"আজ উল্টো করবেন — ইংরেজি পড়ে বাংলায় অনুবাদ করুন। প্রতিটি শব্দ চিনুন এবং বাক্যের অর্থ বুঝুন।",
translations:[
{type:"en2bn",en:"The weather is very hot today.",bn:"আজ আবহাওয়া খুব গরম।"},
{type:"en2bn",en:"My father is a teacher.",bn:"আমার বাবা একজন শিক্ষক।"},
{type:"en2bn",en:"We should respect our elders.",bn:"আমাদের বড়দের সম্মান করা উচিত।"},
{type:"en2bn",en:"She has been studying for three hours.",bn:"সে তিন ঘণ্টা ধরে পড়ছে।"},
{type:"en2bn",en:"If you work hard, you will succeed.",bn:"যদি তুমি কঠোর পরিশ্রম করো, তুমি সফল হবে।"},
{type:"en2bn",en:"The children are playing in the park.",bn:"শিশুরা পার্কে খেলছে।"},
{type:"en2bn",en:"Please give me a glass of water.",bn:"দয়া করে আমাকে এক গ্লাস পানি দিন।"},
{type:"en2bn",en:"I want to become an engineer.",bn:"আমি ইঞ্জিনিয়ার হতে চাই।"}
],
quiz:[
{q:"'My father is a teacher' মানে কী?",o:["আমার মা শিক্ষক","আমার বাবা শিক্ষক","আমি শিক্ষক","বাবা ডাক্তার"],a:1},
{q:"'We should respect elders' — 'respect' মানে?",o:["ঘৃণা","ভয়","সম্মান","উপেক্ষা"],a:2},
{q:"'succeed' মানে কী?",o:["ব্যর্থ হওয়া","সফল হওয়া","চলে যাওয়া","ঘুমানো"],a:1},
{q:"'Please give me water' মানে?",o:["পানি নিন","পানি দিন","পানি ফেলুন","পানি কিনুন"],a:1}
]},

{day:29,title:"Daily Conversation Practice",subtitle:"দৈনন্দিন কথোপকথন",phase:6,
bangla:"Professional English এর প্রথম ধাপ হলো দৈনন্দিন কথোপকথন শেখা। Greeting, Introduction, Shopping, Asking directions — এসব শিখবেন।",
conversations:[
{title:"🤝 পরিচয় (Introduction)",lines:[
{speaker:"A",en:"Hello! What is your name?",bn:"হ্যালো! তোমার নাম কী?"},
{speaker:"B",en:"My name is Rahim. Nice to meet you!",bn:"আমার নাম রহিম। তোমার সাথে পরিচিত হয়ে ভালো লাগলো!"},
{speaker:"A",en:"Nice to meet you too! Where are you from?",bn:"আমারও ভালো লাগলো! তুমি কোথা থেকে এসেছো?"},
{speaker:"B",en:"I am from Dhaka, Bangladesh.",bn:"আমি ঢাকা, বাংলাদেশ থেকে।"}
]},
{title:"🛒 দোকানে (At a Shop)",lines:[
{speaker:"Customer",en:"How much is this shirt?",bn:"এই শার্টটির দাম কত?"},
{speaker:"Seller",en:"It is 500 taka.",bn:"এটি ৫০০ টাকা।"},
{speaker:"Customer",en:"Can you give me a discount?",bn:"একটু কম করবেন?"},
{speaker:"Seller",en:"Okay, I will give it for 450 taka.",bn:"ঠিক আছে, ৪৫০ টাকায় দিচ্ছি।"}
]},
{title:"🏥 ডাক্তারের কাছে (At a Doctor)",lines:[
{speaker:"Doctor",en:"What is the problem?",bn:"সমস্যা কী?"},
{speaker:"Patient",en:"I have a headache and fever.",bn:"আমার মাথা ব্যথা এবং জ্বর আছে।"},
{speaker:"Doctor",en:"How long have you been sick?",bn:"কতদিন ধরে অসুস্থ?"},
{speaker:"Patient",en:"Since yesterday morning.",bn:"গতকাল সকাল থেকে।"}
]}
],
quiz:[
{q:"'Nice to meet you' মানে কী?",o:["বিদায়","পরিচিত হয়ে ভালো লাগলো","ধন্যবাদ","দুঃখিত"],a:1},
{q:"'How much is this?' মানে কী?",o:["এটা কী?","এটার দাম কত?","এটা কোথায়?","এটা কার?"],a:1},
{q:"'I have a headache' মানে?",o:["আমার পেট ব্যথা","আমার মাথা ব্যথা","আমার পা ব্যথা","আমার হাত ব্যথা"],a:1},
{q:"'discount' মানে কী?",o:["বেশি দাম","কম দাম / ছাড়","একই দাম","ফ্রি"],a:1}
]},

{day:30,title:"Professional English & Graduation! 🎓",subtitle:"পেশাদার ইংরেজি ও সমাপনী! 🎓",phase:6,
bangla:"অভিনন্দন! আপনি ৩০ দিনের কোর্সের শেষ দিনে এসেছেন! আজ Professional English শিখবেন — Job Interview, Formal Email, এবং Public Speaking। এই কোর্স শেষ করে আপনি গর্বিত হতে পারেন!",
conversations:[
{title:"💼 Job Interview",lines:[
{speaker:"Interviewer",en:"Tell me about yourself.",bn:"আপনার সম্পর্কে বলুন।"},
{speaker:"Candidate",en:"My name is Karim. I graduated from Dhaka University. I have 2 years of experience.",bn:"আমার নাম করিম। আমি ঢাকা বিশ্ববিদ্যালয় থেকে স্নাতক। আমার ২ বছরের অভিজ্ঞতা আছে।"},
{speaker:"Interviewer",en:"Why should we hire you?",bn:"আমরা আপনাকে কেন নিয়োগ দেবো?"},
{speaker:"Candidate",en:"I am hardworking, honest, and eager to learn new things.",bn:"আমি পরিশ্রমী, সৎ এবং নতুন জিনিস শিখতে আগ্রহী।"}
]},
{title:"📧 Formal Email Writing",lines:[
{speaker:"Format",en:"Subject: Application for the position of...",bn:"বিষয়: ... পদের জন্য আবেদন"},
{speaker:"Opening",en:"Dear Sir/Madam, I am writing to apply for...",bn:"মহোদয়, আমি ... এর জন্য আবেদন করছি"},
{speaker:"Body",en:"I have completed my degree in... I am confident that...",bn:"আমি ... ডিগ্রি সম্পন্ন করেছি। আমি আত্মবিশ্বাসী যে..."},
{speaker:"Closing",en:"Thank you for your time. I look forward to hearing from you. Yours sincerely, [Name]",bn:"আপনার সময়ের জন্য ধন্যবাদ। আপনার উত্তরের অপেক্ষায়। বিনীত, [নাম]"}
]}
],
passages:[
{en:"Dear Learner, you have completed the 30-Day English Mastery Course! You started from the very basics — learning the alphabet sounds, reading three-letter words, and understanding simple sentences. Now you can read stories, write translations, understand grammar rules, and even have professional conversations in English. Remember: learning English is a journey, not a destination. Keep reading English books, newspapers, and websites every day. Watch English movies with subtitles. Practice speaking with friends. Never be afraid of making mistakes — they are your best teachers. You are now equipped with the foundation of English. Build upon it every day. We are proud of you! 🎓",
bn:"প্রিয় শিক্ষার্থী, আপনি ৩০ দিনের ইংরেজি মাস্টারি কোর্স সম্পন্ন করেছেন! আপনি একদম মৌলিক বিষয় থেকে শুরু করেছিলেন — বর্ণমালার শব্দ শেখা, তিন অক্ষরের শব্দ পড়া, সহজ বাক্য বোঝা। এখন আপনি গল্প পড়তে পারেন, অনুবাদ করতে পারেন, ব্যাকরণের নিয়ম বুঝতে পারেন, এমনকি ইংরেজিতে পেশাদার কথোপকথনও করতে পারেন। মনে রাখবেন: ইংরেজি শেখা একটি যাত্রা, গন্তব্য নয়। আমরা আপনাকে নিয়ে গর্বিত! 🎓"}
],
quiz:[
{q:"'Tell me about yourself' কখন বলা হয়?",o:["দোকানে","ইন্টারভিউতে","হাসপাতালে","স্কুলে"],a:1},
{q:"Formal email এ কীভাবে শেষ করবেন?",o:["Bye bye","See ya","Yours sincerely","OK done"],a:2},
{q:"'I look forward to hearing from you' মানে?",o:["আমি শুনতে চাই না","আপনার উত্তরের অপেক্ষায়","বিদায়","ধন্যবাদ"],a:1},
{q:"ইংরেজি শেখার সবচেয়ে ভালো উপায় কী?",o:["শুধু পড়া","শুধু লেখা","প্রতিদিন অনুশীলন","কিছু না করা"],a:2}
]}
];

// Merge into main LESSONS array
if(typeof LESSONS !== 'undefined') {
    LESSONS.push(...LESSONS_2);
}
