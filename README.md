# Sktechy

> **A visual AI workflow builder and execution environment for designing, testing, and orchestrating intelligent AI agents — all in one workspace.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](YOUR_LIVE_DEMO_URL)
[![GitHub](https://img.shields.io/badge/GitHub-Sktechy-181717?style=for-the-badge&logo=github)](https://github.com/MRIGAANKSh/Sketchy)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React Flow](https://img.shields.io/badge/React_Flow-FF007A?style=for-the-badge&logo=reactflow&logoColor=white)

---

## About Sktechy

Sktechy makes building AI-powered workflows simpler.

Instead of manually connecting complex systems and writing repetitive code, users can visually design workflows, connect AI models, integrate external APIs, and execute intelligent automation pipelines from a single workspace.

Whether you're experimenting with AI agents, building automation pipelines, or connecting multiple services, Sktechy provides a visual environment to bring your ideas to life.

**Describe it. Build it. Run it.**

---

## Visual Preview

![Sktechy Studio Interface](public/preview.png)

---

## Features

- **Visual Workflow Builder:** Design and manage workflows using an interactive drag-and-drop canvas powered by React Flow.
- **AI-Powered Workflows:** Build intelligent pipelines using configurable LLM nodes.
- **Multi-Provider LLM Support:** Integrate providers such as OpenAI, Google Gemini, Mistral, and local Ollama models.
- **Conditional Branching:** Create dynamic workflows using condition-based decision nodes.
- **External API Integration:** Connect third-party HTTP endpoints directly to your workflow.
- **Real-Time Execution Console:** Monitor execution steps, inspect outputs, and debug workflows.
- **Workflow Export:** Export workflow configurations as JSON and runtime-compatible code.
- **User Authentication:** Secure sign-in and sign-up powered by Clerk.
- **Customizable Workspace:** Configure models and provider credentials for your AI workflows.

---

## Architecture & Technology Stack

Sktechy combines modern frontend technologies with an extensible workflow execution architecture.

| Technology | Purpose |
|---|---|
| Next.js | Application framework and API routes |
| React | Component-based user interface |
| TypeScript | Type safety |
| React Flow | Visual workflow canvas |
| Zustand | Workflow state management |
| Tailwind CSS | UI styling |
| Clerk | Authentication |
| AI Provider APIs | LLM-powered workflow execution |

---

## Project Structure

```text
sketchy/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── execute/       # Workflow execution endpoint
│   │   ├── sign-in/           # Clerk sign-in
│   │   ├── sign-up/           # Clerk sign-up
│   │   ├── studio/            # Main workflow studio
│   │   ├── layout.tsx         # Root application layout
│   │   └── page.tsx           # Landing page
│   │
│   ├── components/
│   │   ├── nodes/             # Custom workflow nodes
│   │   ├── landing-page.tsx   # Marketing landing page
│   │   ├── flow-builder.tsx   # React Flow canvas
│   │   └── console-panel.tsx  # Execution console
│   │
│   ├── store/
│   │   └── flow-store.ts      # Zustand workflow state
│   │
│   └── proxy.ts               # Route protection
│
├── public/
│   └── preview.png
│
├── package.json
└── README.md
```

*The structure above is an overview; individual files may vary as the project evolves.*

---

## Getting Started

Follow these instructions to run Sktechy locally.

### 1. Clone the Repository

```bash
git clone https://github.com/MRIGAANKSh/Sketchy.git
cd Sketchy
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root.

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

NEXT_PUBLIC_CLERK_SIGN_IN_FORCE_REDIRECT_URL=/studio
NEXT_PUBLIC_CLERK_SIGN_UP_FORCE_REDIRECT_URL=/studio
```

Add your AI provider credentials through the application's provider settings where supported.

**Important:** Never commit your `.env` file or expose secret API keys.

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open Sktechy

Navigate to:

```text
http://localhost:3000
```

Create an account or sign in to access the Studio.

---

## How It Works

1. **Describe Your Idea:** Start with the workflow or automation you want to build.
2. **Design Your Workflow:** Create and connect nodes in the visual workflow builder.
3. **Configure AI Models:** Select your preferred LLM provider and configure its credentials.
4. **Execute Your Workflow:** Run your pipeline and monitor each execution step.
5. **Inspect & Improve:** Review outputs, debug execution, and refine your workflow.

---

## Roadmap

- [x] Visual workflow editor
- [x] Configurable AI model nodes
- [x] API integration nodes
- [x] Conditional workflow nodes
- [x] Workflow execution console
- [x] Clerk authentication integration
- [ ] Persistent cloud workflow storage
- [ ] User-specific workflow management
- [ ] More AI model providers and integrations
- [ ] Workflow templates and sharing
- [ ] Advanced agent orchestration

---

## Contributing

Contributions, ideas, and feedback are welcome!

If you'd like to improve Sktechy:

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Submit a pull request.

For bugs and suggestions, open an issue in the [GitHub repository](https://github.com/MRIGAANKSh/Sketchy/issues).

---

## License

Distributed under the MIT License. See [LICENSE](LICENSE) for more information.

---

**Built with curiosity, AI, and a vision to make automation accessible to everyone.**

### Sktechy — Less busywork. More brilliant.