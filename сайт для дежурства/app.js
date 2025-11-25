// ========== ОСНОВНЫЕ ДАННЫЕ ==========
let violations = [];
let totalStudents = 105;
let selectedYear = new Date().getFullYear();
let currentLang = 'ru';

// ========== ПЕРЕВОДЫ ==========
const translations = {
    ru: {
        title: '📚 Мониторинг нарушений в школе',
        authSubtitle: 'Система учета нарушений',
        loginTitle: 'Вход в систему',
        registerTitle: 'Регистрация учителя',
        firstName: 'Имя',
        lastName: 'Фамилия',
        teacherCode: 'Код учителя',
        teacherCodeHint: 'Код для подтверждения: TEACHER2025',
        loginButton: 'Войти',
        registerButton: 'Регистрация',
        registerConfirm: 'Зарегистрироваться',
        backToLogin: 'Назад к входу',
        welcomeUser: 'Пользователь:',
        export: '📥 Экспорт CSV',
        exportExcel: '📊 Экспорт Excel',
        logout: '🚪 Выход',
        totalStudentsLabel: 'Всего учеников',
        violationsIn: 'Нарушений в',
        allTime: 'Всего за все время:',
        percentageLabel: 'Процент нарушителей',
        avgPerStudent: 'Среднее на ученика',
        median: 'Медиана:',
        outOf: 'из',
        students: 'учеников',
        mathStats: 'Математическая статистика',
        mean: 'Среднее',
        stdDev: 'Ст. отклонение',
        cv: 'Коэфф. вариации',
        iqr: 'IQR',
        outliers: 'Выбросы',
        skewness: 'Асимметрия',
        kurtosis: 'Эксцесс',
        searchTitle: '🔍 Поиск статистики по ученику',
        searchPlaceholder: 'Введите имя ученика',
        showStats: 'Показать статистику',
        monthlyChart: '📅 Динамика нарушений по месяцам',
        trendChart: '📈 Тренд и прогноз',
        trend: 'Тренд',
        forecast: 'Прогноз на след. месяц:',
        accuracy: 'Точность',
        pieChart: '🥧 Круговая диаграмма',
        topViolators: '🏆 Топ-5 нарушителей',
        addViolation: '⏰ Добавить нарушение',
        studentName: 'Имя ученика',
        studentNamePlaceholder: 'Введите имя',
        violationType: 'Тип нарушения',
        date: 'Дата',
        time: 'Время',
        addButton: 'Добавить нарушение',
        addedBy: 'Добавил',
        typeStats: '📋 Статистика по типам',
        correlationMatrix: '🔗 Корреляция: день недели vs тип нарушения',
        history: '📜 История нарушений',
        action: 'Действие',
        delete: 'Удалить',
        year: 'год',
        violations: 'нарушений',
        noData: 'Нет данных для отображения',
        viol1: 'Опоздание',
        viol2: 'Прогул',
        viol3: 'Нарушение дисциплины',
        viol4: 'Невыполнение ДЗ',
        viol5: 'Нарушение формы',
        viol6: 'Использование телефона',
        viol7: 'Другое',
        confirmDelete: 'Удалить это нарушение?',
        enterName: 'Введите имя ученика!',
        enterFullName: 'Введите имя и фамилию!',
        userNotFound: 'Пользователь не найден. Пожалуйста, зарегистрируйтесь.',
        wrongTeacherCode: 'Неверный код учителя!',
        userExists: 'Пользователь с таким именем уже существует!',
        registerSuccess: 'Регистрация успешна!',
        confirmLogout: 'Вы уверены, что хотите выйти?',
        trendGrowing: 'Рост',
        trendDecreasing: 'Снижение',
        trendStable: 'Стабильный',
        monday: 'Пн',
        tuesday: 'Вт',
        wednesday: 'Ср',
        thursday: 'Чт',
        friday: 'Пт',
        saturday: 'Сб',
        sunday: 'Вс',
        totalViolations: 'Всего нарушений',
        firstViolation: 'Первое нарушение',
        lastViolation: 'Последнее нарушение',
        byYears: 'По годам:',
        byTypes: 'По типам:',
        last10: 'Последние 10 нарушений:',
        notFound: 'По запросу',
        notFound2: 'нарушений не найдено'
    },
    kz: {
        title: '📚 Мектептегі бұзушылықтарды бақылау',
        authSubtitle: 'Бұзушылықтарды есепке алу жүйесі',
        loginTitle: 'Жүйеге кіру',
        registerTitle: 'Мұғалімді тіркеу',
        firstName: 'Аты',
        lastName: 'Тегі',
        teacherCode: 'Мұғалім коды',
        teacherCodeHint: 'Растау коды: TEACHER2025',
        loginButton: 'Кіру',
        registerButton: 'Тіркелу',
        registerConfirm: 'Тіркелу',
        backToLogin: 'Кіруге оралу',
        welcomeUser: 'Пайдаланушы:',
        export: '📥 Экспорт CSV',
        exportExcel: '📊 Экспорт Excel',
        logout: '🚪 Шығу',
        totalStudentsLabel: 'Барлық оқушылар',
        violationsIn: 'Бұзушылықтар',
        allTime: 'Барлық уақыт бойы:',
        percentageLabel: 'Бұзушылар пайызы',
        avgPerStudent: 'Оқушыға орташа',
        median: 'Медиана:',
        outOf: 'ішінен',
        students: 'оқушы',
        mathStats: 'Математикалық статистика',
        mean: 'Орташа',
        stdDev: 'Ст. ауытқу',
        cv: 'Вариация коэфф.',
        iqr: 'IQR',
        outliers: 'Шығарындылар',
        skewness: 'Асимметрия',
        kurtosis: 'Эксцесс',
        searchTitle: '🔍 Оқушы бойынша іздеу',
        searchPlaceholder: 'Оқушының атын енгізіңіз',
        showStats: 'Статистиканы көрсету',
        monthlyChart: '📅 Айлар бойынша динамика',
        trendChart: '📈 Тренд және болжам',
        trend: 'Тренд',
        forecast: 'Келесі айға болжам:',
        accuracy: 'Дәлдік',
        pieChart: '🥧 Дөңгелек диаграмма',
        topViolators: '🏆 Топ-5 бұзушылар',
        addViolation: '⏰ Бұзушылық қосу',
        studentName: 'Оқушының аты',
        studentNamePlaceholder: 'Атын енгізіңіз',
        violationType: 'Бұзушылық түрі',
        date: 'Күні',
        time: 'Уақыты',
        addButton: 'Бұзушылық қосу',
        addedBy: 'Қосқан',
        typeStats: '📋 Түрлері бойынша',
        correlationMatrix: '🔗 Корреляция: апта күні vs бұзушылық түрі',
        history: '📜 Бұзушылықтар тарихы',
        action: 'Әрекет',
        delete: 'Жою',
        year: 'жыл',
        violations: 'бұзушылықтар',
        noData: 'Деректер жоқ',
        viol1: 'Кешігу',
        viol2: 'Сабақты босату',
        viol3: 'Тәртіп бұзу',
        viol4: 'Үй жұмысын орындамау',
        viol5: 'Форма бұзу',
        viol6: 'Телефон пайдалану',
        viol7: 'Басқа',
        confirmDelete: 'Бұл бұзушылықты жою керек пе?',
        enterName: 'Оқушының атын енгізіңіз!',
        enterFullName: 'Аты-жөнін енгізіңіз!',
        userNotFound: 'Пайдаланушы табылмады. Тіркеліңіз.',
        wrongTeacherCode: 'Қате мұғалім коды!',
        userExists: 'Бұл атпен пайдаланушы бар!',
        registerSuccess: 'Тіркеу сәтті!',
        confirmLogout: 'Шығуға сенімдісіз бе?',
        trendGrowing: 'Өсу',
        trendDecreasing: 'Төмендеу',
        trendStable: 'Тұрақты',
        monday: 'Дс',
        tuesday: 'Сс',
        wednesday: 'Ср',
        thursday: 'Бс',
        friday: 'Жм',
        saturday: 'Сн',
        sunday: 'Жс',
        totalViolations: 'Барлық бұзушылықтар',
        firstViolation: 'Бірінші бұзушылық',
        lastViolation: 'Соңғы бұзушылық',
        byYears: 'Жылдар бойынша:',
        byTypes: 'Түрлері бойынша:',
        last10: 'Соңғы 10 бұзушылық:',
        notFound: 'Сұрау бойынша',
        notFound2: 'табылмады'
    }
};

