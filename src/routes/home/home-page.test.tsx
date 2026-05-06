import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { HomePage } from '@/routes/home/home-page';

describe('HomePage', () => {
  it('renders the split hero titles and actions', () => {
    render(<HomePage />);

    expect(screen.getByRole('heading', { name: /designer/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /<coder>/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /product designer/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /front end developer/i })).toBeInTheDocument();
    expect(screen.getByText(/my latest work/i)).toBeInTheDocument();
  });
});
