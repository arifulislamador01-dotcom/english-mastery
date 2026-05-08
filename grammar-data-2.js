// Grammar, Sentence Rules & Translation Data for Days 11-20
const GRAMMAR_DATA_2 = {

11: {
    grammarRules: [
        {title:"প্রশ্ন করার নিয়ম (Making Questions)",
        explanation:"ইংরেজিতে প্রশ্ন করতে বাক্যের শুরুতে Do/Does/Is/Are বসাতে হয়। Wh-questions এ What/Where/When/Why/Who/How বসে।",
        formula:"Do/Does + Subject + V1? | Is/Are + Subject + Adjective/Noun?",
        examples:[{en:"Do you play cricket?",bn:"তুমি কি ক্রিকেট খেলো?"},{en:"Where is the school?",bn:"স্কুলটি কোথায়?"}]},
        {title:"না-বোধক বাক্য (Negative Sentences)",
        explanation:"না বলতে Verb এর আগে do not (don't), does not (doesn't), is not (isn't), are not (aren't) বসান।",
        formula:"Subject + do/does + not + V1 | Subject + is/are + not + Adjective",
        examples:[{en:"I do not like fish.",bn:"আমি মাছ পছন্দ করি না।"},{en:"She is not here.",bn:"সে এখানে নেই।"}]}
    ],
    sentenceRules: [
        {title:"Yes/No Questions",
        explanation:"যে প্রশ্নের উত্তর হ্যাঁ বা না — সেগুলো Yes/No question। Do/Does/Is/Are দিয়ে শুরু হয়।",
        formula:"Do you...? Does he...? Is she...? Are they...?",
        examples:[{en:"Do you like tea? — Yes, I do. / No, I don't.",bn:"তুমি কি চা পছন্দ করো? — হ্যাঁ / না"}]},
        {title:"Wh-Questions",
        explanation:"বিস্তারিত উত্তর চাইলে Wh-word ব্যবহার করুন: What(কী), Where(কোথায়), When(কখন), Why(কেন), Who(কে), How(কীভাবে)।",
        formula:"Wh-word + do/does/is/are + Subject + Verb?",
        examples:[{en:"What do you eat? — I eat rice.",bn:"তুমি কী খাও? — আমি ভাত খাই।"}]}
    ],
    translations:[
        {type:"bn2en",bn:"তুমি কি খেলো?",en:"Do you play?"},
        {type:"bn2en",bn:"সে কি খুশি?",en:"Is she happy?"},
        {type:"bn2en",bn:"আমি এটা পছন্দ করি না।",en:"I do not like it."},
        {type:"en2bn",en:"Where is the book?",bn:"বইটি কোথায়?"},
        {type:"en2bn",en:"What is your name?",bn:"তোমার নাম কী?"},
        {type:"en2bn",en:"He does not eat fish.",bn:"সে মাছ খায় না।"}
    ]
},

12: {
    grammarRules: [
        {title:"Past Tense (অতীত কাল)",
        explanation:"আগে যা হয়েছে তা Past Tense। Regular verb এ -ed যোগ হয়: walk→walked। Irregular verb বদলে যায়: go→went, eat→ate।",
        formula:"Subject + V2 (past form) + Object | walked, played, ate, went",
        examples:[{en:"I walked to school.",bn:"আমি স্কুলে হেঁটে গিয়েছিলাম।"},{en:"She ate rice.",bn:"সে ভাত খেয়েছিল।"}]},
        {title:"Future Tense (ভবিষ্যৎ কাল)",
        explanation:"ভবিষ্যতে যা হবে তা Future Tense। will + V1 ব্যবহার হয়।",
        formula:"Subject + will + V1 + Object | I will go. She will read.",
        examples:[{en:"I will go home.",bn:"আমি বাড়ি যাবো।"},{en:"They will come tomorrow.",bn:"তারা আগামীকাল আসবে।"}]}
    ],
    sentenceRules: [
        {title:"Regular vs Irregular Verbs",
        explanation:"Regular verbs এ past tense করতে শুধু -ed যোগ: play→played। Irregular verbs সম্পূর্ণ বদলে যায়: go→went, see→saw, eat→ate।",
        formula:"Regular: play→played, walk→walked | Irregular: go→went, eat→ate, see→saw",
        examples:[{en:"Regular: I played cricket.",bn:"(play → played)"},{en:"Irregular: I saw a bird.",bn:"(see → saw, 'seed' না!)"}]}
    ],
    translations:[
        {type:"bn2en",bn:"আমি গতকাল স্কুলে গিয়েছিলাম।",en:"I went to school yesterday."},
        {type:"bn2en",bn:"সে আগামীকাল আসবে।",en:"She will come tomorrow."},
        {type:"bn2en",bn:"আমরা বাড়ি যাবো।",en:"We will go home."},
        {type:"en2bn",en:"He ate rice yesterday.",bn:"সে গতকাল ভাত খেয়েছিল।"},
        {type:"en2bn",en:"I will read a book.",bn:"আমি একটি বই পড়বো।"},
        {type:"en2bn",en:"They played football.",bn:"তারা ফুটবল খেলেছিল।"}
    ]
},

13: {
    grammarRules: [
        {title:"Paragraph কী? (What is a Paragraph?)",
        explanation:"একটি বিষয়ে কয়েকটি বাক্য একসাথে লিখলে Paragraph হয়। প্রতিটি paragraph এর একটি main idea (মূল ধারণা) থাকে। প্রথম বাক্যটি সাধারণত topic sentence।",
        formula:"Topic Sentence + Supporting Sentences + Conclusion",
        examples:[{en:"Topic: My name is Rahim. (এটাই মূল বিষয়)",bn:"প্রথম বাক্যেই মূল বিষয় বলা হয়"},{en:"Support: I am a student. I go to school.",bn:"পরের বাক্যগুলো মূল বিষয়কে সমর্থন করে"}]},
        {title:"Context Clues (প্রসঙ্গ থেকে অর্থ বোঝা)",
        explanation:"অজানা শব্দের অর্থ আশেপাশের শব্দ থেকে অনুমান করা যায়। পুরো বাক্যটি পড়ুন, তারপর অনুমান করুন।",
        formula:"অজানা শব্দ → আগের-পরের বাক্য পড়ুন → অর্থ অনুমান করুন",
        examples:[{en:"'The sun is hot. It gives us light.' — 'light' = আলো (context: sun)",bn:"সূর্যের সাথে সম্পর্কিত, তাই light = আলো"}]}
    ],
    translations:[
        {type:"bn2en",bn:"আমার নাম রহিম।",en:"My name is Rahim."},
        {type:"bn2en",bn:"আমি প্রতিদিন স্কুলে যাই।",en:"I go to school every day."},
        {type:"bn2en",bn:"সূর্য পূর্বে ওঠে।",en:"The sun rises in the east."},
        {type:"en2bn",en:"I like to read books.",bn:"আমি বই পড়তে পছন্দ করি।"},
        {type:"en2bn",en:"My favorite subject is English.",bn:"আমার প্রিয় বিষয় ইংরেজি।"}
    ]
},

14: {
    grammarRules: [
        {title:"Pronoun (সর্বনাম) ব্যবহার",
        explanation:"একই noun বারবার বলা যায় না। Pronoun ব্যবহার করুন: Rahim → He, Fatima → She, The book → It, Rahim and I → We।",
        formula:"I/He/She/It/We/They/You — noun এর বদলে ব্যবহার করুন",
        examples:[{en:"Rahim is a boy. He goes to school.",bn:"রহিম একটি ছেলে। সে স্কুলে যায়। (Rahim = He)"},{en:"The cat is small. It drinks milk.",bn:"বিড়ালটি ছোট। এটি দুধ খায়। (The cat = It)"}]},
        {title:"Conjunction (সংযোজক) — and, but, or",
        explanation:"দুটি বাক্য জোড়া লাগাতে and(এবং), but(কিন্তু), or(অথবা) ব্যবহার করুন।",
        formula:"Sentence 1 + and/but/or + Sentence 2",
        examples:[{en:"I like tea and coffee.",bn:"আমি চা এবং কফি পছন্দ করি।"},{en:"He is smart but lazy.",bn:"সে চালাক কিন্তু অলস।"}]}
    ],
    translations:[
        {type:"bn2en",bn:"বাংলাদেশ আমার দেশ।",en:"Bangladesh is my country."},
        {type:"bn2en",bn:"আমি সকালে তাড়াতাড়ি উঠি।",en:"I wake up early in the morning."},
        {type:"bn2en",bn:"মানুষ খুব বন্ধুসুলভ।",en:"The people are very friendly."},
        {type:"en2bn",en:"I brush my teeth every morning.",bn:"আমি প্রতি সকালে দাঁত মাজি।"},
        {type:"en2bn",en:"After that, I go to school.",bn:"তারপর, আমি স্কুলে যাই।"}
    ]
},

15: {
    grammarRules: [
        {title:"Reading Comprehension (বুঝে পড়া)",
        explanation:"শুধু শব্দ পড়া যথেষ্ট না — বুঝতেও হবে। পড়ার পরে নিজেকে জিজ্ঞাসা করুন: কে? কী করলো? কোথায়? কখন? কেন?",
        formula:"Who? What? Where? When? Why? → এই ৫টি প্রশ্নের উত্তর খুঁজুন",
        examples:[{en:"Ali has a cat. → Who? Ali. What? has a cat.",bn:"কে? আলী। কী আছে? একটি বিড়াল।"},{en:"The cat plays in the garden. → Where? garden.",bn:"কোথায়? বাগানে।"}]},
        {title:"Scanning vs Skimming",
        explanation:"Skimming = দ্রুত পুরোটা পড়ে মূল ভাব বোঝা। Scanning = নির্দিষ্ট তথ্য খোঁজা (নাম, তারিখ, সংখ্যা)।",
        formula:"Skimming = মূল ভাব (১ম ও শেষ বাক্য পড়ুন) | Scanning = নির্দিষ্ট তথ্য খুঁজুন",
        examples:[{en:"Skim: Read first & last line of each paragraph",bn:"Skim: প্রতিটি paragraph এর প্রথম ও শেষ বাক্য পড়ুন"},{en:"Scan: Find 'What is the cat's name?' → Mimi",bn:"Scan: বিড়ালের নাম খুঁজুন → মিমি"}]}
    ],
    translations:[
        {type:"bn2en",bn:"আলীর একটি বিড়াল আছে।",en:"Ali has a cat."},
        {type:"bn2en",bn:"বিড়ালটি বাগানে খেলে।",en:"The cat plays in the garden."},
        {type:"bn2en",bn:"আজ শুক্রবার।",en:"Today is Friday."},
        {type:"en2bn",en:"The cat likes to drink milk.",bn:"বিড়ালটি দুধ পান করতে পছন্দ করে।"},
        {type:"en2bn",en:"I like Fridays very much.",bn:"আমি শুক্রবার খুব পছন্দ করি।"}
    ]
},

16: {
    grammarRules: [
        {title:"Connector/Conjunction (সংযোজক শব্দ)",
        explanation:"Connector দুটি বাক্য বা ধারণাকে জোড়া লাগায়: and(এবং), but(কিন্তু), or(অথবা), so(তাই), because(কারণ), then(তারপর), before(আগে), after(পরে)।",
        formula:"and = এবং | but = কিন্তু | or = অথবা | so = তাই | because = কারণ",
        examples:[{en:"I like tea and coffee.",bn:"আমি চা এবং কফি পছন্দ করি।"},{en:"He is smart but lazy.",bn:"সে চালাক কিন্তু অলস।"}]},
        {title:"Time Connectors (সময়ের সংযোজক)",
        explanation:"then(তারপর), before(আগে), after(পরে), first(প্রথমে), finally(শেষে) — এগুলো ঘটনার ক্রম বোঝায়।",
        formula:"First → Then → After that → Finally",
        examples:[{en:"First I eat, then I study.",bn:"আগে খাই, তারপর পড়ি।"},{en:"After school, I play.",bn:"স্কুলের পরে আমি খেলি।"}]}
    ],
    sentenceRules: [
        {title:"Compound Sentence (যৌগিক বাক্য)",
        explanation:"দুটি simple sentence কে and/but/or/so দিয়ে জোড়া লাগালে compound sentence হয়।",
        formula:"Simple + and/but/or/so + Simple = Compound",
        examples:[{en:"I like tea, but she likes coffee.",bn:"আমি চা পছন্দ করি, কিন্তু সে কফি পছন্দ করে।"},{en:"It rained, so I stayed home.",bn:"বৃষ্টি হলো, তাই আমি বাড়িতে থাকলাম।"}]}
    ],
    translations:[
        {type:"bn2en",bn:"আমি চা এবং কফি পছন্দ করি।",en:"I like tea and coffee."},
        {type:"bn2en",bn:"বৃষ্টি হয়েছিল, তাই আমি বাড়িতে ছিলাম।",en:"It rained, so I stayed home."},
        {type:"bn2en",bn:"আমি পড়ি কারণ আমি শিখতে চাই।",en:"I study because I want to learn."},
        {type:"en2bn",en:"He is smart but lazy.",bn:"সে চালাক কিন্তু অলস।"},
        {type:"en2bn",en:"Before sleeping, I read a book.",bn:"ঘুমানোর আগে, আমি বই পড়ি।"}
    ]
},

17: {
    grammarRules: [
        {title:"Narrative Tense (গল্প বলার কাল)",
        explanation:"গল্প সাধারণত Past Tense এ লেখা হয়। 'Once upon a time' = এক সময়। was/were, walked, said, felt — এসব past form ব্যবহার হয়।",
        formula:"Once upon a time + Past Tense verbs (was, had, went, said)",
        examples:[{en:"There was a boy named Karim.",bn:"করিম নামে একটি ছেলে ছিল।"},{en:"He walked to school every day.",bn:"সে প্রতিদিন স্কুলে হেঁটে যেত।"}]},
        {title:"Direct Speech (প্রত্যক্ষ উক্তি)",
        explanation:"কেউ যা বলেছে তা হুবহু লিখলে Direct Speech। Quotation marks (\"\") এর মধ্যে লেখা হয়।",
        formula:"Person + said, \"__________.\"",
        examples:[{en:"The teacher said, \"You are a good student.\"",bn:"শিক্ষক বললেন, 'তুমি ভালো ছাত্র।'"},{en:"Karim said, \"I want to be a doctor.\"",bn:"করিম বলল, 'আমি ডাক্তার হতে চাই।'"}]}
    ],
    translations:[
        {type:"bn2en",bn:"এক সময় একটি ছেলে ছিল।",en:"Once upon a time, there was a boy."},
        {type:"bn2en",bn:"সে খুব খুশি হলো।",en:"He felt very happy."},
        {type:"bn2en",bn:"শিক্ষক বললেন, 'তুমি ভালো ছাত্র।'",en:"The teacher said, \"You are a good student.\""},
        {type:"en2bn",en:"He wanted to become a doctor.",bn:"সে ডাক্তার হতে চেয়েছিল।"},
        {type:"en2bn",en:"His mother smiled and hugged him.",bn:"তার মা হেসে তাকে জড়িয়ে ধরলেন।"}
    ]
},

18: {
    grammarRules: [
        {title:"Moral of the Story (গল্পের নীতিকথা)",
        explanation:"অনেক গল্পের শেষে একটি শিক্ষা বা moral থাকে। 'Moral:' শব্দটি দেখলে বুঝবেন এটাই গল্পের মূল শিক্ষা।",
        formula:"Story → Events → Lesson/Moral",
        examples:[{en:"Moral: When people cannot get what they want, they say it is not good.",bn:"নীতিকথা: মানুষ যা পায় না, তাকে খারাপ বলে।"}]},
        {title:"News Reading (খবর পড়া)",
        explanation:"খবর সবসময় Who, What, When, Where, Why (5W) দিয়ে শুরু হয়। প্রথম paragraph এই ৫টি প্রশ্নের উত্তর দেয়।",
        formula:"Headline → 5W (Who, What, When, Where, Why) → Details",
        examples:[{en:"Our school had a Sports Day last week. (When: last week, Where: school)",bn:"গত সপ্তাহে আমাদের স্কুলে ক্রীড়া দিবস হয়েছিল।"}]}
    ],
    translations:[
        {type:"bn2en",bn:"শিয়াল আঙ্গুর খেতে চেয়েছিল।",en:"The fox wanted to eat the grapes."},
        {type:"bn2en",bn:"রহিম দৌড়ে জিতেছিল।",en:"Rahim won the race."},
        {type:"bn2en",bn:"সবাই খুব মজা পেয়েছিল।",en:"Everyone had a great time."},
        {type:"en2bn",en:"The fox jumped again and again.",bn:"শিয়াল বারবার লাফ দিল।"},
        {type:"en2bn",en:"The teachers gave prizes to the winners.",bn:"শিক্ষকরা বিজয়ীদের পুরস্কার দিলেন।"}
    ]
},

19: {
    grammarRules: [
        {title:"Complex Vocabulary (কঠিন শব্দভাণ্ডার)",
        explanation:"Advanced reading এ নতুন ও কঠিন শব্দ আসবে। context clues ব্যবহার করুন, root words চিনুন, prefix/suffix দেখুন।",
        formula:"Prefix + Root + Suffix | un+happy = unhappy | care+ful = careful",
        examples:[{en:"'technology' = techno (skill) + logy (study) = প্রযুক্তি",bn:"technology = দক্ষতার বিদ্যা = প্রযুক্তি"},{en:"'smartphone' = smart + phone = বুদ্ধিমান ফোন",bn:"smartphone = smart + phone"}]},
        {title:"Opinion vs Fact (মতামত ও তথ্য)",
        explanation:"Fact = যা প্রমাণ করা যায় (সূর্য পূর্বে ওঠে)। Opinion = ব্যক্তিগত মত (চা কফির চেয়ে ভালো)। পড়ার সময় পার্থক্য বুঝুন।",
        formula:"Fact: can be proven | Opinion: personal belief/feeling",
        examples:[{en:"Fact: The earth revolves around the sun.",bn:"তথ্য: পৃথিবী সূর্যের চারদিকে ঘোরে।"},{en:"Opinion: Technology is the best invention.",bn:"মতামত: প্রযুক্তি সবচেয়ে ভালো আবিষ্কার।"}]}
    ],
    translations:[
        {type:"bn2en",bn:"প্রযুক্তি আমাদের জীবন বদলে দিয়েছে।",en:"Technology has changed our lives."},
        {type:"bn2en",bn:"আমাদের বুদ্ধিমানের মতো প্রযুক্তি ব্যবহার করা উচিত।",en:"We should use technology wisely."},
        {type:"en2bn",en:"Too much screen time is not good for health.",bn:"অত্যধিক স্ক্রিন টাইম স্বাস্থ্যের জন্য ভালো নয়।"},
        {type:"en2bn",en:"Students can learn online from home.",bn:"শিক্ষার্থীরা বাড়ি থেকে অনলাইনে শিখতে পারে।"}
    ]
},

20: {
    grammarRules: [
        {title:"Reading Fluency Tips (সাবলীলভাবে পড়ার টিপস)",
        explanation:"১) প্রতিদিন পড়ুন ২) জোরে পড়ুন ৩) অজানা শব্দ আটকে না থেকে পুরো বাক্য পড়ুন ৪) পুনরায় পড়ুন ৫) বিভিন্ন ধরনের লেখা পড়ুন।",
        formula:"Daily Reading + Reading Aloud + Re-reading = Fluency",
        examples:[{en:"Read something in English every day — even 10 minutes helps!",bn:"প্রতিদিন ইংরেজিতে কিছু পড়ুন — ১০ মিনিটও যথেষ্ট!"}]},
        {title:"Summary Writing (সারাংশ লেখা)",
        explanation:"পড়ার পরে নিজের ভাষায় মূল বিষয়টি ২-৩ বাক্যে লিখুন। এতে বোঝা পাকা হয়।",
        formula:"Read → Understand → Write main idea in 2-3 sentences",
        examples:[{en:"Story summary: A boy named Karim worked hard and became a doctor.",bn:"সারাংশ: করিম কঠোর পরিশ্রম করে ডাক্তার হয়েছিল।"}]}
    ],
    translations:[
        {type:"bn2en",bn:"অভিনন্দন! আপনি কোর্স সম্পন্ন করেছেন।",en:"Congratulations! You have completed the course."},
        {type:"bn2en",bn:"পড়া একটি অভ্যাস।",en:"Reading is a habit."},
        {type:"bn2en",bn:"ভুল করতে ভয় পাবেন না।",en:"Do not be afraid of making mistakes."},
        {type:"en2bn",en:"Keep reading and keep learning.",bn:"পড়তে থাকুন এবং শিখতে থাকুন।"},
        {type:"en2bn",en:"The world of English is now open for you.",bn:"ইংরেজির জগৎ এখন আপনার জন্য খোলা।"}
    ]
}

};

// Merge grammar data into LESSONS
if(typeof LESSONS !== 'undefined') {
    LESSONS.forEach(lesson => {
        const gData = GRAMMAR_DATA_2[lesson.day];
        if(gData) {
            if(gData.grammarRules && !lesson.grammarRules) lesson.grammarRules = gData.grammarRules;
            if(gData.sentenceRules && !lesson.sentenceRules) lesson.sentenceRules = gData.sentenceRules;
            if(gData.translations && !lesson.translations) lesson.translations = gData.translations;
        }
    });
}
