// ===============================
// منع الأرقام العربية
// ===============================
function filterEnglishNumbers(input) {
    input.value = input.value.replace(/[٠-٩]/g, '');
    input.value = input.value.replace(/[^0-9.]/g, '');
}

// ===============================
// وظيفة التحويل الأساسية
// ===============================
function convertTemp(unit) {
    const celsiusInput = document.getElementById('celsius');
    const fahrenheitInput = document.getElementById('fahrenheit');
    const kelvinInput = document.getElementById('kelvin');

    let c = parseFloat(celsiusInput.value);
    let f = parseFloat(fahrenheitInput.value);
    let k = parseFloat(kelvinInput.value);

    if (unit === 'celsius' && !isNaN(c)) {
        f = (c * 9/5) + 32;
        k = c + 273.15;
    } else if (unit === 'fahrenheit' && !isNaN(f)) {
        c = (f - 32) * 5/9;
        k = c + 273.15;
    } else if (unit === 'kelvin' && !isNaN(k)) {
        c = k - 273.15;
        f = (c * 9/5) + 32;
    } else {
        if (unit === 'celsius') fahrenheitInput.value = kelvinInput.value = '';
        else if (unit === 'fahrenheit') celsiusInput.value = kelvinInput.value = '';
        else if (unit === 'kelvin') celsiusInput.value = fahrenheitInput.value = '';
        return;
    }

    if (unit !== 'celsius') celsiusInput.value = c.toFixed(1);
    if (unit !== 'fahrenheit') fahrenheitInput.value = f.toFixed(1);
    if (unit !== 'kelvin') kelvinInput.value = k.toFixed(1);
}

// ===============================
// التفاعلات (Clear + Toggle)
// ===============================
document.addEventListener("DOMContentLoaded", function() {

    const clearButton = document.getElementById('clear-btn');
    clearButton.addEventListener('click', () => {
        celsius.value = fahrenheit.value = kelvin.value = '';
    });

    const toggleButton = document.getElementById('toggle-btn');
    const converterContainer = document.getElementById('converter-container');

    toggleButton.addEventListener('click', () => {
        converterContainer.classList.toggle('show');
        toggleButton.textContent =
            converterContainer.classList.contains('show')
            ? 'إخفاء المحول'
            : 'إظهار المحول';
    });

    converterContainer.classList.add('show');
});