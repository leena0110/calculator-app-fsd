import React, { useState, useEffect, useCallback } from 'react';
import './App.css';

function App() {
  // Calculator state
  const [currentDisplay, setCurrentDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  // Get operator symbol for display
  const getOperatorSymbol = (op) => {
    switch (op) {
      case 'add': return '+';
      case 'subtract': return '−';
      case 'multiply': return '×';
      case 'divide': return '÷';
      default: return op;
    }
  };

  // Input a number - FIXED with useCallback
  const inputNumber = useCallback((num) => {
    if (waitingForNewValue) {
      setCurrentDisplay(num);
      setWaitingForNewValue(false);
    } else {
      setCurrentDisplay(currentDisplay === '0' ? num : currentDisplay + num);
    }
  }, [currentDisplay, waitingForNewValue]);

  // Input a decimal point - FIXED with useCallback
  const inputDecimal = useCallback(() => {
    if (waitingForNewValue) {
      setCurrentDisplay('0.');
      setWaitingForNewValue(false);
    } else if (!currentDisplay.includes('.')) {
      setCurrentDisplay(currentDisplay + '.');
    }
  }, [currentDisplay, waitingForNewValue]);

  // Perform calculation
  const calculate = (firstValue, secondValue, operator) => {
    switch (operator) {
      case 'add': return firstValue + secondValue;
      case 'subtract': return firstValue - secondValue;
      case 'multiply': return firstValue * secondValue;
      case 'divide': 
        if (secondValue === 0) {
          alert("Cannot divide by zero!");
          return firstValue;
        }
        return firstValue / secondValue;
      default: return secondValue;
    }
  };

  // Handle operators - FIXED with useCallback
  const handleOperator = useCallback((nextOperator) => {
    const inputValue = parseFloat(currentDisplay);
    
    if (operator && waitingForNewValue) {
      setOperator(nextOperator);
      setExpression(expression.slice(0, -3) + getOperatorSymbol(nextOperator) + ' ');
      return;
    }
    
    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operator) {
      const result = calculate(previousValue, inputValue, operator);
      setCurrentDisplay(`${parseFloat(result.toFixed(10))}`);
      setPreviousValue(result);
    }
    
    setWaitingForNewValue(true);
    setOperator(nextOperator);
    setExpression(`${currentDisplay} ${getOperatorSymbol(nextOperator)} `);
  }, [currentDisplay, expression, operator, previousValue, waitingForNewValue]);

  // Handle equals - FIXED with useCallback
  const handleEquals = useCallback(() => {
    const inputValue = parseFloat(currentDisplay);
    
    if (operator && previousValue !== null) {
      const result = calculate(previousValue, inputValue, operator);
      setCurrentDisplay(`${parseFloat(result.toFixed(10))}`);
      setExpression(`${expression} ${inputValue} =`);
      setPreviousValue(null);
      setOperator(null);
      setWaitingForNewValue(true);
    }
  }, [currentDisplay, expression, operator, previousValue]);

  // Reset calculator
  const resetCalculator = () => {
    setCurrentDisplay('0');
    setExpression('');
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNewValue(false);
  };

  // Handle backspace - FIXED with useCallback
  const handleBackspace = useCallback(() => {
    if (currentDisplay.length > 1) {
      setCurrentDisplay(currentDisplay.slice(0, -1));
    } else {
      setCurrentDisplay('0');
    }
  }, [currentDisplay]);

  // Handle keyboard input - FIXED dependencies
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (['0','1','2','3','4','5','6','7','8','9','.','+','-','*','/','Enter','=','Escape','Delete','Backspace'].includes(event.key)) {
        event.preventDefault();
      }
      
      if (event.key >= '0' && event.key <= '9') {
        inputNumber(event.key);
      } else if (event.key === '.') {
        inputDecimal();
      } else if (event.key === '+') {
        handleOperator('add');
      } else if (event.key === '-') {
        handleOperator('subtract');
      } else if (event.key === '*') {
        handleOperator('multiply');
      } else if (event.key === '/') {
        event.preventDefault();
        handleOperator('divide');
      } else if (event.key === 'Enter' || event.key === '=') {
        handleEquals();
      } else if (event.key === 'Escape' || event.key === 'Delete') {
        resetCalculator();
      } else if (event.key === 'Backspace') {
        handleBackspace();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [inputNumber, inputDecimal, handleOperator, handleEquals, handleBackspace]);

  // Add background image style - REMOVED GAME BUTTON
  const appStyle = {
    backgroundImage: `url(${process.env.PUBLIC_URL}/program-bg.jpg)`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundAttachment: 'fixed'
  };

  return (
    <div id="root" style={appStyle}>
      <div className="container">
        <header>
          <h1 id="mainTitle"><i className="fas fa-calculator"></i> Calculator Pro</h1>
          <p id="mainSubtitle">Basic Calculator</p> {/* Changed subtitle */}
        </header>
        
        <div className="calculator-container">
          <div className="calculator" id="calculatorSection">
            <div className="display">
              <div className="display-expression" id="expression">{expression}</div>
              <div className="display-current" id="display">{currentDisplay}</div>
            </div>
            
            <div className="buttons">
              {/* Operators */}
              <button className="btn btn-clear" onClick={resetCalculator}>C</button>
              <button className="btn btn-clear" onClick={handleBackspace}>⌫</button>
              <button className="btn btn-operator" onClick={() => handleOperator('divide')}>/</button>
              <button className="btn btn-operator" onClick={() => handleOperator('multiply')}>×</button>
              
              {/* Numbers */}
              <button className="btn btn-number" onClick={() => inputNumber('7')}>7</button>
              <button className="btn btn-number" onClick={() => inputNumber('8')}>8</button>
              <button className="btn btn-number" onClick={() => inputNumber('9')}>9</button>
              <button className="btn btn-operator" onClick={() => handleOperator('subtract')}>-</button>
              
              <button className="btn btn-number" onClick={() => inputNumber('4')}>4</button>
              <button className="btn btn-number" onClick={() => inputNumber('5')}>5</button>
              <button className="btn btn-number" onClick={() => inputNumber('6')}>6</button>
              <button className="btn btn-operator" onClick={() => handleOperator('add')}>+</button>
              
              <button className="btn btn-number" onClick={() => inputNumber('1')}>1</button>
              <button className="btn btn-number" onClick={() => inputNumber('2')}>2</button>
              <button className="btn btn-number" onClick={() => inputNumber('3')}>3</button>
              
              {/* Bottom row - REMOVED GAME BUTTON */}
              <button className="btn btn-number" onClick={() => inputNumber('0')}>0</button>
              <button className="btn btn-number" onClick={inputDecimal}>.</button>
              <button className="btn btn-equals" onClick={handleEquals}>=</button>
              
              {/* REMOVED: Game button - This is Calculator only version */}
              {/* If you want an empty space, you can add a placeholder button */}
              <button className="btn btn-number" style={{visibility: 'hidden'}}>
                {/* Hidden placeholder */}
              </button>
            </div>
          </div>
        </div>
        
        <div className="footer">
          <p>Calculator Program (React Version)</p>
        </div>
      </div>
    </div>
  );
}

export default App;