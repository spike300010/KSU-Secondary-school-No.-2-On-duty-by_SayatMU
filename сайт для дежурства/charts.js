// ========== ГРАФИКИ И ВИЗУАЛИЗАЦИЯ ==========

const violationColors = {
    'Опоздание': '#3b82f6',
    'Кешігу': '#3b82f6',
    'Прогул': '#ef4444',
    'Сабақты босату': '#ef4444',
    'Нарушение дисциплины': '#f59e0b',
    'Тәртіп бұзу': '#f59e0b',
    'Невыполнение ДЗ': '#8b5cf6',
    'Үй жұмысын орындамау': '#8b5cf6',
    'Нарушение формы': '#10b981',
    'Форма бұзу': '#10b981',
    'Использование телефона': '#ec4899',
    'Телефон пайдалану': '#ec4899',
    'Другое': '#6b7280',
    'Басқа': '#6b7280'
};

// График по месяцам
function updateMonthlyChart(violationsYear) {
    const monthlyStats = {};
    violationsYear.forEach(v => {
        const month = new Date(v.date).getMonth();
        monthlyStats[month] = (monthlyStats[month] || 0) + 1;
    });

    const maxCount = Math.max(...Object.values(monthlyStats), 1);
    const months = monthNames[currentLang];
    
    const chartHTML = months.map((month, index) => {
        const count = monthlyStats[index] || 0;
        const height = (count / maxCount) * 100;
        
        return `
            <div class="flex-1 flex flex-col items-center">
                <div class="text-xs md:text-sm font-bold text-indigo-600 mb-1">${count || ''}</div>
                <div class="chart-bar w-full bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t" 
                     style="height: ${height}%; min-height: ${count > 0 ? '20px' : '0'}"></div>
                <div class="text-xs text-gray-600 mt-2">${month}</div>
            </div>
        `;
    }).join('');

    document.getElementById('monthlyChart').innerHTML = chartHTML;
}

// Тренд и прогноз с использованием линейной регрессии
function updateTrendChart(violationsYear) {
    const monthlyData = Array(12).fill(0);
    violationsYear.forEach(v => {
        const month = new Date(v.date).getMonth();
        monthlyData[month]++;
    });

    const xData = Array.from({length: 12}, (_, i) => i);
    const regression = calculateLinearRegression(xData, monthlyData);
    
    const forecast = Math.max(0, Math.round(regression.slope * 12 + regression.intercept));
    
    let trendText, trendColor;
    if (regression.slope > 0.5) {
        trendText = translations[currentLang].trendGrowing || 'Рост';
        trendColor = 'text-red-600';
    } else if (regression.slope < -0.5) {
        trendText = translations[currentLang].trendDecreasing || 'Снижение';
        trendColor = 'text-green-600';
    } else {
        trendText = translations[currentLang].trendStable || 'Стабильный';
        trendColor = 'text-blue-600';
    }

    const maxVal = Math.max(...monthlyData, forecast, 1);
    const scaleY = 200 / maxVal;
    const scaleX = 80;

    let dataPoints = '';
    let trendLine = '';
    
    // Точки данных
    for (let i = 0; i < 12; i++) {
        const x = 50 + i * scaleX;
        const y = 220 - monthlyData[i] * scaleY;
        dataPoints += `<circle cx="${x}" cy="${y}" r="5" fill="#4f46e5"/>`;
        if (monthlyData[i] > 0) {
            dataPoints += `<text x="${x}" y="${y - 10}" text-anchor="middle" font-size="12" fill="#4f46e5">${monthlyData[i]}</text>`;
        }
    }

    // Линия тренда
    const x1 = 50;
    const y1 = 220 - (regression.slope * 0 + regression.intercept) * scaleY;
    const x2 = 50 + 11 * scaleX;
    const y2 = 220 - (regression.slope * 11 + regression.intercept) * scaleY;
    trendLine = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ef4444" stroke-width="2" stroke-dasharray="5,5" class="trend-line"/>`;

    // Прогноз
    const forecastX = 50 + 12 * scaleX;
    const forecastY = 220 - forecast * scaleY;
    const forecastPoint = `<circle cx="${forecastX}" cy="${forecastY}" r="6" fill="#10b981" stroke="white" stroke-width="2"/>`;
    const forecastText = `<text x="${forecastX}" y="${forecastY - 12}" text-anchor="middle" font-size="12" fill="#10b981" font-weight="bold">${forecast}</text>`;

    document.getElementById('trendChart').innerHTML = `
        <svg width="100%" height="250" viewBox="0 0 1100 250" preserveAspectRatio="xMidYMid meet">
            <line x1="50" y1="220" x2="1050" y2="220" stroke="#e5e7eb" stroke-width="2"/>
            ${trendLine}
            ${dataPoints}
            ${forecastPoint}
            ${forecastText}
        </svg>
    `;

    document.getElementById('trendStats').innerHTML = `
        <div class="bg-gray-50 p-4 rounded-lg">
            <p class="text-sm text-gray-600">${translations[currentLang].trend || 'Тренд'}</p>
            <p class="text-xl font-bold ${trendColor}">${trendText}</p>
        </div>
        <div class="bg-gray-50 p-4 rounded-lg">
            <p class="text-sm text-gray-600">${translations[currentLang].forecast || 'Прогноз'}</p>
            <p class="text-xl font-bold text-green-600">${forecast}</p>
        </div>
        <div class="bg-gray-50 p-4 rounded-lg">
            <p class="text-sm text-gray-600">R² (${translations[currentLang].accuracy || 'Точность'})</p>
            <p class="text-xl font-bold text-purple-600">${(regression.r2 * 100).toFixed(1)}%</p>
        </div>
    `;
}

