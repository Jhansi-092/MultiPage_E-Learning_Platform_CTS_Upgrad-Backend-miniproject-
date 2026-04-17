document.addEventListener('DOMContentLoaded', async () => {
    requireAuth();

    // DOM Elements
    const cardName = document.getElementById('card-name');
    const statCourses = document.getElementById('stat-courses');
    const statQuizzes = document.getElementById('stat-quizzes');
    const statAvgScore = document.getElementById('stat-avg-score');

    const profileName = document.getElementById('profile-name');
    const profileEmail = document.getElementById('profile-email');
    const profileBio = document.getElementById('profile-bio');
    const btnSaveProfile = document.getElementById('btn-save-profile');

    // Tabs
    const tabPersonal = document.getElementById('tab-personal');
    const tabPassword = document.getElementById('tab-password');
    const tabPreferences = document.getElementById('tab-preferences');

    // Sections
    const sectionPersonal = document.getElementById('section-personal');
    const sectionPassword = document.getElementById('section-password');
    const sectionPreferences = document.getElementById('section-preferences');

    // Initial Load
    try {
        await loadProfile();
    } catch (err) {
        handleError(err);
    }

    // Tab Switching Logic
    const tabs = [
        { btn: tabPersonal, sec: sectionPersonal },
        { btn: tabPassword, sec: sectionPassword },
        { btn: tabPreferences, sec: sectionPreferences }
    ];

    tabs.forEach(tabObj => {
        if (!tabObj.btn) return;
        tabObj.btn.addEventListener('click', (e) => {
            e.preventDefault();
            tabs.forEach(t => {
                t.sec.classList.add('d-none');
                t.btn.classList.remove('fw-bold', 'text-primary');
                t.btn.classList.add('fw-medium', 'text-on-surface-variant');
                t.btn.style.borderBottom = 'none';
            });

            tabObj.sec.classList.remove('d-none');
            tabObj.btn.classList.remove('fw-medium', 'text-on-surface-variant');
            tabObj.btn.classList.add('fw-bold', 'text-primary');
            tabObj.btn.style.borderBottom = '2px solid var(--primary)';
        });
    });

    // Save Profile
    if (btnSaveProfile) {
        btnSaveProfile.addEventListener('click', async (e) => {
            e.preventDefault();
            
            const session = getSession();
            const payload = {
                fullName: profileName.value.trim(),
                email: profileEmail.value.trim()
            };

            if (!payload.fullName || !payload.email) {
                showToast('Name and Email are required', 'error');
                return;
            }

            try {
                await updateUser(session.userId, payload);

                // Update local state
                cardName.textContent = payload.fullName;
                localStorage.setItem('elearn_user_name', payload.fullName);
                
                // Save bio locally (no backend field for it)
                localStorage.setItem('elearn_user_bio', profileBio.value.trim());

                showToast('Profile updated successfully!', 'success');
            } catch (err) {
                handleError(err);
                showToast('Failed to update profile.', 'error');
            }
        });
    }

    async function loadProfile() {
        const session = getSession();
        if (!session) return;

        // Fetch real user data, courses, and results in parallel
        const [user, courses, results] = await Promise.all([
            getUserById(session.userId).catch(() => null),
            getCourses().catch(() => []),
            getUserResults(session.userId).catch(() => [])
        ]);

        // User info
        const userName = user?.fullName || session.fullName || 'User';
        const userEmail = user?.email || session.email || '';
        const createdAt = user?.createdAt ? formatDate(user.createdAt) : 'Recently';
        const savedBio = localStorage.getItem('elearn_user_bio') || '';

        // Populate user card
        if (cardName) cardName.textContent = userName;
        if (profileName) profileName.value = userName;
        if (profileEmail) profileEmail.value = userEmail;
        if (profileBio) profileBio.value = savedBio;

        // Update avatar initials
        const avatarEl = document.querySelector('.rounded-circle.overflow-hidden img');
        if (avatarEl) {
            const words = userName.trim().split(' ');
            let initials = words.length >= 2 ? words[0][0] + words[1][0] : words[0].substring(0, 2);
            initials = initials.toUpperCase();

            const parent = avatarEl.parentElement;
            parent.innerHTML = `<div class="w-100 h-100 d-flex align-items-center justify-content-center fw-bold text-primary" 
                style="background-color: var(--primary-fixed); font-size: 1.5rem;">${initials}</div>`;
        }

        // Update "Joined" text
        const joinedEl = document.querySelector('.text-on-surface-variant.mt-2');
        if (joinedEl) joinedEl.textContent = `Joined ${createdAt}`;

        // Calculate stats from real data
        const totalCourses = (courses || []).length;
        const totalQuizAttempts = (results || []).length;
        let avgScore = 0;
        if (totalQuizAttempts > 0) {
            const totalScore = results.reduce((sum, r) => sum + (r.score || 0), 0);
            avgScore = Math.round(totalScore / totalQuizAttempts);
        }

        if (statCourses) statCourses.textContent = totalCourses;
        if (statQuizzes) statQuizzes.textContent = totalQuizAttempts;
        if (statAvgScore) statAvgScore.textContent = totalQuizAttempts > 0 ? `${avgScore}%` : '—';

        // Update academic goal progress bar based on real data
        const progressBar = document.querySelector('.progress-bar.bg-white');
        const progressText = document.querySelector('.opacity-75.mb-0');
        if (progressBar && progressText && totalCourses > 0) {
            // Calculate a simple progress: quizzes attempted vs total courses available
            const progressPct = Math.min(100, Math.round((totalQuizAttempts / Math.max(1, totalCourses)) * 100));
            progressBar.style.width = `${progressPct}%`;
            progressBar.setAttribute('aria-valuenow', progressPct);
            progressText.textContent = `${progressPct}% of your path completed`;
        }

        // Update Recent Quiz Attempts
        const recentAttemptsList = document.getElementById('recent-attempts-list');
        if (recentAttemptsList) {
            if (results && results.length > 0) {
                recentAttemptsList.innerHTML = '';
                // Sort by date desc and take top 5
                const sortedResults = [...results].sort((a, b) => new Date(b.attemptDate) - new Date(a.attemptDate)).slice(0, 5);
                
                sortedResults.forEach(res => {
                    const isPass = (res.score || 0) >= 50;
                    const badgeClass = isPass ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger';
                    
                    recentAttemptsList.innerHTML += `
                        <div class="d-flex align-items-center justify-content-between p-2 rounded-lg hover-bg-surface transition-colors">
                            <div class="d-flex flex-column">
                                <span class="text-[13px] fw-bold text-on-surface mb-0">${res.courseTitle || 'Quiz'}</span>
                                <span class="text-[10px] text-on-surface-variant">${formatDate(res.attemptDate)}</span>
                            </div>
                            <span class="badge ${badgeClass} rounded-pill text-[10px] fw-bold px-2 py-1">${res.score}%</span>
                        </div>
                    `;
                });
            } else {
                recentAttemptsList.innerHTML = '<div class="text-center py-3 text-on-surface-variant text-[12px]">No quiz attempts yet.</div>';
            }
        }
    }
});
