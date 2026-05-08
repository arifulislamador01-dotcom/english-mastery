// ===== App State =====
const state = {
    currentDay: 1, completedDays: [], totalScore: 0, streak: 0,
    wordsLearned: 0, lastDate: null, theme: 'dark', audioEnabled: true
};

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    setTimeout(() => {
        document.getElementById('splash-screen').classList.add('hide');
        document.getElementById('app').classList.remove('hidden');
        buildNav();
        updateProgress();
        updateDashboard();
    }, 2200);
    setupEventListeners();
});

function loadState() {
    const saved = localStorage.getItem('engmaster30_state');
    if (saved) Object.assign(state, JSON.parse(saved));
    if (state.theme === 'light') document.documentElement.setAttribute('data-theme', 'light');
}

function saveState() {
    localStorage.setItem('engmaster30_state', JSON.stringify(state));
}

// ===== Event Listeners =====
function setupEventListeners() {
    document.getElementById('start-learning-btn').addEventListener('click', () => openLesson(state.currentDay));
    document.getElementById('menu-btn').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('mobile-open');
    });
    document.getElementById('sidebar-toggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('collapsed');
    });
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    document.getElementById('audio-toggle').addEventListener('click', () => {
        state.audioEnabled = !state.audioEnabled;
        document.getElementById('audio-toggle').textContent = state.audioEnabled ? '🔊' : '🔇';
        showToast(state.audioEnabled ? 'শব্দ চালু করা হয়েছে' : 'শব্দ বন্ধ করা হয়েছে', 'info');
    });
    document.getElementById('prev-lesson').addEventListener('click', () => {
        if (state.currentDay > 1) openLesson(state.currentDay - 1);
    });
    document.getElementById('next-lesson').addEventListener('click', () => {
        if (state.currentDay < 30) openLesson(state.currentDay + 1);
    });
    document.getElementById('complete-lesson').addEventListener('click', completeCurrentLesson);

    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
        });
    });

    // Vocab search
    document.getElementById('vocab-search-input').addEventListener('input', function() {
        const q = this.value.toLowerCase();
        document.querySelectorAll('.vocab-card').forEach(card => {
            const text = card.textContent.toLowerCase();
            card.style.display = text.includes(q) ? '' : 'none';
        });
    });
}

function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme === 'light' ? 'light' : '');
    document.getElementById('theme-toggle').textContent = state.theme === 'dark' ? '🌙' : '☀️';
    saveState();
}

// ===== Navigation =====
function buildNav() {
    const phases = {1:'nav-phase-1',2:'nav-phase-2',3:'nav-phase-3',4:'nav-phase-4',5:'nav-phase-5',6:'nav-phase-6'};
    Object.values(phases).forEach(id => document.getElementById(id).innerHTML = '');

    LESSONS.forEach(lesson => {
        const li = document.createElement('li');
        const isCompleted = state.completedDays.includes(lesson.day);
        const isActive = lesson.day === state.currentDay;
        const maxDay = state.completedDays.length > 0 ? Math.max(...state.completedDays) + 1 : 1;
        const isLocked = lesson.day > maxDay && !isCompleted;

        li.className = `nav-item${isActive ? ' active' : ''}${isCompleted ? ' completed' : ''}${isLocked ? ' locked' : ''}`;
        li.innerHTML = `<span class="nav-dot"></span><span>Day ${lesson.day}: ${lesson.title}</span>`;

        if (!isLocked) li.addEventListener('click', () => openLesson(lesson.day));
        const phaseEl = document.getElementById(phases[lesson.phase]);
        if (phaseEl) phaseEl.appendChild(li);
    });
}

// ===== Progress =====
function updateProgress() {
    const total = LESSONS.length;
    const pct = Math.round((state.completedDays.length / total) * 100);
    document.getElementById('progress-percent').textContent = pct + '%';
    document.getElementById('progress-days').textContent = `${state.completedDays.length}/${total} দিন`;

    const circle = document.getElementById('progress-ring');
    if (circle) {
        const offset = 283 - (283 * pct / 100);
        circle.style.strokeDashoffset = offset;
        circle.style.stroke = pct < 30 ? '#7c4dff' : pct < 60 ? '#448aff' : pct < 90 ? '#00e5ff' : '#00e676';
    }
}