// Круговая диаграмма
function updatePieChart(violationsYear) {
    const violationsByType = {};
    violationsYear.forEach(v => {
        violationsByType[v.type] = (violationsByType[v.type] || 0) + 1;
    });

    if (violationsYear.length === 0) {
        document.getElementById('pieChart').innerHTML = `<div class="text-gray-400 py-16">${translations[currentLang].noData}</div>`;
        return;
    }

    const total = violationsYear.length;
    let currentAngle = 0;
    let paths = '';
    let legend = '';

    Object.entries(violationsByType).forEach(([type, count]) => {
        const percentage = (count / total) * 100;
        const angle = (count / total) * 360;
        
        const startAngle = (currentAngle - 90) * (Math.PI / 180);
        const endAngle = (currentAngle + angle - 90) * (Math.PI / 180);
        
        const x1 = 100 + 90 * Math.cos(startAngle);
        const y1 = 100 + 90 * Math.sin(startAngle);
        const x2 = 100 + 90 * Math.cos(endAngle);
        const y2 = 100 + 90 * Math.sin(endAngle);
        const largeArc = angle > 180 ? 1 : 0;

        paths += `<path d="M 100 100 L ${x1} ${y1} A 90 90 0 ${largeArc} 1 ${x2} ${y2} Z" 
                  fill="${violationColors[type]}" stroke="white" stroke-width="2"/>`;
        
        legend += `
            <div class="flex items-center gap-2">
                <div class="w-4 h-4 rounded flex-shrink-0" style="background-color: ${violationColors[type]}"></div>
                <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium text-gray-700 truncate">${type}</p>
                    <p class="text-xs text-gray-500">${count} (${percentage.toFixed(1)}%)</p>
                </div>
            </div>
        `;

        currentAngle += angle;
    });

    document.getElementById('pieChart').innerHTML = `
        <svg width="280" height="280" viewBox="0 0 200 200" class="mb-4">
            <circle cx="100" cy="100" r="90" fill="#f3f4f6" />
            ${paths}
            <circle cx="100" cy="100" r="45" fill="white" />
            <text x="100" y="95" text-anchor="middle" class="text-2xl font-bold" fill="#1f2937">${total}</text>
            <text x="100" y="115" text-anchor="middle" class="text-xs" fill="#6b7280">${translations[currentLang].violations}</text>
        </svg>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">${legend}</div>
    `;
}

