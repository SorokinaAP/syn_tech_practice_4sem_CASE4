//КАЛЬКУЛЯТОР //

//ВСЕ ЭЛЕМЕНТЫ СТРАНИЦЫ

//Поля ввода
const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');

//Кнопки основных операций
const addBtn = document.getElementById('btn-add');//сложение
const subBtn = document.getElementById('btn-sub');//вычитание
const mulBtn = document.getElementById('btn-mul');//умножение
const divBtn = document.getElementById('btn-div');//деление
const powBtn = document.getElementById('btn-pow');//степень

//Дополнительные кнопки
const clearBtn = document.getElementById('btn-clear');//очистить всё
const clearHistoryBtn = document.getElementById('clearHistory');//очистить историю
const themeToggle = document.getElementById('themeToggle');//переключение темы

//Окно результата
const resultDiv = document.getElementById('result');

//Элементы истории
const historyList = document.getElementById('historyList');

//Элемент для отображения времени
const timeDisplay = document.getElementById('timeDisplay');

//ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ 

//Массив для хранения истории вычислений (10 записей)
let history = [];

//Переменная для запоминания последней операции
let lastOperation = 'add';

//Максимальное количество записей в истории
const MAX_HISTORY = 10;

//РАБОТА С ИСТОРИЕЙ 

function addToHistory(expression, result) 
{
    //Создаем объект записи с текущим временем
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
   
    const historyItem = 
	{
        expression: expression,
        result: result,
        time: timeStr
    };
   
    //Добавляем в начало массива (чтобы новые были сверху)
    history.unshift(historyItem);
   
    //Ограничиваем количество записей
    if (history.length > MAX_HISTORY) 
	{
        history.pop();
    }
   
    //Обновляем отображение истории
    updateHistoryDisplay();
}


//Обновляем отображение истории на странице

function updateHistoryDisplay() 
{
    //Если истории нет, показываем сообщение
    if (history.length === 0) 
	{
        historyList.innerHTML = '<div class="history-empty">📭 Пока нет операций</div>';
        return;
    }
   
    //Создаем HTML для каждой записи
    let html = '';
    for (let i = 0; i < history.length; i++) 
	{
        const item = history[i];
        html += `
            <div class="history-item">
                <span class="history-expression">${item.time} | ${item.expression}</span>
                <span class="history-result">= ${item.result}</span>
            </div>
        `;
    }
    historyList.innerHTML = html;
}

//Очищаем историю

function clearHistory() 
{
    history = [];
    updateHistoryDisplay();
}

//МАТЕМАТИЧЕСКИЕ ФУНКЦИИ 

//сложение

function add(a, b) 
{
    return a + b;
}

//вычитание

function subtract(a, b) 
{
    return a - b;
}

//умножение

function multiply(a, b) 
{
    return a * b;
}

//деление

function divide(a, b) 
{
    if (b === 0) 
	{
        return null; //null - ошибка деления на ноль
    }
    return a / b;
}

//возведение в степень

function power(a, b)
{
    return Math.pow(a, b);
}

//ПОЛУЧЕНИЕ ЧИСЕЛ ИЗ ПОЛЕЙ 

function getNumbers() 
{
    const str1 = num1Input.value.trim();
    const str2 = num2Input.value.trim();

    if (str1 === '' && str2 === '') 
	{
        return { success: false, error: '❌ Введите хотя бы одно число!' };
    }
   
    let num1 = null, num2 = null;
    let isValid = true;
    let errorMsg = '';
   
    if (str1 !== '') 
	{
        if (isNaN(str1)) 
		{
            isValid = false;
            errorMsg = `❌ " ${str1} " не является числом!`;
        } 
		else 
		{
            num1 = parseFloat(str1);
        }
    }
   
    if (str2 !== '') 
	{
        if (isNaN(str2)) 
		{
            isValid = false;
            errorMsg = `❌ " ${str2} " не является числом!`;
        } 
		else 
		{
            num2 = parseFloat(str2);
        }
    }
   
    if (!isValid) 
	{
        return { success: false, error: errorMsg };
    }
   
    return { success: true, num1: num1, num2: num2 };
}

//ОТОБРАЖЕНИЕ РЕЗУЛЬТАТА 

function showResult(value, isError = false) 
{
    resultDiv.textContent = value;
   
    if (isError) 
	{
        resultDiv.classList.add('error');
    } 
	else 
	{
        resultDiv.classList.remove('error');
    }
}

//ФОРМАТИРОВАНИЕ ЧИСЕЛ 

function formatNumber(num) 
{
    if (typeof num !== 'number') return num;
   
    if (Number.isInteger(num)) 
	{
        return num.toString();
    }

    return parseFloat(num.toFixed(8)).toString();
}

