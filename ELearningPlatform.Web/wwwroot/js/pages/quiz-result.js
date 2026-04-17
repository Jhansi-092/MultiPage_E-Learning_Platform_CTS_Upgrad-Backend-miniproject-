document.addEventListener('DOMContentLoaded', async () => {
    requireAuth();

    // Support both query string and clean URL (/quizzes/result/{courseId}/{resultId})
    const pathParts = window.location.pathname.split('/').filter(p => p);
    const courseId = pathParts.length >= 4 ? pathParts[2] : new URLSearchParams(window.location.search).get('courseId');
    const resultId = pathParts.length >= 4 ? pathParts[3] : new URLSearchParams(window.location.search).get('resultId');

    const scoreCircleProgress = document.getElementById('score-circle-progress');
    const scoreTextPercent = document.getElementById('score-text-percent');
    const moduleName = document.getElementById('quiz-module-name');
    const statCorrect = document.getElementById('stat-correct-answers');
    const statDuration = document.getElementById('stat-duration');
    const statPoints = document.getElementById('stat-points');
    const reviewList = document.getElementById('review-list');
    const btnBackCourse = document.getElementById('btn-back-course');

    if (!resultId) {
        window.location.href = '/dashboard/';
        return;
    }

    try {
        // Fetch the real result from the API
        const result = await getResultById(resultId);
        if (!result) {
            showToast("Result not found.", "error");
            return;
        }

        // Fetch quiz questions for detailed review
        const questions = await getQuizQuestions(result.quizId).catch(() => []);
        const totalQuestions = questions.length || 1;

        // Calculate correct count from score percentage
        const scorePercent = result.score;
        const correctCount = Math.round((scorePercent / 100) * totalQuestions);

        // Get duration from sessionStorage (saved during quiz submission)
        const savedDuration = sessionStorage.getItem('quiz_duration_seconds');
        let durationStr = '—';
        if (savedDuration) {
            const secs = parseInt(savedDuration);
            const mins = Math.floor(secs / 60);
            const remSecs = secs % 60;
            durationStr = `${mins}m ${remSecs}s`;
            sessionStorage.removeItem('quiz_duration_seconds');
        }

        // Get saved user answers from sessionStorage
        let userAnswers = {};
        const savedAnswers = sessionStorage.getItem('quiz_user_answers');
        if (savedAnswers) {
            try { userAnswers = JSON.parse(savedAnswers); } catch(e) {}
            sessionStorage.removeItem('quiz_user_answers');
        }

        // Populate stats
        moduleName.textContent = result.quizTitle || 'Assessment';
        statCorrect.textContent = `${correctCount}/${totalQuestions}`;
        statDuration.textContent = durationStr;
        statPoints.textContent = `${scorePercent} pts`;

        // Animate SVG Circle
        const maxOffset = 552.92;
        const targetOffset = maxOffset - (maxOffset * (scorePercent / 100));
        
        setTimeout(() => {
            scoreCircleProgress.style.strokeDashoffset = targetOffset;
            
            let currentNum = 0;
            const inc = scorePercent / 50; 
            const interval = setInterval(() => {
                currentNum += inc;
                if (currentNum >= scorePercent) {
                    currentNum = scorePercent;
                    clearInterval(interval);
                }
                scoreTextPercent.textContent = Math.round(currentNum) + '%';
            }, 30);
        }, 100);

        // Populate detailed review
        reviewList.innerHTML = '';
        if (questions.length > 0) {
            questions.forEach(q => {
                const userAnswer = userAnswers[q.questionId] || '—';
                const correctAnswer = q.correctAnswer || '—';
                const isCorrect = userAnswer.toUpperCase() === correctAnswer?.toUpperCase();

                // Map answer key to text
                const answerMap = { A: q.optionA, B: q.optionB, C: q.optionC, D: q.optionD };
                const userAnswerText = answerMap[userAnswer.toUpperCase()] || userAnswer;
                const correctAnswerText = answerMap[correctAnswer?.toUpperCase()] || correctAnswer;

                if (isCorrect) {
                    reviewList.innerHTML += `
                    <div class="bg-surface-container-lowest rounded-xl p-4 ghost-border">
                        <div class="d-flex gap-3">
                            <div class="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 mt-1" style="width: 24px; height: 24px; background-color: rgba(5, 150, 105, 0.1); color: var(--success);">
                                <span class="material-symbols-outlined text-[16px]">check</span>
                            </div>
                            <div class="flex-grow-1">
                                <p class="fw-semibold text-on-surface mb-2">${q.questionText}</p>
                                <div class="d-flex gap-2 text-[14px] px-3 py-2 rounded bg-success bg-opacity-10" style="color: var(--success);">
                                    <span class="fw-medium">Your answer:</span>
                                    <span>${userAnswer}. ${userAnswerText}</span>
                                </div>
                            </div>
                        </div>
                    </div>`;
                } else {
                    reviewList.innerHTML += `
                    <div class="bg-surface-container-lowest rounded-xl p-4 ghost-border">
                        <div class="d-flex gap-3">
                            <div class="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 mt-1 bg-error-container text-error" style="width: 24px; height: 24px;">
                                <span class="material-symbols-outlined text-[16px]">close</span>
                            </div>
                            <div class="flex-grow-1">
                                <p class="fw-semibold text-on-surface mb-2">${q.questionText}</p>
                                <div class="d-flex flex-column gap-2">
                                    <div class="d-flex gap-2 text-[14px] px-3 py-2 rounded bg-error-container bg-opacity-50 text-error text-decoration-line-through">
                                        <span class="fw-medium">Your answer:</span>
                                        <span>${userAnswer}. ${userAnswerText}</span>
                                    </div>
                                    <div class="d-flex gap-2 text-[14px] px-3 py-2 rounded bg-success bg-opacity-10" style="color: var(--success);">
                                        <span class="fw-medium">Correct:</span>
                                        <span>${correctAnswer}. ${correctAnswerText}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>`;
                }
            });
        } else {
            reviewList.innerHTML = '<p class="text-on-surface-variant">Detailed review is not available.</p>';
        }

        // Back button
        if (btnBackCourse) {
            btnBackCourse.href = courseId ? `/courses/detail/${courseId}/` : '/courses/';
        }

    } catch (err) {
        handleError(err);
    }
});