// Топ-5 нарушителей
function updateTopViolators(violationsYear) {
    const studentCount = {};
    violationsYear.forEach(v => {
        studentCount[v.studentName] = (studentCount[v.studentName] || 0) + 1;
    });

    const top = Object.entries(studentCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

    if (top.length === 0) {
        document.getElementById('topViolators').innerHTML = `<div class="text-gray-400 py-16 text-center">${translations[currentLang].noData}</div>`;
        return;
    }

    const maxCount = Math.max(...top.map(v => v[1]));
    
    const html = top.map(([name, count], index) => {
        const width = (count / maxCount) * 100;
        const color = index === 0 ? '#ef4444' : index === 1 ? '#f59e0b' : '#6b7280';
        
        return `
            <div class="mb-4">
                <div class="flex items-center justify-between mb-1">
                    <div class="flex items-center gap-2 flex-1 min-w-0">
                        <span class="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 text-sm font-bold flex-shrink-0">
                            ${index + 1}
                        </span>
                        <span class="font-medium text-gray-700 truncate">${name}</span>
                    </div>
                    <span class="text-sm font-bold text-gray-600 ml-2">${count}</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2.5">
                    <div class="h-2.5 rounded-full transition-all duration-500" 
                         style="width: ${width}%; background-color: ${color}"></div>
                </div>
            </div>
        `;
    }).join('');

    document.getElementById('topViolators').innerHTML = html;
}

// Корреляционная матрица
function updateCorrelationMatrix(violationsYear) {
    if (violationsYear.length === 0) {
        document.getElementById('correlationMatrix').innerHTML = `<p class="text-gray-500 text-center py-8">${translations[currentLang].noData}</p>`;
        return;
    }

    const matrix = {};
    const dayNames = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    
    const types = [...new Set(violationsYear.map(v => v.type))];
    
    dayNames.forEach(day => {
        matrix[day] = {};
        types.forEach(type => {
            matrix[day][type] = 0;
        });
    });

    violationsYear.forEach(v => {
        const dayIndex = new Date(v.date).getDay();
        const adjustedIndex = dayIndex === 0 ? 6 : dayIndex - 1;
        const dayKey = dayNames[adjustedIndex];
        matrix[dayKey][v.type]++;
    });

    let maxVal = 0;
    Object.values(matrix).forEach(row => {
        Object.values(row).forEach(val => {
            if (val > maxVal) maxVal = val;
        });
    });

    let html = '<table class="w-full text-xs md:text-sm"><thead><tr><th class="p-2"></th>';
    types.forEach(type => {
        html += `<th class="p-2 text-center font-semibold text-gray-700"><div class="truncate max-w-[100px]">${type}</div></th>`;
    });
    html += '</tr></thead><tbody>';

    dayNames.forEach(day => {
        const dayLabel = translations[currentLang][day];
        html += `<tr><td class="p-2 font-semibold text-gray-700">${dayLabel}</td>`;
        types.forEach(type => {
            const count = matrix[day][type];
            const intensity = maxVal > 0 ? (count / maxVal) : 0;
            const bgColor = `rgba(79, 70, 229, ${intensity * 0.8})`;
            const textColor = intensity > 0.5 ? 'white' : '#1f2937';
            html += `<td class="p-2 md:p-3 text-center font-bold" style="background-color: ${bgColor}; color: ${textColor}">${count || ''}</td>`;
        });
        html += '</tr>';
    });

    html += '</tbody></table>';
    document.getElementById('correlationMatrix').innerHTML = html;
}

// Экспорт функций
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        updateMonthlyChart,
        updateTrendChart,
        updatePieChart,
        updateTopViolators,
        updateCorrelationMatrix
    };
}