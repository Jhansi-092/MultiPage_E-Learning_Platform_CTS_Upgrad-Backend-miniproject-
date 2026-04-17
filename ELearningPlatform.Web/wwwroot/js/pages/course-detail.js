let loadedLessons = [];
let globalCourseId = null;

document.addEventListener('DOMContentLoaded', async () => {
    requireAuth();

    // Support both /Courses/Detail?id=1 and clean URL /courses/detail/1/
    const pathParts = window.location.pathname.split('/').filter(p => p);
    const courseId = pathParts.length >= 3 ? pathParts[2] : new URLSearchParams(window.location.search).get('id');

    if (!courseId) {
        window.location.href = '/courses/';
        return;
    }
    globalCourseId = courseId;

    const titleEl = document.getElementById('course-title');
    const descEl = document.getElementById('course-description');
    const lessonCountEl = document.getElementById('lesson-count');
    const quizCountEl = document.getElementById('quiz-count');
    const lessonsAccordion = document.getElementById('lessons-accordion');
    const quizzesList = document.getElementById('quizzes-list');
    const enrollBtn = document.getElementById('enroll-btn');
    const progressContainer = document.getElementById('progress-container');

    try {
        const [course, lessons, quizzes] = await Promise.all([
            getCourseById(courseId).catch(() => null),
            getLessonsByCourse(courseId).catch(() => []),
            getQuizzesByCourse(courseId).catch(() => [])
        ]);

        if (!course) {
            showToast("Course not found.", "error");
            setTimeout(() => { window.location.href = '/courses/'; }, 2000);
            return;
        }

        loadedLessons = lessons;

        // Hero Info
        if (titleEl) titleEl.textContent = course.title;
        if (descEl) descEl.textContent = course.description;
        if (lessonCountEl) lessonCountEl.textContent = lessons.length;
        if (quizCountEl) quizCountEl.textContent = quizzes.length;

        // Render Lessons Curriculum
        renderLessonsUI();

        // Render Quizzes
        if (quizzesList) {
            if (quizzes.length > 0) {
                quizzesList.innerHTML = '';
                quizzes.forEach((quiz) => {
                    quizzesList.innerHTML += `
                        <div class="bg-surface-container-lowest rounded-xl border border-outline-variant-10 overflow-hidden d-flex flex-column flex-sm-row align-items-sm-center justify-content-between p-4 gap-3">
                            <div class="d-flex align-items-center gap-3">
                                <div class="bg-surface-container-high rounded-circle d-flex align-items-center justify-content-center text-outline" style="width: 40px; height: 40px;">
                                    <span class="material-symbols-outlined">quiz</span>
                                </div>
                                <div>
                                    <h3 class="fw-bold text-[16px] m-0">${quiz.title}</h3>
                                    <p class="text-on-surface-variant text-[12px] m-0 mt-1">${quiz.questionCount || 0} questions</p>
                                </div>
                            </div>
                            <button class="btn btn-outline-primary rounded-xl fw-bold px-4 py-2 flex-shrink-0" onclick="window.location.href='/quizzes/take/${courseId}/${quiz.quizId}/'">Take Quiz</button>
                        </div>
                    `;
                });
            } else {
                quizzesList.innerHTML = `<p class="text-on-surface-variant">No assessments available yet.</p>`;
            }
        }

        // Enrollment & Initial Progress Update
        updateProgressUI();

        if (enrollBtn) {
            enrollBtn.onclick = () => {
                localStorage.setItem(`enrolled_${courseId}`, 'true');
                updateProgressUI();
                renderLessonsUI();
                showToast("Successfully enrolled!", "success");
            };
        }

    } catch (err) {
        handleError(err);
    }
});

