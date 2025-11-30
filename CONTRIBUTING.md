# Contributing to Ambient

Thank you for your interest in contributing to Ambient! This document provides guidelines and instructions for contributing.

## Code of Conduct

Be respectful, constructive, and collaborative. We're building this together.

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm, yarn, or pnpm
- Git
- A code editor (VS Code recommended)

### Development Setup

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/yourusername/ambient.git
   cd ambient
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start development server:
   ```bash
   npm run dev
   ```

## Development Workflow

### Branch Naming

- `feature/your-feature-name` - New features
- `fix/issue-description` - Bug fixes
- `docs/what-you-are-documenting` - Documentation updates
- `refactor/what-you-are-refactoring` - Code refactoring

### Commit Messages

Follow conventional commits:

```
type(scope): description

[optional body]

[optional footer]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Test additions or changes
- `chore`: Build process or auxiliary tool changes

Examples:
```
feat(widgets): add weather widget
fix(theme): resolve dark mode toggle issue
docs(readme): update installation instructions
```

### Code Style

- Use TypeScript for all new code
- Follow the existing code style
- Run `npm run lint` before committing
- Run `npm run type-check` to verify TypeScript types
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

### Testing

- Write tests for new features
- Ensure all tests pass: `npm run test`
- Aim for high code coverage
- Test both happy paths and edge cases

## Pull Request Process

1. **Create a Branch**: Create a feature branch from `main`
2. **Make Changes**: Implement your feature or fix
3. **Test**: Ensure all tests pass and add new tests if needed
4. **Commit**: Use conventional commit messages
5. **Push**: Push your branch to your fork
6. **Open PR**: Create a pull request with a clear description

### PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Changes Made
- List of specific changes
- Include relevant details

## Testing
- Describe testing performed
- Include test cases if applicable

## Screenshots
If applicable, add screenshots

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Tests added/updated
- [ ] All tests passing
```

## Widget Development

### Creating a New Widget

1. Create widget component in `src/widgets/`
2. Define widget type and configuration
3. Register widget in widget registry
4. Add tests
5. Update documentation

See [docs/WIDGET_DEVELOPMENT.md](docs/WIDGET_DEVELOPMENT.md) for detailed guide.

### Widget Guidelines

- Keep widgets focused and single-purpose
- Make widgets configurable
- Handle loading and error states
- Support both light and dark themes
- Optimize for performance
- Document configuration options

## Theme Development

See [docs/THEMING.md](docs/THEMING.md) for theme development guidelines.

## Documentation

- Update README.md for user-facing changes
- Add/update docs in `docs/` directory
- Include code examples where helpful
- Keep documentation clear and concise

## Reporting Bugs

Use GitHub Issues with the bug template:

1. **Description**: Clear description of the bug
2. **Steps to Reproduce**: Detailed steps
3. **Expected Behavior**: What should happen
4. **Actual Behavior**: What actually happens
5. **Environment**: OS, Node version, etc.
6. **Screenshots**: If applicable

## Requesting Features

Use GitHub Issues with the feature request template:

1. **Feature Description**: What you want to see
2. **Use Case**: Why it would be useful
3. **Alternatives**: Other solutions you've considered
4. **Additional Context**: Any other relevant information

## Questions?

- Check [existing issues](https://github.com/yourusername/ambient/issues)
- Start a [discussion](https://github.com/yourusername/ambient/discussions)
- Read the [documentation](docs/)

## License

By contributing, you agree that your contributions will be licensed under the BSL 1.1 license (converting to Apache 2.0 on January 1, 2029).

---

Thank you for contributing to Ambient!
