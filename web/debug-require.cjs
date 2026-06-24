"use strict";

/* global __webpack_require__ */

/**
 * debugRequire - A debug wrapper around webpack's require system.
 * Provides helpful error messages when modules are missing or not yet loaded.
 */

const debugRequire = (request) => {
    if (!Object.prototype.hasOwnProperty.call(debugRequire.ids, request)) {
        throw new Error(`Cannot find module '${request}'`);
    }

    const moduleId = debugRequire.ids[request];

    if (!Object.prototype.hasOwnProperty.call(__webpack_require__.m, moduleId)) {
        throw new Error(`Module '${request}' has not been loaded yet`);
    }

    try {
        return __webpack_require__(moduleId);
    } catch (err) {
        throw new Error(`Failed to load module '${request}': ${err.message}`);
    }
};

debugRequire.r = __webpack_require__;
debugRequire.ids = __webpack_require__.debugRequireIds;

export default debugRequire;