// ===== Dashboard =====
function updateDashboard() {
    document.getElementById('stat-day').textContent = `Day ${state.currentDay}`;
    document.getElementById('stat-score').textContent = state.totalScore;
    document.getElementById('stat-streak').textContent = state.streak;
    document.getElementById('stat-words').textContent = state.wordsLearned;
    const btn = document.getElementById('start-learning-btn').querySelector('span');
    btn.textContent = state.completedDays.length === 0 ? 'শুরু করুন →' : `Day ${state.currentDay} শুরু করুন →`;
}

// ===== Lesson Rendering =====
function openLesson(day) {
    state.currentDay = day;
    saveState();

    const lesson = LESSONS.find(l => l.day === day);
    if (!lesson) return;

    document.getElementById('dashboard-view').classList.remove('active-view');
    document.getElementById('lesson-view').classList.add('active-view');
    document.getElementById('lesson-badge').textContent = `Day ${day}`;
    document.getElementById('lesson-title').textContent = lesson.title;
    document.getElementById('lesson-subtitle').textContent = lesson.subtitle;
    document.getElementById('bangla-text').innerHTML = lesson.bangla;
    document.getElementById('current-day-label').textContent = `Day ${day}`;
    document.getElementById('current-phase-label').textContent = `Phase ${lesson.phase}`;

    document.getElementById('prev-lesson').disabled = day === 1;
    document.getElementById('next-lesson').disabled = day === LESSONS.length;

    // Reset tabs to first
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    document.querySelector('.tab-btn[data-tab="lesson"]').classList.add('active');
    document.getElementById('tab-lesson').classList.add('active');

    // Render lesson content
    const contentEl = document.getElementById('lesson-content');
    contentEl.innerHTML = '';

    if (lesson.letters) renderLetters(lesson.letters, contentEl);
    if (lesson.words) renderWords(lesson.words, contentEl);
    if (lesson.sentences) renderSentences(lesson.sentences, contentEl);
    if (lesson.passages) renderPassages(lesson.passages, contentEl);
    if (lesson.conversations) renderConversations(lesson.conversations, contentEl);

    // Render vocabulary
    renderVocabulary(lesson.vocabulary || []);

    // Render grammar
    renderGrammar(lesson);

    // Render translation
    renderTranslation(lesson.translations || []);

    // Render quiz
    renderQuiz(lesson.quiz || []);

    buildNav();
    document.getElementById('main-content').scrollTo(0, 0);
    document.getElementById('sidebar').classList.remove('mobile-open');
    document.getElementById('vocab-search-input').value = '';
}

function renderLetters(letters, container) {
    const h = document.createElement('h2');
    h.className = 'content-heading';
    h.textContent = '🔤 অক্ষর ও শব্দ (Letters & Sounds)';
    container.appendChild(h);

    const tip = document.createElement('div');
    tip.className = 'tip-box';
    tip.innerHTML = '<span class="tip-icon">💡</span><p>প্রতিটি কার্ডে ক্লিক করলে উচ্চারণ শুনতে পারবেন।</p>';
    container.appendChild(tip);

    const grid = document.createElement('div');
    grid.className = 'letter-grid';
    letters.forEach(letter => {
        const card = document.createElement('div');
        card.className = 'letter-card';
        card.innerHTML = `<span class="letter-big">${letter.l}</span><div class="letter-sound">Sound: ${letter.sound}</div><div class="letter-bangla">${letter.bn}</div><div class="letter-example">${letter.ex}</div>`;
        card.addEventListener('click', () => {
            speakText(letter.ex.split(',')[0].trim());
            card.classList.add('playing');
            setTimeout(() => card.classList.remove('playing'), 1000);
        });
        grid.appendChild(card);
    });
    container.appendChild(grid);
}

