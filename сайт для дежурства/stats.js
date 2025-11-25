// ========== МАТЕМАТИЧЕСКИЕ ФУНКЦИИ ==========

// Вычисление среднего значения
function calculateMean(arr) {
    if (arr.length === 0) return 0;
    return arr.reduce((sum, val) => sum + val, 0) / arr.length;
}

// Вычисление медианы
function calculateMedian(arr) {
    if (arr.length === 0) return 0;
    const sorted = [...arr].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 === 0 
        ? (sorted[mid - 1] + sorted[mid]) / 2 
        : sorted[mid];
}

// Вычисление моды (наиболее часто встречающегося значения)
function calculateMode(arr) {
    if (arr.length === 0) return null;
    const frequency = {};
    let maxFreq = 0;
    let mode = null;
    
    arr.forEach(val => {
        frequency[val] = (frequency[val] || 0) + 1;
        if (frequency[val] > maxFreq) {
            maxFreq = frequency[val];
            mode = val;
        }
    });
    
    return mode;
}

// Вычисление дисперсии
function calculateVariance(arr) {
    if (arr.length === 0) return 0;
    const mean = calculateMean(arr);
    return arr.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / arr.length;
}

// Вычисление стандартного отклонения
function calculateStdDev(arr) {
    return Math.sqrt(calculateVariance(arr));
}

// Вычисление коэффициента вариации (CV)
function calculateCoefficientOfVariation(arr) {
    const mean = calculateMean(arr);
    if (mean === 0) return 0;
    const stdDev = calculateStdDev(arr);
    return (stdDev / mean) * 100;
}

// Вычисление квартилей
function calculateQuartiles(arr) {
    if (arr.length === 0) return { Q1: 0, Q2: 0, Q3: 0 };
    const sorted = [...arr].sort((a, b) => a - b);
    
    const Q2 = calculateMedian(sorted);
    const mid = Math.floor(sorted.length / 2);
    const lowerHalf = sorted.slice(0, mid);
    const upperHalf = sorted.length % 2 === 0 
        ? sorted.slice(mid) 
        : sorted.slice(mid + 1);
    
    return {
        Q1: calculateMedian(lowerHalf),
        Q2: Q2,
        Q3: calculateMedian(upperHalf)
    };
}

// Вычисление межквартильного размаха (IQR)
function calculateIQR(arr) {
    const quartiles = calculateQuartiles(arr);
    return quartiles.Q3 - quartiles.Q1;
}

// Определение выбросов (outliers) по методу IQR
function findOutliers(arr) {
    const quartiles = calculateQuartiles(arr);
    const IQR = quartiles.Q3 - quartiles.Q1;
    const lowerBound = quartiles.Q1 - 1.5 * IQR;
    const upperBound = quartiles.Q3 + 1.5 * IQR;
    
    return arr.filter(val => val < lowerBound || val > upperBound);
}

// Z-score (стандартизованное значение)
function calculateZScore(value, mean, stdDev) {
    if (stdDev === 0) return 0;
    return (value - mean) / stdDev;
}

// Вычисление коэффициента корреляции Пирсона
function calculatePearsonCorrelation(x, y) {
    if (x.length !== y.length || x.length === 0) return 0;
    
    const n = x.length;
    const meanX = calculateMean(x);
    const meanY = calculateMean(y);
    
    let numerator = 0;
    let denomX = 0;
    let denomY = 0;
    
    for (let i = 0; i < n; i++) {
        const diffX = x[i] - meanX;
        const diffY = y[i] - meanY;
        numerator += diffX * diffY;
        denomX += diffX * diffX;
        denomY += diffY * diffY;
    }
    
    const denominator = Math.sqrt(denomX * denomY);
    return denominator === 0 ? 0 : numerator / denominator;
}

// Линейная регрессия (y = mx + b)
function calculateLinearRegression(x, y) {
    if (x.length !== y.length || x.length === 0) {
        return { slope: 0, intercept: 0, r2: 0 };
    }
    
    const n = x.length;
    let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0, sumY2 = 0;
    
    for (let i = 0; i < n; i++) {
        sumX += x[i];
        sumY += y[i];
        sumXY += x[i] * y[i];
        sumX2 += x[i] * x[i];
        sumY2 += y[i] * y[i];
    }
    
    const denominator = (n * sumX2 - sumX * sumX);
    const slope = denominator !== 0 ? (n * sumXY - sumX * sumY) / denominator : 0;
    const intercept = n > 0 ? (sumY - slope * sumX) / n : 0;
    
    // R² (коэффициент детерминации)
    const yMean = sumY / n;
    let ssTotal = 0, ssResidual = 0;
    for (let i = 0; i < n; i++) {
        const yPred = slope * x[i] + intercept;
        ssTotal += Math.pow(y[i] - yMean, 2);
        ssResidual += Math.pow(y[i] - yPred, 2);
    }
    const r2 = ssTotal !== 0 ? 1 - (ssResidual / ssTotal) : 0;
    
    return { slope, intercept, r2 };
}

// Экспоненциальное скользящее среднее (EMA)
function calculateEMA(arr, period) {
    if (arr.length === 0 || period <= 0) return [];
    
    const k = 2 / (period + 1);
    const ema = [arr[0]];
    
    for (let i = 1; i < arr.length; i++) {
        ema.push(arr[i] * k + ema[i - 1] * (1 - k));
    }
    
    return ema;
}

