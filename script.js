const API_BASE = '/api/santa';

const friendNameInput = document.getElementById('friendName');
const checkBtn = document.getElementById('checkBtn');
const loadingDiv = document.getElementById('loading');
const resultDiv = document.getElementById('result');
const resultContent = document.getElementById('resultContent');
const errorDiv = document.getElementById('error');

checkBtn.addEventListener('click', checkWish);
friendNameInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkWish();
    }
});

friendNameInput.focus();

async function checkWish() {
    const name = friendNameInput.value.trim();
    
    if (!name) {
        showError('Вы не ввели имя');
        return;
    }
    
    hideResult();
    hideError();
    showLoading();
    
    try {
        const response = await fetch(`${API_BASE}/wish/${encodeURIComponent(name)}`);
        const data = await response.json();
        
        hideLoading();
        
        if (!response.ok) {
            showError(data.error || 'Не удалось получить пожелание');
            return;
        }
        
        displayWish(data);
        
    } catch (error) {
        hideLoading();
        showError('Ошибка соединения с сервером. Убедитесь, что сервер запущен.');
        console.error('Error:', error);
    }
}

function displayWish(data) {
    let wishHtml = `
        <div class="friend-name">
             ${escapeHtml(data.name)}
        </div>
        <div class="wish-box">
            <div class="wish-label">Хочет получить в подарок:</div>
            <div class="wish-text ${data.wish === 'Пожелание еще не оставлено' ? 'empty-wish' : ''}">
                ${escapeHtml(data.wish)}
            </div>
        </div>
    `;  
    resultContent.innerHTML = wishHtml;
    showResult();
}

function showLoading() {
    loadingDiv.classList.add('show');
}

function hideLoading() {
    loadingDiv.classList.remove('show');
}

function showResult() {
    resultDiv.classList.add('show');
}

function hideResult() {
    resultDiv.classList.remove('show');
    resultContent.innerHTML = '';
}

function showError(message) {
    errorDiv.textContent = message;
    errorDiv.classList.add('show');
    
    setTimeout(() => {
        hideError();
    }, 4000);
}

function hideError() {
    errorDiv.classList.remove('show');
    errorDiv.textContent = '';
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}