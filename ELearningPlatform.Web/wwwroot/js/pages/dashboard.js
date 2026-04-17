document.addEventListener('DOMContentLoaded', async () => {
    requireAuth();

    const enrollableCountEl = document.getElementById('stat-enrollable-count');
    const continueLearningList = document.getElementById('continue-learning-list');

    try {
        // Fetch all courses
        const allCourses = await getCourses() || [];
        
        // Identify enrolled courses from localStorage
        const enrolledCourses = allCourses.filter(course => {
            return localStorage.getItem(`enrolled_${course.courseId}`) === 'true';
        });

        const nonEnrolledCourses = allCourses.filter(course => {
            return localStorage.getItem(`enrolled_${course.courseId}`) !== 'true';
        });

        // 1. Update "To Enroll" count
        if (enrollableCountEl) {
            enrollableCountEl.textContent = nonEnrolledCourses.length;
        }

        // 2. Update "Continue Learning" list
        if (continueLearningList) {
            if (enrolledCourses.length === 0) {
                continueLearningList.innerHTML = `
                    <div class="text-center py-5 bg-surface-container-lowest rounded-2xl border border-outline-variant-10">
                        <span class="material-symbols-outlined text-outline mb-2" style="font-size: 48px;">school</span>
                        <p class="text-on-surface-variant mb-3">You haven't enrolled in any courses yet.</p>
                        <a href="/Courses" class="btn btn-primary rounded-xl px-4 py-2 fw-bold">Explore Courses</a>
                    </div>
                `;
            } else {
                continueLearningList.innerHTML = '';
                // Limit to 4 for dashboard
                const displayCourses = enrolledCourses.slice(0, 4);
                
                for (const course of displayCourses) {
                    // Fetch lessons for this course to calculate progress
                    const lessons = await getLessonsByCourse(course.courseId).catch(() => []);
                    const completedLessons = lessons.filter(l => localStorage.getItem(`completed_lesson_${l.lessonId}`) === 'true');
                    const progress = lessons.length > 0 ? Math.round((completedLessons.length / lessons.length) * 100) : 0;

                    continueLearningList.innerHTML += `
                        <a href="/courses/detail/${course.courseId}/" class="text-decoration-none text-on-surface">
                            <div class="bg-surface-container-lowest p-3 rounded-2xl border border-outline-variant-10 d-flex gap-3 hover-scale transition-all bg-surface-bright-hover" style="cursor: pointer;">
                                <div class="rounded-xl overflow-hidden flex-shrink-0" style="width: 96px; height: 96px; background: var(--primary); display:flex; align-items:center; justify-content:center; color:white;">
                                    <span class="material-symbols-outlined" style="font-size: 32px;">school</span>
                                </div>
                                <div class="d-flex flex-column justify-content-center w-100">
                                    <h3 class="fw-bold mb-1" style="font-size: 16px;">${course.title}</h3>
                                    <p class="text-[12px] text-outline mb-3">By ${course.creatorName || 'Instructor'}</p>
                                    <div class="progress" style="height: 8px;">
                                        <div class="progress-bar bg-primary rounded-pill" role="progressbar" style="width: ${progress}%;" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                    <p class="text-[10px] fw-bold text-outline mt-2 text-uppercase tracking-widest mb-0">${progress}% COMPLETED</p>
                                </div>
                            </div>
                        </a>
                    `;
                }
            }
        }
    } catch (err) {
        handleError(err);
    }
});
