# auto-cors-diagnose

<p align="center">
  <img src="https://blogger.googleusercontent.com/img/a/AVvXsEirBxOgqTxBJ7Yhq-1rljoK3agvdsAhDibCpD_X9TojD4cbqRAUhYW38_h2o0NqMhtlwndzgETyW98RU96FTAYxB8Ni5H_NQyyQA4UwERj1aQqXXqdx_J8VKNcE7w1MT3YAm-B2hNbwot0xfY-y9N5cFSzLdsPMOditl2d87oTJuTUI2ZrHra3SMCvqqgk0" alt="Nest Zero Logo" width="300"/>
</p>


> Automatic CORS issue analyzer with clear explanations and actionable solutions.

[![npm version](https://img.shields.io/npm/v/auto-cors-diagnose.svg)](https://www.npmjs.com/package/auto-cors-diagnose)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

`auto-cors-diagnose` is a CLI and Node.js library that helps developers automatically analyze **CORS (Cross-Origin Resource Sharing)** issues.  
It performs a preflight OPTIONS request and inspects response headers to determine whether the API supports cross-origin access — and if not, it provides clear explanations and solutions.

Perfect for:
- Frontend developers dealing with CORS errors  
- Backend developers verifying API configuration  
- QA engineers validating endpoints  
- Students learning CORS behavior  

---

## ✨ Features

- 🔍 Automatic CORS analysis for any API endpoint  
- ⚠ Detects missing or invalid CORS headers  
- 🧠 Provides actionable recommendations  
- 💻 Works as both CLI and library  
- 🚀 Lightweight and dependency-free  

---

## 📦 Installation

Install globally:

```bash
npm install -g auto-cors-diagnose
```
Or use NPX without installation:

```bash
npx auto-cors-diagnose <url>
```

## 💻 CLI Usage
Check CORS configuration of an API:

```bash
npx auto-cors-diagnose https://dummyjson.com/products
```


Example output:
```json
{
  "status": "OK",
  "details": "CORS headers detected.",
  "rawHeaders": {
    "access-control-allow-origin": "*",
    "access-control-allow-methods": "GET,HEAD,PUT,PATCH,POST,DELETE"
  }
}
```


Failure example:

```json
{
  "status": "CORS_BLOCKED",
  "reason": "missing-allow-origin",
  "details": "Access-Control-Allow-Origin header not found.",
  "solution": "Add 'Access-Control-Allow-Origin: *' or specify allowed domains."
}
```

## 🧑‍💻 Library Usage (Node.js)

```ts
import { diagnoseCors } from "auto-cors-diagnose";

const result = await diagnoseCors("https://dummyjson.com/products");
console.log(result);
```

## 📁 Project Structure
```md
auto-cors-diagnose
├─ bin/                 # CLI launcher
├─ dist/                # Compiled JavaScript
├─ src/                 # TypeScript source code
│  ├─ core/
│  ├─ utils/
│  └─ cli.ts
└─ tests/               # Vitest tests
```

## 🧪 Running Tests
```bash
npm run test
```

## 🤝 Contributing

Contributions are welcome!
Please use:

```bash
dev branch → development

feat/<feature-name> → new features
```

## 📄 License
This project is released under the [MIT License](./LICENSE) © 2025 Kikuk Afandi.