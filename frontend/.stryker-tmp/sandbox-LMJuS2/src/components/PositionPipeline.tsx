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
    if (stryMutAct_9fa48("1")) {
      {}
    } else {
      stryCov_9fa48("1");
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
const API_BASE_URL = stryMutAct_9fa48("4") ? process.env.REACT_APP_API_URL && 'http://localhost:3010' : stryMutAct_9fa48("3") ? false : stryMutAct_9fa48("2") ? true : (stryCov_9fa48("2", "3", "4"), process.env.REACT_APP_API_URL || (stryMutAct_9fa48("5") ? "" : (stryCov_9fa48("5"), 'http://localhost:3010')));
const KNOWN_POSITION_IDS = new Set(stryMutAct_9fa48("6") ? [] : (stryCov_9fa48("6"), [stryMutAct_9fa48("7") ? "" : (stryCov_9fa48("7"), '1'), stryMutAct_9fa48("8") ? "" : (stryCov_9fa48("8"), '2')]));
const fetchFirstSuccessful = async (urls: string[], stopOnStatuses: number[] = stryMutAct_9fa48("9") ? ["Stryker was here"] : (stryCov_9fa48("9"), [])) => {
  if (stryMutAct_9fa48("10")) {
    {}
  } else {
    stryCov_9fa48("10");
    let lastResponse: Response | null = null;
    for (const url of urls) {
      if (stryMutAct_9fa48("11")) {
        {}
      } else {
        stryCov_9fa48("11");
        const response = await fetch(url);
        if (stryMutAct_9fa48("13") ? false : stryMutAct_9fa48("12") ? true : (stryCov_9fa48("12", "13"), response.ok)) {
          if (stryMutAct_9fa48("14")) {
            {}
          } else {
            stryCov_9fa48("14");
            return response;
          }
        }
        if (stryMutAct_9fa48("16") ? false : stryMutAct_9fa48("15") ? true : (stryCov_9fa48("15", "16"), stopOnStatuses.includes(response.status))) {
          if (stryMutAct_9fa48("17")) {
            {}
          } else {
            stryCov_9fa48("17");
            throw new HttpStatusError(response.status, stryMutAct_9fa48("18") ? "" : (stryCov_9fa48("18"), 'request_stopped_by_status'));
          }
        }
        lastResponse = response;
      }
    }
    if (stryMutAct_9fa48("20") ? false : stryMutAct_9fa48("19") ? true : (stryCov_9fa48("19", "20"), lastResponse)) {
      if (stryMutAct_9fa48("21")) {
        {}
      } else {
        stryCov_9fa48("21");
        return lastResponse;
      }
    }
    throw new Error(stryMutAct_9fa48("22") ? "" : (stryCov_9fa48("22"), 'request_failed'));
  }
};
const fetchFirstSuccessfulWithInit = async (urls: string[], init: RequestInit) => {
  if (stryMutAct_9fa48("23")) {
    {}
  } else {
    stryCov_9fa48("23");
    let lastResponse: Response | null = null;
    for (const url of urls) {
      if (stryMutAct_9fa48("24")) {
        {}
      } else {
        stryCov_9fa48("24");
        const response = await fetch(url, init);
        if (stryMutAct_9fa48("26") ? false : stryMutAct_9fa48("25") ? true : (stryCov_9fa48("25", "26"), response.ok)) {
          if (stryMutAct_9fa48("27")) {
            {}
          } else {
            stryCov_9fa48("27");
            return response;
          }
        }
        lastResponse = response;
      }
    }
    if (stryMutAct_9fa48("29") ? false : stryMutAct_9fa48("28") ? true : (stryCov_9fa48("28", "29"), lastResponse)) {
      if (stryMutAct_9fa48("30")) {
        {}
      } else {
        stryCov_9fa48("30");
        return lastResponse;
      }
    }
    throw new Error(stryMutAct_9fa48("31") ? "" : (stryCov_9fa48("31"), 'request_failed'));
  }
};
const normalizeInterviewFlowData = (payload: InterviewFlowApiResponse): InterviewFlowResponse => {
  if (stryMutAct_9fa48("32")) {
    {}
  } else {
    stryCov_9fa48("32");
    if (stryMutAct_9fa48("35") ? 'interviewFlow' in payload || 'positionName' in payload.interviewFlow : stryMutAct_9fa48("34") ? false : stryMutAct_9fa48("33") ? true : (stryCov_9fa48("33", "34", "35"), (stryMutAct_9fa48("36") ? "" : (stryCov_9fa48("36"), 'interviewFlow')) in payload && (stryMutAct_9fa48("37") ? "" : (stryCov_9fa48("37"), 'positionName')) in payload.interviewFlow)) {
      if (stryMutAct_9fa48("38")) {
        {}
      } else {
        stryCov_9fa48("38");
        return payload.interviewFlow;
      }
    }
    return payload as InterviewFlowResponse;
  }
};
const PositionPipeline: React.FC = () => {
  if (stryMutAct_9fa48("39")) {
    {}
  } else {
    stryCov_9fa48("39");
    const navigate = useNavigate();
    const {
      positionId
    } = useParams<{
      positionId: string;
    }>();
    const [positionName, setPositionName] = useState(stryMutAct_9fa48("40") ? "Stryker was here!" : (stryCov_9fa48("40"), ''));
    const [steps, setSteps] = useState<InterviewStep[]>(stryMutAct_9fa48("41") ? ["Stryker was here"] : (stryCov_9fa48("41"), []));
    const [candidates, setCandidates] = useState<PositionCandidate[]>(stryMutAct_9fa48("42") ? ["Stryker was here"] : (stryCov_9fa48("42"), []));
    const [loading, setLoading] = useState(stryMutAct_9fa48("43") ? false : (stryCov_9fa48("43"), true));
    const [error, setError] = useState<string | null>(null);
    const [interactionError, setInteractionError] = useState<string | null>(null);
    useEffect(() => {
      if (stryMutAct_9fa48("44")) {
        {}
      } else {
        stryCov_9fa48("44");
        if (stryMutAct_9fa48("47") ? false : stryMutAct_9fa48("46") ? true : stryMutAct_9fa48("45") ? positionId : (stryCov_9fa48("45", "46", "47"), !positionId)) {
          if (stryMutAct_9fa48("48")) {
            {}
          } else {
            stryCov_9fa48("48");
            setError(stryMutAct_9fa48("49") ? "" : (stryCov_9fa48("49"), 'No se ha encontrado la posición solicitada.'));
            setLoading(stryMutAct_9fa48("50") ? true : (stryCov_9fa48("50"), false));
            return;
          }
        }
        if (stryMutAct_9fa48("53") ? false : stryMutAct_9fa48("52") ? true : stryMutAct_9fa48("51") ? KNOWN_POSITION_IDS.has(positionId) : (stryCov_9fa48("51", "52", "53"), !KNOWN_POSITION_IDS.has(positionId))) {
          if (stryMutAct_9fa48("54")) {
            {}
          } else {
            stryCov_9fa48("54");
            setError(stryMutAct_9fa48("55") ? "" : (stryCov_9fa48("55"), 'La posición solicitada no existe o ya no está disponible.'));
            setLoading(stryMutAct_9fa48("56") ? true : (stryCov_9fa48("56"), false));
            return;
          }
        }
        let active = stryMutAct_9fa48("57") ? false : (stryCov_9fa48("57"), true);
        const loadPositionPipeline = async () => {
          if (stryMutAct_9fa48("58")) {
            {}
          } else {
            stryCov_9fa48("58");
            setLoading(stryMutAct_9fa48("59") ? false : (stryCov_9fa48("59"), true));
            setError(null);
            try {
              if (stryMutAct_9fa48("60")) {
                {}
              } else {
                stryCov_9fa48("60");
                const [flowResponse, candidatesResponse] = await Promise.all(stryMutAct_9fa48("61") ? [] : (stryCov_9fa48("61"), [fetchFirstSuccessful(stryMutAct_9fa48("62") ? [] : (stryCov_9fa48("62"), [stryMutAct_9fa48("63") ? `` : (stryCov_9fa48("63"), `${API_BASE_URL}/position/${positionId}/interviewflow`), stryMutAct_9fa48("64") ? `` : (stryCov_9fa48("64"), `${API_BASE_URL}/position/${positionId}/interviewFlow`), stryMutAct_9fa48("65") ? `` : (stryCov_9fa48("65"), `${API_BASE_URL}/positions/${positionId}/interviewflow`), stryMutAct_9fa48("66") ? `` : (stryCov_9fa48("66"), `${API_BASE_URL}/positions/${positionId}/interviewFlow`)]), stryMutAct_9fa48("67") ? [] : (stryCov_9fa48("67"), [404])), fetchFirstSuccessful(stryMutAct_9fa48("68") ? [] : (stryCov_9fa48("68"), [stryMutAct_9fa48("69") ? `` : (stryCov_9fa48("69"), `${API_BASE_URL}/position/${positionId}/candidates`), stryMutAct_9fa48("70") ? `` : (stryCov_9fa48("70"), `${API_BASE_URL}/positions/${positionId}/candidates`)]))]));
                if (stryMutAct_9fa48("73") ? !flowResponse.ok && !candidatesResponse.ok : stryMutAct_9fa48("72") ? false : stryMutAct_9fa48("71") ? true : (stryCov_9fa48("71", "72", "73"), (stryMutAct_9fa48("74") ? flowResponse.ok : (stryCov_9fa48("74"), !flowResponse.ok)) || (stryMutAct_9fa48("75") ? candidatesResponse.ok : (stryCov_9fa48("75"), !candidatesResponse.ok)))) {
                  if (stryMutAct_9fa48("76")) {
                    {}
                  } else {
                    stryCov_9fa48("76");
                    throw new Error(stryMutAct_9fa48("77") ? "" : (stryCov_9fa48("77"), 'request_failed'));
                  }
                }
                const rawFlowData: InterviewFlowApiResponse = await flowResponse.json();
                const flowData = normalizeInterviewFlowData(rawFlowData);
                const candidatesData: PositionCandidate[] = await candidatesResponse.json();
                const orderedSteps = stryMutAct_9fa48("78") ? [...flowData.interviewFlow.interviewSteps] : (stryCov_9fa48("78"), (stryMutAct_9fa48("79") ? [] : (stryCov_9fa48("79"), [...flowData.interviewFlow.interviewSteps])).sort(stryMutAct_9fa48("80") ? () => undefined : (stryCov_9fa48("80"), (left, right) => stryMutAct_9fa48("83") ? left.orderIndex - right.orderIndex && left.id - right.id : stryMutAct_9fa48("82") ? false : stryMutAct_9fa48("81") ? true : (stryCov_9fa48("81", "82", "83"), (stryMutAct_9fa48("84") ? left.orderIndex + right.orderIndex : (stryCov_9fa48("84"), left.orderIndex - right.orderIndex)) || (stryMutAct_9fa48("85") ? left.id + right.id : (stryCov_9fa48("85"), left.id - right.id))))));
                if (stryMutAct_9fa48("88") ? false : stryMutAct_9fa48("87") ? true : stryMutAct_9fa48("86") ? active : (stryCov_9fa48("86", "87", "88"), !active)) {
                  if (stryMutAct_9fa48("89")) {
                    {}
                  } else {
                    stryCov_9fa48("89");
                    return;
                  }
                }
                setPositionName(flowData.positionName);
                setSteps(orderedSteps);
                setCandidates(candidatesData);
              }
            } catch (loadError) {
              if (stryMutAct_9fa48("90")) {
                {}
              } else {
                stryCov_9fa48("90");
                if (stryMutAct_9fa48("93") ? false : stryMutAct_9fa48("92") ? true : stryMutAct_9fa48("91") ? active : (stryCov_9fa48("91", "92", "93"), !active)) {
                  if (stryMutAct_9fa48("94")) {
                    {}
                  } else {
                    stryCov_9fa48("94");
                    return;
                  }
                }
                if (stryMutAct_9fa48("97") ? loadError instanceof HttpStatusError || loadError.status === 404 : stryMutAct_9fa48("96") ? false : stryMutAct_9fa48("95") ? true : (stryCov_9fa48("95", "96", "97"), loadError instanceof HttpStatusError && (stryMutAct_9fa48("99") ? loadError.status !== 404 : stryMutAct_9fa48("98") ? true : (stryCov_9fa48("98", "99"), loadError.status === 404)))) {
                  if (stryMutAct_9fa48("100")) {
                    {}
                  } else {
                    stryCov_9fa48("100");
                    setError(stryMutAct_9fa48("101") ? "" : (stryCov_9fa48("101"), 'La posición solicitada no existe o ya no está disponible.'));
                    return;
                  }
                }
                setError(stryMutAct_9fa48("102") ? "" : (stryCov_9fa48("102"), 'No se pudo cargar el proceso de la posición. Inténtalo de nuevo.'));
              }
            } finally {
              if (stryMutAct_9fa48("103")) {
                {}
              } else {
                stryCov_9fa48("103");
                if (stryMutAct_9fa48("105") ? false : stryMutAct_9fa48("104") ? true : (stryCov_9fa48("104", "105"), active)) {
                  if (stryMutAct_9fa48("106")) {
                    {}
                  } else {
                    stryCov_9fa48("106");
                    setLoading(stryMutAct_9fa48("107") ? true : (stryCov_9fa48("107"), false));
                  }
                }
              }
            }
          }
        };
        void loadPositionPipeline();
        return () => {
          if (stryMutAct_9fa48("108")) {
            {}
          } else {
            stryCov_9fa48("108");
            active = stryMutAct_9fa48("109") ? true : (stryCov_9fa48("109"), false);
          }
        };
      }
    }, stryMutAct_9fa48("110") ? [] : (stryCov_9fa48("110"), [positionId]));
    const board = useMemo(() => {
      if (stryMutAct_9fa48("111")) {
        {}
      } else {
        stryCov_9fa48("111");
        const candidatesByStep = new Map<string, PositionCandidate[]>();
        steps.forEach(step => {
          if (stryMutAct_9fa48("112")) {
            {}
          } else {
            stryCov_9fa48("112");
            candidatesByStep.set(step.name, stryMutAct_9fa48("113") ? ["Stryker was here"] : (stryCov_9fa48("113"), []));
          }
        });
        const unmatchedCandidates: PositionCandidate[] = stryMutAct_9fa48("114") ? ["Stryker was here"] : (stryCov_9fa48("114"), []);
        candidates.forEach(candidate => {
          if (stryMutAct_9fa48("115")) {
            {}
          } else {
            stryCov_9fa48("115");
            const stageCandidates = candidatesByStep.get(candidate.currentInterviewStep);
            if (stryMutAct_9fa48("117") ? false : stryMutAct_9fa48("116") ? true : (stryCov_9fa48("116", "117"), stageCandidates)) {
              if (stryMutAct_9fa48("118")) {
                {}
              } else {
                stryCov_9fa48("118");
                stageCandidates.push(candidate);
              }
            } else {
              if (stryMutAct_9fa48("119")) {
                {}
              } else {
                stryCov_9fa48("119");
                unmatchedCandidates.push(candidate);
              }
            }
          }
        });
        return stryMutAct_9fa48("120") ? {} : (stryCov_9fa48("120"), {
          columns: steps.map(stryMutAct_9fa48("121") ? () => undefined : (stryCov_9fa48("121"), step => stryMutAct_9fa48("122") ? {} : (stryCov_9fa48("122"), {
            ...step,
            candidates: stryMutAct_9fa48("123") ? candidatesByStep.get(step.name) && [] : (stryCov_9fa48("123"), candidatesByStep.get(step.name) ?? (stryMutAct_9fa48("124") ? ["Stryker was here"] : (stryCov_9fa48("124"), [])))
          }))),
          unmatchedCandidates
        });
      }
    }, stryMutAct_9fa48("125") ? [] : (stryCov_9fa48("125"), [candidates, steps]));
    const getCandidateIdentifier = (candidate: PositionCandidate): string | null => {
      if (stryMutAct_9fa48("126")) {
        {}
      } else {
        stryCov_9fa48("126");
        const identifier = stryMutAct_9fa48("127") ? candidate.applicationId && candidate.id : (stryCov_9fa48("127"), candidate.applicationId ?? candidate.id);
        return (stryMutAct_9fa48("130") ? identifier !== undefined || identifier !== null : stryMutAct_9fa48("129") ? false : stryMutAct_9fa48("128") ? true : (stryCov_9fa48("128", "129", "130"), (stryMutAct_9fa48("132") ? identifier === undefined : stryMutAct_9fa48("131") ? true : (stryCov_9fa48("131", "132"), identifier !== undefined)) && (stryMutAct_9fa48("134") ? identifier === null : stryMutAct_9fa48("133") ? true : (stryCov_9fa48("133", "134"), identifier !== null)))) ? String(identifier) : null;
      }
    };
    const getCandidateId = (candidate: PositionCandidate): string | null => {
      if (stryMutAct_9fa48("135")) {
        {}
      } else {
        stryCov_9fa48("135");
        return (stryMutAct_9fa48("138") ? candidate.id !== undefined || candidate.id !== null : stryMutAct_9fa48("137") ? false : stryMutAct_9fa48("136") ? true : (stryCov_9fa48("136", "137", "138"), (stryMutAct_9fa48("140") ? candidate.id === undefined : stryMutAct_9fa48("139") ? true : (stryCov_9fa48("139", "140"), candidate.id !== undefined)) && (stryMutAct_9fa48("142") ? candidate.id === null : stryMutAct_9fa48("141") ? true : (stryCov_9fa48("141", "142"), candidate.id !== null)))) ? String(candidate.id) : null;
      }
    };
    const getApplicationId = (candidate: PositionCandidate): string | null => {
      if (stryMutAct_9fa48("143")) {
        {}
      } else {
        stryCov_9fa48("143");
        return (stryMutAct_9fa48("146") ? candidate.applicationId !== undefined || candidate.applicationId !== null : stryMutAct_9fa48("145") ? false : stryMutAct_9fa48("144") ? true : (stryCov_9fa48("144", "145", "146"), (stryMutAct_9fa48("148") ? candidate.applicationId === undefined : stryMutAct_9fa48("147") ? true : (stryCov_9fa48("147", "148"), candidate.applicationId !== undefined)) && (stryMutAct_9fa48("150") ? candidate.applicationId === null : stryMutAct_9fa48("149") ? true : (stryCov_9fa48("149", "150"), candidate.applicationId !== null)))) ? String(candidate.applicationId) : null;
      }
    };
    const handleDragStart = (event: React.DragEvent<HTMLElement>, candidate: PositionCandidate) => {
      if (stryMutAct_9fa48("151")) {
        {}
      } else {
        stryCov_9fa48("151");
        const boardIdentifier = getCandidateIdentifier(candidate);
        const candidateId = getCandidateId(candidate);
        const applicationId = getApplicationId(candidate);
        if (stryMutAct_9fa48("154") ? false : stryMutAct_9fa48("153") ? true : stryMutAct_9fa48("152") ? boardIdentifier : (stryCov_9fa48("152", "153", "154"), !boardIdentifier)) {
          if (stryMutAct_9fa48("155")) {
            {}
          } else {
            stryCov_9fa48("155");
            event.preventDefault();
            setInteractionError(stryMutAct_9fa48("156") ? "" : (stryCov_9fa48("156"), 'No se puede mover este candidato porque no tiene identificador de aplicación.'));
            return;
          }
        }
        const payload: DragCandidatePayload = stryMutAct_9fa48("157") ? {} : (stryCov_9fa48("157"), {
          boardIdentifier,
          candidateId,
          applicationId,
          fromStepName: candidate.currentInterviewStep
        });
        event.dataTransfer.setData(stryMutAct_9fa48("158") ? "" : (stryCov_9fa48("158"), 'application/json'), JSON.stringify(payload));
        event.dataTransfer.effectAllowed = stryMutAct_9fa48("159") ? "" : (stryCov_9fa48("159"), 'move');
        setInteractionError(null);
      }
    };
    const handleDropOnStep = async (event: React.DragEvent<HTMLElement>, destinationStep: InterviewStep) => {
      if (stryMutAct_9fa48("160")) {
        {}
      } else {
        stryCov_9fa48("160");
        event.preventDefault();
        const payloadText = event.dataTransfer.getData(stryMutAct_9fa48("161") ? "" : (stryCov_9fa48("161"), 'application/json'));
        if (stryMutAct_9fa48("164") ? false : stryMutAct_9fa48("163") ? true : stryMutAct_9fa48("162") ? payloadText : (stryCov_9fa48("162", "163", "164"), !payloadText)) {
          if (stryMutAct_9fa48("165")) {
            {}
          } else {
            stryCov_9fa48("165");
            return;
          }
        }
        let payload: DragCandidatePayload;
        try {
          if (stryMutAct_9fa48("166")) {
            {}
          } else {
            stryCov_9fa48("166");
            payload = JSON.parse(payloadText) as DragCandidatePayload;
          }
        } catch (payloadError) {
          if (stryMutAct_9fa48("167")) {
            {}
          } else {
            stryCov_9fa48("167");
            setInteractionError(stryMutAct_9fa48("168") ? "" : (stryCov_9fa48("168"), 'No se pudo procesar el movimiento del candidato.'));
            return;
          }
        }
        if (stryMutAct_9fa48("171") ? payload.fromStepName !== destinationStep.name : stryMutAct_9fa48("170") ? false : stryMutAct_9fa48("169") ? true : (stryCov_9fa48("169", "170", "171"), payload.fromStepName === destinationStep.name)) {
          if (stryMutAct_9fa48("172")) {
            {}
          } else {
            stryCov_9fa48("172");
            return;
          }
        }
        const previousCandidates = candidates;
        const candidateToMove = previousCandidates.find(stryMutAct_9fa48("173") ? () => undefined : (stryCov_9fa48("173"), candidate => stryMutAct_9fa48("176") ? getCandidateIdentifier(candidate) !== payload.boardIdentifier : stryMutAct_9fa48("175") ? false : stryMutAct_9fa48("174") ? true : (stryCov_9fa48("174", "175", "176"), getCandidateIdentifier(candidate) === payload.boardIdentifier)));
        if (stryMutAct_9fa48("179") ? false : stryMutAct_9fa48("178") ? true : stryMutAct_9fa48("177") ? candidateToMove : (stryCov_9fa48("177", "178", "179"), !candidateToMove)) {
          if (stryMutAct_9fa48("180")) {
            {}
          } else {
            stryCov_9fa48("180");
            setInteractionError(stryMutAct_9fa48("181") ? "" : (stryCov_9fa48("181"), 'No se encontró el candidato que intentas mover.'));
            return;
          }
        }
        const optimisticCandidates = previousCandidates.map(stryMutAct_9fa48("182") ? () => undefined : (stryCov_9fa48("182"), candidate => (stryMutAct_9fa48("185") ? getCandidateIdentifier(candidate) !== payload.boardIdentifier : stryMutAct_9fa48("184") ? false : stryMutAct_9fa48("183") ? true : (stryCov_9fa48("183", "184", "185"), getCandidateIdentifier(candidate) === payload.boardIdentifier)) ? stryMutAct_9fa48("186") ? {} : (stryCov_9fa48("186"), {
          ...candidate,
          currentInterviewStep: destinationStep.name
        }) : candidate));
        const candidateIdForRoute = payload.candidateId;
        const applicationIdForBody = stryMutAct_9fa48("187") ? payload.applicationId && payload.boardIdentifier : (stryCov_9fa48("187"), payload.applicationId ?? payload.boardIdentifier);
        if (stryMutAct_9fa48("190") ? !candidateIdForRoute && !applicationIdForBody : stryMutAct_9fa48("189") ? false : stryMutAct_9fa48("188") ? true : (stryCov_9fa48("188", "189", "190"), (stryMutAct_9fa48("191") ? candidateIdForRoute : (stryCov_9fa48("191"), !candidateIdForRoute)) || (stryMutAct_9fa48("192") ? applicationIdForBody : (stryCov_9fa48("192"), !applicationIdForBody)))) {
          if (stryMutAct_9fa48("193")) {
            {}
          } else {
            stryCov_9fa48("193");
            setCandidates(previousCandidates);
            setInteractionError(stryMutAct_9fa48("194") ? "" : (stryCov_9fa48("194"), 'No se pudo actualizar la fase porque faltan identificadores del candidato.'));
            return;
          }
        }
        setInteractionError(null);
        setCandidates(optimisticCandidates);
        try {
          if (stryMutAct_9fa48("195")) {
            {}
          } else {
            stryCov_9fa48("195");
            const updateResponse = await fetchFirstSuccessfulWithInit(stryMutAct_9fa48("196") ? [] : (stryCov_9fa48("196"), [stryMutAct_9fa48("197") ? `` : (stryCov_9fa48("197"), `${API_BASE_URL}/candidates/${candidateIdForRoute}`), stryMutAct_9fa48("198") ? `` : (stryCov_9fa48("198"), `${API_BASE_URL}/candidates/${candidateIdForRoute}/stage`)]), stryMutAct_9fa48("199") ? {} : (stryCov_9fa48("199"), {
              method: stryMutAct_9fa48("200") ? "" : (stryCov_9fa48("200"), 'PUT'),
              headers: stryMutAct_9fa48("201") ? {} : (stryCov_9fa48("201"), {
                'Content-Type': stryMutAct_9fa48("202") ? "" : (stryCov_9fa48("202"), 'application/json')
              }),
              body: JSON.stringify(stryMutAct_9fa48("203") ? {} : (stryCov_9fa48("203"), {
                applicationId: applicationIdForBody,
                currentInterviewStep: String(destinationStep.id)
              }))
            }));
            if (stryMutAct_9fa48("206") ? false : stryMutAct_9fa48("205") ? true : stryMutAct_9fa48("204") ? updateResponse.ok : (stryCov_9fa48("204", "205", "206"), !updateResponse.ok)) {
              if (stryMutAct_9fa48("207")) {
                {}
              } else {
                stryCov_9fa48("207");
                throw new Error(stryMutAct_9fa48("208") ? "" : (stryCov_9fa48("208"), 'stage_update_failed'));
              }
            }
          }
        } catch (updateError) {
          if (stryMutAct_9fa48("209")) {
            {}
          } else {
            stryCov_9fa48("209");
            setCandidates(previousCandidates);
            setInteractionError(stryMutAct_9fa48("210") ? "" : (stryCov_9fa48("210"), 'No se pudo actualizar la fase del candidato. Inténtalo de nuevo.'));
          }
        }
      }
    };
    if (stryMutAct_9fa48("212") ? false : stryMutAct_9fa48("211") ? true : (stryCov_9fa48("211", "212"), loading)) {
      if (stryMutAct_9fa48("213")) {
        {}
      } else {
        stryCov_9fa48("213");
        return <Container className="py-5 text-center">
        <Spinner animation="border" role="status" className="mb-3" />
        <p className="mb-0">Cargando proceso de selección...</p>
      </Container>;
      }
    }
    if (stryMutAct_9fa48("215") ? false : stryMutAct_9fa48("214") ? true : (stryCov_9fa48("214", "215"), error)) {
      if (stryMutAct_9fa48("216")) {
        {}
      } else {
        stryCov_9fa48("216");
        return <Container className="py-5">
        <Alert variant="danger" className="mb-0">
          {error}
        </Alert>
      </Container>;
      }
    }
    return <Container className="py-4 position-pipeline">
      <div className="d-flex align-items-center gap-2 mb-4">
        <Button aria-label="Volver al listado de posiciones" variant="link" className="d-inline-flex align-items-center gap-2 p-0 text-decoration-none position-back-button" onClick={stryMutAct_9fa48("217") ? () => undefined : (stryCov_9fa48("217"), () => navigate(stryMutAct_9fa48("218") ? "" : (stryCov_9fa48("218"), '/positions')))}>
          <ArrowLeft size={20} />
          <span>Volver</span>
        </Button>
        <h1 className="h3 mb-0 position-pipeline-title">{positionName}</h1>
      </div>

      {interactionError ? <Alert variant="danger" className="mb-4" role="alert">
          {interactionError}
        </Alert> : null}

      <Row className="g-4 align-items-stretch position-board" data-testid="position-board">
        {board.columns.map(stryMutAct_9fa48("219") ? () => undefined : (stryCov_9fa48("219"), step => <Col xs={12} md={6} xl key={step.id} className="position-stage-column">
            <Card className="h-100 border-0 shadow-sm position-stage-card" data-testid={stryMutAct_9fa48("220") ? `` : (stryCov_9fa48("220"), `stage-column-${step.id}`)} onDragOver={stryMutAct_9fa48("221") ? () => undefined : (stryCov_9fa48("221"), event => event.preventDefault())} onDrop={event => {
            if (stryMutAct_9fa48("222")) {
              {}
            } else {
              stryCov_9fa48("222");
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
                  {(stryMutAct_9fa48("225") ? step.candidates.length !== 0 : stryMutAct_9fa48("224") ? false : stryMutAct_9fa48("223") ? true : (stryCov_9fa48("223", "224", "225"), step.candidates.length === 0)) ? <div className="border rounded-3 bg-white p-3 text-muted text-center h-100 d-flex align-items-center justify-content-center position-stage-empty">
                      Sin candidatos en esta fase.
                    </div> : step.candidates.map(stryMutAct_9fa48("226") ? () => undefined : (stryCov_9fa48("226"), candidate => <Card key={stryMutAct_9fa48("227") ? `` : (stryCov_9fa48("227"), `${step.id}-${stryMutAct_9fa48("228") ? getCandidateIdentifier(candidate) && candidate.fullName : (stryCov_9fa48("228"), getCandidateIdentifier(candidate) ?? candidate.fullName)}`)} className="border-0 shadow-sm position-candidate-card" data-testid={stryMutAct_9fa48("229") ? `` : (stryCov_9fa48("229"), `candidate-card-${stryMutAct_9fa48("230") ? getCandidateIdentifier(candidate) && candidate.fullName : (stryCov_9fa48("230"), getCandidateIdentifier(candidate) ?? candidate.fullName)}`)} draggable={Boolean(getCandidateIdentifier(candidate))} onDragStart={stryMutAct_9fa48("231") ? () => undefined : (stryCov_9fa48("231"), event => handleDragStart(event, candidate))}>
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

      {(stryMutAct_9fa48("235") ? board.unmatchedCandidates.length <= 0 : stryMutAct_9fa48("234") ? board.unmatchedCandidates.length >= 0 : stryMutAct_9fa48("233") ? false : stryMutAct_9fa48("232") ? true : (stryCov_9fa48("232", "233", "234", "235"), board.unmatchedCandidates.length > 0)) ? <Alert variant="warning" className="mt-4 mb-0">
          Algunos candidatos no se han podido ubicar en una fase del proceso.
        </Alert> : null}
    </Container>;
  }
};
export default PositionPipeline;