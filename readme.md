# 🔢 Arithmetic Calculator

A modern, elegant web-based calculator with a stunning gradient interface, smooth animations, and full keyboard support. Built with vanilla HTML, CSS, and JavaScript.

## ✨ Features

- **Complete Arithmetic Operations**: Addition, subtraction, multiplication, and division
- **Advanced Functions**: 
  - Percentage calculations
  - Decimal point support
  - Negative number handling
  - Delete (backspace) functionality
  - All Clear (AC) function
- **Dual Input Methods**: Full mouse/touch and keyboard support
- **Visual Feedback**: 
  - Ripple effect on button clicks
  - Active operator highlighting
  - Smooth animations and transitions
- **Smart Display**: 
  - Expression preview
  - Auto-scaling text for long results
  - Real-time calculation display
- **Accessibility**: 
  - ARIA labels for screen readers
  - Keyboard shortcuts
  - Focus indicators for navigation
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Error Handling**: Graceful error messages for invalid operations

## 🎨 Design Highlights

- **Gradient Theme**: Beautiful purple-to-pink gradient backgrounds
- **Glassmorphism**: Modern frosted glass effect on calculator body
- **Animated Elements**: Floating icons and pulsing background decorations
- **Dark Mode**: Sleek dark interface with high contrast
- **Smooth Transitions**: Buttery smooth animations throughout

## 🚀 Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- No dependencies or build tools required

### Installation

1. Clone or download the repository:
```bash
git clone <repository-url>
cd calculator
```

2. Ensure all files are in the same directory:
   - `project_calculator_codealpha.html`
   - `script_for_calculator.js`
   - `style_for_calculator.css`

3. Open `project_calculator_codealpha.html` in your web browser

**No setup needed!** The calculator works immediately.

## 📁 Project Structure

```
calculator/
│
├── project_calculator_codealpha.html    # Main HTML file
├── script_for_calculator.js             # Calculator logic
├── style_for_calculator.css             # Stylesheet
└── README.md                            # Documentation
```

## 🎯 Usage

### Mouse/Touch Controls

- **Number Buttons (0-9)**: Click to input numbers
- **Operators (+, −, ×, ÷)**: Click to perform operations
- **AC (All Clear)**: Reset calculator to initial state
- **Del (Delete)**: Remove last character
- **% (Percent)**: Convert result to percentage
- **= (Equals)**: Calculate and display result
- **Decimal (.)**: Add decimal point to numbers

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `0-9` | Input numbers |
| `+` | Addition |
| `-` | Subtraction |
| `*` or `×` | Multiplication |
| `/` or `÷` | Division |
| `%` | Percentage |
| `.` | Decimal point |
| `Enter` or `=` | Calculate result |
| `Escape` | Clear all |
| `Backspace` | Delete last character |

### Example Calculations

```
Basic: 5 + 3 = 8
Decimals: 10.5 × 2 = 21
Percentage: 200 % = 2 (2%)
Negative: -5 + 10 = 5
Complex: 15 + 20 × 2 = 55
```

## 🛠️ Technical Details

### Technologies Used

- **HTML5**: Semantic markup with ARIA accessibility
- **CSS3**: Grid layout, gradients, animations, backdrop-filter
- **JavaScript (ES6+)**: Class-based OOP, event handling

### Key Features Implementation

- **Calculator Class**: Object-oriented design with state management
- **Expression Parsing**: Real-time expression evaluation
- **Ripple Effect**: Dynamic ripple animation on button clicks
- **Operator Highlighting**: Visual feedback for active operations
- **Keyboard Integration**: Comprehensive keyboard event handling
- **Responsive Grid**: CSS Grid for flexible button layout

### Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📱 Responsive Breakpoints

- **Desktop**: > 768px (Full layout with side padding)
- **Tablet**: 480px - 768px (Adjusted navbar and spacing)
- **Mobile**: ≤ 479px (Compact layout, hidden tagline)

## 🎨 Customization

### Color Scheme

Modify CSS variables in `style_for_calculator.css`:

```css
:root {
    --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    --bg-primary: #0f0c29;
    --bg-secondary: #302b63;
    --bg-calculator: #1c1c1e;
    --bg-display: #000;
    --text-primary: #fff;
    --text-secondary: #d4d4d4;
    --btn-number: #333;
    --btn-operator: #ff9f0a;
    --btn-function: #a5a5a5;
    --focus-ring: #0a84ff;
}
```

### Button Layout

Modify the `.keypad` grid in CSS to change button arrangement:

```css
.keypad {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
}
```



```css
:root {
    --transition-speed: 0.3s; /* Change to your preference */
}
```
## ♿ Accessibility Features

- **Screen Reader Support**: ARIA labels on all interactive elements
- **Keyboard Navigation**: Full keyboard control without mouse
- **Focus Indicators**: Visible focus rings for navigation
- **Semantic HTML**: Proper role attributes
- **High Contrast**: Clear visual distinction between elements

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**CodeAlpha Project**

## 🙏 Acknowledgments

- Design inspired by iOS Calculator
- Gradient palettes from UI Gradients
- Icons: Unicode emoji for maximum compatibility

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For issues, questions, or contributions, please open an issue in the repository or contact the project maintainer.

---

**Calculate with style! 🧮✨**