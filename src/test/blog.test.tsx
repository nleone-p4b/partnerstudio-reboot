import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { publishedPosts } from '../content/posts';
import Blog from '../pages/Blog';

vi.mock('@/integrations/supabase/client', () => ({ supabase: { functions: { invoke: vi.fn() } } }));

it('nessun articolo segnaposto è pubblicato', () => {
  expect(publishedPosts.filter(post => post.placeholder)).toEqual([]);
});

it.runIf(publishedPosts.length === 0)('senza articoli veri il blog avvisa ed è noindex', () => {
  document.head.innerHTML = '<meta name="robots" content="index, follow">';
  const { unmount } = render(<MemoryRouter><Blog/></MemoryRouter>);
  const robots = document.querySelector('meta[name="robots"]');
  expect(screen.getByText('Il primo articolo sta arrivando.')).toBeInTheDocument();
  expect(robots).toHaveAttribute('content', 'noindex, follow');
  unmount();
  expect(robots).toHaveAttribute('content', 'index, follow');
});
