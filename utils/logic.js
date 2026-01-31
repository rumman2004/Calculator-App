// Pure function to calculate result
export const calculate = (first, second, operator) => {
    const a = typeof first === 'number' ? first : parseFloat(first);
    const b = typeof second === 'number' ? second : parseFloat(second);

    if (isNaN(a) || isNaN(b)) return 0;

    switch (operator) {
        case '+':
            return a + b;
        case '-':
            return a - b;
        case 'x':
        case '*':
            return a * b;
        case '/':
            if (b === 0) return 'Error';
            return a / b;
        case '^':
            return Math.pow(a, b);
        case 'mod':
            return a % b;
        default:
            return b;
    }
};

// Scientific calculations
export const scientificCalculate = (operation, value, angleMode = 'DEG') => {
    const toRadians = (deg) => (deg * Math.PI) / 180;
    const toDegrees = (rad) => (rad * 180) / Math.PI;

    // Convert to radians if in degree mode for trig functions
    const angle = angleMode === 'DEG' ? toRadians(value) : value;

    switch (operation) {
        case 'sin':
            return Math.sin(angle);
        case 'cos':
            return Math.cos(angle);
        case 'tan':
            return Math.tan(angle);
        case 'asin':
            const asinResult = Math.asin(value);
            return angleMode === 'DEG' ? toDegrees(asinResult) : asinResult;
        case 'acos':
            const acosResult = Math.acos(value);
            return angleMode === 'DEG' ? toDegrees(acosResult) : acosResult;
        case 'atan':
            const atanResult = Math.atan(value);
            return angleMode === 'DEG' ? toDegrees(atanResult) : atanResult;
        case 'ln':
            return Math.log(value);
        case 'log':
            return Math.log10(value);
        case '√':
            return Math.sqrt(value);
        case 'x²':
            return value * value;
        case 'x³':
            return value * value * value;
        case '1/x':
            if (value === 0) return 'Error';
            return 1 / value;
        case 'e^x':
            return Math.exp(value);
        case '10^x':
            return Math.pow(10, value);
        case 'π':
            return Math.PI;
        case 'e':
            return Math.E;
        case '!':
            return factorial(Math.floor(value));
        case 'abs':
            return Math.abs(value);
        default:
            return value;
    }
};

// Factorial helper
const factorial = (n) => {
    if (n < 0) return 'Error';
    if (n === 0 || n === 1) return 1;
    if (n > 170) return Infinity; // Prevent overflow
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
};

// Formatter to prevent long decimals
export const formatResult = (number) => {
    if (number === 'Error' || number === Infinity || number === -Infinity) {
        return 'Error';
    }

    if (isNaN(number)) return 'Error';

    const result = String(number);

    // Handle very large or very small numbers with scientific notation
    if (Math.abs(number) > 1e10 || (Math.abs(number) < 1e-6 && number !== 0)) {
        return number.toExponential(6);
    }

    if (result.length > 12) {
        return String(Number(number).toPrecision(10));
    }

    return result;
};