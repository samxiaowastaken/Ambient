# Development Guide

This guide will help you set up and start developing Ambient.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.x or higher
- **npm** or **yarn** or **pnpm**
- **Git**

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/ambient.git
cd ambient
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required dependencies for both the main process (Electron) and renderer process (React).

### 3. Start Development Server

```bash
npm run dev
```

This will:
- Start the Vite development server
- Launch Electron in development mode
- Enable hot module replacement (HMR)
- Open DevTools automatically

### 4. Make Changes

The project uses a hot-reload setup:
- Changes to renderer code (React) will hot-reload instantly
- Changes to main process code (Electron) will restart the app automatically

## Project Structure

```
src/
├── main/              # Electron main process
│   ├── index.ts      # Entry point
│   ├── window.ts     # Window management
│   ├── idle.ts       # Idle detection
│   ├── config.ts     # Configuration manager
│   └── ipc/          # IPC handlers
├── renderer/          # React application
│   ├── main.tsx      # Entry point
│   ├── App.tsx       # Root component
│   ├── components/   # Reusable components
│   ├── screens/      # Main screens
│   ├── stores/       # Zustand stores
│   ├── hooks/        # Custom hooks
│   └── styles/       # Global styles
├── widgets/           # Widget implementations
│   ├── clock/        # Clock widget
│   └── registry.ts   # Widget registry
├── shared/            # Shared code
│   ├── types/        # TypeScript types
│   ├── constants/    # Constants
│   └── utils/        # Utilities
└── preload/           # Preload script
    └── index.ts
```

## Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run electron:dev # Start Electron in dev mode

# Building
npm run build        # Build for production
npm run preview      # Preview production build

# Testing
npm run test         # Run unit tests
npm run test:ui      # Run tests with UI
npm run test:coverage # Run tests with coverage

# Code Quality
npm run lint         # Lint code
npm run type-check   # TypeScript type checking
```

## Development Workflow

### 1. Creating a New Widget

See [docs/WIDGET_DEVELOPMENT.md](docs/WIDGET_DEVELOPMENT.md) for detailed guide.

Quick steps:
1. Create widget folder in `src/widgets/`
2. Implement widget component
3. Register in `src/widgets/registry.ts`
4. Test widget
5. Document widget

### 2. Working with Themes

See [docs/THEMING.md](docs/THEMING.md) for detailed guide.

### 3. Modifying Configuration

See [docs/CONFIGURATION.md](docs/CONFIGURATION.md) for all config options.

## Debugging

### Renderer Process (React)

- DevTools open automatically in development
- Use React DevTools extension
- Console logs appear in DevTools

### Main Process (Electron)

- Console logs appear in terminal
- Use `console.log()` or attach debugger
- VS Code debugging configuration included

### IPC Communication

- Log IPC calls in both main and renderer
- Check preload script for exposed APIs
- Verify type safety with TypeScript

## Common Issues

### Port Already in Use

If Vite's port (5173) is already in use:
```bash
# Change port in vite.config.ts
server: {
  port: 5174,
}
```

### TypeScript Errors

```bash
# Clear TypeScript cache
rm -rf node_modules/.cache
npm run type-check
```

### Build Errors

```bash
# Clean and rebuild
rm -rf dist dist-electron
npm run build
```

## Testing

### Unit Tests

```bash
npm run test
```

Tests are located next to the code they test:
- `*.test.ts` for utilities
- `*.test.tsx` for components

### E2E Tests

E2E tests will be added in future iterations.

## Code Style

### TypeScript

- Use strict mode
- Define types for all props and state
- Avoid `any` type
- Use type inference when possible

### React

- Use functional components
- Use hooks for state and effects
- Keep components small and focused
- Extract complex logic to custom hooks

### CSS

- Use Tailwind utilities first
- Create custom classes only when needed
- Follow theme system for colors
- Support both light and dark modes

## Git Workflow

### Branch Naming

- `feature/description` - New features
- `fix/description` - Bug fixes
- `docs/description` - Documentation
- `refactor/description` - Refactoring

### Commit Messages

Follow conventional commits:
```
type(scope): description

Examples:
feat(widgets): add weather widget
fix(theme): resolve dark mode issue
docs(readme): update installation steps
```

### Pull Requests

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Commit with conventional messages
5. Open PR with clear description

## Resources

- [Electron Documentation](https://www.electronjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## Getting Help

- Check [documentation](docs/)
- Search [existing issues](https://github.com/yourusername/ambient/issues)
- Ask in [discussions](https://github.com/yourusername/ambient/discussions)

---

Happy coding!
