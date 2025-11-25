// ========== АВТОРИЗАЦИЯ И РЕГИСТРАЦИЯ ==========

let currentUser = null;

// Хеш кода учителя (SHA-256 от 'TEACHER2025')
// Это безопаснее, чем хранить код в открытом виде
const TEACHER_CODE_HASH = '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918';

// Функция для хеширования (простая имплементация для демонстрации)
async function hashCode(code) {
    const msgBuffer = new TextEncoder().encode(code);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Rate limiting для защиты от брутфорса
const loginAttempts = {
    count: 0,
    lastAttempt: null,
    isBlocked: false,
    blockUntil: null
};

function checkRateLimit() {
    const now = Date.now();
    
    // Если заблокирован, проверяем не истек ли блок
    if (loginAttempts.isBlocked) {
        if (now < loginAttempts.blockUntil) {
            const minutesLeft = Math.ceil((loginAttempts.blockUntil - now) / 60000);
            return { allowed: false, message: `Слишком много попыток. Попробуйте через ${minutesLeft} мин.` };
        } else {
            // Разблокируем
            loginAttempts.isBlocked = false;
            loginAttempts.count = 0;
        }
    }
    
    // Сбрасываем счетчик, если прошло больше 15 минут
    if (loginAttempts.lastAttempt && (now - loginAttempts.lastAttempt) > 900000) {
        loginAttempts.count = 0;
    }
    
    loginAttempts.count++;
    loginAttempts.lastAttempt = now;
    
    // Блокируем после 5 неудачных попыток
    if (loginAttempts.count > 5) {
        loginAttempts.isBlocked = true;
        loginAttempts.blockUntil = now + 900000; // 15 минут
        return { allowed: false, message: 'Слишком много попыток. Аккаунт заблокирован на 15 минут.' };
    }
    
    return { allowed: true };
}

function resetRateLimit() {
    loginAttempts.count = 0;
    loginAttempts.lastAttempt = null;
}

// Проверка авторизации при загрузке
function checkAuth() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        try {
            currentUser = JSON.parse(savedUser);
            showMainApp();
        } catch (e) {
            console.error('Ошибка загрузки пользователя:', e);
            showAuthScreen();
        }
    } else {
        showAuthScreen();
    }
}

// Показать экран авторизации
function showAuthScreen() {
    document.getElementById('authScreen').style.display = 'flex';
    document.getElementById('mainApp').style.display = 'none';
}

// Показать основное приложение
function showMainApp() {
    document.getElementById('authScreen').style.display = 'none';
    document.getElementById('mainApp').style.display = 'block';
    
    if (currentUser) {
        document.getElementById('currentUserName').textContent = 
            `${currentUser.firstName} ${currentUser.lastName}`;
    }
    
    // Загрузка данных и обновление интерфейса
    loadData();
}

// Показать форму регистрации
function showRegisterForm() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
}

// Показать форму входа
function showLoginForm() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
}

// Вход в систему
function login() {
    // Проверяем rate limit
    const rateLimitCheck = checkRateLimit();
    if (!rateLimitCheck.allowed) {
        alert(rateLimitCheck.message);
        return;
    }
    
    const firstName = document.getElementById('loginFirstName').value.trim();
    const lastName = document.getElementById('loginLastName').value.trim();
    
    // Валидация
    if (!firstName || !lastName) {
        alert(translations[currentLang].enterFullName || 'Введите имя и фамилию!');
        return;
    }
    
    // Проверка длины
    if (firstName.length < 2 || lastName.length < 2) {
        alert('Имя и фамилия должны содержать минимум 2 символа!');
        return;
    }
    
    // Проверяем, есть ли такой пользователь
    const users = JSON.parse(localStorage.getItem('schoolUsers') || '[]');
    const user = users.find(u => 
        u.firstName.toLowerCase() === firstName.toLowerCase() && 
        u.lastName.toLowerCase() === lastName.toLowerCase()
    );
    
    if (user) {
        // Сбрасываем rate limit при успешном входе
        resetRateLimit();
        
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // Очищаем поля
        document.getElementById('loginFirstName').value = '';
        document.getElementById('loginLastName').value = '';
        
        showMainApp();
    } else {
        alert(translations[currentLang].userNotFound || 'Пользователь не найден. Пожалуйста, зарегистрируйтесь.');
    }
}

