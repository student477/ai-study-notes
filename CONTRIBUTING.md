# Contributing Guide

Thank you for your interest in contributing to AI Study Notes! This document provides guidelines for contributing to the project.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Help others learn and grow
- Report issues professionally

## How to Contribute

### 1. Fork the Repository

```bash
# Click "Fork" button on GitHub
git clone https://github.com/your-username/ai-study-notes.git
cd ai-study-notes
```

### 2. Create a Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
```

Branch naming conventions:
- `feature/description` - New features
- `fix/description` - Bug fixes
- `docs/description` - Documentation
- `refactor/description` - Code refactoring

### 3. Make Changes

- Follow existing code style
- Write clear, descriptive commit messages
- Keep commits atomic (one feature per commit)
- Update documentation if needed

### 4. Test Your Changes

```bash
# Backend
cd backend
npm install
npm test

# Frontend
cd frontend
npm install
npm test
```

### 5. Commit & Push

```bash
git add .
git commit -m "feat: Add new feature description"
git push origin feature/your-feature-name
```

### 6. Create Pull Request

1. Go to GitHub repository
2. Click "New Pull Request"
3. Select your branch
4. Fill in PR template
5. Submit for review

## Pull Request Template

```markdown
## Description
Brief description of changes.

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Related Issues
Closes #(issue number)

## Testing
Describe testing performed.

## Screenshots (if applicable)
Add screenshots for UI changes.

## Checklist
- [ ] Code follows style guidelines
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No new warnings generated
```

## Coding Standards

### JavaScript/Node.js

```javascript
// Use const/let, not var
const variable = 'value';

// Use arrow functions
const myFunction = () => {
  return result;
};

// Use template literals
const message = `Hello, ${name}!`;

// Use async/await
const fetchData = async () => {
  const data = await getData();
  return data;
};
```

### React

```jsx
// Functional components
const MyComponent = ({ prop }) => {
  const [state, setState] = useState(null);

  useEffect(() => {
    // Side effects
  }, [dependencies]);

  return (
    <div>
      {prop}
    </div>
  );
};

export default MyComponent;
```

### CSS

```css
/* Use descriptive class names */
.button-primary {
  padding: 12px 24px;
  background: linear-gradient(...);
  border-radius: 8px;
}

/* Avoid inline styles */
```

## File Structure

```
ai-study-notes/
├── backend/
│   └── src/
│       ├── models/
│       ├── routes/
│       ├── controllers/
│       └── middleware/
├── frontend/
│   └── src/
│       ├── pages/
│       ├── components/
│       ├── services/
│       └── styles/
```

## Git Workflow

### Before Starting Work

```bash
git fetch origin
git checkout main
git pull origin main
git checkout -b feature/your-feature
```

### During Development

```bash
# Commit frequently
git commit -m "feat: Partial feature implementation"

# Keep updated with main
git fetch origin
git rebase origin/main
```

### Before Submitting PR

```bash
# Squash commits if needed
git rebase -i origin/main

# Final push
git push origin feature/your-feature --force-with-lease
```

## Testing Guidelines

### Backend Tests

```javascript
// Use Jest
describe('authController', () => {
  test('should register a new user', async () => {
    const result = await register({
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123'
    });

    expect(result).toBeDefined();
    expect(result.token).toBeDefined();
  });
});
```

### Frontend Tests

```javascript
import { render, screen } from '@testing-library/react';
import LoginPage from '../pages/LoginPage';

test('renders login form', () => {
  render(<LoginPage />);
  expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
});
```

## Documentation

- Update README.md for user-facing changes
- Update API_REFERENCE.md for API changes
- Add JSDoc comments for functions
- Include examples for new features

### JSDoc Example

```javascript
/**
 * Summarize notes using OpenAI
 * @param {string} content - The content to summarize
 * @returns {Promise<string>} The generated summary
 * @throws {Error} If OpenAI API fails
 */
async function summarizeNotes(content) {
  // Implementation
}
```

## Performance Guidelines

- Minimize bundle size
- Avoid unnecessary re-renders (React)
- Use database indexing
- Implement caching strategies
- Optimize images and assets

## Security Best Practices

- Never commit `.env` files
- Validate all user inputs
- Use HTTPS for APIs
- Sanitize HTML/SQL
- Keep dependencies updated
- Use environment variables for secrets

## Reporting Issues

### Bug Report Template

```markdown
## Description
Brief description of the bug.

## Steps to Reproduce
1. Step 1
2. Step 2
3. Step 3

## Expected Behavior
What should happen?

## Actual Behavior
What actually happens?

## Environment
- OS: Windows/Mac/Linux
- Node.js: v18.x
- Browser: Chrome/Firefox

## Logs/Screenshots
Include relevant logs or screenshots.
```

### Feature Request Template

```markdown
## Description
What feature would you like to see?

## Use Case
Why is this feature needed?

## Proposed Solution
How would you like it to work?

## Alternatives
Other possible solutions?
```

## Development Setup

```bash
# Install Node.js 18+
# Clone repository
git clone https://github.com/student477/ai-study-notes.git

# Install dependencies
npm run install-all

# Setup environment variables
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Start development
npm run dev
```

## Common Tasks

### Adding a New API Endpoint

1. Create route in `backend/src/routes/`
2. Create controller in `backend/src/controllers/`
3. Add validation middleware if needed
4. Update API_REFERENCE.md
5. Test with Postman/cURL
6. Add frontend integration

### Adding a New Component

1. Create component in `frontend/src/components/`
2. Add prop types/interfaces
3. Write JSDoc comments
4. Add unit tests
5. Update relevant pages
6. Test responsiveness

## Review Process

1. **Automated Checks**
   - GitHub Actions runs tests
   - Code linting
   - Build verification

2. **Manual Review**
   - Code quality review
   - Security assessment
   - Documentation check

3. **Approval & Merge**
   - Minimum 1 approval required
   - All checks must pass
   - Branch is rebased
   - Merged to main

## Recognition

Contributors will be:
- Listed in README.md
- Given credit in releases
- Featured in project announcements

## Questions?

- Open an issue
- Join discussions
- Email: support@aistudynotes.com

---

Thank you for contributing! 🎉
