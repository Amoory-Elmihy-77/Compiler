/**
 * Parser - Syntax Analysis
 * Implements Recursive Descent Parser with removed left recursion
 *
 * Modified Grammar (Left Recursion Removed):
 *
 * Program     → Stmt_list
 * Stmt_list   → Stmt Stmt_list | ε
 *
 * Stmt        → id = math_expr ;
 *             | IF ( logic_expr ) Stmt
 *             | WHILE ( logic_expr ) { Stmt_list }
 *
 * math_expr   → term math_expr'
 * math_expr'  → + term math_expr' | - term math_expr' | ε
 *
 * term        → factor term'
 * term'       → * factor term' | / factor term' | ε
 *
 * factor      → number | id | ( math_expr )
 *
 * logic_expr  → math_expr relop math_expr
 * relop       → > | >= | < | <= | == | !=
 */

class ParseNode {
  constructor(name, value = null) {
    this.name = name;
    this.value = value;
    this.children = [];
  }

  addChild(node) {
    this.children.push(node);
    return this;
  }

  toString(indent = 0) {
    let result = "  ".repeat(indent) + this.name;
    if (this.value !== null) {
      result += ` (${this.value})`;
    }
    result += "\n";
    for (const child of this.children) {
      result += child.toString(indent + 1);
    }
    return result;
  }
}

class Parser {
  constructor(tokens) {
    this.tokens = tokens;
    this.pos = 0;
    this.errors = [];
    this.parseTree = null;
  }

  // Get current token
  currentToken() {
    if (this.pos < this.tokens.length) {
      return this.tokens[this.pos];
    }
    return null;
  }

  // Peek at next token
  peekToken(offset = 1) {
    const nextPos = this.pos + offset;
    if (nextPos < this.tokens.length) {
      return this.tokens[nextPos];
    }
    return null;
  }

  // Move to next token
  advance() {
    this.pos++;
  }

  // Match expected token
  match(expectedType) {
    const token = this.currentToken();
    if (token && token.type === expectedType) {
      this.advance();
      return token;
    }
    this.errors.push(
      `Expected ${expectedType} but got ${token ? token.type : "EOF"}`,
    );
    return null;
  }

  // Check if current token type matches
  check(type) {
    const token = this.currentToken();
    return token && token.type === type;
  }

  // Main parsing function
  parse() {
    try {
      this.parseTree = this.program();
      return this.errors.length === 0;
    } catch (e) {
      this.errors.push(e.message);
      return false;
    }
  }

  // Program → Stmt_list
  program() {
    const node = new ParseNode("Program");
    node.addChild(this.stmtList());
    return node;
  }

  // Stmt_list → Stmt Stmt_list | ε
  stmtList() {
    const node = new ParseNode("StmtList");

    // Check if we can parse a statement
    while (this.check("ID") || this.check("IF") || this.check("WHILE")) {
      node.addChild(this.stmt());
    }

    return node;
  }

  // Stmt → id = math_expr ;
  //      | IF ( logic_expr ) Stmt
  //      | WHILE ( logic_expr ) { Stmt_list }
  stmt() {
    const node = new ParseNode("Stmt");

    if (this.check("ID")) {
      const idToken = this.match("ID");
      node.addChild(new ParseNode("ID", idToken.value));

      this.match("=");
      node.addChild(this.mathExpr());
      this.match(";");
      return node;
    }

    if (this.check("IF")) {
      this.match("IF");
      this.match("(");
      node.addChild(this.logicExpr());
      this.match(")");
      node.addChild(this.stmt());
      return node;
    }

    if (this.check("WHILE")) {
      this.match("WHILE");
      this.match("(");
      node.addChild(this.logicExpr());
      this.match(")");
      this.match("{");
      node.addChild(this.stmtList());
      this.match("}");
      return node;
    }

    this.errors.push("Expected statement");
    return node;
  }

  // math_expr → term math_expr'
  mathExpr() {
    const node = new ParseNode("MathExpr");
    node.addChild(this.term());
    node.addChild(this.mathExprPrime());
    return node;
  }

  // math_expr' → + term math_expr' | - term math_expr' | ε
  mathExprPrime() {
    const node = new ParseNode("MathExpr'");

    while (this.check("+") || this.check("-")) {
      const op = this.currentToken();
      this.advance();
      node.addChild(new ParseNode("Op", op.value));
      node.addChild(this.term());
    }

    return node;
  }

  // term → factor term'
  term() {
    const node = new ParseNode("Term");
    node.addChild(this.factor());
    node.addChild(this.termPrime());
    return node;
  }

  // term' → * factor term' | / factor term' | ε
  termPrime() {
    const node = new ParseNode("Term'");

    while (this.check("*") || this.check("/")) {
      const op = this.currentToken();
      this.advance();
      node.addChild(new ParseNode("Op", op.value));
      node.addChild(this.factor());
    }

    return node;
  }

  // factor → number | id | ( math_expr )
  factor() {
    const node = new ParseNode("Factor");

    if (this.check("NUM")) {
      const numToken = this.match("NUM");
      node.addChild(new ParseNode("NUM", numToken.value));
      return node;
    }

    if (this.check("ID")) {
      const idToken = this.match("ID");
      node.addChild(new ParseNode("ID", idToken.value));
      return node;
    }

    if (this.check("(")) {
      this.match("(");
      node.addChild(this.mathExpr());
      this.match(")");
      return node;
    }

    this.errors.push("Expected factor (number, id, or expression)");
    return node;
  }

  // logic_expr → math_expr relop math_expr
  logicExpr() {
    const node = new ParseNode("LogicExpr");
    node.addChild(this.mathExpr());
    node.addChild(this.relop());
    node.addChild(this.mathExpr());
    return node;
  }

  // relop → > | >= | < | <= | == | !=
  relop() {
    const node = new ParseNode("Relop");
    const token = this.currentToken();

    if (
      this.check(">") ||
      this.check(">=") ||
      this.check("<") ||
      this.check("<=") ||
      this.check("==") ||
      this.check("!=")
    ) {
      this.advance();
      node.addChild(new ParseNode("Op", token.value));
      return node;
    }

    this.errors.push("Expected relational operator");
    return node;
  }

  // Get result message
  getResult() {
    if (this.errors.length === 0) {
      return "Parsing Successful ✓";
    } else {
      return "Parsing Failed ✗\nErrors:\n" + this.errors.join("\n");
    }
  }

  // Get parse tree as string
  getParseTree() {
    if (this.parseTree) {
      return this.parseTree.toString();
    }
    return "No parse tree available";
  }
}

module.exports = { Parser, ParseNode };
