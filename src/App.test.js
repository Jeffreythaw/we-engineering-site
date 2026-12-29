import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import HomePage from './pages/HomePage';

test('home switches walkthroughs with only one project iframe mounted', () => {
  const original = window.IntersectionObserver;
  window.IntersectionObserver = class {
    constructor(callback) { this.callback = callback; }
    observe() { this.callback([{ isIntersecting: true }]); }
    disconnect() {}
  };
  try {
    const { container } = render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <HomePage />
      </MemoryRouter>
    );
    const frames = () => container.querySelectorAll('iframe[src^="/animations/"]');
    expect(frames()).toHaveLength(1);
    expect(frames()[0].src).toContain('woodlands-spectrum-01-18');
    const button = screen.getByRole('button', { name: /Maintenance · HarbourLink/ });
    fireEvent.click(button);
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(frames()).toHaveLength(1);
    expect(frames()[0].src).toContain('harbourlink-innohub');
  } finally {
    window.IntersectionObserver = original;
  }
});
