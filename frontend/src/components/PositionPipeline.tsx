import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Badge,
  Button,
  Card,
  Col,
  Container,
  Row,
  Spinner,
} from 'react-bootstrap';
import { ArrowLeft } from 'react-bootstrap-icons';
import { useNavigate, useParams } from 'react-router-dom';
import './PositionPipeline.css';

type InterviewStep = {
  id: number;
  interviewFlowId: number;
  interviewTypeId: number;
  name: string;
  orderIndex: number;
};

type InterviewFlowResponse = {
  positionName: string;
  interviewFlow: {
    id: number;
    description: string;
    interviewSteps: InterviewStep[];
  };
};

type InterviewFlowApiResponse =
  | InterviewFlowResponse
  | {
      interviewFlow: InterviewFlowResponse;
    };

class HttpStatusError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

type PositionCandidate = {
  applicationId?: string | number;
  id?: string | number;
  fullName: string;
  currentInterviewStep: string;
  averageScore: number;
};

type DragCandidatePayload = {
  boardIdentifier: string;
  candidateId: string | null;
  applicationId: string | null;
  fromStepName: string;
};

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3010';
const KNOWN_POSITION_IDS = new Set(['1', '2']);

const fetchFirstSuccessful = async (urls: string[], stopOnStatuses: number[] = []) => {
  let lastResponse: Response | null = null;

  for (const url of urls) {
    const response = await fetch(url);

    if (response.ok) {
      return response;
    }

    if (stopOnStatuses.includes(response.status)) {
      throw new HttpStatusError(response.status, 'request_stopped_by_status');
    }

    lastResponse = response;
  }

  if (lastResponse) {
    return lastResponse;
  }

  throw new Error('request_failed');
};

const fetchFirstSuccessfulWithInit = async (urls: string[], init: RequestInit) => {
  let lastResponse: Response | null = null;

  for (const url of urls) {
    const response = await fetch(url, init);

    if (response.ok) {
      return response;
    }

    lastResponse = response;
  }

  if (lastResponse) {
    return lastResponse;
  }

  throw new Error('request_failed');
};

const normalizeInterviewFlowData = (payload: InterviewFlowApiResponse): InterviewFlowResponse => {
  if ('interviewFlow' in payload && 'positionName' in payload.interviewFlow) {
    return payload.interviewFlow;
  }

  return payload as InterviewFlowResponse;
};

