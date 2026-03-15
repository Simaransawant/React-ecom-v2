import { render, screen } from '@testing-library/react';
import ProductCard from '@/components/product/ProductCard';

jest.mock('next/image', () => (props) => <img alt={props.alt} src={props.src} />);
jest.mock('next/link', () => ({ children }) => children);
jest.mock('@/hooks/useCart', () => ({ useCart: () => ({ addToCart: jest.fn() }) }));

test('renders product name and price', () => {
  render(<ProductCard product={{ id: '1', slug: 'demo', name: 'Demo', image: '/x.jpg', category: 'Cat', rating: 4, price: 19 }} />);
  expect(screen.getByText('Demo')).toBeInTheDocument();
  expect(screen.getByText('$19.00')).toBeInTheDocument();
});
