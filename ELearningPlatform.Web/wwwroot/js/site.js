const API_BASE = '';

// Toast notification
function showToast(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    // Copy exact toast HTML structure from /frontend
    toast.innerHTML = `<span class="toast-message">${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('toast-fade-out');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// Button loading state
function setLoading(btn, loading) {
    if (loading) {
        btn.dataset.originalText = btn.innerHTML;
        btn.innerHTML = '<span class="spinner"></span>';
        btn.disabled = true;
    } else {
        btn.innerHTML = btn.dataset.originalText;
        btn.disabled = false;
    }
}

// Date formatting
function formatDate(dateStr) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric', month: 'short', day: 'numeric'
    }).format(new Date(dateStr));
}

// Score badge class
function scoreBadgeClass(score) {
    if (score >= 70) return 'badge-success';
    if (score >= 50) return 'badge-warning';
    return 'badge-danger';
}

// Debounce
function debounce(fn, delay = 300) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}

// Skeleton loading cards for courses page
function createSkeletonCards(count) {
    let html = '';
    for (let i = 0; i < count; i++) {
        html += `
        <div class="col-12 col-md-6 col-lg-4">
            <div class="bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant-10 h-100">
                <div class="placeholder-glow" style="height: 192px; background: var(--surface-container-high);"></div>
                <div class="p-4">
                    <p class="placeholder-glow"><span class="placeholder col-8"></span></p>
                    <p class="placeholder-glow"><span class="placeholder col-12"></span></p>
                    <p class="placeholder-glow"><span class="placeholder col-6"></span></p>
                </div>
            </div>
        </div>`;
    }
    return html;
}

// Score badge class (alias used by dashboard.js)
function getScoreBadgeClass(score) {
    if (score >= 70) return 'bg-success text-white';
    if (score >= 50) return 'bg-warning text-dark';
    return 'bg-danger text-white';
}

// Button loading (used by auth.js)
function showLoading(btn) {
    if (!btn) return;
    btn.dataset.originalText = btn.innerHTML;
    btn.innerHTML = '<span class="spinner-border spinner-border-sm"></span>';
    btn.disabled = true;
}
function hideLoading(btn) {
    if (!btn) return;
    btn.innerHTML = btn.dataset.originalText || 'Submit';
    btn.disabled = false;
}
