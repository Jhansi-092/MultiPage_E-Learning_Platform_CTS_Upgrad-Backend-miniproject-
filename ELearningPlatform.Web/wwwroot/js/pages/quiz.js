document.addEventListener('DOMContentLoaded', async () => {
    requireAuth();

    // Support both query string and clean URL (/quizzes/take/{courseId}/{quizId})
    const pathParts = window.location.pathname.split('/').filter(p => p);
    const courseId = pathParts.length >= 4 ? pathParts[2] : new URLSearchParams(window.location.search).get('courseId');
    const quizId = pathParts.length >= 4 ? pathParts[3] : new URLSearchParams(window.location.search).get('quizId');

    if (!quizId) {
        window.location.href = '/Courses';
        return;
    }

    const quizTitle = document.getElementById('quiz-title');
    const timerDisplay = document.getElementById('timer-display');
    const progressText = document.getElementById('question-progress-text');
    const progressPercentText = document.getElementById('question-progress-percent');
    const progressBarFill = document.getElementById('progress-bar-fill');
    const questionNumberBadge = document.getElementById('question-number-badge');
    const questionText = document.getElementById('question-text');
    const optionsGrid = document.getElementById('options-grid');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const dotIndicators = document.getElementById('dot-indicators');

    let currentQuiz = null;
    let questions = [];
    let currentQuestionIndex = 0;
    
    // User responses: { questionId: "A"|"B"|"C"|"D" }
    let userResponses = {};

    // Timer
    let timeLeft = 10 * 60; 
    let timerInterval = null;

    try {
        // Fetch quiz info and questions in parallel
        const [quizData, rawQuestions] = await Promise.all([
            getQuizById(quizId).catch(() => null),
            getQuizQuestions(quizId).catch(() => [])
        ]);

        if (!quizData) {
            showToast("Quiz not found.", "error");
            setTimeout(() => window.history.back(), 2000);
            return;
        }

        currentQuiz = quizData;
        quizTitle.textContent = currentQuiz.title;

        // Map backend DTO {questionId, questionText, optionA, optionB, optionC, optionD}
        // into a structure the UI can render
        questions = (rawQuestions || []).map(q => ({
            questionId: q.questionId,
            text: q.questionText,
            options: [
                { key: 'A', text: q.optionA },
                { key: 'B', text: q.optionB },
                { key: 'C', text: q.optionC },
                { key: 'D', text: q.optionD }
            ]
        }));
        
        if (questions.length === 0) {
            showToast("No questions available for this quiz.", "warning");
            setTimeout(() => window.history.back(), 2000);
            return;
        }

        // Initialize responses
        questions.forEach(q => {
            userResponses[q.questionId] = null;
        });

        startTimer();
        renderQuestion();

        prevBtn.onclick = () => {
            if (currentQuestionIndex > 0) {
                currentQuestionIndex--;
                renderQuestion();
            }
        };

        nextBtn.onclick = () => {
            if (currentQuestionIndex < questions.length - 1) {
                currentQuestionIndex++;
                renderQuestion();
            } else {
                submitQuizNow();
            }
        };

    } catch (err) {
        handleError(err);
    }

    function startTimer() {
        updateTimerDisplay();
        timerInterval = setInterval(() => {
            timeLeft--;
            updateTimerDisplay();
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                submitQuizNow(true);
            }
        }, 1000);
    }

    function updateTimerDisplay() {
        const m = Math.floor(timeLeft / 60).toString().padStart(2, '0');
        const s = (timeLeft % 60).toString().padStart(2, '0');
        if (timerDisplay) timerDisplay.textContent = `${m}:${s}`;
    }

    function renderQuestion() {
        const q = questions[currentQuestionIndex];
        
        progressText.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
        const pct = Math.round(((currentQuestionIndex + 1) / questions.length) * 100);
        progressPercentText.textContent = `${pct}% Complete`;
        progressBarFill.style.width = `${pct}%`;
        progressBarFill.setAttribute('aria-valuenow', pct);

        questionNumberBadge.textContent = `Q${currentQuestionIndex + 1}`;
        questionText.textContent = q.text;

        // Render Options (A, B, C, D)
        optionsGrid.innerHTML = '';
        q.options.forEach(opt => {
            const isSelected = userResponses[q.questionId] === opt.key;

            const label = document.createElement('label');
            label.className = `d-flex align-items-center p-4 rounded-4 option-card active-scale ${isSelected ? 'selected' : ''}`;
            
            label.innerHTML = `
                <input class="d-none" name="quiz_option_${q.questionId}" type="radio" value="${opt.key}" ${isSelected ? 'checked' : ''}/>
                <div class="rounded-circle border border-2 d-flex align-items-center justify-content-center ${isSelected ? 'bg-primary' : ''}" style="width: 24px; height: 24px; border-color: ${isSelected ? 'var(--primary)' : 'var(--outline-variant)'};">
                    <div class="rounded-circle bg-white ${isSelected ? '' : 'opacity-0'} transition-opacity" style="width: 8px; height: 8px;"></div>
                </div>
                <span class="ms-3 fw-bold text-[14px] me-2" style="color: ${isSelected ? 'var(--primary)' : 'var(--outline)'};">${opt.key}.</span>
                <span class="option-text fw-medium transition-colors ${isSelected ? 'text-primary fw-semibold' : 'text-on-surface'}">${opt.text}</span>
            `;

            label.onclick = (e) => {
                e.preventDefault();
                userResponses[q.questionId] = opt.key;
                renderQuestion();
            };

            optionsGrid.appendChild(label);
        });

        // Nav state
        prevBtn.disabled = currentQuestionIndex === 0;
        prevBtn.style.opacity = currentQuestionIndex === 0 ? '0.5' : '1';

        if (currentQuestionIndex === questions.length - 1) {
            nextBtn.innerHTML = `
                <span>Submit <span class="d-none d-sm-inline">Quiz</span></span>
                <span class="material-symbols-outlined">done_all</span>
            `;
        } else {
            nextBtn.innerHTML = `
                <span>Next <span class="d-none d-sm-inline">Question</span></span>
                <span class="material-symbols-outlined">arrow_forward</span>
            `;
        }

        // Dot indicators
        if (dotIndicators) {
            dotIndicators.innerHTML = '';
            for (let i = 0; i < questions.length; i++) {
                const dot = document.createElement('div');
                if (i === currentQuestionIndex) {
                    dot.className = "rounded-circle bg-primary";
                    dot.style = "width: 12px; height: 12px; box-shadow: 0 0 0 3px rgba(53, 37, 205, 0.1);";
                } else if (i < currentQuestionIndex) {
                    dot.className = "rounded-circle";
                    dot.style = "width: 8px; height: 8px; background-color: rgba(53, 37, 205, 0.2);";
                } else {
                    dot.className = "rounded-circle bg-surface-container-highest";
                    dot.style = "width: 8px; height: 8px;";
                }
                dotIndicators.appendChild(dot);
            }
        }
    }

    async function submitQuizNow(autoSubmit = false) {
        clearInterval(timerInterval);
        
        if (autoSubmit) {
            showToast("Time's up! Submitting your answers.", "warning");
        }

        const session = getSession();
        // Build payload matching QuizSubmitDto: { userId, answers: [{ questionId, selectedAnswer }] }
        const payload = {
            userId: parseInt(session.userId) || 1,
            answers: Object.entries(userResponses).map(([qId, answer]) => ({
                questionId: parseInt(qId),
                selectedAnswer: answer || ""
            }))
        };

        try {
            const res = await submitQuiz(quizId, payload);
            const score = res.score;
            const resId = res.resultId;

            // Save duration and user answers for the result page
            const elapsedSeconds = (10 * 60) - timeLeft;
            sessionStorage.setItem('quiz_duration_seconds', elapsedSeconds.toString());
            sessionStorage.setItem('quiz_user_answers', JSON.stringify(userResponses));

            window.location.href = `/quizzes/result/${courseId}/${resId}/`;
        } catch (err) {
            handleError(err);
            showToast("Submitting failed, please try again.", "error");
        }
    }
});