function renderWords(words, container) {
    const h = document.createElement('h2');
    h.className = 'content-heading';
    h.textContent = '📝 শব্দ শিখুন (Learn Words)';
    container.appendChild(h);

    const grid = document.createElement('div');
    grid.className = 'word-grid';
    words.forEach(word => {
        const card = document.createElement('div');
        card.className = 'word-card';
        card.innerHTML = `<div class="word-text">${word.w}</div><div class="word-phonetic">${word.p || ''}</div><div class="word-meaning">${word.bn}</div>`;
        card.addEventListener('click', () => speakText(word.w));
        grid.appendChild(card);
    });
    container.appendChild(grid);
}

function renderSentences(sentences, container) {
    const h = document.createElement('h2');
    h.className = 'content-heading';
    h.textContent = '📖 বাক্য পড়ুন (Read Sentences)';
    container.appendChild(h);

    const list = document.createElement('div');
    list.className = 'sentence-list';
    sentences.forEach(s => {
        const card = document.createElement('div');
        card.className = 'sentence-card';
        let partsHTML = '';
        if (s.parts) {
            partsHTML = `<div class="sentence-breakdown">${s.parts.map(p => `<span>${p}</span>`).join('')}</div>`;
        }
        card.innerHTML = `<div class="sentence-en">${s.en}</div><div class="sentence-bn">${s.bn}</div>${partsHTML}`;
        card.addEventListener('click', () => speakText(s.en));
        list.appendChild(card);
    });
    container.appendChild(list);
}

function renderPassages(passages, container) {
    const h = document.createElement('h2');
    h.className = 'content-heading';
    h.textContent = '📚 প্যাসেজ পড়ুন (Read Passages)';
    container.appendChild(h);

    passages.forEach(p => {
        const box = document.createElement('div');
        box.className = 'passage-box';
        box.innerHTML = `<p style="font-size:1.2rem;line-height:2.2;margin-bottom:20px;">${p.en}</p><div style="border-top:1px solid var(--border);padding-top:16px;"><p style="font-family:var(--font-bn);color:var(--text-secondary);line-height:2;">${p.bn}</p></div>`;
        box.addEventListener('click', () => speakText(p.en));
        container.appendChild(box);
    });
}

function renderConversations(conversations, container) {
    const h = document.createElement('h2');
    h.className = 'content-heading';
    h.textContent = '💬 কথোপকথন (Conversation)';
    container.appendChild(h);

    conversations.forEach(conv => {
        const box = document.createElement('div');
        box.className = 'conversation-box';
        if (conv.title) box.innerHTML = `<h3 style="margin-bottom:16px;color:var(--accent-3);font-family:var(--font-bn)">${conv.title}</h3>`;
        conv.lines.forEach(line => {
            const div = document.createElement('div');
            div.className = 'conv-line';
            div.innerHTML = `<span class="conv-speaker">${line.speaker}:</span><div class="conv-text"><div class="conv-en">${line.en}</div><div class="conv-bn">${line.bn}</div></div>`;
            div.addEventListener('click', () => speakText(line.en));
            box.appendChild(div);
        });
        container.appendChild(box);
    });
}

