# Contributing to Shelby-DePIN-Hub

Thank you for your interest in contributing to Shelby-DePIN-Hub! This document provides guidelines and instructions for contributing to the project.

## 🎯 Code of Conduct

Please be respectful and constructive in all interactions with other contributors and maintainers.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- pnpm 10+
- Git
- MySQL 8.0+

### Development Setup

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/shelby-depin-hub.git
   cd shelby-depin-hub
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Install dependencies**
   ```bash
   pnpm install
   ```

4. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

5. **Start development server**
   ```bash
   pnpm dev
   ```

## 📝 Commit Guidelines

We follow [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Commit Types

- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation only changes
- **style**: Changes that don't affect code meaning (formatting, etc.)
- **refactor**: Code change that neither fixes a bug nor adds a feature
- **perf**: Code change that improves performance
- **test**: Adding or updating tests
- **chore**: Changes to build process, dependencies, etc.

### Examples

```bash
git commit -m "feat(device): add device registration with Aptos wallet support"
git commit -m "fix(reward): correct reward calculation formula for quality bonus"
git commit -m "docs(api): update API documentation for marketplace endpoints"
```

## 🧪 Testing

All contributions should include tests:

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:coverage
```

### Test Guidelines

- Write tests for new features
- Update tests for bug fixes
- Maintain >80% code coverage
- Use descriptive test names
- Group related tests with `describe` blocks

## 🔍 Code Quality

### TypeScript

- Ensure all TypeScript checks pass: `pnpm check`
- Use strict mode
- Avoid `any` types when possible
- Write meaningful type definitions

### Linting

- Code must pass linting: `pnpm lint`
- Follow the project's ESLint configuration
- Use Prettier for code formatting

### Performance

- Consider performance implications
- Optimize database queries
- Use caching where appropriate
- Profile code for bottlenecks

## 📋 Pull Request Process

1. **Update your branch**
   ```bash
   git fetch origin
   git rebase origin/main
   ```

2. **Make your changes**
   - Keep commits atomic and focused
   - Write clear commit messages
   - Include tests for new functionality

3. **Run quality checks**
   ```bash
   pnpm check    # TypeScript
   pnpm lint     # ESLint
   pnpm test     # Tests
   pnpm build    # Build
   ```

4. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

5. **Create Pull Request**
   - Use a descriptive title
   - Reference related issues
   - Provide clear description of changes
   - Include screenshots for UI changes

### PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Related Issues
Fixes #(issue number)

## Changes Made
- Change 1
- Change 2

## Testing
Describe testing performed

## Screenshots (if applicable)
Add screenshots here

## Checklist
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No breaking changes
- [ ] Code follows style guidelines
```

## 📚 Documentation

- Update README.md for user-facing changes
- Add inline code comments for complex logic
- Update API documentation for endpoint changes
- Include examples for new features

## 🐛 Reporting Bugs

Use the bug report template when creating issues:

1. Search existing issues first
2. Provide clear reproduction steps
3. Include environment details
4. Attach relevant logs/screenshots
5. Specify expected vs actual behavior

## 💡 Suggesting Features

Use the feature request template:

1. Search existing issues/discussions
2. Describe the problem being solved
3. Propose a solution
4. Consider alternative approaches
5. Explain use cases

## 🔐 Security

- Never commit secrets or API keys
- Report security issues privately
- Follow security best practices
- Keep dependencies updated

## 📦 Dependencies

- Keep dependencies minimal
- Update regularly for security patches
- Document why new dependencies are needed
- Consider performance impact

## 🎓 Learning Resources

- [Shelby Protocol Docs](https://docs.shelby.io)
- [Aptos Developer Guide](https://aptos.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev)

## 💬 Getting Help

- Check existing documentation
- Search GitHub issues
- Ask in discussions
- Contact maintainers

## 🙏 Thank You

Thank you for contributing to Shelby-DePIN-Hub! Your efforts help make this project better for everyone.

---

**Happy Contributing! 🚀**
