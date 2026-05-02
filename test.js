/**
 * Test Suite - Command-line tester for Scanner and Parser
 * Run with: node test.js
 */

const { Scanner } = require("./scanner");
const { Parser } = require("./parser");

// Test cases
const testCases = [
  {
    name: "Simple Assignment",
    code: "a = 5;",
    shouldPass: true,
  },
  {
    name: "Multiple Statements",
    code: "a = 5;\nb = 10;\nc = a + b;",
    shouldPass: true,
  },
  {
    name: "Addition Expression",
    code: "x = 10 + 20;",
    shouldPass: true,
  },
  {
    name: "Complex Math Expression",
    code: "result = (a + b) * c - d / e;",
    shouldPass: true,
  },
  {
    name: "Simple Multiplication",
    code: "z = 2 * 3;",
    shouldPass: true,
  },
  {
    name: "Simple IF",
    code: "IF (x > 5) { y = 1; }",
    shouldPass: true,
  },
  {
    name: "Simple WHILE",
    code: "WHILE (n > 0) { n = n - 1; }",
    shouldPass: true,
  },
  {
    name: "Complex Program",
    code: `a = x;
b = y;
z = 0;
WHILE (b > 0)
{
  z = z + a;
  a = 2 * a;
  b = b / 2;
}`,
    shouldPass: true,
  },
  {
    name: "IF with logical expression",
    code: "IF (a >= 10) { b = a - 5; }",
    shouldPass: true,
  },
  {
    name: "Nested IF",
    code: `IF (x > 0)
{
  IF (x < 10)
  {
    y = x;
  }
}`,
    shouldPass: true,
  },
  {
    name: "Missing semicolon",
    code: "a = 5",
    shouldPass: false,
  },
  {
    name: "Invalid operator",
    code: "a = 5 +;",
    shouldPass: false,
  },
  {
    name: "Unclosed parenthesis",
    code: "IF (x > 5 { y = 1; }",
    shouldPass: false,
  },
  {
    name: "Invalid expression",
    code: "a = + 5;",
    shouldPass: false,
  },
  {
    name: "All four operations",
    code: "result = a + b - c * d / e;",
    shouldPass: true,
  },
  {
    name: "Floats",
    code: "x = 3.14;\ny = 2.71;",
    shouldPass: true,
  },
  {
    name: "Comparison operators",
    code: "IF (a != b) { c = 1; }",
    shouldPass: true,
  },
  {
    name: "Complex nested expression",
    code: "z = ((a + b) * (c - d)) / ((e + f) * g);",
    shouldPass: true,
  },
  {
    name: "Parenthesized expression",
    code: "x = (a);",
    shouldPass: true,
  },
];

// Color codes for console
const colors = {
  reset: "\x1b[0m",
  green: "\x1b[32m",
  red: "\x1b[31m",
  yellow: "\x1b[33m",
  blue: "\x1b[36m",
  bold: "\x1b[1m",
};

// Run tests
function runTests() {
  console.log(
    `\n${colors.bold}${colors.blue}╔════════════════════════════════════════════════════╗${colors.reset}`,
  );
  console.log(
    `${colors.bold}${colors.blue}║       COMPILER SCANNER & PARSER TEST SUITE          ║${colors.reset}`,
  );
  console.log(
    `${colors.bold}${colors.blue}╚════════════════════════════════════════════════════╝${colors.reset}\n`,
  );

  let passed = 0;
  let failed = 0;

  testCases.forEach((testCase, index) => {
    console.log(
      `${colors.bold}Test ${index + 1}: ${testCase.name}${colors.reset}`,
    );
    console.log(
      `Code: ${testCase.code.substring(0, 50)}${testCase.code.length > 50 ? "..." : ""}`,
    );

    try {
      // Run scanner
      const scanner = new Scanner(testCase.code);
      const tokens = scanner.tokenize();

      // Run parser
      const parser = new Parser(tokens);
      const parseSuccess = parser.parse();

      // Check result
      const resultMatches = parseSuccess === testCase.shouldPass;

      if (resultMatches) {
        console.log(
          `${colors.green}✓ PASS${colors.reset} - Result: ${parseSuccess ? "Success" : "Failed (as expected)"}`,
        );
        passed++;
      } else {
        console.log(
          `${colors.red}✗ FAIL${colors.reset} - Expected: ${testCase.shouldPass}, Got: ${parseSuccess}`,
        );
        if (!parseSuccess) {
          console.log(`  Errors: ${parser.errors.join(", ")}`);
        }
        failed++;
      }
    } catch (err) {
      console.log(`${colors.red}✗ ERROR${colors.reset} - ${err.message}`);
      failed++;
    }

    console.log();
  });

  // Summary
  const total = testCases.length;
  const passPercentage = ((passed / total) * 100).toFixed(1);

  console.log(
    `${colors.bold}${colors.blue}╔════════════════════════════════════════════════════╗${colors.reset}`,
  );
  console.log(
    `${colors.bold}${colors.blue}║                    TEST SUMMARY                     ║${colors.reset}`,
  );
  console.log(
    `${colors.bold}${colors.blue}╠════════════════════════════════════════════════════╣${colors.reset}`,
  );
  console.log(`${colors.bold}Total Tests: ${total}${colors.reset}`);
  console.log(`${colors.green}${colors.bold}Passed: ${passed}${colors.reset}`);
  console.log(`${colors.red}${colors.bold}Failed: ${failed}${colors.reset}`);
  console.log(
    `${colors.yellow}${colors.bold}Pass Rate: ${passPercentage}%${colors.reset}`,
  );
  console.log(
    `${colors.bold}${colors.blue}╚════════════════════════════════════════════════════╝${colors.reset}\n`,
  );

  if (failed === 0) {
    console.log(
      `${colors.green}${colors.bold}🎉 All tests passed!${colors.reset}\n`,
    );
  } else {
    console.log(
      `${colors.red}${colors.bold}⚠️  Some tests failed. Review output above.${colors.reset}\n`,
    );
  }
}

// Run the tests
runTests();