function renderLessonsUI() {
    const lessonsAccordion = document.getElementById('lessons-accordion');
    if (!lessonsAccordion) return;

    const enrolledKey = `enrolled_${globalCourseId}`;
    const isEnrolled = localStorage.getItem(enrolledKey) === 'true';

    lessonsAccordion.innerHTML = '';
        loadedLessons.forEach((lesson, index) => {
            const numberStr = (index + 1).toString().padStart(2, '0');
            const isCompleted = localStorage.getItem(`completed_lesson_${lesson.lessonId}`) === 'true';
            const icon = isCompleted ? 'check_circle' : 'play_circle';
            const iconColor = isCompleted ? 'text-success' : 'text-primary';
            
            const completeBtnHtml = isEnrolled ? `
                <button class="btn btn-sm ${isCompleted ? 'btn-success' : 'btn-outline-secondary'} rounded-pill px-3 py-1 text-[11px] fw-bold" 
                        id="comp-btn-${lesson.lessonId}"
                        onclick="event.stopPropagation(); toggleLessonComplete('${lesson.lessonId}', '${globalCourseId}')">
                    ${isCompleted ? 'Completed' : 'Complete'}
                </button>
            ` : '';

            lessonsAccordion.innerHTML += `
                <div class="bg-surface-container-lowest rounded-xl border border-outline-variant-10 overflow-hidden" onclick="window.location.href='/lessons/view/${globalCourseId}/${lesson.lessonId}/'" style="cursor: pointer;">
                    <div class="px-4 py-3 d-flex align-items-center justify-content-between transition-colors" onmouseover="this.style.backgroundColor='var(--surface-bright)';" onmouseout="this.style.backgroundColor='transparent';">
                        <div class="d-flex align-items-center gap-3">
                            <div id="icon-bg-${lesson.lessonId}" class="rounded-circle d-flex align-items-center justify-content-center ${iconColor} fw-bold text-[12px]" style="width: 32px; height: 32px; background-color: rgba(53,37,205,0.1);">${numberStr}</div>
                            <h3 class="fw-medium text-[14px] m-0">${lesson.title}</h3>
                        </div>
                        <div class="d-flex align-items-center gap-3">
                            ${completeBtnHtml}
                            <span id="icon-main-${lesson.lessonId}" class="material-symbols-outlined ${iconColor}">${icon}</span>
                        </div>
                    </div>
                </div>
            `;
        });
}

function updateProgressUI() {
    const enrollKey = `enrolled_${globalCourseId}`;
    const isEnrolled = localStorage.getItem(enrollKey) === 'true';
    const progressContainer = document.getElementById('progress-container');
    const enrollBtn = document.getElementById('enroll-btn');

    if (isEnrolled) {
        const completedLessons = loadedLessons.filter(l => localStorage.getItem(`completed_lesson_${l.lessonId}`) === 'true');
        const progressPercent = loadedLessons.length > 0 ? Math.round((completedLessons.length / loadedLessons.length) * 100) : 0;
        
        const progressBarFill = document.getElementById('progress-bar-fill');
        const progressPercentageEl = document.getElementById('progress-percentage');
        
        if (progressBarFill) progressBarFill.style.width = `${progressPercent}%`;
        if (progressPercentageEl) progressPercentageEl.textContent = `${progressPercent}%`;

        if (progressContainer) progressContainer.style.display = 'block';
        if (enrollBtn) {
            enrollBtn.textContent = 'Continue Learning';
            enrollBtn.onclick = () => {
                const firstIncomplete = loadedLessons.find(l => localStorage.getItem(`completed_lesson_${l.lessonId}`) !== 'true') || loadedLessons[0];
                if (loadedLessons.length > 0) {
                    window.location.href = `/lessons/view/${globalCourseId}/${firstIncomplete.lessonId}/`;
                } else {
                    showToast("No lessons available to start.", "warning");
                }
            };
        }
    } else {
        if (progressContainer) progressContainer.style.display = 'none';
        if (enrollBtn) enrollBtn.textContent = 'Enroll Now';
    }
}

function toggleLessonComplete(lessonId, courseId) {
    const key = `completed_lesson_${lessonId}`;
    const isNowCompleted = localStorage.getItem(key) !== 'true';

    if (!isNowCompleted) {
        localStorage.removeItem(key);
    } else {
        localStorage.setItem(key, 'true');
        // Implicitly enroll if marking as complete
        localStorage.setItem(`enrolled_${courseId}`, 'true');
    }

    // Update UI without Refresh
    updateProgressUI();
    
    // Update the specific lesson elements in the list if they exist
    const btn = document.getElementById(`comp-btn-${lessonId}`);
    const iconBg = document.getElementById(`icon-bg-${lessonId}`);
    const iconMain = document.getElementById(`icon-main-${lessonId}`);

    if (btn) {
        btn.textContent = isNowCompleted ? 'Completed' : 'Complete';
        btn.className = `btn btn-sm ${isNowCompleted ? 'btn-success' : 'btn-outline-secondary'} rounded-pill px-3 py-1 text-[11px] fw-bold`;
    }
    if (iconBg) {
        iconBg.classList.remove('text-primary', 'text-success');
        iconBg.classList.add(isNowCompleted ? 'text-success' : 'text-primary');
    }
    if (iconMain) {
        iconMain.textContent = isNowCompleted ? 'check_circle' : 'play_circle';
        iconMain.classList.remove('text-primary', 'text-success');
        iconMain.classList.add(isNowCompleted ? 'text-success' : 'text-primary');
    }

    if (isNowCompleted) showToast("Lesson marked as complete!", "success");
}
