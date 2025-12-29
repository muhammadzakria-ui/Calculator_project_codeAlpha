  class Calculator {
            constructor() {
                this.expression = '';
                this.result = '0';
                this.lastOperator = null;
                this.shouldResetDisplay = false;
                
                this.expressionDisplay = document.getElementById('expression');
                this.resultDisplay = document.getElementById('result');
                
                this.initializeEventListeners();
            }

            initializeEventListeners() {
                document.querySelectorAll('.btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        this.handleButtonClick(e.currentTarget);
                        this.createRipple(e);
                    });
                });

                document.addEventListener('keydown', (e) => this.handleKeyboard(e));
            }

            createRipple(e) {
                const button = e.currentTarget;
                const ripple = document.createElement('span');
                const rect = button.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;

                ripple.style.width = ripple.style.height = `${size}px`;
                ripple.style.left = `${x}px`;
                ripple.style.top = `${y}px`;
                ripple.classList.add('ripple');

                button.appendChild(ripple);
                setTimeout(() => ripple.remove(), 600);
            }

            handleButtonClick(button) {
                const value = button.dataset.value;
                const action = button.dataset.action;

                if (value) {
                    this.appendValue(value);
                } else if (action) {
                    this.handleAction(action);
                }

                this.updateDisplay();
            }

            handleKeyboard(e) {
                const key = e.key;

                if (/[0-9+\-*/.=%]/.test(key) || ['Enter', 'Escape', 'Backspace'].includes(key)) {
                    e.preventDefault();
                }

                if (/[0-9.]/.test(key)) {
                    this.appendValue(key);
                } else if (key === '+') {
                    this.handleAction('add');
                } else if (key === '-') {
                    this.handleAction('subtract');
                } else if (key === '*' || key === '×') {
                    this.handleAction('multiply');
                } else if (key === '/' || key === '÷') {
                    this.handleAction('divide');
                } else if (key === '%') {
                    this.handleAction('percent');
                } else if (key === 'Enter' || key === '=') {
                    this.handleAction('equals');
                } else if (key === 'Escape') {
                    this.handleAction('clear');
                } else if (key === 'Backspace') {
                    this.handleAction('delete');
                }

                this.updateDisplay();
            }

            appendValue(value) {
                if (this.shouldResetDisplay) {
                    this.expression = '';
                    this.shouldResetDisplay = false;
                }

                if (value === '.') {
                    const lastNumber = this.expression.split(/[+\-×÷]/).pop();
                    if (lastNumber.includes('.')) return;
                    if (!lastNumber) {
                        this.expression += '0';
                    }
                }

                this.expression += value;
                this.result = this.expression || '0';
                this.clearOperatorActive();
            }

            handleAction(action) {
                switch (action) {
                    case 'clear':
                        this.clear();
                        break;
                    case 'delete':
                        this.delete();
                        break;
                    case 'percent':
                        this.percent();
                        break;
                    case 'add':
                        this.addOperator('+');
                        break;
                    case 'subtract':
                        this.addOperator('−');
                        break;
                    case 'multiply':
                        this.addOperator('×');
                        break;
                    case 'divide':
                        this.addOperator('÷');
                        break;
                    case 'equals':
                        this.calculate();
                        break;
                }
            }

            clear() {
                this.expression = '';
                this.result = '0';
                this.lastOperator = null;
                this.shouldResetDisplay = false;
                this.clearOperatorActive();
            }

            delete() {
                if (this.shouldResetDisplay) {
                    this.clear();
                    return;
                }
                this.expression = this.expression.slice(0, -1);
                this.result = this.expression || '0';
            }

            percent() {
                if (!this.expression) return;
                try {
                    const value = eval(this.expression.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-'));
                    this.result = (value / 100).toString();
                    this.expression = this.result;
                } catch {
                    this.result = 'Error';
                }
            }

            addOperator(operator) {
                if (this.shouldResetDisplay && this.result !== 'Error') {
                    this.expression = this.result;
                    this.shouldResetDisplay = false;
                }

                if (!this.expression) {
                    if (operator === '−') {
                        this.expression = '-';
                    }
                    return;
                }

                const lastChar = this.expression.slice(-1);
                if (['+', '−', '×', '÷'].includes(lastChar)) {
                    this.expression = this.expression.slice(0, -1) + operator;
                } else {
                    this.expression += operator;
                }

                this.lastOperator = operator;
                this.setOperatorActive(operator);
            }

            calculate() {
                if (!this.expression) return;

                try {
                    const jsExpression = this.expression
                        .replace(/×/g, '*')
                        .replace(/÷/g, '/')
                        .replace(/−/g, '-');

                    const result = eval(jsExpression);
                    
                    this.result = Number.isFinite(result) 
                        ? (Math.abs(result) < 1e-10 ? '0' : result.toString())
                        : 'Error';
                    
                    this.expression = this.result;
                    this.shouldResetDisplay = true;
                } catch {
                    this.result = 'Error';
                    this.expression = '';
                }

                this.clearOperatorActive();
            }

            setOperatorActive(operator) {
                this.clearOperatorActive();
                const operatorMap = {
                    '+': 'add',
                    '−': 'subtract',
                    '×': 'multiply',
                    '÷': 'divide'
                };
                const button = document.querySelector(`[data-action="${operatorMap[operator]}"]`);
                if (button) button.classList.add('active');
            }

            clearOperatorActive() {
                document.querySelectorAll('.operator.active').forEach(btn => {
                    btn.classList.remove('active');
                });
            }

            updateDisplay() {
                this.expressionDisplay.textContent = this.expression || '';
                this.resultDisplay.textContent = this.result;

                if (this.result.length > 10) {
                    this.resultDisplay.classList.add('shrink');
                } else {
                    this.resultDisplay.classList.remove('shrink');
                }
            }
        }

        new Calculator();