//ОСНОВНАЯ ФУНКЦИЯ ВЫЧИСЛЕНИЯ 

function calculate(operation) 
{
    const numbers = getNumbers();

    if (!numbers.success) 
	{
        showResult(numbers.error, true);
        return;
    }
   
    let result;
    let expression = '';
    let a = numbers.num1;
    let b = numbers.num2;
   
    switch (operation) 
	{
        case 'add':
            if (a === null) a = 0;
            if (b === null) b = 0;
            result = add(a, b);
            expression = `${formatNumber(a)} + ${formatNumber(b)}`;
            lastOperation = 'add';
            break;
           
        case 'subtract':
            if (a === null) a = 0;
            if (b === null) b = 0;
            result = subtract(a, b);
            expression = `${formatNumber(a)} - ${formatNumber(b)}`;
            lastOperation = 'subtract';
            break;
           
        case 'multiply':
            if (a === null) a = 0;
            if (b === null) b = 0;
            result = multiply(a, b);
            expression = `${formatNumber(a)} × ${formatNumber(b)}`;
            lastOperation = 'multiply';
            break;
           
        case 'divide':
            if (a === null) a = 0;
            if (b === null) b = 0;
            result = divide(a, b);
            if (result === null) 
			{
                showResult('❌ Ошибка: деление на ноль!', true);
                return;
            }
            expression = `${formatNumber(a)} ÷ ${formatNumber(b)}`;
            lastOperation = 'divide';
            break;
           
        case 'power':
            if (a === null) a = 0;
            if (b === null) b = 0;
            result = power(a, b);
            expression = `${formatNumber(a)} ^ ${formatNumber(b)}`;
            lastOperation = 'power';
            break;
           
        default:
            showResult('❌ Неизвестная операция', true);
            return;
    }
   
    //Форматируем результат
    const formattedResult = formatNumber(result);
    showResult(formattedResult, false);
   
    //Добавляем в историю
    addToHistory(expression, formattedResult);
}

//ОЧИСТКА ВСЕХ ПОЛЕЙ 

function clearAll() 
{
    num1Input.value = '';
    num2Input.value = '';
    showResult('0', false);
    num1Input.focus();
}

//ФУНКЦИИ ДЛЯ РАБОТЫ С ТЕМНОЙ ТЕМОЙ 

function toggleTheme() 
{
    document.body.classList.toggle('dark-theme');

    const isDark = document.body.classList.contains('dark-theme');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
	
//сохраняем выбранную тему
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}
//загрузка сохраненной темы

function loadSavedTheme() 
{
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') 
	{
        document.body.classList.add('dark-theme');
        themeToggle.textContent = '☀️';
    } else 
	{
        document.body.classList.remove('dark-theme');
        themeToggle.textContent = '🌙';
    }
}

//ОТОБРАЖЕНИЕ ТЕКУЩЕГО ВРЕМЕНИ 

function updateTime() 
{
    const now = new Date();
    const options = 
	{
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    timeDisplay.textContent = now.toLocaleString('ru-RU', options);
}

//обновление времени каждую секунду
updateTime();
setInterval(updateTime, 1000);

//ОБРАБОТЧИКИ СОБЫТИЙ ДЛЯ КНОПОК 

//Основные операции
addBtn.addEventListener('click', () => calculate('add'));
subBtn.addEventListener('click', () => calculate('subtract'));
mulBtn.addEventListener('click', () => calculate('multiply'));
divBtn.addEventListener('click', () => calculate('divide'));
powBtn.addEventListener('click', () => calculate('power'));

//Дополнительные операции
clearBtn.addEventListener('click', clearAll);
clearHistoryBtn.addEventListener('click', clearHistory);

//Переключение темы
themeToggle.addEventListener('click', toggleTheme);

//ОБРАБОТКА НАЖАТИЯ ENTER 
function handleEnterPress(event) 
{
    if (event.key === 'Enter') 
	{
        event.preventDefault();
        calculate(lastOperation);
    }
}

num1Input.addEventListener('keypress', handleEnterPress);
num2Input.addEventListener('keypress', handleEnterPress);

//АВТОМАТИЧЕСКАЯ ФИКСАЦИЯ ПОСЛЕДНЕЙ ОПЕРАЦИИ 

addBtn.addEventListener('click', () => lastOperation = 'add');
subBtn.addEventListener('click', () => lastOperation = 'subtract');
mulBtn.addEventListener('click', () => lastOperation = 'multiply');
divBtn.addEventListener('click', () => lastOperation = 'divide');
powBtn.addEventListener('click', () => lastOperation = 'power');

//Загружаем сохраненную тему
loadSavedTheme();