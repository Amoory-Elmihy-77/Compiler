# 🧠 Compiler Project - Scanner & Parser

A complete compiler implementation with **Lexical Analysis (Scanner)** and **Syntax Analysis (Parser)** built from scratch in Node.js with no third-party libraries.

## 📋 Overview

This project implements:
1. **Scanner** - Converts source code into tokens
2. **Parser** - Analyzes tokens according to grammar rules
3. **GUI** - Web-based interface for interactive testing

## 🏗️ Architecture

```
Source Code → Scanner (Lexical Analysis) → Tokens → Parser (Syntax Analysis) → Parse Tree / Result
```

## 📂 Project Structure

```
compiler-project/
├── scanner.js          # Lexical analysis (Scanner)
├── parser.js           # Syntax analysis (Parser)
├── server.js           # HTTP server
├── index.html          # Web GUI
├── package.json        # Project metadata
└── README.md          # This file
```

## 🚀 Running the Project

### Prerequisites
- Node.js (v12 or higher)

### Installation & Startup

```bash
# Navigate to project directory
cd "path/to/compiler-project"

# Start the server
npm start
# or
node server.js
```

The server will start on `http://localhost:3000`

Open your browser and navigate to `http://localhost:3000`

## 📝 Supported Grammar

The compiler supports a **C-like grammar** with the following structure:

### Grammar Rules (Left Recursion Removed)

```
Program     → Stmt_list
Stmt_list   → Stmt Stmt_list | ε

Stmt        → id = math_expr ;
            | IF ( logic_expr ) Stmt
            | WHILE ( logic_expr ) { Stmt_list }

math_expr   → term math_expr'
math_expr'  → + term math_expr' | - term math_expr' | ε

term        → factor term'
term'       → * factor term' | / factor term' | ε

factor      → number | id | ( math_expr )

logic_expr  → math_expr relop math_expr
relop       → > | >= | < | <= | == | !=
```

## 🔤 Supported Tokens

| Token Type | Examples | Description |
|-----------|----------|-------------|
| **ID** | `a`, `x`, `total` | Identifiers (variable names) |
| **NUM** | `5`, `10.5`, `3.14` | Numbers (integer or float) |
| **Keywords** | `IF`, `WHILE`, `ELSE`, `DO` | Reserved keywords |
| **Operators** | `+`, `-`, `*`, `/` | Arithmetic operators |
| **Relational** | `>`, `<`, `>=`, `<=`, `==`, `!=` | Comparison operators |
| **Symbols** | `;`, `(`, `)`, `{`, `}`, `=` | Special symbols |

## 💡 Usage Examples

### Example 1: Simple Assignment
```
a = 5;
b = 10;
c = a + b;
```

**Output:**
- Tokens: `a`, `=`, `5`, `;`, `b`, `=`, `10`, `;`, `c`, `=`, `a`, `+`, `b`, `;`
- Parse Result: ✓ Success

### Example 2: Conditional Statement
```
IF (x > 5)
{
  y = x * 2;
}
```

**Output:**
- Scanned and parsed successfully
- Parse tree shows IF structure with logic expression and statement block

### Example 3: Loop
```
WHILE (count > 0)
{
  sum = sum + count;
  count = count - 1;
}
```

**Output:**
- Scanned and parsed successfully
- Parse tree shows WHILE loop structure

### Example 4: Complex Expression
```
result = (a + b) * (c - d) / e;
```

**Output:**
- All operators and parentheses handled correctly
- Respects operator precedence (multiplication/division before addition/subtraction)

## 🎯 Features

### Scanner
✅ Character-by-character input reading  
✅ Whitespace handling  
✅ Identifier recognition (letter + alphanumeric)  
✅ Number recognition (integer and float)  
✅ Operator recognition (single and double character)  
✅ Keyword detection  
✅ Line and column tracking  
✅ Token output as table  

### Parser
✅ Recursive Descent Parsing  
✅ Left recursion removal  
✅ Lookahead token checking  
✅ Error detection and reporting  
✅ Parse tree generation  
✅ Operator precedence handling  

### GUI
✅ Real-time code input  
✅ One-click Scanner analysis  
✅ One-click Parser analysis  
✅ Lexical table display  
✅ Parse tree visualization  
✅ Error messages  
✅ Responsive design  
✅ Beautiful UI with gradients and animations  

## 🧪 Test Cases

Try these examples in the GUI:

**Valid Programs:**
```javascript
a = 1;
b = 2;
c = a + b;
```

```javascript
x = 10;
WHILE (x > 0)
{
  x = x - 1;
}
```

```javascript
IF (n >= 100)
{
  result = 1;
}
```

**Invalid Programs (should show errors):**
```javascript
a = 5  // Missing semicolon
```

```javascript
IF (x > 5  // Missing closing parenthesis
{
  y = 1;
}
```

```javascript
z = a + + b; // Invalid syntax
```

## 📊 Output Examples

### Lexical Analysis Output
```
| Token | Value |
|-------|-------|
| ID    | a     |
| =     | =     |
| NUM   | 5     |
| +     | +     |
| ID    | b     |
| ;     | ;     |
```

### Parse Tree Output
```
Program
  StmtList
    Stmt
      ID (a)
      MathExpr
        Term
          Factor
            ID (a)
        MathExpr'
          Op (+)
          Term
            Factor
              NUM (5)
          MathExpr'
```

## 🔧 How It Works

### Scanner Process
1. Initialize with source code
2. Read character by character
3. Skip whitespace
4. Identify token type (ID, NUM, operator, etc.)
5. Build token lexeme
6. Return token with type, value, line, and column

### Parser Process
1. Receive tokens from Scanner
2. Initialize parser with tokens
3. Call `program()` function
4. Each grammar rule corresponds to a function
5. Use lookahead to decide which rule to apply
6. Build parse tree
7. Return success/failure status

## 🎓 Learning Concepts

This project demonstrates:
- **Lexical Analysis**: Converting raw text to tokens
- **Token Classification**: Identifying different token types
- **Recursive Descent Parsing**: Implementing top-down parsing
- **Grammar Implementation**: Converting grammar rules to code
- **Parse Trees**: Building hierarchical syntax trees
- **Error Handling**: Detecting and reporting syntax errors
- **Operator Precedence**: Handling math expression priority

## 📝 Grammar Design Notes

The grammar was modified from the original to:
1. **Remove left recursion**: Essential for recursive descent parsing
2. **Add prime rules**: `E'` rules handle repetition (`math_expr'`, `term'`)
3. **Simplify logic**: Made easier to implement in code

### Original vs Modified
```
Original (Left-Recursive):
E → E + T | T

Modified (Right-Recursive):
E → T E'
E' → + T E' | ε
```

## 🚀 Future Enhancements

- [ ] Semantic Analysis
- [ ] Code Generation
- [ ] Optimization
- [ ] Symbol Table
- [ ] Error Recovery
- [ ] AST (Abstract Syntax Tree)
- [ ] More language constructs (functions, arrays, etc.)

## 📄 License

This is an educational project for learning compiler design concepts.

## 👨‍💻 Author

Built as part of the Compiler Design course project.

---

**Happy Compiling! 🚀**
