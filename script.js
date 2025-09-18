function createLines() {
const numberInput = document.getElementById('numberInput');
const startInput = document.getElementById('startInput');
const ratioInput = document.getElementById('ratioInput');
const output = document.getElementById('output');
const numberOfLines = parseInt(numberInput.value);
const startValue = parseFloat(startInput.value);
const ratio = parseFloat(ratioInput.value);

output.innerHTML = '';

if (!isNaN(numberOfLines) && numberOfLines > 0 && !isNaN(startValue) && !isNaN(ratio)) {
    let currentValue = startValue;
    for (let i = 1; i < numberOfLines+1; i++) {
        const line = document.createElement('div');
        currentValue *= ratio;
        line.className = 'line';
        line.innerText = `${i} ступень: ${Math.round(currentValue)}₽`;
        output.appendChild(line);
        
    }
    
    const resultLine = document.createElement('div');
    resultLine.className = 'line result';
    resultLine.innerText = `Итог лесенки: ${Math.round(currentValue)}₽`;
    output.appendChild(resultLine);
} else {
    alert('Пожалуйста, введите корректные значения.');
}
}