const monthNames = {
    ru: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'],
    kz: ['Қаң', 'Ақп', 'Нау', 'Сәу', 'Мам', 'Мау', 'Шіл', 'Там', 'Қыр', 'Қаз', 'Қар', 'Жел']
};

// ========== СМЕНА ЯЗЫКА ==========
function changeLang(lang) {
    currentLang = lang;
    localStorage.setItem('schoolLang', lang);
    
    document.getElementById('langRu').classList.toggle('active', lang === 'ru');
    document.getElementById('langKz').classList.toggle('active', lang === 'kz');
    
    document.querySelectorAll('[data-lang]').forEach(el => {
        const key = el.getAttribute('data-lang');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    document.querySelectorAll('[data-lang-placeholder]').forEach(el => {
        const key = el.getAttribute('data-lang-placeholder');
        if (translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });

    const select = document.getElementById('violationType');
    const options = select.querySelectorAll('option');
    options.forEach((option, index) => {
        option.textContent = translations[lang][`viol${index + 1}`];
    });

    updateAllStats();
}

// ========== ЗАГРУЗКА И СОХРАНЕНИЕ ==========
function loadData() {
    const saved = localStorage.getItem('schoolViolations');
    if (saved) {
        try {
            violations = JSON.parse(saved);
        } catch (e) {
            console.error('Ошибка загрузки данных:', e);
            violations = [];
        }
    }
    
    const savedLang = localStorage.getItem('schoolLang');
    if (savedLang && (savedLang === 'ru' || savedLang === 'kz')) {
        changeLang(savedLang);
    } else {
        changeLang('ru');
    }
    
    initializeYears();
    updateAllStats();
}

function saveData() {
    try {
        localStorage.setItem('schoolViolations', JSON.stringify(violations));
    } catch (e) {
        console.error('Ошибка сохранения данных:', e);
        alert('Ошибка сохранения данных. Возможно, переполнено хранилище.');
    }
}

function initializeYears() {
    const years = [...new Set(violations.map(v => new Date(v.date).getFullYear()))];
    if (years.length === 0) years.push(new Date().getFullYear());
    years.sort((a, b) => b - a);

    const select = document.getElementById('yearSelect');
    select.innerHTML = years.map(year => 
        `<option value="${year}" ${year === selectedYear ? 'selected' : ''}>${year} ${translations[currentLang].year}</option>`
    ).join('');

    select.onchange = (e) => {
        selectedYear = parseInt(e.target.value);
        updateAllStats();
    };
}

// ========== ДОБАВЛЕНИЕ НАРУШЕНИЯ ==========
function addViolation() {
    const name = document.getElementById('studentName').value.trim();
    const typeSelect = document.getElementById('violationType');
    const type = typeSelect.options[typeSelect.selectedIndex].text;
    const date = document.getElementById('violationDate').value;
    const time = document.getElementById('violationTime').value;

    if (!name) {
        alert(translations[currentLang].enterName);
        return;
    }

    if (!date) {
        alert('Пожалуйста, выберите дату!');
        return;
    }

    const user = getCurrentUser();
    
    violations.push({
        id: Date.now(),
        studentName: name,
        type: type,
        date: date,
        time: time || '00:00',
        addedBy: user ? `${user.firstName} ${user.lastName}` : 'Система',
        timestamp: new Date().toISOString()
    });

    saveData();
    
    document.getElementById('studentName').value = '';
    const today = new Date().toISOString().split('T')[0];
    const now = new Date().toTimeString().slice(0, 5);
    document.getElementById('violationDate').value = today;
    document.getElementById('violationTime').value = now;

    initializeYears();
    updateAllStats();
}

function deleteViolation(id) {
    if (confirm(translations[currentLang].confirmDelete)) {
        violations = violations.filter(v => v.id !== id);
        saveData();
        initializeYears();
        updateAllStats();
    }
}

// ========== ЭКСПОРТ ==========
function exportToCSV() {
    if (violations.length === 0) {
        alert('Нет данных для экспорта!');
        return;
    }

    const csv = [
        ['Дата', 'Время', 'Ученик', 'Тип нарушения', 'Добавил'],
        ...violations.map(v => [v.date, v.time || '', v.studentName, v.type, v.addedBy || ''])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `violations_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
}

function exportToExcel() {
    if (violations.length === 0) {
        alert('Нет данных для экспорта!');
        return;
    }

    const violationsThisYear = violations.filter(v => 
        new Date(v.date).getFullYear() === selectedYear
    );

    let excel = 'Дата\tВремя\tУченик\tТип нарушения\tДобавил\tДень недели\tМесяц\n';
    violations.forEach(v => {
        const date = new Date(v.date);
        const dayNames = currentLang === 'ru' 
            ? ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
            : ['Жс', 'Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сн'];
        const dayOfWeek = dayNames[date.getDay()];
        const month = monthNames[currentLang][date.getMonth()];
        excel += `${v.date}\t${v.time || ''}\t${v.studentName}\t${v.type}\t${v.addedBy || ''}\t${dayOfWeek}\t${month}\n`;
    });

    excel += '\n\nСтатистика по ученикам\n';
    excel += 'Ученик\tВсего нарушений\tВ этом году\n';
    const studentCount = {};
    const studentCountYear = {};
    violations.forEach(v => {
        studentCount[v.studentName] = (studentCount[v.studentName] || 0) + 1;
    });
    violationsThisYear.forEach(v => {
        studentCountYear[v.studentName] = (studentCountYear[v.studentName] || 0) + 1;
    });
    Object.entries(studentCount)
        .sort((a, b) => b[1] - a[1])
        .forEach(([name, count]) => {
            const yearCount = studentCountYear[name] || 0;
            excel += `${name}\t${count}\t${yearCount}\n`;
        });

    const blob = new Blob(['\ufeff' + excel], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `violations_detailed_${new Date().toISOString().split('T')[0]}.xls`;
    link.click();
}

// ========== ОБНОВЛЕНИЕ СТАТИСТИКИ ==========
function updateAllStats() {
    const violationsThisYear = violations.filter(v => 
        new Date(v.date).getFullYear() === selectedYear
    );

    document.getElementById('currentYear').textContent = selectedYear;
    document.getElementById('chartYear').textContent = selectedYear;
    document.querySelectorAll('.pieYear, .topYear, .statsYear, .historyYear, .trendYear, .corrYear').forEach(el => {
        el.textContent = selectedYear;
    });

    document.getElementById('totalViolations').textContent = violationsThisYear.length;
    document.getElementById('allTimeViolations').textContent = violations.length;

    const uniqueStudents = new Set(violationsThisYear.map(v => v.studentName)).size;
    const percentage = totalStudents > 0 ? ((uniqueStudents / totalStudents) * 100).toFixed(1) : 0;
    
    const percentageEl = document.getElementById('percentage');
    percentageEl.textContent = percentage + '%';
    percentageEl.className = 'text-3xl md:text-4xl font-bold ' + getColorClass(percentage);
    
    document.getElementById('percentageDetails').innerHTML = `${uniqueStudents} ${translations[currentLang].outOf} ${totalStudents} ${translations[currentLang].students}`;

    updateAvgMedian(violationsThisYear);
    updateMathStats(violationsThisYear);
    updateMonthlyChart(violationsThisYear);
    updateTrendChart(violationsThisYear);
    updatePieChart(violationsThisYear);
    updateTopViolators(violationsThisYear);
    updateTypeStats(violationsThisYear);
    updateCorrelationMatrix(violationsThisYear);
    updateHistoryTable(violationsThisYear);
}

function getColorClass(percent) {
    if (percent < 10) return 'text-green-600';
    if (percent < 25) return 'text-yellow-600';
    return 'text-red-600';
}

function updateAvgMedian(violationsYear) {
    const studentCount = {};
    violationsYear.forEach(v => {
        studentCount[v.studentName] = (studentCount[v.studentName] || 0) + 1;
    });

    const counts = Object.values(studentCount);
    if (counts.length === 0) {
        document.getElementById('avgViolations').textContent = '0';
        document.getElementById('medianViolations').textContent = '0';
        return;
    }

    const avg = (counts.reduce((a, b) => a + b, 0) / counts.length).toFixed(1);
    const median = calculateMedian(counts);

    document.getElementById('avgViolations').textContent = avg;
    document.getElementById('medianViolations').textContent = median.toFixed(1);
}

function updateTypeStats(violationsYear) {
    const typeCount = {};
    violationsYear.forEach(v => {
        typeCount[v.type] = (typeCount[v.type] || 0) + 1;
    });

    if (Object.keys(typeCount).length === 0) {
        document.getElementById('typeStats').innerHTML = `<p class="text-gray-500 text-center py-8">${translations[currentLang].noData}</p>`;
        return;
    }

    const html = Object.entries(typeCount)
        .sort((a, b) => b[1] - a[1])
        .map(([type, count]) => `
            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors mb-3">
                <div class="flex items-center gap-3 flex-1 min-w-0">
                    <div class="w-3 h-3 rounded-full flex-shrink-0" style="background-color: ${violationColors[type]}"></div>
                    <span class="font-medium text-gray-700 truncate">${type}</span>
                </div>
                <span class="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-bold ml-2">${count}</span>
            </div>
        `).join('');

    document.getElementById('typeStats').innerHTML = html;
}

function updateHistoryTable(violationsYear) {
    if (violationsYear.length === 0) {
        document.getElementById('historyTable').innerHTML = `
            <tr><td colspan="6" class="text-gray-500 text-center py-8">${translations[currentLang].noData}</td></tr>
        `;
        return;
    }

    const html = violationsYear.slice().reverse().map(v => `
        <tr class="border-b border-gray-100 hover:bg-gray-50">
            <td class="py-3 px-2 md:px-4 text-gray-600 text-sm">${new Date(v.date).toLocaleDateString('ru-RU')}</td>
            <td class="py-3 px-2 md:px-4 text-gray-600 text-sm">⏰ ${v.time || '—'}</td>
            <td class="py-3 px-2 md:px-4 font-medium text-gray-800 text-sm">${v.studentName}</td>
            <td class="py-3 px-2 md:px-4">
                <span class="inline-flex items-center gap-2 px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-medium text-white" 
                      style="background-color: ${violationColors[v.type]}">${v.type}</span>
            </td>
            <td class="py-3 px-2 md:px-4 text-gray-600 text-sm">${v.addedBy || '—'}</td>
            <td class="py-3 px-2 md:px-4 text-right">
                <button onclick="deleteViolation(${v.id})" 
                        class="text-red-600 hover:text-red-800 font-medium transition-colors text-sm">${translations[currentLang].delete}</button>
            </td>
        </tr>
    `).join('');

    document.getElementById('historyTable').innerHTML = html;
}

function showStudentStats() {
    const searchName = document.getElementById('searchInput').value.trim();
    if (!searchName) {
        alert(translations[currentLang].enterName);
        return;
    }

    const studentViolations = violations.filter(v => 
        v.studentName.toLowerCase().includes(searchName.toLowerCase())
    );

    if (studentViolations.length === 0) {
        document.getElementById('studentStatsContainer').innerHTML = `
            <div class="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
                <p class="text-yellow-800">${translations[currentLang].notFound} "${searchName}" ${translations[currentLang].notFound2}</p>
            </div>
        `;
        return;
    }

    const byYear = {};
    const byType = {};
    studentViolations.forEach(v => {
        const year = new Date(v.date).getFullYear();
        byYear[year] = (byYear[year] || 0) + 1;
        byType[v.type] = (byType[v.type] || 0) + 1;
    });

    const yearStats = Object.entries(byYear)
        .sort((a, b) => b[0] - a[0])
        .map(([year, count]) => `
            <div class="flex justify-between items-center mb-2 p-2 bg-gray-50 rounded">
                <span class="font-medium">${year} ${translations[currentLang].year}</span>
                <span class="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-bold">${count}</span>
            </div>
        `).join('');

    const typeStats = Object.entries(byType)
        .sort((a, b) => b[1] - a[1])
        .map(([type, count]) => `
            <div class="flex justify-between items-center mb-2 p-2 bg-gray-50 rounded">
                <div class="flex items-center gap-2 flex-1 min-w-0">
                    <div class="w-3 h-3 rounded-full flex-shrink-0" style="background-color: ${violationColors[type]}"></div>
                    <span class="font-medium truncate">${type}</span>
                </div>
                <span class="bg-purple-100 text-purple-700 px-3 py-1 rounded-full font-bold ml-2">${count}</span>
            </div>
        `).join('');

    const recentViolations = studentViolations
        .slice(-10)
        .reverse()
        .map(v => `
            <div class="flex justify-between items-center text-sm mb-2 p-2 bg-gray-50 rounded">
                <span class="text-gray-600">${new Date(v.date).toLocaleDateString('ru-RU')}</span>
                <span class="font-medium" style="color: ${violationColors[v.type]}">${v.type}</span>
            </div>
        `).join('');

    const firstViolation = studentViolations.sort((a, b) => new Date(a.date) - new Date(b.date))[0];
    const lastViolation = studentViolations.sort((a, b) => new Date(b.date) - new Date(a.date))[0];

    document.getElementById('studentStatsContainer').innerHTML = `
        <div class="bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-6">
            <div class="flex items-center justify-between mb-6">
                <h3 class="text-2xl font-bold text-gray-800">${searchName}</h3>
                <div class="bg-white px-4 py-2 rounded-full shadow">
                    <span class="text-3xl font-bold text-indigo-600">${studentViolations.length}</span>
                    <span class="text-sm text-gray-600 ml-2">${translations[currentLang].totalViolations}</span>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div class="bg-white p-4 rounded-lg shadow">
                    <p class="text-sm text-gray-600 mb-1">${translations[currentLang].firstViolation}</p>
                    <p class="text-lg font-bold text-gray-800">${new Date(firstViolation.date).toLocaleDateString('ru-RU')}</p>
                </div>
                <div class="bg-white p-4 rounded-lg shadow">
                    <p class="text-sm text-gray-600 mb-1">${translations[currentLang].lastViolation}</p>
                    <p class="text-lg font-bold text-gray-800">${new Date(lastViolation.date).toLocaleDateString('ru-RU')}</p>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="bg-white p-4 rounded-lg shadow">
                    <h4 class="font-bold text-gray-700 mb-3">${translations[currentLang].byYears}</h4>
                    ${yearStats}
                </div>
                <div class="bg-white p-4 rounded-lg shadow">
                    <h4 class="font-bold text-gray-700 mb-3">${translations[currentLang].byTypes}</h4>
                    ${typeStats}
                </div>
                <div class="bg-white p-4 rounded-lg shadow">
                    <h4 class="font-bold text-gray-700 mb-3">${translations[currentLang].last10}</h4>
                    <div class="max-h-64 overflow-y-auto">
                        ${recentViolations}
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ========== ИНИЦИАЛИЗАЦИЯ ==========
window.onload = function() {
    tailwind.config = { theme: { extend: {} } };
    
    const today = new Date().toISOString().split('T')[0];
    const now = new Date().toTimeString().slice(0, 5);
    
    const dateInput = document.getElementById('violationDate');
    const timeInput = document.getElementById('violationTime');
    
    if (dateInput) dateInput.value = today;
    if (timeInput) timeInput.value = now;
    
    checkAuth();
};