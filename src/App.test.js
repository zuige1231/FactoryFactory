// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders FactoryFactory title', () => {
    render(<App />);
    const titleElement = screen.getByText(/FactoryFactory/i);
    expect(titleElement).toBeInTheDocument();
});
