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
import axios from 'axios';
export const uploadCV = async file => {
  if (stryMutAct_9fa48("436")) {
    {}
  } else {
    stryCov_9fa48("436");
    const formData = new FormData();
    formData.append(stryMutAct_9fa48("437") ? "" : (stryCov_9fa48("437"), 'file'), file);
    try {
      if (stryMutAct_9fa48("438")) {
        {}
      } else {
        stryCov_9fa48("438");
        const response = await axios.post(stryMutAct_9fa48("439") ? "" : (stryCov_9fa48("439"), 'http://localhost:3010/upload'), formData, stryMutAct_9fa48("440") ? {} : (stryCov_9fa48("440"), {
          headers: stryMutAct_9fa48("441") ? {} : (stryCov_9fa48("441"), {
            'Content-Type': stryMutAct_9fa48("442") ? "" : (stryCov_9fa48("442"), 'multipart/form-data')
          })
        }));
        return response.data; // Devuelve la ruta del archivo y el tipo
      }
    } catch (error) {
      if (stryMutAct_9fa48("443")) {
        {}
      } else {
        stryCov_9fa48("443");
        throw new Error(stryMutAct_9fa48("444") ? "" : (stryCov_9fa48("444"), 'Error al subir el archivo:'), error.response.data);
      }
    }
  }
};
export const sendCandidateData = async candidateData => {
  if (stryMutAct_9fa48("445")) {
    {}
  } else {
    stryCov_9fa48("445");
    try {
      if (stryMutAct_9fa48("446")) {
        {}
      } else {
        stryCov_9fa48("446");
        const response = await axios.post(stryMutAct_9fa48("447") ? "" : (stryCov_9fa48("447"), 'http://localhost:3010/candidates'), candidateData);
        return response.data;
      }
    } catch (error) {
      if (stryMutAct_9fa48("448")) {
        {}
      } else {
        stryCov_9fa48("448");
        throw new Error(stryMutAct_9fa48("449") ? "" : (stryCov_9fa48("449"), 'Error al enviar datos del candidato:'), error.response.data);
      }
    }
  }
};