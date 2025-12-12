const API_URL = 'https://corsproxy.io/?' + encodeURIComponent('https://crm.belmar.pro/api/v1/addlead');
const TOKEN = 'ba67df6a-a17c-476f-8e95-bcdb75ed3958';

// IP пользователя
async function getUserIP() {
    try {
        const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        return data.ip;
    } catch (error) {
        console.error('Ошибка получения IP:', error);
        return '127.0.0.1';
    }
}

// отправк формы
document.getElementById('leadForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const messageDiv = document.getElementById('message');
    messageDiv.className = 'message';
    messageDiv.textContent = '';
    
    const submitBtn = e.target.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправка...';
    
    try {
        const userIP = await getUserIP();
        const landingUrl = window.location.origin;
        
        const formData = {
            firstName: document.getElementById('firstName').value.trim(),
            lastName: document.getElementById('lastName').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            email: document.getElementById('email').value.trim(),
            box_id: 28,
            offer_id: 5,
            countryCode: 'GB',
            language: 'en',
            password: 'qwerty12',
            ip: userIP,
            landingUrl: landingUrl
        };
        
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'token': TOKEN,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        const result = await response.json();
        
        if (result.status === true) {
            messageDiv.className = 'message success';
            messageDiv.textContent = `Лид успешно добавлен! ID: ${result.id}, Email: ${result.email}`;
            document.getElementById('leadForm').reset();
        } else {
            messageDiv.className = 'message error';
            messageDiv.textContent = `Ошибка: ${result.error || 'Неизвестная ошибка'}`;
        }
    } catch (error) {
        messageDiv.className = 'message error';
        messageDiv.textContent = `Ошибка отправки: ${error.message}`;
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Отправить';
    }
});