// ===== Vocabulary =====
function renderVocabulary(vocab) {
    const grid = document.getElementById('vocab-grid');
    grid.innerHTML = '';

    if (!vocab || vocab.length === 0) {
        grid.innerHTML = '<p style="font-family:var(--font-bn);color:var(--text-muted);padding:20px;">এই পাঠে আলাদা শব্দভাণ্ডার নেই।</p>';
        return;
    }

    vocab.forEach((v, i) => {
        const card = document.createElement('div');
        card.className = 'vocab-card';
        card.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center">
                <span class="vocab-word">${v.w}</span>
                <span style="color:var(--text-muted);font-size:.75rem">#${i + 1}</span>
            </div>
            <div class="vocab-meaning">${v.bn}</div>
            ${v.ex ? `<div class="vocab-example">${v.ex}</div>` : ''}
            ${v.exBn ? `<div class="vocab-example-bn">${v.exBn}</div>` : ''}
        `;
        card.addEventListener('click', () => speakText(v.w));
        grid.appendChild(card);
    });
}

// ===== Grammar =====
function renderGrammar(lesson) {
    const container = document.getElementById('grammar-content');
    const sentContainer = document.getElementById('sentences-content');
    container.innerHTML = '';
    sentContainer.innerHTML = '';

    if (lesson.grammarRules) {
        lesson.grammarRules.forEach(rule => {
            const box = document.createElement('div');
            box.className = 'grammar-box';
            let html = `<h3>${rule.title}</h3>`;
            html += `<div class="grammar-rule">${rule.explanation}</div>`;
            if (rule.formula) html += `<div class="grammar-formula">${rule.formula}</div>`;
            if (rule.examples) {
                rule.examples.forEach(ex => {
                    html += `<div class="grammar-example"><div class="en">${ex.en}</div><div class="bn">${ex.bn}</div></div>`;
                });
            }
            box.innerHTML = html;
            container.appendChild(box);
        });
    }

    if (lesson.sentenceRules) {
        const h = document.createElement('h2');
        h.className = 'content-heading';
        h.textContent = '✏️ বাক্য তৈরির নিয়ম';
        sentContainer.appendChild(h);

        lesson.sentenceRules.forEach(rule => {
            const box = document.createElement('div');
            box.className = 'grammar-box';
            let html = `<h3>${rule.title}</h3>`;
            html += `<div class="grammar-rule">${rule.explanation}</div>`;
            if (rule.formula) html += `<div class="grammar-formula">${rule.formula}</div>`;
            if (rule.examples) {
                rule.examples.forEach(ex => {
                    html += `<div class="grammar-example"><div class="en">${ex.en}</div><div class="bn">${ex.bn}</div></div>`;
                });
            }
            box.innerHTML = html;
            sentContainer.appendChild(box);
        });
    }

    if (!lesson.grammarRules && !lesson.sentenceRules) {
        container.innerHTML = '<p style="font-family:var(--font-bn);color:var(--text-muted);padding:20px;">এই পাঠের মূল content "পাঠ" ট্যাবে দেখুন।</p>';
    }
}

// ===== Translation =====
function renderTranslation(translations) {
    const container = document.getElementById('translation-content');
    container.innerHTML = '';

    if (!translations || translations.length === 0) {
        container.innerHTML = '<p style="font-family:var(--font-bn);color:var(--text-muted);padding:20px;">এই পাঠে অনুবাদ অনুশীলন নেই।</p>';
        return;
    }

    const h = document.createElement('h2');
    h.className = 'section-title';
    h.textContent = '🔄 অনুবাদ অনুশীলন';
    container.appendChild(h);

    translations.forEach((t, i) => {
        const div = document.createElement('div');
        div.className = 'translation-exercise';
        const isBnToEn = t.type === 'bn2en';
        div.innerHTML = `
            <div class="source">${i + 1}. ${isBnToEn ? '🇧🇩 বাংলা: ' + t.bn : '🇬🇧 English: ' + t.en}</div>
            <input class="translation-input" placeholder="${isBnToEn ? 'ইংরেজিতে লিখুন...' : 'বাংলায় লিখুন...'}" id="trans-input-${i}">
            <div class="translation-answer" id="trans-answer-${i}">✅ ${isBnToEn ? t.en : t.bn}</div>
            <button class="show-answer-btn" onclick="document.getElementById('trans-answer-${i}').classList.toggle('show')">উত্তর দেখুন</button>
        `;
        container.appendChild(div);
    });
}

// ===== Quiz =====
function renderQuiz(quizData) {
    const content = document.getElementById('quiz-content');
    const result = document.getElementById('quiz-result');
    result.classList.add('hidden');
    content.innerHTML = '';

    if (!quizData || quizData.length === 0) {
        content.innerHTML = '<p style="font-family:var(--font-bn);color:var(--text-muted);">এই পাঠে কুইজ নেই।</p>';
        return;
    }

    let answers = {};
    let submitted = false;

    quizData.forEach((q, i) => {
        const qDiv = document.createElement('div');
        qDiv.className = 'quiz-question';
        let optionsHTML = q.o.map((opt, j) =>
            `<div class="quiz-option" data-q="${i}" data-opt="${j}">${opt}</div>`
        ).join('');
        qDiv.innerHTML = `<div class="quiz-question-text">${i + 1}. ${q.q}</div><div class="quiz-options">${optionsHTML}</div>`;
        content.appendChild(qDiv);
    });

    content.querySelectorAll('.quiz-option').forEach(opt => {
        opt.addEventListener('click', function () {
            if (submitted) return;
            const qIdx = parseInt(this.dataset.q);
            const optIdx = parseInt(this.dataset.opt);

            document.querySelectorAll(`.quiz-option[data-q="${qIdx}"]`).forEach(o => o.classList.remove('selected'));
            this.classList.add('selected');
            answers[qIdx] = optIdx;

            if (Object.keys(answers).length === quizData.length) {
                submitted = true;
                let score = 0;
                quizData.forEach((q, i) => {
                    const opts = document.querySelectorAll(`.quiz-option[data-q="${i}"]`);
                    opts.forEach(o => {
                        const oi = parseInt(o.dataset.opt);
                        if (oi === q.a) o.classList.add('correct');
                        if (oi === answers[i] && oi !== q.a) o.classList.add('wrong');
                    });
                    if (answers[i] === q.a) score++;
                });

                const pct = Math.round((score / quizData.length) * 100);
                result.classList.remove('hidden');
                result.innerHTML = `
                    <div class="quiz-score ${pct >= 75 ? 'good' : pct >= 50 ? 'okay' : 'bad'}">${score}/${quizData.length}</div>
                    <div class="quiz-message">${pct >= 75 ? '🎉 চমৎকার! আপনি খুব ভালো করেছেন!' : pct >= 50 ? '👍 ভালো! আরেকটু অনুশীলন করুন।' : '📖 আবার পাঠটি পড়ুন এবং চেষ্টা করুন।'}</div>
                `;
                state.totalScore += score;
                saveState();
                updateDashboard();
            }
        });
    });
}

// ===== Complete Lesson =====
function completeCurrentLesson() {
    if (!state.completedDays.includes(state.currentDay)) {
        state.completedDays.push(state.currentDay);

        const lesson = LESSONS.find(l => l.day === state.currentDay);
        if (lesson && lesson.vocabulary) state.wordsLearned += lesson.vocabulary.length;

        const today = new Date().toDateString();
        if (state.lastDate) {
            const last = new Date(state.lastDate);
            const diff = Math.floor((new Date(today) - last) / 86400000);
            state.streak = diff <= 1 ? state.streak + 1 : 1;
        } else {
            state.streak = 1;
        }
        state.lastDate = today;

        saveState();
        updateProgress();
        updateDashboard();
        buildNav();

        showToast(`🎉 Day ${state.currentDay} সম্পন্ন! অভিনন্দন!`, 'success');

        if (state.currentDay < LESSONS.length) {
            setTimeout(() => {
                state.currentDay++;
                saveState();
                showToast(`পরবর্তী: Day ${state.currentDay} 🚀`, 'info');
            }, 1500);
        } else {
            showToast('🏆 আপনি সম্পূর্ণ কোর্স শেষ করেছেন!', 'success');
        }
    } else {
        showToast('এই পাঠ ইতিমধ্যে সম্পন্ন হয়েছে ✓', 'info');
    }
}

// ===== Text to Speech =====
function speakText(text) {
    if (!state.audioEnabled) return;
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US';
        u.rate = 0.8;
        u.pitch = 1;
        window.speechSynthesis.speak(u);
    }
}

// ===== Toast =====
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 3000);
}