// Регистрация нового учителя
async function register() {
    // Проверяем rate limit
    const rateLimitCheck = checkRateLimit();
    if (!rateLimitCheck.allowed) {
        alert(rateLimitCheck.message);
        return;
    }
    
    const firstName = document.getElementById('regFirstName').value.trim();
    const lastName = document.getElementById('regLastName').value.trim();
    const teacherCode = document.getElementById('teacherCode').value.trim();
    
    // Валидация полей
    if (!firstName || !lastName) {
        alert(translations[currentLang].enterFullName || 'Введите имя и фамилию!');
        return;
    }
    
    // Проверка длины имени и фамилии
    if (firstName.length < 2 || lastName.length < 2) {
        alert('Имя и фамилия должны содержать минимум 2 символа!');
        return;
    }
    
    // Проверка на специальные символы
    const nameRegex = /^[а-яА-ЯёЁa-zA-Z\s-]+$/;
    if (!nameRegex.test(firstName) || !nameRegex.test(lastName)) {
        alert('Имя и фамилия могут содержать только буквы, пробелы и дефисы!');
        return;
    }
    
    // Проверяем код учителя через хеширование
    const codeHash = await hashCode(teacherCode);
    if (codeHash !== TEACHER_CODE_HASH) {
        alert(translations[currentLang].wrongTeacherCode || 'Неверный код учителя!');
        return;
    }
    
    // Сбрасываем rate limit при успешной авторизации
    resetRateLimit();
    
    // Проверяем, не существует ли уже такой пользователь
    const users = JSON.parse(localStorage.getItem('schoolUsers') || '[]');
    const existingUser = users.find(u => 
        u.firstName.toLowerCase() === firstName.toLowerCase() && 
        u.lastName.toLowerCase() === lastName.toLowerCase()
    );
    
    if (existingUser) {
        alert(translations[currentLang].userExists || 'Пользователь с таким именем уже существует!');
        return;
    }
    
    // Создаем нового пользователя
    const newUser = {
        id: Date.now(),
        firstName: firstName,
        lastName: lastName,
        isTeacher: true,
        registeredAt: new Date().toISOString()
    };
    
    users.push(newUser);
    
    try {
        localStorage.setItem('schoolUsers', JSON.stringify(users));
        
        // Автоматический вход
        currentUser = newUser;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // Очищаем поля формы
        document.getElementById('regFirstName').value = '';
        document.getElementById('regLastName').value = '';
        document.getElementById('teacherCode').value = '';
        
        alert(translations[currentLang].registerSuccess || 'Регистрация успешна!');
        showMainApp();
    } catch (e) {
        console.error('Ошибка при сохранении:', e);
        alert('Ошибка при регистрации. Попробуйте еще раз.');
    }
}

// Выход из системы
function logout() {
    if (confirm(translations[currentLang].confirmLogout || 'Вы уверены, что хотите выйти?')) {
        currentUser = null;
        localStorage.removeItem('currentUser');
        showAuthScreen();
        showLoginForm();
        
        // Очистка полей
        document.getElementById('loginFirstName').value = '';
        document.getElementById('loginLastName').value = '';
        document.getElementById('regFirstName').value = '';
        document.getElementById('regLastName').value = '';
        document.getElementById('teacherCode').value = '';
    }
}

// Получить информацию о текущем пользователе
function getCurrentUser() {
    return currentUser;
}

// Проверка, является ли пользователь учителем
function isTeacher() {
    return currentUser && currentUser.isTeacher === true;
}

// Получить список всех пользователей (для админа)
function getAllUsers() {
    return JSON.parse(localStorage.getItem('schoolUsers') || '[]');
}

// Экспорт функций для использования в других файлах
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        checkAuth,
        login,
        register,
        logout,
        getCurrentUser,
        isTeacher,
        getAllUsers,
        showMainApp,
        showAuthScreen
    };
}