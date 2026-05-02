# 🚀 QUICKSTART Guide

Get up and running with the Compiler Project in 2 minutes!

## Prerequisites
- **Node.js** installed (v12+)
- Open terminal/command prompt

## 🎯 Step 1: Start the Server

```bash
npm start
```

You should see:
```
Server running at http://localhost:3000
Open http://localhost:3000 in your browser
```

## 🎯 Step 2: Open in Browser

Go to: **http://localhost:3000**

You'll see a beautiful GUI with:
- 📝 Code input area (left)
- 📊 Analysis results (right)
- 🔍 Scanner button
- 📋 Parser button

## 🎯 Step 3: Try an Example

Copy and paste this code into the input area:

```
a = 5;
b = 10;
c = a + b;
```

Then click **Run Scanner** to see tokens!

## 🎯 Step 4: Run Parser

Click **Run Parser** to see:
- ✓ Parsing success/failure
- Lexical table
- Parse tree

## 📝 Try These Examples

### Example 1: Simple Assignment
```
x = 42;
```

### Example 2: Loop
```
WHILE (n > 0)
{
  sum = sum + n;
  n = n - 1;
}
```

### Example 3: Conditional
```
IF (x >= 100)
{
  y = 1;
}
```

### Example 4: Complex Expression
```
result = (a + b) * c / (d - e);
```

## 🧪 Run Tests (Optional)

In terminal, run:

```bash
npm test
```

This runs 20 test cases covering various scenarios.

## 📚 What to Do Next

1. **Understand the Scanner** - Read `scanner.js`
2. **Understand the Parser** - Read `parser.js`
3. **Modify the Grammar** - Edit rules in `parser.js`
4. **Add More Keywords** - Add to scanner.js `isKeyword()` function
5. **Run Your Own Examples** - Use the GUI to test code

## 📋 Keyboard Shortcuts

| Action | Key |
|--------|-----|
| Run Scanner | Click button or Ctrl+Enter (in input area) |
| Run Parser | Click button |
| Clear | Click Clear button |

## ❓ Common Issues

**Port 3000 already in use?**
```bash
# Edit server.js and change PORT to 3001 or another number
```

**Module not found error?**
```bash
# Make sure you're in the correct directory:
cd path/to/compiler-project

# Start server:
npm start
```

**Grammar errors?**
```bash
# Check the supported grammar in README.md
# Use semicolons at end of statements
# Use proper parentheses
```

## 🎓 Learning Path

1. **Day 1**: Understand Scanner concepts
   - Read scanner.js
   - Try simple examples
   - Run tests

2. **Day 2**: Understand Parser concepts
   - Read parser.js
   - Understand grammar rules
   - Try complex expressions

3. **Day 3**: Modify and extend
   - Add new keywords
   - Modify grammar rules
   - Create your own test cases

## 💡 Pro Tips

- Use `npm test` to verify your grammar changes work
- Check errors in browser console (F12) if GUI doesn't work
- Parse tree shows the structure of your code
- Every token is displayed in the Lexical Table

## 🆘 Need Help?

- Check **README.md** for full documentation
- Read inline comments in `.js` files
- Look at test.js for more examples
- Supported grammar is in README.md

---

**Happy Compiling! 🎉**
