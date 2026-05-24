// @ts-nocheck
function stryNS_9fa48() {
  var g = typeof globalThis === 'object' && globalThis && globalThis.Math === Math && globalThis || new Function("return this")();
  var ns = g.__stryker__ || (g.__stryker__ = {});
  if (ns.activeMutant === undefined && g.process && g.process.env && g.process.env.__STRYKER_ACTIVE_MUTANT__) {
    ns.activeMutant = g.process.env.__STRYKER_ACTIVE_MUTANT__;
  }
  function retrieveNS() {
    return ns;
  }
  stryNS_9fa48 = retrieveNS;
  return retrieveNS();
}
stryNS_9fa48();
function stryCov_9fa48() {
  var ns = stryNS_9fa48();
  var cov = ns.mutantCoverage || (ns.mutantCoverage = {
    static: {},
    perTest: {}
  });
  function cover() {
    var c = cov.static;
    if (ns.currentTestId) {
      c = cov.perTest[ns.currentTestId] = cov.perTest[ns.currentTestId] || {};
    }
    var a = arguments;
    for (var i = 0; i < a.length; i++) {
      c[a[i]] = (c[a[i]] || 0) + 1;
    }
  }
  stryCov_9fa48 = cover;
  cover.apply(null, arguments);
}
function stryMutAct_9fa48(id) {
  var ns = stryNS_9fa48();
  function isActive(id) {
    if (ns.activeMutant === id) {
      if (ns.hitCount !== void 0 && ++ns.hitCount > ns.hitLimit) {
        throw new Error('Stryker: Hit count limit reached (' + ns.hitCount + ')');
      }
      return true;
    }
    return false;
  }
  stryMutAct_9fa48 = isActive;
  return isActive(id);
}
import React, { useEffect, useMemo, useState } from 'react';
import { Alert, Badge, Button, Card, Col, Container, Row, Spinner } from 'react-bootstrap';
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
type InterviewFlowApiResponse = InterviewFlowResponse | {
  interviewFlow: InterviewFlowResponse;
};
class HttpStatusError extends Error {
  status: number;
  constructor(status: number, message: string) {
    if (stryMutAct_9fa48("162")) {
      {}
    } else {
      stryCov_9fa48("162");
      super(message);
      this.status = status;
    }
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
const API_BASE_URL = stryMutAct_9fa48("165") ? process.env.REACT_APP_API_URL && 'http://localhost:3010' : stryMutAct_9fa48("164") ? false : stryMutAct_9fa48("163") ? true : (stryCov_9fa48("163", "164", "165"), process.env.REACT_APP_API_URL || (stryMutAct_9fa48("166") ? "" : (stryCov_9fa48("166"), 'http://localhost:3010')));
const KNOWN_POSITION_IDS = new Set(stryMutAct_9fa48("167") ? [] : (stryCov_9fa48("167"), [stryMutAct_9fa48("168") ? "" : (stryCov_9fa48("168"), '1'), stryMutAct_9fa48("169") ? "" : (stryCov_9fa48("169"), '2')]));
const fetchFirstSuccessful = async (urls: string[], stopOnStatuses: number[] = stryMutAct_9fa48("170") ? ["Stryker was here"] : (stryCov_9fa48("170"), [])) => {
  if (stryMutAct_9fa48("171")) {
    {}
  } else {
    stryCov_9fa48("171");
    let lastResponse: Response | null = null;
    for (const url of urls) {
      if (stryMutAct_9fa48("172")) {
        {}
      } else {
        stryCov_9fa48("172");
        const response = await fetch(url);
        if (stryMutAct_9fa48("174") ? false : stryMutAct_9fa48("173") ? true : (stryCov_9fa48("173", "174"), response.ok)) {
          if (stryMutAct_9fa48("175")) {
            {}
          } else {
            stryCov_9fa48("175");
            return response;
          }
        }
        if (stryMutAct_9fa48("177") ? false : stryMutAct_9fa48("176") ? true : (stryCov_9fa48("176", "177"), stopOnStatuses.includes(response.status))) {
          if (stryMutAct_9fa48("178")) {
            {}
          } else {
            stryCov_9fa48("178");
            throw new HttpStatusError(response.status, stryMutAct_9fa48("179") ? "" : (stryCov_9fa48("179"), 'request_stopped_by_status'));
          }
        }
        lastResponse = response;
      }
    }
    if (stryMutAct_9fa48("181") ? false : stryMutAct_9fa48("180") ? true : (stryCov_9fa48("180", "181"), lastResponse)) {
      if (stryMutAct_9fa48("182")) {
        {}
      } else {
        stryCov_9fa48("182");
        return lastResponse;
      }
    }
    throw new Error(stryMutAct_9fa48("183") ? "" : (stryCov_9fa48("183"), 'request_failed'));
  }
};
const fetchFirstSuccessfulWithInit = async (urls: string[], init: RequestInit) => {
  if (stryMutAct_9fa48("184")) {
    {}
  } else {
    stryCov_9fa48("184");
    let lastResponse: Response | null = null;
    for (const url of urls) {
      if (stryMutAct_9fa48("185")) {
        {}
      } else {
        stryCov_9fa48("185");
        const response = await fetch(url, init);
        if (stryMutAct_9fa48("187") ? false : stryMutAct_9fa48("186") ? true : (stryCov_9fa48("186", "187"), response.ok)) {
          if (stryMutAct_9fa48("188")) {
            {}
          } else {
            stryCov_9fa48("188");
            return response;
          }
        }
        lastResponse = response;
      }
    }
    if (stryMutAct_9fa48("190") ? false : stryMutAct_9fa48("189") ? true : (stryCov_9fa48("189", "190"), lastResponse)) {
      if (stryMutAct_9fa48("191")) {
        {}
      } else {
        stryCov_9fa48("191");
        return lastResponse;
      }
    }
    throw new Error(stryMutAct_9fa48("192") ? "" : (stryCov_9fa48("192"), 'request_failed'));
  }
};
const normalizeInterviewFlowData = (payload: InterviewFlowApiResponse): InterviewFlowResponse => {
  if (stryMutAct_9fa48("193")) {
    {}
  } else {
    stryCov_9fa48("193");
    if (stryMutAct_9fa48("196") ? 'interviewFlow' in payload || 'positionName' in payload.interviewFlow : stryMutAct_9fa48("195") ? false : stryMutAct_9fa48("194") ? true : (stryCov_9fa48("194", "195", "196"), (stryMutAct_9fa48("197") ? "" : (stryCov_9fa48("197"), 'interviewFlow')) in payload && (stryMutAct_9fa48("198") ? "" : (stryCov_9fa48("198"), 'positionName')) in payload.interviewFlow)) {
      if (stryMutAct_9fa48("199")) {
        {}
      } else {
        stryCov_9fa48("199");
        return payload.interviewFlow;
      }
    }
    return payload as InterviewFlowResponse;
  }
};
const PositionPipeline: React.FC = () => {
  if (stryMutAct_9fa48("200")) {
    {}
  } else {
    stryCov_9fa48("200");
    const navigate = useNavigate();
    const {
      positionId
    } = useParams<{
      positionId: string;
    }>();
    const [positionName, setPositionName] = useState(stryMutAct_9fa48("201") ? "Stryker was here!" : (stryCov_9fa48("201"), ''));
    const [steps, setSteps] = useState<InterviewStep[]>(stryMutAct_9fa48("202") ? ["Stryker was here"] : (stryCov_9fa48("202"), []));
    const [candidates, setCandidates] = useState<PositionCandidate[]>(stryMutAct_9fa48("203") ? ["Stryker was here"] : (stryCov_9fa48("203"), []));
    const [loading, setLoading] = useState(stryMutAct_9fa48("204") ? false : (stryCov_9fa48("204"), true));
    const [error, setError] = useState<string | null>(null);
    const [interactionError, setInteractionError] = useState<string | null>(null);
    useEffect(() => {
      if (stryMutAct_9fa48("205")) {
        {}
      } else {
        stryCov_9fa48("205");
        if (stryMutAct_9fa48("208") ? false : stryMutAct_9fa48("207") ? true : stryMutAct_9fa48("206") ? positionId : (stryCov_9fa48("206", "207", "208"), !positionId)) {
          if (stryMutAct_9fa48("209")) {
            {}
          } else {
            stryCov_9fa48("209");
            setError(stryMutAct_9fa48("210") ? "" : (stryCov_9fa48("210"), 'No se ha encontrado la posición solicitada.'));
            setLoading(stryMutAct_9fa48("211") ? true : (stryCov_9fa48("211"), false));
            return;
          }
        }
        if (stryMutAct_9fa48("214") ? false : stryMutAct_9fa48("213") ? true : stryMutAct_9fa48("212") ? KNOWN_POSITION_IDS.has(positionId) : (stryCov_9fa48("212", "213", "214"), !KNOWN_POSITION_IDS.has(positionId))) {
          if (stryMutAct_9fa48("215")) {
            {}
          } else {
            stryCov_9fa48("215");
            setError(stryMutAct_9fa48("216") ? "" : (stryCov_9fa48("216"), 'La posición solicitada no existe o ya no está disponible.'));
            setLoading(stryMutAct_9fa48("217") ? true : (stryCov_9fa48("217"), false));
            return;
          }
        }
        let active = stryMutAct_9fa48("218") ? false : (stryCov_9fa48("218"), true);
        const loadPositionPipeline = async () => {
          if (stryMutAct_9fa48("219")) {
            {}
          } else {
            stryCov_9fa48("219");
            setLoading(stryMutAct_9fa48("220") ? false : (stryCov_9fa48("220"), true));
            setError(null);
            try {
              if (stryMutAct_9fa48("221")) {
                {}
              } else {
                stryCov_9fa48("221");
                const [flowResponse, candidatesResponse] = await Promise.all(stryMutAct_9fa48("222") ? [] : (stryCov_9fa48("222"), [fetchFirstSuccessful(stryMutAct_9fa48("223") ? [] : (stryCov_9fa48("223"), [stryMutAct_9fa48("224") ? `` : (stryCov_9fa48("224"), `${API_BASE_URL}/position/${positionId}/interviewflow`), stryMutAct_9fa48("225") ? `` : (stryCov_9fa48("225"), `${API_BASE_URL}/position/${positionId}/interviewFlow`), stryMutAct_9fa48("226") ? `` : (stryCov_9fa48("226"), `${API_BASE_URL}/positions/${positionId}/interviewflow`), stryMutAct_9fa48("227") ? `` : (stryCov_9fa48("227"), `${API_BASE_URL}/positions/${positionId}/interviewFlow`)]), stryMutAct_9fa48("228") ? [] : (stryCov_9fa48("228"), [404])), fetchFirstSuccessful(stryMutAct_9fa48("229") ? [] : (stryCov_9fa48("229"), [stryMutAct_9fa48("230") ? `` : (stryCov_9fa48("230"), `${API_BASE_URL}/position/${positionId}/candidates`), stryMutAct_9fa48("231") ? `` : (stryCov_9fa48("231"), `${API_BASE_URL}/positions/${positionId}/candidates`)]))]));
                if (stryMutAct_9fa48("234") ? !flowResponse.ok && !candidatesResponse.ok : stryMutAct_9fa48("233") ? false : stryMutAct_9fa48("232") ? true : (stryCov_9fa48("232", "233", "234"), (stryMutAct_9fa48("235") ? flowResponse.ok : (stryCov_9fa48("235"), !flowResponse.ok)) || (stryMutAct_9fa48("236") ? candidatesResponse.ok : (stryCov_9fa48("236"), !candidatesResponse.ok)))) {
                  if (stryMutAct_9fa48("237")) {
                    {}
                  } else {
                    stryCov_9fa48("237");
                    throw new Error(stryMutAct_9fa48("238") ? "" : (stryCov_9fa48("238"), 'request_failed'));
                  }
                }
                const rawFlowData: InterviewFlowApiResponse = await flowResponse.json();
                const flowData = normalizeInterviewFlowData(rawFlowData);
                const candidatesData: PositionCandidate[] = await candidatesResponse.json();
                const orderedSteps = stryMutAct_9fa48("239") ? [...flowData.interviewFlow.interviewSteps] : (stryCov_9fa48("239"), (stryMutAct_9fa48("240") ? [] : (stryCov_9fa48("240"), [...flowData.interviewFlow.interviewSteps])).sort(stryMutAct_9fa48("241") ? () => undefined : (stryCov_9fa48("241"), (left, right) => stryMutAct_9fa48("244") ? left.orderIndex - right.orderIndex && left.id - right.id : stryMutAct_9fa48("243") ? false : stryMutAct_9fa48("242") ? true : (stryCov_9fa48("242", "243", "244"), (stryMutAct_9fa48("245") ? left.orderIndex + right.orderIndex : (stryCov_9fa48("245"), left.orderIndex - right.orderIndex)) || (stryMutAct_9fa48("246") ? left.id + right.id : (stryCov_9fa48("246"), left.id - right.id))))));
                if (stryMutAct_9fa48("249") ? false : stryMutAct_9fa48("248") ? true : stryMutAct_9fa48("247") ? active : (stryCov_9fa48("247", "248", "249"), !active)) {
                  if (stryMutAct_9fa48("250")) {
                    {}
                  } else {
                    stryCov_9fa48("250");
                    return;
                  }
                }
                setPositionName(flowData.positionName);
                setSteps(orderedSteps);
                setCandidates(candidatesData);
              }
            } catch (loadError) {
              if (stryMutAct_9fa48("251")) {
                {}
              } else {
                stryCov_9fa48("251");
                if (stryMutAct_9fa48("254") ? false : stryMutAct_9fa48("253") ? true : stryMutAct_9fa48("252") ? active : (stryCov_9fa48("252", "253", "254"), !active)) {
                  if (stryMutAct_9fa48("255")) {
                    {}
                  } else {
                    stryCov_9fa48("255");
                    return;
                  }
                }
                if (stryMutAct_9fa48("258") ? loadError instanceof HttpStatusError || loadError.status === 404 : stryMutAct_9fa48("257") ? false : stryMutAct_9fa48("256") ? true : (stryCov_9fa48("256", "257", "258"), loadError instanceof HttpStatusError && (stryMutAct_9fa48("260") ? loadError.status !== 404 : stryMutAct_9fa48("259") ? true : (stryCov_9fa48("259", "260"), loadError.status === 404)))) {
                  if (stryMutAct_9fa48("261")) {
                    {}
                  } else {
                    stryCov_9fa48("261");
                    setError(stryMutAct_9fa48("262") ? "" : (stryCov_9fa48("262"), 'La posición solicitada no existe o ya no está disponible.'));
                    return;
                  }
                }
                setError(stryMutAct_9fa48("263") ? "" : (stryCov_9fa48("263"), 'No se pudo cargar el proceso de la posición. Inténtalo de nuevo.'));
              }
            } finally {
              if (stryMutAct_9fa48("264")) {
                {}
              } else {
                stryCov_9fa48("264");
                if (stryMutAct_9fa48("266") ? false : stryMutAct_9fa48("265") ? true : (stryCov_9fa48("265", "266"), active)) {
                  if (stryMutAct_9fa48("267")) {
                    {}
                  } else {
                    stryCov_9fa48("267");
                    setLoading(stryMutAct_9fa48("268") ? true : (stryCov_9fa48("268"), false));
                  }
                }
              }
            }
          }
        };
        void loadPositionPipeline();
        return () => {
          if (stryMutAct_9fa48("269")) {
            {}
          } else {
            stryCov_9fa48("269");
            active = stryMutAct_9fa48("270") ? true : (stryCov_9fa48("270"), false);
          }
        };
      }
    }, stryMutAct_9fa48("271") ? [] : (stryCov_9fa48("271"), [positionId]));
    const board = useMemo(() => {
      if (stryMutAct_9fa48("272")) {
        {}
      } else {
        stryCov_9fa48("272");
        const candidatesByStep = new Map<string, PositionCandidate[]>();
        steps.forEach(step => {
          if (stryMutAct_9fa48("273")) {
            {}
          } else {
            stryCov_9fa48("273");
            candidatesByStep.set(step.name, stryMutAct_9fa48("274") ? ["Stryker was here"] : (stryCov_9fa48("274"), []));
          }
        });
        const unmatchedCandidates: PositionCandidate[] = stryMutAct_9fa48("275") ? ["Stryker was here"] : (stryCov_9fa48("275"), []);
        candidates.forEach(candidate => {
          if (stryMutAct_9fa48("276")) {
            {}
          } else {
            stryCov_9fa48("276");
            const stageCandidates = candidatesByStep.get(candidate.currentInterviewStep);
            if (stryMutAct_9fa48("278") ? false : stryMutAct_9fa48("277") ? true : (stryCov_9fa48("277", "278"), stageCandidates)) {
              if (stryMutAct_9fa48("279")) {
                {}
              } else {
                stryCov_9fa48("279");
                stageCandidates.push(candidate);
              }
            } else {
              if (stryMutAct_9fa48("280")) {
                {}
              } else {
                stryCov_9fa48("280");
                unmatchedCandidates.push(candidate);
              }
            }
          }
        });
        return stryMutAct_9fa48("281") ? {} : (stryCov_9fa48("281"), {
          columns: steps.map(stryMutAct_9fa48("282") ? () => undefined : (stryCov_9fa48("282"), step => stryMutAct_9fa48("283") ? {} : (stryCov_9fa48("283"), {
            ...step,
            candidates: stryMutAct_9fa48("284") ? candidatesByStep.get(step.name) && [] : (stryCov_9fa48("284"), candidatesByStep.get(step.name) ?? (stryMutAct_9fa48("285") ? ["Stryker was here"] : (stryCov_9fa48("285"), [])))
          }))),
          unmatchedCandidates
        });
      }
    }, stryMutAct_9fa48("286") ? [] : (stryCov_9fa48("286"), [candidates, steps]));
    const getCandidateIdentifier = (candidate: PositionCandidate): string | null => {
      if (stryMutAct_9fa48("287")) {
        {}
      } else {
        stryCov_9fa48("287");
        const identifier = stryMutAct_9fa48("288") ? candidate.applicationId && candidate.id : (stryCov_9fa48("288"), candidate.applicationId ?? candidate.id);
        return (stryMutAct_9fa48("291") ? identifier !== undefined || identifier !== null : stryMutAct_9fa48("290") ? false : stryMutAct_9fa48("289") ? true : (stryCov_9fa48("289", "290", "291"), (stryMutAct_9fa48("293") ? identifier === undefined : stryMutAct_9fa48("292") ? true : (stryCov_9fa48("292", "293"), identifier !== undefined)) && (stryMutAct_9fa48("295") ? identifier === null : stryMutAct_9fa48("294") ? true : (stryCov_9fa48("294", "295"), identifier !== null)))) ? String(identifier) : null;
      }
    };
    const getCandidateId = (candidate: PositionCandidate): string | null => {
      if (stryMutAct_9fa48("296")) {
        {}
      } else {
        stryCov_9fa48("296");
        return (stryMutAct_9fa48("299") ? candidate.id !== undefined || candidate.id !== null : stryMutAct_9fa48("298") ? false : stryMutAct_9fa48("297") ? true : (stryCov_9fa48("297", "298", "299"), (stryMutAct_9fa48("301") ? candidate.id === undefined : stryMutAct_9fa48("300") ? true : (stryCov_9fa48("300", "301"), candidate.id !== undefined)) && (stryMutAct_9fa48("303") ? candidate.id === null : stryMutAct_9fa48("302") ? true : (stryCov_9fa48("302", "303"), candidate.id !== null)))) ? String(candidate.id) : null;
      }
    };
    const getApplicationId = (candidate: PositionCandidate): string | null => {
      if (stryMutAct_9fa48("304")) {
        {}
      } else {
        stryCov_9fa48("304");
        return (stryMutAct_9fa48("307") ? candidate.applicationId !== undefined || candidate.applicationId !== null : stryMutAct_9fa48("306") ? false : stryMutAct_9fa48("305") ? true : (stryCov_9fa48("305", "306", "307"), (stryMutAct_9fa48("309") ? candidate.applicationId === undefined : stryMutAct_9fa48("308") ? true : (stryCov_9fa48("308", "309"), candidate.applicationId !== undefined)) && (stryMutAct_9fa48("311") ? candidate.applicationId === null : stryMutAct_9fa48("310") ? true : (stryCov_9fa48("310", "311"), candidate.applicationId !== null)))) ? String(candidate.applicationId) : null;
      }
    };
    const handleDragStart = (event: React.DragEvent<HTMLElement>, candidate: PositionCandidate) => {
      if (stryMutAct_9fa48("312")) {
        {}
      } else {
        stryCov_9fa48("312");
        const boardIdentifier = getCandidateIdentifier(candidate);
        const candidateId = getCandidateId(candidate);
        const applicationId = getApplicationId(candidate);
        if (stryMutAct_9fa48("315") ? false : stryMutAct_9fa48("314") ? true : stryMutAct_9fa48("313") ? boardIdentifier : (stryCov_9fa48("313", "314", "315"), !boardIdentifier)) {
          if (stryMutAct_9fa48("316")) {
            {}
          } else {
            stryCov_9fa48("316");
            event.preventDefault();
            setInteractionError(stryMutAct_9fa48("317") ? "" : (stryCov_9fa48("317"), 'No se puede mover este candidato porque no tiene identificador de aplicación.'));
            return;
          }
        }
        const payload: DragCandidatePayload = stryMutAct_9fa48("318") ? {} : (stryCov_9fa48("318"), {
          boardIdentifier,
          candidateId,
          applicationId,
          fromStepName: candidate.currentInterviewStep
        });
        event.dataTransfer.setData(stryMutAct_9fa48("319") ? "" : (stryCov_9fa48("319"), 'application/json'), JSON.stringify(payload));
        event.dataTransfer.effectAllowed = stryMutAct_9fa48("320") ? "" : (stryCov_9fa48("320"), 'move');
        setInteractionError(null);
      }
    };
    const handleDropOnStep = async (event: React.DragEvent<HTMLElement>, destinationStep: InterviewStep) => {
      if (stryMutAct_9fa48("321")) {
        {}
      } else {
        stryCov_9fa48("321");
        event.preventDefault();
        const payloadText = event.dataTransfer.getData(stryMutAct_9fa48("322") ? "" : (stryCov_9fa48("322"), 'application/json'));
        if (stryMutAct_9fa48("325") ? false : stryMutAct_9fa48("324") ? true : stryMutAct_9fa48("323") ? payloadText : (stryCov_9fa48("323", "324", "325"), !payloadText)) {
          if (stryMutAct_9fa48("326")) {
            {}
          } else {
            stryCov_9fa48("326");
            return;
          }
        }
        let payload: DragCandidatePayload;
        try {
          if (stryMutAct_9fa48("327")) {
            {}
          } else {
            stryCov_9fa48("327");
            payload = JSON.parse(payloadText) as DragCandidatePayload;
          }
        } catch (payloadError) {
          if (stryMutAct_9fa48("328")) {
            {}
          } else {
            stryCov_9fa48("328");
            setInteractionError(stryMutAct_9fa48("329") ? "" : (stryCov_9fa48("329"), 'No se pudo procesar el movimiento del candidato.'));
            return;
          }
        }
        if (stryMutAct_9fa48("332") ? payload.fromStepName !== destinationStep.name : stryMutAct_9fa48("331") ? false : stryMutAct_9fa48("330") ? true : (stryCov_9fa48("330", "331", "332"), payload.fromStepName === destinationStep.name)) {
          if (stryMutAct_9fa48("333")) {
            {}
          } else {
            stryCov_9fa48("333");
            return;
          }
        }
        const previousCandidates = candidates;
        const candidateToMove = previousCandidates.find(stryMutAct_9fa48("334") ? () => undefined : (stryCov_9fa48("334"), candidate => stryMutAct_9fa48("337") ? getCandidateIdentifier(candidate) !== payload.boardIdentifier : stryMutAct_9fa48("336") ? false : stryMutAct_9fa48("335") ? true : (stryCov_9fa48("335", "336", "337"), getCandidateIdentifier(candidate) === payload.boardIdentifier)));
        if (stryMutAct_9fa48("340") ? false : stryMutAct_9fa48("339") ? true : stryMutAct_9fa48("338") ? candidateToMove : (stryCov_9fa48("338", "339", "340"), !candidateToMove)) {
          if (stryMutAct_9fa48("341")) {
            {}
          } else {
            stryCov_9fa48("341");
            setInteractionError(stryMutAct_9fa48("342") ? "" : (stryCov_9fa48("342"), 'No se encontró el candidato que intentas mover.'));
            return;
          }
        }
        const optimisticCandidates = previousCandidates.map(stryMutAct_9fa48("343") ? () => undefined : (stryCov_9fa48("343"), candidate => (stryMutAct_9fa48("346") ? getCandidateIdentifier(candidate) !== payload.boardIdentifier : stryMutAct_9fa48("345") ? false : stryMutAct_9fa48("344") ? true : (stryCov_9fa48("344", "345", "346"), getCandidateIdentifier(candidate) === payload.boardIdentifier)) ? stryMutAct_9fa48("347") ? {} : (stryCov_9fa48("347"), {
          ...candidate,
          currentInterviewStep: destinationStep.name
        }) : candidate));
        const candidateIdForRoute = payload.candidateId;
        const applicationIdForBody = stryMutAct_9fa48("348") ? payload.applicationId && payload.boardIdentifier : (stryCov_9fa48("348"), payload.applicationId ?? payload.boardIdentifier);
        if (stryMutAct_9fa48("351") ? !candidateIdForRoute && !applicationIdForBody : stryMutAct_9fa48("350") ? false : stryMutAct_9fa48("349") ? true : (stryCov_9fa48("349", "350", "351"), (stryMutAct_9fa48("352") ? candidateIdForRoute : (stryCov_9fa48("352"), !candidateIdForRoute)) || (stryMutAct_9fa48("353") ? applicationIdForBody : (stryCov_9fa48("353"), !applicationIdForBody)))) {
          if (stryMutAct_9fa48("354")) {
            {}
          } else {
            stryCov_9fa48("354");
            setCandidates(previousCandidates);
            setInteractionError(stryMutAct_9fa48("355") ? "" : (stryCov_9fa48("355"), 'No se pudo actualizar la fase porque faltan identificadores del candidato.'));
            return;
          }
        }
        setInteractionError(null);
        setCandidates(optimisticCandidates);
        try {
          if (stryMutAct_9fa48("356")) {
            {}
          } else {
            stryCov_9fa48("356");
            const updateResponse = await fetchFirstSuccessfulWithInit(stryMutAct_9fa48("357") ? [] : (stryCov_9fa48("357"), [stryMutAct_9fa48("358") ? `` : (stryCov_9fa48("358"), `${API_BASE_URL}/candidates/${candidateIdForRoute}`), stryMutAct_9fa48("359") ? `` : (stryCov_9fa48("359"), `${API_BASE_URL}/candidates/${candidateIdForRoute}/stage`)]), stryMutAct_9fa48("360") ? {} : (stryCov_9fa48("360"), {
              method: stryMutAct_9fa48("361") ? "" : (stryCov_9fa48("361"), 'PUT'),
              headers: stryMutAct_9fa48("362") ? {} : (stryCov_9fa48("362"), {
                'Content-Type': stryMutAct_9fa48("363") ? "" : (stryCov_9fa48("363"), 'application/json')
              }),
              body: JSON.stringify(stryMutAct_9fa48("364") ? {} : (stryCov_9fa48("364"), {
                applicationId: applicationIdForBody,
                currentInterviewStep: String(destinationStep.id)
              }))
            }));
            if (stryMutAct_9fa48("367") ? false : stryMutAct_9fa48("366") ? true : stryMutAct_9fa48("365") ? updateResponse.ok : (stryCov_9fa48("365", "366", "367"), !updateResponse.ok)) {
              if (stryMutAct_9fa48("368")) {
                {}
              } else {
                stryCov_9fa48("368");
                throw new Error(stryMutAct_9fa48("369") ? "" : (stryCov_9fa48("369"), 'stage_update_failed'));
              }
            }
          }
        } catch (updateError) {
          if (stryMutAct_9fa48("370")) {
            {}
          } else {
            stryCov_9fa48("370");
            setCandidates(previousCandidates);
            setInteractionError(stryMutAct_9fa48("371") ? "" : (stryCov_9fa48("371"), 'No se pudo actualizar la fase del candidato. Inténtalo de nuevo.'));
          }
        }
      }
    };
    if (stryMutAct_9fa48("373") ? false : stryMutAct_9fa48("372") ? true : (stryCov_9fa48("372", "373"), loading)) {
      if (stryMutAct_9fa48("374")) {
        {}
      } else {
        stryCov_9fa48("374");
        return <Container className="py-5 text-center">
        <Spinner animation="border" role="status" className="mb-3" />
        <p className="mb-0">Cargando proceso de selección...</p>
      </Container>;
      }
    }
    if (stryMutAct_9fa48("376") ? false : stryMutAct_9fa48("375") ? true : (stryCov_9fa48("375", "376"), error)) {
      if (stryMutAct_9fa48("377")) {
        {}
      } else {
        stryCov_9fa48("377");
        return <Container className="py-5">
        <Alert variant="danger" className="mb-0">
          {error}
        </Alert>
      </Container>;
      }
    }
    return <Container className="py-4 position-pipeline">
      <div className="d-flex align-items-center gap-2 mb-4">
        <Button aria-label="Volver al listado de posiciones" variant="link" className="d-inline-flex align-items-center gap-2 p-0 text-decoration-none position-back-button" onClick={stryMutAct_9fa48("378") ? () => undefined : (stryCov_9fa48("378"), () => navigate(stryMutAct_9fa48("379") ? "" : (stryCov_9fa48("379"), '/positions')))}>
          <ArrowLeft size={20} />
          <span>Volver</span>
        </Button>
        <h1 className="h3 mb-0 position-pipeline-title">{positionName}</h1>
      </div>

      {interactionError ? <Alert variant="danger" className="mb-4" role="alert">
          {interactionError}
        </Alert> : null}

      <Row className="g-4 align-items-stretch position-board" data-testid="position-board">
        {board.columns.map(stryMutAct_9fa48("380") ? () => undefined : (stryCov_9fa48("380"), step => <Col xs={12} md={6} xl key={step.id} className="position-stage-column">
            <Card className="h-100 border-0 shadow-sm position-stage-card" data-testid={stryMutAct_9fa48("381") ? `` : (stryCov_9fa48("381"), `stage-column-${step.id}`)} onDragOver={stryMutAct_9fa48("382") ? () => undefined : (stryCov_9fa48("382"), event => event.preventDefault())} onDrop={event => {
            if (stryMutAct_9fa48("383")) {
              {}
            } else {
              stryCov_9fa48("383");
              void handleDropOnStep(event, step);
            }
          }}>
              <Card.Body className="d-flex flex-column gap-3 bg-light rounded-3 position-stage-body">
                <div className="d-flex align-items-center justify-content-between gap-2">
                  <Card.Title as="h2" className="h5 mb-0 position-stage-title">
                    {step.name}
                  </Card.Title>
                  <Badge bg="secondary">{step.candidates.length}</Badge>
                </div>

                <div className="d-flex flex-column gap-3 flex-grow-1">
                  {(stryMutAct_9fa48("386") ? step.candidates.length !== 0 : stryMutAct_9fa48("385") ? false : stryMutAct_9fa48("384") ? true : (stryCov_9fa48("384", "385", "386"), step.candidates.length === 0)) ? <div className="border rounded-3 bg-white p-3 text-muted text-center h-100 d-flex align-items-center justify-content-center position-stage-empty">
                      Sin candidatos en esta fase.
                    </div> : step.candidates.map(stryMutAct_9fa48("387") ? () => undefined : (stryCov_9fa48("387"), candidate => <Card key={stryMutAct_9fa48("388") ? `` : (stryCov_9fa48("388"), `${step.id}-${stryMutAct_9fa48("389") ? getCandidateIdentifier(candidate) && candidate.fullName : (stryCov_9fa48("389"), getCandidateIdentifier(candidate) ?? candidate.fullName)}`)} className="border-0 shadow-sm position-candidate-card" data-testid={stryMutAct_9fa48("390") ? `` : (stryCov_9fa48("390"), `candidate-card-${stryMutAct_9fa48("391") ? getCandidateIdentifier(candidate) && candidate.fullName : (stryCov_9fa48("391"), getCandidateIdentifier(candidate) ?? candidate.fullName)}`)} draggable={Boolean(getCandidateIdentifier(candidate))} onDragStart={stryMutAct_9fa48("392") ? () => undefined : (stryCov_9fa48("392"), event => handleDragStart(event, candidate))}>
                        <Card.Body>
                          <Card.Title as="h3" className="h6 mb-2 position-candidate-name">
                            {candidate.fullName}
                          </Card.Title>
                          <Card.Text className="mb-0 text-muted position-candidate-score">
                            Puntuación media: <strong>{candidate.averageScore}</strong>
                          </Card.Text>
                        </Card.Body>
                      </Card>))}
                </div>
              </Card.Body>
            </Card>
          </Col>))}
      </Row>

      {(stryMutAct_9fa48("396") ? board.unmatchedCandidates.length <= 0 : stryMutAct_9fa48("395") ? board.unmatchedCandidates.length >= 0 : stryMutAct_9fa48("394") ? false : stryMutAct_9fa48("393") ? true : (stryCov_9fa48("393", "394", "395", "396"), board.unmatchedCandidates.length > 0)) ? <Alert variant="warning" className="mt-4 mb-0">
          Algunos candidatos no se han podido ubicar en una fase del proceso.
        </Alert> : null}
    </Container>;
  }
};
export default PositionPipeline;