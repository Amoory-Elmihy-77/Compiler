# 🔍 Technical Reference

## Grammar Transformation: Left Recursion Removal

### Why Remove Left Recursion?
Recursive Descent Parsing cannot handle left-recursive grammars because it would lead to infinite recursion. A left-recursive rule is one where the leftmost non-terminal on the right-hand side is the same as the left-hand side.

### Original Grammar (Left-Recursive)
```
math_expr → math_expr + term
          | math_expr - term
          | term

term → term * factor
     | term / factor
     | factor

factor → number | id | ( math_expr )
```

### Problem
If we implement this directly:
```javascript
mathExpr() {
  return mathExpr() + term();  // Immediate infinite recursion!
}
```

### Solution: Remove Left Recursion

**Transformation Pattern:**
```
A → A α | β
becomes:
A → β A'
A' → α A' | ε
```

### Transformed Grammar (Right-Recursive)
```
math_expr → term math_expr'
math_expr' → + term math_expr' | - term math_expr' | ε

term → factor term'
term' → * factor term' | / factor term' | ε

factor → number | id | ( math_expr )
```

### Transformed Implementation
```javascript
mathExpr() {
  term();          // Process first term
  mathExprPrime(); // Process + or - operations
}

mathExprPrime() {
  while (+ or -) {
    advance();
    term();
    mathExprPrime(); // Continue recursion
  }
}
```

### Why This Works
- Starts with a concrete factor/term (base case)
- Builds on it with subsequent operations
- No infinite recursion
- Maintains operator precedence
- Left-associates operations

## Parser Implementation Details

### Token Lookahead

The parser maintains a position pointer and uses lookahead to decide which rule to apply:

```javascript
currentToken()  // Returns token at current position
peekToken()     // Looks ahead without consuming
advance()       // Moves to next token
match(type)     // Expects specific token type
```

### Decision Making
Example with IF statement:
```javascript
if (check('IF')) {
  // Handle IF statement
  match('IF');
  match('(');
  logicExpr();
  match(')');
  stmt();
}
```

### Error Handling
Errors are collected in an array:
```javascript
this.errors = [];
if (token && token.type === expectedType) {
  advance();
} else {
  this.errors.push(`Expected ${expectedType}`);
}
```

### Parse Tree Structure
Each node has:
- `name` - Rule name (e.g., "MathExpr", "Term")
- `value` - Optional value (for terminals like ID, NUM)
- `children` - Array of child nodes

```javascript
class ParseNode {
  constructor(name, value = null) {
    this.name = name;
    this.value = value;
    this.children = [];
  }
}
```

## Scanner Implementation Details

### Character Classification
```javascript
isLetter(ch)      // [a-zA-Z]
isDigit(ch)       // [0-9]
isAlphaNumeric(ch) // letter | digit | _
isWhitespace(ch)  // space, tab, newline
```

### Token Building Process

1. **Skip whitespace** - Move past insignificant characters
2. **Identify type** - Determine what token this is
3. **Build lexeme** - Collect characters for this token
4. **Create token** - Package with metadata
5. **Advance** - Move to next character

### Multi-Character Operators
```javascript
// Check for two-character operators first
if (ch === '=' && peekChar() === '=') {
  return Token('==', '==');
}

// Then single-character
if (ch === '=') {
  return Token('=', '=');
}
```

### Number Recognition
```javascript
// Read digits
123

// Check for decimal
123.45

// Don't allow leading decimal
.45 ✗
```

## Operator Precedence & Associativity

### How Grammar Encodes Precedence

The grammar structure itself enforces precedence:

```
math_expr  → term math_expr'      (handles + and -)
term       → factor term'          (handles * and /)
factor     → number | id | ( expr ) (handles grouping)
```

**Hierarchy:**
- Lowest precedence: `+`, `-` (evaluated last)
- Medium precedence: `*`, `/` (evaluated earlier)
- Highest precedence: Numbers, IDs, parentheses (evaluated first)

### Example: 2 + 3 * 4

Parse tree shows multiplication happens first:
```
MathExpr
  Term
    Factor: 2
  MathExpr'
    Op: +
    Term
      Factor: 3
      Term'
        Op: *
        Factor: 4
```

