import React from 'react';
import { render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import App from './App';

test('renders user search', () => {
  render(<App />);
  expect(screen.getByPlaceholderText('Search Users...')).toBeInTheDocument();
});
