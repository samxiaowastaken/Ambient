# Technology Stack

This document provides detailed information about the technologies used in Ambient.

## Core Technologies

### Electron

**Version**: Latest stable
**Purpose**: Cross-platform desktop application framework

Electron allows us to build Ambient as a native desktop application using web technologies. It provides:
- Native OS integration (system tray, notifications, etc.)
- Idle detection capabilities
- Window management and fullscreen support
- Access to native APIs

**Key Features Used**:
- Main process for system-level operations
- Renderer process for UI
- IPC (Inter-Process Communication) for main-renderer communication
- Native idle detection
- System theme detection

### React

**Version**: 18+
**Purpose**: UI component library

React provides a component-based architecture perfect for our widget system:
- Reusable widget components
- Efficient rendering with Virtual DOM
- Hooks for state and lifecycle management
- Strong ecosystem and community

**Key Features Used**:
- Functional components
- Hooks (useState, useEffect, useContext, useReducer)
- Context API for state management
- Custom hooks for widget logic

### TypeScript

**Version**: 5.0+
**Purpose**: Type-safe JavaScript

TypeScript provides static typing for better code quality:
- Catch errors at compile time
- Better IDE support and autocomplete
- Self-documenting code
- Refactoring confidence

**Configuration**:
- Strict mode enabled
- Path aliases for clean imports
- Shared types between main and renderer processes

### Vite

**Version**: Latest
**Purpose**: Build tool and development server

Vite provides fast development experience:
- Lightning-fast hot module replacement (HMR)
- Optimized production builds
- Native ES modules
- Plugin ecosystem

**Plugins Used**:
- `vite-plugin-electron` - Electron integration
- `@vitejs/plugin-react` - React support
- Various optimization plugins

### Tailwind CSS

**Version**: 3.x
**Purpose**: Utility-first CSS framework

Tailwind enables rapid UI development:
- Utility classes for styling
- Responsive design utilities
- Dark mode support
- Customizable design system

**Configuration**:
- Custom color palette
- Extended spacing scale
- Custom animations
- Dark mode class strategy

### Shadcn/ui

**Purpose**: High-quality React components

Shadcn/ui provides beautifully designed, accessible components:
- Copy-paste component philosophy
- Built on Radix UI primitives
- Fully customizable
- Accessible by default

**Components Used**:
- Button, Card, Dialog
- Switch, Slider, Select
- Tabs, Tooltip
- And more as needed

## Additional Libraries

### State Management

**Zustand**: Lightweight state management
- Global app state
- Widget configurations
- Theme settings
- User preferences

### Data Fetching

**TanStack Query (React Query)**: Server state management
- Weather data fetching
- Calendar integration
- Caching and background updates

### Date & Time

**date-fns**: Modern date utility library
- Time formatting
- Time zone handling
- Date calculations

### Icons

**Lucide React**: Icon library
- Consistent icon set
- Tree-shakeable
- Customizable

### Animation

**Framer Motion**: Animation library
- Smooth transitions
- Gesture handling
- Layout animations

## Development Tools

### ESLint

**Purpose**: Code linting

Configuration:
- TypeScript rules
- React rules
- Import sorting
- Accessibility checks

### Prettier

**Purpose**: Code formatting

Configuration:
- Single quotes
- 2-space indentation
- Trailing commas
- Line width: 100

### Vitest

**Purpose**: Unit testing

Features:
- Fast execution
- Vite compatibility
- Component testing
- Coverage reporting

### Playwright

**Purpose**: E2E testing

Features:
- Cross-browser testing
- Electron testing
- Screenshot comparison
- Network mocking

## Build & Distribution

### electron-builder

**Purpose**: Application packaging

Supports:
- Windows (NSIS, MSI)
- macOS (DMG, PKG)
- Linux (AppImage, deb, rpm)
- Auto-update support

## Architecture Decisions

### Why Electron?

- Cross-platform desktop support
- Native OS integration
- Web technology familiarity
- Rich ecosystem

### Why React?

- Component reusability
- Strong ecosystem
- Team familiarity
- Excellent TypeScript support

### Why Vite over Webpack?

- Faster development experience
- Better developer experience
- Simpler configuration
- Future-proof (ESM-first)

### Why Tailwind CSS?

- Rapid development
- Consistency
- Dark mode support
- Small production bundle

### Why Zustand over Redux?

- Simpler API
- Less boilerplate
- Better TypeScript support
- Sufficient for our needs

## Performance Considerations

- Code splitting for widget lazy loading
- Memoization for expensive computations
- Virtualization for long lists (if needed)
- Optimized asset loading
- Minimal main process work

## Security Considerations

- Context isolation enabled
- Node integration disabled in renderer
- Content Security Policy
- Secure IPC patterns
- No remote module usage

## Future Considerations

- Plugin system architecture
- WebAssembly for performance-critical code
- Native modules for system integration
- Cloud sync infrastructure

---

Last updated: 2025-11-30