Result: 2 + (3 * 4) = 14 ✓

## Token Table Format

### Representation
```
Token Type | Value
-----------|-------
ID         | a
=          | =
NUM        | 5
```

### Token Types

| Type | Pattern | Example |
|------|---------|---------|
| ID | letter (letter\|digit\|_)* | `count`, `x_1`, `total` |
| NUM | digit+ (.digit+)? | `5`, `3.14`, `0.5` |
| IF | keyword | `IF` |
| WHILE | keyword | `WHILE` |
| = | operator | `=` |
| + | operator | `+` |
| - | operator | `-` |
| * | operator | `*` |
| / | operator | `/` |
| == | operator | `==` |
| != | operator | `!=` |
| < | operator | `<` |
| <= | operator | `<=` |
| > | operator | `>` |
| >= | operator | `>=` |
| ; | delimiter | `;` |
| ( | delimiter | `(` |
| ) | delimiter | `)` |
| { | delimiter | `{` |
| } | delimiter | `}` |

## Line and Column Tracking

### Why Track?
- Error messages: "Error at line 3, column 5"
- Debugging source location
- IDE integration

### Implementation
```javascript
this.line = 1;  // Current line number
this.col = 1;   // Current column number

advance() {
  if (this.input[this.pos] === '\n') {
    this.line++;
    this.col = 1;
  } else {
    this.col++;
  }
  this.pos++;
}
```

## Example Trace: Parsing "a = 5;"

### Step 1: Scanner
```
Input: "a = 5;"
Tokens: [
  Token(ID, 'a'),
  Token(=, '='),
  Token(NUM, '5'),
  Token(;, ';'),
  Token(EOF, null)
]
```

### Step 2: Parser - Call program()
```
program() → stmtList()
```

### Step 3: Parser - Call stmtList()
```
stmtList() → stmt() + stmtList()
```

### Step 4: Parser - Call stmt()
```
stmt() → id = math_expr ;
stmt() reads:
  - match('ID') → consumes 'a', advances
  - match('=') → consumes '=', advances
  - mathExpr() → processes '5'
  - match(';') → consumes ';', advances
```

### Step 5: Parser - Call mathExpr()
```
mathExpr() → term mathExpr'
  term() → factor term'
    factor() → match('NUM') → '5'
    term' → nothing (no * or /)
  mathExpr' → nothing (no + or -)
```

### Step 6: Result
```
✓ Parsing Successful

Parse Tree:
Program
  StmtList
    Stmt
      ID (a)
      MathExpr
        Term
          Factor
            NUM (5)
```

## Edge Cases & Handling

### Multiple Statements
```
a = 1;
b = 2;
```
Parser handles via `stmtList()` which loops for each statement

### Nested Expressions
```
((a + b) * (c - d))
```
Recursion handles nested factor() calls

### Operator Precedence
```
a + b * c
```
Grammar structure ensures * evaluated before +

### Missing Semicolon
```
a = 5  // ← Error here
```
Parser expects ';' after expression, reports error

### Invalid Expression Start
```
a = + 5;
```
Parser calls factor() but finds operator, not number/id

## Performance Characteristics

### Time Complexity
- **Scanner**: O(n) where n = input length
  - Each character processed exactly once
- **Parser**: O(n) where n = token count
  - Each token processed exactly once
- **Overall**: O(n) linear time

### Space Complexity
- **Scanner**: O(k) where k = longest token
  - Stores current token being built
- **Parser**: O(d) where d = parse tree depth
  - Recursion stack depth = nesting depth
- **Overall**: O(n) for storing all tokens and tree

## Future Optimizations

### Possible Improvements
1. **Tokenizer optimization** - Pre-compute keyword set
2. **Parser optimization** - Memoization for repeated patterns
3. **Tree optimization** - AST instead of full parse tree
4. **Memory optimization** - Stream processing
5. **Error recovery** - Continue parsing after errors

### Not Needed For This Scope
- Lookahead > 1 (LL(1) grammar sufficient)
- Backtracking (grammar is deterministic)
- Complex error recovery

---

**End of Technical Reference**
