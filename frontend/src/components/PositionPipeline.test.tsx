import React from 'react';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import PositionPipeline from './PositionPipeline';

type MockResponse = {
  ok: boolean;
  json: () => Promise<unknown>;
};

type MockRequest = {
  path: string;
  method?: string;
  response: MockResponse;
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
    applicationId: 101,
    fullName: 'Jane Smith',
    currentInterviewStep: 'Technical Interview',
    averageScore: 4,
  },
  {
    applicationId: 102,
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

const mockFetch = (requests: MockRequest[]) => {
  global.fetch = jest.fn((input: RequestInfo | URL, init?: RequestInit) => {
    const url = input.toString();
    const method = (init?.method || 'GET').toUpperCase();
    const matchedEntry = requests.find(
      (request) => url.includes(request.path) && (request.method || 'GET').toUpperCase() === method,
    );

    if (!matchedEntry) {
      return Promise.reject(new Error(`Unexpected request: ${method} ${url}`));
    }

    return Promise.resolve(matchedEntry.response as Response);
  }) as jest.Mock;
};

const createDataTransfer = () => {
  const store: Record<string, string> = {};

  return {
    setData: (type: string, value: string) => {
      store[type] = value;
    },
    getData: (type: string) => store[type] || '',
    dropEffect: 'move',
    effectAllowed: 'all',
  };
};

describe('PositionPipeline', () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  it('renders the position board, groups candidates by stage, and navigates back', async () => {
    mockFetch([
      {
        path: '/positions/1/interviewFlow',
        response: {
        ok: true,
        json: async () => interviewFlowResponse,
      },
      },
      {
        path: '/positions/1/candidates',
        response: {
        ok: true,
        json: async () => candidatesResponse,
      },
      },
    ]);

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
    mockFetch([
      {
        path: '/positions/1/interviewFlow',
        response: {
        ok: false,
        json: async () => ({}),
      },
      },
      {
        path: '/positions/1/candidates',
        response: {
        ok: true,
        json: async () => candidatesResponse,
      },
      },
    ]);

    renderPipeline();

    expect(await screen.findByText('No se pudo cargar el proceso de la posición. Inténtalo de nuevo.')).toBeInTheDocument();
  });

  it('warns when candidates cannot be matched to a stage', async () => {
    mockFetch([
      {
        path: '/positions/1/interviewFlow',
        response: {
        ok: true,
        json: async () => interviewFlowResponse,
      },
      },
      {
        path: '/positions/1/candidates',
        response: {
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
      },
    ]);

    renderPipeline();

    await waitFor(() => {
      expect(screen.getByText('Algunos candidatos no se han podido ubicar en una fase del proceso.')).toBeInTheDocument();
    });
  });

  it('moves a candidate to a different stage and sends the update request', async () => {
    mockFetch([
      {
        path: '/positions/1/interviewFlow',
        response: {
          ok: true,
          json: async () => interviewFlowResponse,
        },
      },
      {
        path: '/positions/1/candidates',
        response: {
          ok: true,
          json: async () => candidatesResponse,
        },
      },
      {
        path: '/candidates/102/stage',
        method: 'PUT',
        response: {
          ok: true,
          json: async () => ({ message: 'ok' }),
        },
      },
    ]);

    renderPipeline();

    await screen.findByRole('heading', { name: 'Senior backend engineer' });

    const dataTransfer = createDataTransfer();
    fireEvent.dragStart(screen.getByTestId('candidate-card-102'), { dataTransfer });
    fireEvent.drop(screen.getByTestId('stage-column-2'), { dataTransfer });

    await waitFor(() => {
      const technicalColumn = screen.getByTestId('stage-column-2');
      expect(within(technicalColumn).getByText('Carlos Garcia')).toBeInTheDocument();
    });

    const fetchMock = global.fetch as jest.Mock;
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/candidates/102/stage'),
      expect.objectContaining({
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ applicationId: '102', currentInterviewStep: '2' }),
      }),
    );
  });

  it('does not send an update when dropped in the same stage', async () => {
    mockFetch([
      {
        path: '/positions/1/interviewFlow',
        response: {
          ok: true,
          json: async () => interviewFlowResponse,
        },
      },
      {
        path: '/positions/1/candidates',
        response: {
          ok: true,
          json: async () => candidatesResponse,
        },
      },
    ]);

    renderPipeline();

    await screen.findByRole('heading', { name: 'Senior backend engineer' });

    const dataTransfer = createDataTransfer();
    fireEvent.dragStart(screen.getByTestId('candidate-card-102'), { dataTransfer });
    fireEvent.drop(screen.getByTestId('stage-column-1'), { dataTransfer });

    await waitFor(() => {
      expect(screen.getByText('Carlos Garcia')).toBeInTheDocument();
    });

    const fetchMock = global.fetch as jest.Mock;
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('rolls back the candidate stage and shows an error when the update fails', async () => {
    mockFetch([
      {
        path: '/positions/1/interviewFlow',
        response: {
          ok: true,
          json: async () => interviewFlowResponse,
        },
      },
      {
        path: '/positions/1/candidates',
        response: {
          ok: true,
          json: async () => candidatesResponse,
        },
      },
      {
        path: '/candidates/102/stage',
        method: 'PUT',
        response: {
          ok: false,
          json: async () => ({ message: 'failed' }),
        },
      },
    ]);

    renderPipeline();

    await screen.findByRole('heading', { name: 'Senior backend engineer' });

    const dataTransfer = createDataTransfer();
    fireEvent.dragStart(screen.getByTestId('candidate-card-102'), { dataTransfer });
    fireEvent.drop(screen.getByTestId('stage-column-2'), { dataTransfer });

    await screen.findByRole('alert');
    expect(screen.getByText('No se pudo actualizar la fase del candidato. Inténtalo de nuevo.')).toBeInTheDocument();

    const screeningColumn = screen.getByTestId('stage-column-1');
    expect(within(screeningColumn).getByText('Carlos Garcia')).toBeInTheDocument();
  });
});