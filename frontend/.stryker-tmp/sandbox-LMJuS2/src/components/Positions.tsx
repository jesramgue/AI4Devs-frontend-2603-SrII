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
const mockPositions: Position[] = stryMutAct_9fa48("236") ? [] : (stryCov_9fa48("236"), [stryMutAct_9fa48("237") ? {} : (stryCov_9fa48("237"), {
  id: 1,
  pipelineId: 1,
  title: stryMutAct_9fa48("238") ? "" : (stryCov_9fa48("238"), 'Senior Backend Engineer'),
  manager: stryMutAct_9fa48("239") ? "" : (stryCov_9fa48("239"), 'John Doe'),
  deadline: stryMutAct_9fa48("240") ? "" : (stryCov_9fa48("240"), '2024-12-31'),
  status: stryMutAct_9fa48("241") ? "" : (stryCov_9fa48("241"), 'Abierto')
}), stryMutAct_9fa48("242") ? {} : (stryCov_9fa48("242"), {
  id: 2,
  pipelineId: 2,
  title: stryMutAct_9fa48("243") ? "" : (stryCov_9fa48("243"), 'Junior Android Engineer'),
  manager: stryMutAct_9fa48("244") ? "" : (stryCov_9fa48("244"), 'Jane Smith'),
  deadline: stryMutAct_9fa48("245") ? "" : (stryCov_9fa48("245"), '2024-11-15'),
  status: stryMutAct_9fa48("246") ? "" : (stryCov_9fa48("246"), 'Contratado')
}), stryMutAct_9fa48("247") ? {} : (stryCov_9fa48("247"), {
  id: 3,
  title: stryMutAct_9fa48("248") ? "" : (stryCov_9fa48("248"), 'Product Manager'),
  manager: stryMutAct_9fa48("249") ? "" : (stryCov_9fa48("249"), 'Alex Jones'),
  deadline: stryMutAct_9fa48("250") ? "" : (stryCov_9fa48("250"), '2024-07-31'),
  status: stryMutAct_9fa48("251") ? "" : (stryCov_9fa48("251"), 'Borrador')
})]);
const Positions: React.FC = () => {
  if (stryMutAct_9fa48("252")) {
    {}
  } else {
    stryCov_9fa48("252");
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
                {mockPositions.map(stryMutAct_9fa48("253") ? () => undefined : (stryCov_9fa48("253"), (position, index) => <Col md={4} key={index} className="mb-4">
                        <Card className="shadow-sm">
                            <Card.Body>
                                <Card.Title>{position.title}</Card.Title>
                                <Card.Text>
                                    <strong>Manager:</strong> {position.manager}<br />
                                    <strong>Deadline:</strong> {position.deadline}
                                </Card.Text>
                                <span className={stryMutAct_9fa48("254") ? `` : (stryCov_9fa48("254"), `badge ${(stryMutAct_9fa48("257") ? position.status !== 'Abierto' : stryMutAct_9fa48("256") ? false : stryMutAct_9fa48("255") ? true : (stryCov_9fa48("255", "256", "257"), position.status === (stryMutAct_9fa48("258") ? "" : (stryCov_9fa48("258"), 'Abierto')))) ? stryMutAct_9fa48("259") ? "" : (stryCov_9fa48("259"), 'bg-warning') : (stryMutAct_9fa48("262") ? position.status !== 'Contratado' : stryMutAct_9fa48("261") ? false : stryMutAct_9fa48("260") ? true : (stryCov_9fa48("260", "261", "262"), position.status === (stryMutAct_9fa48("263") ? "" : (stryCov_9fa48("263"), 'Contratado')))) ? stryMutAct_9fa48("264") ? "" : (stryCov_9fa48("264"), 'bg-success') : (stryMutAct_9fa48("267") ? position.status !== 'Borrador' : stryMutAct_9fa48("266") ? false : stryMutAct_9fa48("265") ? true : (stryCov_9fa48("265", "266", "267"), position.status === (stryMutAct_9fa48("268") ? "" : (stryCov_9fa48("268"), 'Borrador')))) ? stryMutAct_9fa48("269") ? "" : (stryCov_9fa48("269"), 'bg-secondary') : stryMutAct_9fa48("270") ? "" : (stryCov_9fa48("270"), 'bg-warning')} text-white`)}>
                                    {position.status}
                                </span>
                                <div className="d-flex justify-content-between mt-3">
                                    {position.pipelineId ? <Link to={stryMutAct_9fa48("271") ? `` : (stryCov_9fa48("271"), `/positions/${position.pipelineId}`)} className="btn btn-primary">Ver proceso</Link> : <Button variant="secondary" disabled>Proceso no disponible</Button>}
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