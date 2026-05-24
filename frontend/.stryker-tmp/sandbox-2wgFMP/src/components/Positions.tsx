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
import React from 'react';
import { Card, Container, Row, Col, Form, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
type Position = {
  id: number;
  pipelineId?: number;
  title: string;
  manager: string;
  deadline: string;
  status: 'Abierto' | 'Contratado' | 'Cerrado' | 'Borrador';
};
const mockPositions: Position[] = stryMutAct_9fa48("397") ? [] : (stryCov_9fa48("397"), [stryMutAct_9fa48("398") ? {} : (stryCov_9fa48("398"), {
  id: 1,
  pipelineId: 1,
  title: stryMutAct_9fa48("399") ? "" : (stryCov_9fa48("399"), 'Senior Backend Engineer'),
  manager: stryMutAct_9fa48("400") ? "" : (stryCov_9fa48("400"), 'John Doe'),
  deadline: stryMutAct_9fa48("401") ? "" : (stryCov_9fa48("401"), '2024-12-31'),
  status: stryMutAct_9fa48("402") ? "" : (stryCov_9fa48("402"), 'Abierto')
}), stryMutAct_9fa48("403") ? {} : (stryCov_9fa48("403"), {
  id: 2,
  pipelineId: 2,
  title: stryMutAct_9fa48("404") ? "" : (stryCov_9fa48("404"), 'Junior Android Engineer'),
  manager: stryMutAct_9fa48("405") ? "" : (stryCov_9fa48("405"), 'Jane Smith'),
  deadline: stryMutAct_9fa48("406") ? "" : (stryCov_9fa48("406"), '2024-11-15'),
  status: stryMutAct_9fa48("407") ? "" : (stryCov_9fa48("407"), 'Contratado')
}), stryMutAct_9fa48("408") ? {} : (stryCov_9fa48("408"), {
  id: 3,
  title: stryMutAct_9fa48("409") ? "" : (stryCov_9fa48("409"), 'Product Manager'),
  manager: stryMutAct_9fa48("410") ? "" : (stryCov_9fa48("410"), 'Alex Jones'),
  deadline: stryMutAct_9fa48("411") ? "" : (stryCov_9fa48("411"), '2024-07-31'),
  status: stryMutAct_9fa48("412") ? "" : (stryCov_9fa48("412"), 'Borrador')
})]);
const Positions: React.FC = () => {
  if (stryMutAct_9fa48("413")) {
    {}
  } else {
    stryCov_9fa48("413");
    return <Container className="mt-5">
            <h2 className="text-center mb-4">Posiciones</h2>
            <Row className="mb-4">
                <Col md={3}>
                    <Form.Control type="text" placeholder="Buscar por título" />
                </Col>
                <Col md={3}>
                    <Form.Control type="date" placeholder="Buscar por fecha" />
                </Col>
                <Col md={3}>
                    <Form.Control as="select">
                        <option value="">Estado</option>
                        <option value="open">Abierto</option>
                        <option value="filled">Contratado</option>
                        <option value="closed">Cerrado</option>
                        <option value="draft">Borrador</option>
                    </Form.Control>
                </Col>
                <Col md={3}>
                    <Form.Control as="select">
                        <option value="">Manager</option>
                        <option value="john_doe">John Doe</option>
                        <option value="jane_smith">Jane Smith</option>
                        <option value="alex_jones">Alex Jones</option>
                    </Form.Control>
                </Col>
            </Row>
            <Row>
                {mockPositions.map(stryMutAct_9fa48("414") ? () => undefined : (stryCov_9fa48("414"), (position, index) => <Col md={4} key={index} className="mb-4">
                        <Card className="shadow-sm">
                            <Card.Body>
                                <Card.Title>{position.title}</Card.Title>
                                <Card.Text>
                                    <strong>Manager:</strong> {position.manager}<br />
                                    <strong>Deadline:</strong> {position.deadline}
                                </Card.Text>
                                <span className={stryMutAct_9fa48("415") ? `` : (stryCov_9fa48("415"), `badge ${(stryMutAct_9fa48("418") ? position.status !== 'Abierto' : stryMutAct_9fa48("417") ? false : stryMutAct_9fa48("416") ? true : (stryCov_9fa48("416", "417", "418"), position.status === (stryMutAct_9fa48("419") ? "" : (stryCov_9fa48("419"), 'Abierto')))) ? stryMutAct_9fa48("420") ? "" : (stryCov_9fa48("420"), 'bg-warning') : (stryMutAct_9fa48("423") ? position.status !== 'Contratado' : stryMutAct_9fa48("422") ? false : stryMutAct_9fa48("421") ? true : (stryCov_9fa48("421", "422", "423"), position.status === (stryMutAct_9fa48("424") ? "" : (stryCov_9fa48("424"), 'Contratado')))) ? stryMutAct_9fa48("425") ? "" : (stryCov_9fa48("425"), 'bg-success') : (stryMutAct_9fa48("428") ? position.status !== 'Borrador' : stryMutAct_9fa48("427") ? false : stryMutAct_9fa48("426") ? true : (stryCov_9fa48("426", "427", "428"), position.status === (stryMutAct_9fa48("429") ? "" : (stryCov_9fa48("429"), 'Borrador')))) ? stryMutAct_9fa48("430") ? "" : (stryCov_9fa48("430"), 'bg-secondary') : stryMutAct_9fa48("431") ? "" : (stryCov_9fa48("431"), 'bg-warning')} text-white`)}>
                                    {position.status}
                                </span>
                                <div className="d-flex justify-content-between mt-3">
                                    {position.pipelineId ? <Link to={stryMutAct_9fa48("432") ? `` : (stryCov_9fa48("432"), `/positions/${position.pipelineId}`)} className="btn btn-primary">Ver proceso</Link> : <Button variant="secondary" disabled>Proceso no disponible</Button>}
                                    <Button variant="secondary">Editar</Button>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>))}
            </Row>
        </Container>;
  }
};
export default Positions;