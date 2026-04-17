async function apiRequest(url, method = 'GET', body = null) {
    const opts = {
        method,
        headers: { 'Content-Type': 'application/json' }
    };
    if (body) opts.body = JSON.stringify(body);
    try {
        const res  = await fetch(url, opts);
        if (res.status === 204) return null;
        
        const text = await res.text();
        const data = text ? JSON.parse(text) : null;
        
        if (!res.ok) throw { status: res.status, data };
        return data;
    } catch (err) {
        if (err.status !== undefined) throw err;
        throw { status: 0, message: 'Network error — check connection' };
    }
}

// Global functions for legacy compatibility
const getCourses = () => apiRequest(`${API_BASE}/api/courses`);
const getCourseById = (id) => apiRequest(`${API_BASE}/api/courses/${id}`);
const getLessonsByCourse = (id) => apiRequest(`${API_BASE}/api/courses/${id}/lessons`);
const getLessonById = (id) => apiRequest(`${API_BASE}/api/lessons/${id}`); 

const getQuizzesByCourse = (id) => apiRequest(`${API_BASE}/api/quizzes/${id}`);
const getQuizById = (id) => apiRequest(`${API_BASE}/api/quizzes/detail/${id}`);
const getQuizQuestions = (quizId) => apiRequest(`${API_BASE}/api/quizzes/${quizId}/questions`);

// Quiz submission
const submitQuizAnswers = (dto) => apiRequest(`${API_BASE}/api/quizzes/${dto.quizId}/submit`, 'POST', dto);
const submitQuiz = (quizId, dto) => apiRequest(`${API_BASE}/api/quizzes/${quizId}/submit`, 'POST', dto);

// Results
const getUserResults = (userId) => apiRequest(`${API_BASE}/api/results/user/${userId}`);
const getResultById = (id) => apiRequest(`${API_BASE}/api/results/detail/${id}`);

// Users
const getUserById = (id) => apiRequest(`${API_BASE}/api/users/${id}`);
const updateUser = (id, dto) => apiRequest(`${API_BASE}/api/users/${id}`, 'PUT', dto);

// Aliases for various JS file expectations
const getLessons = getLessonsByCourse;
const getQuizzes = getQuizzesByCourse;

// Auth Shims for legacy scripts
function getSession() {
    const userId = localStorage.getItem('elearn_user_id');
    const fullName = localStorage.getItem('elearn_user_name');
    const email = localStorage.getItem('elearn_user_email');
    if (userId && fullName) return { userId, fullName, email };
    return null;
}

function requireAuth() {
    if (!getSession()) {
        window.location.href = '/Auth/Login';
    }
}

function handleError(err) {
    console.error('API Error:', err);
    const msg = err.data?.message || err.message || 'Something went wrong';
    if (typeof showToast === 'function') showToast(msg, 'error');
    else alert(msg);
}
