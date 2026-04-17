document.addEventListener('DOMContentLoaded', async () => {
    requireAuth();

    const searchInput = document.getElementById('search-input');
    const sortDropdown = document.getElementById('sort-dropdown');
    const filterPillsContainer = document.getElementById('filter-pills');
    const gridContainer = document.getElementById('courses-grid');
    const paginationControls = document.getElementById('pagination-controls');

    let allCourses = [];
    let filteredCourses = [];
    let currentCategory = 'ALL';
    let currentSearch = '';
    const ITEMS_PER_PAGE = 9;
    let currentPage = 1;

    try {
        gridContainer.innerHTML = createSkeletonCards(6);
        allCourses = await getCourses() || [];
        filteredCourses = [...allCourses];
        applyFiltersAndSort();
    } catch (err) {
        handleError(err);
        gridContainer.innerHTML = `<div class="col-12"><div class="alert alert-danger">Failed to load courses. Please try again.</div></div>`;
    }

    // Search Box Listener (Debounced)
    if (searchInput) {
        searchInput.addEventListener('input', debounce((e) => {
            currentSearch = e.target.value.toLowerCase().trim();
            currentPage = 1;
            applyFiltersAndSort();
        }, 300));
    }

    // Filter Pills Listener
    if (filterPillsContainer) {
        const pills = filterPillsContainer.querySelectorAll('button');
        pills.forEach(pill => {
            pill.addEventListener('click', () => {
                // Style updates
                pills.forEach(p => {
                    p.className = "btn bg-surface-container-highest text-on-surface-variant text-[12px] fw-semibold tracking-widest rounded-pill px-4 py-2 transition-colors";
                });
                pill.className = "btn bg-primary text-white text-[12px] fw-semibold tracking-widest rounded-pill px-4 py-2 shadow-lg-primary active-filter";
                
                currentCategory = pill.textContent.trim().toUpperCase();
                currentPage = 1;
                applyFiltersAndSort();
            });
        });
    }

    // Sort Dropdown Listener
    if (sortDropdown) {
        sortDropdown.addEventListener('change', () => {
            applyFiltersAndSort();
        });
    }

    function detectCategory(course) {
        const text = (course.title + ' ' + (course.description || '')).toLowerCase();
        
        // 1. SCIENCE (Specific Technical Fields)
        if (/science|math|phy|bio|machine learning|data science|statistics|algorithm|model|neural|ai|ml|r programming/i.test(text)) {
            return { id: 'SCIENCE', badgeText: 'SCIENCE', bgClass: 'bg-warning bg-opacity-75 text-dark' };
        }
        
        // 2. TECHNOLOGY (Core Dev & Infra)
        if (/python|javascript|js|html|css|web dev|programming|sql|database|cloud|aws|serverless|lambda|code|react|angular|node|api|cyber|security|encryption|hacking|firewall|network/i.test(text)) {
            return { id: 'TECHNOLOGY', badgeText: 'TECHNOLOGY', bgClass: 'bg-primary text-white' };
        }

        // 3. DESIGN
        if (/design|ui|ux|art|creative|figma|responsive|layout|typography|color/i.test(text)) {
            return { id: 'DESIGN', badgeText: 'DESIGN', bgClass: 'custom-gradient text-white' };
        }
        
        // 4. BUSINESS
        if (/business|lead|manage|finance|market|entrepreneur|strategy|analytics/i.test(text)) {
            return { id: 'BUSINESS', badgeText: 'BUSINESS', bgClass: 'bg-success bg-opacity-75 text-white' };
        }

        // Fallback
        return { id: 'TECHNOLOGY', badgeText: 'TECHNOLOGY', bgClass: 'bg-primary text-white' };
    }

    function applyFiltersAndSort() {
        filteredCourses = allCourses.filter(course => {
            const text = (course.title + ' ' + (course.description || '')).toLowerCase();
            const matchesSearch = text.includes(currentSearch);
            
            const category = detectCategory(course);
            let matchesCategory = (currentCategory === 'ALL' || category.id === currentCategory);
            
            return matchesSearch && matchesCategory;
        });

        const sortVal = sortDropdown ? sortDropdown.value : 'Newest';
        if (sortVal === 'Newest first' || sortVal === 'Newest') {
            filteredCourses.sort((a,b) => b.courseId - a.courseId);
        } else if (sortVal === 'Oldest first' || sortVal === 'Oldest') {
            filteredCourses.sort((a,b) => a.courseId - b.courseId);
        } else if (sortVal === 'A-Z' || sortVal === 'Alphabetical') {
            filteredCourses.sort((a,b) => a.title.localeCompare(b.title));
        }

        renderPage();
    }

    function renderPage() {
        gridContainer.innerHTML = '';
        if (filteredCourses.length === 0) {
            gridContainer.innerHTML = `
                <div class="col-12 py-5 text-center">
                    <span class="material-symbols-outlined text-[48px] text-outline mb-3">search_off</span>
                    <h3 class="fs-4 fw-bold">No courses found</h3>
                    <p class="text-on-surface-variant">Try adjusting your filters or search terms.</p>
                    <button class="btn btn-outline-primary mt-2 rounded-xl" onclick="document.getElementById('search-input').value=''; document.querySelector('.active-filter').click();">Clear Search</button>
                </div>
            `;
            paginationControls.innerHTML = '';
            return;
        }

        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        const pageItems = filteredCourses.slice(startIndex, endIndex);

        pageItems.forEach(course => {
            const category = detectCategory(course);

            gridContainer.innerHTML += `
            <div class="col-12 col-md-6 col-lg-4">
                <div class="bg-surface-container-lowest rounded-xl overflow-hidden hover-shadow transition-all border border-outline-variant-10 h-100 d-flex flex-column" style="cursor: pointer;" onclick="window.location.href='/courses/detail/${course.courseId}/'">
                    <div class="position-relative overflow-hidden" style="height: 192px;">
                        <div class="${category.bgClass} w-100 h-100 d-flex align-items-center justify-content-center">
                           <span class="material-symbols-outlined text-white" style="font-size: 64px; opacity: 0.5;">school</span>
                        </div>
                        <div class="position-absolute top-0 start-0 m-3 bg-white bg-opacity-90 backdrop-blur px-2 py-1 rounded-pill text-[10px] fw-bold tracking-widest text-dark">${category.badgeText}</div>
                    </div>
                    <div class="p-4 d-flex flex-column flex-grow-1">
                        <h3 class="fs-5 fw-semibold text-on-surface mb-2">${course.title}</h3>
                        <p class="text-[14px] text-on-surface-variant mb-4" style="display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${course.description}</p>
                        <div class="mt-auto">
                            <button class="btn mt-4 w-100 py-2 bg-surface-container-high text-primary fw-bold text-[14px] rounded-xl transition-colors hover-bg-primary active-scale">View Details</button>
                        </div>
                    </div>
                </div>
            </div>
            `;
        });

        renderPagination();
    }

    function renderPagination() {
        if (!paginationControls) return;
        const totalPages = Math.ceil(filteredCourses.length / ITEMS_PER_PAGE);
        paginationControls.innerHTML = '';

        if (totalPages <= 1) return;

        // Prev Button
        const prevBtn = document.createElement('button');
        prevBtn.className = "btn bg-surface-container-low text-on-surface-variant rounded-xl d-flex align-items-center justify-content-center transition-colors";
        prevBtn.style = "width: 40px; height: 40px;";
        prevBtn.innerHTML = '<span class="material-symbols-outlined">chevron_left</span>';
        prevBtn.disabled = currentPage === 1;
        prevBtn.onclick = () => { if(currentPage > 1) { currentPage--; renderPage(); window.scrollTo(0, 0); } };
        paginationControls.appendChild(prevBtn);

        const pagesDiv = document.createElement('div');
        pagesDiv.className = "d-flex align-items-center gap-2";

        for (let i = 1; i <= totalPages; i++) {
            const btn = document.createElement('button');
            if (i === currentPage) {
                btn.className = "btn bg-primary text-white fw-bold rounded-xl shadow-lg-primary d-flex align-items-center justify-content-center";
            } else {
                btn.className = "btn bg-surface-container-low text-on-surface-variant fw-bold rounded-xl d-flex align-items-center justify-content-center transition-colors";
                btn.onmouseover = function() { this.style.backgroundColor='var(--surface-container-high)' };
                btn.onmouseout = function() { this.style.backgroundColor='var(--surface-container-low)' };
            }
            btn.style = "width: 40px; height: 40px;";
            btn.textContent = i;
            btn.onclick = () => { currentPage = i; renderPage(); window.scrollTo(0, 0); };
            pagesDiv.appendChild(btn);
        }
        paginationControls.appendChild(pagesDiv);

        // Next Button
        const nextBtn = document.createElement('button');
        nextBtn.className = "btn bg-surface-container-low text-on-surface-variant rounded-xl d-flex align-items-center justify-content-center transition-colors";
        nextBtn.style = "width: 40px; height: 40px;";
        nextBtn.innerHTML = '<span class="material-symbols-outlined">chevron_right</span>';
        nextBtn.disabled = currentPage === totalPages;
        nextBtn.onclick = () => { if(currentPage < totalPages) { currentPage++; renderPage(); window.scrollTo(0, 0); } };
        paginationControls.appendChild(nextBtn);
    }
});
