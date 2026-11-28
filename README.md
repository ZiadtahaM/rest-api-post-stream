# REST API Post Stream: React 19 & TypeScript Data Explorer

Single-page application built with React 19, Vite, TypeScript, and Oxlint for streaming, searching, and inspecting RESTful post collections and threaded discussions.

```mermaid
graph TD
    Client[React 19 Frontend] --> Hook[Custom Data Fetching Hook]
    Hook --> Cache[In-Memory Post Cache]
    Cache --> API[RESTful JSON API Endpoint]
    Client --> Search[Debounced Search & Tag Filter]
    Search --> VirtualList[Interactive Post Feed & Comments Drawer]
```

## Core Features

- **Modern React 19 Architecture**: Built leveraging React 19 hooks and optimal component re-rendering paradigms.
- **Strict TypeScript Typing**: Full typing across API response payloads, user objects, and comment trees.
- **Oxlint Fast Linter**: High-speed JavaScript/TypeScript linting via `.oxlintrc.json` ensuring code quality.
- **Responsive Design**: Fast layout transitions and clean card presentation.

## Technology Stack

- **UI Framework**: React 19, Vite, TypeScript
- **Tooling**: Oxlint, TypeScript Compiler
- **State & Data**: React hooks, Fetch API

## Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```
