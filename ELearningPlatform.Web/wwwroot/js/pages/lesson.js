document.addEventListener('DOMContentLoaded', async () => {
    requireAuth();

    // Support both query string and clean URL (/lessons/view/{courseId}/{lessonId})
    const pathParts = window.location.pathname.split('/').filter(p => p);
    const courseId = pathParts.length >= 4 ? pathParts[2] : new URLSearchParams(window.location.search).get('courseId');
    const lessonId = pathParts.length >= 4 ? pathParts[3] : new URLSearchParams(window.location.search).get('lessonId');

    if (!lessonId || !courseId) {
        window.location.href = '/Courses';
        return;
    }

    const breadcrumbCourseTitle = document.getElementById('breadcrumb-course-title');
    const breadcrumbLessonTitle = document.getElementById('breadcrumb-lesson-title');
    const markCompleteBtn = document.getElementById('mark-complete-btn');
    const lessonTitleEl = document.getElementById('lesson-title');
    const lessonModuleText = document.getElementById('lesson-module-text');
    const lessonContentContainer = document.getElementById('lesson-content-container');
    const prevLessonBtn = document.getElementById('prev-lesson-btn');
    const nextLessonBtn = document.getElementById('next-lesson-btn');
    const courseLessonsList = document.getElementById('course-lessons-list');
    const courseProgress = document.getElementById('course-progress');
    const quizBtnContainer = document.getElementById('quiz-btn-container');
    const takeQuizBtn = document.getElementById('take-quiz-btn');

    let currentCourse = null;
    let allLessons = [];
    let currentLessonInfo = null;
    let currentIndex = -1;
    let firstQuiz = null;

    try {
        const [course, lessons, lesson, quizzes] = await Promise.all([
            getCourseById(courseId).catch(() => null),
            getLessonsByCourse(courseId).catch(() => []),
            getLessonById(lessonId).catch(() => null),
            getQuizzesByCourse(courseId).catch(() => [])
        ]);

        if (!course || !lessons.length || !lesson) {
            showToast("Failed to load lesson details.", "error");
            return;
        }

        currentCourse = course;
        allLessons = lessons;
        currentLessonInfo = lesson;
        currentIndex = lessons.findIndex(l => l.lessonId == lessonId);
        if (quizzes.length > 0) {
            firstQuiz = quizzes[0];
        }

        // Setup Breadcrumbs
        breadcrumbCourseTitle.textContent = course.title;
        breadcrumbCourseTitle.onclick = () => window.location.href = `/courses/detail/${courseId}/`;
        breadcrumbLessonTitle.textContent = lesson.title;

        // Populate Main Content
        lessonTitleEl.textContent = lesson.title;
        lessonModuleText.textContent = `Module ${(currentIndex + 1).toString().padStart(2, '0')}`;
        
        let contentHtml = lesson.content || '<p>Content coming soon</p>';
        lessonContentContainer.innerHTML = contentHtml;

        // Show completion button
        if (markCompleteBtn) markCompleteBtn.style.display = 'flex';

        // Render Sidebar List
        renderSidebarList();

        // Check Completion
        checkCompletionState();

        // Prev/Next Logic
        if (currentIndex > 0) {
            prevLessonBtn.style.display = 'flex';
            prevLessonBtn.onclick = () => {
                window.location.href = `/lessons/view/${courseId}/${allLessons[currentIndex - 1].lessonId}/`;
            };
        } else {
            prevLessonBtn.style.display = 'none';
        }

        if (currentIndex < allLessons.length - 1) {
            nextLessonBtn.style.display = 'flex';
            nextLessonBtn.onclick = () => {
                window.location.href = `/lessons/view/${courseId}/${allLessons[currentIndex + 1].lessonId}/`;
            };
            quizBtnContainer.style.display = 'none';
        } else {
            nextLessonBtn.style.display = 'none';
            if (firstQuiz) {
                quizBtnContainer.style.display = 'block';
                takeQuizBtn.onclick = () => {
                    window.location.href = `/quizzes/take/${courseId}/${firstQuiz.quizId}/`;
                };
            }
        }

        // Mark complete listener
        markCompleteBtn.onclick = () => {
            const enrollKey = `enrolled_${courseId}`;
            if (!localStorage.getItem(enrollKey)) {
                localStorage.setItem(enrollKey, 'true'); // Implicit course enrollment if completing lessons directly
            }

            const isDone = isLessonCompleted(lessonId);
            if (isDone) {
                localStorage.removeItem(`completed_lesson_${lessonId}`);
            } else {
                localStorage.setItem(`completed_lesson_${lessonId}`, 'true');
                showToast("Lesson completed!", "success");
            }
            checkCompletionState();
            renderSidebarList();
        };

    } catch (err) {
        handleError(err);
    }

    function isLessonCompleted(id) {
        return localStorage.getItem(`completed_lesson_${id}`) === 'true';
    }

    function checkCompletionState() {
        if (isLessonCompleted(lessonId)) {
            markCompleteBtn.innerHTML = '<span class="material-symbols-outlined">check_circle</span> Completed';
            markCompleteBtn.className = "btn btn-success px-4 py-2 rounded-lg fw-semibold text-[14px] shadow-sm d-flex align-items-center gap-2";
        } else {
            markCompleteBtn.innerHTML = 'Mark as Complete';
            markCompleteBtn.className = "btn-gradient px-4 py-2 rounded-lg fw-semibold text-[14px] shadow-sm active-scale transition-all";
        }
    }

    function renderSidebarList() {
        courseLessonsList.innerHTML = '';
        let completedCount = 0;

        allLessons.forEach((l, idx) => {
            const completed = isLessonCompleted(l.lessonId);
            if (completed) completedCount++;

            const active = (l.lessonId == lessonId);
            
            let bgStyle = "cursor-pointer transition-colors";
            let onhover = "onmouseover=\"this.style.backgroundColor='var(--surface-bright)';\" onmouseout=\"this.style.backgroundColor='transparent';\"";
            let contentLeft = '';
            let borderStyle = '';

            if (active) {
                bgStyle = "bg-primary-fixed";
                onhover = "";
                borderStyle = "border-right: 4px solid var(--primary);";
                contentLeft = `
                    <div class="rounded-circle d-flex align-items-center justify-content-center text-primary" style="width: 32px; height: 32px; background-color: rgba(53,37,205,0.1);">
                        <span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;">play_circle</span>
                    </div>
                `;
            } else if (completed) {
                contentLeft = `
                    <div class="rounded-circle d-flex align-items-center justify-content-center" style="width: 32px; height: 32px; background-color: #dcfce7; color: #16a34a;">
                        <span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;">check</span>
                    </div>
                `;
            } else {
                contentLeft = `
                    <div class="rounded-circle bg-surface-container-high d-flex align-items-center justify-content-center text-outline" style="width: 32px; height: 32px;">
                        <span class="material-symbols-outlined text-[14px]">lock</span>
                    </div>
                `;
            }

            let textClassTitle = active ? "text-primary fw-bold" : "text-on-surface-variant fw-medium";
            let textClassTime = active ? "text-primary-container" : "text-outline";

            courseLessonsList.innerHTML += `
                <div class="p-3 d-flex align-items-center gap-3 ${bgStyle}" style="${borderStyle}" ${onhover} onclick="window.location.href='/lessons/view/${courseId}/${l.lessonId}/'">
                    ${contentLeft}
                    <div class="flex-grow-1">
                        <p class="text-[14px] ${textClassTitle} mb-0">${l.title}</p>
                        <p class="text-[10px] ${textClassTime} fw-medium mb-0">Module ${idx+1}</p>
                    </div>
                </div>
            `;
        });

        const progressPercent = Math.round((completedCount / allLessons.length) * 100);
        courseProgress.textContent = `${progressPercent}% Complete`;
    }
});
