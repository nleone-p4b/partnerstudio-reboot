import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import { cookie, placeholders, privacy } from '../content/legal';
import Legal from '../pages/Legal';

vi.mock('@/integrations/supabase/client', () => ({ supabase: { functions: { invoke: vi.fn() } } }));

const robots = () => document.querySelector('meta[name="robots"]')?.getAttribute('content');
beforeEach(() => {
  window.scrollTo = vi.fn();
  document.head.innerHTML = '<meta name="robots" content="index, follow">';
});

it.each([privacy, cookie])('$title: avviso di bozza e noindex finché restano segnaposto', page => {
  expect(placeholders(page).length).toBeGreaterThan(0);
  const { unmount } = render(<MemoryRouter><Legal page={page}/></MemoryRouter>);
  expect(screen.getByRole('note')).toHaveTextContent('Bozza');
  expect(robots()).toBe('noindex, follow');
  unmount();
  expect(robots()).toBe('index, follow');
});

it('completata, la pagina perde avviso e noindex', () => {
  render(<MemoryRouter><Legal page={{ ...privacy, body: 'Testo definitivo.' }}/></MemoryRouter>);
  expect(screen.queryByRole('note')).not.toBeInTheDocument();
  expect(robots()).toBe('index, follow');
});

it('un dato solo da confermare basta a tenere la pagina in bozza', () => {
  render(<MemoryRouter><Legal page={{ ...privacy, body: 'Titolare **[DA CONFERMARE: è corretto?]**' }}/></MemoryRouter>);
  expect(screen.getByRole('note')).toBeInTheDocument();
  expect(robots()).toBe('noindex, follow');
});
