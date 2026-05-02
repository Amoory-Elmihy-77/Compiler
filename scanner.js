/**
 * Scanner - Lexical Analysis
 * Converts input source code into tokens
 */

class Token {
  constructor(type, value, line, col) {
    this.type = type;
    this.value = value;
    this.line = line;
    this.col = col;
  }

  toString() {
    return `Token(${this.type}, ${this.value})`;
  }
}

class Scanner {
  constructor(input) {
    this.input = input;
    this.pos = 0;
    this.line = 1;
    this.col = 1;
    this.tokens = [];
  }

  // Check if character is a letter
  isLetter(ch) {
    return /[a-zA-Z]/.test(ch);
  }

  // Check if character is a digit
  isDigit(ch) {
    return /[0-9]/.test(ch);
  }

  // Check if character is alphanumeric
  isAlphaNumeric(ch) {
    return this.isLetter(ch) || this.isDigit(ch) || ch === "_";
  }

  // Check if character is whitespace
  isWhitespace(ch) {
    return /\s/.test(ch);
  }

  // Get current character
  currentChar() {
    if (this.pos >= this.input.length) {
      return null;
    }
    return this.input[this.pos];
  }

  // Peek at next character
  peekChar(offset = 1) {
    const nextPos = this.pos + offset;
    if (nextPos >= this.input.length) {
      return null;
    }
    return this.input[nextPos];
  }

  // Move to next character
  advance() {
    if (this.pos < this.input.length) {
      if (this.input[this.pos] === "\n") {
        this.line++;
        this.col = 1;
      } else {
        this.col++;
      }
      this.pos++;
    }
  }

  // Skip whitespace
  skipWhitespace() {
    while (this.currentChar() && this.isWhitespace(this.currentChar())) {
      this.advance();
    }
  }

  // Read identifier (keywords and variable names)
  readIdentifier() {
    let value = "";
    const startCol = this.col;
    while (this.currentChar() && this.isAlphaNumeric(this.currentChar())) {
      value += this.currentChar();
      this.advance();
    }
    return { value, col: startCol };
  }

  // Read number (integer or float)
  readNumber() {
    let value = "";
    const startCol = this.col;
    while (this.currentChar() && this.isDigit(this.currentChar())) {
      value += this.currentChar();
      this.advance();
    }

    // Check for decimal point
    if (
      this.currentChar() === "." &&
      this.peekChar() &&
      this.isDigit(this.peekChar())
    ) {
      value += this.currentChar();
      this.advance();
      while (this.currentChar() && this.isDigit(this.currentChar())) {
        value += this.currentChar();
        this.advance();
      }
    }

    return { value, col: startCol };
  }

  // Check if word is a keyword
  isKeyword(word) {
    const keywords = ["IF", "WHILE", "ELSE", "DO"];
    return keywords.includes(word.toUpperCase());
  }

  // Get next token
  getNextToken() {
    this.skipWhitespace();

    if (this.pos >= this.input.length) {
      return new Token("EOF", null, this.line, this.col);
    }

    const ch = this.currentChar();
    const line = this.line;
    const col = this.col;

    // Identifier or Keyword
    if (this.isLetter(ch) || ch === "_") {
      const { value, col: startCol } = this.readIdentifier();
      const type = this.isKeyword(value) ? value.toUpperCase() : "ID";
      return new Token(type, value, line, startCol);
    }

    // Number
    if (this.isDigit(ch)) {
      const { value, col: startCol } = this.readNumber();
      return new Token("NUM", value, line, startCol);
    }

    // Two-character operators
    if (ch === "=" && this.peekChar() === "=") {
      this.advance();
      this.advance();
      return new Token("==", "==", line, col);
    }

    if (ch === "!" && this.peekChar() === "=") {
      this.advance();
      this.advance();
      return new Token("!=", "!=", line, col);
    }

    if (ch === "<" && this.peekChar() === "=") {
      this.advance();
      this.advance();
      return new Token("<=", "<=", line, col);
    }

    if (ch === ">" && this.peekChar() === "=") {
      this.advance();
      this.advance();
      return new Token(">=", ">=", line, col);
    }

    // Single-character tokens
    const singleCharTokens = {
      "+": "+",
      "-": "-",
      "*": "*",
      "/": "/",
      "=": "=",
      "<": "<",
      ">": ">",
      ";": ";",
      "(": "(",
      ")": ")",
      "{": "{",
      "}": "}",
      ",": ",",
    };

    if (singleCharTokens[ch]) {
      const token = new Token(singleCharTokens[ch], ch, line, col);
      this.advance();
      return token;
    }

    // Unknown character
    this.advance();
    return new Token("ERROR", ch, line, col);
  }

  // Tokenize entire input
  tokenize() {
    this.tokens = [];
    let token;
    do {
      token = this.getNextToken();
      this.tokens.push(token);
    } while (token.type !== "EOF");
    return this.tokens;
  }

  // Get tokens as table
  getTokenTable() {
    return this.tokens
      .filter((t) => t.type !== "EOF")
      .map((t) => ({ token: t.type, value: t.value }));
  }
}

module.exports = { Scanner, Token };
