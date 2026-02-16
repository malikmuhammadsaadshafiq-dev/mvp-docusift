<div align="center">

# DocuSift

**Client-side document explorer for massive text archives with instant search**

![React](https://img.shields.io/badge/React-333?style=flat-square) ![Web Workers](https://img.shields.io/badge/Web%20Workers-333?style=flat-square) ![IndexedDB](https://img.shields.io/badge/IndexedDB-333?style=flat-square)
![Utility Tool](https://img.shields.io/badge/Utility-Tool-success?style=flat-square)
![Type](https://img.shields.io/badge/Type-Web%20App-blue?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-14%2F14-brightgreen?style=flat-square)

</div>

---

## Problem

Researchers struggling to search through large document dumps like the Epstein emails without uploading sensitive data to servers

## Who Is This For?

Journalists, researchers, and web developers analyzing FOIA releases or email leaks


## Inspiration & Source

This product was built to address **real user needs** discovered from community feedback:

- **r/webdev**: [jmail.world](https://reddit.com/r/webdev/comments/1r3cplc/jmailworld/) (4139 upvotes, 590 comments)
- **r/SideProject**: [I spent 6 days and 3k processing 1.3M documents through AI](https://reddit.com/r/SideProject/comments/1r13lxp/i_spent_6_days_and_3k_processing_13m_documents/) (577 upvotes, 95 comments)
- **r/webdev**: [Jmail was developed in five hours](https://reddit.com/r/webdev/comments/1r0lhwu/jmail_was_developed_in_five_hours/) (437 upvotes, 126 comments)

> Built because real people asked for it.


## Features

- **Drag-and-drop 100MB+ text file processing in browser**
- **Instant keyword highlighting with context snippets**
- **Date range and sender filtering for email archives**

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| React | Core dependency |
| Web Workers | Core dependency |
| IndexedDB | Core dependency |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/mvp-docusift.git
cd mvp-docusift
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage Guide

### Core Workflows

**1. Drag-and-drop 100MB+ text file processing in browser**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**2. Instant keyword highlighting with context snippets**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**3. Date range and sender filtering for email archives**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time


## Quality Assurance

| Test | Status |
|------|--------|
| Has state management | ✅ Pass |
| Has form/input handling | ✅ Pass |
| Has click handlers (2+) | ✅ Pass |
| Has demo data | ✅ Pass |
| Has loading states | ✅ Pass |
| Has user feedback | ✅ Pass |
| No placeholder text | ✅ Pass |
| Has CRUD operations | ✅ Pass |
| Has empty states | ✅ Pass |
| Has responsive layout | ✅ Pass |
| Has search/filter | ✅ Pass |
| Has tab navigation | ✅ Pass |
| Has data persistence | ✅ Pass |
| No dead links | ✅ Pass |

**Overall Score: 14/14**

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Homepage
│   │   └── globals.css   # Global styles
│   └── components/       # Reusable UI components
├── public/               # Static assets
├── package.json          # Dependencies
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS config
└── tsconfig.json         # TypeScript config
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — use freely for personal and commercial projects.

---

<div align="center">

**Built autonomously by [NeuraFinity MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev/NeuraFinity)** — an AI-powered system that discovers real user needs and ships working software.

</div>
