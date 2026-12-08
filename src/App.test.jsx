import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { EXTERNAL_LINKS, ROUTES } from './config/siteLinks';

test('renders the ORIVON landing page and primary messaging', () => {
  const { container } = render(<App />);

  expect(screen.getAllByRole('link', { name: 'ORIVON Industries home' })).toHaveLength(2);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/build hardware at the speed of innovation/i);
  expect(screen.getByText(/ORIVON INDUSTRIES brings ERP, MRP, MES and QMS together in one powerful manufacturing platform/i)).toBeInTheDocument();
  expect(screen.getByText(/Deploy in our cloud, your cloud or on-premises/i)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /five systems/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /run production with real-time operational data/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /trace every product back to its source/i })).toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: /contact sales/i }).some((link) => link.getAttribute('href') === '/contact')).toBe(true);
  expect(screen.getAllByRole('link', { name: /start free/i }).every((link) => link.getAttribute('href') === ROUTES.signup)).toBe(true);
  expect(screen.getByText(/A connected view of manufacturing work/i)).toBeInTheDocument();
  expect(screen.queryByRole('blockquote')).not.toBeInTheDocument();

  const internalLinks = Array.from(container.querySelectorAll('a[href^="#"]'));
  expect(internalLinks.every((link) => document.getElementById(link.getAttribute('href').slice(1)))).toBe(true);
});

test('opens the developer menu with working section links', () => {
  render(<App />);

  const developersButton = screen.getByRole('button', { name: /developers/i });
  fireEvent.click(developersButton);

  const developerOverviewLink = screen.getAllByRole('link', { name: /developer overview/i })[0];
  expect(developerOverviewLink).toHaveAttribute('href', '/developers');

  fireEvent.click(developerOverviewLink);
  expect(developersButton).toHaveAttribute('aria-expanded', 'false');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/build around thework of manufacturing/i);
});

test('navigates to pricing and switches the deployment options', () => {
  render(<App />);

  fireEvent.click(screen.getAllByRole('link', { name: 'Pricing' }).find((link) => link.getAttribute('href') === '/pricing'));
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/a clear view ofwhat fits your operation/i);

  fireEvent.click(screen.getByRole('tab', { name: /self-hosted/i }));
  expect(screen.getByRole('tabpanel', { name: /self-hosted options/i })).toBeInTheDocument();
});

test('toggles between dark and light themes', () => {
  render(<App />);

  const themeToggle = screen.getByRole('button', { name: /toggle theme/i });
  fireEvent.click(themeToggle);

  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  expect(themeToggle).toHaveAttribute('aria-pressed', 'true');
});

test('switches the API operation and code-language example', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'production.scheduleJob' }));
  fireEvent.click(screen.getByRole('tab', { name: 'Python' }));

  expect(screen.getByRole('tabpanel', { name: 'Python example' })).toHaveTextContent('production.scheduleJob');
});

test('renders all requested routes and keeps contact actions honest while the inbox is pending', () => {
  const previousPath = window.location.pathname;
  const routeCases = [
    [ROUTES.signup, /Create your\s*ORIVON workspace/i],
    [ROUTES.contact, /Let's talk about\s*how your team works/i],
    [ROUTES.apiDocs, /API documentation\s*is being prepared/i],
    [ROUTES.mcpDocs, /MCP documentation\s*is being prepared/i],
    [ROUTES.selfHosting, /Your operation.\s*Your environment/i],
  ];

  try {
    routeCases.forEach(([path, heading]) => {
      window.history.replaceState({}, '', path);
      const { unmount } = render(<App />);
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(heading);
      if (path === ROUTES.contact) {
        expect(screen.getByRole('button', { name: /continue to email/i })).toBeDisabled();
        expect(screen.getByRole('status')).toHaveTextContent(/official contact inbox is confirmed/i);
      }
      unmount();
    });
  } finally {
    window.history.replaceState({}, '', previousPath);
  }
});

test('uses provided social URLs and omits the unconfigured X link', () => {
  const { container } = render(<App />);
  const socialLinks = Array.from(container.querySelectorAll('.footer-social-links a'));

  expect(socialLinks).toHaveLength(2);
  expect(socialLinks.map((link) => link.getAttribute('href'))).toEqual([
    EXTERNAL_LINKS.social.linkedin,
    EXTERNAL_LINKS.social.github,
  ]);
  expect(socialLinks.map((link) => link.getAttribute('aria-label'))).toEqual([
    'LinkedIn — ORIVON Industries',
    'GitHub — ORIVON Industries',
  ]);
  expect(socialLinks.every((link) => link.target === '_blank' && link.rel.includes('noopener') && link.rel.includes('noreferrer'))).toBe(true);
  expect(socialLinks.every((link) => link.querySelector('svg'))).toBe(true);
  expect(EXTERNAL_LINKS.social.x).toBeNull();
  expect(EXTERNAL_LINKS.sourceCode).toBeNull();
});
