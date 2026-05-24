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
import React, { useState } from 'react';
import { Form, Button, Alert, InputGroup, FormControl, Card, Container, Row, Col } from 'react-bootstrap';
import { Trash } from 'react-bootstrap-icons';
import FileUploader from './FileUploader';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
const AddCandidateForm = () => {
  if (stryMutAct_9fa48("1")) {
    {}
  } else {
    stryCov_9fa48("1");
    const [candidate, setCandidate] = useState(stryMutAct_9fa48("2") ? {} : (stryCov_9fa48("2"), {
      firstName: stryMutAct_9fa48("3") ? "Stryker was here!" : (stryCov_9fa48("3"), ''),
      lastName: stryMutAct_9fa48("4") ? "Stryker was here!" : (stryCov_9fa48("4"), ''),
      email: stryMutAct_9fa48("5") ? "Stryker was here!" : (stryCov_9fa48("5"), ''),
      phone: stryMutAct_9fa48("6") ? "Stryker was here!" : (stryCov_9fa48("6"), ''),
      address: stryMutAct_9fa48("7") ? "Stryker was here!" : (stryCov_9fa48("7"), ''),
      educations: stryMutAct_9fa48("8") ? ["Stryker was here"] : (stryCov_9fa48("8"), []),
      workExperiences: stryMutAct_9fa48("9") ? ["Stryker was here"] : (stryCov_9fa48("9"), []),
      cv: null
    }));
    const [error, setError] = useState(stryMutAct_9fa48("10") ? "Stryker was here!" : (stryCov_9fa48("10"), ''));
    const [successMessage, setSuccessMessage] = useState(stryMutAct_9fa48("11") ? "Stryker was here!" : (stryCov_9fa48("11"), ''));
    const handleInputChange = (e, index, section) => {
      if (stryMutAct_9fa48("12")) {
        {}
      } else {
        stryCov_9fa48("12");
        const updatedSection = stryMutAct_9fa48("13") ? [] : (stryCov_9fa48("13"), [...candidate[section]]);
        if (stryMutAct_9fa48("15") ? false : stryMutAct_9fa48("14") ? true : (stryCov_9fa48("14", "15"), updatedSection[index])) {
          if (stryMutAct_9fa48("16")) {
            {}
          } else {
            stryCov_9fa48("16");
            updatedSection[index][e.target.name] = e.target.value;
            setCandidate(stryMutAct_9fa48("17") ? {} : (stryCov_9fa48("17"), {
              ...candidate,
              [section]: updatedSection
            }));
          }
        }
      }
    };
    const handleDateChange = (date, index, section, field) => {
      if (stryMutAct_9fa48("18")) {
        {}
      } else {
        stryCov_9fa48("18");
        const updatedSection = stryMutAct_9fa48("19") ? [] : (stryCov_9fa48("19"), [...candidate[section]]);
        if (stryMutAct_9fa48("21") ? false : stryMutAct_9fa48("20") ? true : (stryCov_9fa48("20", "21"), updatedSection[index])) {
          if (stryMutAct_9fa48("22")) {
            {}
          } else {
            stryCov_9fa48("22");
            updatedSection[index][field] = date;
            setCandidate(stryMutAct_9fa48("23") ? {} : (stryCov_9fa48("23"), {
              ...candidate,
              [section]: updatedSection
            }));
          }
        }
      }
    };
    const handleAddSection = section => {
      if (stryMutAct_9fa48("24")) {
        {}
      } else {
        stryCov_9fa48("24");
        const newSection = (stryMutAct_9fa48("27") ? section !== 'educations' : stryMutAct_9fa48("26") ? false : stryMutAct_9fa48("25") ? true : (stryCov_9fa48("25", "26", "27"), section === (stryMutAct_9fa48("28") ? "" : (stryCov_9fa48("28"), 'educations')))) ? stryMutAct_9fa48("29") ? {} : (stryCov_9fa48("29"), {
          institution: stryMutAct_9fa48("30") ? "Stryker was here!" : (stryCov_9fa48("30"), ''),
          title: stryMutAct_9fa48("31") ? "Stryker was here!" : (stryCov_9fa48("31"), ''),
          startDate: stryMutAct_9fa48("32") ? "Stryker was here!" : (stryCov_9fa48("32"), ''),
          endDate: stryMutAct_9fa48("33") ? "Stryker was here!" : (stryCov_9fa48("33"), '')
        }) : stryMutAct_9fa48("34") ? {} : (stryCov_9fa48("34"), {
          company: stryMutAct_9fa48("35") ? "Stryker was here!" : (stryCov_9fa48("35"), ''),
          position: stryMutAct_9fa48("36") ? "Stryker was here!" : (stryCov_9fa48("36"), ''),
          description: stryMutAct_9fa48("37") ? "Stryker was here!" : (stryCov_9fa48("37"), ''),
          startDate: stryMutAct_9fa48("38") ? "Stryker was here!" : (stryCov_9fa48("38"), ''),
          endDate: stryMutAct_9fa48("39") ? "Stryker was here!" : (stryCov_9fa48("39"), '')
        });
        setCandidate(stryMutAct_9fa48("40") ? {} : (stryCov_9fa48("40"), {
          ...candidate,
          [section]: stryMutAct_9fa48("41") ? [] : (stryCov_9fa48("41"), [...candidate[section], newSection])
        }));
      }
    };
    const handleRemoveSection = (index, section) => {
      if (stryMutAct_9fa48("42")) {
        {}
      } else {
        stryCov_9fa48("42");
        const updatedSection = stryMutAct_9fa48("43") ? [] : (stryCov_9fa48("43"), [...candidate[section]]);
        updatedSection.splice(index, 1);
        setCandidate(stryMutAct_9fa48("44") ? {} : (stryCov_9fa48("44"), {
          ...candidate,
          [section]: updatedSection
        }));
      }
    };
    const handleCVUpload = fileData => {
      if (stryMutAct_9fa48("45")) {
        {}
      } else {
        stryCov_9fa48("45");
        setCandidate(stryMutAct_9fa48("46") ? {} : (stryCov_9fa48("46"), {
          ...candidate,
          cv: fileData
        }));
      }
    };
    const handleSubmit = async e => {
      if (stryMutAct_9fa48("47")) {
        {}
      } else {
        stryCov_9fa48("47");
        e.preventDefault();
        try {
          if (stryMutAct_9fa48("48")) {
            {}
          } else {
            stryCov_9fa48("48");
            const candidateData = stryMutAct_9fa48("49") ? {} : (stryCov_9fa48("49"), {
              ...candidate,
              cv: candidate.cv ? stryMutAct_9fa48("50") ? {} : (stryCov_9fa48("50"), {
                filePath: candidate.cv.filePath,
                fileType: candidate.cv.fileType
              }) : null
            });

            // Format date fields to YYYY-MM-DD before sending to the endpoint
            candidateData.educations = candidateData.educations.map(stryMutAct_9fa48("51") ? () => undefined : (stryCov_9fa48("51"), education => stryMutAct_9fa48("52") ? {} : (stryCov_9fa48("52"), {
              ...education,
              startDate: education.startDate ? stryMutAct_9fa48("53") ? education.startDate.toISOString() : (stryCov_9fa48("53"), education.startDate.toISOString().slice(0, 10)) : stryMutAct_9fa48("54") ? "Stryker was here!" : (stryCov_9fa48("54"), ''),
              endDate: education.endDate ? stryMutAct_9fa48("55") ? education.endDate.toISOString() : (stryCov_9fa48("55"), education.endDate.toISOString().slice(0, 10)) : stryMutAct_9fa48("56") ? "Stryker was here!" : (stryCov_9fa48("56"), '')
            })));
            candidateData.workExperiences = candidateData.workExperiences.map(stryMutAct_9fa48("57") ? () => undefined : (stryCov_9fa48("57"), experience => stryMutAct_9fa48("58") ? {} : (stryCov_9fa48("58"), {
              ...experience,
              startDate: experience.startDate ? stryMutAct_9fa48("59") ? experience.startDate.toISOString() : (stryCov_9fa48("59"), experience.startDate.toISOString().slice(0, 10)) : stryMutAct_9fa48("60") ? "Stryker was here!" : (stryCov_9fa48("60"), ''),
              endDate: experience.endDate ? stryMutAct_9fa48("61") ? experience.endDate.toISOString() : (stryCov_9fa48("61"), experience.endDate.toISOString().slice(0, 10)) : stryMutAct_9fa48("62") ? "Stryker was here!" : (stryCov_9fa48("62"), '')
            })));
            const res = await fetch(stryMutAct_9fa48("63") ? "" : (stryCov_9fa48("63"), 'http://localhost:3010/candidates'), stryMutAct_9fa48("64") ? {} : (stryCov_9fa48("64"), {
              method: stryMutAct_9fa48("65") ? "" : (stryCov_9fa48("65"), 'POST'),
              headers: stryMutAct_9fa48("66") ? {} : (stryCov_9fa48("66"), {
                'Content-Type': stryMutAct_9fa48("67") ? "" : (stryCov_9fa48("67"), 'application/json')
              }),
              body: JSON.stringify(candidateData)
            }));
            if (stryMutAct_9fa48("70") ? res.status !== 201 : stryMutAct_9fa48("69") ? false : stryMutAct_9fa48("68") ? true : (stryCov_9fa48("68", "69", "70"), res.status === 201)) {
              if (stryMutAct_9fa48("71")) {
                {}
              } else {
                stryCov_9fa48("71");
                setSuccessMessage(stryMutAct_9fa48("72") ? "" : (stryCov_9fa48("72"), 'Candidato añadido con éxito'));
                setError(stryMutAct_9fa48("73") ? "Stryker was here!" : (stryCov_9fa48("73"), ''));
              }
            } else if (stryMutAct_9fa48("76") ? res.status !== 400 : stryMutAct_9fa48("75") ? false : stryMutAct_9fa48("74") ? true : (stryCov_9fa48("74", "75", "76"), res.status === 400)) {
              if (stryMutAct_9fa48("77")) {
                {}
              } else {
                stryCov_9fa48("77");
                const errorData = await res.json();
                throw new Error((stryMutAct_9fa48("78") ? "" : (stryCov_9fa48("78"), 'Datos inválidos: ')) + errorData.message);
              }
            } else if (stryMutAct_9fa48("81") ? res.status !== 500 : stryMutAct_9fa48("80") ? false : stryMutAct_9fa48("79") ? true : (stryCov_9fa48("79", "80", "81"), res.status === 500)) {
              if (stryMutAct_9fa48("82")) {
                {}
              } else {
                stryCov_9fa48("82");
                throw new Error(stryMutAct_9fa48("83") ? "" : (stryCov_9fa48("83"), 'Error interno del servidor'));
              }
            } else {
              if (stryMutAct_9fa48("84")) {
                {}
              } else {
                stryCov_9fa48("84");
                throw new Error(stryMutAct_9fa48("85") ? "" : (stryCov_9fa48("85"), 'Error al enviar datos del candidato'));
              }
            }
          }
        } catch (error) {
          if (stryMutAct_9fa48("86")) {
            {}
          } else {
            stryCov_9fa48("86");
            setError((stryMutAct_9fa48("87") ? "" : (stryCov_9fa48("87"), 'Error al añadir candidato: ')) + error.message);
            setSuccessMessage(stryMutAct_9fa48("88") ? "Stryker was here!" : (stryCov_9fa48("88"), ''));
          }
        }
      }
    };
    return <Container className="mt-5">
            <h1 className="mb-4">Agregar Candidato</h1>
            <Card className="shadow p-4">
                <Form onSubmit={handleSubmit}>
                    <Row>
                        <Col md={6}>
                            <Form.Group controlId="firstName">
                                <Form.Label>Nombre</Form.Label>
                                <Form.Control type="text" name="firstName" required onChange={stryMutAct_9fa48("89") ? () => undefined : (stryCov_9fa48("89"), e => setCandidate(stryMutAct_9fa48("90") ? {} : (stryCov_9fa48("90"), {
                  ...candidate,
                  firstName: e.target.value
                })))} className="form-control shadow-sm" />
                            </Form.Group>
                            <Form.Group controlId="lastName">
                                <Form.Label>Apellido</Form.Label>
                                <Form.Control type="text" name="lastName" required onChange={stryMutAct_9fa48("91") ? () => undefined : (stryCov_9fa48("91"), e => setCandidate(stryMutAct_9fa48("92") ? {} : (stryCov_9fa48("92"), {
                  ...candidate,
                  lastName: e.target.value
                })))} className="form-control shadow-sm" />
                            </Form.Group>
                            <Form.Group controlId="email">
                                <Form.Label>Correo Electrónico</Form.Label>
                                <Form.Control type="email" name="email" required onChange={stryMutAct_9fa48("93") ? () => undefined : (stryCov_9fa48("93"), e => setCandidate(stryMutAct_9fa48("94") ? {} : (stryCov_9fa48("94"), {
                  ...candidate,
                  email: e.target.value
                })))} className="form-control shadow-sm" />
                            </Form.Group>
                            <Form.Group controlId="phone">
                                <Form.Label>Teléfono</Form.Label>
                                <Form.Control type="tel" name="phone" onChange={stryMutAct_9fa48("95") ? () => undefined : (stryCov_9fa48("95"), e => setCandidate(stryMutAct_9fa48("96") ? {} : (stryCov_9fa48("96"), {
                  ...candidate,
                  phone: e.target.value
                })))} className="form-control shadow-sm" />
                            </Form.Group>
                            <Form.Group controlId="address">
                                <Form.Label>Dirección</Form.Label>
                                <Form.Control type="text" name="address" onChange={stryMutAct_9fa48("97") ? () => undefined : (stryCov_9fa48("97"), e => setCandidate(stryMutAct_9fa48("98") ? {} : (stryCov_9fa48("98"), {
                  ...candidate,
                  address: e.target.value
                })))} className="form-control shadow-sm" />
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group controlId="cv">
                                <Form.Label>CV</Form.Label>
                                <FileUploader onChange={handleCVUpload} onUpload={handleCVUpload} className="shadow-sm" />
                            </Form.Group>
                            <Row className="mt-4">
                                <Button onClick={stryMutAct_9fa48("99") ? () => undefined : (stryCov_9fa48("99"), () => handleAddSection(stryMutAct_9fa48("100") ? "" : (stryCov_9fa48("100"), 'educations')))} className="btn btn-primary btn-sm mr-2">Añadir Educación</Button>
                            </Row>
                            {candidate.educations.map(stryMutAct_9fa48("101") ? () => undefined : (stryCov_9fa48("101"), (education, index) => <div key={index} className="mb-3">
                                    <Row className="mt-4">
                                        <Col md={6}>
                                            <FormControl placeholder="Institución" name="institution" value={education.institution} onChange={stryMutAct_9fa48("102") ? () => undefined : (stryCov_9fa48("102"), e => handleInputChange(e, index, stryMutAct_9fa48("103") ? "" : (stryCov_9fa48("103"), 'educations')))} className="form-control shadow-sm" />
                                        </Col>
                                    </Row>
                                    <Row className="mt-2">
                                        <Col md={6}>
                                            <FormControl placeholder="Título" name="title" value={education.title} onChange={stryMutAct_9fa48("104") ? () => undefined : (stryCov_9fa48("104"), e => handleInputChange(e, index, stryMutAct_9fa48("105") ? "" : (stryCov_9fa48("105"), 'educations')))} className="form-control shadow-sm" />
                                        </Col>
                                    </Row>
                                    <Row className="mt-2">
                                        <Col md={6}>
                                            <DatePicker selected={education.startDate} onChange={stryMutAct_9fa48("106") ? () => undefined : (stryCov_9fa48("106"), date => handleDateChange(date, index, stryMutAct_9fa48("107") ? "" : (stryCov_9fa48("107"), 'educations'), stryMutAct_9fa48("108") ? "" : (stryCov_9fa48("108"), 'startDate')))} dateFormat="yyyy-MM-dd" placeholderText="Fecha de Inicio" className="form-control shadow-sm" />
                                        </Col>
                                        <Col md={6}>
                                            <DatePicker selected={education.endDate} onChange={stryMutAct_9fa48("109") ? () => undefined : (stryCov_9fa48("109"), date => handleDateChange(date, index, stryMutAct_9fa48("110") ? "" : (stryCov_9fa48("110"), 'educations'), stryMutAct_9fa48("111") ? "" : (stryCov_9fa48("111"), 'endDate')))} dateFormat="yyyy-MM-dd" placeholderText="Fecha de Fin" className="form-control shadow-sm" />
                                        </Col>
                                    </Row>
                                    <Button variant="danger" onClick={stryMutAct_9fa48("112") ? () => undefined : (stryCov_9fa48("112"), () => handleRemoveSection(index, stryMutAct_9fa48("113") ? "" : (stryCov_9fa48("113"), 'educations')))} className="mt-2">
                                        <Trash /> Eliminar
                                    </Button>
                                </div>))}
                            <Row className="mt-4">
                                <Button onClick={stryMutAct_9fa48("114") ? () => undefined : (stryCov_9fa48("114"), () => handleAddSection(stryMutAct_9fa48("115") ? "" : (stryCov_9fa48("115"), 'workExperiences')))} className="btn btn-primary btn-sm mr-2">Añadir Experiencia Laboral</Button>
                            </Row>
                            {candidate.workExperiences.map(stryMutAct_9fa48("116") ? () => undefined : (stryCov_9fa48("116"), (experience, index) => <div key={index} className="mb-3">
                                    <Row className="mt-4">
                                        <Col md={6}>
                                            <FormControl placeholder="Empresa" name="company" value={experience.company} onChange={stryMutAct_9fa48("117") ? () => undefined : (stryCov_9fa48("117"), e => handleInputChange(e, index, stryMutAct_9fa48("118") ? "" : (stryCov_9fa48("118"), 'workExperiences')))} className="form-control shadow-sm" />
                                        </Col>
                                    </Row>
                                    <Row className="mt-2">
                                        <Col md={6}>
                                            <FormControl placeholder="Puesto" name="position" value={experience.position} onChange={stryMutAct_9fa48("119") ? () => undefined : (stryCov_9fa48("119"), e => handleInputChange(e, index, stryMutAct_9fa48("120") ? "" : (stryCov_9fa48("120"), 'workExperiences')))} className="form-control shadow-sm" />
                                        </Col>
                                    </Row>
                                    <Row className="mt-2">
                                        <Col md={6}>
                                            <DatePicker selected={experience.startDate} onChange={stryMutAct_9fa48("121") ? () => undefined : (stryCov_9fa48("121"), date => handleDateChange(date, index, stryMutAct_9fa48("122") ? "" : (stryCov_9fa48("122"), 'workExperiences'), stryMutAct_9fa48("123") ? "" : (stryCov_9fa48("123"), 'startDate')))} dateFormat="yyyy-MM-dd" placeholderText="Fecha de Inicio" className="form-control shadow-sm" />
                                        </Col>
                                        <Col md={6}>
                                            <DatePicker selected={experience.endDate} onChange={stryMutAct_9fa48("124") ? () => undefined : (stryCov_9fa48("124"), date => handleDateChange(date, index, stryMutAct_9fa48("125") ? "" : (stryCov_9fa48("125"), 'workExperiences'), stryMutAct_9fa48("126") ? "" : (stryCov_9fa48("126"), 'endDate')))} dateFormat="yyyy-MM-dd" placeholderText="Fecha de Fin" className="form-control shadow-sm" />
                                        </Col>
                                    </Row>
                                    <Button variant="danger" onClick={stryMutAct_9fa48("127") ? () => undefined : (stryCov_9fa48("127"), () => handleRemoveSection(index, stryMutAct_9fa48("128") ? "" : (stryCov_9fa48("128"), 'workExperiences')))} className="mt-2">
                                        <Trash /> Eliminar
                                    </Button>
                                </div>))}
                        </Col>
                    </Row>
                    <Button type="submit" className="btn btn-primary btn-block shadow-sm mt-5">Enviar</Button>
                    {stryMutAct_9fa48("131") ? error || <Alert variant="danger" className="mt-3">{error}</Alert> : stryMutAct_9fa48("130") ? false : stryMutAct_9fa48("129") ? true : (stryCov_9fa48("129", "130", "131"), error && <Alert variant="danger" className="mt-3">{error}</Alert>)}
                    {stryMutAct_9fa48("134") ? successMessage || <Alert variant="success" className="mt-3">{successMessage}</Alert> : stryMutAct_9fa48("133") ? false : stryMutAct_9fa48("132") ? true : (stryCov_9fa48("132", "133", "134"), successMessage && <Alert variant="success" className="mt-3">{successMessage}</Alert>)}
                </Form>
            </Card>
        </Container>;
  }
};
export default AddCandidateForm;