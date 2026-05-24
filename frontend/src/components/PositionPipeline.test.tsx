import React from 'react';
import { createEvent, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import PositionPipeline from './PositionPipeline';

type MockResponse = {
  ok: boolean;
  status?: number;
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
    id: 1,
    applicationId: 101,
    fullName: 'Jane Smith',
    currentInterviewStep: 'Technical Interview',
    averageScore: 4,
  },
  {
    id: 2,
    applicationId: 102,
    fullName: 'Carlos Garcia',
    currentInterviewStep: 'Initial Screening',
    averageScore: 0,
  },
];

const renderPipeline = (initialEntry = '/positions/1') =>
  render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/positions" element={<div>Positions list</div>} />
        <Route path="/positions/:positionId" element={<PositionPipeline />} />
      </Routes>
    </MemoryRouter>,
  );

const mockFetch = (requests: MockRequest[]) => {
  global.fetch = jest.fn((input: RequestInfo | URL, init?: RequestInit) => {
    const url = input.toString();
    const normalizedUrl = url
      .replace('/position/', '/positions/')
      .replace('/interviewflow', '/interviewFlow')
      .toLowerCase();
    const method = (init?.method || 'GET').toUpperCase();
    const matchedEntry = requests.find(
      (request) => {
        const normalizedRequestPath = request.path
          .replace('/position/', '/positions/')
          .replace('/interviewflow', '/interviewFlow')
          .toLowerCase();
        return normalizedUrl.includes(normalizedRequestPath)
          && (request.method || 'GET').toUpperCase() === method;
      },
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
      {
        path: '/position/1/interviewflow',
        response: {
          ok: false,
          json: async () => ({}),
        },
      },
      {
        path: '/position/1/interviewFlow',
        response: {
          ok: false,
          json: async () => ({}),
        },
      },
      {
        path: '/positions/1/interviewflow',
        response: {
          ok: false,
          json: async () => ({}),
        },
      },
    ]);

    renderPipeline();

    expect(await screen.findByText('No se pudo cargar el proceso de la posición. Inténtalo de nuevo.')).toBeInTheDocument();
  });

  it('shows a not-found message when the position does not exist', async () => {
    mockFetch([
      {
        path: '/position/1/interviewflow',
        response: {
          ok: false,
          status: 404,
          json: async () => ({ message: 'Position not found' }),
        },
      },
      {
        path: '/positions/1/candidates',
        response: {
          ok: true,
          json: async () => [],
        },
      },
    ]);

    renderPipeline();

    expect(await screen.findByText('La posición solicitada no existe o ya no está disponible.')).toBeInTheDocument();
  });

  it('does not call backend endpoints for unknown position IDs', async () => {
    mockFetch([]);

    renderPipeline('/positions/3');

    expect(await screen.findByText('La posición solicitada no existe o ya no está disponible.')).toBeInTheDocument();
    expect(global.fetch).not.toHaveBeenCalled();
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
    const managerCandidate = {
      id: 3,
      applicationId: 103,
      fullName: 'Morgan Lee',
      currentInterviewStep: 'Manager Interview',
      averageScore: 5,
    };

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
          json: async () => [...candidatesResponse, managerCandidate],
        },
      },
      {
        path: '/candidates/2',
        method: 'PUT',
        response: {
          ok: false,
          json: async () => ({ message: 'fallback' }),
        },
      },
      {
        path: '/candidates/2/stage',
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
      expect(within(technicalColumn).getByText('Jane Smith')).toBeInTheDocument();
    });

    expect(within(screen.getByTestId('stage-column-3')).getByText('Morgan Lee')).toBeInTheDocument();
    expect(within(screen.getByTestId('stage-column-1')).queryByText('Carlos Garcia')).not.toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();

    const fetchMock = global.fetch as jest.Mock;
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/candidates/2/stage'),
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
        path: '/candidates/2',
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

  it('prevents dragging candidates without identifiers and shows an interaction error', async () => {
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
            {
              fullName: 'Nameless Candidate',
              currentInterviewStep: 'Initial Screening',
              averageScore: 2,
            },
          ],
        },
      },
    ]);

    renderPipeline();

    await screen.findByRole('heading', { name: 'Senior backend engineer' });

    const dataTransfer = createDataTransfer();
    fireEvent.dragStart(screen.getByTestId('candidate-card-Nameless Candidate'), {
      dataTransfer,
    });

    expect(screen.getByText('No se puede mover este candidato porque no tiene identificador de aplicación.')).toBeInTheDocument();
  });

  it('ignores empty drag payloads without updating the stage', async () => {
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

    fireEvent.drop(screen.getByTestId('stage-column-2'), {
      dataTransfer: createDataTransfer(),
    });

    await waitFor(() => {
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    expect((global.fetch as jest.Mock)).toHaveBeenCalledTimes(2);
  });

  it('shows an interaction error when the drag payload cannot be parsed', async () => {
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
    dataTransfer.setData('application/json', '{invalid-json');
    fireEvent.drop(screen.getByTestId('stage-column-2'), { dataTransfer });

    expect(await screen.findByText('No se pudo procesar el movimiento del candidato.')).toBeInTheDocument();
  });

  it('shows an interaction error when the dragged candidate is no longer on the board', async () => {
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
    dataTransfer.setData('application/json', JSON.stringify({
      boardIdentifier: '999',
      candidateId: '999',
      applicationId: '999',
      fromStepName: 'Initial Screening',
    }));

    fireEvent.drop(screen.getByTestId('stage-column-2'), { dataTransfer });

    expect(await screen.findByText('No se encontró el candidato que intentas mover.')).toBeInTheDocument();
  });

  it('shows an interaction error when the drag payload misses required identifiers', async () => {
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
    dataTransfer.setData('application/json', JSON.stringify({
      boardIdentifier: '102',
      candidateId: null,
      applicationId: null,
      fromStepName: 'Initial Screening',
    }));

    fireEvent.drop(screen.getByTestId('stage-column-2'), { dataTransfer });

    expect(await screen.findByText('No se pudo actualizar la fase porque faltan identificadores del candidato.')).toBeInTheDocument();
    expect((global.fetch as jest.Mock)).toHaveBeenCalledTimes(2);
  });

  it('shows a missing-position message when the route does not provide a position id', async () => {
    render(
      <MemoryRouter initialEntries={['/positions']}>
        <Routes>
          <Route path="/positions" element={<PositionPipeline />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByText('No se ha encontrado la posición solicitada.')).toBeInTheDocument();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it('applies responsive layout and interaction classes for the kanban board', async () => {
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

    expect(screen.getByTestId('position-board')).toHaveClass('position-board');
    expect(screen.getByRole('button', { name: 'Volver al listado de posiciones' })).toHaveClass('position-back-button');
    expect(screen.getByTestId('stage-column-1').parentElement).toHaveClass('col-12');
    expect(screen.getByTestId('candidate-card-101')).toHaveClass('position-candidate-card');

    const dragOverEvent = createEvent.dragOver(screen.getByTestId('stage-column-1'));
    fireEvent(screen.getByTestId('stage-column-1'), dragOverEvent);
    expect(dragOverEvent.defaultPrevented).toBe(true);
  });

  it('keeps long stage and candidate text visible with wrapping classes', async () => {
    mockFetch([
      {
        path: '/positions/1/interviewFlow',
        response: {
          ok: true,
          json: async () => ({
            positionName: 'Senior backend engineer role with a very long contextual title for responsive checks',
            interviewFlow: {
              id: 1,
              description: 'flow',
              interviewSteps: [
                {
                  id: 1,
                  interviewFlowId: 1,
                  interviewTypeId: 1,
                  name: 'Initial Screening Stage Name That Is Intentionally Very Long To Validate Wrapping',
                  orderIndex: 1,
                },
              ],
            },
          }),
        },
      },
      {
        path: '/positions/1/candidates',
        response: {
          ok: true,
          json: async () => [
            {
              id: 900,
              applicationId: 900,
              fullName: 'Candidate Name With An Extraordinarily Long Composite Value To Stress Layout Behavior',
              currentInterviewStep: 'Initial Screening Stage Name That Is Intentionally Very Long To Validate Wrapping',
              averageScore: 3,
            },
          ],
        },
      },
    ]);

    renderPipeline();

    const title = await screen.findByRole('heading', {
      name: 'Senior backend engineer role with a very long contextual title for responsive checks',
    });

    const longStageTitle = screen.getByRole('heading', {
      name: 'Initial Screening Stage Name That Is Intentionally Very Long To Validate Wrapping',
    });

    const longCandidateName = screen.getByRole('heading', {
      name: 'Candidate Name With An Extraordinarily Long Composite Value To Stress Layout Behavior',
    });

    expect(title).toHaveClass('position-pipeline-title');
    expect(longStageTitle).toHaveClass('position-stage-title');
    expect(longCandidateName).toHaveClass('position-candidate-name');
  });
});