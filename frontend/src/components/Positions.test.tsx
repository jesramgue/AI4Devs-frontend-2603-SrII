import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Positions, { getPositionStatusBadgeClass } from './Positions';

describe('Positions', () => {
  it('renders the filters and all mocked positions', () => {
    render(
      <MemoryRouter>
        <Positions />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'Posiciones' })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Buscar por título')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Buscar por fecha')).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Estado' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Manager' })).toBeInTheDocument();
    expect(screen.getByText('Senior Backend Engineer')).toBeInTheDocument();
    expect(screen.getByText('Junior Android Engineer')).toBeInTheDocument();
    expect(screen.getByText('Product Manager')).toBeInTheDocument();
    expect(screen.getAllByText(/Manager:/)).toHaveLength(3);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Jane Smith')).toBeInTheDocument();
    expect(screen.getByText('Alex Jones')).toBeInTheDocument();

    expect(screen.getByText('Senior Backend Engineer').closest('.card')).toHaveTextContent('Deadline: 2024-12-31');
    expect(screen.getByText('Junior Android Engineer').closest('.card')).toHaveTextContent('Deadline: 2024-11-15');
    expect(screen.getByText('Product Manager').closest('.card')).toHaveTextContent('Deadline: 2024-07-31');
  });

  it('links only positions with an available pipeline and disables unavailable processes', () => {
    render(
      <MemoryRouter>
        <Positions />
      </MemoryRouter>,
    );

    const processLinks = screen.getAllByRole('link', { name: 'Ver proceso' });

    expect(processLinks[0]).toHaveAttribute('href', '/positions/1');
    expect(processLinks[1]).toHaveAttribute('href', '/positions/2');
    expect(screen.getByRole('button', { name: 'Proceso no disponible' })).toBeDisabled();
    expect(screen.getAllByRole('button', { name: 'Editar' })).toHaveLength(3);
  });

  it('shows the expected badge styles for each position status', () => {
    render(
      <MemoryRouter>
        <Positions />
      </MemoryRouter>,
    );

    const seniorCard = screen.getByText('Senior Backend Engineer').closest('.card');
    const juniorCard = screen.getByText('Junior Android Engineer').closest('.card');
    const draftCard = screen.getByText('Product Manager').closest('.card');

    expect(within(seniorCard as HTMLElement).getByText('Abierto')).toHaveClass('bg-warning');
    expect(within(juniorCard as HTMLElement).getByText('Contratado')).toHaveClass('bg-success');
    expect(within(draftCard as HTMLElement).getByText('Borrador')).toHaveClass('bg-secondary');
  });

  it('returns the expected badge class for known and fallback statuses', () => {
    expect(getPositionStatusBadgeClass('Abierto')).toBe('bg-warning');
    expect(getPositionStatusBadgeClass('Contratado')).toBe('bg-success');
    expect(getPositionStatusBadgeClass('Borrador')).toBe('bg-secondary');
    expect(getPositionStatusBadgeClass('Archivado')).toBe('bg-warning');
  });
});