# Ambient

<div align="center">

**A customizable StandBy-style display for desktop, featuring widgets, themes, and interactive controls.**

[![License: BSL 1.1](https://img.shields.io/badge/License-BSL%201.1-blue.svg)](LICENSE.md)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![Electron](https://img.shields.io/badge/Electron-Latest-47848F.svg)](https://www.electronjs.org/)
[![React](https://img.shields.io/badge/React-18+-61DAFB.svg)](https://reactjs.org/)

</div>

---

## Overview

Ambient is an intelligent, customizable standby display that transforms your idle screen into a beautiful, informative control panel. Inspired by modern standby displays, Ambient provides quick access to essential information and controls without interrupting your workflow.

### Key Features

- **Widget System**: Modular architecture supporting time, weather, calendar, media controls, and custom widgets
- **Auto-Activation**: Automatically appears when your system is idle
- **Interactive Controls**: Full control panel functionality, not just a screensaver
- **Theme Engine**: Comprehensive theming system with light/dark mode support
- **Full-Screen Design**: Clean, glanceable interface that shows information without scrolling
- **Highly Customizable**: Configure widgets, themes, and behaviors to match your preferences
- **Cross-Platform**: Built with Electron for Windows, macOS, and Linux support

---

## Technology Stack

Ambient is built with modern web technologies:

- **[Electron](https://www.electronjs.org/)**: Cross-platform desktop framework
- **[React 18](https://reactjs.org/)**: UI component library
- **[TypeScript](https://www.typescriptlang.org/)**: Type-safe development
- **[Vite](https://vitejs.dev/)**: Fast build tool and dev server
- **[Tailwind CSS](https://tailwindcss.com/)**: Utility-first CSS framework
- **[Shadcn/ui](https://ui.shadcn.com/)**: High-quality React components

See [TECH_STACK.md](docs/TECH_STACK.md) for detailed information.

---

## Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/ambient.git
cd ambient

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## Usage

1. **Launch Ambient**: Start the application and it will run in the background
2. **Auto-Display**: The standby screen appears after a configured idle period (default: 5 minutes)
3. **Customize**: Access settings to configure widgets, themes, and behavior
4. **Interact**: Click widgets to interact with controls (media playback, calendar events, etc.)
5. **Exit**: Move mouse or press any key to dismiss the display

---

## Widget System

Ambient uses a flexible widget system that makes it easy to add and customize features:

### Built-in Widgets

- **Clock**: Multiple formats, time zones, and styles
- **Weather**: Current conditions and forecast
- **Calendar**: Upcoming events and appointments
- **Media Controls**: Play, pause, skip tracks
- **System Info**: CPU, memory, battery status
- **Quick Actions**: Shortcuts to common tasks

### Creating Custom Widgets

```typescript
import { Widget } from '@/types/widget';

export const MyWidget: Widget = {
  id: 'my-widget',
  name: 'My Custom Widget',
  component: MyWidgetComponent,
  defaultConfig: {
    // widget configuration
  },
};
```

See [docs/WIDGET_DEVELOPMENT.md](docs/WIDGET_DEVELOPMENT.md) for comprehensive guide.

---

## Theming

Ambient supports comprehensive theming:

- **Light/Dark Mode**: Automatic or manual theme switching
- **System Theme Following**: Sync with OS theme preferences
- **Custom Themes**: Create and share custom color schemes
- **Per-Widget Styling**: Fine-grained control over widget appearance

See [docs/THEMING.md](docs/THEMING.md) for theme development.

---

## Configuration

Configure Ambient through the settings UI or by editing `config.json`:

```json
{
  "idleTimeout": 300000,
  "theme": "auto",
  "widgets": {
    "enabled": ["clock", "weather", "calendar", "media"],
    "layout": "grid"
  },
  "display": {
    "fullscreen": true,
    "monitor": "primary"
  }
}
```

See [docs/CONFIGURATION.md](docs/CONFIGURATION.md) for all options.

---

## Development

### Project Structure

```
ambient/
├── src/
│   ├── main/           # Electron main process
│   ├── renderer/       # React application
│   ├── shared/         # Shared types and utilities
│   └── widgets/        # Widget implementations
├── docs/               # Documentation
├── tests/              # Test suites
└── build/              # Build configuration
```

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run test         # Run tests
npm run lint         # Lint code
npm run type-check   # TypeScript type checking
```

### Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

## Roadmap

### MVP (Current)

- [x] Project setup and architecture
- [ ] Core widget system
- [ ] Theme engine
- [ ] Idle detection
- [ ] Basic widgets (clock, weather, calendar, media)
- [ ] Settings UI

### Future

- [ ] Widget marketplace
- [ ] Plugin system
- [ ] Mobile companion app
- [ ] Cloud sync
- [ ] AI-powered widgets
- [ ] Multi-monitor support

---

## License

Ambient is licensed under the **Business Source License 1.1** (BSL 1.1).

- **Non-production use**: Free for development, testing, and personal use
- **Production use**: Limited restrictions (see LICENSE.md)
- **Change Date**: January 1, 2029
- **Change License**: Apache License 2.0

After January 1, 2029, Ambient will be fully open source under Apache 2.0.

See [LICENSE.md](LICENSE.md) for complete terms.

---

## Support

- **Documentation**: [docs/](docs/)
- **Issues**: [GitHub Issues](https://github.com/yourusername/ambient/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/ambient/discussions)

---

## Acknowledgments

Ambient is inspired by modern standby displays and built by the community.

- Thanks to all [contributors](https://github.com/yourusername/ambient/graphs/contributors)
- Built with amazing open-source tools

---

<div align="center">

**Made with ❤️ by the Ambient community**

[Website](https://ambient.dev) · [Documentation](docs/) · [GitHub](https://github.com/yourusername/ambient)

</div>
