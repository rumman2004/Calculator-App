import { useState, useEffect } from 'react';
import { calculate, formatResult, scientificCalculate } from '../utils/logic';

export default function useCalculator() {
    const [current, setCurrent] = useState('0');
    const [equation, setEquation] = useState('');
    const [isDone, setIsDone] = useState(false);
    const [history, setHistory] = useState([]);
    const [memory, setMemory] = useState(0);
    const [isScientific, setIsScientific] = useState(false);
    const [angleMode, setAngleMode] = useState('DEG'); // DEG or RAD

    // Load history from storage on mount
    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        try {
            // In a real app, you'd use AsyncStorage
            // const savedHistory = await AsyncStorage.getItem('calcHistory');
            // if (savedHistory) setHistory(JSON.parse(savedHistory));
        } catch (error) {
            console.log('Error loading history:', error);
        }
    };

    const saveToHistory = (expr, result) => {
        const newEntry = {
            id: Date.now(),
            expression: expr,
            result: result,
            timestamp: new Date().toLocaleString(),
        };
        const newHistory = [newEntry, ...history].slice(0, 50); // Keep last 50
        setHistory(newHistory);

        // Save to storage
        try {
            // AsyncStorage.setItem('calcHistory', JSON.stringify(newHistory));
        } catch (error) {
            console.log('Error saving history:', error);
        }
    };

    const clearHistory = () => {
        setHistory([]);
        try {
            // AsyncStorage.removeItem('calcHistory');
        } catch (error) {
            console.log('Error clearing history:', error);
        }
    };

    const toggleScientific = () => {
        setIsScientific(!isScientific);
    };

    const toggleAngleMode = () => {
        setAngleMode(angleMode === 'DEG' ? 'RAD' : 'DEG');
    };

    const handlePress = (btn) => {
        // 1. Reset
        if (btn === 'AC') {
            setCurrent('0');
            setEquation('');
            setIsDone(false);
            return;
        }

        // 2. Backspace
        if (btn === '⌫') {
            if (isDone) {
                setCurrent('0');
                setIsDone(false);
            } else if (current.length > 1) {
                setCurrent(current.slice(0, -1));
            } else {
                setCurrent('0');
            }
            return;
        }

        // 3. Memory Operations
        if (btn === 'MC') {
            setMemory(0);
            return;
        }
        if (btn === 'MR') {
            setCurrent(String(memory));
            setIsDone(false);
            return;
        }
        if (btn === 'M+') {
            setMemory(memory + parseFloat(current || 0));
            return;
        }
        if (btn === 'M-') {
            setMemory(memory - parseFloat(current || 0));
            return;
        }

        // 4. Scientific Functions
        if (['sin', 'cos', 'tan', 'ln', 'log', '√', 'x²', 'x³', '1/x', 'e^x', '10^x', 'π', 'e'].includes(btn)) {
            const result = scientificCalculate(btn, parseFloat(current), angleMode);
            const expr = `${btn}(${current})`;
            setCurrent(String(formatResult(result)));
            setEquation(expr);
            saveToHistory(expr, String(formatResult(result)));
            setIsDone(true);
            return;
        }

        // 5. Percentage
        if (btn === '%') {
            const result = parseFloat(current) / 100;
            setCurrent(String(formatResult(result)));
            return;
        }

        // 6. Operators
        if (['+', '-', 'x', '/', '^', 'mod'].includes(btn)) {
            if (isDone) {
                setEquation(current + ' ' + btn + ' ');
                setCurrent('0');
                setIsDone(false);
            } else {
                setEquation(equation + current + ' ' + btn + ' ');
                setCurrent('0');
            }
            return;
        }

        // 7. Calculate (=)
        if (btn === '=') {
            const fullExpression = equation + current;
            const parts = fullExpression.split(' ').filter(p => p !== '');

            if (parts.length >= 3) {
                try {
                    let result = parseFloat(parts[0]);

                    for (let i = 1; i < parts.length; i += 2) {
                        const operator = parts[i];
                        const nextNum = parseFloat(parts[i + 1]);
                        result = calculate(result, nextNum, operator);
                    }

                    const formattedResult = String(formatResult(result));
                    setCurrent(formattedResult);
                    saveToHistory(fullExpression, formattedResult);
                    setEquation(fullExpression);
                    setIsDone(true);
                } catch (error) {
                    setCurrent('Error');
                    setIsDone(true);
                }
            }
            return;
        }

        // 8. Numbers and Decimal
        if (isDone) {
            setCurrent(btn);
            setEquation('');
            setIsDone(false);
        } else {
            if (btn === '.' && current.includes('.')) return;
            if (current === '0' && btn !== '.') {
                setCurrent(btn);
            } else {
                setCurrent(current + btn);
            }
        }
    };

    return {
        displayValue: current,
        equation: equation,
        handlePress,
        history,
        clearHistory,
        isScientific,
        toggleScientific,
        angleMode,
        toggleAngleMode,
        memory,
    };
}