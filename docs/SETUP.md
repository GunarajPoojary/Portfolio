# Development Setup

## Requirements

* Node.js 20+
* npm
* Git
* Visual Studio Code (recommended)

---

# Installation

Clone the repository.

```bash
git clone <repository-url>
cd game-dev-portfolio
```

Install dependencies.

```bash
npm install
```

---

# Start Development Server

```bash
npm run dev
```

Application runs at:

```
http://localhost:3000
```

---

# Build

```bash
npm run build
```

---

# Production Preview

```bash
npm start
```

---

# Recommended VS Code Extensions

* ESLint
* Tailwind CSS IntelliSense
* Error Lens
* GitLens
* MDX
* Prettier (optional)

---

# Project Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

---

# Development Workflow

1. Create a feature branch (optional for solo development).
2. Implement the feature.
3. Update documentation if needed.
4. Test locally.
5. Commit using descriptive messages.

Example:

```text
feat: add featured projects section

fix: resolve navbar spacing

docs: update architecture
```

---

# Notes

Do not run:

```bash
npm audit fix --force
```

unless dependencies are intentionally being upgraded.

Dependency updates should be reviewed rather than applied automatically.
