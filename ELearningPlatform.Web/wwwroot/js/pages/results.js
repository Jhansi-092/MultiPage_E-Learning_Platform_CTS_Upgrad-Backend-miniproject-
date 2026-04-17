document.addEventListener('DOMContentLoaded', async () => {
    requireAuth();

    // Stats
    const statTotalAttempts = document.getElementById('stat-total-attempts');
    const statAvgScore = document.getElementById('stat-avg-score');
    const statBestScore = document.getElementById('stat-best-score');
    const statTotalPoints = document.getElementById('stat-total-points');

    // Chart
    const trendChartContainer = document.getElementById('trend-chart-container');

    // Table
    const tableBody = document.getElementById('results-table-body');
    const tablePaginationInfo = document.getElementById('table-pagination-info');

    // Filters
    const searchInput = document.getElementById('search-quizzes');
    const filterTime = document.getElementById('filter-time');
    const filterCourse = document.getElementById('filter-course');
    const btnApplyFilters = document.getElementById('btn-apply-filters');

    let allResults = [];
    let filteredResults = [];

    // Real API Fetch
    async function loadHistory() {
        try {
            const session = getSession();
            const rawResults = await getUserResults(session.userId) || [];
            
            allResults = rawResults.map(r => ({
                id: r.resultId,
                courseId: r.courseId,
                quizTitle: r.quizTitle || "Quiz",
                quizType: "Assessment",
                courseName: r.courseTitle || "Course",
                score: r.score,
                dateStr: formatDate(r.attemptDate),
                dateRaw: new Date(r.attemptDate),
                dayChart: new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(new Date(r.attemptDate)),
                points: r.score,
                passed: r.score >= 50 // Pass threshold
            }));

            filteredResults = [...allResults];
            
            // Populate Dropdowns dynamically if we wanted to
            populateCourseFilter();

            renderApp();
        } catch (err) {
            handleError(err);
        }
    }

    function populateCourseFilter() {
        if (!filterCourse) return;
        const courses = [...new Set(allResults.map(r => r.courseName))];
        filterCourse.innerHTML = '<option value="All">All Courses</option>';
        courses.forEach(c => {
            const opt = document.createElement('option');
            opt.value = c;
            opt.textContent = c;
            filterCourse.appendChild(opt);
        });
    }

    function renderApp() {
        updateStats();
        renderChart();
        renderTable();
    }

    function updateStats() {
        if (allResults.length === 0) {
            statTotalAttempts.textContent = '0';
            statAvgScore.textContent = '0%';
            statBestScore.textContent = '0%';
            statTotalPoints.textContent = '0';
            return;
        }

        const totalAttempts = filteredResults.length;
        const totalPoints = filteredResults.reduce((acc, curr) => acc + curr.points, 0);
        const avgScore = totalAttempts ? Math.round(filteredResults.reduce((acc, curr) => acc + curr.score, 0) / totalAttempts * 10) / 10 : 0;
        const bestScore = totalAttempts ? Math.max(...filteredResults.map(r => r.score)) : 0;

        statTotalAttempts.textContent = totalAttempts;
        statAvgScore.textContent = `${avgScore}%`;
        statBestScore.textContent = `${bestScore}%`;
        statTotalPoints.textContent = totalPoints.toLocaleString();
    }

    function renderChart() {
        if (!trendChartContainer) return;
        trendChartContainer.innerHTML = '';
        
        // Take last 7 items (sort by date asc for chart)
        const chartData = [...filteredResults]
            .sort((a,b) => a.dateRaw - b.dateRaw)
            .slice(-7);

        if (chartData.length === 0) {
            trendChartContainer.innerHTML = '<div class="w-100 text-center text-outline">No data to display</div>';
            return;
        }

        chartData.forEach(item => {
            const wrapper = document.createElement('div');
            wrapper.className = "flex-grow-1 d-flex flex-column align-items-center justify-content-end pb-2 h-100";
            
            const isError = !item.passed;
            const bgColorBase = isError ? "rgba(186, 26, 26, 0.2)" : "rgba(53, 37, 205, 0.2)";
            const bgColorSolid = isError ? "var(--error)" : "var(--primary)";

            // Minimum height 5% to always show something
            const heightPct = Math.max(5, item.score);

            wrapper.innerHTML = `
                <div class="w-100 rounded-top position-relative bar-chart-hover" style="height: ${heightPct}%; background-color: ${bgColorBase}; transition: all 0.2s; cursor: pointer;">
                    <div class="position-absolute bottom-0 start-0 w-100 rounded-top" style="height: 100%; background-color: ${bgColorSolid};"></div>
                    <div class="chart-tooltip bg-on-surface text-white text-[10px] px-2 py-1 rounded">${item.score}%</div>
                </div>
                <span class="text-[10px] fw-bold text-outline text-uppercase tracking-tighter mt-2">${item.dayChart}</span>
            `;
            trendChartContainer.appendChild(wrapper);
        });
    }

    function renderTable() {
        if (!tableBody) return;
        tableBody.innerHTML = '';

        if (filteredResults.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="6" class="text-center py-4 text-outline">No results found applying current filters.</td></tr>';
            tablePaginationInfo.textContent = `Showing 0 of 0 results`;
            return;
        }

        // Sort descending by date (default for table view)
        const sorted = [...filteredResults].sort((a,b) => b.dateRaw - a.dateRaw);

        sorted.forEach((item, index) => {
            const tr = document.createElement('tr');
            tr.className = `table-row-hover ${index % 2 !== 0 ? '' : ''}`; // We can alternate background color if desired, currently CSS handles hover
            if (index % 2 !== 0) {
                tr.style.backgroundColor = "rgba(243, 244, 245, 0.2)";
            }

            const isPassed = item.passed;
            
            tr.innerHTML = `
                <td class="px-4 py-3 border-bottom-0">
                    <p class="mb-0 fs-6 fw-bold text-on-surface">${item.quizTitle}</p>
                    <p class="mb-0 text-[11px] text-outline">${item.quizType}</p>
                </td>
                <td class="px-4 py-3 border-bottom-0 text-[14px] text-on-surface-variant fw-medium">${item.courseName}</td>
                <td class="px-4 py-3 border-bottom-0">
                    <span class="badge ${isPassed ? 'bg-primary-fixed text-primary' : 'bg-danger text-white'} px-2 py-1 fs-6 lh-1">${item.score}%</span>
                </td>
                <td class="px-4 py-3 border-bottom-0 text-[14px] text-outline fw-medium">${item.dateStr}</td>
                <td class="px-4 py-3 border-bottom-0">
                    <span class="d-inline-flex align-items-center gap-1 text-[11px] fw-bold ${isPassed ? 'text-primary' : 'text-danger'} text-uppercase tracking-wide">
                        <span class="rounded-circle ${isPassed ? 'bg-primary' : 'bg-danger'}" style="width: 6px; height: 6px;"></span> ${isPassed ? 'Pass' : 'Fail'}
                    </span>
                </td>
                <td class="px-4 py-3 border-bottom-0 text-end">
                    <a href="/quizzes/result/${item.courseId}/${item.id}/" class="btn btn-link p-0 text-[11px] fw-bold text-primary text-uppercase tracking-widest text-decoration-none row-action-btn">Review</a>
                </td>
            `;
            tableBody.appendChild(tr);
        });
        
        if (tablePaginationInfo) {
            tablePaginationInfo.textContent = `Showing ${filteredResults.length} of ${allResults.length} total results`;
        }
    }

    if (btnApplyFilters) {
        btnApplyFilters.onclick = (e) => {
            e.preventDefault();
            const searchTerms = searchInput.value.toLowerCase();
            const courseFilter = filterCourse.value;
            // skipping time filter complex comparison for mock logic brevity

            filteredResults = allResults.filter(r => {
                let match = true;
                if (searchTerms) {
                    match = r.quizTitle.toLowerCase().includes(searchTerms) || r.courseName.toLowerCase().includes(searchTerms);
                }
                if (match && courseFilter && courseFilter !== 'All') {
                    match = r.courseName === courseFilter;
                }
                return match;
            });

            renderApp();
        };
    }

    searchInput.addEventListener('input', () => {
        // Option to trigger on keyup
    })

    // init
    loadHistory();
});
