import React from 'react';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import PositionPipeline from './PositionPipeline';

type MockResponse = {
  ok: boolean;
  json: () => Promise<unknown>;
};

const interviewFlowResponse = {
  positionName: 'Senior backend engineer',
  interviewFlow: {
    id: 1,
    description: 'Standard development interview process',
    interviewSteps: [
      {
        id: 1,
        interviewFlowId: 1,
        interviewTypeId: 1,
        name: 'Initial Screening',
        orderIndex: 1,
      },
      {
        id: 2,
        interviewFlowId: 1,
        interviewTypeId: 2,
        name: 'Technical Interview',
        orderIndex: 2,
      },
      {
        id: 3,
        interviewFlowId: 1,
        interviewTypeId: 3,
        name: 'Manager Interview',
        orderIndex: 3,
      },
    ],
  },
};

const candidatesResponse = [
  {
    fullName: 'Jane Smith',
    currentInterviewStep: 'Technical Interview',
    averageScore: 4,
  },
  {
    fullName: 'Carlos Garcia',
    currentInterviewStep: 'Initial Screening',
    averageScore: 0,
  },
];

const renderPipeline = () =>
  render(
    <MemoryRouter initialEntries={['/positions/1']}>
      <Routes>
        <Route path="/positions" element={<div>Positions list</div>} />
        <Route path="/positions/:positionId" element={<PositionPipeline />} />
      </Routes>
    </MemoryRouter>,
  );

const mockFetch = (responses: Record<string, MockResponse>) => {
  global.fetch = jest.fn((input: RequestInfo | URL) => {
    const url = input.toString();
    const matchedEntry = Object.entries(responses).find(([path]) => url.includes(path));

    if (!matchedEntry) {
      return Promise.reject(new Error(`Unexpected request: ${url}`));
    }

    return Promise.resolve(matchedEntry[1] as Response);
  }) as jest.Mock;
};

describe('PositionPipeline', () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  it('renders the position board, groups candidates by stage, and navigates back', async () => {
    mockFetch({
      '/positions/1/interviewFlow': {
        ok: true,
        json: async () => interviewFlowResponse,
      },
      '/positions/1/candidates': {
        ok: true,
        json: async () => candidatesResponse,
      },
    });

    renderPipeline();

    expect(screen.getByText('Cargando proceso de selección...')).toBeInTheDocument();

    expect(await screen.findByRole('heading', { name: 'Senior backend engineer' })).toBeInTheDocument();

    const screeningColumn = screen.getByTestId('stage-column-1');
    const technicalColumn = screen.getByTestId('stage-column-2');
    const managerColumn = screen.getByTestId('stage-column-3');

    expect(within(screeningColumn).getByText('Carlos Garcia')).toBeInTheDocument();
    expect(within(screeningColumn).getByText(/Puntuación media:/)).toHaveTextContent('0');
    expect(within(technicalColumn).getByText('Jane Smith')).toBeInTheDocument();
    expect(within(managerColumn).getByText('Sin candidatos en esta fase.')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Volver al listado de posiciones' }));

    expect(await screen.findByText('Positions list')).toBeInTheDocument();
  });

  it('shows a user-friendly error when the initial load fails', async () => {
    mockFetch({
      '/positions/1/interviewFlow': {
        ok: false,
        json: async () => ({}),
      },
      '/positions/1/candidates': {
        ok: true,
        json: async () => candidatesResponse,
      },
    });

    renderPipeline();

    expect(await screen.findByText('No se pudo cargar el proceso de la posición. Inténtalo de nuevo.')).toBeInTheDocument();
  });

  it('warns when candidates cannot be matched to a stage', async () => {
    mockFetch({
      '/positions/1/interviewFlow': {
        ok: true,
        json: async () => interviewFlowResponse,
      },
      '/positions/1/candidates': {
        ok: true,
        json: async () => [
          ...candidatesResponse,
          {
            fullName: 'Jordan Lee',
            currentInterviewStep: 'Offer',
            averageScore: 5,
          },
        ],
      },
    });

    renderPipeline();

    await waitFor(() => {
      expect(screen.getByText('Algunos candidatos no se han podido ubicar en una fase del proceso.')).toBeInTheDocument();
    });
  });
});