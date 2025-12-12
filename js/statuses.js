const API_BASE = 'https://crm.belmar.pro/api/v1/getstatuses';
const CORS_PROXY = 'https://corsproxy.io/?';
const API_URL = CORS_PROXY + encodeURIComponent(API_BASE);
const TOKEN = 'ba67df6a-a17c-476f-8e95-bcdb75ed3958';

let currentPage = 0;
const limit = 100;

// устанавливаем дефолтные даты (последние 30 дней)
function setDefaultDates() {
    const now = new Date();
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(now.getDate() - 30);
    
    document.getElementById('dateTo').value = formatDateTimeLocal(now);
    document.getElementById('dateFrom').value = formatDateTimeLocal(thirtyDaysAgo);
}


function formatDateTimeLocal(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
}

// форматируем для API
function formatDateForAPI(dateString) {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

// заггрузка статусов
async function loadStatuses() {
    const loadingDiv = document.getElementById('loading');
    const errorDiv = document.getElementById('error');
    const tableBody = document.getElementById('tableBody');
    
    loadingDiv.style.display = 'block';
    errorDiv.className = 'error';
    errorDiv.textContent = '';
    
    try {
        const dateFrom = document.getElementById('dateFrom').value;
        const dateTo = document.getElementById('dateTo').value;
        
        const requestData = {
            date_from: formatDateForAPI(dateFrom),
            date_to: formatDateForAPI(dateTo),
            page: currentPage,
            limit: limit
        };
        
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'token': TOKEN,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestData)
        });
        
        const result = await response.json();
        console.log('API Response:', result);
        
        if (result.status === true) {
            // data может быть строкой или уже объектом
            const data = typeof result.data === 'string' ? JSON.parse(result.data) : result.data;
            
            tableBody.innerHTML = '';
            
            if (data.length === 0) {
                tableBody.innerHTML = '<tr><td colspan="4" style="text-align: center;">Нет данных</td></tr>';
            } else {
                data.forEach(lead => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${lead.id}</td>
                        <td>${lead.email}</td>
                        <td>${lead.status}</td>
                        <td>${lead.ftd}</td>
                    `;
                    tableBody.appendChild(row);
                });
            }
            
            // обновляем пагинацию
            document.getElementById('pageInfo').textContent = `Страница ${currentPage + 1}`;
            document.getElementById('prevBtn').disabled = currentPage === 0;
            document.getElementById('nextBtn').disabled = data.length < limit;
            
        } else {
            errorDiv.className = 'error show';
            errorDiv.textContent = `Ошибка: ${result.error || 'Неизвестная ошибка'}`;
        }
    } catch (error) {
        errorDiv.className = 'error show';
        errorDiv.textContent = `Ошибка загрузки: ${error.message}`;
    } finally {
        loadingDiv.style.display = 'none';
    }
}

function nextPage() {
    currentPage++;
    loadStatuses();
}

function prevPage() {
    if (currentPage > 0) {
        currentPage--;
        loadStatuses();
    }
}




window.addEventListener('DOMContentLoaded', () => {
    setDefaultDates();
    loadStatuses();
});
