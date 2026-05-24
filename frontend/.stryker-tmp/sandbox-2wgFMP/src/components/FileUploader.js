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
import { Button, InputGroup, FormControl, Spinner } from 'react-bootstrap';
const FileUploader = ({
  onChange,
  onUpload
}) => {
  if (stryMutAct_9fa48("135")) {
    {}
  } else {
    stryCov_9fa48("135");
    const [file, setFile] = useState(null);
    const [fileName, setFileName] = useState(stryMutAct_9fa48("136") ? "Stryker was here!" : (stryCov_9fa48("136"), ''));
    const [fileData, setFileData] = useState(null);
    const [loading, setLoading] = useState(stryMutAct_9fa48("137") ? true : (stryCov_9fa48("137"), false));
    const handleFileChange = event => {
      if (stryMutAct_9fa48("138")) {
        {}
      } else {
        stryCov_9fa48("138");
        setFile(event.target.files[0]);
        setFileName(event.target.files[0].name);
        onChange(event.target.files[0]);
      }
    };
    const handleFileUpload = async () => {
      if (stryMutAct_9fa48("139")) {
        {}
      } else {
        stryCov_9fa48("139");
        if (stryMutAct_9fa48("141") ? false : stryMutAct_9fa48("140") ? true : (stryCov_9fa48("140", "141"), file)) {
          if (stryMutAct_9fa48("142")) {
            {}
          } else {
            stryCov_9fa48("142");
            setLoading(stryMutAct_9fa48("143") ? false : (stryCov_9fa48("143"), true));
            const formData = new FormData();
            formData.append(stryMutAct_9fa48("144") ? "" : (stryCov_9fa48("144"), 'file'), file);
            try {
              if (stryMutAct_9fa48("145")) {
                {}
              } else {
                stryCov_9fa48("145");
                const res = await fetch(stryMutAct_9fa48("146") ? "" : (stryCov_9fa48("146"), 'http://localhost:3010/upload'), stryMutAct_9fa48("147") ? {} : (stryCov_9fa48("147"), {
                  method: stryMutAct_9fa48("148") ? "" : (stryCov_9fa48("148"), 'POST'),
                  body: formData
                }));
                if (stryMutAct_9fa48("151") ? false : stryMutAct_9fa48("150") ? true : stryMutAct_9fa48("149") ? res.ok : (stryCov_9fa48("149", "150", "151"), !res.ok)) {
                  if (stryMutAct_9fa48("152")) {
                    {}
                  } else {
                    stryCov_9fa48("152");
                    throw new Error(stryMutAct_9fa48("153") ? "" : (stryCov_9fa48("153"), 'Error al subir archivo'));
                  }
                }
                const fileData = await res.json();
                setFileData(fileData);
                onUpload(fileData);
              }
            } catch (error) {
              if (stryMutAct_9fa48("154")) {
                {}
              } else {
                stryCov_9fa48("154");
                console.error(stryMutAct_9fa48("155") ? "" : (stryCov_9fa48("155"), 'Error al subir archivo:'), error);
              }
            } finally {
              if (stryMutAct_9fa48("156")) {
                {}
              } else {
                stryCov_9fa48("156");
                setLoading(stryMutAct_9fa48("157") ? true : (stryCov_9fa48("157"), false)); // Asegura que loading se establezca a false después de la operación
              }
            }
          }
        }
      }
    };
    return <div>
      <InputGroup className="mb-3">
        <FormControl type="file" onChange={handleFileChange} aria-label="File" aria-describedby="basic-addon2" />
        <Button variant="outline-secondary" onClick={handleFileUpload}>
          {loading ? <Spinner animation="border" role="status" size="sm" /> : stryMutAct_9fa48("158") ? "" : (stryCov_9fa48("158"), 'Subir Archivo')}
        </Button>
      </InputGroup>
      <p className="mb-0">Selected file: {fileName}</p>
      {stryMutAct_9fa48("161") ? fileData || <p className="mt-2">
          Archivo subido con éxito
        </p> : stryMutAct_9fa48("160") ? false : stryMutAct_9fa48("159") ? true : (stryCov_9fa48("159", "160", "161"), fileData && <p className="mt-2">
          Archivo subido con éxito
        </p>)}
    </div>;
  }
};
export default FileUploader;