// Процентиль
function calculatePercentile(arr, percentile) {
    if (arr.length === 0) return 0;
    const sorted = [...arr].sort((a, b) => a - b);
    const index = (percentile / 100) * (sorted.length - 1);
    const lower = Math.floor(index);
    const upper = Math.ceil(index);
    const weight = index - lower;
    
    return sorted[lower] * (1 - weight) + sorted[upper] * weight;
}

// Асимметрия (skewness)
function calculateSkewness(arr) {
    if (arr.length < 3) return 0;
    
    const n = arr.length;
    const mean = calculateMean(arr);
    const stdDev = calculateStdDev(arr);
    
    if (stdDev === 0) return 0;
    
    let sum = 0;
    for (let i = 0; i < n; i++) {
        sum += Math.pow((arr[i] - mean) / stdDev, 3);
    }
    
    return (n / ((n - 1) * (n - 2))) * sum;
}

// Эксцесс (kurtosis)
function calculateKurtosis(arr) {
    if (arr.length < 4) return 0;
    
    const n = arr.length;
    const mean = calculateMean(arr);
    const stdDev = calculateStdDev(arr);
    
    if (stdDev === 0) return 0;
    
    let sum = 0;
    for (let i = 0; i < n; i++) {
        sum += Math.pow((arr[i] - mean) / stdDev, 4);
    }
    
    const kurtosis = (n * (n + 1) / ((n - 1) * (n - 2) * (n - 3))) * sum;
    const correction = (3 * Math.pow(n - 1, 2)) / ((n - 2) * (n - 3));
    
    return kurtosis - correction;
}

// Обновление математической статистики в интерфейсе
function updateMathStats(violationsYear) {
    const studentCount = {};
    violationsYear.forEach(v => {
        studentCount[v.studentName] = (studentCount[v.studentName] || 0) + 1;
    });
    
    const counts = Object.values(studentCount);
    
    if (counts.length === 0) {
        document.getElementById('mathStatsContainer').innerHTML = `
            <div class="col-span-full text-center text-gray-500 py-8">
                ${translations[currentLang].noData}
            </div>
        `;
        return;
    }
    
    const mean = calculateMean(counts);
    const median = calculateMedian(counts);
    const stdDev = calculateStdDev(counts);
    const cv = calculateCoefficientOfVariation(counts);
    const quartiles = calculateQuartiles(counts);
    const outliers = findOutliers(counts);
    const skewness = calculateSkewness(counts);
    const kurtosis = calculateKurtosis(counts);
    
    const html = `
        <div class="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
            <p class="text-sm text-gray-600 mb-1">📊 ${translations[currentLang].mean || 'Среднее'}</p>
            <p class="text-2xl font-bold text-blue-600">${mean.toFixed(2)}</p>
        </div>
        
        <div class="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg">
            <p class="text-sm text-gray-600 mb-1">📈 ${translations[currentLang].stdDev || 'Ст. отклонение'}</p>
            <p class="text-2xl font-bold text-purple-600">${stdDev.toFixed(2)}</p>
        </div>
        
        <div class="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
            <p class="text-sm text-gray-600 mb-1">🎯 ${translations[currentLang].cv || 'Коэфф. вариации'}</p>
            <p class="text-2xl font-bold text-green-600">${cv.toFixed(1)}%</p>
        </div>
        
        <div class="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg">
            <p class="text-sm text-gray-600 mb-1">📦 ${translations[currentLang].iqr || 'IQR'}</p>
            <p class="text-2xl font-bold text-orange-600">${calculateIQR(counts).toFixed(2)}</p>
        </div>
        
        <div class="bg-gradient-to-br from-pink-50 to-pink-100 p-4 rounded-lg">
            <p class="text-sm text-gray-600 mb-1">Q1 / Q3</p>
            <p class="text-2xl font-bold text-pink-600">${quartiles.Q1.toFixed(1)} / ${quartiles.Q3.toFixed(1)}</p>
        </div>
        
        <div class="bg-gradient-to-br from-indigo-50 to-indigo-100 p-4 rounded-lg">
            <p class="text-sm text-gray-600 mb-1">⚠️ ${translations[currentLang].outliers || 'Выбросы'}</p>
            <p class="text-2xl font-bold text-indigo-600">${outliers.length}</p>
        </div>
        
        <div class="bg-gradient-to-br from-yellow-50 to-yellow-100 p-4 rounded-lg">
            <p class="text-sm text-gray-600 mb-1">↔️ ${translations[currentLang].skewness || 'Асимметрия'}</p>
            <p class="text-2xl font-bold text-yellow-600">${skewness.toFixed(2)}</p>
        </div>
        
        <div class="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-lg">
            <p class="text-sm text-gray-600 mb-1">📊 ${translations[currentLang].kurtosis || 'Эксцесс'}</p>
            <p class="text-2xl font-bold text-red-600">${kurtosis.toFixed(2)}</p>
        </div>
    `;
    
    document.getElementById('mathStatsContainer').innerHTML = html;
}

// Экспорт функций
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        calculateMean,
        calculateMedian,
        calculateMode,
        calculateStdDev,
        calculateVariance,
        calculateCoefficientOfVariation,
        calculateQuartiles,
        calculateIQR,
        findOutliers,
        calculateZScore,
        calculatePearsonCorrelation,
        calculateLinearRegression,
        calculateEMA,
        calculatePercentile,
        calculateSkewness,
        calculateKurtosis,
        updateMathStats
    };
}