const PositionPipeline: React.FC = () => {
  const navigate = useNavigate();
  const { positionId } = useParams<{ positionId: string }>();
  const [positionName, setPositionName] = useState('');
  const [steps, setSteps] = useState<InterviewStep[]>([]);
  const [candidates, setCandidates] = useState<PositionCandidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [interactionError, setInteractionError] = useState<string | null>(null);

  useEffect(() => {
    if (!positionId) {
      setError('No se ha encontrado la posición solicitada.');
      setLoading(false);
      return;
    }

    if (!KNOWN_POSITION_IDS.has(positionId)) {
      setError('La posición solicitada no existe o ya no está disponible.');
      setLoading(false);
      return;
    }

    let active = true;

    const loadPositionPipeline = async () => {
      setLoading(true);
      setError(null);

      try {
        const [flowResponse, candidatesResponse] = await Promise.all([
          fetchFirstSuccessful([
            `${API_BASE_URL}/position/${positionId}/interviewflow`,
            `${API_BASE_URL}/position/${positionId}/interviewFlow`,
            `${API_BASE_URL}/positions/${positionId}/interviewflow`,
            `${API_BASE_URL}/positions/${positionId}/interviewFlow`,
          ], [404]),
          fetchFirstSuccessful([
            `${API_BASE_URL}/position/${positionId}/candidates`,
            `${API_BASE_URL}/positions/${positionId}/candidates`,
          ]),
        ]);

        if (!flowResponse.ok || !candidatesResponse.ok) {
          throw new Error('request_failed');
        }

        const rawFlowData: InterviewFlowApiResponse = await flowResponse.json();
        const flowData = normalizeInterviewFlowData(rawFlowData);
        const candidatesData: PositionCandidate[] = await candidatesResponse.json();
        const orderedSteps = [...flowData.interviewFlow.interviewSteps].sort(
          (left, right) => left.orderIndex - right.orderIndex || left.id - right.id,
        );

        if (!active) {
          return;
        }

        setPositionName(flowData.positionName);
        setSteps(orderedSteps);
        setCandidates(candidatesData);
      } catch (loadError) {
        if (!active) {
          return;
        }

        if (loadError instanceof HttpStatusError && loadError.status === 404) {
          setError('La posición solicitada no existe o ya no está disponible.');
          return;
        }

        setError('No se pudo cargar el proceso de la posición. Inténtalo de nuevo.');
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadPositionPipeline();

    return () => {
      active = false;
    };
  }, [positionId]);

  const board = useMemo(() => {
    const candidatesByStep = new Map<string, PositionCandidate[]>();

    steps.forEach((step) => {
      candidatesByStep.set(step.name, []);
    });

    const unmatchedCandidates: PositionCandidate[] = [];

    candidates.forEach((candidate) => {
      const stageCandidates = candidatesByStep.get(candidate.currentInterviewStep);

      if (stageCandidates) {
        stageCandidates.push(candidate);
      } else {
        unmatchedCandidates.push(candidate);
      }
    });

    return {
      columns: steps.map((step) => ({
        ...step,
        candidates: candidatesByStep.get(step.name) ?? [],
      })),
      unmatchedCandidates,
    };
  }, [candidates, steps]);

  const getCandidateIdentifier = (candidate: PositionCandidate): string | null => {
    const identifier = candidate.applicationId ?? candidate.id;

    return identifier !== undefined && identifier !== null ? String(identifier) : null;
  };

  const getCandidateId = (candidate: PositionCandidate): string | null => {
    return candidate.id !== undefined && candidate.id !== null ? String(candidate.id) : null;
  };

  const getApplicationId = (candidate: PositionCandidate): string | null => {
    return candidate.applicationId !== undefined && candidate.applicationId !== null
      ? String(candidate.applicationId)
      : null;
  };

  const handleDragStart = (
    event: React.DragEvent<HTMLElement>,
    candidate: PositionCandidate,
  ) => {
    const boardIdentifier = getCandidateIdentifier(candidate);
    const candidateId = getCandidateId(candidate);
    const applicationId = getApplicationId(candidate);

    if (!boardIdentifier) {
      event.preventDefault();
      setInteractionError('No se puede mover este candidato porque no tiene identificador de aplicación.');
      return;
    }

    const payload: DragCandidatePayload = {
      boardIdentifier,
      candidateId,
      applicationId,
      fromStepName: candidate.currentInterviewStep,
    };

    event.dataTransfer.setData('application/json', JSON.stringify(payload));
    event.dataTransfer.effectAllowed = 'move';
    setInteractionError(null);
  };

  const handleDropOnStep = async (event: React.DragEvent<HTMLElement>, destinationStep: InterviewStep) => {
    event.preventDefault();

    const payloadText = event.dataTransfer.getData('application/json');

    if (!payloadText) {
      return;
    }

    let payload: DragCandidatePayload;

    try {
      payload = JSON.parse(payloadText) as DragCandidatePayload;
    } catch (payloadError) {
      setInteractionError('No se pudo procesar el movimiento del candidato.');
      return;
    }

    if (payload.fromStepName === destinationStep.name) {
      return;
    }

    const previousCandidates = candidates;
    const candidateToMove = previousCandidates.find(
      (candidate) => getCandidateIdentifier(candidate) === payload.boardIdentifier,
    );

    if (!candidateToMove) {
      setInteractionError('No se encontró el candidato que intentas mover.');
      return;
    }

    const optimisticCandidates = previousCandidates.map((candidate) =>
      getCandidateIdentifier(candidate) === payload.boardIdentifier
        ? { ...candidate, currentInterviewStep: destinationStep.name }
        : candidate,
    );

    const candidateIdForRoute = payload.candidateId;
    const applicationIdForBody = payload.applicationId ?? payload.boardIdentifier;

    if (!candidateIdForRoute || !applicationIdForBody) {
      setCandidates(previousCandidates);
      setInteractionError('No se pudo actualizar la fase porque faltan identificadores del candidato.');
      return;
    }

    setInteractionError(null);
    setCandidates(optimisticCandidates);

    try {
      const updateResponse = await fetchFirstSuccessfulWithInit(
        [
          `${API_BASE_URL}/candidates/${candidateIdForRoute}`,
          `${API_BASE_URL}/candidates/${candidateIdForRoute}/stage`,
        ],
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            applicationId: applicationIdForBody,
            currentInterviewStep: String(destinationStep.id),
          }),
        },
      );

      if (!updateResponse.ok) {
        throw new Error('stage_update_failed');
      }
    } catch (updateError) {
      setCandidates(previousCandidates);
      setInteractionError('No se pudo actualizar la fase del candidato. Inténtalo de nuevo.');
    }
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" role="status" className="mb-3" />
        <p className="mb-0">Cargando proceso de selección...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger" className="mb-0">
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4 position-pipeline">
      <div className="d-flex align-items-center gap-2 mb-4">
        <Button
          aria-label="Volver al listado de posiciones"
          variant="link"
          className="d-inline-flex align-items-center gap-2 p-0 text-decoration-none position-back-button"
          onClick={() => navigate('/positions')}
        >
          <ArrowLeft size={20} />
          <span>Volver</span>
        </Button>
        <h1 className="h3 mb-0 position-pipeline-title">{positionName}</h1>
      </div>

      {interactionError ? (
        <Alert variant="danger" className="mb-4" role="alert">
          {interactionError}
        </Alert>
      ) : null}

      <Row className="g-4 align-items-stretch position-board" data-testid="position-board">
        {board.columns.map((step) => (
          <Col xs={12} md={6} xl key={step.id} className="position-stage-column">
            <Card
              className="h-100 border-0 shadow-sm position-stage-card"
              data-testid={`stage-column-${step.id}`}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                void handleDropOnStep(event, step);
              }}
            >
              <Card.Body className="d-flex flex-column gap-3 bg-light rounded-3 position-stage-body">
                <div className="d-flex align-items-center justify-content-between gap-2">
                  <Card.Title as="h2" className="h5 mb-0 position-stage-title">
                    {step.name}
                  </Card.Title>
                  <Badge bg="secondary">{step.candidates.length}</Badge>
                </div>

                <div className="d-flex flex-column gap-3 flex-grow-1">
                  {step.candidates.length === 0 ? (
                    <div className="border rounded-3 bg-white p-3 text-muted text-center h-100 d-flex align-items-center justify-content-center position-stage-empty">
                      Sin candidatos en esta fase.
                    </div>
                  ) : (
                    step.candidates.map((candidate) => (
                      <Card
                        key={`${step.id}-${getCandidateIdentifier(candidate) ?? candidate.fullName}`}
                        className="border-0 shadow-sm position-candidate-card"
                        data-testid={`candidate-card-${getCandidateIdentifier(candidate) ?? candidate.fullName}`}
                        draggable={Boolean(getCandidateIdentifier(candidate))}
                        onDragStart={(event) => handleDragStart(event, candidate)}
                      >
                        <Card.Body>
                          <Card.Title as="h3" className="h6 mb-2 position-candidate-name">
                            {candidate.fullName}
                          </Card.Title>
                          <Card.Text className="mb-0 text-muted position-candidate-score">
                            Puntuación media: <strong>{candidate.averageScore}</strong>
                          </Card.Text>
                        </Card.Body>
                      </Card>
                    ))
                  )}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {board.unmatchedCandidates.length > 0 ? (
        <Alert variant="warning" className="mt-4 mb-0">
          Algunos candidatos no se han podido ubicar en una fase del proceso.
        </Alert>
      ) : null}
    </Container>
  );
};

export default PositionPipeline;