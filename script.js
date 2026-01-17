// Получение элементов DOM
const weightInput = document.getElementById('weight');
const heightInput = document.getElementById('height');
const calculateBtn = document.getElementById('calculateBtn');
const resultDiv = document.getElementById('result');
const bmiValueSpan = document.getElementById('bmiValue');
const bmiCategoryDiv = document.getElementById('bmiCategory');
const bmiDescriptionDiv = document.getElementById('bmiDescription');

// Категории BMI
const bmiCategories = {
    underweight: {
        min: 0,
        max: 18.5,
        label: 'Недостаточный вес',
        description: 'Рекомендуется проконсультироваться с врачом и набрать вес здоровым способом.'
    },
    normal: {
        min: 18.5,
        max: 25,
        label: 'Нормальный вес',
        description: 'Отличный результат! Поддерживайте здоровый образ жизни и правильное питание.'
    },
    overweight: {
        min: 25,
        max: 30,
        label: 'Избыточный вес',
        description: 'Рекомендуется увеличить физическую активность и скорректировать питание.'
    },
    obese: {
        min: 30,
        max: Infinity,
        label: 'Ожирение',
        description: 'Рекомендуется обратиться к врачу для составления плана снижения веса.'
    }
};

// Функция расчета BMI
function calculateBMI(weight, height) {
    if (!weight || !height || weight <= 0 || height <= 0) {
        return null;
    }
    
    // Конвертируем рост из см в метры
    const heightInMeters = height / 100;
    
    // Формула BMI: вес (кг) / (рост (м))²
    const bmi = weight / (heightInMeters * heightInMeters);
    
    return Math.round(bmi * 10) / 10; // Округляем до одного знака после запятой
}

// Функция определения категории BMI
function getBMICategory(bmi) {
    if (bmi < bmiCategories.underweight.max) {
        return 'underweight';
    } else if (bmi < bmiCategories.normal.max) {
        return 'normal';
    } else if (bmi < bmiCategories.overweight.max) {
        return 'overweight';
    } else {
        return 'obese';
    }
}

// Функция отображения результата
function displayResult(bmi) {
    const category = getBMICategory(bmi);
    const categoryInfo = bmiCategories[category];
    
    // Обновляем значение BMI
    bmiValueSpan.textContent = bmi;
    
    // Обновляем категорию
    bmiCategoryDiv.textContent = categoryInfo.label;
    bmiCategoryDiv.className = 'bmi-category ' + category;
    
    // Обновляем описание
    bmiDescriptionDiv.textContent = categoryInfo.description;
    
    // Показываем результат
    resultDiv.classList.remove('hidden');
    
    // Плавная прокрутка к результату
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Функция валидации ввода
function validateInput() {
    const weight = parseFloat(weightInput.value);
    const height = parseFloat(heightInput.value);
    
    // Очищаем предыдущие ошибки
    weightInput.style.borderColor = '#e0e0e0';
    heightInput.style.borderColor = '#e0e0e0';
    
    let isValid = true;
    
    if (!weight || weight <= 0 || weight > 500) {
        weightInput.style.borderColor = '#dc3545';
        isValid = false;
    }
    
    if (!height || height <= 0 || height > 250) {
        heightInput.style.borderColor = '#dc3545';
        isValid = false;
    }
    
    return isValid;
}

// Функция обработки расчета
function handleCalculate() {
    // Скрываем предыдущий результат
    resultDiv.classList.add('hidden');
    
    // Валидация
    if (!validateInput()) {
        alert('Пожалуйста, введите корректные значения веса (1-500 кг) и роста (50-250 см)');
        return;
    }
    
    const weight = parseFloat(weightInput.value);
    const height = parseFloat(heightInput.value);
    
    // Расчет BMI
    const bmi = calculateBMI(weight, height);
    
    if (bmi === null) {
        alert('Ошибка при расчете. Проверьте введенные данные.');
        return;
    }
    
    // Отображение результата
    displayResult(bmi);
}

// Обработчик клика на кнопку расчета
calculateBtn.addEventListener('click', handleCalculate);

// Обработчики нажатия Enter в полях ввода
weightInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        handleCalculate();
    }
});

heightInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        handleCalculate();
    }
});

// Обработчики для очистки ошибок при вводе
weightInput.addEventListener('input', function() {
    if (this.style.borderColor === 'rgb(220, 53, 69)') {
        this.style.borderColor = '#e0e0e0';
    }
});

heightInput.addEventListener('input', function() {
    if (this.style.borderColor === 'rgb(220, 53, 69)') {
        this.style.borderColor = '#e0e0e0';
    }
});
