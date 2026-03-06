import React, { useState } from 'react';

const Calculator = () => {
  const [displayValue, setDisplayValue] = useState('0');
  const [firstOperand, setFirstOperand] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);

  const inputDigit = (digit) => {
    if (waitingForSecondOperand) {
      setDisplayValue(String(digit));
      setWaitingForSecondOperand(false);
    } else {
      setDisplayValue(displayValue === '0' ? String(digit) : displayValue + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForSecondOperand) {
      setDisplayValue('0.');
      setWaitingForSecondOperand(false);
      return;
    }
    if (!displayValue.includes('.')) {
      setDisplayValue(displayValue + '.');
    }
  };

  const clearCalculator = () => {
    setDisplayValue('0');
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };

  const performCalculation = (op, firstNum, secondNum) => {
    switch (op) {
      case '+':
        return firstNum + secondNum;
      case '-':
        return firstNum - secondNum;
      case '*':
        return firstNum * secondNum;
      case '/':
        return firstNum / secondNum;
      default:
        return secondNum;
    }
  };

  const handleOperator = (nextOperator) => {
    const inputValue = parseFloat(displayValue);

    if (operator && waitingForSecondOperand) {
      setOperator(nextOperator);
      return;
    }

    if (firstOperand === null) {
      setFirstOperand(inputValue);
    } else if (operator) {
      const result = performCalculation(operator, firstOperand, inputValue);
      setDisplayValue(String(parseFloat(result.toFixed(7)))); // Limit decimals for display
      setFirstOperand(result);
    }

    setWaitingForSecondOperand(true);
    setOperator(nextOperator);
  };

  const handleEquals = () => {
    if (firstOperand === null || operator === null || waitingForSecondOperand) {
      return;
    }

    const inputValue = parseFloat(displayValue);
    const result = performCalculation(operator, firstOperand, inputValue);

    setDisplayValue(String(parseFloat(result.toFixed(7))));
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(true);
  };

  const buttons = [
    { label: 'AC', className: 'col-span-2 bg-red-500 hover:bg-red-600', onClick: clearCalculator },
    { label: '/', className: 'bg-orange-500 hover:bg-orange-600', onClick: () => handleOperator('/') },
    { label: '*', className: 'bg-orange-500 hover:bg-orange-600', onClick: () => handleOperator('*') },
    { label: '7', onClick: () => inputDigit(7) },
    { label: '8', onClick: () => inputDigit(8) },
    { label: '9', onClick: () => inputDigit(9) },
    { label: '-', className: 'bg-orange-500 hover:bg-orange-600', onClick: () => handleOperator('-') },
    { label: '4', onClick: () => inputDigit(4) },
    { label: '5', onClick: () => inputDigit(5) },
    { label: '6', onClick: () => inputDigit(6) },
    { label: '+', className: 'bg-orange-500 hover:bg-orange-600', onClick: () => handleOperator('+') },
    { label: '1', onClick: () => inputDigit(1) },
    { label: '2', onClick: () => inputDigit(2) },
    { label: '3', onClick: () => inputDigit(3) },
    { label: '=', className: 'row-span-2 bg-blue-500 hover:bg-blue-600', onClick: handleEquals },
    { label: '0', className: 'col-span-2', onClick: () => inputDigit(0) },
    { label: '.', onClick: inputDecimal },
  ];

  return (
    <div className="calculator w-full max-w-xs mx-auto bg-gray-900 rounded-xl shadow-2xl overflow-hidden">
      <div className="calculator-display bg-gray-800 text-white text-right p-6 text-5xl font-light tracking-wide truncate">
        {displayValue}
      </div>
      <div className="calculator-keys grid grid-cols-4 gap-2 p-4">
        {buttons.map((button, index) => (
          <button
            key={index}
            className={`flex items-center justify-center p-4 text-3xl font-semibold text-white bg-gray-700 rounded-lg shadow-md hover:bg-gray-600 transition-colors duration-200
              ${button.className || ''}`}
            onClick={button.onClick}
          >
            {button.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Calculator;
