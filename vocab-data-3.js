// Vocabulary Data: Days 21-30 (50 words per day = 500 words)
const VOCAB_3 = {
21: [
{w:"noun",bn:"বিশেষ্য"},{w:"pronoun",bn:"সর্বনাম"},{w:"person",bn:"ব্যক্তি"},{w:"place",bn:"স্থান"},{w:"thing",bn:"জিনিস"},{w:"idea",bn:"ধারণা"},{w:"name",bn:"নাম"},{w:"city",bn:"শহর"},{w:"country",bn:"দেশ"},{w:"world",bn:"পৃথিবী"},
{w:"team",bn:"দল"},{w:"group",bn:"গোষ্ঠী"},{w:"class",bn:"শ্রেণী"},{w:"family",bn:"পরিবার"},{w:"army",bn:"সেনাবাহিনী"},{w:"water",bn:"পানি"},{w:"gold",bn:"সোনা"},{w:"silver",bn:"রূপা"},{w:"wood",bn:"কাঠ"},{w:"iron",bn:"লোহা"},
{w:"love",bn:"ভালোবাসা"},{w:"hate",bn:"ঘৃণা"},{w:"peace",bn:"শান্তি"},{w:"joy",bn:"আনন্দ"},{w:"fear",bn:"ভয়"},{w:"hope",bn:"আশা"},{w:"truth",bn:"সত্য"},{w:"freedom",bn:"স্বাধীনতা"},{w:"beauty",bn:"সৌন্দর্য"},{w:"power",bn:"ক্ষমতা"},
{w:"I",bn:"আমি"},{w:"you",bn:"তুমি"},{w:"he",bn:"সে (পুরুষ)"},{w:"she",bn:"সে (মহিলা)"},{w:"it",bn:"এটা"},{w:"we",bn:"আমরা"},{w:"they",bn:"তারা"},{w:"me",bn:"আমাকে"},{w:"him",bn:"তাকে (পুরুষ)"},{w:"her",bn:"তাকে (মহিলা)"},
{w:"us",bn:"আমাদের"},{w:"them",bn:"তাদের"},{w:"my",bn:"আমার"},{w:"your",bn:"তোমার"},{w:"his",bn:"তার (পুরুষ)"},{w:"our",bn:"আমাদের"},{w:"this",bn:"এটি"},{w:"that",bn:"ওটি"},{w:"these",bn:"এগুলি"},{w:"those",bn:"ওগুলি"}
],
22: [
{w:"verb",bn:"ক্রিয়া"},{w:"tense",bn:"কাল"},{w:"present",bn:"বর্তমান"},{w:"past",bn:"অতীত"},{w:"future",bn:"ভবিষ্যৎ"},{w:"action",bn:"কাজ"},{w:"be",bn:"হওয়া"},{w:"have",bn:"থাকা"},{w:"do",bn:"করা"},{w:"go",bn:"যাওয়া"},
{w:"come",bn:"আসা"},{w:"make",bn:"তৈরি করা"},{w:"take",bn:"নেওয়া"},{w:"give",bn:"দেওয়া"},{w:"say",bn:"বলা"},{w:"tell",bn:"জানানো"},{w:"ask",bn:"জিজ্ঞাসা করা"},{w:"try",bn:"চেষ্টা করা"},{w:"use",bn:"ব্যবহার করা"},{w:"find",bn:"খুঁজে পাওয়া"},
{w:"put",bn:"রাখা"},{w:"set",bn:"সেট করা"},{w:"show",bn:"দেখানো"},{w:"move",bn:"নড়া"},{w:"turn",bn:"ঘোরা"},{w:"start",bn:"শুরু করা"},{w:"begin",bn:"আরম্ভ করা"},{w:"stop",bn:"থামা"},{w:"end",bn:"শেষ করা"},{w:"finish",bn:"সমাপ্ত করা"},
{w:"hold",bn:"ধরা"},{w:"bring",bn:"আনা"},{w:"carry",bn:"বহন করা"},{w:"send",bn:"পাঠানো"},{w:"receive",bn:"পাওয়া"},{w:"build",bn:"নির্মাণ করা"},{w:"break",bn:"ভাঙা"},{w:"cut",bn:"কাটা"},{w:"grow",bn:"বড় হওয়া"},{w:"change",bn:"পরিবর্তন করা"},
{w:"happen",bn:"ঘটা"},{w:"become",bn:"হয়ে যাওয়া"},{w:"seem",bn:"মনে হওয়া"},{w:"remain",bn:"থাকা"},{w:"appear",bn:"প্রকাশ হওয়া"},{w:"belong",bn:"অন্তর্ভুক্ত"},{w:"depend",bn:"নির্ভর করা"},{w:"include",bn:"অন্তর্ভুক্ত করা"},{w:"develop",bn:"উন্নয়ন করা"},{w:"continue",bn:"চালিয়ে যাওয়া"}
],
23: [
{w:"a",bn:"একটি"},{w:"an",bn:"একটি"},{w:"the",bn:"নির্দিষ্ট"},{w:"in",bn:"ভিতরে"},{w:"on",bn:"উপরে"},{w:"at",bn:"এ/তে"},{w:"to",bn:"দিকে/পর্যন্ত"},{w:"from",bn:"থেকে"},{w:"with",bn:"সাথে"},{w:"by",bn:"দ্বারা"},
{w:"for",bn:"জন্য"},{w:"of",bn:"এর"},{w:"about",bn:"সম্পর্কে"},{w:"into",bn:"ভিতরে"},{w:"out",bn:"বাইরে"},{w:"up",bn:"উপরে"},{w:"down",bn:"নিচে"},{w:"over",bn:"উপর দিয়ে"},{w:"under",bn:"নিচে"},{w:"between",bn:"মধ্যে"},
{w:"among",bn:"মাঝে"},{w:"behind",bn:"পিছনে"},{w:"beside",bn:"পাশে"},{w:"inside",bn:"ভিতরে"},{w:"outside",bn:"বাইরে"},{w:"above",bn:"উপরে"},{w:"below",bn:"নিচে"},{w:"near",bn:"কাছে"},{w:"across",bn:"পার হয়ে"},{w:"through",bn:"মধ্য দিয়ে"},
{w:"along",bn:"বরাবর"},{w:"around",bn:"চারপাশে"},{w:"against",bn:"বিরুদ্ধে"},{w:"during",bn:"চলাকালে"},{w:"until",bn:"পর্যন্ত"},{w:"since",bn:"থেকে"},{w:"before",bn:"আগে"},{w:"after",bn:"পরে"},{w:"without",bn:"ছাড়া"},{w:"within",bn:"মধ্যে"},
{w:"upon",bn:"উপরে"},{w:"toward",bn:"দিকে"},{w:"except",bn:"ব্যতীত"},{w:"beyond",bn:"ওপারে"},{w:"despite",bn:"সত্ত্বেও"},{w:"according",bn:"অনুসারে"},{w:"instead",bn:"পরিবর্তে"},{w:"throughout",bn:"সর্বত্র"},{w:"per",bn:"প্রতি"},{w:"via",bn:"মাধ্যমে"}
],
24: [
{w:"big",bn:"বড়"},{w:"small",bn:"ছোট"},{w:"tall",bn:"লম্বা"},{w:"short",bn:"খাটো"},{w:"long",bn:"লম্বা"},{w:"wide",bn:"চওড়া"},{w:"narrow",bn:"সরু"},{w:"thick",bn:"পুরু"},{w:"thin",bn:"পাতলা"},{w:"deep",bn:"গভীর"},
{w:"good",bn:"ভালো"},{w:"bad",bn:"খারাপ"},{w:"great",bn:"মহান"},{w:"beautiful",bn:"সুন্দর"},{w:"ugly",bn:"কুৎসিত"},{w:"strong",bn:"শক্তিশালী"},{w:"weak",bn:"দুর্বল"},{w:"fast",bn:"দ্রুত"},{w:"slow",bn:"ধীর"},{w:"hard",bn:"কঠিন"},
{w:"soft",bn:"নরম"},{w:"easy",bn:"সহজ"},{w:"difficult",bn:"কঠিন"},{w:"new",bn:"নতুন"},{w:"old",bn:"পুরাতন"},{w:"young",bn:"তরুণ"},{w:"clean",bn:"পরিষ্কার"},{w:"dirty",bn:"নোংরা"},{w:"rich",bn:"ধনী"},{w:"poor",bn:"গরীব"},
{w:"quickly",bn:"দ্রুত"},{w:"slowly",bn:"ধীরে"},{w:"carefully",bn:"সাবধানে"},{w:"easily",bn:"সহজে"},{w:"happily",bn:"সুখে"},{w:"sadly",bn:"দুঃখে"},{w:"loudly",bn:"জোরে"},{w:"quietly",bn:"চুপচাপ"},{w:"clearly",bn:"স্পষ্টভাবে"},{w:"properly",bn:"সঠিকভাবে"},
{w:"very",bn:"খুব"},{w:"really",bn:"সত্যিই"},{w:"quite",bn:"বেশ"},{w:"extremely",bn:"অত্যন্ত"},{w:"almost",bn:"প্রায়"},{w:"enough",bn:"যথেষ্ট"},{w:"too",bn:"অতিরিক্ত"},{w:"more",bn:"আরো"},{w:"most",bn:"সবচেয়ে"},{w:"less",bn:"কম"}
],
25: [
{w:"if",bn:"যদি"},{w:"when",bn:"যখন"},{w:"while",bn:"যখন"},{w:"although",bn:"যদিও"},{w:"because",bn:"কারণ"},{w:"that",bn:"যে"},{w:"which",bn:"যা"},{w:"where",bn:"যেখানে"},{w:"who",bn:"যে (ব্যক্তি)"},{w:"whom",bn:"যাকে"},
{w:"unless",bn:"যদি না"},{w:"whether",bn:"কিনা"},{w:"since",bn:"যেহেতু"},{w:"until",bn:"যতক্ষণ না"},{w:"after",bn:"পরে"},{w:"before",bn:"আগে"},{w:"as",bn:"যেমন"},{w:"than",bn:"চেয়ে"},{w:"though",bn:"যদিও"},{w:"even",bn:"এমনকি"},
{w:"condition",bn:"শর্ত"},{w:"result",bn:"ফলাফল"},{w:"cause",bn:"কারণ"},{w:"effect",bn:"প্রভাব"},{w:"reason",bn:"কারণ"},{w:"purpose",bn:"উদ্দেশ্য"},{w:"example",bn:"উদাহরণ"},{w:"fact",bn:"তথ্য"},{w:"opinion",bn:"মতামত"},{w:"problem",bn:"সমস্যা"},
{w:"solution",bn:"সমাধান"},{w:"question",bn:"প্রশ্ন"},{w:"answer",bn:"উত্তর"},{w:"agree",bn:"একমত"},{w:"disagree",bn:"দ্বিমত"},{w:"accept",bn:"গ্রহণ করা"},{w:"refuse",bn:"প্রত্যাখ্যান করা"},{w:"allow",bn:"অনুমতি দেওয়া"},{w:"prevent",bn:"প্রতিরোধ করা"},{w:"require",bn:"প্রয়োজন"},
{w:"suggest",bn:"পরামর্শ দেওয়া"},{w:"explain",bn:"ব্যাখ্যা করা"},{w:"describe",bn:"বর্ণনা করা"},{w:"compare",bn:"তুলনা করা"},{w:"choose",bn:"বেছে নেওয়া"},{w:"decide",bn:"সিদ্ধান্ত নেওয়া"},{w:"consider",bn:"বিবেচনা করা"},{w:"believe",bn:"বিশ্বাস করা"},{w:"suppose",bn:"ধরে নেওয়া"},{w:"imagine",bn:"কল্পনা করা"}
],
26: [
{w:"active",bn:"সক্রিয়"},{w:"passive",bn:"নিষ্ক্রিয়"},{w:"voice",bn:"বাচ্য"},{w:"subject",bn:"কর্তা"},{w:"object",bn:"কর্ম"},{w:"verb",bn:"ক্রিয়া"},{w:"sentence",bn:"বাক্য"},{w:"written",bn:"লিখিত"},{w:"spoken",bn:"কথিত"},{w:"done",bn:"সম্পন্ন"},
{w:"made",bn:"তৈরি"},{w:"given",bn:"দেওয়া"},{w:"taken",bn:"নেওয়া"},{w:"seen",bn:"দেখা"},{w:"known",bn:"জানা"},{w:"eaten",bn:"খাওয়া"},{w:"broken",bn:"ভাঙা"},{w:"chosen",bn:"নির্বাচিত"},{w:"driven",bn:"চালিত"},{w:"forgotten",bn:"ভুলে যাওয়া"},
{w:"taught",bn:"শেখানো"},{w:"bought",bn:"কেনা"},{w:"brought",bn:"আনা"},{w:"caught",bn:"ধরা"},{w:"thought",bn:"ভাবা"},{w:"built",bn:"নির্মিত"},{w:"sent",bn:"পাঠানো"},{w:"spent",bn:"ব্যয় করা"},{w:"lost",bn:"হারানো"},{w:"found",bn:"পাওয়া"},
{w:"told",bn:"বলা"},{w:"sold",bn:"বিক্রি"},{w:"paid",bn:"পরিশোধ"},{w:"read",bn:"পড়া"},{w:"heard",bn:"শোনা"},{w:"kept",bn:"রাখা"},{w:"left",bn:"ছেড়ে যাওয়া"},{w:"met",bn:"দেখা করা"},{w:"won",bn:"জেতা"},{w:"understood",bn:"বোঝা"},
{w:"government",bn:"সরকার"},{w:"education",bn:"শিক্ষা"},{w:"information",bn:"তথ্য"},{w:"experience",bn:"অভিজ্ঞতা"},{w:"important",bn:"গুরুত্বপূর্ণ"},{w:"different",bn:"ভিন্ন"},{w:"possible",bn:"সম্ভব"},{w:"necessary",bn:"প্রয়োজনীয়"},{w:"available",bn:"পাওয়া যায়"},{w:"special",bn:"বিশেষ"}
],
27: [
{w:"translate",bn:"অনুবাদ করা"},{w:"meaning",bn:"অর্থ"},{w:"word",bn:"শব্দ"},{w:"sentence",bn:"বাক্য"},{w:"language",bn:"ভাষা"},{w:"english",bn:"ইংরেজি"},{w:"bangla",bn:"বাংলা"},{w:"speak",bn:"বলা"},{w:"write",bn:"লেখা"},{w:"understand",bn:"বোঝা"},
{w:"morning",bn:"সকাল"},{w:"afternoon",bn:"দুপুর"},{w:"evening",bn:"সন্ধ্যা"},{w:"night",bn:"রাত"},{w:"today",bn:"আজ"},{w:"tomorrow",bn:"আগামীকাল"},{w:"yesterday",bn:"গতকাল"},{w:"now",bn:"এখন"},{w:"always",bn:"সবসময়"},{w:"never",bn:"কখনো না"},
{w:"market",bn:"বাজার"},{w:"price",bn:"দাম"},{w:"cheap",bn:"সস্তা"},{w:"expensive",bn:"দামী"},{w:"buy",bn:"কেনা"},{w:"sell",bn:"বিক্রি করা"},{w:"pay",bn:"দাম দেওয়া"},{w:"cost",bn:"খরচ"},{w:"shop",bn:"দোকান"},{w:"customer",bn:"ক্রেতা"},
{w:"hospital",bn:"হাসপাতাল"},{w:"medicine",bn:"ওষুধ"},{w:"sick",bn:"অসুস্থ"},{w:"healthy",bn:"সুস্থ"},{w:"pain",bn:"ব্যথা"},{w:"fever",bn:"জ্বর"},{w:"headache",bn:"মাথাব্যথা"},{w:"cough",bn:"কাশি"},{w:"cold",bn:"ঠান্ডা"},{w:"rest",bn:"বিশ্রাম"},
{w:"police",bn:"পুলিশ"},{w:"law",bn:"আইন"},{w:"court",bn:"আদালত"},{w:"right",bn:"অধিকার"},{w:"duty",bn:"কর্তব্য"},{w:"society",bn:"সমাজ"},{w:"culture",bn:"সংস্কৃতি"},{w:"religion",bn:"ধর্ম"},{w:"respect",bn:"সম্মান"},{w:"tradition",bn:"ঐতিহ্য"}
],
28: [
{w:"weather",bn:"আবহাওয়া"},{w:"temperature",bn:"তাপমাত্রা"},{w:"degree",bn:"ডিগ্রি"},{w:"climate",bn:"জলবায়ু"},{w:"environment",bn:"পরিবেশ"},{w:"pollution",bn:"দূষণ"},{w:"nature",bn:"প্রকৃতি"},{w:"earth",bn:"পৃথিবী"},{w:"planet",bn:"গ্রহ"},{w:"space",bn:"মহাকাশ"},
{w:"population",bn:"জনসংখ্যা"},{w:"nation",bn:"জাতি"},{w:"citizen",bn:"নাগরিক"},{w:"election",bn:"নির্বাচন"},{w:"leader",bn:"নেতা"},{w:"president",bn:"রাষ্ট্রপতি"},{w:"minister",bn:"মন্ত্রী"},{w:"parliament",bn:"সংসদ"},{w:"democracy",bn:"গণতন্ত্র"},{w:"independence",bn:"স্বাধীনতা"},
{w:"economy",bn:"অর্থনীতি"},{w:"business",bn:"ব্যবসা"},{w:"company",bn:"কোম্পানি"},{w:"factory",bn:"কারখানা"},{w:"industry",bn:"শিল্প"},{w:"product",bn:"পণ্য"},{w:"service",bn:"সেবা"},{w:"trade",bn:"বাণিজ্য"},{w:"export",bn:"রপ্তানি"},{w:"import",bn:"আমদানি"},
{w:"salary",bn:"বেতন"},{w:"income",bn:"আয়"},{w:"expense",bn:"ব্যয়"},{w:"profit",bn:"লাভ"},{w:"loss",bn:"ক্ষতি"},{w:"bank",bn:"ব্যাংক"},{w:"account",bn:"হিসাব"},{w:"loan",bn:"ঋণ"},{w:"invest",bn:"বিনিয়োগ"},{w:"tax",bn:"কর"},
{w:"opportunity",bn:"সুযোগ"},{w:"challenge",bn:"চ্যালেঞ্জ"},{w:"progress",bn:"অগ্রগতি"},{w:"development",bn:"উন্নয়ন"},{w:"growth",bn:"বৃদ্ধি"},{w:"quality",bn:"গুণমান"},{w:"standard",bn:"মান"},{w:"value",bn:"মূল্য"},{w:"benefit",bn:"সুবিধা"},{w:"advantage",bn:"সুবিধা"}
],
29: [
{w:"hello",bn:"হ্যালো"},{w:"goodbye",bn:"বিদায়"},{w:"please",bn:"দয়া করে"},{w:"thank",bn:"ধন্যবাদ"},{w:"sorry",bn:"দুঃখিত"},{w:"excuse",bn:"মাফ করবেন"},{w:"welcome",bn:"স্বাগতম"},{w:"greet",bn:"অভিবাদন"},{w:"introduce",bn:"পরিচয় করানো"},{w:"invite",bn:"আমন্ত্রণ"},
{w:"accept",bn:"গ্রহণ করা"},{w:"decline",bn:"প্রত্যাখ্যান করা"},{w:"agree",bn:"একমত"},{w:"refuse",bn:"অস্বীকার করা"},{w:"suggest",bn:"পরামর্শ"},{w:"recommend",bn:"সুপারিশ"},{w:"request",bn:"অনুরোধ"},{w:"offer",bn:"প্রস্তাব"},{w:"promise",bn:"প্রতিশ্রুতি"},{w:"confirm",bn:"নিশ্চিত করা"},
{w:"appointment",bn:"সাক্ষাৎকার"},{w:"meeting",bn:"সভা"},{w:"schedule",bn:"সময়সূচী"},{w:"available",bn:"পাওয়া যায়"},{w:"busy",bn:"ব্যস্ত"},{w:"free",bn:"ফাঁকা"},{w:"wait",bn:"অপেক্ষা"},{w:"hurry",bn:"তাড়াতাড়ি"},{w:"ready",bn:"প্রস্তুত"},{w:"prepare",bn:"প্রস্তুতি নেওয়া"},
{w:"bill",bn:"বিল"},{w:"receipt",bn:"রসিদ"},{w:"change",bn:"ভাংতি"},{w:"discount",bn:"ছাড়"},{w:"size",bn:"আকার"},{w:"color",bn:"রং"},{w:"fit",bn:"মাপ হওয়া"},{w:"exchange",bn:"বদলানো"},{w:"return",bn:"ফেরত দেওয়া"},{w:"complain",bn:"অভিযোগ করা"},
{w:"direction",bn:"দিকনির্দেশ"},{w:"address",bn:"ঠিকানা"},{w:"distance",bn:"দূরত্ব"},{w:"turn",bn:"মোড় নেওয়া"},{w:"cross",bn:"পার হওয়া"},{w:"follow",bn:"অনুসরণ করা"},{w:"reach",bn:"পৌঁছানো"},{w:"lost",bn:"হারিয়ে যাওয়া"},{w:"straight",bn:"সোজা"},{w:"opposite",bn:"বিপরীত"}
],
30: [
{w:"interview",bn:"সাক্ষাৎকার"},{w:"resume",bn:"জীবনবৃত্তান্ত"},{w:"experience",bn:"অভিজ্ঞতা"},{w:"qualification",bn:"যোগ্যতা"},{w:"skill",bn:"দক্ষতা"},{w:"position",bn:"পদ"},{w:"apply",bn:"আবেদন করা"},{w:"hire",bn:"নিয়োগ করা"},{w:"salary",bn:"বেতন"},{w:"career",bn:"পেশা"},
{w:"professional",bn:"পেশাদার"},{w:"office",bn:"অফিস"},{w:"colleague",bn:"সহকর্মী"},{w:"manager",bn:"ব্যবস্থাপক"},{w:"boss",bn:"বস"},{w:"employee",bn:"কর্মচারী"},{w:"employer",bn:"নিয়োগকর্তা"},{w:"department",bn:"বিভাগ"},{w:"project",bn:"প্রকল্প"},{w:"deadline",bn:"সময়সীমা"},
{w:"email",bn:"ইমেইল"},{w:"formal",bn:"আনুষ্ঠানিক"},{w:"informal",bn:"অনানুষ্ঠানিক"},{w:"dear",bn:"প্রিয়"},{w:"sincerely",bn:"বিনীত"},{w:"regards",bn:"শুভেচ্ছা"},{w:"subject",bn:"বিষয়"},{w:"attachment",bn:"সংযুক্তি"},{w:"respond",bn:"উত্তর দেওয়া"},{w:"forward",bn:"ফরওয়ার্ড"},
{w:"presentation",bn:"উপস্থাপনা"},{w:"audience",bn:"দর্শক"},{w:"speech",bn:"বক্তৃতা"},{w:"discuss",bn:"আলোচনা করা"},{w:"opinion",bn:"মতামত"},{w:"express",bn:"প্রকাশ করা"},{w:"communicate",bn:"যোগাযোগ করা"},{w:"negotiate",bn:"আলোচনা করা"},{w:"cooperate",bn:"সহযোগিতা করা"},{w:"organize",bn:"সংগঠিত করা"},
{w:"success",bn:"সাফল্য"},{w:"failure",bn:"ব্যর্থতা"},{w:"effort",bn:"প্রচেষ্টা"},{w:"goal",bn:"লক্ষ্য"},{w:"achieve",bn:"অর্জন করা"},{w:"improve",bn:"উন্নতি করা"},{w:"practice",bn:"অনুশীলন"},{w:"confidence",bn:"আত্মবিশ্বাস"},{w:"courage",bn:"সাহস"},{w:"graduation",bn:"স্নাতক"}
]
};

// Merge vocabulary into LESSONS
if(typeof LESSONS !== 'undefined') {
    for(const [day, vocab] of Object.entries(VOCAB_3)) {
        const lesson = LESSONS.find(l => l.day === parseInt(day));
        if(lesson) lesson.vocabulary = vocab;
    }
}
