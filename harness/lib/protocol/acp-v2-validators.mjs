import { createRequire as __cr } from 'node:module';const require = __cr(import.meta.url);

// lib/protocol/acp-v2-validators.mjs
var js = Object.defineProperty;
var H = (a, s) => js(a, "name", { value: s, configurable: true });
var _s = H((a, s) => () => (s || a((s = { exports: {} }).exports, s), s.exports), "qr");
var qs = _s((a) => {
  "use strict";
  Object.defineProperty(a, "__esModule", { value: true });
  function s(S) {
    let C = S.length, $ = 0, U = 0, e;
    for (; U < C; ) $++, e = S.charCodeAt(U++), e >= 55296 && e <= 56319 && U < C && (e = S.charCodeAt(U), (e & 64512) === 56320 && U++);
    return $;
  }
  H(s, "ar"), a.default = s, s.code = 'require("ajv/dist/runtime/ucs2length").default';
});
var Is = be;
var Ts = { description: `Request parameters for the initialize method.

Sent by the client to establish connection and negotiate capabilities.

See protocol docs: [Initialization](https://agentclientprotocol.com/protocol/v2/draft/initialization)`, type: "object", properties: { protocolVersion: { description: "The latest protocol version supported by the client.", allOf: [{ $ref: "#/$defs/ProtocolVersion" }] }, info: { description: "Information about the implementation sending this initialize request.", allOf: [{ $ref: "#/$defs/Implementation" }] }, capabilities: { description: "Capabilities supported by the client.", "x-deserialize-default-on-error": true, default: {}, allOf: [{ $ref: "#/$defs/ClientCapabilities" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["protocolVersion", "info"], "x-side": "agent", "x-method": "initialize" };
var Ga = { description: `Metadata about the implementation of the client or agent.
Describes the name and version of an ACP implementation, with an optional
title for UI representation.`, type: "object", properties: { name: { description: `Intended for programmatic or logical use, but can be used as a display
name fallback if title isn\u2019t present.`, type: "string" }, title: { description: `Intended for UI and end-user contexts \u2014 optimized to be human-readable
and easily understood.

If not provided, the name should be used for display.`, type: ["string", "null"], "x-deserialize-default-on-error": true }, version: { description: `Version of the implementation. Can be displayed to the user or used
for debugging or metrics purposes. (e.g. "1.0.0").`, type: "string" }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["name", "version"] };
var Ds = { description: `Capabilities supported by the client.

Advertised during initialization to inform the agent about
available features and methods.

See protocol docs: [Client Capabilities](https://agentclientprotocol.com/protocol/v2/draft/initialization#client-capabilities)`, type: "object", properties: { auth: { description: `Authentication capabilities supported by the client.
Determines which authentication method types the agent may include
in its \`InitializeResponse\`.

Optional. Omitted or \`null\` both mean the client does not advertise any
authentication-method extensions.`, anyOf: [{ $ref: "#/$defs/AuthCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, elicitation: { description: `Elicitation capabilities supported by the client.
Determines which elicitation modes the agent may use.

Optional. Omitted or \`null\` both mean the client does not advertise
elicitation support.`, anyOf: [{ $ref: "#/$defs/ElicitationCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Us = { description: `Authentication capabilities supported by the client.

Advertised during initialization to inform the agent which authentication
method types the client can handle. This governs opt-in types that require
additional client-side support.`, type: "object", properties: { terminal: { description: "Whether the client supports `terminal` authentication methods.\n\nOptional. Omitted or `null` both mean the client does not advertise support.\nThe client should supply `{}` only when it can reproduce the configured\nagent invocation in an interactive terminal. Supplying `{}` means the\nagent may include `terminal` entries in its authentication methods.", anyOf: [{ $ref: "#/$defs/TerminalAuthCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var $s = { description: `Capabilities for terminal authentication methods.

Supplying \`{}\` means the client can reproduce the configured agent
invocation in an interactive terminal and supports terminal authentication
methods.`, type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
function zt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = zt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.terminal !== void 0) {
      let r = a.terminal, P = t, c = t, f = false, k = t;
      if (t === t) if (r && typeof r == "object" && !Array.isArray(r)) {
        if (r._meta !== void 0) {
          let w = r._meta;
          if (!(w && typeof w == "object" && !Array.isArray(w)) && w !== null) {
            let T = { instancePath: s + "/terminal/_meta", schemaPath: "#/$defs/TerminalAuthCapabilities/properties/_meta/type", keyword: "type", params: { type: $s.properties._meta.type }, message: "must be object,null" };
            e === null ? e = [T] : e.push(T), t++;
          }
        }
      } else {
        let w = { instancePath: s + "/terminal", schemaPath: "#/$defs/TerminalAuthCapabilities/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        e === null ? e = [w] : e.push(w), t++;
      }
      var n = k === t;
      if (f = f || n, n) {
        var i = {};
        i._meta = true;
      }
      let y = t;
      if (r !== null) {
        let w = { instancePath: s + "/terminal", schemaPath: "#/properties/terminal/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
        e === null ? e = [w] : e.push(w), t++;
      }
      var n = y === t;
      if (f = f || n, f) t = c, e !== null && (c ? e.length = c : e = null);
      else {
        let w = { instancePath: s + "/terminal", schemaPath: "#/properties/terminal/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
        return e === null ? e = [w] : e.push(w), t++, zt.errors = e, false;
      }
      var d = P === t;
    } else var d = true;
    if (d) if (a._meta !== void 0) {
      let r = a._meta, P = t;
      if (!(r && typeof r == "object" && !Array.isArray(r)) && r !== null) return zt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Us.properties._meta.type }, message: "must be object,null" }], false;
      var d = P === t;
    } else var d = true;
  } else return zt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return zt.errors = e, t === 0;
}
H(zt, "Et"), zt.evaluated = { props: { terminal: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var xs = { description: "Elicitation capabilities supported by the client.", type: "object", properties: { form: { description: "Whether the client supports form-based elicitation.\n\nOptional. Omitted and `null` are equivalent and mean form support is not advertised.\nSupplying `{}` explicitly advertises form support.", anyOf: [{ $ref: "#/$defs/ElicitationFormCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, url: { description: "Whether the client supports URL-based elicitation.\n\nOptional. Omitted or `null` both mean the client does not advertise support.\nSupplying `{}` means the client supports URL-based elicitation.", anyOf: [{ $ref: "#/$defs/ElicitationUrlCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Ss = { description: "Form-based elicitation capabilities.\n\nSupplying `{}` means the client supports form-based elicitation.", type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Cs = { description: "URL-based elicitation capabilities.\n\nSupplying `{}` means the client supports URL-based elicitation.", type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
function qt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = qt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.form !== void 0) {
      let c = a.form, f = t, k = t, y = false, u = t;
      if (t === t) if (c && typeof c == "object" && !Array.isArray(c)) {
        if (c._meta !== void 0) {
          let b = c._meta;
          if (!(b && typeof b == "object" && !Array.isArray(b)) && b !== null) {
            let D = { instancePath: s + "/form/_meta", schemaPath: "#/$defs/ElicitationFormCapabilities/properties/_meta/type", keyword: "type", params: { type: Ss.properties._meta.type }, message: "must be object,null" };
            e === null ? e = [D] : e.push(D), t++;
          }
        }
      } else {
        let b = { instancePath: s + "/form", schemaPath: "#/$defs/ElicitationFormCapabilities/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        e === null ? e = [b] : e.push(b), t++;
      }
      var n = u === t;
      if (y = y || n, n) {
        var i = {};
        i._meta = true;
      }
      let w = t;
      if (c !== null) {
        let b = { instancePath: s + "/form", schemaPath: "#/properties/form/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
        e === null ? e = [b] : e.push(b), t++;
      }
      var n = w === t;
      if (y = y || n, y) t = k, e !== null && (k ? e.length = k : e = null);
      else {
        let b = { instancePath: s + "/form", schemaPath: "#/properties/form/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
        return e === null ? e = [b] : e.push(b), t++, qt.errors = e, false;
      }
      var d = f === t;
    } else var d = true;
    if (d) {
      if (a.url !== void 0) {
        let f = a.url, k = t, y = t, u = false, w = t;
        if (t === t) if (f && typeof f == "object" && !Array.isArray(f)) {
          if (f._meta !== void 0) {
            let D = f._meta;
            if (!(D && typeof D == "object" && !Array.isArray(D)) && D !== null) {
              let _ = { instancePath: s + "/url/_meta", schemaPath: "#/$defs/ElicitationUrlCapabilities/properties/_meta/type", keyword: "type", params: { type: Cs.properties._meta.type }, message: "must be object,null" };
              e === null ? e = [_] : e.push(_), t++;
            }
          }
        } else {
          let D = { instancePath: s + "/url", schemaPath: "#/$defs/ElicitationUrlCapabilities/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          e === null ? e = [D] : e.push(D), t++;
        }
        var P = w === t;
        if (u = u || P, P) {
          var r = {};
          r._meta = true;
        }
        let T = t;
        if (f !== null) {
          let D = { instancePath: s + "/url", schemaPath: "#/properties/url/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
          e === null ? e = [D] : e.push(D), t++;
        }
        var P = T === t;
        if (u = u || P, u) t = y, e !== null && (y ? e.length = y : e = null);
        else {
          let D = { instancePath: s + "/url", schemaPath: "#/properties/url/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
          return e === null ? e = [D] : e.push(D), t++, qt.errors = e, false;
        }
        var d = k === t;
      } else var d = true;
      if (d) if (a._meta !== void 0) {
        let f = a._meta, k = t;
        if (!(f && typeof f == "object" && !Array.isArray(f)) && f !== null) return qt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: xs.properties._meta.type }, message: "must be object,null" }], false;
        var d = k === t;
      } else var d = true;
    }
  } else return qt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return qt.errors = e, t === 0;
}
H(qt, "Ot"), qt.evaluated = { props: { form: true, url: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function It(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = It.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.auth !== void 0) {
      let c = a.auth, f = t, k = t, y = false, u = t;
      zt(c, { instancePath: s + "/auth", parentData: a, parentDataProperty: "auth", rootData: $, dynamicAnchors: U }) || (e = e === null ? zt.errors : e.concat(zt.errors), t = e.length);
      var n = u === t;
      if (y = y || n, n) {
        var i = {};
        i.terminal = true, i._meta = true;
      }
      let w = t;
      if (c !== null) {
        let b = { instancePath: s + "/auth", schemaPath: "#/properties/auth/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
        e === null ? e = [b] : e.push(b), t++;
      }
      var n = w === t;
      if (y = y || n, y) t = k, e !== null && (k ? e.length = k : e = null);
      else {
        let b = { instancePath: s + "/auth", schemaPath: "#/properties/auth/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
        return e === null ? e = [b] : e.push(b), t++, It.errors = e, false;
      }
      var d = f === t;
    } else var d = true;
    if (d) {
      if (a.elicitation !== void 0) {
        let f = a.elicitation, k = t, y = t, u = false, w = t;
        qt(f, { instancePath: s + "/elicitation", parentData: a, parentDataProperty: "elicitation", rootData: $, dynamicAnchors: U }) || (e = e === null ? qt.errors : e.concat(qt.errors), t = e.length);
        var P = w === t;
        if (u = u || P, P) {
          var r = {};
          r.form = true, r.url = true, r._meta = true;
        }
        let T = t;
        if (f !== null) {
          let D = { instancePath: s + "/elicitation", schemaPath: "#/properties/elicitation/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
          e === null ? e = [D] : e.push(D), t++;
        }
        var P = T === t;
        if (u = u || P, u) t = y, e !== null && (y ? e.length = y : e = null);
        else {
          let D = { instancePath: s + "/elicitation", schemaPath: "#/properties/elicitation/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
          return e === null ? e = [D] : e.push(D), t++, It.errors = e, false;
        }
        var d = k === t;
      } else var d = true;
      if (d) if (a._meta !== void 0) {
        let f = a._meta, k = t;
        if (!(f && typeof f == "object" && !Array.isArray(f)) && f !== null) return It.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Ds.properties._meta.type }, message: "must be object,null" }], false;
        var d = k === t;
      } else var d = true;
    }
  } else return It.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return It.errors = e, t === 0;
}
H(It, "jt"), It.evaluated = { props: { auth: true, elicitation: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function be(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = be.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let d;
    if (a.protocolVersion === void 0 && (d = "protocolVersion") || a.info === void 0 && (d = "info")) return be.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], false;
    if (a.protocolVersion !== void 0) {
      let r = a.protocolVersion, P = t, c = t;
      if (!(typeof r == "number" && !(r % 1) && !isNaN(r))) return be.errors = [{ instancePath: s + "/protocolVersion", schemaPath: "#/$defs/ProtocolVersion/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }], false;
      if (t === c && typeof r == "number") {
        if (r > 65535 || isNaN(r)) return be.errors = [{ instancePath: s + "/protocolVersion", schemaPath: "#/$defs/ProtocolVersion/maximum", keyword: "maximum", params: { comparison: "<=", limit: 65535 }, message: "must be <= 65535" }], false;
        if (r < 0 || isNaN(r)) return be.errors = [{ instancePath: s + "/protocolVersion", schemaPath: "#/$defs/ProtocolVersion/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }], false;
      }
      var i = P === t;
    } else var i = true;
    if (i) {
      if (a.info !== void 0) {
        let P = a.info, c = t;
        if (t === t) if (P && typeof P == "object" && !Array.isArray(P)) {
          let k;
          if (P.name === void 0 && (k = "name") || P.version === void 0 && (k = "version")) return be.errors = [{ instancePath: s + "/info", schemaPath: "#/$defs/Implementation/required", keyword: "required", params: { missingProperty: k }, message: "must have required property '" + k + "'" }], false;
          if (P.name !== void 0) {
            let y = t;
            if (typeof P.name != "string") return be.errors = [{ instancePath: s + "/info/name", schemaPath: "#/$defs/Implementation/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
            var n = y === t;
          } else var n = true;
          if (n) {
            if (P.title !== void 0) {
              let u = P.title, w = t;
              if (typeof u != "string" && u !== null) return be.errors = [{ instancePath: s + "/info/title", schemaPath: "#/$defs/Implementation/properties/title/type", keyword: "type", params: { type: Ga.properties.title.type }, message: "must be string,null" }], false;
              var n = w === t;
            } else var n = true;
            if (n) {
              if (P.version !== void 0) {
                let w = t;
                if (typeof P.version != "string") return be.errors = [{ instancePath: s + "/info/version", schemaPath: "#/$defs/Implementation/properties/version/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
                var n = w === t;
              } else var n = true;
              if (n) if (P._meta !== void 0) {
                let w = P._meta, T = t;
                if (!(w && typeof w == "object" && !Array.isArray(w)) && w !== null) return be.errors = [{ instancePath: s + "/info/_meta", schemaPath: "#/$defs/Implementation/properties/_meta/type", keyword: "type", params: { type: Ga.properties._meta.type }, message: "must be object,null" }], false;
                var n = T === t;
              } else var n = true;
            }
          }
        } else return be.errors = [{ instancePath: s + "/info", schemaPath: "#/$defs/Implementation/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
        var i = c === t;
      } else var i = true;
      if (i) {
        if (a.capabilities !== void 0) {
          let c = t;
          It(a.capabilities, { instancePath: s + "/capabilities", parentData: a, parentDataProperty: "capabilities", rootData: $, dynamicAnchors: U }) || (e = e === null ? It.errors : e.concat(It.errors), t = e.length);
          var i = c === t;
        } else var i = true;
        if (i) if (a._meta !== void 0) {
          let c = a._meta, f = t;
          if (!(c && typeof c == "object" && !Array.isArray(c)) && c !== null) return be.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Ts.properties._meta.type }, message: "must be object,null" }], false;
          var i = f === t;
        } else var i = true;
      }
    }
  } else return be.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return be.errors = e, t === 0;
}
H(be, "ve"), be.evaluated = { props: { protocolVersion: true, info: true, capabilities: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Ms = gt;
var ns = { description: "**UNSTABLE**\n\nRequest parameters for `mcp/message`, sent from consumer to provider.", type: "object", properties: { serverId: { description: "The declared ACP MCP server receiving this request.", allOf: [{ $ref: "#/$defs/McpServerAcpId" }] }, requestId: { description: "The caller-generated identifier for the inner MCP request.", allOf: [{ $ref: "#/$defs/McpRequestId" }] }, method: { description: "The inner MCP method name.", type: "string" }, params: { description: "Optional inner MCP params; null is equivalent to omission.", type: ["object", "null"], additionalProperties: true }, _meta: { description: "ACP extension metadata (not inner MCP params._meta); null is equivalent to omission.", type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["serverId", "requestId", "method"], "x-side": "client", "x-method": "mcp/message" };
function gt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = gt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.serverId === void 0 && (n = "serverId") || a.requestId === void 0 && (n = "requestId") || a.method === void 0 && (n = "method")) return gt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.serverId !== void 0) {
      let d = t;
      if (typeof a.serverId != "string") return gt.errors = [{ instancePath: s + "/serverId", schemaPath: "#/$defs/McpServerAcpId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) {
      if (a.requestId !== void 0) {
        let r = t;
        if (typeof a.requestId != "string") return gt.errors = [{ instancePath: s + "/requestId", schemaPath: "#/$defs/McpRequestId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = r === t;
      } else var i = true;
      if (i) {
        if (a.method !== void 0) {
          let P = t;
          if (typeof a.method != "string") return gt.errors = [{ instancePath: s + "/method", schemaPath: "#/properties/method/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
          var i = P === t;
        } else var i = true;
        if (i) {
          if (a.params !== void 0) {
            let c = a.params, f = t;
            if (!(c && typeof c == "object" && !Array.isArray(c)) && c !== null) return gt.errors = [{ instancePath: s + "/params", schemaPath: "#/properties/params/type", keyword: "type", params: { type: ns.properties.params.type }, message: "must be object,null" }], false;
            var i = f === t;
          } else var i = true;
          if (i) if (a._meta !== void 0) {
            let c = a._meta, f = t;
            if (!(c && typeof c == "object" && !Array.isArray(c)) && c !== null) return gt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: ns.properties._meta.type }, message: "must be object,null" }], false;
            var i = f === t;
          } else var i = true;
        }
      }
    }
  } else return gt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return gt.errors = e, t === 0;
}
H(gt, "ft"), gt.evaluated = { props: { serverId: true, requestId: true, method: true, params: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Ns = Yt;
var zs = { description: "Request parameters for the `auth/login` method.\n\nSpecifies which authentication method to use.\n\nAgents MUST support this method when their `initialize` response advertised\nat least one valid authentication method. Clients MUST NOT call this method\nwhen `authMethods` was omitted or empty.", type: "object", properties: { methodId: { description: `The ID of the authentication method to use.
Must be one of the methods advertised in the initialize response.`, allOf: [{ $ref: "#/$defs/AuthMethodId" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["methodId"], "x-side": "agent", "x-method": "auth/login" };
function Yt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Yt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.methodId === void 0 && (n = "methodId")) return Yt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.methodId !== void 0) {
      let d = t;
      if (typeof a.methodId != "string") return Yt.errors = [{ instancePath: s + "/methodId", schemaPath: "#/$defs/AuthMethodId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) if (a._meta !== void 0) {
      let d = a._meta, r = t;
      if (!(d && typeof d == "object" && !Array.isArray(d)) && d !== null) return Yt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: zs.properties._meta.type }, message: "must be object,null" }], false;
      var i = r === t;
    } else var i = true;
  } else return Yt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Yt.errors = e, t === 0;
}
H(Yt, "Ft"), Yt.evaluated = { props: { methodId: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Es = ka;
var Vs = { description: "Request parameters for the `auth/logout` method.\n\nTerminates the current authenticated session.\n\nAgents MUST support this method when their `initialize` response advertised\nat least one valid authentication method. Clients MUST NOT call this method\nwhen `authMethods` was omitted or empty.", type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, "x-side": "agent", "x-method": "auth/logout" };
function ka(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ka.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a._meta !== void 0) {
      let i = a._meta;
      if (!(i && typeof i == "object" && !Array.isArray(i)) && i !== null) return ka.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Vs.properties._meta.type }, message: "must be object,null" }], false;
    }
  } else return ka.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return ka.errors = e, t === 0;
}
H(ka, "vs"), ka.evaluated = { props: { _meta: true }, dynamicProps: false, dynamicItems: false };
var Ls = Zt;
var Bs = { description: `Request parameters for closing an active session.

The agent **must** cancel any ongoing work related to the session (treat it
as if \`session/cancel\` was called) and then free up any resources associated
with the session.

When closing cancels active foreground work, the Agent MUST send the final
updates for that work and the idle \`state_update\` with \`stopReason: "cancelled"\`
before responding successfully to \`session/close\`. Closing an idle session
does not itself require another idle update.

Closing may also cancel pending \`session/prompt\` requests, including queued
prompts. If closing prevents a prompt's user message from being inserted, the
Agent MUST answer that request with \`-32800\` (Request Cancelled). If the message
has already been inserted, the Agent MUST respond successfully with its
\`messageId\`. Prompt responses need not precede the close response.`, type: "object", properties: { sessionId: { description: "The ID of the session to close.", allOf: [{ $ref: "#/$defs/SessionId" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["sessionId"], "x-side": "agent", "x-method": "session/close" };
function Zt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Zt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.sessionId === void 0 && (n = "sessionId")) return Zt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.sessionId !== void 0) {
      let d = t;
      if (typeof a.sessionId != "string") return Zt.errors = [{ instancePath: s + "/sessionId", schemaPath: "#/$defs/SessionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) if (a._meta !== void 0) {
      let d = a._meta, r = t;
      if (!(d && typeof d == "object" && !Array.isArray(d)) && d !== null) return Zt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Bs.properties._meta.type }, message: "must be object,null" }], false;
      var i = r === t;
    } else var i = true;
  } else return Zt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Zt.errors = e, t === 0;
}
H(Zt, "Ht"), Zt.evaluated = { props: { sessionId: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Rs = Vt;
var Fs = { description: `Request from the agent to elicit structured user input.

The agent sends this to the client to request information from the user,
either via a form or by directing them to a URL.
Elicitations are tied to a session (optionally a tool call) or a request.

A session-scoped request follows the aggregate foreground-state contract:
agents SHOULD report \`requires_action\` when the whole foreground workflow is
blocked on user action. Once reported, they MUST report \`running\` when progress
resumes, or \`idle\` if work ends without resuming. Independent background requests
and request-scoped elicitations do not themselves change session state.
Accepting a URL does not mean the external interaction completed.

Agents SHOULD cancel pending elicitations no longer needed by cancelled work.
The request's scope alone does not establish that dependency.

See protocol docs: [Elicitation](https://agentclientprotocol.com/protocol/v2/draft/elicitation)`, type: "object", properties: { message: { description: "A human-readable message describing what input is needed.", type: "string" }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, anyOf: [{ description: "Form-based elicitation where the client renders a form from the provided schema.", type: "object", properties: { mode: { type: "string", const: "form" } }, required: ["mode"], allOf: [{ $ref: "#/$defs/ElicitationFormMode" }] }, { description: "URL-based elicitation where the client directs the user to a URL.", type: "object", properties: { mode: { type: "string", const: "url" } }, required: ["mode"], allOf: [{ $ref: "#/$defs/ElicitationUrlMode" }] }, { title: "other", description: `Custom or future elicitation mode.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

Clients that do not understand this mode should preserve the raw payload
when storing, replaying, proxying, or forwarding elicitation requests.
They MUST NOT render it as a known elicitation mode.`, type: "object", properties: { mode: { description: "Custom or future elicitation mode.\n\nValues beginning with `_` are reserved for implementation-specific\nextensions. Unknown values that do not begin with `_` are reserved for\nfuture ACP variants.", type: "string" } }, required: ["mode"], anyOf: [{ title: "Session", description: "Tied to a session, optionally to a specific tool call within that session.", allOf: [{ $ref: "#/$defs/ElicitationSessionScope" }] }, { title: "Request", description: `Tied to a specific JSON-RPC request outside of a session
(e.g., during auth/configuration phases before any session is started).`, allOf: [{ $ref: "#/$defs/ElicitationRequestScope" }] }], unevaluatedProperties: true, not: { anyOf: [{ type: "object", properties: { mode: { type: "string", const: "form" } }, required: ["mode"] }, { type: "object", properties: { mode: { type: "string", const: "url" } }, required: ["mode"] }] } }], required: ["message"], "x-side": "client", "x-method": "elicitation/create" };
function ke(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ke.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let d;
    if (a.sessionId === void 0 && (d = "sessionId")) return ke.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], false;
    if (a.sessionId !== void 0) {
      let r = t;
      if (typeof a.sessionId != "string") return ke.errors = [{ instancePath: s + "/sessionId", schemaPath: "#/$defs/SessionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var n = r === t;
    } else var n = true;
    if (n) if (a.toolCallId !== void 0) {
      let r = a.toolCallId, P = t, c = t, f = false, k = t;
      if (typeof r != "string") {
        let w = { instancePath: s + "/toolCallId", schemaPath: "#/$defs/ToolCallId/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [w] : e.push(w), t++;
      }
      var i = k === t;
      f = f || i;
      let y = t;
      if (r !== null) {
        let w = { instancePath: s + "/toolCallId", schemaPath: "#/properties/toolCallId/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
        e === null ? e = [w] : e.push(w), t++;
      }
      var i = y === t;
      if (f = f || i, f) t = c, e !== null && (c ? e.length = c : e = null);
      else {
        let w = { instancePath: s + "/toolCallId", schemaPath: "#/properties/toolCallId/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
        return e === null ? e = [w] : e.push(w), t++, ke.errors = e, false;
      }
      var n = P === t;
    } else var n = true;
  } else return ke.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return ke.errors = e, t === 0;
}
H(ke, "Pe"), ke.evaluated = { props: { sessionId: true, toolCallId: true }, dynamicProps: false, dynamicItems: false };
function qe(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = qe.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.requestId === void 0 && (n = "requestId")) return qe.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.requestId !== void 0) {
      let d = a.requestId, r = t, P = false, c = t;
      if (d !== null) {
        let y = { instancePath: s + "/requestId", schemaPath: "#/$defs/RequestId/anyOf/0/type", keyword: "type", params: { type: "null" }, message: "must be null" };
        e === null ? e = [y] : e.push(y), t++;
      }
      var i = c === t;
      P = P || i;
      let f = t;
      if (!(typeof d == "number" && !(d % 1) && !isNaN(d))) {
        let y = { instancePath: s + "/requestId", schemaPath: "#/$defs/RequestId/anyOf/1/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
        e === null ? e = [y] : e.push(y), t++;
      }
      var i = f === t;
      P = P || i;
      let k = t;
      if (typeof d != "string") {
        let y = { instancePath: s + "/requestId", schemaPath: "#/$defs/RequestId/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [y] : e.push(y), t++;
      }
      var i = k === t;
      if (P = P || i, P) t = r, e !== null && (r ? e.length = r : e = null);
      else {
        let y = { instancePath: s + "/requestId", schemaPath: "#/$defs/RequestId/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
        return e === null ? e = [y] : e.push(y), t++, qe.errors = e, false;
      }
    }
  } else return qe.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return qe.errors = e, t === 0;
}
H(qe, "Te"), qe.evaluated = { props: { requestId: true }, dynamicProps: false, dynamicItems: false };
var Ja = { description: `Type-safe elicitation schema for requesting structured user input.

This represents a JSON Schema object with primitive-typed properties,
as required by the elicitation specification.`, type: "object", properties: { type: { description: 'Type discriminator. Always `"object"`.', "x-deserialize-default-on-error": true, default: "object", allOf: [{ $ref: "#/$defs/ElicitationSchemaType" }] }, title: { description: "Optional title for the schema.\n\nOptional. Omitted and `null` are equivalent and mean no title is provided.", type: ["string", "null"], "x-deserialize-default-on-error": true }, properties: { description: "Property definitions (must be primitive types).", type: "object", default: {}, additionalProperties: { $ref: "#/$defs/ElicitationPropertySchema" } }, required: { description: "List of required property names.\n\nOptional. Omitted and `null` are equivalent and mean no property names are required.", type: ["array", "null"], items: { type: "string" } }, description: { description: "Optional description of what this schema represents.\n\nOptional. Omitted and `null` are equivalent and mean no schema description is provided.", type: ["string", "null"], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var wa = { description: "Schema for number (floating-point) properties in an elicitation form.", type: "object", properties: { title: { description: "Optional title for the property.\n\nOptional. Omitted and `null` are equivalent and mean no title is provided.", type: ["string", "null"], "x-deserialize-default-on-error": true }, description: { description: "Human-readable description.\n\nOptional. Omitted and `null` are equivalent and mean no description is provided.", type: ["string", "null"], "x-deserialize-default-on-error": true }, minimum: { description: "Minimum value (inclusive).\n\nOptional. Omitted and `null` are equivalent and mean there is no inclusive lower bound.", type: ["number", "null"], format: "double" }, maximum: { description: "Maximum value (inclusive).\n\nOptional. Omitted and `null` are equivalent and mean there is no inclusive upper bound.", type: ["number", "null"], format: "double" }, default: { description: "Default value.\n\nOptional. Omitted and `null` are equivalent and mean no default value is provided.", type: ["number", "null"], format: "double", "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Aa = { description: "Schema for integer properties in an elicitation form.", type: "object", properties: { title: { description: "Optional title for the property.\n\nOptional. Omitted and `null` are equivalent and mean no title is provided.", type: ["string", "null"], "x-deserialize-default-on-error": true }, description: { description: "Human-readable description.\n\nOptional. Omitted and `null` are equivalent and mean no description is provided.", type: ["string", "null"], "x-deserialize-default-on-error": true }, minimum: { description: "Minimum value (inclusive).\n\nOptional. Omitted and `null` are equivalent and mean there is no inclusive lower bound.", type: ["integer", "null"], format: "int64" }, maximum: { description: "Maximum value (inclusive).\n\nOptional. Omitted and `null` are equivalent and mean there is no inclusive upper bound.", type: ["integer", "null"], format: "int64" }, default: { description: "Default value.\n\nOptional. Omitted and `null` are equivalent and mean no default value is provided.", type: ["integer", "null"], format: "int64", "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Ya = { description: "Schema for boolean properties in an elicitation form.", type: "object", properties: { title: { description: "Optional title for the property.\n\nOptional. Omitted and `null` are equivalent and mean no title is provided.", type: ["string", "null"], "x-deserialize-default-on-error": true }, description: { description: "Human-readable description.\n\nOptional. Omitted and `null` are equivalent and mean no description is provided.", type: ["string", "null"], "x-deserialize-default-on-error": true }, default: { description: "Default value.\n\nOptional. Omitted and `null` are equivalent and mean no default value is provided.", type: ["boolean", "null"], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Et = { description: 'Schema for string properties in an elicitation form.\n\nWhen `enum` or `oneOf` is set, this represents a single-select enum\nwith `"type": "string"`.', type: "object", properties: { title: { description: "Optional title for the property.\n\nOptional. Omitted and `null` are equivalent and mean no title is provided.", type: ["string", "null"], "x-deserialize-default-on-error": true }, description: { description: "Human-readable description.\n\nOptional. Omitted and `null` are equivalent and mean no description is provided.", type: ["string", "null"], "x-deserialize-default-on-error": true }, minLength: { description: "Minimum string length.\n\nOptional. Omitted and `null` are equivalent and mean there is no minimum length constraint.", type: ["integer", "null"], format: "uint32", minimum: 0 }, maxLength: { description: "Maximum string length.\n\nOptional. Omitted and `null` are equivalent and mean there is no maximum length constraint.", type: ["integer", "null"], format: "uint32", minimum: 0 }, pattern: { description: "Pattern the string must match.\n\nOptional. Omitted and `null` are equivalent and mean there is no pattern constraint.", type: ["string", "null"], format: "regex" }, format: { description: "String format.\n\nOptional. Omitted and `null` are equivalent and mean there is no format constraint.", anyOf: [{ $ref: "#/$defs/StringFormat" }, { type: "null" }] }, default: { description: "Default value.\n\nOptional. Omitted and `null` are equivalent and mean no default value is provided.", type: ["string", "null"], "x-deserialize-default-on-error": true }, enum: { description: "Enum values for untitled single-select enums.\nMust contain at least one value when present.\nOptional. Omitted and `null` are equivalent and mean no untitled single-select choices are\ndeclared by `enum`.", type: ["array", "null"], items: { type: "string" }, minItems: 1 }, oneOf: { description: "Titled enum options for titled single-select enums.\nMust contain at least one option when present.\nOptional. Omitted and `null` are equivalent and mean no titled single-select choices are\ndeclared by `oneOf`.", type: ["array", "null"], items: { $ref: "#/$defs/EnumOption" }, minItems: 1 }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Za = { description: "A titled enum option with a const value, human-readable title, and optional description.", type: "object", properties: { const: { description: "The constant value for this option.", type: "string" }, title: { description: "Human-readable title for this option.", type: "string" }, description: { description: "Human-readable description.\n\nOptional. Omitted and `null` are equivalent and mean no description is provided.", type: ["string", "null"], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["const", "title"] };
function Q(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Q.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.title !== void 0) {
      let f = a.title, k = t;
      if (typeof f != "string" && f !== null) return Q.errors = [{ instancePath: s + "/title", schemaPath: "#/properties/title/type", keyword: "type", params: { type: Et.properties.title.type }, message: "must be string,null" }], false;
      var i = k === t;
    } else var i = true;
    if (i) {
      if (a.description !== void 0) {
        let k = a.description, y = t;
        if (typeof k != "string" && k !== null) return Q.errors = [{ instancePath: s + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: Et.properties.description.type }, message: "must be string,null" }], false;
        var i = y === t;
      } else var i = true;
      if (i) {
        if (a.minLength !== void 0) {
          let y = a.minLength, u = t;
          if (!(typeof y == "number" && !(y % 1) && !isNaN(y)) && y !== null) return Q.errors = [{ instancePath: s + "/minLength", schemaPath: "#/properties/minLength/type", keyword: "type", params: { type: Et.properties.minLength.type }, message: "must be integer,null" }], false;
          if (t === u && typeof y == "number" && (y < 0 || isNaN(y))) return Q.errors = [{ instancePath: s + "/minLength", schemaPath: "#/properties/minLength/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }], false;
          var i = u === t;
        } else var i = true;
        if (i) {
          if (a.maxLength !== void 0) {
            let u = a.maxLength, w = t;
            if (!(typeof u == "number" && !(u % 1) && !isNaN(u)) && u !== null) return Q.errors = [{ instancePath: s + "/maxLength", schemaPath: "#/properties/maxLength/type", keyword: "type", params: { type: Et.properties.maxLength.type }, message: "must be integer,null" }], false;
            if (t === w && typeof u == "number" && (u < 0 || isNaN(u))) return Q.errors = [{ instancePath: s + "/maxLength", schemaPath: "#/properties/maxLength/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }], false;
            var i = w === t;
          } else var i = true;
          if (i) {
            if (a.pattern !== void 0) {
              let w = a.pattern, T = t;
              if (typeof w != "string" && w !== null) return Q.errors = [{ instancePath: s + "/pattern", schemaPath: "#/properties/pattern/type", keyword: "type", params: { type: Et.properties.pattern.type }, message: "must be string,null" }], false;
              var i = T === t;
            } else var i = true;
            if (i) {
              if (a.format !== void 0) {
                let T = a.format, b = t, D = t, _ = false, A = t, O = t, g = false, v = t;
                if (typeof T != "string") {
                  let V = { instancePath: s + "/format", schemaPath: "#/$defs/StringFormat/anyOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                  e === null ? e = [V] : e.push(V), t++;
                }
                if (T !== "email") {
                  let V = { instancePath: s + "/format", schemaPath: "#/$defs/StringFormat/anyOf/0/const", keyword: "const", params: { allowedValue: "email" }, message: "must be equal to constant" };
                  e === null ? e = [V] : e.push(V), t++;
                }
                var n = v === t;
                g = g || n;
                let h = t;
                if (typeof T != "string") {
                  let V = { instancePath: s + "/format", schemaPath: "#/$defs/StringFormat/anyOf/1/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                  e === null ? e = [V] : e.push(V), t++;
                }
                if (T !== "uri") {
                  let V = { instancePath: s + "/format", schemaPath: "#/$defs/StringFormat/anyOf/1/const", keyword: "const", params: { allowedValue: "uri" }, message: "must be equal to constant" };
                  e === null ? e = [V] : e.push(V), t++;
                }
                var n = h === t;
                g = g || n;
                let j = t;
                if (typeof T != "string") {
                  let V = { instancePath: s + "/format", schemaPath: "#/$defs/StringFormat/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                  e === null ? e = [V] : e.push(V), t++;
                }
                if (T !== "date") {
                  let V = { instancePath: s + "/format", schemaPath: "#/$defs/StringFormat/anyOf/2/const", keyword: "const", params: { allowedValue: "date" }, message: "must be equal to constant" };
                  e === null ? e = [V] : e.push(V), t++;
                }
                var n = j === t;
                g = g || n;
                let q = t;
                if (typeof T != "string") {
                  let V = { instancePath: s + "/format", schemaPath: "#/$defs/StringFormat/anyOf/3/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                  e === null ? e = [V] : e.push(V), t++;
                }
                if (T !== "date-time") {
                  let V = { instancePath: s + "/format", schemaPath: "#/$defs/StringFormat/anyOf/3/const", keyword: "const", params: { allowedValue: "date-time" }, message: "must be equal to constant" };
                  e === null ? e = [V] : e.push(V), t++;
                }
                var n = q === t;
                g = g || n;
                let I = t;
                if (typeof T != "string") {
                  let V = { instancePath: s + "/format", schemaPath: "#/$defs/StringFormat/anyOf/4/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                  e === null ? e = [V] : e.push(V), t++;
                }
                var n = I === t;
                if (g = g || n, g) t = O, e !== null && (O ? e.length = O : e = null);
                else {
                  let V = { instancePath: s + "/format", schemaPath: "#/$defs/StringFormat/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                  e === null ? e = [V] : e.push(V), t++;
                }
                var d = A === t;
                _ = _ || d;
                let x = t;
                if (T !== null) {
                  let V = { instancePath: s + "/format", schemaPath: "#/properties/format/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                  e === null ? e = [V] : e.push(V), t++;
                }
                var d = x === t;
                if (_ = _ || d, _) t = D, e !== null && (D ? e.length = D : e = null);
                else {
                  let V = { instancePath: s + "/format", schemaPath: "#/properties/format/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                  return e === null ? e = [V] : e.push(V), t++, Q.errors = e, false;
                }
                var i = b === t;
              } else var i = true;
              if (i) {
                if (a.default !== void 0) {
                  let b = a.default, D = t;
                  if (typeof b != "string" && b !== null) return Q.errors = [{ instancePath: s + "/default", schemaPath: "#/properties/default/type", keyword: "type", params: { type: Et.properties.default.type }, message: "must be string,null" }], false;
                  var i = D === t;
                } else var i = true;
                if (i) {
                  if (a.enum !== void 0) {
                    let D = a.enum, _ = t;
                    if (!Array.isArray(D) && D !== null) return Q.errors = [{ instancePath: s + "/enum", schemaPath: "#/properties/enum/type", keyword: "type", params: { type: Et.properties.enum.type }, message: "must be array,null" }], false;
                    if (t === _ && Array.isArray(D)) {
                      if (D.length < 1) return Q.errors = [{ instancePath: s + "/enum", schemaPath: "#/properties/enum/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" }], false;
                      {
                        var r = true;
                        let O = D.length;
                        for (let g = 0; g < O; g++) {
                          let v = t;
                          if (typeof D[g] != "string") return Q.errors = [{ instancePath: s + "/enum/" + g, schemaPath: "#/properties/enum/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
                          var r = v === t;
                          if (!r) break;
                        }
                      }
                    }
                    var i = _ === t;
                  } else var i = true;
                  if (i) {
                    if (a.oneOf !== void 0) {
                      let _ = a.oneOf, A = t;
                      if (!Array.isArray(_) && _ !== null) return Q.errors = [{ instancePath: s + "/oneOf", schemaPath: "#/properties/oneOf/type", keyword: "type", params: { type: Et.properties.oneOf.type }, message: "must be array,null" }], false;
                      if (t === A && Array.isArray(_)) {
                        if (_.length < 1) return Q.errors = [{ instancePath: s + "/oneOf", schemaPath: "#/properties/oneOf/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" }], false;
                        {
                          var P = true;
                          let g = _.length;
                          for (let v = 0; v < g; v++) {
                            let h = _[v], j = t;
                            if (t === t) if (h && typeof h == "object" && !Array.isArray(h)) {
                              let I;
                              if (h.const === void 0 && (I = "const") || h.title === void 0 && (I = "title")) return Q.errors = [{ instancePath: s + "/oneOf/" + v, schemaPath: "#/$defs/EnumOption/required", keyword: "required", params: { missingProperty: I }, message: "must have required property '" + I + "'" }], false;
                              if (h.const !== void 0) {
                                let x = t;
                                if (typeof h.const != "string") return Q.errors = [{ instancePath: s + "/oneOf/" + v + "/const", schemaPath: "#/$defs/EnumOption/properties/const/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
                                var c = x === t;
                              } else var c = true;
                              if (c) {
                                if (h.title !== void 0) {
                                  let M = t;
                                  if (typeof h.title != "string") return Q.errors = [{ instancePath: s + "/oneOf/" + v + "/title", schemaPath: "#/$defs/EnumOption/properties/title/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
                                  var c = M === t;
                                } else var c = true;
                                if (c) {
                                  if (h.description !== void 0) {
                                    let V = h.description, z = t;
                                    if (typeof V != "string" && V !== null) return Q.errors = [{ instancePath: s + "/oneOf/" + v + "/description", schemaPath: "#/$defs/EnumOption/properties/description/type", keyword: "type", params: { type: Za.properties.description.type }, message: "must be string,null" }], false;
                                    var c = z === t;
                                  } else var c = true;
                                  if (c) if (h._meta !== void 0) {
                                    let V = h._meta, z = t;
                                    if (!(V && typeof V == "object" && !Array.isArray(V)) && V !== null) return Q.errors = [{ instancePath: s + "/oneOf/" + v + "/_meta", schemaPath: "#/$defs/EnumOption/properties/_meta/type", keyword: "type", params: { type: Za.properties._meta.type }, message: "must be object,null" }], false;
                                    var c = z === t;
                                  } else var c = true;
                                }
                              }
                            } else return Q.errors = [{ instancePath: s + "/oneOf/" + v, schemaPath: "#/$defs/EnumOption/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
                            var P = j === t;
                            if (!P) break;
                          }
                        }
                      }
                      var i = A === t;
                    } else var i = true;
                    if (i) if (a._meta !== void 0) {
                      let _ = a._meta, A = t;
                      if (!(_ && typeof _ == "object" && !Array.isArray(_)) && _ !== null) return Q.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Et.properties._meta.type }, message: "must be object,null" }], false;
                      var i = A === t;
                    } else var i = true;
                  }
                }
              }
            }
          }
        }
      }
    }
  } else return Q.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Q.errors = e, t === 0;
}
H(Q, "X"), Q.evaluated = { props: { title: true, description: true, minLength: true, maxLength: true, pattern: true, format: true, default: true, enum: true, oneOf: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Oa = { description: "Schema for multi-select (array) properties in an elicitation form.", type: "object", properties: { title: { description: "Optional title for the property.\n\nOptional. Omitted and `null` are equivalent and mean no title is provided.", type: ["string", "null"], "x-deserialize-default-on-error": true }, description: { description: "Human-readable description.\n\nOptional. Omitted and `null` are equivalent and mean no description is provided.", type: ["string", "null"], "x-deserialize-default-on-error": true }, minItems: { description: "Minimum number of items to select.\n\nOptional. Omitted and `null` are equivalent and mean there is no minimum selection count.", type: ["integer", "null"], format: "uint64", minimum: 0 }, maxItems: { description: "Maximum number of items to select.\n\nOptional. Omitted and `null` are equivalent and mean there is no maximum selection count.", type: ["integer", "null"], format: "uint64", minimum: 0 }, items: { description: "The items definition describing allowed values.", allOf: [{ $ref: "#/$defs/MultiSelectItems" }] }, default: { description: "Default selected values.\n\nOptional. Omitted and `null` are equivalent and mean no default selections are provided.", type: ["array", "null"], items: { type: "string" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["items"] };
var Hs = { description: "String item schema for multi-select enum properties.", type: "object", properties: { enum: { description: "Allowed enum values. Must contain at least one value.", type: "array", items: { type: "string" }, minItems: 1 }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["enum"] };
var Ws = { description: "Items definition for titled multi-select enum properties.", type: "object", properties: { anyOf: { description: "Titled enum options. Must contain at least one option.", type: "array", items: { $ref: "#/$defs/EnumOption" }, minItems: 1 }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["anyOf"] };
function de(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = de.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let r;
    if (a.anyOf === void 0 && (r = "anyOf")) return de.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: r }, message: "must have required property '" + r + "'" }], false;
    if (a.anyOf !== void 0) {
      let P = a.anyOf, c = t;
      if (t === c) if (Array.isArray(P)) {
        if (P.length < 1) return de.errors = [{ instancePath: s + "/anyOf", schemaPath: "#/properties/anyOf/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" }], false;
        {
          var i = true;
          let k = P.length;
          for (let y = 0; y < k; y++) {
            let u = P[y], w = t;
            if (t === t) if (u && typeof u == "object" && !Array.isArray(u)) {
              let b;
              if (u.const === void 0 && (b = "const") || u.title === void 0 && (b = "title")) return de.errors = [{ instancePath: s + "/anyOf/" + y, schemaPath: "#/$defs/EnumOption/required", keyword: "required", params: { missingProperty: b }, message: "must have required property '" + b + "'" }], false;
              if (u.const !== void 0) {
                let D = t;
                if (typeof u.const != "string") return de.errors = [{ instancePath: s + "/anyOf/" + y + "/const", schemaPath: "#/$defs/EnumOption/properties/const/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
                var n = D === t;
              } else var n = true;
              if (n) {
                if (u.title !== void 0) {
                  let _ = t;
                  if (typeof u.title != "string") return de.errors = [{ instancePath: s + "/anyOf/" + y + "/title", schemaPath: "#/$defs/EnumOption/properties/title/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
                  var n = _ === t;
                } else var n = true;
                if (n) {
                  if (u.description !== void 0) {
                    let A = u.description, O = t;
                    if (typeof A != "string" && A !== null) return de.errors = [{ instancePath: s + "/anyOf/" + y + "/description", schemaPath: "#/$defs/EnumOption/properties/description/type", keyword: "type", params: { type: Za.properties.description.type }, message: "must be string,null" }], false;
                    var n = O === t;
                  } else var n = true;
                  if (n) if (u._meta !== void 0) {
                    let A = u._meta, O = t;
                    if (!(A && typeof A == "object" && !Array.isArray(A)) && A !== null) return de.errors = [{ instancePath: s + "/anyOf/" + y + "/_meta", schemaPath: "#/$defs/EnumOption/properties/_meta/type", keyword: "type", params: { type: Za.properties._meta.type }, message: "must be object,null" }], false;
                    var n = O === t;
                  } else var n = true;
                }
              }
            } else return de.errors = [{ instancePath: s + "/anyOf/" + y, schemaPath: "#/$defs/EnumOption/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
            var i = w === t;
            if (!i) break;
          }
        }
      } else return de.errors = [{ instancePath: s + "/anyOf", schemaPath: "#/properties/anyOf/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
      var d = c === t;
    } else var d = true;
    if (d) if (a._meta !== void 0) {
      let P = a._meta, c = t;
      if (!(P && typeof P == "object" && !Array.isArray(P)) && P !== null) return de.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Ws.properties._meta.type }, message: "must be object,null" }], false;
      var d = c === t;
    } else var d = true;
  } else return de.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return de.errors = e, t === 0;
}
H(de, "fe"), de.evaluated = { props: { anyOf: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function pa(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = pa.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (t === t) if (a && typeof a == "object" && !Array.isArray(a)) {
    let g;
    if (a.enum === void 0 && (g = "enum")) {
      let v = { instancePath: s, schemaPath: "#/$defs/StringMultiSelectItems/required", keyword: "required", params: { missingProperty: g }, message: "must have required property '" + g + "'" };
      e === null ? e = [v] : e.push(v), t++;
    } else {
      if (a.enum !== void 0) {
        let v = a.enum, h = t;
        if (t === h) if (Array.isArray(v)) if (v.length < 1) {
          let q = { instancePath: s + "/enum", schemaPath: "#/$defs/StringMultiSelectItems/properties/enum/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
          e === null ? e = [q] : e.push(q), t++;
        } else {
          var r = true;
          let q = v.length;
          for (let I = 0; I < q; I++) {
            let x = t;
            if (typeof v[I] != "string") {
              let V = { instancePath: s + "/enum/" + I, schemaPath: "#/$defs/StringMultiSelectItems/properties/enum/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              e === null ? e = [V] : e.push(V), t++;
            }
            var r = x === t;
            if (!r) break;
          }
        }
        else {
          let q = { instancePath: s + "/enum", schemaPath: "#/$defs/StringMultiSelectItems/properties/enum/type", keyword: "type", params: { type: "array" }, message: "must be array" };
          e === null ? e = [q] : e.push(q), t++;
        }
        var P = h === t;
      } else var P = true;
      if (P) if (a._meta !== void 0) {
        let v = a._meta, h = t;
        if (!(v && typeof v == "object" && !Array.isArray(v)) && v !== null) {
          let q = { instancePath: s + "/_meta", schemaPath: "#/$defs/StringMultiSelectItems/properties/_meta/type", keyword: "type", params: { type: Hs.properties._meta.type }, message: "must be object,null" };
          e === null ? e = [q] : e.push(q), t++;
        }
        var P = h === t;
      } else var P = true;
    }
  } else {
    let g = { instancePath: s, schemaPath: "#/$defs/StringMultiSelectItems/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [g] : e.push(g), t++;
  }
  if (t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let g;
    if (a.type === void 0 && (g = "type")) {
      let v = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: g }, message: "must have required property '" + g + "'" };
      e === null ? e = [v] : e.push(v), t++;
    } else if (a.type !== void 0) {
      let v = a.type;
      if (typeof v != "string") {
        let h = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [h] : e.push(h), t++;
      }
      if (v !== "string") {
        let h = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/const", keyword: "const", params: { allowedValue: "string" }, message: "must be equal to constant" };
        e === null ? e = [h] : e.push(h), t++;
      }
    }
  } else {
    let g = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [g] : e.push(g), t++;
  }
  var O = d === t;
  if (n = n || O, O) {
    var c = {};
    c.type = true, c.enum = true, c._meta = true;
  }
  let f = t, k = t, y = t, u = t, w = false, T = t;
  if (t === T) if (a && typeof a == "object" && !Array.isArray(a)) {
    let g;
    if (a.type === void 0 && (g = "type")) {
      let v = {};
      e === null ? e = [v] : e.push(v), t++;
    } else if (a.type !== void 0) {
      let v = a.type;
      if (typeof v != "string") {
        let h = {};
        e === null ? e = [h] : e.push(h), t++;
      }
      if (v !== "string") {
        let h = {};
        e === null ? e = [h] : e.push(h), t++;
      }
    }
  } else {
    let g = {};
    e === null ? e = [g] : e.push(g), t++;
  }
  var b = T === t;
  if (w = w || b, b) {
    var D = {};
    D.type = true;
  }
  if (w) t = u, e !== null && (u ? e.length = u : e = null);
  else {
    let g = {};
    e === null ? e = [g] : e.push(g), t++;
  }
  var _ = y === t;
  if (_) {
    let g = { instancePath: s, schemaPath: "#/anyOf/1/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [g] : e.push(g), t++;
  } else t = k, e !== null && (k ? e.length = k : e = null);
  if (t === f) if (a && typeof a == "object" && !Array.isArray(a)) {
    let g;
    if (a.type === void 0 && (g = "type")) {
      let v = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: g }, message: "must have required property '" + g + "'" };
      e === null ? e = [v] : e.push(v), t++;
    } else if (a.type !== void 0 && typeof a.type != "string") {
      let v = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
      e === null ? e = [v] : e.push(v), t++;
    }
  } else {
    let g = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [g] : e.push(g), t++;
  }
  var O = f === t;
  n = n || O, O && c !== true && (c = true);
  let A = t;
  de(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? de.errors : e.concat(de.errors), t = e.length);
  var O = A === t;
  if (n = n || O, O && c !== true && (c = c || {}, c.anyOf = true, c._meta = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let g = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [g] : e.push(g), t++, pa.errors = e, false;
  }
  return pa.errors = e, o.props = c, t === 0;
}
H(pa, "ns"), pa.evaluated = { dynamicProps: true, dynamicItems: false };
function ye(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ye.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let d;
    if (a.items === void 0 && (d = "items")) return ye.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], false;
    if (a.title !== void 0) {
      let r = a.title, P = t;
      if (typeof r != "string" && r !== null) return ye.errors = [{ instancePath: s + "/title", schemaPath: "#/properties/title/type", keyword: "type", params: { type: Oa.properties.title.type }, message: "must be string,null" }], false;
      var i = P === t;
    } else var i = true;
    if (i) {
      if (a.description !== void 0) {
        let P = a.description, c = t;
        if (typeof P != "string" && P !== null) return ye.errors = [{ instancePath: s + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: Oa.properties.description.type }, message: "must be string,null" }], false;
        var i = c === t;
      } else var i = true;
      if (i) {
        if (a.minItems !== void 0) {
          let c = a.minItems, f = t;
          if (!(typeof c == "number" && !(c % 1) && !isNaN(c)) && c !== null) return ye.errors = [{ instancePath: s + "/minItems", schemaPath: "#/properties/minItems/type", keyword: "type", params: { type: Oa.properties.minItems.type }, message: "must be integer,null" }], false;
          if (t === f && typeof c == "number" && (c < 0 || isNaN(c))) return ye.errors = [{ instancePath: s + "/minItems", schemaPath: "#/properties/minItems/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }], false;
          var i = f === t;
        } else var i = true;
        if (i) {
          if (a.maxItems !== void 0) {
            let f = a.maxItems, k = t;
            if (!(typeof f == "number" && !(f % 1) && !isNaN(f)) && f !== null) return ye.errors = [{ instancePath: s + "/maxItems", schemaPath: "#/properties/maxItems/type", keyword: "type", params: { type: Oa.properties.maxItems.type }, message: "must be integer,null" }], false;
            if (t === k && typeof f == "number" && (f < 0 || isNaN(f))) return ye.errors = [{ instancePath: s + "/maxItems", schemaPath: "#/properties/maxItems/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }], false;
            var i = k === t;
          } else var i = true;
          if (i) {
            if (a.items !== void 0) {
              let k = t;
              pa(a.items, { instancePath: s + "/items", parentData: a, parentDataProperty: "items", rootData: $, dynamicAnchors: U }) || (e = e === null ? pa.errors : e.concat(pa.errors), t = e.length);
              var i = k === t;
            } else var i = true;
            if (i) {
              if (a.default !== void 0) {
                let y = a.default, u = t;
                if (!Array.isArray(y) && y !== null) return ye.errors = [{ instancePath: s + "/default", schemaPath: "#/properties/default/type", keyword: "type", params: { type: Oa.properties.default.type }, message: "must be array,null" }], false;
                if (t === u && Array.isArray(y)) {
                  var n = true;
                  let T = y.length;
                  for (let b = 0; b < T; b++) {
                    let D = t;
                    if (typeof y[b] != "string") return ye.errors = [{ instancePath: s + "/default/" + b, schemaPath: "#/properties/default/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
                    var n = D === t;
                    if (!n) break;
                  }
                }
                var i = u === t;
              } else var i = true;
              if (i) if (a._meta !== void 0) {
                let y = a._meta, u = t;
                if (!(y && typeof y == "object" && !Array.isArray(y)) && y !== null) return ye.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Oa.properties._meta.type }, message: "must be object,null" }], false;
                var i = u === t;
              } else var i = true;
            }
          }
        }
      }
    }
  } else return ye.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return ye.errors = e, t === 0;
}
H(ye, "de"), ye.evaluated = { props: { title: true, description: true, minItems: true, maxItems: true, items: true, default: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function la(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = la.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (Q(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Q.errors : e.concat(Q.errors), t = e.length), t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let V;
    if (a.type === void 0 && (V = "type")) {
      let z = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: V }, message: "must have required property '" + V + "'" };
      e === null ? e = [z] : e.push(z), t++;
    } else if (a.type !== void 0) {
      let z = a.type;
      if (typeof z != "string") {
        let N = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [N] : e.push(N), t++;
      }
      if (z !== "string") {
        let N = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/const", keyword: "const", params: { allowedValue: "string" }, message: "must be equal to constant" };
        e === null ? e = [N] : e.push(N), t++;
      }
    }
  } else {
    let V = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [V] : e.push(V), t++;
  }
  var M = d === t;
  if (n = n || M, M) {
    var r = {};
    r.type = true, r.title = true, r.description = true, r.minLength = true, r.maxLength = true, r.pattern = true, r.format = true, r.default = true, r.enum = true, r.oneOf = true, r._meta = true;
  }
  let P = t;
  if (t === t) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.title !== void 0) {
      let V = a.title, z = t;
      if (typeof V != "string" && V !== null) {
        let G = { instancePath: s + "/title", schemaPath: "#/$defs/NumberPropertySchema/properties/title/type", keyword: "type", params: { type: wa.properties.title.type }, message: "must be string,null" };
        e === null ? e = [G] : e.push(G), t++;
      }
      var c = z === t;
    } else var c = true;
    if (c) {
      if (a.description !== void 0) {
        let z = a.description, N = t;
        if (typeof z != "string" && z !== null) {
          let L = { instancePath: s + "/description", schemaPath: "#/$defs/NumberPropertySchema/properties/description/type", keyword: "type", params: { type: wa.properties.description.type }, message: "must be string,null" };
          e === null ? e = [L] : e.push(L), t++;
        }
        var c = N === t;
      } else var c = true;
      if (c) {
        if (a.minimum !== void 0) {
          let N = a.minimum, G = t;
          if (typeof N != "number" && N !== null) {
            let K = { instancePath: s + "/minimum", schemaPath: "#/$defs/NumberPropertySchema/properties/minimum/type", keyword: "type", params: { type: wa.properties.minimum.type }, message: "must be number,null" };
            e === null ? e = [K] : e.push(K), t++;
          }
          var c = G === t;
        } else var c = true;
        if (c) {
          if (a.maximum !== void 0) {
            let G = a.maximum, L = t;
            if (typeof G != "number" && G !== null) {
              let B = { instancePath: s + "/maximum", schemaPath: "#/$defs/NumberPropertySchema/properties/maximum/type", keyword: "type", params: { type: wa.properties.maximum.type }, message: "must be number,null" };
              e === null ? e = [B] : e.push(B), t++;
            }
            var c = L === t;
          } else var c = true;
          if (c) {
            if (a.default !== void 0) {
              let L = a.default, K = t;
              if (typeof L != "number" && L !== null) {
                let W = { instancePath: s + "/default", schemaPath: "#/$defs/NumberPropertySchema/properties/default/type", keyword: "type", params: { type: wa.properties.default.type }, message: "must be number,null" };
                e === null ? e = [W] : e.push(W), t++;
              }
              var c = K === t;
            } else var c = true;
            if (c) if (a._meta !== void 0) {
              let L = a._meta, K = t;
              if (!(L && typeof L == "object" && !Array.isArray(L)) && L !== null) {
                let W = { instancePath: s + "/_meta", schemaPath: "#/$defs/NumberPropertySchema/properties/_meta/type", keyword: "type", params: { type: wa.properties._meta.type }, message: "must be object,null" };
                e === null ? e = [W] : e.push(W), t++;
              }
              var c = K === t;
            } else var c = true;
          }
        }
      }
    }
  } else {
    let V = { instancePath: s, schemaPath: "#/$defs/NumberPropertySchema/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [V] : e.push(V), t++;
  }
  if (t === P) if (a && typeof a == "object" && !Array.isArray(a)) {
    let V;
    if (a.type === void 0 && (V = "type")) {
      let z = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: V }, message: "must have required property '" + V + "'" };
      e === null ? e = [z] : e.push(z), t++;
    } else if (a.type !== void 0) {
      let z = a.type;
      if (typeof z != "string") {
        let N = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [N] : e.push(N), t++;
      }
      if (z !== "number") {
        let N = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/const", keyword: "const", params: { allowedValue: "number" }, message: "must be equal to constant" };
        e === null ? e = [N] : e.push(N), t++;
      }
    }
  } else {
    let V = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [V] : e.push(V), t++;
  }
  var M = P === t;
  n = n || M, M && r !== true && (r = r || {}, r.type = true, r.title = true, r.description = true, r.minimum = true, r.maximum = true, r.default = true, r._meta = true);
  let f = t;
  if (t === t) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.title !== void 0) {
      let V = a.title, z = t;
      if (typeof V != "string" && V !== null) {
        let G = { instancePath: s + "/title", schemaPath: "#/$defs/IntegerPropertySchema/properties/title/type", keyword: "type", params: { type: Aa.properties.title.type }, message: "must be string,null" };
        e === null ? e = [G] : e.push(G), t++;
      }
      var k = z === t;
    } else var k = true;
    if (k) {
      if (a.description !== void 0) {
        let z = a.description, N = t;
        if (typeof z != "string" && z !== null) {
          let L = { instancePath: s + "/description", schemaPath: "#/$defs/IntegerPropertySchema/properties/description/type", keyword: "type", params: { type: Aa.properties.description.type }, message: "must be string,null" };
          e === null ? e = [L] : e.push(L), t++;
        }
        var k = N === t;
      } else var k = true;
      if (k) {
        if (a.minimum !== void 0) {
          let N = a.minimum, G = t;
          if (!(typeof N == "number" && !(N % 1) && !isNaN(N)) && N !== null) {
            let K = { instancePath: s + "/minimum", schemaPath: "#/$defs/IntegerPropertySchema/properties/minimum/type", keyword: "type", params: { type: Aa.properties.minimum.type }, message: "must be integer,null" };
            e === null ? e = [K] : e.push(K), t++;
          }
          var k = G === t;
        } else var k = true;
        if (k) {
          if (a.maximum !== void 0) {
            let G = a.maximum, L = t;
            if (!(typeof G == "number" && !(G % 1) && !isNaN(G)) && G !== null) {
              let B = { instancePath: s + "/maximum", schemaPath: "#/$defs/IntegerPropertySchema/properties/maximum/type", keyword: "type", params: { type: Aa.properties.maximum.type }, message: "must be integer,null" };
              e === null ? e = [B] : e.push(B), t++;
            }
            var k = L === t;
          } else var k = true;
          if (k) {
            if (a.default !== void 0) {
              let L = a.default, K = t;
              if (!(typeof L == "number" && !(L % 1) && !isNaN(L)) && L !== null) {
                let W = { instancePath: s + "/default", schemaPath: "#/$defs/IntegerPropertySchema/properties/default/type", keyword: "type", params: { type: Aa.properties.default.type }, message: "must be integer,null" };
                e === null ? e = [W] : e.push(W), t++;
              }
              var k = K === t;
            } else var k = true;
            if (k) if (a._meta !== void 0) {
              let L = a._meta, K = t;
              if (!(L && typeof L == "object" && !Array.isArray(L)) && L !== null) {
                let W = { instancePath: s + "/_meta", schemaPath: "#/$defs/IntegerPropertySchema/properties/_meta/type", keyword: "type", params: { type: Aa.properties._meta.type }, message: "must be object,null" };
                e === null ? e = [W] : e.push(W), t++;
              }
              var k = K === t;
            } else var k = true;
          }
        }
      }
    }
  } else {
    let V = { instancePath: s, schemaPath: "#/$defs/IntegerPropertySchema/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [V] : e.push(V), t++;
  }
  if (t === f) if (a && typeof a == "object" && !Array.isArray(a)) {
    let V;
    if (a.type === void 0 && (V = "type")) {
      let z = { instancePath: s, schemaPath: "#/anyOf/2/required", keyword: "required", params: { missingProperty: V }, message: "must have required property '" + V + "'" };
      e === null ? e = [z] : e.push(z), t++;
    } else if (a.type !== void 0) {
      let z = a.type;
      if (typeof z != "string") {
        let N = { instancePath: s + "/type", schemaPath: "#/anyOf/2/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [N] : e.push(N), t++;
      }
      if (z !== "integer") {
        let N = { instancePath: s + "/type", schemaPath: "#/anyOf/2/properties/type/const", keyword: "const", params: { allowedValue: "integer" }, message: "must be equal to constant" };
        e === null ? e = [N] : e.push(N), t++;
      }
    }
  } else {
    let V = { instancePath: s, schemaPath: "#/anyOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [V] : e.push(V), t++;
  }
  var M = f === t;
  n = n || M, M && r !== true && (r = r || {}, r.type = true, r.title = true, r.description = true, r.minimum = true, r.maximum = true, r.default = true, r._meta = true);
  let y = t;
  if (t === t) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.title !== void 0) {
      let V = a.title, z = t;
      if (typeof V != "string" && V !== null) {
        let G = { instancePath: s + "/title", schemaPath: "#/$defs/BooleanPropertySchema/properties/title/type", keyword: "type", params: { type: Ya.properties.title.type }, message: "must be string,null" };
        e === null ? e = [G] : e.push(G), t++;
      }
      var u = z === t;
    } else var u = true;
    if (u) {
      if (a.description !== void 0) {
        let z = a.description, N = t;
        if (typeof z != "string" && z !== null) {
          let L = { instancePath: s + "/description", schemaPath: "#/$defs/BooleanPropertySchema/properties/description/type", keyword: "type", params: { type: Ya.properties.description.type }, message: "must be string,null" };
          e === null ? e = [L] : e.push(L), t++;
        }
        var u = N === t;
      } else var u = true;
      if (u) {
        if (a.default !== void 0) {
          let N = a.default, G = t;
          if (typeof N != "boolean" && N !== null) {
            let K = { instancePath: s + "/default", schemaPath: "#/$defs/BooleanPropertySchema/properties/default/type", keyword: "type", params: { type: Ya.properties.default.type }, message: "must be boolean,null" };
            e === null ? e = [K] : e.push(K), t++;
          }
          var u = G === t;
        } else var u = true;
        if (u) if (a._meta !== void 0) {
          let N = a._meta, G = t;
          if (!(N && typeof N == "object" && !Array.isArray(N)) && N !== null) {
            let K = { instancePath: s + "/_meta", schemaPath: "#/$defs/BooleanPropertySchema/properties/_meta/type", keyword: "type", params: { type: Ya.properties._meta.type }, message: "must be object,null" };
            e === null ? e = [K] : e.push(K), t++;
          }
          var u = G === t;
        } else var u = true;
      }
    }
  } else {
    let V = { instancePath: s, schemaPath: "#/$defs/BooleanPropertySchema/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [V] : e.push(V), t++;
  }
  if (t === y) if (a && typeof a == "object" && !Array.isArray(a)) {
    let V;
    if (a.type === void 0 && (V = "type")) {
      let z = { instancePath: s, schemaPath: "#/anyOf/3/required", keyword: "required", params: { missingProperty: V }, message: "must have required property '" + V + "'" };
      e === null ? e = [z] : e.push(z), t++;
    } else if (a.type !== void 0) {
      let z = a.type;
      if (typeof z != "string") {
        let N = { instancePath: s + "/type", schemaPath: "#/anyOf/3/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [N] : e.push(N), t++;
      }
      if (z !== "boolean") {
        let N = { instancePath: s + "/type", schemaPath: "#/anyOf/3/properties/type/const", keyword: "const", params: { allowedValue: "boolean" }, message: "must be equal to constant" };
        e === null ? e = [N] : e.push(N), t++;
      }
    }
  } else {
    let V = { instancePath: s, schemaPath: "#/anyOf/3/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [V] : e.push(V), t++;
  }
  var M = y === t;
  n = n || M, M && r !== true && (r = r || {}, r.type = true, r.title = true, r.description = true, r.default = true, r._meta = true);
  let w = t;
  if (ye(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? ye.errors : e.concat(ye.errors), t = e.length), t === w) if (a && typeof a == "object" && !Array.isArray(a)) {
    let V;
    if (a.type === void 0 && (V = "type")) {
      let z = { instancePath: s, schemaPath: "#/anyOf/4/required", keyword: "required", params: { missingProperty: V }, message: "must have required property '" + V + "'" };
      e === null ? e = [z] : e.push(z), t++;
    } else if (a.type !== void 0) {
      let z = a.type;
      if (typeof z != "string") {
        let N = { instancePath: s + "/type", schemaPath: "#/anyOf/4/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [N] : e.push(N), t++;
      }
      if (z !== "array") {
        let N = { instancePath: s + "/type", schemaPath: "#/anyOf/4/properties/type/const", keyword: "const", params: { allowedValue: "array" }, message: "must be equal to constant" };
        e === null ? e = [N] : e.push(N), t++;
      }
    }
  } else {
    let V = { instancePath: s, schemaPath: "#/anyOf/4/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [V] : e.push(V), t++;
  }
  var M = w === t;
  n = n || M, M && r !== true && (r = r || {}, r.type = true, r.title = true, r.description = true, r.minItems = true, r.maxItems = true, r.items = true, r.default = true, r._meta = true);
  let T = t, b = t, D = t, _ = t, A = false, O = t;
  if (t === O) if (a && typeof a == "object" && !Array.isArray(a)) {
    let V;
    if (a.type === void 0 && (V = "type")) {
      let z = {};
      e === null ? e = [z] : e.push(z), t++;
    } else if (a.type !== void 0) {
      let z = a.type;
      if (typeof z != "string") {
        let N = {};
        e === null ? e = [N] : e.push(N), t++;
      }
      if (z !== "string") {
        let N = {};
        e === null ? e = [N] : e.push(N), t++;
      }
    }
  } else {
    let V = {};
    e === null ? e = [V] : e.push(V), t++;
  }
  var I = O === t;
  if (A = A || I, I) {
    var g = {};
    g.type = true;
  }
  let v = t;
  if (t === v) if (a && typeof a == "object" && !Array.isArray(a)) {
    let V;
    if (a.type === void 0 && (V = "type")) {
      let z = {};
      e === null ? e = [z] : e.push(z), t++;
    } else if (a.type !== void 0) {
      let z = a.type;
      if (typeof z != "string") {
        let N = {};
        e === null ? e = [N] : e.push(N), t++;
      }
      if (z !== "number") {
        let N = {};
        e === null ? e = [N] : e.push(N), t++;
      }
    }
  } else {
    let V = {};
    e === null ? e = [V] : e.push(V), t++;
  }
  var I = v === t;
  A = A || I, I && g !== true && (g = g || {}, g.type = true);
  let h = t;
  if (t === h) if (a && typeof a == "object" && !Array.isArray(a)) {
    let V;
    if (a.type === void 0 && (V = "type")) {
      let z = {};
      e === null ? e = [z] : e.push(z), t++;
    } else if (a.type !== void 0) {
      let z = a.type;
      if (typeof z != "string") {
        let N = {};
        e === null ? e = [N] : e.push(N), t++;
      }
      if (z !== "integer") {
        let N = {};
        e === null ? e = [N] : e.push(N), t++;
      }
    }
  } else {
    let V = {};
    e === null ? e = [V] : e.push(V), t++;
  }
  var I = h === t;
  A = A || I, I && g !== true && (g = g || {}, g.type = true);
  let j = t;
  if (t === j) if (a && typeof a == "object" && !Array.isArray(a)) {
    let V;
    if (a.type === void 0 && (V = "type")) {
      let z = {};
      e === null ? e = [z] : e.push(z), t++;
    } else if (a.type !== void 0) {
      let z = a.type;
      if (typeof z != "string") {
        let N = {};
        e === null ? e = [N] : e.push(N), t++;
      }
      if (z !== "boolean") {
        let N = {};
        e === null ? e = [N] : e.push(N), t++;
      }
    }
  } else {
    let V = {};
    e === null ? e = [V] : e.push(V), t++;
  }
  var I = j === t;
  A = A || I, I && g !== true && (g = g || {}, g.type = true);
  let q = t;
  if (t === q) if (a && typeof a == "object" && !Array.isArray(a)) {
    let V;
    if (a.type === void 0 && (V = "type")) {
      let z = {};
      e === null ? e = [z] : e.push(z), t++;
    } else if (a.type !== void 0) {
      let z = a.type;
      if (typeof z != "string") {
        let N = {};
        e === null ? e = [N] : e.push(N), t++;
      }
      if (z !== "array") {
        let N = {};
        e === null ? e = [N] : e.push(N), t++;
      }
    }
  } else {
    let V = {};
    e === null ? e = [V] : e.push(V), t++;
  }
  var I = q === t;
  if (A = A || I, I && g !== true && (g = g || {}, g.type = true), A) t = _, e !== null && (_ ? e.length = _ : e = null);
  else {
    let V = {};
    e === null ? e = [V] : e.push(V), t++;
  }
  var x = D === t;
  if (x) {
    let V = { instancePath: s, schemaPath: "#/anyOf/5/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [V] : e.push(V), t++;
  } else t = b, e !== null && (b ? e.length = b : e = null);
  if (t === T) if (a && typeof a == "object" && !Array.isArray(a)) {
    let V;
    if (a.type === void 0 && (V = "type")) {
      let z = { instancePath: s, schemaPath: "#/anyOf/5/required", keyword: "required", params: { missingProperty: V }, message: "must have required property '" + V + "'" };
      e === null ? e = [z] : e.push(z), t++;
    } else if (a.type !== void 0 && typeof a.type != "string") {
      let z = { instancePath: s + "/type", schemaPath: "#/anyOf/5/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
      e === null ? e = [z] : e.push(z), t++;
    }
  } else {
    let V = { instancePath: s, schemaPath: "#/anyOf/5/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [V] : e.push(V), t++;
  }
  var M = T === t;
  if (n = n || M, M && r !== true && (r = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let V = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [V] : e.push(V), t++, la.errors = e, false;
  }
  return la.errors = e, o.props = r, t === 0;
}
H(la, "is"), la.evaluated = { dynamicProps: true, dynamicItems: false };
function Me(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Me.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.type !== void 0) {
      let P = a.type, c = t, f = t, k = false, y = null, u = t;
      if (typeof P != "string") {
        let T = { instancePath: s + "/type", schemaPath: "#/$defs/ElicitationSchemaType/oneOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [T] : e.push(T), t++;
      }
      if (P !== "object") {
        let T = { instancePath: s + "/type", schemaPath: "#/$defs/ElicitationSchemaType/oneOf/0/const", keyword: "const", params: { allowedValue: "object" }, message: "must be equal to constant" };
        e === null ? e = [T] : e.push(T), t++;
      }
      var i = u === t;
      if (i && (k = true, y = 0), k) t = f, e !== null && (f ? e.length = f : e = null);
      else {
        let T = { instancePath: s + "/type", schemaPath: "#/$defs/ElicitationSchemaType/oneOf", keyword: "oneOf", params: { passingSchemas: y }, message: "must match exactly one schema in oneOf" };
        return e === null ? e = [T] : e.push(T), t++, Me.errors = e, false;
      }
      var n = c === t;
    } else var n = true;
    if (n) {
      if (a.title !== void 0) {
        let c = a.title, f = t;
        if (typeof c != "string" && c !== null) return Me.errors = [{ instancePath: s + "/title", schemaPath: "#/properties/title/type", keyword: "type", params: { type: Ja.properties.title.type }, message: "must be string,null" }], false;
        var n = f === t;
      } else var n = true;
      if (n) {
        if (a.properties !== void 0) {
          let f = a.properties, k = t;
          if (t === k) if (f && typeof f == "object" && !Array.isArray(f)) for (let u in f) {
            let w = t;
            la(f[u], { instancePath: s + "/properties/" + u.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: f, parentDataProperty: u, rootData: $, dynamicAnchors: U }) || (e = e === null ? la.errors : e.concat(la.errors), t = e.length);
            var d = w === t;
            if (!d) break;
          }
          else return Me.errors = [{ instancePath: s + "/properties", schemaPath: "#/properties/properties/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
          var n = k === t;
        } else var n = true;
        if (n) {
          if (a.required !== void 0) {
            let k = a.required, y = t;
            if (!Array.isArray(k) && k !== null) return Me.errors = [{ instancePath: s + "/required", schemaPath: "#/properties/required/type", keyword: "type", params: { type: Ja.properties.required.type }, message: "must be array,null" }], false;
            if (t === y && Array.isArray(k)) {
              var r = true;
              let w = k.length;
              for (let T = 0; T < w; T++) {
                let b = t;
                if (typeof k[T] != "string") return Me.errors = [{ instancePath: s + "/required/" + T, schemaPath: "#/properties/required/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
                var r = b === t;
                if (!r) break;
              }
            }
            var n = y === t;
          } else var n = true;
          if (n) {
            if (a.description !== void 0) {
              let y = a.description, u = t;
              if (typeof y != "string" && y !== null) return Me.errors = [{ instancePath: s + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: Ja.properties.description.type }, message: "must be string,null" }], false;
              var n = u === t;
            } else var n = true;
            if (n) if (a._meta !== void 0) {
              let y = a._meta, u = t;
              if (!(y && typeof y == "object" && !Array.isArray(y)) && y !== null) return Me.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Ja.properties._meta.type }, message: "must be object,null" }], false;
              var n = u === t;
            } else var n = true;
          }
        }
      }
    }
  } else return Me.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Me.errors = e, t === 0;
}
H(Me, "$e"), Me.evaluated = { props: { type: true, title: true, properties: true, required: true, description: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function Tt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Tt.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  ke(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? ke.errors : e.concat(ke.errors), t = e.length);
  var c = d === t;
  if (n = n || c, c) {
    var r = {};
    r.sessionId = true, r.toolCallId = true;
  }
  let P = t;
  qe(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? qe.errors : e.concat(qe.errors), t = e.length);
  var c = P === t;
  if (n = n || c, c && r !== true && (r = r || {}, r.requestId = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let f = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [f] : e.push(f), t++, Tt.errors = e, false;
  }
  if (t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let f;
    if (a.requestedSchema === void 0 && (f = "requestedSchema")) return Tt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: f }, message: "must have required property '" + f + "'" }], false;
    r !== true && (r = r || {}, r.requestedSchema = true), a.requestedSchema !== void 0 && (Me(a.requestedSchema, { instancePath: s + "/requestedSchema", parentData: a, parentDataProperty: "requestedSchema", rootData: $, dynamicAnchors: U }) || (e = e === null ? Me.errors : e.concat(Me.errors), t = e.length));
  } else return Tt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Tt.errors = e, o.props = r, t === 0;
}
H(Tt, "Ut"), Tt.evaluated = { dynamicProps: true, dynamicItems: false };
function rt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = rt.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  ke(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? ke.errors : e.concat(ke.errors), t = e.length);
  var c = d === t;
  if (n = n || c, c) {
    var r = {};
    r.sessionId = true, r.toolCallId = true;
  }
  let P = t;
  qe(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? qe.errors : e.concat(qe.errors), t = e.length);
  var c = P === t;
  if (n = n || c, c && r !== true && (r = r || {}, r.requestId = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let k = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [k] : e.push(k), t++, rt.errors = e, false;
  }
  if (t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let k;
    if (a.elicitationId === void 0 && (k = "elicitationId") || a.url === void 0 && (k = "url")) return rt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: k }, message: "must have required property '" + k + "'" }], false;
    if (r !== true && (r = r || {}, r.elicitationId = true, r.url = true), a.elicitationId !== void 0) {
      let y = t;
      if (typeof a.elicitationId != "string") return rt.errors = [{ instancePath: s + "/elicitationId", schemaPath: "#/$defs/ElicitationId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var f = y === t;
    } else var f = true;
    if (f) if (a.url !== void 0) {
      let y = t;
      if (t === y && t === y && typeof a.url != "string") return rt.errors = [{ instancePath: s + "/url", schemaPath: "#/properties/url/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var f = y === t;
    } else var f = true;
  } else return rt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return rt.errors = e, o.props = r, t === 0;
}
H(rt, "ot"), rt.evaluated = { dynamicProps: true, dynamicItems: false };
function Vt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Vt.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (!Tt(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U })) e = e === null ? Tt.errors : e.concat(Tt.errors), t = e.length;
  else var r = Tt.evaluated.props;
  if (t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let j;
    if (a.mode === void 0 && (j = "mode")) {
      let q = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: j }, message: "must have required property '" + j + "'" };
      e === null ? e = [q] : e.push(q), t++;
    } else if (r !== true && (r = r || {}, r.mode = true), a.mode !== void 0) {
      let q = a.mode;
      if (typeof q != "string") {
        let I = { instancePath: s + "/mode", schemaPath: "#/anyOf/0/properties/mode/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [I] : e.push(I), t++;
      }
      if (q !== "form") {
        let I = { instancePath: s + "/mode", schemaPath: "#/anyOf/0/properties/mode/const", keyword: "const", params: { allowedValue: "form" }, message: "must be equal to constant" };
        e === null ? e = [I] : e.push(I), t++;
      }
    }
  } else {
    let j = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [j] : e.push(j), t++;
  }
  var v = d === t;
  n = n || v;
  let P = t;
  if (!rt(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U })) e = e === null ? rt.errors : e.concat(rt.errors), t = e.length;
  else var c = rt.evaluated.props;
  if (t === P) if (a && typeof a == "object" && !Array.isArray(a)) {
    let j;
    if (a.mode === void 0 && (j = "mode")) {
      let q = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: j }, message: "must have required property '" + j + "'" };
      e === null ? e = [q] : e.push(q), t++;
    } else if (c !== true && (c = c || {}, c.mode = true), a.mode !== void 0) {
      let q = a.mode;
      if (typeof q != "string") {
        let I = { instancePath: s + "/mode", schemaPath: "#/anyOf/1/properties/mode/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [I] : e.push(I), t++;
      }
      if (q !== "url") {
        let I = { instancePath: s + "/mode", schemaPath: "#/anyOf/1/properties/mode/const", keyword: "const", params: { allowedValue: "url" }, message: "must be equal to constant" };
        e === null ? e = [I] : e.push(I), t++;
      }
    }
  } else {
    let j = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [j] : e.push(j), t++;
  }
  var v = P === t;
  n = n || v, v && r !== true && c !== void 0 && (c === true ? r = true : (r = r || {}, Object.assign(r, c)));
  let f = t, k = t, y = t, u = t, w = false, T = t;
  if (t === T) if (a && typeof a == "object" && !Array.isArray(a)) {
    let j;
    if (a.mode === void 0 && (j = "mode")) {
      let q = {};
      e === null ? e = [q] : e.push(q), t++;
    } else if (a.mode !== void 0) {
      let q = a.mode;
      if (typeof q != "string") {
        let I = {};
        e === null ? e = [I] : e.push(I), t++;
      }
      if (q !== "form") {
        let I = {};
        e === null ? e = [I] : e.push(I), t++;
      }
    }
  } else {
    let j = {};
    e === null ? e = [j] : e.push(j), t++;
  }
  var _ = T === t;
  if (w = w || _, _) {
    var b = {};
    b.mode = true;
  }
  let D = t;
  if (t === D) if (a && typeof a == "object" && !Array.isArray(a)) {
    let j;
    if (a.mode === void 0 && (j = "mode")) {
      let q = {};
      e === null ? e = [q] : e.push(q), t++;
    } else if (a.mode !== void 0) {
      let q = a.mode;
      if (typeof q != "string") {
        let I = {};
        e === null ? e = [I] : e.push(I), t++;
      }
      if (q !== "url") {
        let I = {};
        e === null ? e = [I] : e.push(I), t++;
      }
    }
  } else {
    let j = {};
    e === null ? e = [j] : e.push(j), t++;
  }
  var _ = D === t;
  if (w = w || _, _ && b !== true && (b = b || {}, b.mode = true), w) t = u, e !== null && (u ? e.length = u : e = null);
  else {
    let j = {};
    e === null ? e = [j] : e.push(j), t++;
  }
  var A = y === t;
  if (A) {
    let j = { instancePath: s, schemaPath: "#/anyOf/2/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [j] : e.push(j), t++;
  } else {
    t = k, e !== null && (k ? e.length = k : e = null);
    let j = t, q = false, I = t;
    ke(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? ke.errors : e.concat(ke.errors), t = e.length);
    var g = I === t;
    if (q = q || g, g) {
      var O = {};
      O.sessionId = true, O.toolCallId = true;
    }
    let x = t;
    qe(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? qe.errors : e.concat(qe.errors), t = e.length);
    var g = x === t;
    if (q = q || g, g && O !== true && (O = O || {}, O.requestId = true), q) t = j, e !== null && (j ? e.length = j : e = null);
    else {
      let M = { instancePath: s, schemaPath: "#/anyOf/2/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
      e === null ? e = [M] : e.push(M), t++;
    }
  }
  if (t === f) if (a && typeof a == "object" && !Array.isArray(a)) {
    let j;
    if (a.mode === void 0 && (j = "mode")) {
      let q = { instancePath: s, schemaPath: "#/anyOf/2/required", keyword: "required", params: { missingProperty: j }, message: "must have required property '" + j + "'" };
      e === null ? e = [q] : e.push(q), t++;
    } else if (O !== true && (O = O || {}, O.mode = true), a.mode !== void 0 && typeof a.mode != "string") {
      let q = { instancePath: s + "/mode", schemaPath: "#/anyOf/2/properties/mode/type", keyword: "type", params: { type: "string" }, message: "must be string" };
      e === null ? e = [q] : e.push(q), t++;
    }
  } else {
    let j = { instancePath: s, schemaPath: "#/anyOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [j] : e.push(j), t++;
  }
  var v = f === t;
  if (n = n || v, v && r !== true && (r = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let j = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [j] : e.push(j), t++, Vt.errors = e, false;
  }
  if (t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let j;
    if (a.message === void 0 && (j = "message")) return Vt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: j }, message: "must have required property '" + j + "'" }], false;
    if (r !== true && (r = r || {}, r.message = true, r._meta = true), a.message !== void 0) {
      let q = t;
      if (typeof a.message != "string") return Vt.errors = [{ instancePath: s + "/message", schemaPath: "#/properties/message/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var h = q === t;
    } else var h = true;
    if (h) if (a._meta !== void 0) {
      let q = a._meta, I = t;
      if (!(q && typeof q == "object" && !Array.isArray(q)) && q !== null) return Vt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Fs.properties._meta.type }, message: "must be object,null" }], false;
      var h = I === t;
    } else var h = true;
  } else return Vt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Vt.errors = e, o.props = r, t === 0;
}
H(Vt, "St"), Vt.evaluated = { dynamicProps: true, dynamicItems: false };
var Ks = Qt;
var Gs = { description: "Request parameters for deleting an existing session from `session/list`.\n\nOnly available if the Agent supports the `session.delete` capability.", type: "object", properties: { sessionId: { description: "The ID of the session to delete.", allOf: [{ $ref: "#/$defs/SessionId" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["sessionId"], "x-side": "agent", "x-method": "session/delete" };
function Qt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Qt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.sessionId === void 0 && (n = "sessionId")) return Qt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.sessionId !== void 0) {
      let d = t;
      if (typeof a.sessionId != "string") return Qt.errors = [{ instancePath: s + "/sessionId", schemaPath: "#/$defs/SessionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) if (a._meta !== void 0) {
      let d = a._meta, r = t;
      if (!(d && typeof d == "object" && !Array.isArray(d)) && d !== null) return Qt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Gs.properties._meta.type }, message: "must be object,null" }], false;
      var i = r === t;
    } else var i = true;
  } else return Qt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Qt.errors = e, t === 0;
}
H(Qt, "Wt"), Qt.evaluated = { props: { sessionId: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Js = Ge;
var Ys = { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Request parameters for forking an existing session.

Creates a new session based on the context of an existing one, allowing
operations like generating summaries without affecting the original session's history.

Only available if the Agent supports the \`session.fork\` capability.`, type: "object", properties: { sessionId: { description: "The ID of the session to fork.", allOf: [{ $ref: "#/$defs/SessionId" }] }, cwd: { description: "The working directory for this session. Must be an absolute path.", allOf: [{ $ref: "#/$defs/AbsolutePath" }] }, additionalDirectories: { description: `Additional workspace roots to activate for this session. Each path must be absolute.

When omitted or empty, no additional roots are activated. When non-empty,
this is the complete resulting additional-root list for the forked
session.`, type: "array", items: { $ref: "#/$defs/AbsolutePath" } }, mcpServers: { description: "List of MCP servers to connect to for this session.", type: "array", items: { $ref: "#/$defs/McpServer" } }, systemPrompt: { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

System-level instructions for the forked session.

Optional. Omitted and \`null\` are equivalent; the Agent may then keep a
system prompt it stored with the source session or use its default
instructions. Clients MUST only send this when the Agent advertises
\`session.systemPrompt\`, and SHOULD send the same value they used for the
source session.`, anyOf: [{ $ref: "#/$defs/SystemPrompt" }, { type: "null" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["sessionId", "cwd"], "x-side": "agent", "x-method": "session/fork" };
var Zs = { description: "HTTP transport configuration for MCP.", type: "object", properties: { name: { description: "Human-readable name identifying this MCP server.", type: "string" }, url: { description: "URL to the MCP server.", type: "string", format: "uri" }, headers: { description: "HTTP headers to set when making requests to the MCP server.", type: "array", items: { $ref: "#/$defs/HttpHeader" } }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["name", "url"] };
var Qs = { description: "An HTTP header to set when making requests to the MCP server.", type: "object", properties: { name: { description: "The name of the HTTP header.", type: "string" }, value: { description: "The value to set for the HTTP header.", type: "string" }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["name", "value"] };
function ce(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ce.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let r;
    if (a.name === void 0 && (r = "name") || a.url === void 0 && (r = "url")) return ce.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: r }, message: "must have required property '" + r + "'" }], false;
    if (a.name !== void 0) {
      let P = t;
      if (typeof a.name != "string") return ce.errors = [{ instancePath: s + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = P === t;
    } else var i = true;
    if (i) {
      if (a.url !== void 0) {
        let c = t;
        if (t === c && t === c && typeof a.url != "string") return ce.errors = [{ instancePath: s + "/url", schemaPath: "#/properties/url/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = c === t;
      } else var i = true;
      if (i) {
        if (a.headers !== void 0) {
          let f = a.headers, k = t;
          if (t === k) if (Array.isArray(f)) {
            var n = true;
            let u = f.length;
            for (let w = 0; w < u; w++) {
              let T = f[w], b = t;
              if (t === t) if (T && typeof T == "object" && !Array.isArray(T)) {
                let _;
                if (T.name === void 0 && (_ = "name") || T.value === void 0 && (_ = "value")) return ce.errors = [{ instancePath: s + "/headers/" + w, schemaPath: "#/$defs/HttpHeader/required", keyword: "required", params: { missingProperty: _ }, message: "must have required property '" + _ + "'" }], false;
                if (T.name !== void 0) {
                  let A = t;
                  if (typeof T.name != "string") return ce.errors = [{ instancePath: s + "/headers/" + w + "/name", schemaPath: "#/$defs/HttpHeader/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
                  var d = A === t;
                } else var d = true;
                if (d) {
                  if (T.value !== void 0) {
                    let O = t;
                    if (typeof T.value != "string") return ce.errors = [{ instancePath: s + "/headers/" + w + "/value", schemaPath: "#/$defs/HttpHeader/properties/value/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
                    var d = O === t;
                  } else var d = true;
                  if (d) if (T._meta !== void 0) {
                    let O = T._meta, g = t;
                    if (!(O && typeof O == "object" && !Array.isArray(O)) && O !== null) return ce.errors = [{ instancePath: s + "/headers/" + w + "/_meta", schemaPath: "#/$defs/HttpHeader/properties/_meta/type", keyword: "type", params: { type: Qs.properties._meta.type }, message: "must be object,null" }], false;
                    var d = g === t;
                  } else var d = true;
                }
              } else return ce.errors = [{ instancePath: s + "/headers/" + w, schemaPath: "#/$defs/HttpHeader/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
              var n = b === t;
              if (!n) break;
            }
          } else return ce.errors = [{ instancePath: s + "/headers", schemaPath: "#/properties/headers/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
          var i = k === t;
        } else var i = true;
        if (i) if (a._meta !== void 0) {
          let f = a._meta, k = t;
          if (!(f && typeof f == "object" && !Array.isArray(f)) && f !== null) return ce.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Zs.properties._meta.type }, message: "must be object,null" }], false;
          var i = k === t;
        } else var i = true;
      }
    }
  } else return ce.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return ce.errors = e, t === 0;
}
H(ce, "ce"), ce.evaluated = { props: { name: true, url: true, headers: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Xs = { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

ACP transport configuration for MCP.

The MCP server is provided by an ACP component and communicates over the ACP channel
using \`mcp/message\`.`, type: "object", properties: { name: { description: "Human-readable name identifying this MCP server.", type: "string" }, serverId: { description: `Unique identifier for this MCP server, generated by the component providing it.

Providers MUST NOT reuse an ID for multiple ACP-transport MCP servers that are visible
on the same ACP connection.`, allOf: [{ $ref: "#/$defs/McpServerAcpId" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["name", "serverId"] };
function vt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = vt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.name === void 0 && (n = "name") || a.serverId === void 0 && (n = "serverId")) return vt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.name !== void 0) {
      let d = t;
      if (typeof a.name != "string") return vt.errors = [{ instancePath: s + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) {
      if (a.serverId !== void 0) {
        let r = t;
        if (typeof a.serverId != "string") return vt.errors = [{ instancePath: s + "/serverId", schemaPath: "#/$defs/McpServerAcpId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = r === t;
      } else var i = true;
      if (i) if (a._meta !== void 0) {
        let r = a._meta, P = t;
        if (!(r && typeof r == "object" && !Array.isArray(r)) && r !== null) return vt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Xs.properties._meta.type }, message: "must be object,null" }], false;
        var i = P === t;
      } else var i = true;
    }
  } else return vt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return vt.errors = e, t === 0;
}
H(vt, "ct"), vt.evaluated = { props: { name: true, serverId: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var er = { description: "Stdio transport configuration for MCP.", type: "object", properties: { name: { description: "Human-readable name identifying this MCP server.", type: "string" }, command: { description: "Absolute path to the MCP server executable.", allOf: [{ $ref: "#/$defs/AbsolutePath" }] }, args: { description: "Command-line arguments to pass to the MCP server.", type: "array", items: { type: "string" } }, env: { description: "Environment variables to set when launching the MCP server.", type: "array", items: { $ref: "#/$defs/EnvVariable" } }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["name", "command"] };
var os = { description: "An environment variable to set when launching a process.", type: "object", properties: { name: { description: "The name of the environment variable.", type: "string" }, value: { description: "The value to set for the environment variable.", type: "string" }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["name", "value"] };
function le(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = le.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let P;
    if (a.name === void 0 && (P = "name") || a.command === void 0 && (P = "command")) return le.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: P }, message: "must have required property '" + P + "'" }], false;
    if (a.name !== void 0) {
      let c = t;
      if (typeof a.name != "string") return le.errors = [{ instancePath: s + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = c === t;
    } else var i = true;
    if (i) {
      if (a.command !== void 0) {
        let f = t;
        if (typeof a.command != "string") return le.errors = [{ instancePath: s + "/command", schemaPath: "#/$defs/AbsolutePath/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = f === t;
      } else var i = true;
      if (i) {
        if (a.args !== void 0) {
          let k = a.args, y = t;
          if (t === y) if (Array.isArray(k)) {
            var n = true;
            let w = k.length;
            for (let T = 0; T < w; T++) {
              let b = t;
              if (typeof k[T] != "string") return le.errors = [{ instancePath: s + "/args/" + T, schemaPath: "#/properties/args/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
              var n = b === t;
              if (!n) break;
            }
          } else return le.errors = [{ instancePath: s + "/args", schemaPath: "#/properties/args/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
          var i = y === t;
        } else var i = true;
        if (i) {
          if (a.env !== void 0) {
            let y = a.env, u = t;
            if (t === u) if (Array.isArray(y)) {
              var d = true;
              let T = y.length;
              for (let b = 0; b < T; b++) {
                let D = y[b], _ = t;
                if (t === t) if (D && typeof D == "object" && !Array.isArray(D)) {
                  let O;
                  if (D.name === void 0 && (O = "name") || D.value === void 0 && (O = "value")) return le.errors = [{ instancePath: s + "/env/" + b, schemaPath: "#/$defs/EnvVariable/required", keyword: "required", params: { missingProperty: O }, message: "must have required property '" + O + "'" }], false;
                  if (D.name !== void 0) {
                    let g = t;
                    if (typeof D.name != "string") return le.errors = [{ instancePath: s + "/env/" + b + "/name", schemaPath: "#/$defs/EnvVariable/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
                    var r = g === t;
                  } else var r = true;
                  if (r) {
                    if (D.value !== void 0) {
                      let v = t;
                      if (typeof D.value != "string") return le.errors = [{ instancePath: s + "/env/" + b + "/value", schemaPath: "#/$defs/EnvVariable/properties/value/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
                      var r = v === t;
                    } else var r = true;
                    if (r) if (D._meta !== void 0) {
                      let v = D._meta, h = t;
                      if (!(v && typeof v == "object" && !Array.isArray(v)) && v !== null) return le.errors = [{ instancePath: s + "/env/" + b + "/_meta", schemaPath: "#/$defs/EnvVariable/properties/_meta/type", keyword: "type", params: { type: os.properties._meta.type }, message: "must be object,null" }], false;
                      var r = h === t;
                    } else var r = true;
                  }
                } else return le.errors = [{ instancePath: s + "/env/" + b, schemaPath: "#/$defs/EnvVariable/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
                var d = _ === t;
                if (!d) break;
              }
            } else return le.errors = [{ instancePath: s + "/env", schemaPath: "#/properties/env/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
            var i = u === t;
          } else var i = true;
          if (i) if (a._meta !== void 0) {
            let y = a._meta, u = t;
            if (!(y && typeof y == "object" && !Array.isArray(y)) && y !== null) return le.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: er.properties._meta.type }, message: "must be object,null" }], false;
            var i = u === t;
          } else var i = true;
        }
      }
    }
  } else return le.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return le.errors = e, t === 0;
}
H(le, "pe"), le.evaluated = { props: { name: true, command: true, args: true, env: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function He(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = He.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (ce(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? ce.errors : e.concat(ce.errors), t = e.length), t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let v;
    if (a.type === void 0 && (v = "type")) {
      let h = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: v }, message: "must have required property '" + v + "'" };
      e === null ? e = [h] : e.push(h), t++;
    } else if (a.type !== void 0) {
      let h = a.type;
      if (typeof h != "string") {
        let j = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [j] : e.push(j), t++;
      }
      if (h !== "http") {
        let j = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/const", keyword: "const", params: { allowedValue: "http" }, message: "must be equal to constant" };
        e === null ? e = [j] : e.push(j), t++;
      }
    }
  } else {
    let v = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [v] : e.push(v), t++;
  }
  var g = d === t;
  if (n = n || g, g) {
    var r = {};
    r.type = true, r.name = true, r.url = true, r.headers = true, r._meta = true;
  }
  let P = t;
  if (vt(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? vt.errors : e.concat(vt.errors), t = e.length), t === P) if (a && typeof a == "object" && !Array.isArray(a)) {
    let v;
    if (a.type === void 0 && (v = "type")) {
      let h = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: v }, message: "must have required property '" + v + "'" };
      e === null ? e = [h] : e.push(h), t++;
    } else if (a.type !== void 0) {
      let h = a.type;
      if (typeof h != "string") {
        let j = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [j] : e.push(j), t++;
      }
      if (h !== "acp") {
        let j = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/const", keyword: "const", params: { allowedValue: "acp" }, message: "must be equal to constant" };
        e === null ? e = [j] : e.push(j), t++;
      }
    }
  } else {
    let v = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [v] : e.push(v), t++;
  }
  var g = P === t;
  n = n || g, g && r !== true && (r = r || {}, r.type = true, r.name = true, r.serverId = true, r._meta = true);
  let c = t;
  if (le(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? le.errors : e.concat(le.errors), t = e.length), t === c) if (a && typeof a == "object" && !Array.isArray(a)) {
    let v;
    if (a.type === void 0 && (v = "type")) {
      let h = { instancePath: s, schemaPath: "#/anyOf/2/required", keyword: "required", params: { missingProperty: v }, message: "must have required property '" + v + "'" };
      e === null ? e = [h] : e.push(h), t++;
    } else if (a.type !== void 0) {
      let h = a.type;
      if (typeof h != "string") {
        let j = { instancePath: s + "/type", schemaPath: "#/anyOf/2/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [j] : e.push(j), t++;
      }
      if (h !== "stdio") {
        let j = { instancePath: s + "/type", schemaPath: "#/anyOf/2/properties/type/const", keyword: "const", params: { allowedValue: "stdio" }, message: "must be equal to constant" };
        e === null ? e = [j] : e.push(j), t++;
      }
    }
  } else {
    let v = { instancePath: s, schemaPath: "#/anyOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [v] : e.push(v), t++;
  }
  var g = c === t;
  n = n || g, g && r !== true && (r = r || {}, r.type = true, r.name = true, r.command = true, r.args = true, r.env = true, r._meta = true);
  let f = t, k = t, y = t, u = t, w = false, T = t;
  if (t === T) if (a && typeof a == "object" && !Array.isArray(a)) {
    let v;
    if (a.type === void 0 && (v = "type")) {
      let h = {};
      e === null ? e = [h] : e.push(h), t++;
    } else if (a.type !== void 0) {
      let h = a.type;
      if (typeof h != "string") {
        let j = {};
        e === null ? e = [j] : e.push(j), t++;
      }
      if (h !== "http") {
        let j = {};
        e === null ? e = [j] : e.push(j), t++;
      }
    }
  } else {
    let v = {};
    e === null ? e = [v] : e.push(v), t++;
  }
  var A = T === t;
  if (w = w || A, A) {
    var b = {};
    b.type = true;
  }
  let D = t;
  if (t === D) if (a && typeof a == "object" && !Array.isArray(a)) {
    let v;
    if (a.type === void 0 && (v = "type")) {
      let h = {};
      e === null ? e = [h] : e.push(h), t++;
    } else if (a.type !== void 0) {
      let h = a.type;
      if (typeof h != "string") {
        let j = {};
        e === null ? e = [j] : e.push(j), t++;
      }
      if (h !== "stdio") {
        let j = {};
        e === null ? e = [j] : e.push(j), t++;
      }
    }
  } else {
    let v = {};
    e === null ? e = [v] : e.push(v), t++;
  }
  var A = D === t;
  w = w || A, A && b !== true && (b = b || {}, b.type = true);
  let _ = t;
  if (t === _) if (a && typeof a == "object" && !Array.isArray(a)) {
    let v;
    if (a.type === void 0 && (v = "type")) {
      let h = {};
      e === null ? e = [h] : e.push(h), t++;
    } else if (a.type !== void 0) {
      let h = a.type;
      if (typeof h != "string") {
        let j = {};
        e === null ? e = [j] : e.push(j), t++;
      }
      if (h !== "acp") {
        let j = {};
        e === null ? e = [j] : e.push(j), t++;
      }
    }
  } else {
    let v = {};
    e === null ? e = [v] : e.push(v), t++;
  }
  var A = _ === t;
  if (w = w || A, A && b !== true && (b = b || {}, b.type = true), w) t = u, e !== null && (u ? e.length = u : e = null);
  else {
    let v = {};
    e === null ? e = [v] : e.push(v), t++;
  }
  var O = y === t;
  if (O) {
    let v = { instancePath: s, schemaPath: "#/anyOf/3/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [v] : e.push(v), t++;
  } else t = k, e !== null && (k ? e.length = k : e = null);
  if (t === f) if (a && typeof a == "object" && !Array.isArray(a)) {
    let v;
    if (a.type === void 0 && (v = "type")) {
      let h = { instancePath: s, schemaPath: "#/anyOf/3/required", keyword: "required", params: { missingProperty: v }, message: "must have required property '" + v + "'" };
      e === null ? e = [h] : e.push(h), t++;
    } else if (a.type !== void 0 && typeof a.type != "string") {
      let h = { instancePath: s + "/type", schemaPath: "#/anyOf/3/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
      e === null ? e = [h] : e.push(h), t++;
    }
  } else {
    let v = { instancePath: s, schemaPath: "#/anyOf/3/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [v] : e.push(v), t++;
  }
  var g = f === t;
  if (n = n || g, g && r !== true && (r = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let v = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [v] : e.push(v), t++, He.errors = e, false;
  }
  return He.errors = e, o.props = r, t === 0;
}
H(He, "Qe"), He.evaluated = { dynamicProps: true, dynamicItems: false };
var tr = { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Client-provided system-level instructions for a session.

Clients MUST only send this when the Agent advertises
\`session.systemPrompt\`. Agents that cannot apply it, for example because of
an unadvertised mode or an unsupported content block type, MUST return an
error instead of creating, resuming, or forking the session.`, type: "object", properties: { mode: { description: "How the Agent combines `content` with its own instructions.\n\nRequired on the wire, so every request states its mode. In Rust,\n[`SystemPrompt::new`] starts it as [`SystemPromptMode::Append`]. Unknown\nvalues parse as [`SystemPromptMode::Other`]; Agents MUST return an error\nfor modes they do not support.", allOf: [{ $ref: "#/$defs/SystemPromptMode" }] }, content: { description: `The system prompt content.

Agents advertising the capability MUST accept [\`ContentBlock::Text\`].
Clients MUST NOT send other content block types until a future
capability allows them, and Agents MUST return an error for content
blocks they do not support, including unknown types preserved as
[\`ContentBlock::Other\`].`, type: "array", items: { $ref: "#/$defs/ContentBlock" } }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["mode", "content"] };
var ar = { description: "Text provided to or from an LLM.", type: "object", properties: { text: { description: "Text payload carried by this content block.", type: "string" }, annotations: { description: "Optional annotations that help clients decide how to display or route this content.", anyOf: [{ $ref: "#/$defs/Annotations" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["text"] };
var Qa = { description: "Optional annotations for the client. The client can use annotations to inform how objects are used or displayed", type: "object", properties: { audience: { description: "Intended recipients for this content, such as the user or assistant.", type: ["array", "null"], items: { $ref: "#/$defs/Role" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, lastModified: { description: `Timestamp indicating when the underlying resource was last modified.

Must be an RFC 3339 formatted string (e.g., "2025-01-12T15:00:58Z").`, type: ["string", "null"], format: "date-time", "x-deserialize-default-on-error": true }, priority: { description: "Relative importance of this content when clients choose what to surface.", type: ["number", "null"], format: "double", minimum: 0, maximum: 1, "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
function ee(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ee.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.audience !== void 0) {
      let r = a.audience, P = t;
      if (!Array.isArray(r) && r !== null) return ee.errors = [{ instancePath: s + "/audience", schemaPath: "#/properties/audience/type", keyword: "type", params: { type: Qa.properties.audience.type }, message: "must be array,null" }], false;
      if (t === P && Array.isArray(r)) {
        var i = true;
        let f = r.length;
        for (let k = 0; k < f; k++) {
          let y = r[k], u = t, w = t, T = false, b = t;
          if (typeof y != "string") {
            let O = { instancePath: s + "/audience/" + k, schemaPath: "#/$defs/Role/anyOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [O] : e.push(O), t++;
          }
          if (y !== "assistant") {
            let O = { instancePath: s + "/audience/" + k, schemaPath: "#/$defs/Role/anyOf/0/const", keyword: "const", params: { allowedValue: "assistant" }, message: "must be equal to constant" };
            e === null ? e = [O] : e.push(O), t++;
          }
          var n = b === t;
          T = T || n;
          let D = t;
          if (typeof y != "string") {
            let O = { instancePath: s + "/audience/" + k, schemaPath: "#/$defs/Role/anyOf/1/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [O] : e.push(O), t++;
          }
          if (y !== "user") {
            let O = { instancePath: s + "/audience/" + k, schemaPath: "#/$defs/Role/anyOf/1/const", keyword: "const", params: { allowedValue: "user" }, message: "must be equal to constant" };
            e === null ? e = [O] : e.push(O), t++;
          }
          var n = D === t;
          T = T || n;
          let _ = t;
          if (typeof y != "string") {
            let O = { instancePath: s + "/audience/" + k, schemaPath: "#/$defs/Role/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [O] : e.push(O), t++;
          }
          var n = _ === t;
          if (T = T || n, T) t = w, e !== null && (w ? e.length = w : e = null);
          else {
            let O = { instancePath: s + "/audience/" + k, schemaPath: "#/$defs/Role/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            return e === null ? e = [O] : e.push(O), t++, ee.errors = e, false;
          }
          var i = u === t;
          if (!i) break;
        }
      }
      var d = P === t;
    } else var d = true;
    if (d) {
      if (a.lastModified !== void 0) {
        let P = a.lastModified, c = t;
        if (typeof P != "string" && P !== null) return ee.errors = [{ instancePath: s + "/lastModified", schemaPath: "#/properties/lastModified/type", keyword: "type", params: { type: Qa.properties.lastModified.type }, message: "must be string,null" }], false;
        var d = c === t;
      } else var d = true;
      if (d) {
        if (a.priority !== void 0) {
          let c = a.priority, f = t;
          if (typeof c != "number" && c !== null) return ee.errors = [{ instancePath: s + "/priority", schemaPath: "#/properties/priority/type", keyword: "type", params: { type: Qa.properties.priority.type }, message: "must be number,null" }], false;
          if (t === f && typeof c == "number") {
            if (c > 1 || isNaN(c)) return ee.errors = [{ instancePath: s + "/priority", schemaPath: "#/properties/priority/maximum", keyword: "maximum", params: { comparison: "<=", limit: 1 }, message: "must be <= 1" }], false;
            if (c < 0 || isNaN(c)) return ee.errors = [{ instancePath: s + "/priority", schemaPath: "#/properties/priority/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }], false;
          }
          var d = f === t;
        } else var d = true;
        if (d) if (a._meta !== void 0) {
          let c = a._meta, f = t;
          if (!(c && typeof c == "object" && !Array.isArray(c)) && c !== null) return ee.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Qa.properties._meta.type }, message: "must be object,null" }], false;
          var d = f === t;
        } else var d = true;
      }
    }
  } else return ee.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return ee.errors = e, t === 0;
}
H(ee, "te"), ee.evaluated = { props: { audience: true, lastModified: true, priority: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function Ne(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Ne.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let r;
    if (a.text === void 0 && (r = "text")) return Ne.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: r }, message: "must have required property '" + r + "'" }], false;
    if (a.text !== void 0) {
      let P = t;
      if (typeof a.text != "string") return Ne.errors = [{ instancePath: s + "/text", schemaPath: "#/properties/text/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = P === t;
    } else var i = true;
    if (i) {
      if (a.annotations !== void 0) {
        let c = a.annotations, f = t, k = t, y = false, u = t;
        ee(c, { instancePath: s + "/annotations", parentData: a, parentDataProperty: "annotations", rootData: $, dynamicAnchors: U }) || (e = e === null ? ee.errors : e.concat(ee.errors), t = e.length);
        var d = u === t;
        if (y = y || d, d) {
          var n = {};
          n.audience = true, n.lastModified = true, n.priority = true, n._meta = true;
        }
        let w = t;
        if (c !== null) {
          let b = { instancePath: s + "/annotations", schemaPath: "#/properties/annotations/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
          e === null ? e = [b] : e.push(b), t++;
        }
        var d = w === t;
        if (y = y || d, y) t = k, e !== null && (k ? e.length = k : e = null);
        else {
          let b = { instancePath: s + "/annotations", schemaPath: "#/properties/annotations/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
          return e === null ? e = [b] : e.push(b), t++, Ne.errors = e, false;
        }
        var i = f === t;
      } else var i = true;
      if (i) if (a._meta !== void 0) {
        let c = a._meta, f = t;
        if (!(c && typeof c == "object" && !Array.isArray(c)) && c !== null) return Ne.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: ar.properties._meta.type }, message: "must be object,null" }], false;
        var i = f === t;
      } else var i = true;
    }
  } else return Ne.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Ne.errors = e, t === 0;
}
H(Ne, "Me"), Ne.evaluated = { props: { text: true, annotations: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var ps = { description: "An image provided to or from an LLM.", type: "object", properties: { data: { description: "Base64-encoded media payload.", type: "string", contentEncoding: "base64" }, mimeType: { description: "MIME type describing the encoded media payload.", allOf: [{ $ref: "#/$defs/MediaType" }] }, uri: { description: "URI associated with this resource or media payload.", type: ["string", "null"], format: "uri", "x-deserialize-default-on-error": true }, annotations: { description: "Optional annotations that help clients decide how to display or route this content.", anyOf: [{ $ref: "#/$defs/Annotations" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["data", "mimeType"] };
function we(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = we.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let r;
    if (a.data === void 0 && (r = "data") || a.mimeType === void 0 && (r = "mimeType")) return we.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: r }, message: "must have required property '" + r + "'" }], false;
    if (a.data !== void 0) {
      let P = t;
      if (typeof a.data != "string") return we.errors = [{ instancePath: s + "/data", schemaPath: "#/properties/data/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = P === t;
    } else var i = true;
    if (i) {
      if (a.mimeType !== void 0) {
        let c = t;
        if (typeof a.mimeType != "string") return we.errors = [{ instancePath: s + "/mimeType", schemaPath: "#/$defs/MediaType/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = c === t;
      } else var i = true;
      if (i) {
        if (a.uri !== void 0) {
          let f = a.uri, k = t;
          if (typeof f != "string" && f !== null) return we.errors = [{ instancePath: s + "/uri", schemaPath: "#/properties/uri/type", keyword: "type", params: { type: ps.properties.uri.type }, message: "must be string,null" }], false;
          var i = k === t;
        } else var i = true;
        if (i) {
          if (a.annotations !== void 0) {
            let k = a.annotations, y = t, u = t, w = false, T = t;
            ee(k, { instancePath: s + "/annotations", parentData: a, parentDataProperty: "annotations", rootData: $, dynamicAnchors: U }) || (e = e === null ? ee.errors : e.concat(ee.errors), t = e.length);
            var d = T === t;
            if (w = w || d, d) {
              var n = {};
              n.audience = true, n.lastModified = true, n.priority = true, n._meta = true;
            }
            let b = t;
            if (k !== null) {
              let _ = { instancePath: s + "/annotations", schemaPath: "#/properties/annotations/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
              e === null ? e = [_] : e.push(_), t++;
            }
            var d = b === t;
            if (w = w || d, w) t = u, e !== null && (u ? e.length = u : e = null);
            else {
              let _ = { instancePath: s + "/annotations", schemaPath: "#/properties/annotations/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
              return e === null ? e = [_] : e.push(_), t++, we.errors = e, false;
            }
            var i = y === t;
          } else var i = true;
          if (i) if (a._meta !== void 0) {
            let k = a._meta, y = t;
            if (!(k && typeof k == "object" && !Array.isArray(k)) && k !== null) return we.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: ps.properties._meta.type }, message: "must be object,null" }], false;
            var i = y === t;
          } else var i = true;
        }
      }
    }
  } else return we.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return we.errors = e, t === 0;
}
H(we, "be"), we.evaluated = { props: { data: true, mimeType: true, uri: true, annotations: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var sr = { description: "Audio provided to or from an LLM.", type: "object", properties: { data: { description: "Base64-encoded media payload.", type: "string", contentEncoding: "base64" }, mimeType: { description: "MIME type describing the encoded media payload.", allOf: [{ $ref: "#/$defs/MediaType" }] }, annotations: { description: "Optional annotations that help clients decide how to display or route this content.", anyOf: [{ $ref: "#/$defs/Annotations" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["data", "mimeType"] };
function Ie(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Ie.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let r;
    if (a.data === void 0 && (r = "data") || a.mimeType === void 0 && (r = "mimeType")) return Ie.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: r }, message: "must have required property '" + r + "'" }], false;
    if (a.data !== void 0) {
      let P = t;
      if (typeof a.data != "string") return Ie.errors = [{ instancePath: s + "/data", schemaPath: "#/properties/data/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = P === t;
    } else var i = true;
    if (i) {
      if (a.mimeType !== void 0) {
        let c = t;
        if (typeof a.mimeType != "string") return Ie.errors = [{ instancePath: s + "/mimeType", schemaPath: "#/$defs/MediaType/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = c === t;
      } else var i = true;
      if (i) {
        if (a.annotations !== void 0) {
          let f = a.annotations, k = t, y = t, u = false, w = t;
          ee(f, { instancePath: s + "/annotations", parentData: a, parentDataProperty: "annotations", rootData: $, dynamicAnchors: U }) || (e = e === null ? ee.errors : e.concat(ee.errors), t = e.length);
          var d = w === t;
          if (u = u || d, d) {
            var n = {};
            n.audience = true, n.lastModified = true, n.priority = true, n._meta = true;
          }
          let T = t;
          if (f !== null) {
            let D = { instancePath: s + "/annotations", schemaPath: "#/properties/annotations/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
            e === null ? e = [D] : e.push(D), t++;
          }
          var d = T === t;
          if (u = u || d, u) t = y, e !== null && (y ? e.length = y : e = null);
          else {
            let D = { instancePath: s + "/annotations", schemaPath: "#/properties/annotations/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            return e === null ? e = [D] : e.push(D), t++, Ie.errors = e, false;
          }
          var i = k === t;
        } else var i = true;
        if (i) if (a._meta !== void 0) {
          let f = a._meta, k = t;
          if (!(f && typeof f == "object" && !Array.isArray(f)) && f !== null) return Ie.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: sr.properties._meta.type }, message: "must be object,null" }], false;
          var i = k === t;
        } else var i = true;
      }
    }
  } else return Ie.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Ie.errors = e, t === 0;
}
H(Ie, "Ae"), Ie.evaluated = { props: { data: true, mimeType: true, annotations: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Ba = { description: "A resource that the server is capable of reading, included in a prompt or tool call result.", type: "object", properties: { name: { description: "Human-readable name shown for this protocol object.", type: "string" }, uri: { description: "URI associated with this resource or media payload.", type: "string", format: "uri" }, title: { description: "Optional display title for end-user UI.", type: ["string", "null"], "x-deserialize-default-on-error": true }, description: { description: "Optional human-readable details shown with this protocol object.", type: ["string", "null"], "x-deserialize-default-on-error": true }, icons: { description: "Optional set of sized icons that the client can display in a user interface.", type: ["array", "null"], items: { $ref: "#/$defs/Icon" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, mimeType: { description: "MIME type describing the encoded media payload.", anyOf: [{ $ref: "#/$defs/MediaType" }, { type: "null" }], "x-deserialize-default-on-error": true }, size: { description: "Optional size of the linked resource in bytes, if known.", type: ["integer", "null"], format: "int64", "x-deserialize-default-on-error": true }, annotations: { description: "Optional annotations that help clients decide how to display or route this content.", anyOf: [{ $ref: "#/$defs/Annotations" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["name", "uri"] };
var rr = { description: "An optionally-sized icon that can be displayed in a user interface.", type: "object", properties: { src: { description: "A standard URI pointing to an icon resource.", type: "string", format: "uri" }, mimeType: { description: "Optional MIME type override if the source MIME type is missing or generic.", anyOf: [{ $ref: "#/$defs/MediaType" }, { type: "null" }], "x-deserialize-default-on-error": true }, sizes: { description: 'Optional array of strings that specify sizes at which the icon can be used.\nEach string should be in `WxH` format (e.g., `"48x48"`, `"96x96"`) or\n`"any"` for scalable formats like SVG.\n\nIf not provided, the client should assume that the icon can be used at any size.', type: ["array", "null"], items: { type: "string" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, theme: { description: "Optional theme this icon is designed for.", anyOf: [{ $ref: "#/$defs/IconTheme" }, { type: "null" }], "x-deserialize-default-on-error": true } }, required: ["src"] };
function We(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = We.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let c;
    if (a.src === void 0 && (c = "src")) return We.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: c }, message: "must have required property '" + c + "'" }], false;
    if (a.src !== void 0) {
      let f = t;
      if (t === f && t === f && typeof a.src != "string") return We.errors = [{ instancePath: s + "/src", schemaPath: "#/properties/src/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = f === t;
    } else var i = true;
    if (i) {
      if (a.mimeType !== void 0) {
        let k = a.mimeType, y = t, u = t, w = false, T = t;
        if (typeof k != "string") {
          let _ = { instancePath: s + "/mimeType", schemaPath: "#/$defs/MediaType/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [_] : e.push(_), t++;
        }
        var n = T === t;
        w = w || n;
        let b = t;
        if (k !== null) {
          let _ = { instancePath: s + "/mimeType", schemaPath: "#/properties/mimeType/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
          e === null ? e = [_] : e.push(_), t++;
        }
        var n = b === t;
        if (w = w || n, w) t = u, e !== null && (u ? e.length = u : e = null);
        else {
          let _ = { instancePath: s + "/mimeType", schemaPath: "#/properties/mimeType/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
          return e === null ? e = [_] : e.push(_), t++, We.errors = e, false;
        }
        var i = y === t;
      } else var i = true;
      if (i) {
        if (a.sizes !== void 0) {
          let y = a.sizes, u = t;
          if (!Array.isArray(y) && y !== null) return We.errors = [{ instancePath: s + "/sizes", schemaPath: "#/properties/sizes/type", keyword: "type", params: { type: rr.properties.sizes.type }, message: "must be array,null" }], false;
          if (t === u && Array.isArray(y)) {
            var d = true;
            let T = y.length;
            for (let b = 0; b < T; b++) {
              let D = t;
              if (typeof y[b] != "string") return We.errors = [{ instancePath: s + "/sizes/" + b, schemaPath: "#/properties/sizes/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
              var d = D === t;
              if (!d) break;
            }
          }
          var i = u === t;
        } else var i = true;
        if (i) if (a.theme !== void 0) {
          let y = a.theme, u = t, w = t, T = false, b = t, D = t, _ = false, A = t;
          if (typeof y != "string") {
            let j = { instancePath: s + "/theme", schemaPath: "#/$defs/IconTheme/anyOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [j] : e.push(j), t++;
          }
          if (y !== "light") {
            let j = { instancePath: s + "/theme", schemaPath: "#/$defs/IconTheme/anyOf/0/const", keyword: "const", params: { allowedValue: "light" }, message: "must be equal to constant" };
            e === null ? e = [j] : e.push(j), t++;
          }
          var r = A === t;
          _ = _ || r;
          let O = t;
          if (typeof y != "string") {
            let j = { instancePath: s + "/theme", schemaPath: "#/$defs/IconTheme/anyOf/1/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [j] : e.push(j), t++;
          }
          if (y !== "dark") {
            let j = { instancePath: s + "/theme", schemaPath: "#/$defs/IconTheme/anyOf/1/const", keyword: "const", params: { allowedValue: "dark" }, message: "must be equal to constant" };
            e === null ? e = [j] : e.push(j), t++;
          }
          var r = O === t;
          _ = _ || r;
          let g = t;
          if (typeof y != "string") {
            let j = { instancePath: s + "/theme", schemaPath: "#/$defs/IconTheme/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [j] : e.push(j), t++;
          }
          var r = g === t;
          if (_ = _ || r, _) t = D, e !== null && (D ? e.length = D : e = null);
          else {
            let j = { instancePath: s + "/theme", schemaPath: "#/$defs/IconTheme/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            e === null ? e = [j] : e.push(j), t++;
          }
          var P = b === t;
          T = T || P;
          let v = t;
          if (y !== null) {
            let j = { instancePath: s + "/theme", schemaPath: "#/properties/theme/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
            e === null ? e = [j] : e.push(j), t++;
          }
          var P = v === t;
          if (T = T || P, T) t = w, e !== null && (w ? e.length = w : e = null);
          else {
            let j = { instancePath: s + "/theme", schemaPath: "#/properties/theme/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            return e === null ? e = [j] : e.push(j), t++, We.errors = e, false;
          }
          var i = u === t;
        } else var i = true;
      }
    }
  } else return We.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return We.errors = e, t === 0;
}
H(We, "Be"), We.evaluated = { props: { src: true, mimeType: true, sizes: true, theme: true }, dynamicProps: false, dynamicItems: false };
function pe(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = pe.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let c;
    if (a.name === void 0 && (c = "name") || a.uri === void 0 && (c = "uri")) return pe.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: c }, message: "must have required property '" + c + "'" }], false;
    if (a.name !== void 0) {
      let f = t;
      if (typeof a.name != "string") return pe.errors = [{ instancePath: s + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = f === t;
    } else var i = true;
    if (i) {
      if (a.uri !== void 0) {
        let k = t;
        if (t === k && t === k && typeof a.uri != "string") return pe.errors = [{ instancePath: s + "/uri", schemaPath: "#/properties/uri/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = k === t;
      } else var i = true;
      if (i) {
        if (a.title !== void 0) {
          let y = a.title, u = t;
          if (typeof y != "string" && y !== null) return pe.errors = [{ instancePath: s + "/title", schemaPath: "#/properties/title/type", keyword: "type", params: { type: Ba.properties.title.type }, message: "must be string,null" }], false;
          var i = u === t;
        } else var i = true;
        if (i) {
          if (a.description !== void 0) {
            let u = a.description, w = t;
            if (typeof u != "string" && u !== null) return pe.errors = [{ instancePath: s + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: Ba.properties.description.type }, message: "must be string,null" }], false;
            var i = w === t;
          } else var i = true;
          if (i) {
            if (a.icons !== void 0) {
              let w = a.icons, T = t;
              if (!Array.isArray(w) && w !== null) return pe.errors = [{ instancePath: s + "/icons", schemaPath: "#/properties/icons/type", keyword: "type", params: { type: Ba.properties.icons.type }, message: "must be array,null" }], false;
              if (t === T && Array.isArray(w)) {
                var n = true;
                let D = w.length;
                for (let _ = 0; _ < D; _++) {
                  let A = t;
                  We(w[_], { instancePath: s + "/icons/" + _, parentData: w, parentDataProperty: _, rootData: $, dynamicAnchors: U }) || (e = e === null ? We.errors : e.concat(We.errors), t = e.length);
                  var n = A === t;
                  if (!n) break;
                }
              }
              var i = T === t;
            } else var i = true;
            if (i) {
              if (a.mimeType !== void 0) {
                let T = a.mimeType, b = t, D = t, _ = false, A = t;
                if (typeof T != "string") {
                  let v = { instancePath: s + "/mimeType", schemaPath: "#/$defs/MediaType/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                  e === null ? e = [v] : e.push(v), t++;
                }
                var d = A === t;
                _ = _ || d;
                let O = t;
                if (T !== null) {
                  let v = { instancePath: s + "/mimeType", schemaPath: "#/properties/mimeType/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                  e === null ? e = [v] : e.push(v), t++;
                }
                var d = O === t;
                if (_ = _ || d, _) t = D, e !== null && (D ? e.length = D : e = null);
                else {
                  let v = { instancePath: s + "/mimeType", schemaPath: "#/properties/mimeType/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                  return e === null ? e = [v] : e.push(v), t++, pe.errors = e, false;
                }
                var i = b === t;
              } else var i = true;
              if (i) {
                if (a.size !== void 0) {
                  let b = a.size, D = t;
                  if (!(typeof b == "number" && !(b % 1) && !isNaN(b)) && b !== null) return pe.errors = [{ instancePath: s + "/size", schemaPath: "#/properties/size/type", keyword: "type", params: { type: Ba.properties.size.type }, message: "must be integer,null" }], false;
                  var i = D === t;
                } else var i = true;
                if (i) {
                  if (a.annotations !== void 0) {
                    let D = a.annotations, _ = t, A = t, O = false, g = t;
                    ee(D, { instancePath: s + "/annotations", parentData: a, parentDataProperty: "annotations", rootData: $, dynamicAnchors: U }) || (e = e === null ? ee.errors : e.concat(ee.errors), t = e.length);
                    var P = g === t;
                    if (O = O || P, P) {
                      var r = {};
                      r.audience = true, r.lastModified = true, r.priority = true, r._meta = true;
                    }
                    let v = t;
                    if (D !== null) {
                      let j = { instancePath: s + "/annotations", schemaPath: "#/properties/annotations/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                      e === null ? e = [j] : e.push(j), t++;
                    }
                    var P = v === t;
                    if (O = O || P, O) t = A, e !== null && (A ? e.length = A : e = null);
                    else {
                      let j = { instancePath: s + "/annotations", schemaPath: "#/properties/annotations/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                      return e === null ? e = [j] : e.push(j), t++, pe.errors = e, false;
                    }
                    var i = _ === t;
                  } else var i = true;
                  if (i) if (a._meta !== void 0) {
                    let D = a._meta, _ = t;
                    if (!(D && typeof D == "object" && !Array.isArray(D)) && D !== null) return pe.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Ba.properties._meta.type }, message: "must be object,null" }], false;
                    var i = _ === t;
                  } else var i = true;
                }
              }
            }
          }
        }
      }
    }
  } else return pe.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return pe.errors = e, t === 0;
}
H(pe, "le"), pe.evaluated = { props: { name: true, uri: true, title: true, description: true, icons: true, mimeType: true, size: true, annotations: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var ir = { description: "The contents of a resource, embedded into a prompt or tool call result.", type: "object", properties: { resource: { description: "Embedded resource payload, either text or binary data.", allOf: [{ $ref: "#/$defs/EmbeddedResourceResource" }] }, annotations: { description: "Optional annotations that help clients decide how to display or route this content.", anyOf: [{ $ref: "#/$defs/Annotations" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["resource"] };
var nr = { description: "Text-based resource contents.", type: "object", properties: { text: { description: "Text payload carried by this content block.", type: "string" }, uri: { description: "URI associated with this resource or media payload.", type: "string", format: "uri" }, mimeType: { description: "MIME type describing the encoded media payload.", anyOf: [{ $ref: "#/$defs/MediaType" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["text", "uri"] };
function it(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = it.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let d;
    if (a.text === void 0 && (d = "text") || a.uri === void 0 && (d = "uri")) return it.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], false;
    if (a.text !== void 0) {
      let r = t;
      if (typeof a.text != "string") return it.errors = [{ instancePath: s + "/text", schemaPath: "#/properties/text/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = r === t;
    } else var i = true;
    if (i) {
      if (a.uri !== void 0) {
        let P = t;
        if (t === P && t === P && typeof a.uri != "string") return it.errors = [{ instancePath: s + "/uri", schemaPath: "#/properties/uri/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = P === t;
      } else var i = true;
      if (i) {
        if (a.mimeType !== void 0) {
          let c = a.mimeType, f = t, k = t, y = false, u = t;
          if (typeof c != "string") {
            let b = { instancePath: s + "/mimeType", schemaPath: "#/$defs/MediaType/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [b] : e.push(b), t++;
          }
          var n = u === t;
          y = y || n;
          let w = t;
          if (c !== null) {
            let b = { instancePath: s + "/mimeType", schemaPath: "#/properties/mimeType/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
            e === null ? e = [b] : e.push(b), t++;
          }
          var n = w === t;
          if (y = y || n, y) t = k, e !== null && (k ? e.length = k : e = null);
          else {
            let b = { instancePath: s + "/mimeType", schemaPath: "#/properties/mimeType/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            return e === null ? e = [b] : e.push(b), t++, it.errors = e, false;
          }
          var i = f === t;
        } else var i = true;
        if (i) if (a._meta !== void 0) {
          let c = a._meta, f = t;
          if (!(c && typeof c == "object" && !Array.isArray(c)) && c !== null) return it.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: nr.properties._meta.type }, message: "must be object,null" }], false;
          var i = f === t;
        } else var i = true;
      }
    }
  } else return it.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return it.errors = e, t === 0;
}
H(it, "tt"), it.evaluated = { props: { text: true, uri: true, mimeType: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var or = { description: "Binary resource contents.", type: "object", properties: { blob: { description: "Base64-encoded bytes for a binary resource payload.", type: "string", contentEncoding: "base64" }, uri: { description: "URI associated with this resource or media payload.", type: "string", format: "uri" }, mimeType: { description: "MIME type describing the encoded media payload.", anyOf: [{ $ref: "#/$defs/MediaType" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["blob", "uri"] };
function nt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = nt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let d;
    if (a.blob === void 0 && (d = "blob") || a.uri === void 0 && (d = "uri")) return nt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], false;
    if (a.blob !== void 0) {
      let r = t;
      if (typeof a.blob != "string") return nt.errors = [{ instancePath: s + "/blob", schemaPath: "#/properties/blob/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = r === t;
    } else var i = true;
    if (i) {
      if (a.uri !== void 0) {
        let P = t;
        if (t === P && t === P && typeof a.uri != "string") return nt.errors = [{ instancePath: s + "/uri", schemaPath: "#/properties/uri/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = P === t;
      } else var i = true;
      if (i) {
        if (a.mimeType !== void 0) {
          let c = a.mimeType, f = t, k = t, y = false, u = t;
          if (typeof c != "string") {
            let b = { instancePath: s + "/mimeType", schemaPath: "#/$defs/MediaType/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [b] : e.push(b), t++;
          }
          var n = u === t;
          y = y || n;
          let w = t;
          if (c !== null) {
            let b = { instancePath: s + "/mimeType", schemaPath: "#/properties/mimeType/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
            e === null ? e = [b] : e.push(b), t++;
          }
          var n = w === t;
          if (y = y || n, y) t = k, e !== null && (k ? e.length = k : e = null);
          else {
            let b = { instancePath: s + "/mimeType", schemaPath: "#/properties/mimeType/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            return e === null ? e = [b] : e.push(b), t++, nt.errors = e, false;
          }
          var i = f === t;
        } else var i = true;
        if (i) if (a._meta !== void 0) {
          let c = a._meta, f = t;
          if (!(c && typeof c == "object" && !Array.isArray(c)) && c !== null) return nt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: or.properties._meta.type }, message: "must be object,null" }], false;
          var i = f === t;
        } else var i = true;
      }
    }
  } else return nt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return nt.errors = e, t === 0;
}
H(nt, "st"), nt.evaluated = { props: { blob: true, uri: true, mimeType: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function ma(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ma.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  it(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? it.errors : e.concat(it.errors), t = e.length);
  var c = d === t;
  if (n = n || c, c) {
    var r = {};
    r.text = true, r.uri = true, r.mimeType = true, r._meta = true;
  }
  let P = t;
  nt(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? nt.errors : e.concat(nt.errors), t = e.length);
  var c = P === t;
  if (n = n || c, c && r !== true && (r = r || {}, r.blob = true, r.uri = true, r.mimeType = true, r._meta = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let f = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [f] : e.push(f), t++, ma.errors = e, false;
  }
  return ma.errors = e, o.props = r, t === 0;
}
H(ma, "as"), ma.evaluated = { dynamicProps: true, dynamicItems: false };
function Ke(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Ke.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let r;
    if (a.resource === void 0 && (r = "resource")) return Ke.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: r }, message: "must have required property '" + r + "'" }], false;
    if (a.resource !== void 0) {
      let P = t;
      ma(a.resource, { instancePath: s + "/resource", parentData: a, parentDataProperty: "resource", rootData: $, dynamicAnchors: U }) || (e = e === null ? ma.errors : e.concat(ma.errors), t = e.length);
      var i = P === t;
    } else var i = true;
    if (i) {
      if (a.annotations !== void 0) {
        let c = a.annotations, f = t, k = t, y = false, u = t;
        ee(c, { instancePath: s + "/annotations", parentData: a, parentDataProperty: "annotations", rootData: $, dynamicAnchors: U }) || (e = e === null ? ee.errors : e.concat(ee.errors), t = e.length);
        var d = u === t;
        if (y = y || d, d) {
          var n = {};
          n.audience = true, n.lastModified = true, n.priority = true, n._meta = true;
        }
        let w = t;
        if (c !== null) {
          let b = { instancePath: s + "/annotations", schemaPath: "#/properties/annotations/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
          e === null ? e = [b] : e.push(b), t++;
        }
        var d = w === t;
        if (y = y || d, y) t = k, e !== null && (k ? e.length = k : e = null);
        else {
          let b = { instancePath: s + "/annotations", schemaPath: "#/properties/annotations/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
          return e === null ? e = [b] : e.push(b), t++, Ke.errors = e, false;
        }
        var i = f === t;
      } else var i = true;
      if (i) if (a._meta !== void 0) {
        let c = a._meta, f = t;
        if (!(c && typeof c == "object" && !Array.isArray(c)) && c !== null) return Ke.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: ir.properties._meta.type }, message: "must be object,null" }], false;
        var i = f === t;
      } else var i = true;
    }
  } else return Ke.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Ke.errors = e, t === 0;
}
H(Ke, "He"), Ke.evaluated = { props: { resource: true, annotations: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function Z(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Z.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (Ne(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Ne.errors : e.concat(Ne.errors), t = e.length), t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: I }, message: "must have required property '" + I + "'" };
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0) {
      let x = a.type;
      if (typeof x != "string") {
        let M = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [M] : e.push(M), t++;
      }
      if (x !== "text") {
        let M = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/const", keyword: "const", params: { allowedValue: "text" }, message: "must be equal to constant" };
        e === null ? e = [M] : e.push(M), t++;
      }
    }
  } else {
    let I = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [I] : e.push(I), t++;
  }
  var q = d === t;
  if (n = n || q, q) {
    var r = {};
    r.type = true, r.text = true, r.annotations = true, r._meta = true;
  }
  let P = t;
  if (we(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? we.errors : e.concat(we.errors), t = e.length), t === P) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: I }, message: "must have required property '" + I + "'" };
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0) {
      let x = a.type;
      if (typeof x != "string") {
        let M = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [M] : e.push(M), t++;
      }
      if (x !== "image") {
        let M = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/const", keyword: "const", params: { allowedValue: "image" }, message: "must be equal to constant" };
        e === null ? e = [M] : e.push(M), t++;
      }
    }
  } else {
    let I = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [I] : e.push(I), t++;
  }
  var q = P === t;
  n = n || q, q && r !== true && (r = r || {}, r.type = true, r.data = true, r.mimeType = true, r.uri = true, r.annotations = true, r._meta = true);
  let c = t;
  if (Ie(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Ie.errors : e.concat(Ie.errors), t = e.length), t === c) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = { instancePath: s, schemaPath: "#/anyOf/2/required", keyword: "required", params: { missingProperty: I }, message: "must have required property '" + I + "'" };
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0) {
      let x = a.type;
      if (typeof x != "string") {
        let M = { instancePath: s + "/type", schemaPath: "#/anyOf/2/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [M] : e.push(M), t++;
      }
      if (x !== "audio") {
        let M = { instancePath: s + "/type", schemaPath: "#/anyOf/2/properties/type/const", keyword: "const", params: { allowedValue: "audio" }, message: "must be equal to constant" };
        e === null ? e = [M] : e.push(M), t++;
      }
    }
  } else {
    let I = { instancePath: s, schemaPath: "#/anyOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [I] : e.push(I), t++;
  }
  var q = c === t;
  n = n || q, q && r !== true && (r = r || {}, r.type = true, r.data = true, r.mimeType = true, r.annotations = true, r._meta = true);
  let f = t;
  if (pe(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? pe.errors : e.concat(pe.errors), t = e.length), t === f) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = { instancePath: s, schemaPath: "#/anyOf/3/required", keyword: "required", params: { missingProperty: I }, message: "must have required property '" + I + "'" };
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0) {
      let x = a.type;
      if (typeof x != "string") {
        let M = { instancePath: s + "/type", schemaPath: "#/anyOf/3/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [M] : e.push(M), t++;
      }
      if (x !== "resource_link") {
        let M = { instancePath: s + "/type", schemaPath: "#/anyOf/3/properties/type/const", keyword: "const", params: { allowedValue: "resource_link" }, message: "must be equal to constant" };
        e === null ? e = [M] : e.push(M), t++;
      }
    }
  } else {
    let I = { instancePath: s, schemaPath: "#/anyOf/3/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [I] : e.push(I), t++;
  }
  var q = f === t;
  n = n || q, q && r !== true && (r = r || {}, r.type = true, r.name = true, r.uri = true, r.title = true, r.description = true, r.icons = true, r.mimeType = true, r.size = true, r.annotations = true, r._meta = true);
  let k = t;
  if (Ke(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Ke.errors : e.concat(Ke.errors), t = e.length), t === k) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = { instancePath: s, schemaPath: "#/anyOf/4/required", keyword: "required", params: { missingProperty: I }, message: "must have required property '" + I + "'" };
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0) {
      let x = a.type;
      if (typeof x != "string") {
        let M = { instancePath: s + "/type", schemaPath: "#/anyOf/4/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [M] : e.push(M), t++;
      }
      if (x !== "resource") {
        let M = { instancePath: s + "/type", schemaPath: "#/anyOf/4/properties/type/const", keyword: "const", params: { allowedValue: "resource" }, message: "must be equal to constant" };
        e === null ? e = [M] : e.push(M), t++;
      }
    }
  } else {
    let I = { instancePath: s, schemaPath: "#/anyOf/4/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [I] : e.push(I), t++;
  }
  var q = k === t;
  n = n || q, q && r !== true && (r = r || {}, r.type = true, r.resource = true, r.annotations = true, r._meta = true);
  let y = t, u = t, w = t, T = t, b = false, D = t;
  if (t === D) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = {};
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0) {
      let x = a.type;
      if (typeof x != "string") {
        let M = {};
        e === null ? e = [M] : e.push(M), t++;
      }
      if (x !== "text") {
        let M = {};
        e === null ? e = [M] : e.push(M), t++;
      }
    }
  } else {
    let I = {};
    e === null ? e = [I] : e.push(I), t++;
  }
  var h = D === t;
  if (b = b || h, h) {
    var _ = {};
    _.type = true;
  }
  let A = t;
  if (t === A) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = {};
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0) {
      let x = a.type;
      if (typeof x != "string") {
        let M = {};
        e === null ? e = [M] : e.push(M), t++;
      }
      if (x !== "image") {
        let M = {};
        e === null ? e = [M] : e.push(M), t++;
      }
    }
  } else {
    let I = {};
    e === null ? e = [I] : e.push(I), t++;
  }
  var h = A === t;
  b = b || h, h && _ !== true && (_ = _ || {}, _.type = true);
  let O = t;
  if (t === O) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = {};
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0) {
      let x = a.type;
      if (typeof x != "string") {
        let M = {};
        e === null ? e = [M] : e.push(M), t++;
      }
      if (x !== "audio") {
        let M = {};
        e === null ? e = [M] : e.push(M), t++;
      }
    }
  } else {
    let I = {};
    e === null ? e = [I] : e.push(I), t++;
  }
  var h = O === t;
  b = b || h, h && _ !== true && (_ = _ || {}, _.type = true);
  let g = t;
  if (t === g) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = {};
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0) {
      let x = a.type;
      if (typeof x != "string") {
        let M = {};
        e === null ? e = [M] : e.push(M), t++;
      }
      if (x !== "resource_link") {
        let M = {};
        e === null ? e = [M] : e.push(M), t++;
      }
    }
  } else {
    let I = {};
    e === null ? e = [I] : e.push(I), t++;
  }
  var h = g === t;
  b = b || h, h && _ !== true && (_ = _ || {}, _.type = true);
  let v = t;
  if (t === v) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = {};
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0) {
      let x = a.type;
      if (typeof x != "string") {
        let M = {};
        e === null ? e = [M] : e.push(M), t++;
      }
      if (x !== "resource") {
        let M = {};
        e === null ? e = [M] : e.push(M), t++;
      }
    }
  } else {
    let I = {};
    e === null ? e = [I] : e.push(I), t++;
  }
  var h = v === t;
  if (b = b || h, h && _ !== true && (_ = _ || {}, _.type = true), b) t = T, e !== null && (T ? e.length = T : e = null);
  else {
    let I = {};
    e === null ? e = [I] : e.push(I), t++;
  }
  var j = w === t;
  if (j) {
    let I = { instancePath: s, schemaPath: "#/anyOf/5/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [I] : e.push(I), t++;
  } else t = u, e !== null && (u ? e.length = u : e = null);
  if (t === y) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = { instancePath: s, schemaPath: "#/anyOf/5/required", keyword: "required", params: { missingProperty: I }, message: "must have required property '" + I + "'" };
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0 && typeof a.type != "string") {
      let x = { instancePath: s + "/type", schemaPath: "#/anyOf/5/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
      e === null ? e = [x] : e.push(x), t++;
    }
  } else {
    let I = { instancePath: s, schemaPath: "#/anyOf/5/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [I] : e.push(I), t++;
  }
  var q = y === t;
  if (n = n || q, q && r !== true && (r = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let I = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [I] : e.push(I), t++, Z.errors = e, false;
  }
  return Z.errors = e, o.props = r, t === 0;
}
H(Z, "Z"), Z.evaluated = { dynamicProps: true, dynamicItems: false };
function ue(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ue.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let r;
    if (a.mode === void 0 && (r = "mode") || a.content === void 0 && (r = "content")) return ue.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: r }, message: "must have required property '" + r + "'" }], false;
    if (a.mode !== void 0) {
      let P = a.mode, c = t, f = t, k = false, y = t;
      if (typeof P != "string") {
        let b = { instancePath: s + "/mode", schemaPath: "#/$defs/SystemPromptMode/anyOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [b] : e.push(b), t++;
      }
      if (P !== "append") {
        let b = { instancePath: s + "/mode", schemaPath: "#/$defs/SystemPromptMode/anyOf/0/const", keyword: "const", params: { allowedValue: "append" }, message: "must be equal to constant" };
        e === null ? e = [b] : e.push(b), t++;
      }
      var i = y === t;
      k = k || i;
      let u = t;
      if (typeof P != "string") {
        let b = { instancePath: s + "/mode", schemaPath: "#/$defs/SystemPromptMode/anyOf/1/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [b] : e.push(b), t++;
      }
      if (P !== "override") {
        let b = { instancePath: s + "/mode", schemaPath: "#/$defs/SystemPromptMode/anyOf/1/const", keyword: "const", params: { allowedValue: "override" }, message: "must be equal to constant" };
        e === null ? e = [b] : e.push(b), t++;
      }
      var i = u === t;
      k = k || i;
      let w = t;
      if (typeof P != "string") {
        let b = { instancePath: s + "/mode", schemaPath: "#/$defs/SystemPromptMode/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [b] : e.push(b), t++;
      }
      var i = w === t;
      if (k = k || i, k) t = f, e !== null && (f ? e.length = f : e = null);
      else {
        let b = { instancePath: s + "/mode", schemaPath: "#/$defs/SystemPromptMode/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
        return e === null ? e = [b] : e.push(b), t++, ue.errors = e, false;
      }
      var n = c === t;
    } else var n = true;
    if (n) {
      if (a.content !== void 0) {
        let c = a.content, f = t;
        if (t === f) if (Array.isArray(c)) {
          var d = true;
          let y = c.length;
          for (let u = 0; u < y; u++) {
            let w = t;
            Z(c[u], { instancePath: s + "/content/" + u, parentData: c, parentDataProperty: u, rootData: $, dynamicAnchors: U }) || (e = e === null ? Z.errors : e.concat(Z.errors), t = e.length);
            var d = w === t;
            if (!d) break;
          }
        } else return ue.errors = [{ instancePath: s + "/content", schemaPath: "#/properties/content/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
        var n = f === t;
      } else var n = true;
      if (n) if (a._meta !== void 0) {
        let c = a._meta, f = t;
        if (!(c && typeof c == "object" && !Array.isArray(c)) && c !== null) return ue.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: tr.properties._meta.type }, message: "must be object,null" }], false;
        var n = f === t;
      } else var n = true;
    }
  } else return ue.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return ue.errors = e, t === 0;
}
H(ue, "ge"), ue.evaluated = { props: { mode: true, content: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function Ge(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Ge.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let c;
    if (a.sessionId === void 0 && (c = "sessionId") || a.cwd === void 0 && (c = "cwd")) return Ge.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: c }, message: "must have required property '" + c + "'" }], false;
    if (a.sessionId !== void 0) {
      let f = t;
      if (typeof a.sessionId != "string") return Ge.errors = [{ instancePath: s + "/sessionId", schemaPath: "#/$defs/SessionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = f === t;
    } else var i = true;
    if (i) {
      if (a.cwd !== void 0) {
        let k = t;
        if (typeof a.cwd != "string") return Ge.errors = [{ instancePath: s + "/cwd", schemaPath: "#/$defs/AbsolutePath/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = k === t;
      } else var i = true;
      if (i) {
        if (a.additionalDirectories !== void 0) {
          let y = a.additionalDirectories, u = t;
          if (t === u) if (Array.isArray(y)) {
            var n = true;
            let T = y.length;
            for (let b = 0; b < T; b++) {
              let D = t;
              if (typeof y[b] != "string") return Ge.errors = [{ instancePath: s + "/additionalDirectories/" + b, schemaPath: "#/$defs/AbsolutePath/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
              var n = D === t;
              if (!n) break;
            }
          } else return Ge.errors = [{ instancePath: s + "/additionalDirectories", schemaPath: "#/properties/additionalDirectories/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
          var i = u === t;
        } else var i = true;
        if (i) {
          if (a.mcpServers !== void 0) {
            let u = a.mcpServers, w = t;
            if (t === w) if (Array.isArray(u)) {
              var d = true;
              let b = u.length;
              for (let D = 0; D < b; D++) {
                let _ = t;
                He(u[D], { instancePath: s + "/mcpServers/" + D, parentData: u, parentDataProperty: D, rootData: $, dynamicAnchors: U }) || (e = e === null ? He.errors : e.concat(He.errors), t = e.length);
                var d = _ === t;
                if (!d) break;
              }
            } else return Ge.errors = [{ instancePath: s + "/mcpServers", schemaPath: "#/properties/mcpServers/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
            var i = w === t;
          } else var i = true;
          if (i) {
            if (a.systemPrompt !== void 0) {
              let w = a.systemPrompt, T = t, b = t, D = false, _ = t;
              ue(w, { instancePath: s + "/systemPrompt", parentData: a, parentDataProperty: "systemPrompt", rootData: $, dynamicAnchors: U }) || (e = e === null ? ue.errors : e.concat(ue.errors), t = e.length);
              var P = _ === t;
              if (D = D || P, P) {
                var r = {};
                r.mode = true, r.content = true, r._meta = true;
              }
              let A = t;
              if (w !== null) {
                let g = { instancePath: s + "/systemPrompt", schemaPath: "#/properties/systemPrompt/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                e === null ? e = [g] : e.push(g), t++;
              }
              var P = A === t;
              if (D = D || P, D) t = b, e !== null && (b ? e.length = b : e = null);
              else {
                let g = { instancePath: s + "/systemPrompt", schemaPath: "#/properties/systemPrompt/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                return e === null ? e = [g] : e.push(g), t++, Ge.errors = e, false;
              }
              var i = T === t;
            } else var i = true;
            if (i) if (a._meta !== void 0) {
              let w = a._meta, T = t;
              if (!(w && typeof w == "object" && !Array.isArray(w)) && w !== null) return Ge.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Ys.properties._meta.type }, message: "must be object,null" }], false;
              var i = T === t;
            } else var i = true;
          }
        }
      }
    }
  } else return Ge.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Ge.errors = e, t === 0;
}
H(Ge, "Ve"), Ge.evaluated = { props: { sessionId: true, cwd: true, additionalDirectories: true, mcpServers: true, systemPrompt: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var pr = Xt;
var lr = { description: "Request parameters for listing existing sessions.", type: "object", properties: { cwd: { description: "Filter sessions by working directory. Must be an absolute path.", anyOf: [{ $ref: "#/$defs/AbsolutePath" }, { type: "null" }] }, cursor: { description: "Opaque cursor token from a previous response's nextCursor field for cursor-based pagination", anyOf: [{ $ref: "#/$defs/SessionListCursor" }, { type: "null" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, "x-side": "agent", "x-method": "session/list" };
function Xt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Xt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.cwd !== void 0) {
      let r = a.cwd, P = t, c = t, f = false, k = t;
      if (typeof r != "string") {
        let w = { instancePath: s + "/cwd", schemaPath: "#/$defs/AbsolutePath/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [w] : e.push(w), t++;
      }
      var i = k === t;
      f = f || i;
      let y = t;
      if (r !== null) {
        let w = { instancePath: s + "/cwd", schemaPath: "#/properties/cwd/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
        e === null ? e = [w] : e.push(w), t++;
      }
      var i = y === t;
      if (f = f || i, f) t = c, e !== null && (c ? e.length = c : e = null);
      else {
        let w = { instancePath: s + "/cwd", schemaPath: "#/properties/cwd/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
        return e === null ? e = [w] : e.push(w), t++, Xt.errors = e, false;
      }
      var n = P === t;
    } else var n = true;
    if (n) {
      if (a.cursor !== void 0) {
        let P = a.cursor, c = t, f = t, k = false, y = t;
        if (typeof P != "string") {
          let T = { instancePath: s + "/cursor", schemaPath: "#/$defs/SessionListCursor/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [T] : e.push(T), t++;
        }
        var d = y === t;
        k = k || d;
        let u = t;
        if (P !== null) {
          let T = { instancePath: s + "/cursor", schemaPath: "#/properties/cursor/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
          e === null ? e = [T] : e.push(T), t++;
        }
        var d = u === t;
        if (k = k || d, k) t = f, e !== null && (f ? e.length = f : e = null);
        else {
          let T = { instancePath: s + "/cursor", schemaPath: "#/properties/cursor/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
          return e === null ? e = [T] : e.push(T), t++, Xt.errors = e, false;
        }
        var n = c === t;
      } else var n = true;
      if (n) if (a._meta !== void 0) {
        let P = a._meta, c = t;
        if (!(P && typeof P == "object" && !Array.isArray(P)) && P !== null) return Xt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: lr.properties._meta.type }, message: "must be object,null" }], false;
        var n = c === t;
      } else var n = true;
    }
  } else return Xt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Xt.errors = e, t === 0;
}
H(Xt, "Kt"), Xt.evaluated = { props: { cwd: true, cursor: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var mr = ot;
var dr = { description: `Request parameters for creating a new session.

See protocol docs: [Creating a Session](https://agentclientprotocol.com/protocol/v2/draft/session-setup#creating-a-session)`, type: "object", properties: { cwd: { description: "The working directory for this session. Must be an absolute path.", allOf: [{ $ref: "#/$defs/AbsolutePath" }] }, additionalDirectories: { description: `Additional workspace roots for this session. Each path must be absolute.

These expand the session's workspace scope without changing \`cwd\`, which
remains the base for relative paths. When omitted or empty, no
additional roots are activated for the new session.`, type: "array", items: { $ref: "#/$defs/AbsolutePath" } }, mcpServers: { description: "List of MCP (Model Context Protocol) servers the agent should connect to.", type: "array", items: { $ref: "#/$defs/McpServer" } }, systemPrompt: { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

System-level instructions for the new session.

Optional. Omitted and \`null\` are equivalent and mean the Agent uses its
own default instructions. Clients MUST only send this when the Agent
advertises \`session.systemPrompt\`.`, anyOf: [{ $ref: "#/$defs/SystemPrompt" }, { type: "null" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["cwd"], "x-side": "agent", "x-method": "session/new" };
function ot(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ot.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let c;
    if (a.cwd === void 0 && (c = "cwd")) return ot.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: c }, message: "must have required property '" + c + "'" }], false;
    if (a.cwd !== void 0) {
      let f = t;
      if (typeof a.cwd != "string") return ot.errors = [{ instancePath: s + "/cwd", schemaPath: "#/$defs/AbsolutePath/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = f === t;
    } else var i = true;
    if (i) {
      if (a.additionalDirectories !== void 0) {
        let k = a.additionalDirectories, y = t;
        if (t === y) if (Array.isArray(k)) {
          var n = true;
          let w = k.length;
          for (let T = 0; T < w; T++) {
            let b = t;
            if (typeof k[T] != "string") return ot.errors = [{ instancePath: s + "/additionalDirectories/" + T, schemaPath: "#/$defs/AbsolutePath/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
            var n = b === t;
            if (!n) break;
          }
        } else return ot.errors = [{ instancePath: s + "/additionalDirectories", schemaPath: "#/properties/additionalDirectories/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
        var i = y === t;
      } else var i = true;
      if (i) {
        if (a.mcpServers !== void 0) {
          let y = a.mcpServers, u = t;
          if (t === u) if (Array.isArray(y)) {
            var d = true;
            let T = y.length;
            for (let b = 0; b < T; b++) {
              let D = t;
              He(y[b], { instancePath: s + "/mcpServers/" + b, parentData: y, parentDataProperty: b, rootData: $, dynamicAnchors: U }) || (e = e === null ? He.errors : e.concat(He.errors), t = e.length);
              var d = D === t;
              if (!d) break;
            }
          } else return ot.errors = [{ instancePath: s + "/mcpServers", schemaPath: "#/properties/mcpServers/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
          var i = u === t;
        } else var i = true;
        if (i) {
          if (a.systemPrompt !== void 0) {
            let u = a.systemPrompt, w = t, T = t, b = false, D = t;
            ue(u, { instancePath: s + "/systemPrompt", parentData: a, parentDataProperty: "systemPrompt", rootData: $, dynamicAnchors: U }) || (e = e === null ? ue.errors : e.concat(ue.errors), t = e.length);
            var P = D === t;
            if (b = b || P, P) {
              var r = {};
              r.mode = true, r.content = true, r._meta = true;
            }
            let _ = t;
            if (u !== null) {
              let O = { instancePath: s + "/systemPrompt", schemaPath: "#/properties/systemPrompt/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
              e === null ? e = [O] : e.push(O), t++;
            }
            var P = _ === t;
            if (b = b || P, b) t = T, e !== null && (T ? e.length = T : e = null);
            else {
              let O = { instancePath: s + "/systemPrompt", schemaPath: "#/properties/systemPrompt/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
              return e === null ? e = [O] : e.push(O), t++, ot.errors = e, false;
            }
            var i = w === t;
          } else var i = true;
          if (i) if (a._meta !== void 0) {
            let u = a._meta, w = t;
            if (!(u && typeof u == "object" && !Array.isArray(u)) && u !== null) return ot.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: dr.properties._meta.type }, message: "must be object,null" }], false;
            var i = w === t;
          } else var i = true;
        }
      }
    }
  } else return ot.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return ot.errors = e, t === 0;
}
H(ot, "et"), ot.evaluated = { props: { cwd: true, additionalDirectories: true, mcpServers: true, systemPrompt: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var yr = Lt;
var cr = { description: `Request parameters for sending a user prompt to the agent.

Contains the user's message and any additional context.

See protocol docs: [User Message](https://agentclientprotocol.com/protocol/v2/draft/prompt-lifecycle#1-user-message)`, type: "object", properties: { sessionId: { description: "The ID of the session to send this user message to", allOf: [{ $ref: "#/$defs/SessionId" }] }, prompt: { description: "The blocks of content that compose the user's message.\n\nAs a baseline, the Agent MUST support [`ContentBlock::Text`] and [`ContentBlock::ResourceLink`],\nwhile other variants are optionally enabled via [`PromptCapabilities`].\n\nThe Client MUST adapt its interface according to [`PromptCapabilities`].\n\nThe client MAY include referenced pieces of context as either\n[`ContentBlock::Resource`] or [`ContentBlock::ResourceLink`].\n\nWhen available, [`ContentBlock::Resource`] is preferred\nas it avoids extra round-trips and allows the message to include\npieces of context from sources the agent may not have access to.", type: "array", items: { $ref: "#/$defs/ContentBlock" } }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["sessionId", "prompt"], "x-side": "agent", "x-method": "session/prompt" };
function Lt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Lt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let d;
    if (a.sessionId === void 0 && (d = "sessionId") || a.prompt === void 0 && (d = "prompt")) return Lt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], false;
    if (a.sessionId !== void 0) {
      let r = t;
      if (typeof a.sessionId != "string") return Lt.errors = [{ instancePath: s + "/sessionId", schemaPath: "#/$defs/SessionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = r === t;
    } else var i = true;
    if (i) {
      if (a.prompt !== void 0) {
        let P = a.prompt, c = t;
        if (t === c) if (Array.isArray(P)) {
          var n = true;
          let k = P.length;
          for (let y = 0; y < k; y++) {
            let u = t;
            Z(P[y], { instancePath: s + "/prompt/" + y, parentData: P, parentDataProperty: y, rootData: $, dynamicAnchors: U }) || (e = e === null ? Z.errors : e.concat(Z.errors), t = e.length);
            var n = u === t;
            if (!n) break;
          }
        } else return Lt.errors = [{ instancePath: s + "/prompt", schemaPath: "#/properties/prompt/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
        var i = c === t;
      } else var i = true;
      if (i) if (a._meta !== void 0) {
        let P = a._meta, c = t;
        if (!(P && typeof P == "object" && !Array.isArray(P)) && P !== null) return Lt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: cr.properties._meta.type }, message: "must be object,null" }], false;
        var i = c === t;
      } else var i = true;
    }
  } else return Lt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Lt.errors = e, t === 0;
}
H(Lt, "$t"), Lt.evaluated = { props: { sessionId: true, prompt: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var ur = Qe;
var ls = { description: `Request for user permission to proceed with an operation.

Sent when the agent needs authorization before performing a sensitive operation.

See protocol docs: [Requesting Permission](https://agentclientprotocol.com/protocol/v2/draft/tool-calls#requesting-permission)`, type: "object", properties: { sessionId: { description: "The session ID for this request.", allOf: [{ $ref: "#/$defs/SessionId" }] }, title: { description: `Human-readable title for the permission prompt.

This title is specific to the permission prompt and does not update any
subject's displayed title.`, type: "string" }, description: { description: `Optional human-readable explanation of why permission is needed.

This text is specific to the permission prompt and does not update any
subject's displayed content. Omitted or \`null\` both mean no separate
permission description was provided.`, type: ["string", "null"], "x-deserialize-default-on-error": true }, subject: { description: "Optional structured context about the operation requiring permission.\n\nOmitted or `null` both mean no structured subject was provided.", anyOf: [{ $ref: "#/$defs/RequestPermissionSubject" }, { type: "null" }] }, options: { description: `Available permission options for the user to choose from.
Must contain at least one option.`, type: "array", items: { $ref: "#/$defs/PermissionOption" }, minItems: 1 }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["sessionId", "title", "options"], "x-side": "client", "x-method": "session/request_permission" };
var Ra = { description: `Represents an upsert for a tool call that the language model has requested.

Tool calls are actions that the agent executes on behalf of the language model,
such as reading files, executing code, or fetching data from external sources.

Only [\`ToolCallUpdate::tool_call_id\`] is required. Other fields have patch semantics:
omitted fields leave the existing tool call value unchanged, \`null\` clears or
unsets the value, and concrete values replace the previous value. For
collection fields, concrete arrays replace the previous collection, and both
\`null\` and \`[]\` clear the collection. A concrete \`_meta\` object instead
patches the stored metadata by top-level key. When a client receives a tool
call ID it has not seen before, omitted fields use client defaults.

See protocol docs: [Tool Calls](https://agentclientprotocol.com/protocol/v2/draft/tool-calls)`, type: "object", properties: { toolCallId: { description: "Unique identifier for this tool call within the session.", allOf: [{ $ref: "#/$defs/ToolCallId" }] }, name: { description: `Programmatic name of the tool being invoked.

This field is optional and has patch semantics. Omission means no
change, \`null\` clears the name, and a string replaces it. For a tool
call ID the client has not seen before, omission or \`null\` means that no
tool name is available.`, type: ["string", "null"], "x-deserialize-default-on-error": true }, title: { description: "Human-readable title describing what the tool is doing.", type: ["string", "null"], "x-deserialize-default-on-error": true }, kind: { description: `The category of tool being invoked.
Helps clients choose appropriate icons and UI treatment.`, anyOf: [{ $ref: "#/$defs/ToolKind" }, { type: "null" }], "x-deserialize-default-on-error": true }, status: { description: "Current execution status of the tool call.", anyOf: [{ $ref: "#/$defs/ToolCallStatus" }, { type: "null" }], "x-deserialize-default-on-error": true }, content: { description: "Content produced by the tool call.", type: ["array", "null"], items: { $ref: "#/$defs/ToolCallContent" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, locations: { description: `File locations affected by this tool call.
Enables "follow-along" features in clients.`, type: ["array", "null"], items: { $ref: "#/$defs/ToolCallLocation" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, rawInput: { description: "Raw input parameters sent to the tool.", "x-deserialize-default-on-error": true }, rawOutput: { description: "Raw output returned by the tool.", "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted leaves the stored metadata unchanged; \`null\`
clears it. An object patches the stored metadata by top-level key: keys it omits are
unchanged, a key set to \`null\` is removed, and any other value replaces that key's
stored value without merging nested objects. Beyond this patch rule, implementations
MUST NOT make assumptions about values at these keys.

See protocol docs: [Metadata Patches](https://agentclientprotocol.com/protocol/v2/draft/extensibility#metadata-patches)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["toolCallId"] };
var hr = { description: "Standard content block (text, images, resources).", type: "object", properties: { content: { description: "The actual content block.", allOf: [{ $ref: "#/$defs/ContentBlock" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["content"] };
function Bt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Bt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.content === void 0 && (n = "content")) return Bt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.content !== void 0) {
      let d = t;
      Z(a.content, { instancePath: s + "/content", parentData: a, parentDataProperty: "content", rootData: $, dynamicAnchors: U }) || (e = e === null ? Z.errors : e.concat(Z.errors), t = e.length);
      var i = d === t;
    } else var i = true;
    if (i) if (a._meta !== void 0) {
      let d = a._meta, r = t;
      if (!(d && typeof d == "object" && !Array.isArray(d)) && d !== null) return Bt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: hr.properties._meta.type }, message: "must be object,null" }], false;
      var i = r === t;
    } else var i = true;
  } else return Bt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Bt.errors = e, t === 0;
}
H(Bt, "Nt"), Bt.evaluated = { props: { content: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var ms = { description: "File changes produced by a tool call.\n\n`changes` is authoritative for affected absolute paths and operations.\n`patch` optionally carries renderable text for some or all of those changes\nand MUST be consistent with `changes`. Agents SHOULD provide `patch` whenever\nfeasible. Clients MUST handle diffs where `patch` is omitted or `null`.\n\nSee protocol docs: [Content](https://agentclientprotocol.com/protocol/v2/draft/tool-calls#content)", type: "object", properties: { changes: { description: `Structured file changes described by this diff.

Clients can use this field without parsing patch text to determine affected paths.`, type: "array", items: { $ref: "#/$defs/DiffChange" }, "x-deserialize-skip-invalid-items": true }, patch: { description: `Renderable patch text for some or all of the structured changes.

Agents SHOULD provide patch text whenever feasible. Omitted or \`null\`
means no renderable patch text was provided.`, anyOf: [{ $ref: "#/$defs/DiffPatch" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["changes"] };
var fr = { description: `One file-level change described by a [\`Diff\`].

Structured change metadata lets clients identify affected files and
operations without parsing the text patch.`, type: "object", properties: { fileType: { description: "File content kind.\n\nOmitted or `null` means the content kind is unknown.", anyOf: [{ $ref: "#/$defs/DiffFileType" }, { type: "null" }], "x-deserialize-default-on-error": true }, mimeType: { description: "MIME type of the file contents.\n\nOmitted or `null` means the MIME type is unknown.", anyOf: [{ $ref: "#/$defs/MediaType" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, anyOf: [{ description: "A file was added.", type: "object", properties: { operation: { type: "string", const: "add" } }, required: ["operation"], allOf: [{ $ref: "#/$defs/DiffPathChange" }] }, { description: "A file was deleted.", type: "object", properties: { operation: { type: "string", const: "delete" } }, required: ["operation"], allOf: [{ $ref: "#/$defs/DiffPathChange" }] }, { description: "A file was modified in place.", type: "object", properties: { operation: { type: "string", const: "modify" } }, required: ["operation"], allOf: [{ $ref: "#/$defs/DiffPathChange" }] }, { description: "A file was moved or renamed.", type: "object", properties: { operation: { type: "string", const: "move" } }, required: ["operation"], allOf: [{ $ref: "#/$defs/DiffPathPairChange" }] }, { description: "A file was copied.", type: "object", properties: { operation: { type: "string", const: "copy" } }, required: ["operation"], allOf: [{ $ref: "#/$defs/DiffPathPairChange" }] }, { title: "other", description: "Custom or future file operation.\n\nValues beginning with `_` are reserved for implementation-specific\nextensions. Unknown values that do not begin with `_` are reserved for\nfuture ACP variants.", type: "object", properties: { operation: { description: "Custom or future file operation.\n\nValues beginning with `_` are reserved for implementation-specific\nextensions. Unknown values that do not begin with `_` are reserved for\nfuture ACP variants.", type: "string" } }, required: ["operation"], not: { anyOf: [{ type: "object", properties: { operation: { type: "string", const: "add" } }, required: ["operation"] }, { type: "object", properties: { operation: { type: "string", const: "delete" } }, required: ["operation"] }, { type: "object", properties: { operation: { type: "string", const: "modify" } }, required: ["operation"] }, { type: "object", properties: { operation: { type: "string", const: "move" } }, required: ["operation"] }, { type: "object", properties: { operation: { type: "string", const: "copy" } }, required: ["operation"] }] }, additionalProperties: true }] };
function Te(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Te.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let i;
    if (a.path === void 0 && (i = "path")) return Te.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: i }, message: "must have required property '" + i + "'" }], false;
    if (a.path !== void 0 && typeof a.path != "string") return Te.errors = [{ instancePath: s + "/path", schemaPath: "#/$defs/AbsolutePath/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
  } else return Te.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Te.errors = e, t === 0;
}
H(Te, "je"), Te.evaluated = { props: { path: true }, dynamicProps: false, dynamicItems: false };
function Je(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Je.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.oldPath === void 0 && (n = "oldPath") || a.path === void 0 && (n = "path")) return Je.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.oldPath !== void 0) {
      let d = t;
      if (typeof a.oldPath != "string") return Je.errors = [{ instancePath: s + "/oldPath", schemaPath: "#/$defs/AbsolutePath/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) if (a.path !== void 0) {
      let d = t;
      if (typeof a.path != "string") return Je.errors = [{ instancePath: s + "/path", schemaPath: "#/$defs/AbsolutePath/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
  } else return Je.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Je.errors = e, t === 0;
}
H(Je, "We"), Je.evaluated = { props: { oldPath: true, path: true }, dynamicProps: false, dynamicItems: false };
function ze(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ze.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (Te(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Te.errors : e.concat(Te.errors), t = e.length), t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let z;
    if (a.operation === void 0 && (z = "operation")) {
      let N = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: z }, message: "must have required property '" + z + "'" };
      e === null ? e = [N] : e.push(N), t++;
    } else if (a.operation !== void 0) {
      let N = a.operation;
      if (typeof N != "string") {
        let G = { instancePath: s + "/operation", schemaPath: "#/anyOf/0/properties/operation/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [G] : e.push(G), t++;
      }
      if (N !== "add") {
        let G = { instancePath: s + "/operation", schemaPath: "#/anyOf/0/properties/operation/const", keyword: "const", params: { allowedValue: "add" }, message: "must be equal to constant" };
        e === null ? e = [G] : e.push(G), t++;
      }
    }
  } else {
    let z = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [z] : e.push(z), t++;
  }
  var q = d === t;
  if (n = n || q, q) {
    var r = {};
    r.operation = true, r.path = true;
  }
  let P = t;
  if (Te(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Te.errors : e.concat(Te.errors), t = e.length), t === P) if (a && typeof a == "object" && !Array.isArray(a)) {
    let z;
    if (a.operation === void 0 && (z = "operation")) {
      let N = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: z }, message: "must have required property '" + z + "'" };
      e === null ? e = [N] : e.push(N), t++;
    } else if (a.operation !== void 0) {
      let N = a.operation;
      if (typeof N != "string") {
        let G = { instancePath: s + "/operation", schemaPath: "#/anyOf/1/properties/operation/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [G] : e.push(G), t++;
      }
      if (N !== "delete") {
        let G = { instancePath: s + "/operation", schemaPath: "#/anyOf/1/properties/operation/const", keyword: "const", params: { allowedValue: "delete" }, message: "must be equal to constant" };
        e === null ? e = [G] : e.push(G), t++;
      }
    }
  } else {
    let z = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [z] : e.push(z), t++;
  }
  var q = P === t;
  n = n || q, q && r !== true && (r = r || {}, r.operation = true, r.path = true);
  let c = t;
  if (Te(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Te.errors : e.concat(Te.errors), t = e.length), t === c) if (a && typeof a == "object" && !Array.isArray(a)) {
    let z;
    if (a.operation === void 0 && (z = "operation")) {
      let N = { instancePath: s, schemaPath: "#/anyOf/2/required", keyword: "required", params: { missingProperty: z }, message: "must have required property '" + z + "'" };
      e === null ? e = [N] : e.push(N), t++;
    } else if (a.operation !== void 0) {
      let N = a.operation;
      if (typeof N != "string") {
        let G = { instancePath: s + "/operation", schemaPath: "#/anyOf/2/properties/operation/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [G] : e.push(G), t++;
      }
      if (N !== "modify") {
        let G = { instancePath: s + "/operation", schemaPath: "#/anyOf/2/properties/operation/const", keyword: "const", params: { allowedValue: "modify" }, message: "must be equal to constant" };
        e === null ? e = [G] : e.push(G), t++;
      }
    }
  } else {
    let z = { instancePath: s, schemaPath: "#/anyOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [z] : e.push(z), t++;
  }
  var q = c === t;
  n = n || q, q && r !== true && (r = r || {}, r.operation = true, r.path = true);
  let f = t;
  if (Je(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Je.errors : e.concat(Je.errors), t = e.length), t === f) if (a && typeof a == "object" && !Array.isArray(a)) {
    let z;
    if (a.operation === void 0 && (z = "operation")) {
      let N = { instancePath: s, schemaPath: "#/anyOf/3/required", keyword: "required", params: { missingProperty: z }, message: "must have required property '" + z + "'" };
      e === null ? e = [N] : e.push(N), t++;
    } else if (a.operation !== void 0) {
      let N = a.operation;
      if (typeof N != "string") {
        let G = { instancePath: s + "/operation", schemaPath: "#/anyOf/3/properties/operation/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [G] : e.push(G), t++;
      }
      if (N !== "move") {
        let G = { instancePath: s + "/operation", schemaPath: "#/anyOf/3/properties/operation/const", keyword: "const", params: { allowedValue: "move" }, message: "must be equal to constant" };
        e === null ? e = [G] : e.push(G), t++;
      }
    }
  } else {
    let z = { instancePath: s, schemaPath: "#/anyOf/3/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [z] : e.push(z), t++;
  }
  var q = f === t;
  n = n || q, q && r !== true && (r = r || {}, r.operation = true, r.oldPath = true, r.path = true);
  let k = t;
  if (Je(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Je.errors : e.concat(Je.errors), t = e.length), t === k) if (a && typeof a == "object" && !Array.isArray(a)) {
    let z;
    if (a.operation === void 0 && (z = "operation")) {
      let N = { instancePath: s, schemaPath: "#/anyOf/4/required", keyword: "required", params: { missingProperty: z }, message: "must have required property '" + z + "'" };
      e === null ? e = [N] : e.push(N), t++;
    } else if (a.operation !== void 0) {
      let N = a.operation;
      if (typeof N != "string") {
        let G = { instancePath: s + "/operation", schemaPath: "#/anyOf/4/properties/operation/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [G] : e.push(G), t++;
      }
      if (N !== "copy") {
        let G = { instancePath: s + "/operation", schemaPath: "#/anyOf/4/properties/operation/const", keyword: "const", params: { allowedValue: "copy" }, message: "must be equal to constant" };
        e === null ? e = [G] : e.push(G), t++;
      }
    }
  } else {
    let z = { instancePath: s, schemaPath: "#/anyOf/4/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [z] : e.push(z), t++;
  }
  var q = k === t;
  n = n || q, q && r !== true && (r = r || {}, r.operation = true, r.oldPath = true, r.path = true);
  let y = t, u = t, w = t, T = t, b = false, D = t;
  if (t === D) if (a && typeof a == "object" && !Array.isArray(a)) {
    let z;
    if (a.operation === void 0 && (z = "operation")) {
      let N = {};
      e === null ? e = [N] : e.push(N), t++;
    } else if (a.operation !== void 0) {
      let N = a.operation;
      if (typeof N != "string") {
        let G = {};
        e === null ? e = [G] : e.push(G), t++;
      }
      if (N !== "add") {
        let G = {};
        e === null ? e = [G] : e.push(G), t++;
      }
    }
  } else {
    let z = {};
    e === null ? e = [z] : e.push(z), t++;
  }
  var h = D === t;
  if (b = b || h, h) {
    var _ = {};
    _.operation = true;
  }
  let A = t;
  if (t === A) if (a && typeof a == "object" && !Array.isArray(a)) {
    let z;
    if (a.operation === void 0 && (z = "operation")) {
      let N = {};
      e === null ? e = [N] : e.push(N), t++;
    } else if (a.operation !== void 0) {
      let N = a.operation;
      if (typeof N != "string") {
        let G = {};
        e === null ? e = [G] : e.push(G), t++;
      }
      if (N !== "delete") {
        let G = {};
        e === null ? e = [G] : e.push(G), t++;
      }
    }
  } else {
    let z = {};
    e === null ? e = [z] : e.push(z), t++;
  }
  var h = A === t;
  b = b || h, h && _ !== true && (_ = _ || {}, _.operation = true);
  let O = t;
  if (t === O) if (a && typeof a == "object" && !Array.isArray(a)) {
    let z;
    if (a.operation === void 0 && (z = "operation")) {
      let N = {};
      e === null ? e = [N] : e.push(N), t++;
    } else if (a.operation !== void 0) {
      let N = a.operation;
      if (typeof N != "string") {
        let G = {};
        e === null ? e = [G] : e.push(G), t++;
      }
      if (N !== "modify") {
        let G = {};
        e === null ? e = [G] : e.push(G), t++;
      }
    }
  } else {
    let z = {};
    e === null ? e = [z] : e.push(z), t++;
  }
  var h = O === t;
  b = b || h, h && _ !== true && (_ = _ || {}, _.operation = true);
  let g = t;
  if (t === g) if (a && typeof a == "object" && !Array.isArray(a)) {
    let z;
    if (a.operation === void 0 && (z = "operation")) {
      let N = {};
      e === null ? e = [N] : e.push(N), t++;
    } else if (a.operation !== void 0) {
      let N = a.operation;
      if (typeof N != "string") {
        let G = {};
        e === null ? e = [G] : e.push(G), t++;
      }
      if (N !== "move") {
        let G = {};
        e === null ? e = [G] : e.push(G), t++;
      }
    }
  } else {
    let z = {};
    e === null ? e = [z] : e.push(z), t++;
  }
  var h = g === t;
  b = b || h, h && _ !== true && (_ = _ || {}, _.operation = true);
  let v = t;
  if (t === v) if (a && typeof a == "object" && !Array.isArray(a)) {
    let z;
    if (a.operation === void 0 && (z = "operation")) {
      let N = {};
      e === null ? e = [N] : e.push(N), t++;
    } else if (a.operation !== void 0) {
      let N = a.operation;
      if (typeof N != "string") {
        let G = {};
        e === null ? e = [G] : e.push(G), t++;
      }
      if (N !== "copy") {
        let G = {};
        e === null ? e = [G] : e.push(G), t++;
      }
    }
  } else {
    let z = {};
    e === null ? e = [z] : e.push(z), t++;
  }
  var h = v === t;
  if (b = b || h, h && _ !== true && (_ = _ || {}, _.operation = true), b) t = T, e !== null && (T ? e.length = T : e = null);
  else {
    let z = {};
    e === null ? e = [z] : e.push(z), t++;
  }
  var j = w === t;
  if (j) {
    let z = { instancePath: s, schemaPath: "#/anyOf/5/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [z] : e.push(z), t++;
  } else t = u, e !== null && (u ? e.length = u : e = null);
  if (t === y) if (a && typeof a == "object" && !Array.isArray(a)) {
    let z;
    if (a.operation === void 0 && (z = "operation")) {
      let N = { instancePath: s, schemaPath: "#/anyOf/5/required", keyword: "required", params: { missingProperty: z }, message: "must have required property '" + z + "'" };
      e === null ? e = [N] : e.push(N), t++;
    } else if (a.operation !== void 0 && typeof a.operation != "string") {
      let N = { instancePath: s + "/operation", schemaPath: "#/anyOf/5/properties/operation/type", keyword: "type", params: { type: "string" }, message: "must be string" };
      e === null ? e = [N] : e.push(N), t++;
    }
  } else {
    let z = { instancePath: s, schemaPath: "#/anyOf/5/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [z] : e.push(z), t++;
  }
  var q = y === t;
  if (n = n || q, q && r !== true && (r = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let z = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [z] : e.push(z), t++, ze.errors = e, false;
  }
  if (t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (r !== true && (r = r || {}, r.fileType = true, r.mimeType = true, r._meta = true), a.fileType !== void 0) {
      let z = a.fileType, N = t, G = t, L = false, K = t, B = t, W = false, ut = t;
      if (typeof z != "string") {
        let J = { instancePath: s + "/fileType", schemaPath: "#/$defs/DiffFileType/anyOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [J] : e.push(J), t++;
      }
      if (z !== "text") {
        let J = { instancePath: s + "/fileType", schemaPath: "#/$defs/DiffFileType/anyOf/0/const", keyword: "const", params: { allowedValue: "text" }, message: "must be equal to constant" };
        e === null ? e = [J] : e.push(J), t++;
      }
      var I = ut === t;
      W = W || I;
      let E = t;
      if (typeof z != "string") {
        let J = { instancePath: s + "/fileType", schemaPath: "#/$defs/DiffFileType/anyOf/1/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [J] : e.push(J), t++;
      }
      if (z !== "binary") {
        let J = { instancePath: s + "/fileType", schemaPath: "#/$defs/DiffFileType/anyOf/1/const", keyword: "const", params: { allowedValue: "binary" }, message: "must be equal to constant" };
        e === null ? e = [J] : e.push(J), t++;
      }
      var I = E === t;
      W = W || I;
      let Nt = t;
      if (typeof z != "string") {
        let J = { instancePath: s + "/fileType", schemaPath: "#/$defs/DiffFileType/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [J] : e.push(J), t++;
      }
      if (z !== "directory") {
        let J = { instancePath: s + "/fileType", schemaPath: "#/$defs/DiffFileType/anyOf/2/const", keyword: "const", params: { allowedValue: "directory" }, message: "must be equal to constant" };
        e === null ? e = [J] : e.push(J), t++;
      }
      var I = Nt === t;
      W = W || I;
      let re = t;
      if (typeof z != "string") {
        let J = { instancePath: s + "/fileType", schemaPath: "#/$defs/DiffFileType/anyOf/3/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [J] : e.push(J), t++;
      }
      if (z !== "symlink") {
        let J = { instancePath: s + "/fileType", schemaPath: "#/$defs/DiffFileType/anyOf/3/const", keyword: "const", params: { allowedValue: "symlink" }, message: "must be equal to constant" };
        e === null ? e = [J] : e.push(J), t++;
      }
      var I = re === t;
      W = W || I;
      let Y = t;
      if (typeof z != "string") {
        let J = { instancePath: s + "/fileType", schemaPath: "#/$defs/DiffFileType/anyOf/4/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [J] : e.push(J), t++;
      }
      var I = Y === t;
      if (W = W || I, W) t = B, e !== null && (B ? e.length = B : e = null);
      else {
        let J = { instancePath: s + "/fileType", schemaPath: "#/$defs/DiffFileType/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
        e === null ? e = [J] : e.push(J), t++;
      }
      var x = K === t;
      L = L || x;
      let me = t;
      if (z !== null) {
        let J = { instancePath: s + "/fileType", schemaPath: "#/properties/fileType/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
        e === null ? e = [J] : e.push(J), t++;
      }
      var x = me === t;
      if (L = L || x, L) t = G, e !== null && (G ? e.length = G : e = null);
      else {
        let J = { instancePath: s + "/fileType", schemaPath: "#/properties/fileType/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
        return e === null ? e = [J] : e.push(J), t++, ze.errors = e, false;
      }
      var M = N === t;
    } else var M = true;
    if (M) {
      if (a.mimeType !== void 0) {
        let N = a.mimeType, G = t, L = t, K = false, B = t;
        if (typeof N != "string") {
          let E = { instancePath: s + "/mimeType", schemaPath: "#/$defs/MediaType/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [E] : e.push(E), t++;
        }
        var V = B === t;
        K = K || V;
        let W = t;
        if (N !== null) {
          let E = { instancePath: s + "/mimeType", schemaPath: "#/properties/mimeType/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
          e === null ? e = [E] : e.push(E), t++;
        }
        var V = W === t;
        if (K = K || V, K) t = L, e !== null && (L ? e.length = L : e = null);
        else {
          let E = { instancePath: s + "/mimeType", schemaPath: "#/properties/mimeType/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
          return e === null ? e = [E] : e.push(E), t++, ze.errors = e, false;
        }
        var M = G === t;
      } else var M = true;
      if (M) if (a._meta !== void 0) {
        let N = a._meta, G = t;
        if (!(N && typeof N == "object" && !Array.isArray(N)) && N !== null) return ze.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: fr.properties._meta.type }, message: "must be object,null" }], false;
        var M = G === t;
      } else var M = true;
    }
  } else return ze.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return ze.errors = e, o.props = r, t === 0;
}
H(ze, "Ee"), ze.evaluated = { dynamicProps: true, dynamicItems: false };
function Ye(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Ye.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let d;
    if (a.format === void 0 && (d = "format") || a.text === void 0 && (d = "text")) return Ye.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], false;
    if (a.format !== void 0) {
      let r = a.format, P = t, c = t, f = false, k = t;
      if (typeof r != "string") {
        let w = { instancePath: s + "/format", schemaPath: "#/$defs/DiffPatchFormat/anyOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [w] : e.push(w), t++;
      }
      if (r !== "git_patch") {
        let w = { instancePath: s + "/format", schemaPath: "#/$defs/DiffPatchFormat/anyOf/0/const", keyword: "const", params: { allowedValue: "git_patch" }, message: "must be equal to constant" };
        e === null ? e = [w] : e.push(w), t++;
      }
      var i = k === t;
      f = f || i;
      let y = t;
      if (typeof r != "string") {
        let w = { instancePath: s + "/format", schemaPath: "#/$defs/DiffPatchFormat/anyOf/1/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [w] : e.push(w), t++;
      }
      var i = y === t;
      if (f = f || i, f) t = c, e !== null && (c ? e.length = c : e = null);
      else {
        let w = { instancePath: s + "/format", schemaPath: "#/$defs/DiffPatchFormat/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
        return e === null ? e = [w] : e.push(w), t++, Ye.errors = e, false;
      }
      var n = P === t;
    } else var n = true;
    if (n) if (a.text !== void 0) {
      let r = t;
      if (typeof a.text != "string") return Ye.errors = [{ instancePath: s + "/text", schemaPath: "#/properties/text/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var n = r === t;
    } else var n = true;
  } else return Ye.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Ye.errors = e, t === 0;
}
H(Ye, "Ke"), Ye.evaluated = { props: { format: true, text: true }, dynamicProps: false, dynamicItems: false };
function Pt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Pt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let P;
    if (a.changes === void 0 && (P = "changes")) return Pt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: P }, message: "must have required property '" + P + "'" }], false;
    if (a.changes !== void 0) {
      let c = a.changes, f = t;
      if (t === f) if (Array.isArray(c)) {
        var i = true;
        let y = c.length;
        for (let u = 0; u < y; u++) {
          let w = t;
          ze(c[u], { instancePath: s + "/changes/" + u, parentData: c, parentDataProperty: u, rootData: $, dynamicAnchors: U }) || (e = e === null ? ze.errors : e.concat(ze.errors), t = e.length);
          var i = w === t;
          if (!i) break;
        }
      } else return Pt.errors = [{ instancePath: s + "/changes", schemaPath: "#/properties/changes/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
      var n = f === t;
    } else var n = true;
    if (n) {
      if (a.patch !== void 0) {
        let f = a.patch, k = t, y = t, u = false, w = t;
        Ye(f, { instancePath: s + "/patch", parentData: a, parentDataProperty: "patch", rootData: $, dynamicAnchors: U }) || (e = e === null ? Ye.errors : e.concat(Ye.errors), t = e.length);
        var r = w === t;
        if (u = u || r, r) {
          var d = {};
          d.format = true, d.text = true;
        }
        let T = t;
        if (f !== null) {
          let D = { instancePath: s + "/patch", schemaPath: "#/properties/patch/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
          e === null ? e = [D] : e.push(D), t++;
        }
        var r = T === t;
        if (u = u || r, u) t = y, e !== null && (y ? e.length = y : e = null);
        else {
          let D = { instancePath: s + "/patch", schemaPath: "#/properties/patch/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
          return e === null ? e = [D] : e.push(D), t++, Pt.errors = e, false;
        }
        var n = k === t;
      } else var n = true;
      if (n) if (a._meta !== void 0) {
        let f = a._meta, k = t;
        if (!(f && typeof f == "object" && !Array.isArray(f)) && f !== null) return Pt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: ms.properties._meta.type }, message: "must be object,null" }], false;
        var n = k === t;
      } else var n = true;
    }
  } else return Pt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Pt.errors = e, t === 0;
}
H(Pt, "mt"), Pt.evaluated = { props: { changes: true, patch: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var gr = { description: "A display-only reference to an agent-owned terminal.\n\nTerminal state and output are delivered separately through\n[`TerminalUpdate`] and [`TerminalOutputChunk`].", type: "object", properties: { terminalId: { description: "The ID of the terminal to display.", allOf: [{ $ref: "#/$defs/TerminalId" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. This metadata is scoped to the content reference. Omitted
and \`null\` are equivalent and mean no item metadata was provided.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["terminalId"] };
function Dt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Dt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.terminalId === void 0 && (n = "terminalId")) return Dt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.terminalId !== void 0) {
      let d = t;
      if (typeof a.terminalId != "string") return Dt.errors = [{ instancePath: s + "/terminalId", schemaPath: "#/$defs/TerminalId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) if (a._meta !== void 0) {
      let d = a._meta, r = t;
      if (!(d && typeof d == "object" && !Array.isArray(d)) && d !== null) return Dt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: gr.properties._meta.type }, message: "must be object,null" }], false;
      var i = r === t;
    } else var i = true;
  } else return Dt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Dt.errors = e, t === 0;
}
H(Dt, "At"), Dt.evaluated = { props: { terminalId: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function Ut(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Ut.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (Bt(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Bt.errors : e.concat(Bt.errors), t = e.length), t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let v;
    if (a.type === void 0 && (v = "type")) {
      let h = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: v }, message: "must have required property '" + v + "'" };
      e === null ? e = [h] : e.push(h), t++;
    } else if (a.type !== void 0) {
      let h = a.type;
      if (typeof h != "string") {
        let j = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [j] : e.push(j), t++;
      }
      if (h !== "content") {
        let j = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/const", keyword: "const", params: { allowedValue: "content" }, message: "must be equal to constant" };
        e === null ? e = [j] : e.push(j), t++;
      }
    }
  } else {
    let v = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [v] : e.push(v), t++;
  }
  var g = d === t;
  if (n = n || g, g) {
    var r = {};
    r.type = true, r.content = true, r._meta = true;
  }
  let P = t;
  if (Pt(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Pt.errors : e.concat(Pt.errors), t = e.length), t === P) if (a && typeof a == "object" && !Array.isArray(a)) {
    let v;
    if (a.type === void 0 && (v = "type")) {
      let h = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: v }, message: "must have required property '" + v + "'" };
      e === null ? e = [h] : e.push(h), t++;
    } else if (a.type !== void 0) {
      let h = a.type;
      if (typeof h != "string") {
        let j = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [j] : e.push(j), t++;
      }
      if (h !== "diff") {
        let j = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/const", keyword: "const", params: { allowedValue: "diff" }, message: "must be equal to constant" };
        e === null ? e = [j] : e.push(j), t++;
      }
    }
  } else {
    let v = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [v] : e.push(v), t++;
  }
  var g = P === t;
  n = n || g, g && r !== true && (r = r || {}, r.type = true, r.changes = true, r.patch = true, r._meta = true);
  let c = t;
  if (Dt(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Dt.errors : e.concat(Dt.errors), t = e.length), t === c) if (a && typeof a == "object" && !Array.isArray(a)) {
    let v;
    if (a.type === void 0 && (v = "type")) {
      let h = { instancePath: s, schemaPath: "#/anyOf/2/required", keyword: "required", params: { missingProperty: v }, message: "must have required property '" + v + "'" };
      e === null ? e = [h] : e.push(h), t++;
    } else if (a.type !== void 0) {
      let h = a.type;
      if (typeof h != "string") {
        let j = { instancePath: s + "/type", schemaPath: "#/anyOf/2/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [j] : e.push(j), t++;
      }
      if (h !== "terminal") {
        let j = { instancePath: s + "/type", schemaPath: "#/anyOf/2/properties/type/const", keyword: "const", params: { allowedValue: "terminal" }, message: "must be equal to constant" };
        e === null ? e = [j] : e.push(j), t++;
      }
    }
  } else {
    let v = { instancePath: s, schemaPath: "#/anyOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [v] : e.push(v), t++;
  }
  var g = c === t;
  n = n || g, g && r !== true && (r = r || {}, r.type = true, r.terminalId = true, r._meta = true);
  let f = t, k = t, y = t, u = t, w = false, T = t;
  if (t === T) if (a && typeof a == "object" && !Array.isArray(a)) {
    let v;
    if (a.type === void 0 && (v = "type")) {
      let h = {};
      e === null ? e = [h] : e.push(h), t++;
    } else if (a.type !== void 0) {
      let h = a.type;
      if (typeof h != "string") {
        let j = {};
        e === null ? e = [j] : e.push(j), t++;
      }
      if (h !== "content") {
        let j = {};
        e === null ? e = [j] : e.push(j), t++;
      }
    }
  } else {
    let v = {};
    e === null ? e = [v] : e.push(v), t++;
  }
  var A = T === t;
  if (w = w || A, A) {
    var b = {};
    b.type = true;
  }
  let D = t;
  if (t === D) if (a && typeof a == "object" && !Array.isArray(a)) {
    let v;
    if (a.type === void 0 && (v = "type")) {
      let h = {};
      e === null ? e = [h] : e.push(h), t++;
    } else if (a.type !== void 0) {
      let h = a.type;
      if (typeof h != "string") {
        let j = {};
        e === null ? e = [j] : e.push(j), t++;
      }
      if (h !== "diff") {
        let j = {};
        e === null ? e = [j] : e.push(j), t++;
      }
    }
  } else {
    let v = {};
    e === null ? e = [v] : e.push(v), t++;
  }
  var A = D === t;
  w = w || A, A && b !== true && (b = b || {}, b.type = true);
  let _ = t;
  if (t === _) if (a && typeof a == "object" && !Array.isArray(a)) {
    let v;
    if (a.type === void 0 && (v = "type")) {
      let h = {};
      e === null ? e = [h] : e.push(h), t++;
    } else if (a.type !== void 0) {
      let h = a.type;
      if (typeof h != "string") {
        let j = {};
        e === null ? e = [j] : e.push(j), t++;
      }
      if (h !== "terminal") {
        let j = {};
        e === null ? e = [j] : e.push(j), t++;
      }
    }
  } else {
    let v = {};
    e === null ? e = [v] : e.push(v), t++;
  }
  var A = _ === t;
  if (w = w || A, A && b !== true && (b = b || {}, b.type = true), w) t = u, e !== null && (u ? e.length = u : e = null);
  else {
    let v = {};
    e === null ? e = [v] : e.push(v), t++;
  }
  var O = y === t;
  if (O) {
    let v = { instancePath: s, schemaPath: "#/anyOf/3/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [v] : e.push(v), t++;
  } else t = k, e !== null && (k ? e.length = k : e = null);
  if (t === f) if (a && typeof a == "object" && !Array.isArray(a)) {
    let v;
    if (a.type === void 0 && (v = "type")) {
      let h = { instancePath: s, schemaPath: "#/anyOf/3/required", keyword: "required", params: { missingProperty: v }, message: "must have required property '" + v + "'" };
      e === null ? e = [h] : e.push(h), t++;
    } else if (a.type !== void 0 && typeof a.type != "string") {
      let h = { instancePath: s + "/type", schemaPath: "#/anyOf/3/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
      e === null ? e = [h] : e.push(h), t++;
    }
  } else {
    let v = { instancePath: s, schemaPath: "#/anyOf/3/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [v] : e.push(v), t++;
  }
  var g = f === t;
  if (n = n || g, g && r !== true && (r = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let v = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [v] : e.push(v), t++, Ut.errors = e, false;
  }
  return Ut.errors = e, o.props = r, t === 0;
}
H(Ut, "Tt"), Ut.evaluated = { dynamicProps: true, dynamicItems: false };
var ds = { description: `A file location being accessed or modified by a tool.

Enables clients to implement "follow-along" features that track
which files the agent is working with in real-time.

See protocol docs: [Following the Agent](https://agentclientprotocol.com/protocol/v2/draft/tool-calls#following-the-agent)`, type: "object", properties: { path: { description: "The absolute file path being accessed or modified.", allOf: [{ $ref: "#/$defs/AbsolutePath" }] }, line: { description: "Optional line number within the file.", type: ["integer", "null"], format: "uint32", minimum: 0, "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["path"] };
function pt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = pt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.path === void 0 && (n = "path")) return pt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.path !== void 0) {
      let d = t;
      if (typeof a.path != "string") return pt.errors = [{ instancePath: s + "/path", schemaPath: "#/$defs/AbsolutePath/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) {
      if (a.line !== void 0) {
        let r = a.line, P = t;
        if (!(typeof r == "number" && !(r % 1) && !isNaN(r)) && r !== null) return pt.errors = [{ instancePath: s + "/line", schemaPath: "#/properties/line/type", keyword: "type", params: { type: ds.properties.line.type }, message: "must be integer,null" }], false;
        if (t === P && typeof r == "number" && (r < 0 || isNaN(r))) return pt.errors = [{ instancePath: s + "/line", schemaPath: "#/properties/line/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }], false;
        var i = P === t;
      } else var i = true;
      if (i) if (a._meta !== void 0) {
        let r = a._meta, P = t;
        if (!(r && typeof r == "object" && !Array.isArray(r)) && r !== null) return pt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: ds.properties._meta.type }, message: "must be object,null" }], false;
        var i = P === t;
      } else var i = true;
    }
  } else return pt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return pt.errors = e, t === 0;
}
H(pt, "rt"), pt.evaluated = { props: { path: true, line: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function ne(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ne.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let k;
    if (a.toolCallId === void 0 && (k = "toolCallId")) return ne.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: k }, message: "must have required property '" + k + "'" }], false;
    if (a.toolCallId !== void 0) {
      let y = t;
      if (typeof a.toolCallId != "string") return ne.errors = [{ instancePath: s + "/toolCallId", schemaPath: "#/$defs/ToolCallId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = y === t;
    } else var i = true;
    if (i) {
      if (a.name !== void 0) {
        let u = a.name, w = t;
        if (typeof u != "string" && u !== null) return ne.errors = [{ instancePath: s + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: Ra.properties.name.type }, message: "must be string,null" }], false;
        var i = w === t;
      } else var i = true;
      if (i) {
        if (a.title !== void 0) {
          let w = a.title, T = t;
          if (typeof w != "string" && w !== null) return ne.errors = [{ instancePath: s + "/title", schemaPath: "#/properties/title/type", keyword: "type", params: { type: Ra.properties.title.type }, message: "must be string,null" }], false;
          var i = T === t;
        } else var i = true;
        if (i) {
          if (a.kind !== void 0) {
            let T = a.kind, b = t, D = t, _ = false, A = t, O = t, g = false, v = t;
            if (typeof T != "string") {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              e === null ? e = [B] : e.push(B), t++;
            }
            if (T !== "read") {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf/0/const", keyword: "const", params: { allowedValue: "read" }, message: "must be equal to constant" };
              e === null ? e = [B] : e.push(B), t++;
            }
            var n = v === t;
            g = g || n;
            let h = t;
            if (typeof T != "string") {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf/1/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              e === null ? e = [B] : e.push(B), t++;
            }
            if (T !== "edit") {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf/1/const", keyword: "const", params: { allowedValue: "edit" }, message: "must be equal to constant" };
              e === null ? e = [B] : e.push(B), t++;
            }
            var n = h === t;
            g = g || n;
            let j = t;
            if (typeof T != "string") {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              e === null ? e = [B] : e.push(B), t++;
            }
            if (T !== "delete") {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf/2/const", keyword: "const", params: { allowedValue: "delete" }, message: "must be equal to constant" };
              e === null ? e = [B] : e.push(B), t++;
            }
            var n = j === t;
            g = g || n;
            let q = t;
            if (typeof T != "string") {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf/3/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              e === null ? e = [B] : e.push(B), t++;
            }
            if (T !== "move") {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf/3/const", keyword: "const", params: { allowedValue: "move" }, message: "must be equal to constant" };
              e === null ? e = [B] : e.push(B), t++;
            }
            var n = q === t;
            g = g || n;
            let I = t;
            if (typeof T != "string") {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf/4/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              e === null ? e = [B] : e.push(B), t++;
            }
            if (T !== "search") {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf/4/const", keyword: "const", params: { allowedValue: "search" }, message: "must be equal to constant" };
              e === null ? e = [B] : e.push(B), t++;
            }
            var n = I === t;
            g = g || n;
            let x = t;
            if (typeof T != "string") {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf/5/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              e === null ? e = [B] : e.push(B), t++;
            }
            if (T !== "execute") {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf/5/const", keyword: "const", params: { allowedValue: "execute" }, message: "must be equal to constant" };
              e === null ? e = [B] : e.push(B), t++;
            }
            var n = x === t;
            g = g || n;
            let M = t;
            if (typeof T != "string") {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf/6/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              e === null ? e = [B] : e.push(B), t++;
            }
            if (T !== "think") {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf/6/const", keyword: "const", params: { allowedValue: "think" }, message: "must be equal to constant" };
              e === null ? e = [B] : e.push(B), t++;
            }
            var n = M === t;
            g = g || n;
            let V = t;
            if (typeof T != "string") {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf/7/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              e === null ? e = [B] : e.push(B), t++;
            }
            if (T !== "fetch") {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf/7/const", keyword: "const", params: { allowedValue: "fetch" }, message: "must be equal to constant" };
              e === null ? e = [B] : e.push(B), t++;
            }
            var n = V === t;
            g = g || n;
            let z = t;
            if (typeof T != "string") {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf/8/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              e === null ? e = [B] : e.push(B), t++;
            }
            if (T !== "switch_mode") {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf/8/const", keyword: "const", params: { allowedValue: "switch_mode" }, message: "must be equal to constant" };
              e === null ? e = [B] : e.push(B), t++;
            }
            var n = z === t;
            g = g || n;
            let N = t;
            if (typeof T != "string") {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf/9/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              e === null ? e = [B] : e.push(B), t++;
            }
            if (T !== "other") {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf/9/const", keyword: "const", params: { allowedValue: "other" }, message: "must be equal to constant" };
              e === null ? e = [B] : e.push(B), t++;
            }
            var n = N === t;
            g = g || n;
            let G = t;
            if (typeof T != "string") {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf/10/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              e === null ? e = [B] : e.push(B), t++;
            }
            var n = G === t;
            if (g = g || n, g) t = O, e !== null && (O ? e.length = O : e = null);
            else {
              let B = { instancePath: s + "/kind", schemaPath: "#/$defs/ToolKind/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
              e === null ? e = [B] : e.push(B), t++;
            }
            var d = A === t;
            _ = _ || d;
            let L = t;
            if (T !== null) {
              let B = { instancePath: s + "/kind", schemaPath: "#/properties/kind/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
              e === null ? e = [B] : e.push(B), t++;
            }
            var d = L === t;
            if (_ = _ || d, _) t = D, e !== null && (D ? e.length = D : e = null);
            else {
              let B = { instancePath: s + "/kind", schemaPath: "#/properties/kind/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
              return e === null ? e = [B] : e.push(B), t++, ne.errors = e, false;
            }
            var i = b === t;
          } else var i = true;
          if (i) {
            if (a.status !== void 0) {
              let b = a.status, D = t, _ = t, A = false, O = t, g = t, v = false, h = t;
              if (typeof b != "string") {
                let N = { instancePath: s + "/status", schemaPath: "#/$defs/ToolCallStatus/anyOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [N] : e.push(N), t++;
              }
              if (b !== "pending") {
                let N = { instancePath: s + "/status", schemaPath: "#/$defs/ToolCallStatus/anyOf/0/const", keyword: "const", params: { allowedValue: "pending" }, message: "must be equal to constant" };
                e === null ? e = [N] : e.push(N), t++;
              }
              var r = h === t;
              v = v || r;
              let j = t;
              if (typeof b != "string") {
                let N = { instancePath: s + "/status", schemaPath: "#/$defs/ToolCallStatus/anyOf/1/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [N] : e.push(N), t++;
              }
              if (b !== "in_progress") {
                let N = { instancePath: s + "/status", schemaPath: "#/$defs/ToolCallStatus/anyOf/1/const", keyword: "const", params: { allowedValue: "in_progress" }, message: "must be equal to constant" };
                e === null ? e = [N] : e.push(N), t++;
              }
              var r = j === t;
              v = v || r;
              let q = t;
              if (typeof b != "string") {
                let N = { instancePath: s + "/status", schemaPath: "#/$defs/ToolCallStatus/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [N] : e.push(N), t++;
              }
              if (b !== "completed") {
                let N = { instancePath: s + "/status", schemaPath: "#/$defs/ToolCallStatus/anyOf/2/const", keyword: "const", params: { allowedValue: "completed" }, message: "must be equal to constant" };
                e === null ? e = [N] : e.push(N), t++;
              }
              var r = q === t;
              v = v || r;
              let I = t;
              if (typeof b != "string") {
                let N = { instancePath: s + "/status", schemaPath: "#/$defs/ToolCallStatus/anyOf/3/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [N] : e.push(N), t++;
              }
              if (b !== "failed") {
                let N = { instancePath: s + "/status", schemaPath: "#/$defs/ToolCallStatus/anyOf/3/const", keyword: "const", params: { allowedValue: "failed" }, message: "must be equal to constant" };
                e === null ? e = [N] : e.push(N), t++;
              }
              var r = I === t;
              v = v || r;
              let x = t;
              if (typeof b != "string") {
                let N = { instancePath: s + "/status", schemaPath: "#/$defs/ToolCallStatus/anyOf/4/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [N] : e.push(N), t++;
              }
              if (b !== "cancelled") {
                let N = { instancePath: s + "/status", schemaPath: "#/$defs/ToolCallStatus/anyOf/4/const", keyword: "const", params: { allowedValue: "cancelled" }, message: "must be equal to constant" };
                e === null ? e = [N] : e.push(N), t++;
              }
              var r = x === t;
              v = v || r;
              let M = t;
              if (typeof b != "string") {
                let N = { instancePath: s + "/status", schemaPath: "#/$defs/ToolCallStatus/anyOf/5/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [N] : e.push(N), t++;
              }
              var r = M === t;
              if (v = v || r, v) t = g, e !== null && (g ? e.length = g : e = null);
              else {
                let N = { instancePath: s + "/status", schemaPath: "#/$defs/ToolCallStatus/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                e === null ? e = [N] : e.push(N), t++;
              }
              var P = O === t;
              A = A || P;
              let V = t;
              if (b !== null) {
                let N = { instancePath: s + "/status", schemaPath: "#/properties/status/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                e === null ? e = [N] : e.push(N), t++;
              }
              var P = V === t;
              if (A = A || P, A) t = _, e !== null && (_ ? e.length = _ : e = null);
              else {
                let N = { instancePath: s + "/status", schemaPath: "#/properties/status/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                return e === null ? e = [N] : e.push(N), t++, ne.errors = e, false;
              }
              var i = D === t;
            } else var i = true;
            if (i) {
              if (a.content !== void 0) {
                let D = a.content, _ = t;
                if (!Array.isArray(D) && D !== null) return ne.errors = [{ instancePath: s + "/content", schemaPath: "#/properties/content/type", keyword: "type", params: { type: Ra.properties.content.type }, message: "must be array,null" }], false;
                if (t === _ && Array.isArray(D)) {
                  var c = true;
                  let O = D.length;
                  for (let g = 0; g < O; g++) {
                    let v = t;
                    Ut(D[g], { instancePath: s + "/content/" + g, parentData: D, parentDataProperty: g, rootData: $, dynamicAnchors: U }) || (e = e === null ? Ut.errors : e.concat(Ut.errors), t = e.length);
                    var c = v === t;
                    if (!c) break;
                  }
                }
                var i = _ === t;
              } else var i = true;
              if (i) {
                if (a.locations !== void 0) {
                  let _ = a.locations, A = t;
                  if (!Array.isArray(_) && _ !== null) return ne.errors = [{ instancePath: s + "/locations", schemaPath: "#/properties/locations/type", keyword: "type", params: { type: Ra.properties.locations.type }, message: "must be array,null" }], false;
                  if (t === A && Array.isArray(_)) {
                    var f = true;
                    let g = _.length;
                    for (let v = 0; v < g; v++) {
                      let h = t;
                      pt(_[v], { instancePath: s + "/locations/" + v, parentData: _, parentDataProperty: v, rootData: $, dynamicAnchors: U }) || (e = e === null ? pt.errors : e.concat(pt.errors), t = e.length);
                      var f = h === t;
                      if (!f) break;
                    }
                  }
                  var i = A === t;
                } else var i = true;
                if (i) if (a._meta !== void 0) {
                  let _ = a._meta, A = t;
                  if (!(_ && typeof _ == "object" && !Array.isArray(_)) && _ !== null) return ne.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Ra.properties._meta.type }, message: "must be object,null" }], false;
                  var i = A === t;
                } else var i = true;
              }
            }
          }
        }
      }
    }
  } else return ne.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return ne.errors = e, t === 0;
}
H(ne, "ae"), ne.evaluated = { props: { toolCallId: true, name: true, title: true, kind: true, status: true, content: true, locations: true, rawInput: true, rawOutput: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function ea(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ea.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let i;
    if (a.toolCall === void 0 && (i = "toolCall")) return ea.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: i }, message: "must have required property '" + i + "'" }], false;
    a.toolCall !== void 0 && (ne(a.toolCall, { instancePath: s + "/toolCall", parentData: a, parentDataProperty: "toolCall", rootData: $, dynamicAnchors: U }) || (e = e === null ? ne.errors : e.concat(ne.errors), t = e.length));
  } else return ea.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return ea.errors = e, t === 0;
}
H(ea, "es"), ea.evaluated = { props: { toolCall: true }, dynamicProps: false, dynamicItems: false };
var vr = { description: "Permission request details for a command.", type: "object", properties: { command: { description: "The command that would be run if permission is granted.", type: "string" }, cwd: { description: "The absolute working directory for the command.", allOf: [{ $ref: "#/$defs/AbsolutePath" }] }, toolCallId: { description: "The associated tool call, when known. Omitted and `null` are equivalent.", anyOf: [{ $ref: "#/$defs/ToolCallId" }, { type: "null" }], "x-deserialize-default-on-error": true }, terminalId: { description: "The associated terminal, when already known. Omitted and `null` are equivalent.", anyOf: [{ $ref: "#/$defs/TerminalId" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. Omitted and \`null\` are equivalent and mean no subject metadata was provided.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["command", "cwd"] };
function Ze(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Ze.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let r;
    if (a.command === void 0 && (r = "command") || a.cwd === void 0 && (r = "cwd")) return Ze.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: r }, message: "must have required property '" + r + "'" }], false;
    if (a.command !== void 0) {
      let P = t;
      if (typeof a.command != "string") return Ze.errors = [{ instancePath: s + "/command", schemaPath: "#/properties/command/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = P === t;
    } else var i = true;
    if (i) {
      if (a.cwd !== void 0) {
        let c = t;
        if (typeof a.cwd != "string") return Ze.errors = [{ instancePath: s + "/cwd", schemaPath: "#/$defs/AbsolutePath/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = c === t;
      } else var i = true;
      if (i) {
        if (a.toolCallId !== void 0) {
          let f = a.toolCallId, k = t, y = t, u = false, w = t;
          if (typeof f != "string") {
            let D = { instancePath: s + "/toolCallId", schemaPath: "#/$defs/ToolCallId/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [D] : e.push(D), t++;
          }
          var n = w === t;
          u = u || n;
          let T = t;
          if (f !== null) {
            let D = { instancePath: s + "/toolCallId", schemaPath: "#/properties/toolCallId/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
            e === null ? e = [D] : e.push(D), t++;
          }
          var n = T === t;
          if (u = u || n, u) t = y, e !== null && (y ? e.length = y : e = null);
          else {
            let D = { instancePath: s + "/toolCallId", schemaPath: "#/properties/toolCallId/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            return e === null ? e = [D] : e.push(D), t++, Ze.errors = e, false;
          }
          var i = k === t;
        } else var i = true;
        if (i) {
          if (a.terminalId !== void 0) {
            let k = a.terminalId, y = t, u = t, w = false, T = t;
            if (typeof k != "string") {
              let _ = { instancePath: s + "/terminalId", schemaPath: "#/$defs/TerminalId/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              e === null ? e = [_] : e.push(_), t++;
            }
            var d = T === t;
            w = w || d;
            let b = t;
            if (k !== null) {
              let _ = { instancePath: s + "/terminalId", schemaPath: "#/properties/terminalId/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
              e === null ? e = [_] : e.push(_), t++;
            }
            var d = b === t;
            if (w = w || d, w) t = u, e !== null && (u ? e.length = u : e = null);
            else {
              let _ = { instancePath: s + "/terminalId", schemaPath: "#/properties/terminalId/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
              return e === null ? e = [_] : e.push(_), t++, Ze.errors = e, false;
            }
            var i = y === t;
          } else var i = true;
          if (i) if (a._meta !== void 0) {
            let k = a._meta, y = t;
            if (!(k && typeof k == "object" && !Array.isArray(k)) && k !== null) return Ze.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: vr.properties._meta.type }, message: "must be object,null" }], false;
            var i = y === t;
          } else var i = true;
        }
      }
    }
  } else return Ze.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Ze.errors = e, t === 0;
}
H(Ze, "Fe"), Ze.evaluated = { props: { command: true, cwd: true, toolCallId: true, terminalId: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function da(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = da.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (ea(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? ea.errors : e.concat(ea.errors), t = e.length), t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let O;
    if (a.type === void 0 && (O = "type")) {
      let g = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: O }, message: "must have required property '" + O + "'" };
      e === null ? e = [g] : e.push(g), t++;
    } else if (a.type !== void 0) {
      let g = a.type;
      if (typeof g != "string") {
        let v = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [v] : e.push(v), t++;
      }
      if (g !== "tool_call") {
        let v = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/const", keyword: "const", params: { allowedValue: "tool_call" }, message: "must be equal to constant" };
        e === null ? e = [v] : e.push(v), t++;
      }
    }
  } else {
    let O = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [O] : e.push(O), t++;
  }
  var A = d === t;
  if (n = n || A, A) {
    var r = {};
    r.type = true, r.toolCall = true;
  }
  let P = t;
  if (Ze(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Ze.errors : e.concat(Ze.errors), t = e.length), t === P) if (a && typeof a == "object" && !Array.isArray(a)) {
    let O;
    if (a.type === void 0 && (O = "type")) {
      let g = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: O }, message: "must have required property '" + O + "'" };
      e === null ? e = [g] : e.push(g), t++;
    } else if (a.type !== void 0) {
      let g = a.type;
      if (typeof g != "string") {
        let v = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [v] : e.push(v), t++;
      }
      if (g !== "command") {
        let v = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/const", keyword: "const", params: { allowedValue: "command" }, message: "must be equal to constant" };
        e === null ? e = [v] : e.push(v), t++;
      }
    }
  } else {
    let O = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [O] : e.push(O), t++;
  }
  var A = P === t;
  n = n || A, A && r !== true && (r = r || {}, r.type = true, r.command = true, r.cwd = true, r.toolCallId = true, r.terminalId = true, r._meta = true);
  let c = t, f = t, k = t, y = t, u = false, w = t;
  if (t === w) if (a && typeof a == "object" && !Array.isArray(a)) {
    let O;
    if (a.type === void 0 && (O = "type")) {
      let g = {};
      e === null ? e = [g] : e.push(g), t++;
    } else if (a.type !== void 0) {
      let g = a.type;
      if (typeof g != "string") {
        let v = {};
        e === null ? e = [v] : e.push(v), t++;
      }
      if (g !== "tool_call") {
        let v = {};
        e === null ? e = [v] : e.push(v), t++;
      }
    }
  } else {
    let O = {};
    e === null ? e = [O] : e.push(O), t++;
  }
  var D = w === t;
  if (u = u || D, D) {
    var T = {};
    T.type = true;
  }
  let b = t;
  if (t === b) if (a && typeof a == "object" && !Array.isArray(a)) {
    let O;
    if (a.type === void 0 && (O = "type")) {
      let g = {};
      e === null ? e = [g] : e.push(g), t++;
    } else if (a.type !== void 0) {
      let g = a.type;
      if (typeof g != "string") {
        let v = {};
        e === null ? e = [v] : e.push(v), t++;
      }
      if (g !== "command") {
        let v = {};
        e === null ? e = [v] : e.push(v), t++;
      }
    }
  } else {
    let O = {};
    e === null ? e = [O] : e.push(O), t++;
  }
  var D = b === t;
  if (u = u || D, D && T !== true && (T = T || {}, T.type = true), u) t = y, e !== null && (y ? e.length = y : e = null);
  else {
    let O = {};
    e === null ? e = [O] : e.push(O), t++;
  }
  var _ = k === t;
  if (_) {
    let O = { instancePath: s, schemaPath: "#/anyOf/2/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [O] : e.push(O), t++;
  } else t = f, e !== null && (f ? e.length = f : e = null);
  if (t === c) if (a && typeof a == "object" && !Array.isArray(a)) {
    let O;
    if (a.type === void 0 && (O = "type")) {
      let g = { instancePath: s, schemaPath: "#/anyOf/2/required", keyword: "required", params: { missingProperty: O }, message: "must have required property '" + O + "'" };
      e === null ? e = [g] : e.push(g), t++;
    } else if (a.type !== void 0 && typeof a.type != "string") {
      let g = { instancePath: s + "/type", schemaPath: "#/anyOf/2/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
      e === null ? e = [g] : e.push(g), t++;
    }
  } else {
    let O = { instancePath: s, schemaPath: "#/anyOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [O] : e.push(O), t++;
  }
  var A = c === t;
  if (n = n || A, A && r !== true && (r = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let O = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [O] : e.push(O), t++, da.errors = e, false;
  }
  return da.errors = e, o.props = r, t === 0;
}
H(da, "os"), da.evaluated = { dynamicProps: true, dynamicItems: false };
var Pr = { description: "An option presented to the user when requesting permission.", type: "object", properties: { optionId: { description: "Unique identifier for this permission option.", allOf: [{ $ref: "#/$defs/PermissionOptionId" }] }, name: { description: "Human-readable label to display to the user.", type: "string" }, kind: { description: "Hint about the nature of this permission option.", allOf: [{ $ref: "#/$defs/PermissionOptionKind" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["optionId", "name", "kind"] };
function lt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = lt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let d;
    if (a.optionId === void 0 && (d = "optionId") || a.name === void 0 && (d = "name") || a.kind === void 0 && (d = "kind")) return lt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], false;
    if (a.optionId !== void 0) {
      let r = t;
      if (typeof a.optionId != "string") return lt.errors = [{ instancePath: s + "/optionId", schemaPath: "#/$defs/PermissionOptionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = r === t;
    } else var i = true;
    if (i) {
      if (a.name !== void 0) {
        let P = t;
        if (typeof a.name != "string") return lt.errors = [{ instancePath: s + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = P === t;
      } else var i = true;
      if (i) {
        if (a.kind !== void 0) {
          let c = a.kind, f = t, k = t, y = false, u = t;
          if (typeof c != "string") {
            let A = { instancePath: s + "/kind", schemaPath: "#/$defs/PermissionOptionKind/anyOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [A] : e.push(A), t++;
          }
          if (c !== "allow_once") {
            let A = { instancePath: s + "/kind", schemaPath: "#/$defs/PermissionOptionKind/anyOf/0/const", keyword: "const", params: { allowedValue: "allow_once" }, message: "must be equal to constant" };
            e === null ? e = [A] : e.push(A), t++;
          }
          var n = u === t;
          y = y || n;
          let w = t;
          if (typeof c != "string") {
            let A = { instancePath: s + "/kind", schemaPath: "#/$defs/PermissionOptionKind/anyOf/1/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [A] : e.push(A), t++;
          }
          if (c !== "allow_always") {
            let A = { instancePath: s + "/kind", schemaPath: "#/$defs/PermissionOptionKind/anyOf/1/const", keyword: "const", params: { allowedValue: "allow_always" }, message: "must be equal to constant" };
            e === null ? e = [A] : e.push(A), t++;
          }
          var n = w === t;
          y = y || n;
          let T = t;
          if (typeof c != "string") {
            let A = { instancePath: s + "/kind", schemaPath: "#/$defs/PermissionOptionKind/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [A] : e.push(A), t++;
          }
          if (c !== "reject_once") {
            let A = { instancePath: s + "/kind", schemaPath: "#/$defs/PermissionOptionKind/anyOf/2/const", keyword: "const", params: { allowedValue: "reject_once" }, message: "must be equal to constant" };
            e === null ? e = [A] : e.push(A), t++;
          }
          var n = T === t;
          y = y || n;
          let b = t;
          if (typeof c != "string") {
            let A = { instancePath: s + "/kind", schemaPath: "#/$defs/PermissionOptionKind/anyOf/3/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [A] : e.push(A), t++;
          }
          if (c !== "reject_always") {
            let A = { instancePath: s + "/kind", schemaPath: "#/$defs/PermissionOptionKind/anyOf/3/const", keyword: "const", params: { allowedValue: "reject_always" }, message: "must be equal to constant" };
            e === null ? e = [A] : e.push(A), t++;
          }
          var n = b === t;
          y = y || n;
          let D = t;
          if (typeof c != "string") {
            let A = { instancePath: s + "/kind", schemaPath: "#/$defs/PermissionOptionKind/anyOf/4/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [A] : e.push(A), t++;
          }
          var n = D === t;
          if (y = y || n, y) t = k, e !== null && (k ? e.length = k : e = null);
          else {
            let A = { instancePath: s + "/kind", schemaPath: "#/$defs/PermissionOptionKind/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            return e === null ? e = [A] : e.push(A), t++, lt.errors = e, false;
          }
          var i = f === t;
        } else var i = true;
        if (i) if (a._meta !== void 0) {
          let c = a._meta, f = t;
          if (!(c && typeof c == "object" && !Array.isArray(c)) && c !== null) return lt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Pr.properties._meta.type }, message: "must be object,null" }], false;
          var i = f === t;
        } else var i = true;
      }
    }
  } else return lt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return lt.errors = e, t === 0;
}
H(lt, "nt"), lt.evaluated = { props: { optionId: true, name: true, kind: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function Qe(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Qe.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let r;
    if (a.sessionId === void 0 && (r = "sessionId") || a.title === void 0 && (r = "title") || a.options === void 0 && (r = "options")) return Qe.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: r }, message: "must have required property '" + r + "'" }], false;
    if (a.sessionId !== void 0) {
      let P = t;
      if (typeof a.sessionId != "string") return Qe.errors = [{ instancePath: s + "/sessionId", schemaPath: "#/$defs/SessionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = P === t;
    } else var i = true;
    if (i) {
      if (a.title !== void 0) {
        let c = t;
        if (typeof a.title != "string") return Qe.errors = [{ instancePath: s + "/title", schemaPath: "#/properties/title/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = c === t;
      } else var i = true;
      if (i) {
        if (a.description !== void 0) {
          let f = a.description, k = t;
          if (typeof f != "string" && f !== null) return Qe.errors = [{ instancePath: s + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: ls.properties.description.type }, message: "must be string,null" }], false;
          var i = k === t;
        } else var i = true;
        if (i) {
          if (a.subject !== void 0) {
            let k = a.subject, y = t, u = t, w = false, T = t;
            da(k, { instancePath: s + "/subject", parentData: a, parentDataProperty: "subject", rootData: $, dynamicAnchors: U }) || (e = e === null ? da.errors : e.concat(da.errors), t = e.length);
            var n = T === t;
            w = w || n;
            let b = t;
            if (k !== null) {
              let _ = { instancePath: s + "/subject", schemaPath: "#/properties/subject/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
              e === null ? e = [_] : e.push(_), t++;
            }
            var n = b === t;
            if (w = w || n, w) t = u, e !== null && (u ? e.length = u : e = null);
            else {
              let _ = { instancePath: s + "/subject", schemaPath: "#/properties/subject/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
              return e === null ? e = [_] : e.push(_), t++, Qe.errors = e, false;
            }
            var i = y === t;
          } else var i = true;
          if (i) {
            if (a.options !== void 0) {
              let y = a.options, u = t;
              if (t === u) if (Array.isArray(y)) {
                if (y.length < 1) return Qe.errors = [{ instancePath: s + "/options", schemaPath: "#/properties/options/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" }], false;
                {
                  var d = true;
                  let T = y.length;
                  for (let b = 0; b < T; b++) {
                    let D = t;
                    lt(y[b], { instancePath: s + "/options/" + b, parentData: y, parentDataProperty: b, rootData: $, dynamicAnchors: U }) || (e = e === null ? lt.errors : e.concat(lt.errors), t = e.length);
                    var d = D === t;
                    if (!d) break;
                  }
                }
              } else return Qe.errors = [{ instancePath: s + "/options", schemaPath: "#/properties/options/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
              var i = u === t;
            } else var i = true;
            if (i) if (a._meta !== void 0) {
              let y = a._meta, u = t;
              if (!(y && typeof y == "object" && !Array.isArray(y)) && y !== null) return Qe.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: ls.properties._meta.type }, message: "must be object,null" }], false;
              var i = u === t;
            } else var i = true;
          }
        }
      }
    }
  } else return Qe.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Qe.errors = e, t === 0;
}
H(Qe, "Le"), Qe.evaluated = { props: { sessionId: true, title: true, description: true, subject: true, options: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var br = Ee;
var kr = { description: `Request parameters for resuming an existing session.

Resumes an existing session and optionally replays retained conversation
history according to \`replayFrom\`.`, type: "object", properties: { sessionId: { description: "The ID of the session to resume.", allOf: [{ $ref: "#/$defs/SessionId" }] }, cwd: { description: "The working directory for this session. Must be an absolute path.", allOf: [{ $ref: "#/$defs/AbsolutePath" }] }, additionalDirectories: { description: `Additional workspace roots to activate for this session. Each path must be absolute.

When omitted or empty, no additional roots are activated. When non-empty,
this is the complete resulting additional-root list for the resumed
session. It may differ from any previously used or reported list as long as
the request \`cwd\` matches the session's \`cwd\`.`, type: "array", items: { $ref: "#/$defs/AbsolutePath" } }, mcpServers: { description: "List of MCP servers to connect to for this session.", type: "array", items: { $ref: "#/$defs/McpServer" } }, replayFrom: { description: `Inclusive cursor describing where conversation replay should begin.

Optional. Omitted or \`null\` both mean the Agent should resume without
replaying previous conversation history. Replay cursors are inclusive:
replay includes the position identified by the cursor. Supplying
\`{ "type": "start" }\` means the Agent should replay all retained
conversation history before responding.

Agents MUST reject unsupported cursor types or malformed cursor values
with \`-32602\` (Invalid params), rather than substituting another cursor
or resuming without replay.`, anyOf: [{ $ref: "#/$defs/ReplayFrom" }, { type: "null" }] }, systemPrompt: { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

System-level instructions for the resumed session.

Optional. Omitted and \`null\` are equivalent; the Agent may then keep a
system prompt it stored with the session or use its default instructions.
Clients MUST only send this when the Agent advertises
\`session.systemPrompt\`, and SHOULD send the same value they used when the
session was created.`, anyOf: [{ $ref: "#/$defs/SystemPrompt" }, { type: "null" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["sessionId", "cwd"], "x-side": "agent", "x-method": "session/resume" };
var wr = { description: `Inclusive cursor describing where replayed session history should begin.

Replay includes the position identified by the cursor.`, anyOf: [{ description: "Replay all retained conversation history from its first replayable entry.", type: "object", properties: { type: { type: "string", const: "start" } }, required: ["type"], allOf: [{ $ref: "#/$defs/ReplayFromStart" }] }, { title: "other", description: `Custom or future replay cursor.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

Intermediaries SHOULD preserve the raw payload when storing, replaying,
proxying, or forwarding requests. Agents that do not support this cursor
MUST reject the request with \`-32602\` (Invalid params), rather than
substituting another cursor or resuming without replay.`, type: "object", properties: { type: { description: "Custom or future replay cursor type.\n\nValues beginning with `_` are reserved for implementation-specific\nextensions. Unknown values that do not begin with `_` are reserved for\nfuture ACP variants.", type: "string" }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["type"], not: { anyOf: [{ type: "object", properties: { type: { type: "string", const: "start" } }, required: ["type"] }] }, additionalProperties: true }] };
var Ar = { description: "Inclusive replay cursor requesting replay from the start of retained conversation history.", type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
function ya(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ya.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (t === t) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a._meta !== void 0) {
      let A = a._meta;
      if (!(A && typeof A == "object" && !Array.isArray(A)) && A !== null) {
        let O = { instancePath: s + "/_meta", schemaPath: "#/$defs/ReplayFromStart/properties/_meta/type", keyword: "type", params: { type: Ar.properties._meta.type }, message: "must be object,null" };
        e === null ? e = [O] : e.push(O), t++;
      }
    }
  } else {
    let A = { instancePath: s, schemaPath: "#/$defs/ReplayFromStart/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [A] : e.push(A), t++;
  }
  if (t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let A;
    if (a.type === void 0 && (A = "type")) {
      let O = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: A }, message: "must have required property '" + A + "'" };
      e === null ? e = [O] : e.push(O), t++;
    } else if (a.type !== void 0) {
      let O = a.type;
      if (typeof O != "string") {
        let g = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [g] : e.push(g), t++;
      }
      if (O !== "start") {
        let g = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/const", keyword: "const", params: { allowedValue: "start" }, message: "must be equal to constant" };
        e === null ? e = [g] : e.push(g), t++;
      }
    }
  } else {
    let A = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [A] : e.push(A), t++;
  }
  var _ = d === t;
  if (n = n || _, _) {
    var r = {};
    r.type = true, r._meta = true;
  }
  let P = t, c = t, f = t, k = t, y = false, u = t;
  if (t === u) if (a && typeof a == "object" && !Array.isArray(a)) {
    let A;
    if (a.type === void 0 && (A = "type")) {
      let O = {};
      e === null ? e = [O] : e.push(O), t++;
    } else if (a.type !== void 0) {
      let O = a.type;
      if (typeof O != "string") {
        let g = {};
        e === null ? e = [g] : e.push(g), t++;
      }
      if (O !== "start") {
        let g = {};
        e === null ? e = [g] : e.push(g), t++;
      }
    }
  } else {
    let A = {};
    e === null ? e = [A] : e.push(A), t++;
  }
  var w = u === t;
  if (y = y || w, w) {
    var T = {};
    T.type = true;
  }
  if (y) t = k, e !== null && (k ? e.length = k : e = null);
  else {
    let A = {};
    e === null ? e = [A] : e.push(A), t++;
  }
  var b = f === t;
  if (b) {
    let A = { instancePath: s, schemaPath: "#/anyOf/1/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [A] : e.push(A), t++;
  } else t = c, e !== null && (c ? e.length = c : e = null);
  if (t === P) if (a && typeof a == "object" && !Array.isArray(a)) {
    let A;
    if (a.type === void 0 && (A = "type")) {
      let O = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: A }, message: "must have required property '" + A + "'" };
      e === null ? e = [O] : e.push(O), t++;
    } else {
      if (a.type !== void 0) {
        let O = t;
        if (typeof a.type != "string") {
          let v = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [v] : e.push(v), t++;
        }
        var D = O === t;
      } else var D = true;
      if (D) if (a._meta !== void 0) {
        let O = a._meta, g = t;
        if (!(O && typeof O == "object" && !Array.isArray(O)) && O !== null) {
          let h = { instancePath: s + "/_meta", schemaPath: "#/anyOf/1/properties/_meta/type", keyword: "type", params: { type: wr.anyOf[1].properties._meta.type }, message: "must be object,null" };
          e === null ? e = [h] : e.push(h), t++;
        }
        var D = g === t;
      } else var D = true;
    }
  } else {
    let A = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [A] : e.push(A), t++;
  }
  var _ = P === t;
  if (n = n || _, _ && r !== true && (r = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let A = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [A] : e.push(A), t++, ya.errors = e, false;
  }
  return ya.errors = e, o.props = r, t === 0;
}
H(ya, "ls"), ya.evaluated = { dynamicProps: true, dynamicItems: false };
function Ee(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Ee.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let f;
    if (a.sessionId === void 0 && (f = "sessionId") || a.cwd === void 0 && (f = "cwd")) return Ee.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: f }, message: "must have required property '" + f + "'" }], false;
    if (a.sessionId !== void 0) {
      let k = t;
      if (typeof a.sessionId != "string") return Ee.errors = [{ instancePath: s + "/sessionId", schemaPath: "#/$defs/SessionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = k === t;
    } else var i = true;
    if (i) {
      if (a.cwd !== void 0) {
        let y = t;
        if (typeof a.cwd != "string") return Ee.errors = [{ instancePath: s + "/cwd", schemaPath: "#/$defs/AbsolutePath/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = y === t;
      } else var i = true;
      if (i) {
        if (a.additionalDirectories !== void 0) {
          let u = a.additionalDirectories, w = t;
          if (t === w) if (Array.isArray(u)) {
            var n = true;
            let b = u.length;
            for (let D = 0; D < b; D++) {
              let _ = t;
              if (typeof u[D] != "string") return Ee.errors = [{ instancePath: s + "/additionalDirectories/" + D, schemaPath: "#/$defs/AbsolutePath/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
              var n = _ === t;
              if (!n) break;
            }
          } else return Ee.errors = [{ instancePath: s + "/additionalDirectories", schemaPath: "#/properties/additionalDirectories/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
          var i = w === t;
        } else var i = true;
        if (i) {
          if (a.mcpServers !== void 0) {
            let w = a.mcpServers, T = t;
            if (t === T) if (Array.isArray(w)) {
              var d = true;
              let D = w.length;
              for (let _ = 0; _ < D; _++) {
                let A = t;
                He(w[_], { instancePath: s + "/mcpServers/" + _, parentData: w, parentDataProperty: _, rootData: $, dynamicAnchors: U }) || (e = e === null ? He.errors : e.concat(He.errors), t = e.length);
                var d = A === t;
                if (!d) break;
              }
            } else return Ee.errors = [{ instancePath: s + "/mcpServers", schemaPath: "#/properties/mcpServers/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
            var i = T === t;
          } else var i = true;
          if (i) {
            if (a.replayFrom !== void 0) {
              let T = a.replayFrom, b = t, D = t, _ = false, A = t;
              ya(T, { instancePath: s + "/replayFrom", parentData: a, parentDataProperty: "replayFrom", rootData: $, dynamicAnchors: U }) || (e = e === null ? ya.errors : e.concat(ya.errors), t = e.length);
              var r = A === t;
              _ = _ || r;
              let O = t;
              if (T !== null) {
                let v = { instancePath: s + "/replayFrom", schemaPath: "#/properties/replayFrom/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                e === null ? e = [v] : e.push(v), t++;
              }
              var r = O === t;
              if (_ = _ || r, _) t = D, e !== null && (D ? e.length = D : e = null);
              else {
                let v = { instancePath: s + "/replayFrom", schemaPath: "#/properties/replayFrom/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                return e === null ? e = [v] : e.push(v), t++, Ee.errors = e, false;
              }
              var i = b === t;
            } else var i = true;
            if (i) {
              if (a.systemPrompt !== void 0) {
                let b = a.systemPrompt, D = t, _ = t, A = false, O = t;
                ue(b, { instancePath: s + "/systemPrompt", parentData: a, parentDataProperty: "systemPrompt", rootData: $, dynamicAnchors: U }) || (e = e === null ? ue.errors : e.concat(ue.errors), t = e.length);
                var c = O === t;
                if (A = A || c, c) {
                  var P = {};
                  P.mode = true, P.content = true, P._meta = true;
                }
                let g = t;
                if (b !== null) {
                  let h = { instancePath: s + "/systemPrompt", schemaPath: "#/properties/systemPrompt/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                  e === null ? e = [h] : e.push(h), t++;
                }
                var c = g === t;
                if (A = A || c, A) t = _, e !== null && (_ ? e.length = _ : e = null);
                else {
                  let h = { instancePath: s + "/systemPrompt", schemaPath: "#/properties/systemPrompt/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                  return e === null ? e = [h] : e.push(h), t++, Ee.errors = e, false;
                }
                var i = D === t;
              } else var i = true;
              if (i) if (a._meta !== void 0) {
                let b = a._meta, D = t;
                if (!(b && typeof b == "object" && !Array.isArray(b)) && b !== null) return Ee.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: kr.properties._meta.type }, message: "must be object,null" }], false;
                var i = D === t;
              } else var i = true;
            }
          }
        }
      }
    }
  } else return Ee.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Ee.errors = e, t === 0;
}
H(Ee, "Se"), Ee.evaluated = { props: { sessionId: true, cwd: true, additionalDirectories: true, mcpServers: true, replayFrom: true, systemPrompt: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Or = $t;
var jr = { description: "Request parameters for setting a session configuration option.", type: "object", properties: { sessionId: { description: "The ID of the session to set the configuration option for.", allOf: [{ $ref: "#/$defs/SessionId" }] }, configId: { description: "The ID of the configuration option to set.", allOf: [{ $ref: "#/$defs/SessionConfigId" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["sessionId", "configId"], anyOf: [{ description: 'A [`SessionConfigValueId`] string value (`type: "id"`).', type: "object", properties: { value: { description: "The value ID.", allOf: [{ $ref: "#/$defs/SessionConfigValueId" }] }, type: { type: "string", const: "id" } }, required: ["type", "value"] }, { description: 'A boolean value (`type: "boolean"`).', type: "object", properties: { value: { description: "The boolean value.", type: "boolean" }, type: { type: "string", const: "boolean" } }, required: ["type", "value"] }, { title: "other", description: "Custom or future session configuration option value payload.\n\nValues beginning with `_` are reserved for implementation-specific\nextensions. Unknown values that do not begin with `_` are reserved for\nfuture ACP variants.", type: "object", properties: { type: { description: "Custom or future session configuration option value type.\n\nValues beginning with `_` are reserved for implementation-specific\nextensions. Unknown values that do not begin with `_` are reserved for\nfuture ACP variants.", type: "string" }, value: { description: "Raw value payload for the custom or future value type." } }, required: ["type", "value"], not: { anyOf: [{ type: "object", properties: { type: { type: "string", const: "id" } }, required: ["type"] }, { type: "object", properties: { type: { type: "string", const: "boolean" } }, required: ["type"] }] }, additionalProperties: true }], "x-side": "agent", "x-method": "session/set_config_option" };
function $t(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = $t.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let h;
    if (a.type === void 0 && (h = "type") || a.value === void 0 && (h = "value")) {
      let j = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: h }, message: "must have required property '" + h + "'" };
      e === null ? e = [j] : e.push(j), t++;
    } else {
      if (a.value !== void 0) {
        let j = t;
        if (typeof a.value != "string") {
          let I = { instancePath: s + "/value", schemaPath: "#/$defs/SessionConfigValueId/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [I] : e.push(I), t++;
        }
        var r = j === t;
      } else var r = true;
      if (r) if (a.type !== void 0) {
        let j = a.type, q = t;
        if (typeof j != "string") {
          let x = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [x] : e.push(x), t++;
        }
        if (j !== "id") {
          let x = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/const", keyword: "const", params: { allowedValue: "id" }, message: "must be equal to constant" };
          e === null ? e = [x] : e.push(x), t++;
        }
        var r = q === t;
      } else var r = true;
    }
  } else {
    let h = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [h] : e.push(h), t++;
  }
  var g = d === t;
  if (n = n || g, g) {
    var P = {};
    P.value = true, P.type = true;
  }
  let c = t;
  if (t === c) if (a && typeof a == "object" && !Array.isArray(a)) {
    let h;
    if (a.type === void 0 && (h = "type") || a.value === void 0 && (h = "value")) {
      let j = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: h }, message: "must have required property '" + h + "'" };
      e === null ? e = [j] : e.push(j), t++;
    } else {
      if (a.value !== void 0) {
        let j = t;
        if (typeof a.value != "boolean") {
          let I = { instancePath: s + "/value", schemaPath: "#/anyOf/1/properties/value/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
          e === null ? e = [I] : e.push(I), t++;
        }
        var f = j === t;
      } else var f = true;
      if (f) if (a.type !== void 0) {
        let j = a.type, q = t;
        if (typeof j != "string") {
          let x = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [x] : e.push(x), t++;
        }
        if (j !== "boolean") {
          let x = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/const", keyword: "const", params: { allowedValue: "boolean" }, message: "must be equal to constant" };
          e === null ? e = [x] : e.push(x), t++;
        }
        var f = q === t;
      } else var f = true;
    }
  } else {
    let h = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [h] : e.push(h), t++;
  }
  var g = c === t;
  n = n || g, g && P !== true && (P = P || {}, P.value = true, P.type = true);
  let k = t, y = t, u = t, w = t, T = false, b = t;
  if (t === b) if (a && typeof a == "object" && !Array.isArray(a)) {
    let h;
    if (a.type === void 0 && (h = "type")) {
      let j = {};
      e === null ? e = [j] : e.push(j), t++;
    } else if (a.type !== void 0) {
      let j = a.type;
      if (typeof j != "string") {
        let q = {};
        e === null ? e = [q] : e.push(q), t++;
      }
      if (j !== "id") {
        let q = {};
        e === null ? e = [q] : e.push(q), t++;
      }
    }
  } else {
    let h = {};
    e === null ? e = [h] : e.push(h), t++;
  }
  var A = b === t;
  if (T = T || A, A) {
    var D = {};
    D.type = true;
  }
  let _ = t;
  if (t === _) if (a && typeof a == "object" && !Array.isArray(a)) {
    let h;
    if (a.type === void 0 && (h = "type")) {
      let j = {};
      e === null ? e = [j] : e.push(j), t++;
    } else if (a.type !== void 0) {
      let j = a.type;
      if (typeof j != "string") {
        let q = {};
        e === null ? e = [q] : e.push(q), t++;
      }
      if (j !== "boolean") {
        let q = {};
        e === null ? e = [q] : e.push(q), t++;
      }
    }
  } else {
    let h = {};
    e === null ? e = [h] : e.push(h), t++;
  }
  var A = _ === t;
  if (T = T || A, A && D !== true && (D = D || {}, D.type = true), T) t = w, e !== null && (w ? e.length = w : e = null);
  else {
    let h = {};
    e === null ? e = [h] : e.push(h), t++;
  }
  var O = u === t;
  if (O) {
    let h = { instancePath: s, schemaPath: "#/anyOf/2/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [h] : e.push(h), t++;
  } else t = y, e !== null && (y ? e.length = y : e = null);
  if (t === k) if (a && typeof a == "object" && !Array.isArray(a)) {
    let h;
    if (a.type === void 0 && (h = "type") || a.value === void 0 && (h = "value")) {
      let j = { instancePath: s, schemaPath: "#/anyOf/2/required", keyword: "required", params: { missingProperty: h }, message: "must have required property '" + h + "'" };
      e === null ? e = [j] : e.push(j), t++;
    } else if (a.type !== void 0 && typeof a.type != "string") {
      let j = { instancePath: s + "/type", schemaPath: "#/anyOf/2/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
      e === null ? e = [j] : e.push(j), t++;
    }
  } else {
    let h = { instancePath: s, schemaPath: "#/anyOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [h] : e.push(h), t++;
  }
  var g = k === t;
  if (n = n || g, g && P !== true && (P = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let h = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [h] : e.push(h), t++, $t.errors = e, false;
  }
  if (t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let h;
    if (a.sessionId === void 0 && (h = "sessionId") || a.configId === void 0 && (h = "configId")) return $t.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: h }, message: "must have required property '" + h + "'" }], false;
    if (P !== true && (P = P || {}, P.sessionId = true, P.configId = true, P._meta = true), a.sessionId !== void 0) {
      let j = t;
      if (typeof a.sessionId != "string") return $t.errors = [{ instancePath: s + "/sessionId", schemaPath: "#/$defs/SessionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var v = j === t;
    } else var v = true;
    if (v) {
      if (a.configId !== void 0) {
        let q = t;
        if (typeof a.configId != "string") return $t.errors = [{ instancePath: s + "/configId", schemaPath: "#/$defs/SessionConfigId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var v = q === t;
      } else var v = true;
      if (v) if (a._meta !== void 0) {
        let q = a._meta, I = t;
        if (!(q && typeof q == "object" && !Array.isArray(q)) && q !== null) return $t.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: jr.properties._meta.type }, message: "must be object,null" }], false;
        var v = I === t;
      } else var v = true;
    }
  } else return $t.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return $t.errors = e, o.props = P, t === 0;
}
H($t, "wt"), $t.evaluated = { dynamicProps: true, dynamicItems: false };
var _r = he;
var qr = { description: `Response to the \`initialize\` method.

Contains the negotiated protocol version and agent capabilities.

See protocol docs: [Initialization](https://agentclientprotocol.com/protocol/v2/draft/initialization)`, type: "object", properties: { protocolVersion: { description: `The protocol version the client specified if supported by the agent,
or the latest protocol version supported by the agent.

The client should disconnect, if it doesn't support this version.`, allOf: [{ $ref: "#/$defs/ProtocolVersion" }] }, info: { description: "Information about the implementation sending this initialize response.", allOf: [{ $ref: "#/$defs/Implementation" }] }, capabilities: { description: "Capabilities supported by the agent.", "x-deserialize-default-on-error": true, default: {}, allOf: [{ $ref: "#/$defs/AgentCapabilities" }] }, authMethods: { description: "Authentication methods supported by the agent.\n\nOptional. Omitted or empty means the agent does not advertise the\nauthentication method surface. Supplying one or more valid methods means\nthe agent MUST support both `auth/login` and `auth/logout`.", type: "array", items: { $ref: "#/$defs/AuthMethod" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["protocolVersion", "info"], "x-side": "agent", "x-method": "initialize" };
var Ir = { description: `Capabilities supported by the agent.

Advertised during initialization to inform the client about
available features and content types.

See protocol docs: [Agent Capabilities](https://agentclientprotocol.com/protocol/v2/draft/initialization#agent-capabilities)`, type: "object", properties: { session: { description: "Session capabilities supported by the agent.\n\nOptional. Omitted or `null` both mean the agent does not support the\n`session/*` method surface. Supplying `{}` means the agent supports the\nbaseline session methods: `session/new`, `session/list`,\n`session/resume`, `session/close`, `session/prompt`, `session/cancel`,\nand `session/update`.", anyOf: [{ $ref: "#/$defs/SessionCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, auth: { description: "Authentication-related extension capabilities supported by the agent.\n\nOptional. Omitted or `null` both mean the agent does not advertise any\nauthentication-related extensions. This field does not advertise support\nfor `auth/login` or `auth/logout`; those methods are advertised by a\nnon-empty `authMethods` list in the `initialize` response.", anyOf: [{ $ref: "#/$defs/AgentAuthCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, providers: { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Provider configuration capabilities supported by the agent.

Optional. Omitted or \`null\` both mean the agent does not advertise support.
Supplying \`{}\` means the agent supports provider configuration methods.`, anyOf: [{ $ref: "#/$defs/ProvidersCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Tr = { description: "Authentication-related extension capabilities supported by the agent.\n\nThis object does not advertise support for `auth/login` or `auth/logout`.\nThose methods are advertised by a non-empty `authMethods` list in the\n`initialize` response.", type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Dr = { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Provider configuration capabilities supported by the agent.

Supplying \`{}\` means the agent supports provider configuration methods.`, type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Ur = { description: "Session capabilities supported by the agent.\n\nSupplying `{}` means the agent supports the baseline session methods:\n`session/new`, `session/list`, `session/resume`, `session/close`,\n`session/prompt`, `session/cancel`, and `session/update`.\n\nAgents that support sessions **MAY** support additional session methods,\nprompt content types, and MCP transports by specifying additional\ncapabilities.\n\nSee protocol docs: [Session Capabilities](https://agentclientprotocol.com/protocol/v2/draft/initialization#session-capabilities)", type: "object", properties: { prompt: { description: "Prompt capabilities supported by the agent in `session/prompt` requests.\n\nOptional. Omitted or `null` both mean the agent does not advertise any\nprompt extensions beyond the baseline text and resource-link content\nrequired by `session/prompt`.", anyOf: [{ $ref: "#/$defs/PromptCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, mcp: { description: `MCP capabilities supported by the agent for session lifecycle requests.

Optional. Omitted or \`null\` both mean the agent does not advertise MCP
server transport support for sessions.`, anyOf: [{ $ref: "#/$defs/McpCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, delete: { description: "Whether the agent supports `session/delete`.\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports deleting sessions from `session/list`.", anyOf: [{ $ref: "#/$defs/SessionDeleteCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, additionalDirectories: { description: "Whether the agent supports `additionalDirectories` on supported session lifecycle requests.\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports `additionalDirectories` on\nsupported session lifecycle requests.\n\nAgents may return `SessionInfo.additionalDirectories` to report the\ncomplete ordered additional-root list associated with a listed session.", anyOf: [{ $ref: "#/$defs/SessionAdditionalDirectoriesCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, systemPrompt: { description: "**UNSTABLE**\n\nThis capability is not part of the spec yet, and may be removed or changed at any point.\n\nWhether the agent supports `systemPrompt` on session lifecycle requests.\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports `systemPrompt` in `append` mode.", anyOf: [{ $ref: "#/$defs/SessionSystemPromptCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, fork: { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Whether the agent supports \`session/fork\`.

Optional. Omitted or \`null\` both mean the agent does not advertise support.
Supplying \`{}\` means the agent supports forking sessions.`, anyOf: [{ $ref: "#/$defs/SessionForkCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var $r = { description: "Capabilities for the `session/delete` method.\n\nSupplying `{}` means the agent supports deleting sessions from `session/list`.", type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var xr = { description: "Capabilities for additional session directories support.\n\nSupplying `{}` means the agent supports the `additionalDirectories` field on\nsupported session lifecycle requests. Agents that also support\n`session/list` may return `SessionInfo.additionalDirectories` to report the\ncomplete ordered additional-root list associated with a listed session.", type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Sr = { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Capabilities for the \`session/fork\` method.

Supplying \`{}\` means the agent supports forking sessions.`, type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Cr = { description: `Prompt capabilities supported by the agent in \`session/prompt\` requests.

Baseline agent functionality requires support for [\`ContentBlock::Text\`]
and [\`ContentBlock::ResourceLink\`] in prompt requests.

Other variants must be explicitly opted in to.
Capabilities for different types of content in prompt requests.

Indicates which content types beyond the baseline (text and resource links)
the agent can process.

See protocol docs: [Prompt Capabilities](https://agentclientprotocol.com/protocol/v2/draft/initialization#prompt-capabilities)`, type: "object", properties: { image: { description: "Agent supports [`ContentBlock::Image`].\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports image content in prompts.", anyOf: [{ $ref: "#/$defs/PromptImageCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, audio: { description: "Agent supports [`ContentBlock::Audio`].\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports audio content in prompts.", anyOf: [{ $ref: "#/$defs/PromptAudioCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, embeddedContext: { description: "Agent supports embedded context in `session/prompt` requests.\n\nWhen enabled, the Client is allowed to include [`ContentBlock::Resource`]\nin prompt requests for pieces of context that are referenced in the message.\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports embedded context in prompts.", anyOf: [{ $ref: "#/$defs/PromptEmbeddedContextCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Mr = { description: "Capabilities for image content in prompt requests.\n\nSupplying `{}` means the agent supports image content in prompts.", type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Nr = { description: "Capabilities for audio content in prompt requests.\n\nSupplying `{}` means the agent supports audio content in prompts.", type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var zr = { description: "Capabilities for embedded context in prompt requests.\n\nSupplying `{}` means the agent supports embedded context in prompts.", type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
function bt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = bt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.image !== void 0) {
      let k = a.image, y = t, u = t, w = false, T = t;
      if (t === t) if (k && typeof k == "object" && !Array.isArray(k)) {
        if (k._meta !== void 0) {
          let _ = k._meta;
          if (!(_ && typeof _ == "object" && !Array.isArray(_)) && _ !== null) {
            let A = { instancePath: s + "/image/_meta", schemaPath: "#/$defs/PromptImageCapabilities/properties/_meta/type", keyword: "type", params: { type: Mr.properties._meta.type }, message: "must be object,null" };
            e === null ? e = [A] : e.push(A), t++;
          }
        }
      } else {
        let _ = { instancePath: s + "/image", schemaPath: "#/$defs/PromptImageCapabilities/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        e === null ? e = [_] : e.push(_), t++;
      }
      var n = T === t;
      if (w = w || n, n) {
        var i = {};
        i._meta = true;
      }
      let b = t;
      if (k !== null) {
        let _ = { instancePath: s + "/image", schemaPath: "#/properties/image/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
        e === null ? e = [_] : e.push(_), t++;
      }
      var n = b === t;
      if (w = w || n, w) t = u, e !== null && (u ? e.length = u : e = null);
      else {
        let _ = { instancePath: s + "/image", schemaPath: "#/properties/image/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
        return e === null ? e = [_] : e.push(_), t++, bt.errors = e, false;
      }
      var d = y === t;
    } else var d = true;
    if (d) {
      if (a.audio !== void 0) {
        let y = a.audio, u = t, w = t, T = false, b = t;
        if (t === t) if (y && typeof y == "object" && !Array.isArray(y)) {
          if (y._meta !== void 0) {
            let A = y._meta;
            if (!(A && typeof A == "object" && !Array.isArray(A)) && A !== null) {
              let O = { instancePath: s + "/audio/_meta", schemaPath: "#/$defs/PromptAudioCapabilities/properties/_meta/type", keyword: "type", params: { type: Nr.properties._meta.type }, message: "must be object,null" };
              e === null ? e = [O] : e.push(O), t++;
            }
          }
        } else {
          let A = { instancePath: s + "/audio", schemaPath: "#/$defs/PromptAudioCapabilities/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          e === null ? e = [A] : e.push(A), t++;
        }
        var P = b === t;
        if (T = T || P, P) {
          var r = {};
          r._meta = true;
        }
        let D = t;
        if (y !== null) {
          let A = { instancePath: s + "/audio", schemaPath: "#/properties/audio/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
          e === null ? e = [A] : e.push(A), t++;
        }
        var P = D === t;
        if (T = T || P, T) t = w, e !== null && (w ? e.length = w : e = null);
        else {
          let A = { instancePath: s + "/audio", schemaPath: "#/properties/audio/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
          return e === null ? e = [A] : e.push(A), t++, bt.errors = e, false;
        }
        var d = u === t;
      } else var d = true;
      if (d) {
        if (a.embeddedContext !== void 0) {
          let u = a.embeddedContext, w = t, T = t, b = false, D = t;
          if (t === t) if (u && typeof u == "object" && !Array.isArray(u)) {
            if (u._meta !== void 0) {
              let O = u._meta;
              if (!(O && typeof O == "object" && !Array.isArray(O)) && O !== null) {
                let g = { instancePath: s + "/embeddedContext/_meta", schemaPath: "#/$defs/PromptEmbeddedContextCapabilities/properties/_meta/type", keyword: "type", params: { type: zr.properties._meta.type }, message: "must be object,null" };
                e === null ? e = [g] : e.push(g), t++;
              }
            }
          } else {
            let O = { instancePath: s + "/embeddedContext", schemaPath: "#/$defs/PromptEmbeddedContextCapabilities/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [O] : e.push(O), t++;
          }
          var f = D === t;
          if (b = b || f, f) {
            var c = {};
            c._meta = true;
          }
          let _ = t;
          if (u !== null) {
            let O = { instancePath: s + "/embeddedContext", schemaPath: "#/properties/embeddedContext/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
            e === null ? e = [O] : e.push(O), t++;
          }
          var f = _ === t;
          if (b = b || f, b) t = T, e !== null && (T ? e.length = T : e = null);
          else {
            let O = { instancePath: s + "/embeddedContext", schemaPath: "#/properties/embeddedContext/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            return e === null ? e = [O] : e.push(O), t++, bt.errors = e, false;
          }
          var d = w === t;
        } else var d = true;
        if (d) if (a._meta !== void 0) {
          let u = a._meta, w = t;
          if (!(u && typeof u == "object" && !Array.isArray(u)) && u !== null) return bt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Cr.properties._meta.type }, message: "must be object,null" }], false;
          var d = w === t;
        } else var d = true;
      }
    }
  } else return bt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return bt.errors = e, t === 0;
}
H(bt, "yt"), bt.evaluated = { props: { image: true, audio: true, embeddedContext: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Er = { description: "MCP capabilities supported by the agent for session lifecycle requests.", type: "object", properties: { stdio: { description: "Agent supports [`McpServer::Stdio`].\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports stdio MCP server transports.", anyOf: [{ $ref: "#/$defs/McpStdioCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, http: { description: "Agent supports [`McpServer::Http`].\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports HTTP MCP server transports.", anyOf: [{ $ref: "#/$defs/McpHttpCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, acp: { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Agent supports [\`McpServer::Acp\`].

Optional. Omitted or \`null\` both mean the agent does not advertise support.
Supplying \`{}\` means the agent supports ACP MCP server transports.`, anyOf: [{ $ref: "#/$defs/McpAcpCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Vr = { description: "Capabilities for stdio MCP server transports.\n\nSupplying `{}` means the agent supports stdio MCP server transports.", type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Lr = { description: "Capabilities for HTTP MCP server transports.\n\nSupplying `{}` means the agent supports HTTP MCP server transports.", type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Br = { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Capabilities for ACP MCP server transports.

Supplying \`{}\` means the agent supports ACP MCP server transports.`, type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
function kt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = kt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.stdio !== void 0) {
      let k = a.stdio, y = t, u = t, w = false, T = t;
      if (t === t) if (k && typeof k == "object" && !Array.isArray(k)) {
        if (k._meta !== void 0) {
          let _ = k._meta;
          if (!(_ && typeof _ == "object" && !Array.isArray(_)) && _ !== null) {
            let A = { instancePath: s + "/stdio/_meta", schemaPath: "#/$defs/McpStdioCapabilities/properties/_meta/type", keyword: "type", params: { type: Vr.properties._meta.type }, message: "must be object,null" };
            e === null ? e = [A] : e.push(A), t++;
          }
        }
      } else {
        let _ = { instancePath: s + "/stdio", schemaPath: "#/$defs/McpStdioCapabilities/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        e === null ? e = [_] : e.push(_), t++;
      }
      var n = T === t;
      if (w = w || n, n) {
        var i = {};
        i._meta = true;
      }
      let b = t;
      if (k !== null) {
        let _ = { instancePath: s + "/stdio", schemaPath: "#/properties/stdio/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
        e === null ? e = [_] : e.push(_), t++;
      }
      var n = b === t;
      if (w = w || n, w) t = u, e !== null && (u ? e.length = u : e = null);
      else {
        let _ = { instancePath: s + "/stdio", schemaPath: "#/properties/stdio/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
        return e === null ? e = [_] : e.push(_), t++, kt.errors = e, false;
      }
      var d = y === t;
    } else var d = true;
    if (d) {
      if (a.http !== void 0) {
        let y = a.http, u = t, w = t, T = false, b = t;
        if (t === t) if (y && typeof y == "object" && !Array.isArray(y)) {
          if (y._meta !== void 0) {
            let A = y._meta;
            if (!(A && typeof A == "object" && !Array.isArray(A)) && A !== null) {
              let O = { instancePath: s + "/http/_meta", schemaPath: "#/$defs/McpHttpCapabilities/properties/_meta/type", keyword: "type", params: { type: Lr.properties._meta.type }, message: "must be object,null" };
              e === null ? e = [O] : e.push(O), t++;
            }
          }
        } else {
          let A = { instancePath: s + "/http", schemaPath: "#/$defs/McpHttpCapabilities/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          e === null ? e = [A] : e.push(A), t++;
        }
        var P = b === t;
        if (T = T || P, P) {
          var r = {};
          r._meta = true;
        }
        let D = t;
        if (y !== null) {
          let A = { instancePath: s + "/http", schemaPath: "#/properties/http/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
          e === null ? e = [A] : e.push(A), t++;
        }
        var P = D === t;
        if (T = T || P, T) t = w, e !== null && (w ? e.length = w : e = null);
        else {
          let A = { instancePath: s + "/http", schemaPath: "#/properties/http/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
          return e === null ? e = [A] : e.push(A), t++, kt.errors = e, false;
        }
        var d = u === t;
      } else var d = true;
      if (d) {
        if (a.acp !== void 0) {
          let u = a.acp, w = t, T = t, b = false, D = t;
          if (t === t) if (u && typeof u == "object" && !Array.isArray(u)) {
            if (u._meta !== void 0) {
              let O = u._meta;
              if (!(O && typeof O == "object" && !Array.isArray(O)) && O !== null) {
                let g = { instancePath: s + "/acp/_meta", schemaPath: "#/$defs/McpAcpCapabilities/properties/_meta/type", keyword: "type", params: { type: Br.properties._meta.type }, message: "must be object,null" };
                e === null ? e = [g] : e.push(g), t++;
              }
            }
          } else {
            let O = { instancePath: s + "/acp", schemaPath: "#/$defs/McpAcpCapabilities/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [O] : e.push(O), t++;
          }
          var f = D === t;
          if (b = b || f, f) {
            var c = {};
            c._meta = true;
          }
          let _ = t;
          if (u !== null) {
            let O = { instancePath: s + "/acp", schemaPath: "#/properties/acp/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
            e === null ? e = [O] : e.push(O), t++;
          }
          var f = _ === t;
          if (b = b || f, b) t = T, e !== null && (T ? e.length = T : e = null);
          else {
            let O = { instancePath: s + "/acp", schemaPath: "#/properties/acp/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            return e === null ? e = [O] : e.push(O), t++, kt.errors = e, false;
          }
          var d = w === t;
        } else var d = true;
        if (d) if (a._meta !== void 0) {
          let u = a._meta, w = t;
          if (!(u && typeof u == "object" && !Array.isArray(u)) && u !== null) return kt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Er.properties._meta.type }, message: "must be object,null" }], false;
          var d = w === t;
        } else var d = true;
      }
    }
  } else return kt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return kt.errors = e, t === 0;
}
H(kt, "ht"), kt.evaluated = { props: { stdio: true, http: true, acp: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Rr = { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Capabilities for client-provided system prompts.

Supplying \`{}\` means the agent supports \`systemPrompt\` on session lifecycle
requests in \`append\` mode.`, type: "object", properties: { mode: { description: "Delivery modes the agent supports in addition to `append`.\n\nOptional. Omitted or `null` both mean the agent supports only `append`.", anyOf: [{ $ref: "#/$defs/SessionSystemPromptModeCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Fr = { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

System prompt delivery modes the agent supports in addition to \`append\`.

\`append\` has no entry because every agent advertising \`session.systemPrompt\`
supports it.`, type: "object", properties: { override: { description: "Whether the agent supports `override` mode.\n\nOptional. Omitted or `null` both mean the agent does not advertise support.\nSupplying `{}` means the agent supports replacing its built-in default\ninstructions with the client-provided system prompt.", anyOf: [{ $ref: "#/$defs/SessionSystemPromptOverrideCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Hr = { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Capabilities for the \`override\` system prompt mode.

Supplying \`{}\` means the agent supports replacing its built-in default
instructions with the client-provided system prompt.`, type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
function Rt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Rt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.override !== void 0) {
      let r = a.override, P = t, c = t, f = false, k = t;
      if (t === t) if (r && typeof r == "object" && !Array.isArray(r)) {
        if (r._meta !== void 0) {
          let w = r._meta;
          if (!(w && typeof w == "object" && !Array.isArray(w)) && w !== null) {
            let T = { instancePath: s + "/override/_meta", schemaPath: "#/$defs/SessionSystemPromptOverrideCapabilities/properties/_meta/type", keyword: "type", params: { type: Hr.properties._meta.type }, message: "must be object,null" };
            e === null ? e = [T] : e.push(T), t++;
          }
        }
      } else {
        let w = { instancePath: s + "/override", schemaPath: "#/$defs/SessionSystemPromptOverrideCapabilities/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        e === null ? e = [w] : e.push(w), t++;
      }
      var n = k === t;
      if (f = f || n, n) {
        var i = {};
        i._meta = true;
      }
      let y = t;
      if (r !== null) {
        let w = { instancePath: s + "/override", schemaPath: "#/properties/override/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
        e === null ? e = [w] : e.push(w), t++;
      }
      var n = y === t;
      if (f = f || n, f) t = c, e !== null && (c ? e.length = c : e = null);
      else {
        let w = { instancePath: s + "/override", schemaPath: "#/properties/override/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
        return e === null ? e = [w] : e.push(w), t++, Rt.errors = e, false;
      }
      var d = P === t;
    } else var d = true;
    if (d) if (a._meta !== void 0) {
      let r = a._meta, P = t;
      if (!(r && typeof r == "object" && !Array.isArray(r)) && r !== null) return Rt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Fr.properties._meta.type }, message: "must be object,null" }], false;
      var d = P === t;
    } else var d = true;
  } else return Rt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Rt.errors = e, t === 0;
}
H(Rt, "zt"), Rt.evaluated = { props: { override: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function Ft(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Ft.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.mode !== void 0) {
      let r = a.mode, P = t, c = t, f = false, k = t;
      Rt(r, { instancePath: s + "/mode", parentData: a, parentDataProperty: "mode", rootData: $, dynamicAnchors: U }) || (e = e === null ? Rt.errors : e.concat(Rt.errors), t = e.length);
      var n = k === t;
      if (f = f || n, n) {
        var i = {};
        i.override = true, i._meta = true;
      }
      let y = t;
      if (r !== null) {
        let w = { instancePath: s + "/mode", schemaPath: "#/properties/mode/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
        e === null ? e = [w] : e.push(w), t++;
      }
      var n = y === t;
      if (f = f || n, f) t = c, e !== null && (c ? e.length = c : e = null);
      else {
        let w = { instancePath: s + "/mode", schemaPath: "#/properties/mode/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
        return e === null ? e = [w] : e.push(w), t++, Ft.errors = e, false;
      }
      var d = P === t;
    } else var d = true;
    if (d) if (a._meta !== void 0) {
      let r = a._meta, P = t;
      if (!(r && typeof r == "object" && !Array.isArray(r)) && r !== null) return Ft.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Rr.properties._meta.type }, message: "must be object,null" }], false;
      var d = P === t;
    } else var d = true;
  } else return Ft.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Ft.errors = e, t === 0;
}
H(Ft, "Rt"), Ft.evaluated = { props: { mode: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function Ve(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Ve.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.prompt !== void 0) {
      let D = a.prompt, _ = t, A = t, O = false, g = t;
      bt(D, { instancePath: s + "/prompt", parentData: a, parentDataProperty: "prompt", rootData: $, dynamicAnchors: U }) || (e = e === null ? bt.errors : e.concat(bt.errors), t = e.length);
      var n = g === t;
      if (O = O || n, n) {
        var i = {};
        i.image = true, i.audio = true, i.embeddedContext = true, i._meta = true;
      }
      let v = t;
      if (D !== null) {
        let j = { instancePath: s + "/prompt", schemaPath: "#/properties/prompt/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
        e === null ? e = [j] : e.push(j), t++;
      }
      var n = v === t;
      if (O = O || n, O) t = A, e !== null && (A ? e.length = A : e = null);
      else {
        let j = { instancePath: s + "/prompt", schemaPath: "#/properties/prompt/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
        return e === null ? e = [j] : e.push(j), t++, Ve.errors = e, false;
      }
      var d = _ === t;
    } else var d = true;
    if (d) {
      if (a.mcp !== void 0) {
        let _ = a.mcp, A = t, O = t, g = false, v = t;
        kt(_, { instancePath: s + "/mcp", parentData: a, parentDataProperty: "mcp", rootData: $, dynamicAnchors: U }) || (e = e === null ? kt.errors : e.concat(kt.errors), t = e.length);
        var P = v === t;
        if (g = g || P, P) {
          var r = {};
          r.stdio = true, r.http = true, r.acp = true, r._meta = true;
        }
        let h = t;
        if (_ !== null) {
          let q = { instancePath: s + "/mcp", schemaPath: "#/properties/mcp/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
          e === null ? e = [q] : e.push(q), t++;
        }
        var P = h === t;
        if (g = g || P, g) t = O, e !== null && (O ? e.length = O : e = null);
        else {
          let q = { instancePath: s + "/mcp", schemaPath: "#/properties/mcp/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
          return e === null ? e = [q] : e.push(q), t++, Ve.errors = e, false;
        }
        var d = A === t;
      } else var d = true;
      if (d) {
        if (a.delete !== void 0) {
          let A = a.delete, O = t, g = t, v = false, h = t;
          if (t === t) if (A && typeof A == "object" && !Array.isArray(A)) {
            if (A._meta !== void 0) {
              let I = A._meta;
              if (!(I && typeof I == "object" && !Array.isArray(I)) && I !== null) {
                let x = { instancePath: s + "/delete/_meta", schemaPath: "#/$defs/SessionDeleteCapabilities/properties/_meta/type", keyword: "type", params: { type: $r.properties._meta.type }, message: "must be object,null" };
                e === null ? e = [x] : e.push(x), t++;
              }
            }
          } else {
            let I = { instancePath: s + "/delete", schemaPath: "#/$defs/SessionDeleteCapabilities/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [I] : e.push(I), t++;
          }
          var f = h === t;
          if (v = v || f, f) {
            var c = {};
            c._meta = true;
          }
          let j = t;
          if (A !== null) {
            let I = { instancePath: s + "/delete", schemaPath: "#/properties/delete/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
            e === null ? e = [I] : e.push(I), t++;
          }
          var f = j === t;
          if (v = v || f, v) t = g, e !== null && (g ? e.length = g : e = null);
          else {
            let I = { instancePath: s + "/delete", schemaPath: "#/properties/delete/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            return e === null ? e = [I] : e.push(I), t++, Ve.errors = e, false;
          }
          var d = O === t;
        } else var d = true;
        if (d) {
          if (a.additionalDirectories !== void 0) {
            let O = a.additionalDirectories, g = t, v = t, h = false, j = t;
            if (t === t) if (O && typeof O == "object" && !Array.isArray(O)) {
              if (O._meta !== void 0) {
                let x = O._meta;
                if (!(x && typeof x == "object" && !Array.isArray(x)) && x !== null) {
                  let M = { instancePath: s + "/additionalDirectories/_meta", schemaPath: "#/$defs/SessionAdditionalDirectoriesCapabilities/properties/_meta/type", keyword: "type", params: { type: xr.properties._meta.type }, message: "must be object,null" };
                  e === null ? e = [M] : e.push(M), t++;
                }
              }
            } else {
              let x = { instancePath: s + "/additionalDirectories", schemaPath: "#/$defs/SessionAdditionalDirectoriesCapabilities/type", keyword: "type", params: { type: "object" }, message: "must be object" };
              e === null ? e = [x] : e.push(x), t++;
            }
            var y = j === t;
            if (h = h || y, y) {
              var k = {};
              k._meta = true;
            }
            let q = t;
            if (O !== null) {
              let x = { instancePath: s + "/additionalDirectories", schemaPath: "#/properties/additionalDirectories/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
              e === null ? e = [x] : e.push(x), t++;
            }
            var y = q === t;
            if (h = h || y, h) t = v, e !== null && (v ? e.length = v : e = null);
            else {
              let x = { instancePath: s + "/additionalDirectories", schemaPath: "#/properties/additionalDirectories/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
              return e === null ? e = [x] : e.push(x), t++, Ve.errors = e, false;
            }
            var d = g === t;
          } else var d = true;
          if (d) {
            if (a.systemPrompt !== void 0) {
              let g = a.systemPrompt, v = t, h = t, j = false, q = t;
              Ft(g, { instancePath: s + "/systemPrompt", parentData: a, parentDataProperty: "systemPrompt", rootData: $, dynamicAnchors: U }) || (e = e === null ? Ft.errors : e.concat(Ft.errors), t = e.length);
              var w = q === t;
              if (j = j || w, w) {
                var u = {};
                u.mode = true, u._meta = true;
              }
              let I = t;
              if (g !== null) {
                let M = { instancePath: s + "/systemPrompt", schemaPath: "#/properties/systemPrompt/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                e === null ? e = [M] : e.push(M), t++;
              }
              var w = I === t;
              if (j = j || w, j) t = h, e !== null && (h ? e.length = h : e = null);
              else {
                let M = { instancePath: s + "/systemPrompt", schemaPath: "#/properties/systemPrompt/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                return e === null ? e = [M] : e.push(M), t++, Ve.errors = e, false;
              }
              var d = v === t;
            } else var d = true;
            if (d) {
              if (a.fork !== void 0) {
                let v = a.fork, h = t, j = t, q = false, I = t;
                if (t === t) if (v && typeof v == "object" && !Array.isArray(v)) {
                  if (v._meta !== void 0) {
                    let V = v._meta;
                    if (!(V && typeof V == "object" && !Array.isArray(V)) && V !== null) {
                      let z = { instancePath: s + "/fork/_meta", schemaPath: "#/$defs/SessionForkCapabilities/properties/_meta/type", keyword: "type", params: { type: Sr.properties._meta.type }, message: "must be object,null" };
                      e === null ? e = [z] : e.push(z), t++;
                    }
                  }
                } else {
                  let V = { instancePath: s + "/fork", schemaPath: "#/$defs/SessionForkCapabilities/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                  e === null ? e = [V] : e.push(V), t++;
                }
                var b = I === t;
                if (q = q || b, b) {
                  var T = {};
                  T._meta = true;
                }
                let x = t;
                if (v !== null) {
                  let V = { instancePath: s + "/fork", schemaPath: "#/properties/fork/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                  e === null ? e = [V] : e.push(V), t++;
                }
                var b = x === t;
                if (q = q || b, q) t = j, e !== null && (j ? e.length = j : e = null);
                else {
                  let V = { instancePath: s + "/fork", schemaPath: "#/properties/fork/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                  return e === null ? e = [V] : e.push(V), t++, Ve.errors = e, false;
                }
                var d = h === t;
              } else var d = true;
              if (d) if (a._meta !== void 0) {
                let v = a._meta, h = t;
                if (!(v && typeof v == "object" && !Array.isArray(v)) && v !== null) return Ve.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Ur.properties._meta.type }, message: "must be object,null" }], false;
                var d = h === t;
              } else var d = true;
            }
          }
        }
      }
    }
  } else return Ve.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Ve.errors = e, t === 0;
}
H(Ve, "Ce"), Ve.evaluated = { props: { prompt: true, mcp: true, delete: true, additionalDirectories: true, systemPrompt: true, fork: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function wt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = wt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.session !== void 0) {
      let k = a.session, y = t, u = t, w = false, T = t;
      Ve(k, { instancePath: s + "/session", parentData: a, parentDataProperty: "session", rootData: $, dynamicAnchors: U }) || (e = e === null ? Ve.errors : e.concat(Ve.errors), t = e.length);
      var n = T === t;
      if (w = w || n, n) {
        var i = {};
        i.prompt = true, i.mcp = true, i.delete = true, i.additionalDirectories = true, i.systemPrompt = true, i.fork = true, i._meta = true;
      }
      let b = t;
      if (k !== null) {
        let _ = { instancePath: s + "/session", schemaPath: "#/properties/session/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
        e === null ? e = [_] : e.push(_), t++;
      }
      var n = b === t;
      if (w = w || n, w) t = u, e !== null && (u ? e.length = u : e = null);
      else {
        let _ = { instancePath: s + "/session", schemaPath: "#/properties/session/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
        return e === null ? e = [_] : e.push(_), t++, wt.errors = e, false;
      }
      var d = y === t;
    } else var d = true;
    if (d) {
      if (a.auth !== void 0) {
        let y = a.auth, u = t, w = t, T = false, b = t;
        if (t === t) if (y && typeof y == "object" && !Array.isArray(y)) {
          if (y._meta !== void 0) {
            let A = y._meta;
            if (!(A && typeof A == "object" && !Array.isArray(A)) && A !== null) {
              let O = { instancePath: s + "/auth/_meta", schemaPath: "#/$defs/AgentAuthCapabilities/properties/_meta/type", keyword: "type", params: { type: Tr.properties._meta.type }, message: "must be object,null" };
              e === null ? e = [O] : e.push(O), t++;
            }
          }
        } else {
          let A = { instancePath: s + "/auth", schemaPath: "#/$defs/AgentAuthCapabilities/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          e === null ? e = [A] : e.push(A), t++;
        }
        var P = b === t;
        if (T = T || P, P) {
          var r = {};
          r._meta = true;
        }
        let D = t;
        if (y !== null) {
          let A = { instancePath: s + "/auth", schemaPath: "#/properties/auth/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
          e === null ? e = [A] : e.push(A), t++;
        }
        var P = D === t;
        if (T = T || P, T) t = w, e !== null && (w ? e.length = w : e = null);
        else {
          let A = { instancePath: s + "/auth", schemaPath: "#/properties/auth/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
          return e === null ? e = [A] : e.push(A), t++, wt.errors = e, false;
        }
        var d = u === t;
      } else var d = true;
      if (d) {
        if (a.providers !== void 0) {
          let u = a.providers, w = t, T = t, b = false, D = t;
          if (t === t) if (u && typeof u == "object" && !Array.isArray(u)) {
            if (u._meta !== void 0) {
              let O = u._meta;
              if (!(O && typeof O == "object" && !Array.isArray(O)) && O !== null) {
                let g = { instancePath: s + "/providers/_meta", schemaPath: "#/$defs/ProvidersCapabilities/properties/_meta/type", keyword: "type", params: { type: Dr.properties._meta.type }, message: "must be object,null" };
                e === null ? e = [g] : e.push(g), t++;
              }
            }
          } else {
            let O = { instancePath: s + "/providers", schemaPath: "#/$defs/ProvidersCapabilities/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [O] : e.push(O), t++;
          }
          var f = D === t;
          if (b = b || f, f) {
            var c = {};
            c._meta = true;
          }
          let _ = t;
          if (u !== null) {
            let O = { instancePath: s + "/providers", schemaPath: "#/properties/providers/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
            e === null ? e = [O] : e.push(O), t++;
          }
          var f = _ === t;
          if (b = b || f, b) t = T, e !== null && (T ? e.length = T : e = null);
          else {
            let O = { instancePath: s + "/providers", schemaPath: "#/properties/providers/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            return e === null ? e = [O] : e.push(O), t++, wt.errors = e, false;
          }
          var d = w === t;
        } else var d = true;
        if (d) if (a._meta !== void 0) {
          let u = a._meta, w = t;
          if (!(u && typeof u == "object" && !Array.isArray(u)) && u !== null) return wt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Ir.properties._meta.type }, message: "must be object,null" }], false;
          var d = w === t;
        } else var d = true;
      }
    }
  } else return wt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return wt.errors = e, t === 0;
}
H(wt, "gt"), wt.evaluated = { props: { session: true, auth: true, providers: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Xa = { description: "Describes an available authentication method.\n\nThe `type` field acts as the discriminator in the serialized JSON form.", anyOf: [{ description: "Client runs the configured agent program as a separate interactive\nprocess, without passing this method to `auth/login`.", type: "object", properties: { type: { type: "string", const: "terminal" } }, required: ["type"], allOf: [{ $ref: "#/$defs/AuthMethodTerminal" }] }, { description: "Agent handles authentication itself through `auth/login`.\n\nThe `type` discriminator value is `agent`.", type: "object", properties: { type: { type: "string", const: "agent" } }, required: ["type"], allOf: [{ $ref: "#/$defs/AuthMethodAgent" }] }, { title: "other", description: `Custom or future authentication method.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

Clients that do not understand this method type should preserve the raw
payload when storing, replaying, proxying, or forwarding initialization
data, and otherwise ignore the method or display it generically.`, type: "object", properties: { type: { description: "Custom or future authentication method type.\n\nValues beginning with `_` are reserved for implementation-specific\nextensions. Unknown values that do not begin with `_` are reserved for\nfuture ACP variants.", type: "string" }, methodId: { description: "Unique identifier for this authentication method.", allOf: [{ $ref: "#/$defs/AuthMethodId" }] }, name: { description: "Human-readable name of the authentication method.", type: "string" }, description: { description: "Optional description providing more details about this authentication method.", type: ["string", "null"], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["type", "methodId", "name"], not: { anyOf: [{ type: "object", properties: { type: { type: "string", const: "agent" } }, required: ["type"] }, { type: "object", properties: { type: { type: "string", const: "terminal" } }, required: ["type"] }] }, additionalProperties: true }] };
var ys = { description: `Terminal-based authentication method.

The client runs the configured agent program as a separate interactive
process for the user to authenticate via a TUI. Agents MUST advertise this
method only when the client enabled its terminal authentication capability.
A zero exit status signals success; any other termination signals failure.
The client MUST NOT pass this method to \`auth/login\`.`, type: "object", properties: { methodId: { description: "Unique identifier for this authentication method.", allOf: [{ $ref: "#/$defs/AuthMethodId" }] }, name: { description: "Human-readable name of the authentication method.", type: "string" }, description: { description: "Optional description providing more details about this authentication method.", type: ["string", "null"], "x-deserialize-default-on-error": true }, args: { description: "Additional arguments to append to the configured agent invocation for terminal auth.", type: "array", items: { type: "string" } }, env: { description: `Additional environment variables to set on the configured agent invocation for terminal auth.
Names MUST be unique. These values override same-named variables in the
base launch configuration.`, type: "array", items: { $ref: "#/$defs/EnvVariable" } }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["methodId", "name"] };
function se(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = se.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let P;
    if (a.methodId === void 0 && (P = "methodId") || a.name === void 0 && (P = "name")) return se.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: P }, message: "must have required property '" + P + "'" }], false;
    if (a.methodId !== void 0) {
      let c = t;
      if (typeof a.methodId != "string") return se.errors = [{ instancePath: s + "/methodId", schemaPath: "#/$defs/AuthMethodId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = c === t;
    } else var i = true;
    if (i) {
      if (a.name !== void 0) {
        let f = t;
        if (typeof a.name != "string") return se.errors = [{ instancePath: s + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = f === t;
      } else var i = true;
      if (i) {
        if (a.description !== void 0) {
          let k = a.description, y = t;
          if (typeof k != "string" && k !== null) return se.errors = [{ instancePath: s + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: ys.properties.description.type }, message: "must be string,null" }], false;
          var i = y === t;
        } else var i = true;
        if (i) {
          if (a.args !== void 0) {
            let y = a.args, u = t;
            if (t === u) if (Array.isArray(y)) {
              var n = true;
              let T = y.length;
              for (let b = 0; b < T; b++) {
                let D = t;
                if (typeof y[b] != "string") return se.errors = [{ instancePath: s + "/args/" + b, schemaPath: "#/properties/args/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
                var n = D === t;
                if (!n) break;
              }
            } else return se.errors = [{ instancePath: s + "/args", schemaPath: "#/properties/args/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
            var i = u === t;
          } else var i = true;
          if (i) {
            if (a.env !== void 0) {
              let u = a.env, w = t;
              if (t === w) if (Array.isArray(u)) {
                var d = true;
                let b = u.length;
                for (let D = 0; D < b; D++) {
                  let _ = u[D], A = t;
                  if (t === t) if (_ && typeof _ == "object" && !Array.isArray(_)) {
                    let g;
                    if (_.name === void 0 && (g = "name") || _.value === void 0 && (g = "value")) return se.errors = [{ instancePath: s + "/env/" + D, schemaPath: "#/$defs/EnvVariable/required", keyword: "required", params: { missingProperty: g }, message: "must have required property '" + g + "'" }], false;
                    if (_.name !== void 0) {
                      let v = t;
                      if (typeof _.name != "string") return se.errors = [{ instancePath: s + "/env/" + D + "/name", schemaPath: "#/$defs/EnvVariable/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
                      var r = v === t;
                    } else var r = true;
                    if (r) {
                      if (_.value !== void 0) {
                        let h = t;
                        if (typeof _.value != "string") return se.errors = [{ instancePath: s + "/env/" + D + "/value", schemaPath: "#/$defs/EnvVariable/properties/value/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
                        var r = h === t;
                      } else var r = true;
                      if (r) if (_._meta !== void 0) {
                        let h = _._meta, j = t;
                        if (!(h && typeof h == "object" && !Array.isArray(h)) && h !== null) return se.errors = [{ instancePath: s + "/env/" + D + "/_meta", schemaPath: "#/$defs/EnvVariable/properties/_meta/type", keyword: "type", params: { type: os.properties._meta.type }, message: "must be object,null" }], false;
                        var r = j === t;
                      } else var r = true;
                    }
                  } else return se.errors = [{ instancePath: s + "/env/" + D, schemaPath: "#/$defs/EnvVariable/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
                  var d = A === t;
                  if (!d) break;
                }
              } else return se.errors = [{ instancePath: s + "/env", schemaPath: "#/properties/env/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
              var i = w === t;
            } else var i = true;
            if (i) if (a._meta !== void 0) {
              let u = a._meta, w = t;
              if (!(u && typeof u == "object" && !Array.isArray(u)) && u !== null) return se.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: ys.properties._meta.type }, message: "must be object,null" }], false;
              var i = w === t;
            } else var i = true;
          }
        }
      }
    }
  } else return se.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return se.errors = e, t === 0;
}
H(se, "ne"), se.evaluated = { props: { methodId: true, name: true, description: true, args: true, env: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var cs = { description: "Agent handles authentication itself through `auth/login`.\n\nThe `type` discriminator value is `agent`.", type: "object", properties: { methodId: { description: "Unique identifier for this authentication method.", allOf: [{ $ref: "#/$defs/AuthMethodId" }] }, name: { description: "Human-readable name of the authentication method.", type: "string" }, description: { description: "Optional description providing more details about this authentication method.", type: ["string", "null"], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["methodId", "name"] };
function De(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = De.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.methodId === void 0 && (n = "methodId") || a.name === void 0 && (n = "name")) return De.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.methodId !== void 0) {
      let d = t;
      if (typeof a.methodId != "string") return De.errors = [{ instancePath: s + "/methodId", schemaPath: "#/$defs/AuthMethodId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) {
      if (a.name !== void 0) {
        let r = t;
        if (typeof a.name != "string") return De.errors = [{ instancePath: s + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = r === t;
      } else var i = true;
      if (i) {
        if (a.description !== void 0) {
          let P = a.description, c = t;
          if (typeof P != "string" && P !== null) return De.errors = [{ instancePath: s + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: cs.properties.description.type }, message: "must be string,null" }], false;
          var i = c === t;
        } else var i = true;
        if (i) if (a._meta !== void 0) {
          let P = a._meta, c = t;
          if (!(P && typeof P == "object" && !Array.isArray(P)) && P !== null) return De.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: cs.properties._meta.type }, message: "must be object,null" }], false;
          var i = c === t;
        } else var i = true;
      }
    }
  } else return De.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return De.errors = e, t === 0;
}
H(De, "qe"), De.evaluated = { props: { methodId: true, name: true, description: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function ca(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ca.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (se(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? se.errors : e.concat(se.errors), t = e.length), t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let g;
    if (a.type === void 0 && (g = "type")) {
      let v = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: g }, message: "must have required property '" + g + "'" };
      e === null ? e = [v] : e.push(v), t++;
    } else if (a.type !== void 0) {
      let v = a.type;
      if (typeof v != "string") {
        let h = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [h] : e.push(h), t++;
      }
      if (v !== "terminal") {
        let h = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/const", keyword: "const", params: { allowedValue: "terminal" }, message: "must be equal to constant" };
        e === null ? e = [h] : e.push(h), t++;
      }
    }
  } else {
    let g = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [g] : e.push(g), t++;
  }
  var O = d === t;
  if (n = n || O, O) {
    var r = {};
    r.type = true, r.methodId = true, r.name = true, r.description = true, r.args = true, r.env = true, r._meta = true;
  }
  let P = t;
  if (De(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? De.errors : e.concat(De.errors), t = e.length), t === P) if (a && typeof a == "object" && !Array.isArray(a)) {
    let g;
    if (a.type === void 0 && (g = "type")) {
      let v = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: g }, message: "must have required property '" + g + "'" };
      e === null ? e = [v] : e.push(v), t++;
    } else if (a.type !== void 0) {
      let v = a.type;
      if (typeof v != "string") {
        let h = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [h] : e.push(h), t++;
      }
      if (v !== "agent") {
        let h = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/const", keyword: "const", params: { allowedValue: "agent" }, message: "must be equal to constant" };
        e === null ? e = [h] : e.push(h), t++;
      }
    }
  } else {
    let g = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [g] : e.push(g), t++;
  }
  var O = P === t;
  n = n || O, O && r !== true && (r = r || {}, r.type = true, r.methodId = true, r.name = true, r.description = true, r._meta = true);
  let c = t, f = t, k = t, y = t, u = false, w = t;
  if (t === w) if (a && typeof a == "object" && !Array.isArray(a)) {
    let g;
    if (a.type === void 0 && (g = "type")) {
      let v = {};
      e === null ? e = [v] : e.push(v), t++;
    } else if (a.type !== void 0) {
      let v = a.type;
      if (typeof v != "string") {
        let h = {};
        e === null ? e = [h] : e.push(h), t++;
      }
      if (v !== "agent") {
        let h = {};
        e === null ? e = [h] : e.push(h), t++;
      }
    }
  } else {
    let g = {};
    e === null ? e = [g] : e.push(g), t++;
  }
  var D = w === t;
  if (u = u || D, D) {
    var T = {};
    T.type = true;
  }
  let b = t;
  if (t === b) if (a && typeof a == "object" && !Array.isArray(a)) {
    let g;
    if (a.type === void 0 && (g = "type")) {
      let v = {};
      e === null ? e = [v] : e.push(v), t++;
    } else if (a.type !== void 0) {
      let v = a.type;
      if (typeof v != "string") {
        let h = {};
        e === null ? e = [h] : e.push(h), t++;
      }
      if (v !== "terminal") {
        let h = {};
        e === null ? e = [h] : e.push(h), t++;
      }
    }
  } else {
    let g = {};
    e === null ? e = [g] : e.push(g), t++;
  }
  var D = b === t;
  if (u = u || D, D && T !== true && (T = T || {}, T.type = true), u) t = y, e !== null && (y ? e.length = y : e = null);
  else {
    let g = {};
    e === null ? e = [g] : e.push(g), t++;
  }
  var _ = k === t;
  if (_) {
    let g = { instancePath: s, schemaPath: "#/anyOf/2/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [g] : e.push(g), t++;
  } else t = f, e !== null && (f ? e.length = f : e = null);
  if (t === c) if (a && typeof a == "object" && !Array.isArray(a)) {
    let g;
    if (a.type === void 0 && (g = "type") || a.methodId === void 0 && (g = "methodId") || a.name === void 0 && (g = "name")) {
      let v = { instancePath: s, schemaPath: "#/anyOf/2/required", keyword: "required", params: { missingProperty: g }, message: "must have required property '" + g + "'" };
      e === null ? e = [v] : e.push(v), t++;
    } else {
      if (a.type !== void 0) {
        let v = t;
        if (typeof a.type != "string") {
          let j = { instancePath: s + "/type", schemaPath: "#/anyOf/2/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [j] : e.push(j), t++;
        }
        var A = v === t;
      } else var A = true;
      if (A) {
        if (a.methodId !== void 0) {
          let h = t;
          if (typeof a.methodId != "string") {
            let q = { instancePath: s + "/methodId", schemaPath: "#/$defs/AuthMethodId/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [q] : e.push(q), t++;
          }
          var A = h === t;
        } else var A = true;
        if (A) {
          if (a.name !== void 0) {
            let j = t;
            if (typeof a.name != "string") {
              let I = { instancePath: s + "/name", schemaPath: "#/anyOf/2/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              e === null ? e = [I] : e.push(I), t++;
            }
            var A = j === t;
          } else var A = true;
          if (A) {
            if (a.description !== void 0) {
              let q = a.description, I = t;
              if (typeof q != "string" && q !== null) {
                let M = { instancePath: s + "/description", schemaPath: "#/anyOf/2/properties/description/type", keyword: "type", params: { type: Xa.anyOf[2].properties.description.type }, message: "must be string,null" };
                e === null ? e = [M] : e.push(M), t++;
              }
              var A = I === t;
            } else var A = true;
            if (A) if (a._meta !== void 0) {
              let q = a._meta, I = t;
              if (!(q && typeof q == "object" && !Array.isArray(q)) && q !== null) {
                let M = { instancePath: s + "/_meta", schemaPath: "#/anyOf/2/properties/_meta/type", keyword: "type", params: { type: Xa.anyOf[2].properties._meta.type }, message: "must be object,null" };
                e === null ? e = [M] : e.push(M), t++;
              }
              var A = I === t;
            } else var A = true;
          }
        }
      }
    }
  } else {
    let g = { instancePath: s, schemaPath: "#/anyOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [g] : e.push(g), t++;
  }
  var O = c === t;
  if (n = n || O, O && r !== true && (r = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let g = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [g] : e.push(g), t++, ca.errors = e, false;
  }
  return ca.errors = e, o.props = r, t === 0;
}
H(ca, "ps"), ca.evaluated = { dynamicProps: true, dynamicItems: false };
function he(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = he.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let r;
    if (a.protocolVersion === void 0 && (r = "protocolVersion") || a.info === void 0 && (r = "info")) return he.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: r }, message: "must have required property '" + r + "'" }], false;
    if (a.protocolVersion !== void 0) {
      let P = a.protocolVersion, c = t, f = t;
      if (!(typeof P == "number" && !(P % 1) && !isNaN(P))) return he.errors = [{ instancePath: s + "/protocolVersion", schemaPath: "#/$defs/ProtocolVersion/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }], false;
      if (t === f && typeof P == "number") {
        if (P > 65535 || isNaN(P)) return he.errors = [{ instancePath: s + "/protocolVersion", schemaPath: "#/$defs/ProtocolVersion/maximum", keyword: "maximum", params: { comparison: "<=", limit: 65535 }, message: "must be <= 65535" }], false;
        if (P < 0 || isNaN(P)) return he.errors = [{ instancePath: s + "/protocolVersion", schemaPath: "#/$defs/ProtocolVersion/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }], false;
      }
      var i = c === t;
    } else var i = true;
    if (i) {
      if (a.info !== void 0) {
        let c = a.info, f = t;
        if (t === t) if (c && typeof c == "object" && !Array.isArray(c)) {
          let y;
          if (c.name === void 0 && (y = "name") || c.version === void 0 && (y = "version")) return he.errors = [{ instancePath: s + "/info", schemaPath: "#/$defs/Implementation/required", keyword: "required", params: { missingProperty: y }, message: "must have required property '" + y + "'" }], false;
          if (c.name !== void 0) {
            let u = t;
            if (typeof c.name != "string") return he.errors = [{ instancePath: s + "/info/name", schemaPath: "#/$defs/Implementation/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
            var n = u === t;
          } else var n = true;
          if (n) {
            if (c.title !== void 0) {
              let w = c.title, T = t;
              if (typeof w != "string" && w !== null) return he.errors = [{ instancePath: s + "/info/title", schemaPath: "#/$defs/Implementation/properties/title/type", keyword: "type", params: { type: Ga.properties.title.type }, message: "must be string,null" }], false;
              var n = T === t;
            } else var n = true;
            if (n) {
              if (c.version !== void 0) {
                let T = t;
                if (typeof c.version != "string") return he.errors = [{ instancePath: s + "/info/version", schemaPath: "#/$defs/Implementation/properties/version/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
                var n = T === t;
              } else var n = true;
              if (n) if (c._meta !== void 0) {
                let T = c._meta, b = t;
                if (!(T && typeof T == "object" && !Array.isArray(T)) && T !== null) return he.errors = [{ instancePath: s + "/info/_meta", schemaPath: "#/$defs/Implementation/properties/_meta/type", keyword: "type", params: { type: Ga.properties._meta.type }, message: "must be object,null" }], false;
                var n = b === t;
              } else var n = true;
            }
          }
        } else return he.errors = [{ instancePath: s + "/info", schemaPath: "#/$defs/Implementation/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
        var i = f === t;
      } else var i = true;
      if (i) {
        if (a.capabilities !== void 0) {
          let f = t;
          wt(a.capabilities, { instancePath: s + "/capabilities", parentData: a, parentDataProperty: "capabilities", rootData: $, dynamicAnchors: U }) || (e = e === null ? wt.errors : e.concat(wt.errors), t = e.length);
          var i = f === t;
        } else var i = true;
        if (i) {
          if (a.authMethods !== void 0) {
            let k = a.authMethods, y = t;
            if (t === y) if (Array.isArray(k)) {
              var d = true;
              let w = k.length;
              for (let T = 0; T < w; T++) {
                let b = t;
                ca(k[T], { instancePath: s + "/authMethods/" + T, parentData: k, parentDataProperty: T, rootData: $, dynamicAnchors: U }) || (e = e === null ? ca.errors : e.concat(ca.errors), t = e.length);
                var d = b === t;
                if (!d) break;
              }
            } else return he.errors = [{ instancePath: s + "/authMethods", schemaPath: "#/properties/authMethods/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
            var i = y === t;
          } else var i = true;
          if (i) if (a._meta !== void 0) {
            let k = a._meta, y = t;
            if (!(k && typeof k == "object" && !Array.isArray(k)) && k !== null) return he.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: qr.properties._meta.type }, message: "must be object,null" }], false;
            var i = y === t;
          } else var i = true;
        }
      }
    }
  } else return he.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return he.errors = e, t === 0;
}
H(he, "ue"), he.evaluated = { props: { protocolVersion: true, info: true, capabilities: true, authMethods: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Wr = Fa;
var us = { description: `**UNSTABLE**

The successful outer ACP \`mcp/message\` response carries exactly one
inner MCP outcome: an opaque result (including JSON null), or an MCP error.
Outer ACP errors are reserved for binding and runtime failures.

Both branches require their carrier key. An error must be a non-null object.
Unknown outer fields are ignored; inner result and error fields are preserved.
Carrier \`_meta\` is optional; null or invalid values are treated as absent.
Senders must include exactly one outcome; receivers prefer \`result\` if both are present.`, anyOf: [{ title: "Result", description: "An opaque inner MCP result.", type: "object", properties: { result: { description: "Required, even if JSON null." }, _meta: { description: "Optional ACP carrier metadata.", type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["result"] }, { title: "Error", description: "A structured inner MCP error.", type: "object", properties: { error: { description: "Required, non-null MCP error object.", allOf: [{ $ref: "#/$defs/McpError" }] }, _meta: { description: "Optional ACP carrier metadata.", type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["error"] }], "x-side": "client", "x-method": "mcp/message" };
function Fa(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Fa.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let y;
    if (a.result === void 0 && (y = "result")) {
      let u = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: y }, message: "must have required property '" + y + "'" };
      e === null ? e = [u] : e.push(u), t++;
    } else if (a._meta !== void 0) {
      let u = a._meta;
      if (!(u && typeof u == "object" && !Array.isArray(u)) && u !== null) {
        let w = { instancePath: s + "/_meta", schemaPath: "#/anyOf/0/properties/_meta/type", keyword: "type", params: { type: us.anyOf[0].properties._meta.type }, message: "must be object,null" };
        e === null ? e = [w] : e.push(w), t++;
      }
    }
  } else {
    let y = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [y] : e.push(y), t++;
  }
  var k = d === t;
  if (n = n || k, k) {
    var r = {};
    r.result = true, r._meta = true;
  }
  let P = t;
  if (t === P) if (a && typeof a == "object" && !Array.isArray(a)) {
    let y;
    if (a.error === void 0 && (y = "error")) {
      let u = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: y }, message: "must have required property '" + y + "'" };
      e === null ? e = [u] : e.push(u), t++;
    } else {
      if (a.error !== void 0) {
        let u = a.error, w = t;
        if (t === t) if (u && typeof u == "object" && !Array.isArray(u)) {
          let b;
          if (u.code === void 0 && (b = "code") || u.message === void 0 && (b = "message")) {
            let D = { instancePath: s + "/error", schemaPath: "#/$defs/McpError/required", keyword: "required", params: { missingProperty: b }, message: "must have required property '" + b + "'" };
            e === null ? e = [D] : e.push(D), t++;
          } else {
            if (u.code !== void 0) {
              let D = u.code, _ = t;
              if (!(typeof D == "number" && !(D % 1) && !isNaN(D))) {
                let O = { instancePath: s + "/error/code", schemaPath: "#/$defs/McpError/properties/code/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                e === null ? e = [O] : e.push(O), t++;
              }
              var c = _ === t;
            } else var c = true;
            if (c) if (u.message !== void 0) {
              let D = t;
              if (typeof u.message != "string") {
                let A = { instancePath: s + "/error/message", schemaPath: "#/$defs/McpError/properties/message/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [A] : e.push(A), t++;
              }
              var c = D === t;
            } else var c = true;
          }
        } else {
          let b = { instancePath: s + "/error", schemaPath: "#/$defs/McpError/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          e === null ? e = [b] : e.push(b), t++;
        }
        var f = w === t;
      } else var f = true;
      if (f) if (a._meta !== void 0) {
        let u = a._meta, w = t;
        if (!(u && typeof u == "object" && !Array.isArray(u)) && u !== null) {
          let b = { instancePath: s + "/_meta", schemaPath: "#/anyOf/1/properties/_meta/type", keyword: "type", params: { type: us.anyOf[1].properties._meta.type }, message: "must be object,null" };
          e === null ? e = [b] : e.push(b), t++;
        }
        var f = w === t;
      } else var f = true;
    }
  } else {
    let y = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [y] : e.push(y), t++;
  }
  var k = P === t;
  if (n = n || k, k && r !== true && (r = r || {}, r.error = true, r._meta = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let y = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [y] : e.push(y), t++, Fa.errors = e, false;
  }
  return Fa.errors = e, o.props = r, t === 0;
}
H(Fa, "Bs"), Fa.evaluated = { dynamicProps: true, dynamicItems: false };
var Kr = ja;
var Gr = { description: "Response to the `auth/login` method.", type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, "x-side": "agent", "x-method": "auth/login" };
function ja(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ja.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a._meta !== void 0) {
      let i = a._meta;
      if (!(i && typeof i == "object" && !Array.isArray(i)) && i !== null) return ja.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Gr.properties._meta.type }, message: "must be object,null" }], false;
    }
  } else return ja.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return ja.errors = e, t === 0;
}
H(ja, "bs"), ja.evaluated = { props: { _meta: true }, dynamicProps: false, dynamicItems: false };
var Jr = _a;
var Yr = { description: "Response to the `auth/logout` method.", type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, "x-side": "agent", "x-method": "auth/logout" };
function _a(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = _a.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a._meta !== void 0) {
      let i = a._meta;
      if (!(i && typeof i == "object" && !Array.isArray(i)) && i !== null) return _a.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Yr.properties._meta.type }, message: "must be object,null" }], false;
    }
  } else return _a.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return _a.errors = e, t === 0;
}
H(_a, "_s"), _a.evaluated = { props: { _meta: true }, dynamicProps: false, dynamicItems: false };
var Zr = qa;
var Qr = { description: "Response from closing a session.", type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, "x-side": "agent", "x-method": "session/close" };
function qa(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = qa.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a._meta !== void 0) {
      let i = a._meta;
      if (!(i && typeof i == "object" && !Array.isArray(i)) && i !== null) return qa.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Qr.properties._meta.type }, message: "must be object,null" }], false;
    }
  } else return qa.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return qa.errors = e, t === 0;
}
H(qa, "ws"), qa.evaluated = { props: { _meta: true }, dynamicProps: false, dynamicItems: false };
var Xr = ua;
var ei = { description: "Response from the client to an elicitation request.", type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, anyOf: [{ description: "The user accepted and provided content.", type: "object", properties: { action: { type: "string", const: "accept" } }, required: ["action"], allOf: [{ $ref: "#/$defs/ElicitationAcceptAction" }] }, { description: "The user declined the elicitation.", type: "object", properties: { action: { type: "string", const: "decline" } }, required: ["action"] }, { description: "The elicitation was cancelled.", type: "object", properties: { action: { type: "string", const: "cancel" } }, required: ["action"] }, { title: "other", description: `Custom or future elicitation action.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

Agents that do not understand this action should preserve the raw
payload when storing, replaying, proxying, or forwarding elicitation
responses. They MUST NOT treat it as a known elicitation action.`, type: "object", properties: { action: { description: "Custom or future elicitation action.\n\nValues beginning with `_` are reserved for implementation-specific\nextensions. Unknown values that do not begin with `_` are reserved for\nfuture ACP variants.", type: "string" } }, required: ["action"], not: { anyOf: [{ type: "object", properties: { action: { type: "string", const: "accept" } }, required: ["action"] }, { type: "object", properties: { action: { type: "string", const: "decline" } }, required: ["action"] }, { type: "object", properties: { action: { type: "string", const: "cancel" } }, required: ["action"] }] }, additionalProperties: true }], "x-side": "client", "x-method": "elicitation/create" };
var ti = { description: "The user accepted the elicitation and provided content.", type: "object", properties: { content: { description: "The user-provided content, if any, as an object matching the requested schema.", type: ["object", "null"], additionalProperties: { $ref: "#/$defs/ElicitationContentValue" } } } };
function Ht(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Ht.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.content !== void 0) {
      let r = a.content, P = t;
      if (!(r && typeof r == "object" && !Array.isArray(r)) && r !== null) return Ht.errors = [{ instancePath: s + "/content", schemaPath: "#/properties/content/type", keyword: "type", params: { type: ti.properties.content.type }, message: "must be object,null" }], false;
      if (t === P && r && typeof r == "object" && !Array.isArray(r)) for (let c in r) {
        let f = r[c], k = t, y = t, u = false, w = t;
        if (typeof f != "string") {
          let A = { instancePath: s + "/content/" + c.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/$defs/ElicitationContentValue/anyOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [A] : e.push(A), t++;
        }
        var n = w === t;
        u = u || n;
        let T = t;
        if (!(typeof f == "number" && !(f % 1) && !isNaN(f))) {
          let A = { instancePath: s + "/content/" + c.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/$defs/ElicitationContentValue/anyOf/1/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
          e === null ? e = [A] : e.push(A), t++;
        }
        var n = T === t;
        u = u || n;
        let b = t;
        if (t === b && typeof f != "number") {
          let A = { instancePath: s + "/content/" + c.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/$defs/ElicitationContentValue/anyOf/2/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          e === null ? e = [A] : e.push(A), t++;
        }
        var n = b === t;
        u = u || n;
        let D = t;
        if (typeof f != "boolean") {
          let A = { instancePath: s + "/content/" + c.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/$defs/ElicitationContentValue/anyOf/3/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
          e === null ? e = [A] : e.push(A), t++;
        }
        var n = D === t;
        u = u || n;
        let _ = t;
        if (t === _) if (Array.isArray(f)) {
          var i = true;
          let A = f.length;
          for (let O = 0; O < A; O++) {
            let g = t;
            if (typeof f[O] != "string") {
              let h = { instancePath: s + "/content/" + c.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + O, schemaPath: "#/$defs/ElicitationContentValue/anyOf/4/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              e === null ? e = [h] : e.push(h), t++;
            }
            var i = g === t;
            if (!i) break;
          }
        } else {
          let A = { instancePath: s + "/content/" + c.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/$defs/ElicitationContentValue/anyOf/4/type", keyword: "type", params: { type: "array" }, message: "must be array" };
          e === null ? e = [A] : e.push(A), t++;
        }
        var n = _ === t;
        if (u = u || n, u) t = y, e !== null && (y ? e.length = y : e = null);
        else {
          let A = { instancePath: s + "/content/" + c.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/$defs/ElicitationContentValue/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
          return e === null ? e = [A] : e.push(A), t++, Ht.errors = e, false;
        }
        var d = k === t;
        if (!d) break;
      }
    }
  } else return Ht.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Ht.errors = e, t === 0;
}
H(Ht, "Dt"), Ht.evaluated = { props: { content: true }, dynamicProps: false, dynamicItems: false };
function ua(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ua.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (Ht(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Ht.errors : e.concat(Ht.errors), t = e.length), t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let v;
    if (a.action === void 0 && (v = "action")) {
      let h = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: v }, message: "must have required property '" + v + "'" };
      e === null ? e = [h] : e.push(h), t++;
    } else if (a.action !== void 0) {
      let h = a.action;
      if (typeof h != "string") {
        let j = { instancePath: s + "/action", schemaPath: "#/anyOf/0/properties/action/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [j] : e.push(j), t++;
      }
      if (h !== "accept") {
        let j = { instancePath: s + "/action", schemaPath: "#/anyOf/0/properties/action/const", keyword: "const", params: { allowedValue: "accept" }, message: "must be equal to constant" };
        e === null ? e = [j] : e.push(j), t++;
      }
    }
  } else {
    let v = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [v] : e.push(v), t++;
  }
  var g = d === t;
  if (n = n || g, g) {
    var r = {};
    r.action = true, r.content = true;
  }
  let P = t;
  if (t === P) if (a && typeof a == "object" && !Array.isArray(a)) {
    let v;
    if (a.action === void 0 && (v = "action")) {
      let h = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: v }, message: "must have required property '" + v + "'" };
      e === null ? e = [h] : e.push(h), t++;
    } else if (a.action !== void 0) {
      let h = a.action;
      if (typeof h != "string") {
        let j = { instancePath: s + "/action", schemaPath: "#/anyOf/1/properties/action/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [j] : e.push(j), t++;
      }
      if (h !== "decline") {
        let j = { instancePath: s + "/action", schemaPath: "#/anyOf/1/properties/action/const", keyword: "const", params: { allowedValue: "decline" }, message: "must be equal to constant" };
        e === null ? e = [j] : e.push(j), t++;
      }
    }
  } else {
    let v = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [v] : e.push(v), t++;
  }
  var g = P === t;
  n = n || g, g && r !== true && (r = r || {}, r.action = true);
  let c = t;
  if (t === c) if (a && typeof a == "object" && !Array.isArray(a)) {
    let v;
    if (a.action === void 0 && (v = "action")) {
      let h = { instancePath: s, schemaPath: "#/anyOf/2/required", keyword: "required", params: { missingProperty: v }, message: "must have required property '" + v + "'" };
      e === null ? e = [h] : e.push(h), t++;
    } else if (a.action !== void 0) {
      let h = a.action;
      if (typeof h != "string") {
        let j = { instancePath: s + "/action", schemaPath: "#/anyOf/2/properties/action/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [j] : e.push(j), t++;
      }
      if (h !== "cancel") {
        let j = { instancePath: s + "/action", schemaPath: "#/anyOf/2/properties/action/const", keyword: "const", params: { allowedValue: "cancel" }, message: "must be equal to constant" };
        e === null ? e = [j] : e.push(j), t++;
      }
    }
  } else {
    let v = { instancePath: s, schemaPath: "#/anyOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [v] : e.push(v), t++;
  }
  var g = c === t;
  n = n || g, g && r !== true && (r = r || {}, r.action = true);
  let f = t, k = t, y = t, u = t, w = false, T = t;
  if (t === T) if (a && typeof a == "object" && !Array.isArray(a)) {
    let v;
    if (a.action === void 0 && (v = "action")) {
      let h = {};
      e === null ? e = [h] : e.push(h), t++;
    } else if (a.action !== void 0) {
      let h = a.action;
      if (typeof h != "string") {
        let j = {};
        e === null ? e = [j] : e.push(j), t++;
      }
      if (h !== "accept") {
        let j = {};
        e === null ? e = [j] : e.push(j), t++;
      }
    }
  } else {
    let v = {};
    e === null ? e = [v] : e.push(v), t++;
  }
  var A = T === t;
  if (w = w || A, A) {
    var b = {};
    b.action = true;
  }
  let D = t;
  if (t === D) if (a && typeof a == "object" && !Array.isArray(a)) {
    let v;
    if (a.action === void 0 && (v = "action")) {
      let h = {};
      e === null ? e = [h] : e.push(h), t++;
    } else if (a.action !== void 0) {
      let h = a.action;
      if (typeof h != "string") {
        let j = {};
        e === null ? e = [j] : e.push(j), t++;
      }
      if (h !== "decline") {
        let j = {};
        e === null ? e = [j] : e.push(j), t++;
      }
    }
  } else {
    let v = {};
    e === null ? e = [v] : e.push(v), t++;
  }
  var A = D === t;
  w = w || A, A && b !== true && (b = b || {}, b.action = true);
  let _ = t;
  if (t === _) if (a && typeof a == "object" && !Array.isArray(a)) {
    let v;
    if (a.action === void 0 && (v = "action")) {
      let h = {};
      e === null ? e = [h] : e.push(h), t++;
    } else if (a.action !== void 0) {
      let h = a.action;
      if (typeof h != "string") {
        let j = {};
        e === null ? e = [j] : e.push(j), t++;
      }
      if (h !== "cancel") {
        let j = {};
        e === null ? e = [j] : e.push(j), t++;
      }
    }
  } else {
    let v = {};
    e === null ? e = [v] : e.push(v), t++;
  }
  var A = _ === t;
  if (w = w || A, A && b !== true && (b = b || {}, b.action = true), w) t = u, e !== null && (u ? e.length = u : e = null);
  else {
    let v = {};
    e === null ? e = [v] : e.push(v), t++;
  }
  var O = y === t;
  if (O) {
    let v = { instancePath: s, schemaPath: "#/anyOf/3/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [v] : e.push(v), t++;
  } else t = k, e !== null && (k ? e.length = k : e = null);
  if (t === f) if (a && typeof a == "object" && !Array.isArray(a)) {
    let v;
    if (a.action === void 0 && (v = "action")) {
      let h = { instancePath: s, schemaPath: "#/anyOf/3/required", keyword: "required", params: { missingProperty: v }, message: "must have required property '" + v + "'" };
      e === null ? e = [h] : e.push(h), t++;
    } else if (a.action !== void 0 && typeof a.action != "string") {
      let h = { instancePath: s + "/action", schemaPath: "#/anyOf/3/properties/action/type", keyword: "type", params: { type: "string" }, message: "must be string" };
      e === null ? e = [h] : e.push(h), t++;
    }
  } else {
    let v = { instancePath: s, schemaPath: "#/anyOf/3/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [v] : e.push(v), t++;
  }
  var g = f === t;
  if (n = n || g, g && r !== true && (r = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let v = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [v] : e.push(v), t++, ua.errors = e, false;
  }
  if (t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (r !== true && (r = r || {}, r._meta = true), a._meta !== void 0) {
      let v = a._meta;
      if (!(v && typeof v == "object" && !Array.isArray(v)) && v !== null) return ua.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: ei.properties._meta.type }, message: "must be object,null" }], false;
    }
  } else return ua.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return ua.errors = e, o.props = r, t === 0;
}
H(ua, "ss"), ua.evaluated = { dynamicProps: true, dynamicItems: false };
var ai = Ia;
var si = { description: "Response from deleting a session.", type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, "x-side": "agent", "x-method": "session/delete" };
function Ia(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Ia.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a._meta !== void 0) {
      let i = a._meta;
      if (!(i && typeof i == "object" && !Array.isArray(i)) && i !== null) return Ia.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: si.properties._meta.type }, message: "must be object,null" }], false;
    }
  } else return Ia.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Ia.errors = e, t === 0;
}
H(Ia, "ks"), Ia.evaluated = { props: { _meta: true }, dynamicProps: false, dynamicItems: false };
var ri = xt;
var ii = { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Response from forking an existing session.`, type: "object", properties: { sessionId: { description: "Unique identifier for the newly created forked session.", allOf: [{ $ref: "#/$defs/SessionId" }] }, configOptions: { description: "Initial session configuration options.", type: "array", items: { $ref: "#/$defs/SessionConfigOption" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, availableCommands: { description: "Initial commands the agent can execute in this session.\n\nOptional. Omitted or empty means no initial commands are advertised.\nSenders MUST use an array, not `null`; receivers treat `null` like omission.\nLater `available_commands_update` notifications replace this list.", type: "array", items: { $ref: "#/$defs/AvailableCommand" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["sessionId"], "x-side": "agent", "x-method": "session/fork" };
var hs = { description: "A session configuration option selector and its current state.", type: "object", properties: { configId: { description: "Unique identifier for the configuration option.", allOf: [{ $ref: "#/$defs/SessionConfigId" }] }, name: { description: "Human-readable label for the option.", type: "string" }, description: { description: "Optional description for the Client to display to the user.", type: ["string", "null"], "x-deserialize-default-on-error": true }, category: { description: "Optional semantic category for this option (UX only).", anyOf: [{ $ref: "#/$defs/SessionConfigOptionCategory" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["configId", "name"], anyOf: [{ description: "Single-value selector (dropdown).", type: "object", properties: { type: { type: "string", const: "select" } }, required: ["type"], allOf: [{ $ref: "#/$defs/SessionConfigSelect" }] }, { description: "Boolean on/off toggle.", type: "object", properties: { type: { type: "string", const: "boolean" } }, required: ["type"], allOf: [{ $ref: "#/$defs/SessionConfigBoolean" }] }, { title: "other", description: `Custom or future session configuration option payload.

Values beginning with \`_\` are reserved for implementation-specific
extensions. Unknown values that do not begin with \`_\` are reserved for
future ACP variants.

Clients that do not understand this option type should preserve the raw
payload when storing, replaying, proxying, or forwarding configuration
data, and otherwise ignore the option or display it generically.`, type: "object", properties: { type: { description: "Custom or future session configuration option type.\n\nValues beginning with `_` are reserved for implementation-specific\nextensions. Unknown values that do not begin with `_` are reserved for\nfuture ACP variants.", type: "string" } }, required: ["type"], not: { anyOf: [{ type: "object", properties: { type: { type: "string", const: "select" } }, required: ["type"] }, { type: "object", properties: { type: { type: "string", const: "boolean" } }, required: ["type"] }] }, additionalProperties: true }] };
var fs = { description: "A possible value for a session configuration option.", type: "object", properties: { value: { description: "Unique identifier for this option value.", allOf: [{ $ref: "#/$defs/SessionConfigValueId" }] }, name: { description: "Human-readable label for this option value.", type: "string" }, description: { description: "Optional description for this option value.", type: ["string", "null"], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["value", "name"] };
function Ue(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Ue.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.value === void 0 && (n = "value") || a.name === void 0 && (n = "name")) return Ue.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.value !== void 0) {
      let d = t;
      if (typeof a.value != "string") return Ue.errors = [{ instancePath: s + "/value", schemaPath: "#/$defs/SessionConfigValueId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) {
      if (a.name !== void 0) {
        let r = t;
        if (typeof a.name != "string") return Ue.errors = [{ instancePath: s + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = r === t;
      } else var i = true;
      if (i) {
        if (a.description !== void 0) {
          let P = a.description, c = t;
          if (typeof P != "string" && P !== null) return Ue.errors = [{ instancePath: s + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: fs.properties.description.type }, message: "must be string,null" }], false;
          var i = c === t;
        } else var i = true;
        if (i) if (a._meta !== void 0) {
          let P = a._meta, c = t;
          if (!(P && typeof P == "object" && !Array.isArray(P)) && P !== null) return Ue.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: fs.properties._meta.type }, message: "must be object,null" }], false;
          var i = c === t;
        } else var i = true;
      }
    }
  } else return Ue.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Ue.errors = e, t === 0;
}
H(Ue, "Ie"), Ue.evaluated = { props: { value: true, name: true, description: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var ni = { description: "A group of possible values for a session configuration option.", type: "object", properties: { groupId: { description: "Unique identifier for this group.", allOf: [{ $ref: "#/$defs/SessionConfigGroupId" }] }, name: { description: "Human-readable label for this group.", type: "string" }, options: { description: "The set of option values in this group.", type: "array", items: { $ref: "#/$defs/SessionConfigSelectOption" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["groupId", "name", "options"] };
function mt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = mt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let d;
    if (a.groupId === void 0 && (d = "groupId") || a.name === void 0 && (d = "name") || a.options === void 0 && (d = "options")) return mt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], false;
    if (a.groupId !== void 0) {
      let r = t;
      if (typeof a.groupId != "string") return mt.errors = [{ instancePath: s + "/groupId", schemaPath: "#/$defs/SessionConfigGroupId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = r === t;
    } else var i = true;
    if (i) {
      if (a.name !== void 0) {
        let P = t;
        if (typeof a.name != "string") return mt.errors = [{ instancePath: s + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = P === t;
      } else var i = true;
      if (i) {
        if (a.options !== void 0) {
          let c = a.options, f = t;
          if (t === f) if (Array.isArray(c)) {
            var n = true;
            let y = c.length;
            for (let u = 0; u < y; u++) {
              let w = t;
              Ue(c[u], { instancePath: s + "/options/" + u, parentData: c, parentDataProperty: u, rootData: $, dynamicAnchors: U }) || (e = e === null ? Ue.errors : e.concat(Ue.errors), t = e.length);
              var n = w === t;
              if (!n) break;
            }
          } else return mt.errors = [{ instancePath: s + "/options", schemaPath: "#/properties/options/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
          var i = f === t;
        } else var i = true;
        if (i) if (a._meta !== void 0) {
          let c = a._meta, f = t;
          if (!(c && typeof c == "object" && !Array.isArray(c)) && c !== null) return mt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: ni.properties._meta.type }, message: "must be object,null" }], false;
          var i = f === t;
        } else var i = true;
      }
    }
  } else return mt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return mt.errors = e, t === 0;
}
H(mt, "it"), mt.evaluated = { props: { groupId: true, name: true, options: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function ha(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ha.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (t === d) if (Array.isArray(a)) {
    var r = true;
    let y = a.length;
    for (let u = 0; u < y; u++) {
      let w = t;
      Ue(a[u], { instancePath: s + "/" + u, parentData: a, parentDataProperty: u, rootData: $, dynamicAnchors: U }) || (e = e === null ? Ue.errors : e.concat(Ue.errors), t = e.length);
      var r = w === t;
      if (!r) break;
    }
  } else {
    let y = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "array" }, message: "must be array" };
    e === null ? e = [y] : e.push(y), t++;
  }
  var k = d === t;
  if (n = n || k, k) var P = true;
  let c = t;
  if (t === c) if (Array.isArray(a)) {
    var f = true;
    let y = a.length;
    for (let u = 0; u < y; u++) {
      let w = t;
      mt(a[u], { instancePath: s + "/" + u, parentData: a, parentDataProperty: u, rootData: $, dynamicAnchors: U }) || (e = e === null ? mt.errors : e.concat(mt.errors), t = e.length);
      var f = w === t;
      if (!f) break;
    }
  } else {
    let y = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "array" }, message: "must be array" };
    e === null ? e = [y] : e.push(y), t++;
  }
  var k = c === t;
  if (n = n || k, k && P !== true && (P = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let y = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [y] : e.push(y), t++, ha.errors = e, false;
  }
  return ha.errors = e, o.items = P, t === 0;
}
H(ha, "us"), ha.evaluated = { dynamicProps: false, dynamicItems: true };
function Wt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Wt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.currentValue === void 0 && (n = "currentValue") || a.options === void 0 && (n = "options")) return Wt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.currentValue !== void 0) {
      let d = t;
      if (typeof a.currentValue != "string") return Wt.errors = [{ instancePath: s + "/currentValue", schemaPath: "#/$defs/SessionConfigValueId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) if (a.options !== void 0) {
      let d = t;
      ha(a.options, { instancePath: s + "/options", parentData: a, parentDataProperty: "options", rootData: $, dynamicAnchors: U }) || (e = e === null ? ha.errors : e.concat(ha.errors), t = e.length);
      var i = d === t;
    } else var i = true;
  } else return Wt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Wt.errors = e, t === 0;
}
H(Wt, "Vt"), Wt.evaluated = { props: { currentValue: true, options: true }, dynamicProps: false, dynamicItems: false };
function te(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = te.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (Wt(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Wt.errors : e.concat(Wt.errors), t = e.length), t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let h;
    if (a.type === void 0 && (h = "type")) {
      let j = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: h }, message: "must have required property '" + h + "'" };
      e === null ? e = [j] : e.push(j), t++;
    } else if (a.type !== void 0) {
      let j = a.type;
      if (typeof j != "string") {
        let q = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [q] : e.push(q), t++;
      }
      if (j !== "select") {
        let q = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/const", keyword: "const", params: { allowedValue: "select" }, message: "must be equal to constant" };
        e === null ? e = [q] : e.push(q), t++;
      }
    }
  } else {
    let h = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [h] : e.push(h), t++;
  }
  var A = d === t;
  if (n = n || A, A) {
    var r = {};
    r.type = true, r.currentValue = true, r.options = true;
  }
  let P = t;
  if (t === t) if (a && typeof a == "object" && !Array.isArray(a)) {
    let h;
    if (a.currentValue === void 0 && (h = "currentValue")) {
      let j = { instancePath: s, schemaPath: "#/$defs/SessionConfigBoolean/required", keyword: "required", params: { missingProperty: h }, message: "must have required property '" + h + "'" };
      e === null ? e = [j] : e.push(j), t++;
    } else if (a.currentValue !== void 0 && typeof a.currentValue != "boolean") {
      let j = { instancePath: s + "/currentValue", schemaPath: "#/$defs/SessionConfigBoolean/properties/currentValue/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
      e === null ? e = [j] : e.push(j), t++;
    }
  } else {
    let h = { instancePath: s, schemaPath: "#/$defs/SessionConfigBoolean/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [h] : e.push(h), t++;
  }
  if (t === P) if (a && typeof a == "object" && !Array.isArray(a)) {
    let h;
    if (a.type === void 0 && (h = "type")) {
      let j = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: h }, message: "must have required property '" + h + "'" };
      e === null ? e = [j] : e.push(j), t++;
    } else if (a.type !== void 0) {
      let j = a.type;
      if (typeof j != "string") {
        let q = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [q] : e.push(q), t++;
      }
      if (j !== "boolean") {
        let q = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/const", keyword: "const", params: { allowedValue: "boolean" }, message: "must be equal to constant" };
        e === null ? e = [q] : e.push(q), t++;
      }
    }
  } else {
    let h = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [h] : e.push(h), t++;
  }
  var A = P === t;
  n = n || A, A && r !== true && (r = r || {}, r.type = true, r.currentValue = true);
  let c = t, f = t, k = t, y = t, u = false, w = t;
  if (t === w) if (a && typeof a == "object" && !Array.isArray(a)) {
    let h;
    if (a.type === void 0 && (h = "type")) {
      let j = {};
      e === null ? e = [j] : e.push(j), t++;
    } else if (a.type !== void 0) {
      let j = a.type;
      if (typeof j != "string") {
        let q = {};
        e === null ? e = [q] : e.push(q), t++;
      }
      if (j !== "select") {
        let q = {};
        e === null ? e = [q] : e.push(q), t++;
      }
    }
  } else {
    let h = {};
    e === null ? e = [h] : e.push(h), t++;
  }
  var D = w === t;
  if (u = u || D, D) {
    var T = {};
    T.type = true;
  }
  let b = t;
  if (t === b) if (a && typeof a == "object" && !Array.isArray(a)) {
    let h;
    if (a.type === void 0 && (h = "type")) {
      let j = {};
      e === null ? e = [j] : e.push(j), t++;
    } else if (a.type !== void 0) {
      let j = a.type;
      if (typeof j != "string") {
        let q = {};
        e === null ? e = [q] : e.push(q), t++;
      }
      if (j !== "boolean") {
        let q = {};
        e === null ? e = [q] : e.push(q), t++;
      }
    }
  } else {
    let h = {};
    e === null ? e = [h] : e.push(h), t++;
  }
  var D = b === t;
  if (u = u || D, D && T !== true && (T = T || {}, T.type = true), u) t = y, e !== null && (y ? e.length = y : e = null);
  else {
    let h = {};
    e === null ? e = [h] : e.push(h), t++;
  }
  var _ = k === t;
  if (_) {
    let h = { instancePath: s, schemaPath: "#/anyOf/2/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [h] : e.push(h), t++;
  } else t = f, e !== null && (f ? e.length = f : e = null);
  if (t === c) if (a && typeof a == "object" && !Array.isArray(a)) {
    let h;
    if (a.type === void 0 && (h = "type")) {
      let j = { instancePath: s, schemaPath: "#/anyOf/2/required", keyword: "required", params: { missingProperty: h }, message: "must have required property '" + h + "'" };
      e === null ? e = [j] : e.push(j), t++;
    } else if (a.type !== void 0 && typeof a.type != "string") {
      let j = { instancePath: s + "/type", schemaPath: "#/anyOf/2/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
      e === null ? e = [j] : e.push(j), t++;
    }
  } else {
    let h = { instancePath: s, schemaPath: "#/anyOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [h] : e.push(h), t++;
  }
  var A = c === t;
  if (n = n || A, A && r !== true && (r = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let h = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [h] : e.push(h), t++, te.errors = e, false;
  }
  if (t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let h;
    if (a.configId === void 0 && (h = "configId") || a.name === void 0 && (h = "name")) return te.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: h }, message: "must have required property '" + h + "'" }], false;
    if (r !== true && (r = r || {}, r.configId = true, r.name = true, r.description = true, r.category = true, r._meta = true), a.configId !== void 0) {
      let j = t;
      if (typeof a.configId != "string") return te.errors = [{ instancePath: s + "/configId", schemaPath: "#/$defs/SessionConfigId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var O = j === t;
    } else var O = true;
    if (O) {
      if (a.name !== void 0) {
        let q = t;
        if (typeof a.name != "string") return te.errors = [{ instancePath: s + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var O = q === t;
      } else var O = true;
      if (O) {
        if (a.description !== void 0) {
          let I = a.description, x = t;
          if (typeof I != "string" && I !== null) return te.errors = [{ instancePath: s + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: hs.properties.description.type }, message: "must be string,null" }], false;
          var O = x === t;
        } else var O = true;
        if (O) {
          if (a.category !== void 0) {
            let x = a.category, M = t, V = t, z = false, N = t, G = t, L = false, K = t;
            if (typeof x != "string") {
              let Y = { instancePath: s + "/category", schemaPath: "#/$defs/SessionConfigOptionCategory/anyOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              e === null ? e = [Y] : e.push(Y), t++;
            }
            if (x !== "mode") {
              let Y = { instancePath: s + "/category", schemaPath: "#/$defs/SessionConfigOptionCategory/anyOf/0/const", keyword: "const", params: { allowedValue: "mode" }, message: "must be equal to constant" };
              e === null ? e = [Y] : e.push(Y), t++;
            }
            var g = K === t;
            L = L || g;
            let B = t;
            if (typeof x != "string") {
              let Y = { instancePath: s + "/category", schemaPath: "#/$defs/SessionConfigOptionCategory/anyOf/1/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              e === null ? e = [Y] : e.push(Y), t++;
            }
            if (x !== "model") {
              let Y = { instancePath: s + "/category", schemaPath: "#/$defs/SessionConfigOptionCategory/anyOf/1/const", keyword: "const", params: { allowedValue: "model" }, message: "must be equal to constant" };
              e === null ? e = [Y] : e.push(Y), t++;
            }
            var g = B === t;
            L = L || g;
            let W = t;
            if (typeof x != "string") {
              let Y = { instancePath: s + "/category", schemaPath: "#/$defs/SessionConfigOptionCategory/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              e === null ? e = [Y] : e.push(Y), t++;
            }
            if (x !== "model_config") {
              let Y = { instancePath: s + "/category", schemaPath: "#/$defs/SessionConfigOptionCategory/anyOf/2/const", keyword: "const", params: { allowedValue: "model_config" }, message: "must be equal to constant" };
              e === null ? e = [Y] : e.push(Y), t++;
            }
            var g = W === t;
            L = L || g;
            let ut = t;
            if (typeof x != "string") {
              let Y = { instancePath: s + "/category", schemaPath: "#/$defs/SessionConfigOptionCategory/anyOf/3/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              e === null ? e = [Y] : e.push(Y), t++;
            }
            if (x !== "thought_level") {
              let Y = { instancePath: s + "/category", schemaPath: "#/$defs/SessionConfigOptionCategory/anyOf/3/const", keyword: "const", params: { allowedValue: "thought_level" }, message: "must be equal to constant" };
              e === null ? e = [Y] : e.push(Y), t++;
            }
            var g = ut === t;
            L = L || g;
            let E = t;
            if (typeof x != "string") {
              let Y = { instancePath: s + "/category", schemaPath: "#/$defs/SessionConfigOptionCategory/anyOf/4/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              e === null ? e = [Y] : e.push(Y), t++;
            }
            var g = E === t;
            if (L = L || g, L) t = G, e !== null && (G ? e.length = G : e = null);
            else {
              let Y = { instancePath: s + "/category", schemaPath: "#/$defs/SessionConfigOptionCategory/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
              e === null ? e = [Y] : e.push(Y), t++;
            }
            var v = N === t;
            z = z || v;
            let Nt = t;
            if (x !== null) {
              let Y = { instancePath: s + "/category", schemaPath: "#/properties/category/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
              e === null ? e = [Y] : e.push(Y), t++;
            }
            var v = Nt === t;
            if (z = z || v, z) t = V, e !== null && (V ? e.length = V : e = null);
            else {
              let Y = { instancePath: s + "/category", schemaPath: "#/properties/category/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
              return e === null ? e = [Y] : e.push(Y), t++, te.errors = e, false;
            }
            var O = M === t;
          } else var O = true;
          if (O) if (a._meta !== void 0) {
            let x = a._meta, M = t;
            if (!(x && typeof x == "object" && !Array.isArray(x)) && x !== null) return te.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: hs.properties._meta.type }, message: "must be object,null" }], false;
            var O = M === t;
          } else var O = true;
        }
      }
    }
  } else return te.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return te.errors = e, o.props = r, t === 0;
}
H(te, "se"), te.evaluated = { dynamicProps: true, dynamicItems: false };
var oi = { description: "Information about a command.", type: "object", properties: { name: { description: "Command name (e.g., `create_plan`, `research_codebase`).", type: "string" }, description: { description: "Human-readable description of what the command does.", type: "string" }, input: { description: "Input for the command if required", anyOf: [{ $ref: "#/$defs/AvailableCommandInput" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["name", "description"] };
var pi = { description: "All text that was typed after the command name is provided as input.", type: "object", properties: { hint: { description: "A hint to display when the input hasn't been provided yet", type: "string" }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["hint"] };
function fa(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = fa.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (t === t) if (a && typeof a == "object" && !Array.isArray(a)) {
    let A;
    if (a.hint === void 0 && (A = "hint")) {
      let O = { instancePath: s, schemaPath: "#/$defs/TextCommandInput/required", keyword: "required", params: { missingProperty: A }, message: "must have required property '" + A + "'" };
      e === null ? e = [O] : e.push(O), t++;
    } else {
      if (a.hint !== void 0) {
        let O = t;
        if (typeof a.hint != "string") {
          let v = { instancePath: s + "/hint", schemaPath: "#/$defs/TextCommandInput/properties/hint/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [v] : e.push(v), t++;
        }
        var r = O === t;
      } else var r = true;
      if (r) if (a._meta !== void 0) {
        let O = a._meta, g = t;
        if (!(O && typeof O == "object" && !Array.isArray(O)) && O !== null) {
          let h = { instancePath: s + "/_meta", schemaPath: "#/$defs/TextCommandInput/properties/_meta/type", keyword: "type", params: { type: pi.properties._meta.type }, message: "must be object,null" };
          e === null ? e = [h] : e.push(h), t++;
        }
        var r = g === t;
      } else var r = true;
    }
  } else {
    let A = { instancePath: s, schemaPath: "#/$defs/TextCommandInput/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [A] : e.push(A), t++;
  }
  if (t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let A;
    if (a.type === void 0 && (A = "type")) {
      let O = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: A }, message: "must have required property '" + A + "'" };
      e === null ? e = [O] : e.push(O), t++;
    } else if (a.type !== void 0) {
      let O = a.type;
      if (typeof O != "string") {
        let g = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [g] : e.push(g), t++;
      }
      if (O !== "text") {
        let g = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/const", keyword: "const", params: { allowedValue: "text" }, message: "must be equal to constant" };
        e === null ? e = [g] : e.push(g), t++;
      }
    }
  } else {
    let A = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [A] : e.push(A), t++;
  }
  var _ = d === t;
  if (n = n || _, _) {
    var P = {};
    P.type = true, P.hint = true, P._meta = true;
  }
  let c = t, f = t, k = t, y = t, u = false, w = t;
  if (t === w) if (a && typeof a == "object" && !Array.isArray(a)) {
    let A;
    if (a.type === void 0 && (A = "type")) {
      let O = {};
      e === null ? e = [O] : e.push(O), t++;
    } else if (a.type !== void 0) {
      let O = a.type;
      if (typeof O != "string") {
        let g = {};
        e === null ? e = [g] : e.push(g), t++;
      }
      if (O !== "text") {
        let g = {};
        e === null ? e = [g] : e.push(g), t++;
      }
    }
  } else {
    let A = {};
    e === null ? e = [A] : e.push(A), t++;
  }
  var T = w === t;
  if (u = u || T, T) {
    var b = {};
    b.type = true;
  }
  if (u) t = y, e !== null && (y ? e.length = y : e = null);
  else {
    let A = {};
    e === null ? e = [A] : e.push(A), t++;
  }
  var D = k === t;
  if (D) {
    let A = { instancePath: s, schemaPath: "#/anyOf/1/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [A] : e.push(A), t++;
  } else t = f, e !== null && (f ? e.length = f : e = null);
  if (t === c) if (a && typeof a == "object" && !Array.isArray(a)) {
    let A;
    if (a.type === void 0 && (A = "type")) {
      let O = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: A }, message: "must have required property '" + A + "'" };
      e === null ? e = [O] : e.push(O), t++;
    } else if (a.type !== void 0 && typeof a.type != "string") {
      let O = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
      e === null ? e = [O] : e.push(O), t++;
    }
  } else {
    let A = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [A] : e.push(A), t++;
  }
  var _ = c === t;
  if (n = n || _, _ && P !== true && (P = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let A = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [A] : e.push(A), t++, fa.errors = e, false;
  }
  return fa.errors = e, o.props = P, t === 0;
}
H(fa, "fs"), fa.evaluated = { dynamicProps: true, dynamicItems: false };
function oe(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = oe.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let d;
    if (a.name === void 0 && (d = "name") || a.description === void 0 && (d = "description")) return oe.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], false;
    if (a.name !== void 0) {
      let r = t;
      if (typeof a.name != "string") return oe.errors = [{ instancePath: s + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = r === t;
    } else var i = true;
    if (i) {
      if (a.description !== void 0) {
        let P = t;
        if (typeof a.description != "string") return oe.errors = [{ instancePath: s + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = P === t;
      } else var i = true;
      if (i) {
        if (a.input !== void 0) {
          let c = a.input, f = t, k = t, y = false, u = t;
          fa(c, { instancePath: s + "/input", parentData: a, parentDataProperty: "input", rootData: $, dynamicAnchors: U }) || (e = e === null ? fa.errors : e.concat(fa.errors), t = e.length);
          var n = u === t;
          y = y || n;
          let w = t;
          if (c !== null) {
            let b = { instancePath: s + "/input", schemaPath: "#/properties/input/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
            e === null ? e = [b] : e.push(b), t++;
          }
          var n = w === t;
          if (y = y || n, y) t = k, e !== null && (k ? e.length = k : e = null);
          else {
            let b = { instancePath: s + "/input", schemaPath: "#/properties/input/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            return e === null ? e = [b] : e.push(b), t++, oe.errors = e, false;
          }
          var i = f === t;
        } else var i = true;
        if (i) if (a._meta !== void 0) {
          let c = a._meta, f = t;
          if (!(c && typeof c == "object" && !Array.isArray(c)) && c !== null) return oe.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: oi.properties._meta.type }, message: "must be object,null" }], false;
          var i = f === t;
        } else var i = true;
      }
    }
  } else return oe.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return oe.errors = e, t === 0;
}
H(oe, "oe"), oe.evaluated = { props: { name: true, description: true, input: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function xt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = xt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let r;
    if (a.sessionId === void 0 && (r = "sessionId")) return xt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: r }, message: "must have required property '" + r + "'" }], false;
    if (a.sessionId !== void 0) {
      let P = t;
      if (typeof a.sessionId != "string") return xt.errors = [{ instancePath: s + "/sessionId", schemaPath: "#/$defs/SessionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = P === t;
    } else var i = true;
    if (i) {
      if (a.configOptions !== void 0) {
        let c = a.configOptions, f = t;
        if (t === f) if (Array.isArray(c)) {
          var n = true;
          let y = c.length;
          for (let u = 0; u < y; u++) {
            let w = t;
            te(c[u], { instancePath: s + "/configOptions/" + u, parentData: c, parentDataProperty: u, rootData: $, dynamicAnchors: U }) || (e = e === null ? te.errors : e.concat(te.errors), t = e.length);
            var n = w === t;
            if (!n) break;
          }
        } else return xt.errors = [{ instancePath: s + "/configOptions", schemaPath: "#/properties/configOptions/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
        var i = f === t;
      } else var i = true;
      if (i) {
        if (a.availableCommands !== void 0) {
          let f = a.availableCommands, k = t;
          if (t === k) if (Array.isArray(f)) {
            var d = true;
            let u = f.length;
            for (let w = 0; w < u; w++) {
              let T = t;
              oe(f[w], { instancePath: s + "/availableCommands/" + w, parentData: f, parentDataProperty: w, rootData: $, dynamicAnchors: U }) || (e = e === null ? oe.errors : e.concat(oe.errors), t = e.length);
              var d = T === t;
              if (!d) break;
            }
          } else return xt.errors = [{ instancePath: s + "/availableCommands", schemaPath: "#/properties/availableCommands/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
          var i = k === t;
        } else var i = true;
        if (i) if (a._meta !== void 0) {
          let f = a._meta, k = t;
          if (!(f && typeof f == "object" && !Array.isArray(f)) && f !== null) return xt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: ii.properties._meta.type }, message: "must be object,null" }], false;
          var i = k === t;
        } else var i = true;
      }
    }
  } else return xt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return xt.errors = e, t === 0;
}
H(xt, "kt"), xt.evaluated = { props: { sessionId: true, configOptions: true, availableCommands: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var li = Kt;
var mi = { description: "Response from listing sessions.", type: "object", properties: { sessions: { description: "Array of session information objects.", type: "array", items: { $ref: "#/$defs/SessionInfo" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, nextCursor: { description: `Opaque cursor token. If present, pass this in the next request's cursor parameter
to fetch the next page. If absent, there are no more results.`, anyOf: [{ $ref: "#/$defs/SessionListCursor" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["sessions"], "x-side": "agent", "x-method": "session/list" };
var as = { description: "Information about a session returned by session/list", type: "object", properties: { sessionId: { description: "Unique identifier for the session", allOf: [{ $ref: "#/$defs/SessionId" }] }, cwd: { description: "The working directory for this session. Must be an absolute path.", allOf: [{ $ref: "#/$defs/AbsolutePath" }] }, additionalDirectories: { description: `Additional workspace roots reported for this session. Each path must be absolute.

When present, this is the complete ordered additional-root list reported
by the Agent. Omitted and empty values are equivalent: the response
reports no additional roots.`, type: "array", items: { $ref: "#/$defs/AbsolutePath" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, title: { description: "Human-readable title for the session", type: ["string", "null"], "x-deserialize-default-on-error": true }, updatedAt: { description: "RFC 3339 timestamp of last activity.", type: ["string", "null"], format: "date-time", "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["sessionId", "cwd"] };
function $e(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = $e.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let d;
    if (a.sessionId === void 0 && (d = "sessionId") || a.cwd === void 0 && (d = "cwd")) return $e.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], false;
    if (a.sessionId !== void 0) {
      let r = t;
      if (typeof a.sessionId != "string") return $e.errors = [{ instancePath: s + "/sessionId", schemaPath: "#/$defs/SessionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = r === t;
    } else var i = true;
    if (i) {
      if (a.cwd !== void 0) {
        let P = t;
        if (typeof a.cwd != "string") return $e.errors = [{ instancePath: s + "/cwd", schemaPath: "#/$defs/AbsolutePath/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = P === t;
      } else var i = true;
      if (i) {
        if (a.additionalDirectories !== void 0) {
          let c = a.additionalDirectories, f = t;
          if (t === f) if (Array.isArray(c)) {
            var n = true;
            let y = c.length;
            for (let u = 0; u < y; u++) {
              let w = t;
              if (typeof c[u] != "string") return $e.errors = [{ instancePath: s + "/additionalDirectories/" + u, schemaPath: "#/$defs/AbsolutePath/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
              var n = w === t;
              if (!n) break;
            }
          } else return $e.errors = [{ instancePath: s + "/additionalDirectories", schemaPath: "#/properties/additionalDirectories/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
          var i = f === t;
        } else var i = true;
        if (i) {
          if (a.title !== void 0) {
            let f = a.title, k = t;
            if (typeof f != "string" && f !== null) return $e.errors = [{ instancePath: s + "/title", schemaPath: "#/properties/title/type", keyword: "type", params: { type: as.properties.title.type }, message: "must be string,null" }], false;
            var i = k === t;
          } else var i = true;
          if (i) {
            if (a.updatedAt !== void 0) {
              let k = a.updatedAt, y = t;
              if (typeof k != "string" && k !== null) return $e.errors = [{ instancePath: s + "/updatedAt", schemaPath: "#/properties/updatedAt/type", keyword: "type", params: { type: as.properties.updatedAt.type }, message: "must be string,null" }], false;
              var i = y === t;
            } else var i = true;
            if (i) if (a._meta !== void 0) {
              let k = a._meta, y = t;
              if (!(k && typeof k == "object" && !Array.isArray(k)) && k !== null) return $e.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: as.properties._meta.type }, message: "must be object,null" }], false;
              var i = y === t;
            } else var i = true;
          }
        }
      }
    }
  } else return $e.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return $e.errors = e, t === 0;
}
H($e, "Oe"), $e.evaluated = { props: { sessionId: true, cwd: true, additionalDirectories: true, title: true, updatedAt: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function Kt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Kt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let r;
    if (a.sessions === void 0 && (r = "sessions")) return Kt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: r }, message: "must have required property '" + r + "'" }], false;
    if (a.sessions !== void 0) {
      let P = a.sessions, c = t;
      if (t === c) if (Array.isArray(P)) {
        var i = true;
        let k = P.length;
        for (let y = 0; y < k; y++) {
          let u = t;
          $e(P[y], { instancePath: s + "/sessions/" + y, parentData: P, parentDataProperty: y, rootData: $, dynamicAnchors: U }) || (e = e === null ? $e.errors : e.concat($e.errors), t = e.length);
          var i = u === t;
          if (!i) break;
        }
      } else return Kt.errors = [{ instancePath: s + "/sessions", schemaPath: "#/properties/sessions/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
      var n = c === t;
    } else var n = true;
    if (n) {
      if (a.nextCursor !== void 0) {
        let c = a.nextCursor, f = t, k = t, y = false, u = t;
        if (typeof c != "string") {
          let b = { instancePath: s + "/nextCursor", schemaPath: "#/$defs/SessionListCursor/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [b] : e.push(b), t++;
        }
        var d = u === t;
        y = y || d;
        let w = t;
        if (c !== null) {
          let b = { instancePath: s + "/nextCursor", schemaPath: "#/properties/nextCursor/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
          e === null ? e = [b] : e.push(b), t++;
        }
        var d = w === t;
        if (y = y || d, y) t = k, e !== null && (k ? e.length = k : e = null);
        else {
          let b = { instancePath: s + "/nextCursor", schemaPath: "#/properties/nextCursor/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
          return e === null ? e = [b] : e.push(b), t++, Kt.errors = e, false;
        }
        var n = f === t;
      } else var n = true;
      if (n) if (a._meta !== void 0) {
        let c = a._meta, f = t;
        if (!(c && typeof c == "object" && !Array.isArray(c)) && c !== null) return Kt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: mi.properties._meta.type }, message: "must be object,null" }], false;
        var n = f === t;
      } else var n = true;
    }
  } else return Kt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Kt.errors = e, t === 0;
}
H(Kt, "Ct"), Kt.evaluated = { props: { sessions: true, nextCursor: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var di = St;
var yi = { description: `Response from creating a new session.

New sessions default to \`idle\` until a state update reports otherwise.
Updates may arrive before or after this response. Clients MUST NOT overwrite
an already-reported state when the response arrives.

See protocol docs: [Creating a Session](https://agentclientprotocol.com/protocol/v2/draft/session-setup#creating-a-session)`, type: "object", properties: { sessionId: { description: `Unique identifier for the created session.

Used in all subsequent requests for this conversation.`, allOf: [{ $ref: "#/$defs/SessionId" }] }, configOptions: { description: "Initial session configuration options.", type: "array", items: { $ref: "#/$defs/SessionConfigOption" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, availableCommands: { description: "Initial commands the agent can execute in this session.\n\nOptional. Omitted or empty means no initial commands are advertised.\nSenders MUST use an array, not `null`; receivers treat `null` like omission.\nLater `available_commands_update` notifications replace this list.", type: "array", items: { $ref: "#/$defs/AvailableCommand" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["sessionId"], "x-side": "agent", "x-method": "session/new" };
function St(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = St.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let r;
    if (a.sessionId === void 0 && (r = "sessionId")) return St.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: r }, message: "must have required property '" + r + "'" }], false;
    if (a.sessionId !== void 0) {
      let P = t;
      if (typeof a.sessionId != "string") return St.errors = [{ instancePath: s + "/sessionId", schemaPath: "#/$defs/SessionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = P === t;
    } else var i = true;
    if (i) {
      if (a.configOptions !== void 0) {
        let c = a.configOptions, f = t;
        if (t === f) if (Array.isArray(c)) {
          var n = true;
          let y = c.length;
          for (let u = 0; u < y; u++) {
            let w = t;
            te(c[u], { instancePath: s + "/configOptions/" + u, parentData: c, parentDataProperty: u, rootData: $, dynamicAnchors: U }) || (e = e === null ? te.errors : e.concat(te.errors), t = e.length);
            var n = w === t;
            if (!n) break;
          }
        } else return St.errors = [{ instancePath: s + "/configOptions", schemaPath: "#/properties/configOptions/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
        var i = f === t;
      } else var i = true;
      if (i) {
        if (a.availableCommands !== void 0) {
          let f = a.availableCommands, k = t;
          if (t === k) if (Array.isArray(f)) {
            var d = true;
            let u = f.length;
            for (let w = 0; w < u; w++) {
              let T = t;
              oe(f[w], { instancePath: s + "/availableCommands/" + w, parentData: f, parentDataProperty: w, rootData: $, dynamicAnchors: U }) || (e = e === null ? oe.errors : e.concat(oe.errors), t = e.length);
              var d = T === t;
              if (!d) break;
            }
          } else return St.errors = [{ instancePath: s + "/availableCommands", schemaPath: "#/properties/availableCommands/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
          var i = k === t;
        } else var i = true;
        if (i) if (a._meta !== void 0) {
          let f = a._meta, k = t;
          if (!(f && typeof f == "object" && !Array.isArray(f)) && f !== null) return St.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: yi.properties._meta.type }, message: "must be object,null" }], false;
          var i = k === t;
        } else var i = true;
      }
    }
  } else return St.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return St.errors = e, t === 0;
}
H(St, "Pt"), St.evaluated = { props: { sessionId: true, configOptions: true, availableCommands: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var ci = ta;
var ui = { description: `Response acknowledging that a user prompt was inserted into the ACP conversation.

This response does not indicate that the prompt was merely received or queued, nor that the
agent has finished processing it.
Processing and completion are reported through \`state_update\` session updates.

Insertion is the logical addition of a user message with a message ID and a position
relative to other messages in the ACP conversation.

See protocol docs: [Prompt Accepted](https://agentclientprotocol.com/protocol/v2/draft/prompt-lifecycle#2-prompt-accepted)`, type: "object", properties: { messageId: { description: `Identifies the user message inserted into the ACP conversation.

Required and non-null. Omission and explicit \`null\` are both invalid.

The corresponding user-message session update carries this same identifier and may arrive
before or after this response. Agents must echo the message during the live session, but are
not required to retain it. If retained and replayed, the message keeps this identifier.`, allOf: [{ $ref: "#/$defs/MessageId" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["messageId"], "x-side": "agent", "x-method": "session/prompt" };
function ta(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ta.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.messageId === void 0 && (n = "messageId")) return ta.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.messageId !== void 0) {
      let d = t;
      if (typeof a.messageId != "string") return ta.errors = [{ instancePath: s + "/messageId", schemaPath: "#/$defs/MessageId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) if (a._meta !== void 0) {
      let d = a._meta, r = t;
      if (!(d && typeof d == "object" && !Array.isArray(d)) && d !== null) return ta.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: ui.properties._meta.type }, message: "must be object,null" }], false;
      var i = r === t;
    } else var i = true;
  } else return ta.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return ta.errors = e, t === 0;
}
H(ta, "Jt"), ta.evaluated = { props: { messageId: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var hi = va;
var fi = { description: "Response to a permission request.", type: "object", properties: { outcome: { description: "The user's decision on the permission request.", allOf: [{ $ref: "#/$defs/RequestPermissionOutcome" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["outcome"], "x-side": "client", "x-method": "session/request_permission" };
var gi = { description: "The user selected one of the provided options.", type: "object", properties: { optionId: { description: "The ID of the option the user selected.", allOf: [{ $ref: "#/$defs/PermissionOptionId" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["optionId"] };
function Ct(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Ct.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.optionId === void 0 && (n = "optionId")) return Ct.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.optionId !== void 0) {
      let d = t;
      if (typeof a.optionId != "string") return Ct.errors = [{ instancePath: s + "/optionId", schemaPath: "#/$defs/PermissionOptionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) if (a._meta !== void 0) {
      let d = a._meta, r = t;
      if (!(d && typeof d == "object" && !Array.isArray(d)) && d !== null) return Ct.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: gi.properties._meta.type }, message: "must be object,null" }], false;
      var i = r === t;
    } else var i = true;
  } else return Ct.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Ct.errors = e, t === 0;
}
H(Ct, "qt"), Ct.evaluated = { props: { optionId: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function ga(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ga.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let O;
    if (a.outcome === void 0 && (O = "outcome")) {
      let g = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: O }, message: "must have required property '" + O + "'" };
      e === null ? e = [g] : e.push(g), t++;
    } else if (a.outcome !== void 0) {
      let g = a.outcome;
      if (typeof g != "string") {
        let v = { instancePath: s + "/outcome", schemaPath: "#/anyOf/0/properties/outcome/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [v] : e.push(v), t++;
      }
      if (g !== "cancelled") {
        let v = { instancePath: s + "/outcome", schemaPath: "#/anyOf/0/properties/outcome/const", keyword: "const", params: { allowedValue: "cancelled" }, message: "must be equal to constant" };
        e === null ? e = [v] : e.push(v), t++;
      }
    }
  } else {
    let O = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [O] : e.push(O), t++;
  }
  var A = d === t;
  if (n = n || A, A) {
    var r = {};
    r.outcome = true;
  }
  let P = t;
  if (Ct(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Ct.errors : e.concat(Ct.errors), t = e.length), t === P) if (a && typeof a == "object" && !Array.isArray(a)) {
    let O;
    if (a.outcome === void 0 && (O = "outcome")) {
      let g = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: O }, message: "must have required property '" + O + "'" };
      e === null ? e = [g] : e.push(g), t++;
    } else if (a.outcome !== void 0) {
      let g = a.outcome;
      if (typeof g != "string") {
        let v = { instancePath: s + "/outcome", schemaPath: "#/anyOf/1/properties/outcome/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [v] : e.push(v), t++;
      }
      if (g !== "selected") {
        let v = { instancePath: s + "/outcome", schemaPath: "#/anyOf/1/properties/outcome/const", keyword: "const", params: { allowedValue: "selected" }, message: "must be equal to constant" };
        e === null ? e = [v] : e.push(v), t++;
      }
    }
  } else {
    let O = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [O] : e.push(O), t++;
  }
  var A = P === t;
  n = n || A, A && r !== true && (r = r || {}, r.outcome = true, r.optionId = true, r._meta = true);
  let c = t, f = t, k = t, y = t, u = false, w = t;
  if (t === w) if (a && typeof a == "object" && !Array.isArray(a)) {
    let O;
    if (a.outcome === void 0 && (O = "outcome")) {
      let g = {};
      e === null ? e = [g] : e.push(g), t++;
    } else if (a.outcome !== void 0) {
      let g = a.outcome;
      if (typeof g != "string") {
        let v = {};
        e === null ? e = [v] : e.push(v), t++;
      }
      if (g !== "cancelled") {
        let v = {};
        e === null ? e = [v] : e.push(v), t++;
      }
    }
  } else {
    let O = {};
    e === null ? e = [O] : e.push(O), t++;
  }
  var D = w === t;
  if (u = u || D, D) {
    var T = {};
    T.outcome = true;
  }
  let b = t;
  if (t === b) if (a && typeof a == "object" && !Array.isArray(a)) {
    let O;
    if (a.outcome === void 0 && (O = "outcome")) {
      let g = {};
      e === null ? e = [g] : e.push(g), t++;
    } else if (a.outcome !== void 0) {
      let g = a.outcome;
      if (typeof g != "string") {
        let v = {};
        e === null ? e = [v] : e.push(v), t++;
      }
      if (g !== "selected") {
        let v = {};
        e === null ? e = [v] : e.push(v), t++;
      }
    }
  } else {
    let O = {};
    e === null ? e = [O] : e.push(O), t++;
  }
  var D = b === t;
  if (u = u || D, D && T !== true && (T = T || {}, T.outcome = true), u) t = y, e !== null && (y ? e.length = y : e = null);
  else {
    let O = {};
    e === null ? e = [O] : e.push(O), t++;
  }
  var _ = k === t;
  if (_) {
    let O = { instancePath: s, schemaPath: "#/anyOf/2/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [O] : e.push(O), t++;
  } else t = f, e !== null && (f ? e.length = f : e = null);
  if (t === c) if (a && typeof a == "object" && !Array.isArray(a)) {
    let O;
    if (a.outcome === void 0 && (O = "outcome")) {
      let g = { instancePath: s, schemaPath: "#/anyOf/2/required", keyword: "required", params: { missingProperty: O }, message: "must have required property '" + O + "'" };
      e === null ? e = [g] : e.push(g), t++;
    } else if (a.outcome !== void 0 && typeof a.outcome != "string") {
      let g = { instancePath: s + "/outcome", schemaPath: "#/anyOf/2/properties/outcome/type", keyword: "type", params: { type: "string" }, message: "must be string" };
      e === null ? e = [g] : e.push(g), t++;
    }
  } else {
    let O = { instancePath: s, schemaPath: "#/anyOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [O] : e.push(O), t++;
  }
  var A = c === t;
  if (n = n || A, A && r !== true && (r = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let O = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [O] : e.push(O), t++, ga.errors = e, false;
  }
  return ga.errors = e, o.props = r, t === 0;
}
H(ga, "ds"), ga.evaluated = { dynamicProps: true, dynamicItems: false };
function va(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = va.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.outcome === void 0 && (n = "outcome")) return va.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.outcome !== void 0) {
      let d = t;
      ga(a.outcome, { instancePath: s + "/outcome", parentData: a, parentDataProperty: "outcome", rootData: $, dynamicAnchors: U }) || (e = e === null ? ga.errors : e.concat(ga.errors), t = e.length);
      var i = d === t;
    } else var i = true;
    if (i) if (a._meta !== void 0) {
      let d = a._meta, r = t;
      if (!(d && typeof d == "object" && !Array.isArray(d)) && d !== null) return va.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: fi.properties._meta.type }, message: "must be object,null" }], false;
      var i = r === t;
    } else var i = true;
  } else return va.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return va.errors = e, t === 0;
}
H(va, "rs"), va.evaluated = { props: { outcome: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var vi = aa;
var Pi = { description: `Response from resuming an existing session.

The agent MUST send a current \`state_update\` after any requested history
replay and before this response, even without replay. The update reports
foreground state after resuming. The response alone does not imply \`idle\`.

See protocol docs: [Current-State Synchronization](https://agentclientprotocol.com/protocol/v2/draft/session-setup#current-state-synchronization)`, type: "object", properties: { configOptions: { description: "Initial session configuration options.", type: "array", items: { $ref: "#/$defs/SessionConfigOption" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, availableCommands: { description: "Initial commands the agent can execute in this session.\n\nOptional. Omitted or empty means no initial commands are advertised.\nSenders MUST use an array, not `null`; receivers treat `null` like omission.\nLater `available_commands_update` notifications replace this list.", type: "array", items: { $ref: "#/$defs/AvailableCommand" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, "x-side": "agent", "x-method": "session/resume" };
function aa(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = aa.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.configOptions !== void 0) {
      let r = a.configOptions, P = t;
      if (t === P) if (Array.isArray(r)) {
        var i = true;
        let f = r.length;
        for (let k = 0; k < f; k++) {
          let y = t;
          te(r[k], { instancePath: s + "/configOptions/" + k, parentData: r, parentDataProperty: k, rootData: $, dynamicAnchors: U }) || (e = e === null ? te.errors : e.concat(te.errors), t = e.length);
          var i = y === t;
          if (!i) break;
        }
      } else return aa.errors = [{ instancePath: s + "/configOptions", schemaPath: "#/properties/configOptions/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
      var n = P === t;
    } else var n = true;
    if (n) {
      if (a.availableCommands !== void 0) {
        let P = a.availableCommands, c = t;
        if (t === c) if (Array.isArray(P)) {
          var d = true;
          let k = P.length;
          for (let y = 0; y < k; y++) {
            let u = t;
            oe(P[y], { instancePath: s + "/availableCommands/" + y, parentData: P, parentDataProperty: y, rootData: $, dynamicAnchors: U }) || (e = e === null ? oe.errors : e.concat(oe.errors), t = e.length);
            var d = u === t;
            if (!d) break;
          }
        } else return aa.errors = [{ instancePath: s + "/availableCommands", schemaPath: "#/properties/availableCommands/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
        var n = c === t;
      } else var n = true;
      if (n) if (a._meta !== void 0) {
        let P = a._meta, c = t;
        if (!(P && typeof P == "object" && !Array.isArray(P)) && P !== null) return aa.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Pi.properties._meta.type }, message: "must be object,null" }], false;
        var n = c === t;
      } else var n = true;
    }
  } else return aa.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return aa.errors = e, t === 0;
}
H(aa, "Gt"), aa.evaluated = { props: { configOptions: true, availableCommands: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var bi = sa;
var ki = { description: "Response to `session/set_config_option` method.", type: "object", properties: { configOptions: { description: "The full set of configuration options and their current values.", type: "array", items: { $ref: "#/$defs/SessionConfigOption" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["configOptions"], "x-side": "agent", "x-method": "session/set_config_option" };
function sa(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = sa.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let d;
    if (a.configOptions === void 0 && (d = "configOptions")) return sa.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], false;
    if (a.configOptions !== void 0) {
      let r = a.configOptions, P = t;
      if (t === P) if (Array.isArray(r)) {
        var i = true;
        let f = r.length;
        for (let k = 0; k < f; k++) {
          let y = t;
          te(r[k], { instancePath: s + "/configOptions/" + k, parentData: r, parentDataProperty: k, rootData: $, dynamicAnchors: U }) || (e = e === null ? te.errors : e.concat(te.errors), t = e.length);
          var i = y === t;
          if (!i) break;
        }
      } else return sa.errors = [{ instancePath: s + "/configOptions", schemaPath: "#/properties/configOptions/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
      var n = P === t;
    } else var n = true;
    if (n) if (a._meta !== void 0) {
      let r = a._meta, P = t;
      if (!(r && typeof r == "object" && !Array.isArray(r)) && r !== null) return sa.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: ki.properties._meta.type }, message: "must be object,null" }], false;
      var n = P === t;
    } else var n = true;
  } else return sa.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return sa.errors = e, t === 0;
}
H(sa, "Yt"), sa.evaluated = { props: { configOptions: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var wi = ra;
var Ai = { description: `Notification to cancel ongoing operations for a session.

See protocol docs: [Cancellation](https://agentclientprotocol.com/protocol/v2/draft/prompt-lifecycle#cancellation)`, type: "object", properties: { sessionId: { description: "The ID of the session to cancel operations for.", allOf: [{ $ref: "#/$defs/SessionId" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["sessionId"], "x-side": "agent", "x-method": "session/cancel" };
function ra(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ra.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.sessionId === void 0 && (n = "sessionId")) return ra.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.sessionId !== void 0) {
      let d = t;
      if (typeof a.sessionId != "string") return ra.errors = [{ instancePath: s + "/sessionId", schemaPath: "#/$defs/SessionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) if (a._meta !== void 0) {
      let d = a._meta, r = t;
      if (!(d && typeof d == "object" && !Array.isArray(d)) && d !== null) return ra.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Ai.properties._meta.type }, message: "must be object,null" }], false;
      var i = r === t;
    } else var i = true;
  } else return ra.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return ra.errors = e, t === 0;
}
H(ra, "Zt"), ra.evaluated = { props: { sessionId: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Oi = At;
var gs = { description: `**UNSTABLE**

Notification for an active request, sent from provider to consumer.
Includes subscription acknowledgements and updates.`, type: "object", properties: { serverId: { description: "The declared ACP MCP server handling the associated request.", allOf: [{ $ref: "#/$defs/McpServerAcpId" }] }, requestId: { description: "The identifier of the active inner MCP request.", allOf: [{ $ref: "#/$defs/McpRequestId" }] }, method: { description: "The inner MCP method name.", type: "string" }, params: { description: "Optional inner MCP params; null is equivalent to omission.", type: ["object", "null"], additionalProperties: true }, _meta: { description: "ACP extension metadata (not inner MCP params._meta); null is equivalent to omission.", type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["serverId", "requestId", "method"], "x-side": "agent", "x-method": "mcp/message" };
function At(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = At.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.serverId === void 0 && (n = "serverId") || a.requestId === void 0 && (n = "requestId") || a.method === void 0 && (n = "method")) return At.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.serverId !== void 0) {
      let d = t;
      if (typeof a.serverId != "string") return At.errors = [{ instancePath: s + "/serverId", schemaPath: "#/$defs/McpServerAcpId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) {
      if (a.requestId !== void 0) {
        let r = t;
        if (typeof a.requestId != "string") return At.errors = [{ instancePath: s + "/requestId", schemaPath: "#/$defs/McpRequestId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = r === t;
      } else var i = true;
      if (i) {
        if (a.method !== void 0) {
          let P = t;
          if (typeof a.method != "string") return At.errors = [{ instancePath: s + "/method", schemaPath: "#/properties/method/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
          var i = P === t;
        } else var i = true;
        if (i) {
          if (a.params !== void 0) {
            let c = a.params, f = t;
            if (!(c && typeof c == "object" && !Array.isArray(c)) && c !== null) return At.errors = [{ instancePath: s + "/params", schemaPath: "#/properties/params/type", keyword: "type", params: { type: gs.properties.params.type }, message: "must be object,null" }], false;
            var i = f === t;
          } else var i = true;
          if (i) if (a._meta !== void 0) {
            let c = a._meta, f = t;
            if (!(c && typeof c == "object" && !Array.isArray(c)) && c !== null) return At.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: gs.properties._meta.type }, message: "must be object,null" }], false;
            var i = f === t;
          } else var i = true;
        }
      }
    }
  } else return At.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return At.errors = e, t === 0;
}
H(At, "dt"), At.evaluated = { props: { serverId: true, requestId: true, method: true, params: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var ji = ia;
var _i = { description: `Notification sent by the agent when a URL-based elicitation is complete.

This notification is not a foreground state update.`, type: "object", properties: { elicitationId: { description: "The ID of the elicitation that completed.", allOf: [{ $ref: "#/$defs/ElicitationId" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

Optional. Omitted and \`null\` are equivalent and mean no metadata.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["elicitationId"], "x-side": "client", "x-method": "elicitation/complete" };
function ia(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ia.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.elicitationId === void 0 && (n = "elicitationId")) return ia.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.elicitationId !== void 0) {
      let d = t;
      if (typeof a.elicitationId != "string") return ia.errors = [{ instancePath: s + "/elicitationId", schemaPath: "#/$defs/ElicitationId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) if (a._meta !== void 0) {
      let d = a._meta, r = t;
      if (!(d && typeof d == "object" && !Array.isArray(d)) && d !== null) return ia.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: _i.properties._meta.type }, message: "must be object,null" }], false;
      var i = r === t;
    } else var i = true;
  } else return ia.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return ia.errors = e, t === 0;
}
H(ia, "Xt"), ia.evaluated = { props: { elicitationId: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var qi = Ha;
var Ta = { description: `Update to session metadata. All fields are optional to support partial updates.

Agents send this notification to update session information like title or custom metadata.
This allows clients to display dynamic session names and track session state changes.

Omitted fields leave the existing session info unchanged. \`null\` clears the
corresponding value. A concrete \`_meta\` object patches the stored metadata by
top-level key.`, type: "object", properties: { title: { description: "Human-readable title for the session. Set to null to clear.", type: ["string", "null"], "x-deserialize-default-on-error": true }, updatedAt: { description: "RFC 3339 timestamp of last activity. Set to null to clear.", type: ["string", "null"], format: "date-time", "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted leaves the stored metadata unchanged; \`null\`
clears it. An object patches the stored metadata by top-level key: keys it omits are
unchanged, a key set to \`null\` is removed, and any other value replaces that key's
stored value without merging nested objects. Beyond this patch rule, implementations
MUST NOT make assumptions about values at these keys.

See protocol docs: [Metadata Patches](https://agentclientprotocol.com/protocol/v2/draft/extensibility#metadata-patches)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Ii = { description: "A streamed item of message content.", type: "object", properties: { messageId: { description: "A unique identifier for the message this chunk belongs to.\n\nAll chunks belonging to the same message share the same `messageId`.\nA change in `messageId` indicates a new message has started.", allOf: [{ $ref: "#/$defs/MessageId" }] }, content: { description: "A single item of content", allOf: [{ $ref: "#/$defs/ContentBlock" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. This field is chunk-scoped.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["messageId", "content"] };
function ae(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ae.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.messageId === void 0 && (n = "messageId") || a.content === void 0 && (n = "content")) return ae.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.messageId !== void 0) {
      let d = t;
      if (typeof a.messageId != "string") return ae.errors = [{ instancePath: s + "/messageId", schemaPath: "#/$defs/MessageId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) {
      if (a.content !== void 0) {
        let r = t;
        Z(a.content, { instancePath: s + "/content", parentData: a, parentDataProperty: "content", rootData: $, dynamicAnchors: U }) || (e = e === null ? Z.errors : e.concat(Z.errors), t = e.length);
        var i = r === t;
      } else var i = true;
      if (i) if (a._meta !== void 0) {
        let r = a._meta, P = t;
        if (!(r && typeof r == "object" && !Array.isArray(r)) && r !== null) return ae.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Ii.properties._meta.type }, message: "must be object,null" }], false;
        var i = P === t;
      } else var i = true;
    }
  } else return ae.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return ae.errors = e, t === 0;
}
H(ae, "re"), ae.evaluated = { props: { messageId: true, content: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var vs = { description: "A user message upsert.\n\nOnly [`UserMessage::message_id`] is required. `content` has patch semantics:\nan omitted field leaves existing message content unchanged, `null` clears the\nvalue, and a concrete array replaces the previous value. For a new\n`messageId`, omitted fields use client defaults. `content` is replaced as a\nwhole array; send `[]` or `null` to clear it.\n\nMessage updates and chunks are applied in the order they are received. When\na `user_message` update includes `content`, that array replaces any content\npreviously accumulated for the message, including content from earlier\nchunks. Later chunks with the same `messageId` append to the current\ncontent.", type: "object", properties: { messageId: { description: "A unique identifier for the message.", allOf: [{ $ref: "#/$defs/MessageId" }] }, content: { description: "Complete replacement content for this message.", type: ["array", "null"], items: { $ref: "#/$defs/ContentBlock" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted leaves the stored metadata unchanged; \`null\`
clears it. An object patches the stored metadata by top-level key: keys it omits are
unchanged, a key set to \`null\` is removed, and any other value replaces that key's
stored value without merging nested objects. Beyond this patch rule, implementations
MUST NOT make assumptions about values at these keys.

See protocol docs: [Metadata Patches](https://agentclientprotocol.com/protocol/v2/draft/extensibility#metadata-patches)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["messageId"] };
function Le(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Le.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let d;
    if (a.messageId === void 0 && (d = "messageId")) return Le.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], false;
    if (a.messageId !== void 0) {
      let r = t;
      if (typeof a.messageId != "string") return Le.errors = [{ instancePath: s + "/messageId", schemaPath: "#/$defs/MessageId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = r === t;
    } else var i = true;
    if (i) {
      if (a.content !== void 0) {
        let P = a.content, c = t;
        if (!Array.isArray(P) && P !== null) return Le.errors = [{ instancePath: s + "/content", schemaPath: "#/properties/content/type", keyword: "type", params: { type: vs.properties.content.type }, message: "must be array,null" }], false;
        if (t === c && Array.isArray(P)) {
          var n = true;
          let k = P.length;
          for (let y = 0; y < k; y++) {
            let u = t;
            Z(P[y], { instancePath: s + "/content/" + y, parentData: P, parentDataProperty: y, rootData: $, dynamicAnchors: U }) || (e = e === null ? Z.errors : e.concat(Z.errors), t = e.length);
            var n = u === t;
            if (!n) break;
          }
        }
        var i = c === t;
      } else var i = true;
      if (i) if (a._meta !== void 0) {
        let P = a._meta, c = t;
        if (!(P && typeof P == "object" && !Array.isArray(P)) && P !== null) return Le.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: vs.properties._meta.type }, message: "must be object,null" }], false;
        var i = c === t;
      } else var i = true;
    }
  } else return Le.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Le.errors = e, t === 0;
}
H(Le, "Ne"), Le.evaluated = { props: { messageId: true, content: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Ps = { description: "An agent message upsert.\n\nOnly [`AgentMessage::message_id`] is required. `content` has patch semantics:\nan omitted field leaves existing message content unchanged, `null` clears the\nvalue, and a concrete array replaces the previous value. For a new\n`messageId`, omitted fields use client defaults. `content` is replaced as a\nwhole array; send `[]` or `null` to clear it.\n\nMessage updates and chunks are applied in the order they are received. When\nan `agent_message` update includes `content`, that array replaces any\ncontent previously accumulated for the message, including content from\nearlier chunks. Later chunks with the same `messageId` append to the current\ncontent.", type: "object", properties: { messageId: { description: "A unique identifier for the message.", allOf: [{ $ref: "#/$defs/MessageId" }] }, content: { description: "Complete replacement content for this message.", type: ["array", "null"], items: { $ref: "#/$defs/ContentBlock" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted leaves the stored metadata unchanged; \`null\`
clears it. An object patches the stored metadata by top-level key: keys it omits are
unchanged, a key set to \`null\` is removed, and any other value replaces that key's
stored value without merging nested objects. Beyond this patch rule, implementations
MUST NOT make assumptions about values at these keys.

See protocol docs: [Metadata Patches](https://agentclientprotocol.com/protocol/v2/draft/extensibility#metadata-patches)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["messageId"] };
function Be(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Be.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let d;
    if (a.messageId === void 0 && (d = "messageId")) return Be.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], false;
    if (a.messageId !== void 0) {
      let r = t;
      if (typeof a.messageId != "string") return Be.errors = [{ instancePath: s + "/messageId", schemaPath: "#/$defs/MessageId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = r === t;
    } else var i = true;
    if (i) {
      if (a.content !== void 0) {
        let P = a.content, c = t;
        if (!Array.isArray(P) && P !== null) return Be.errors = [{ instancePath: s + "/content", schemaPath: "#/properties/content/type", keyword: "type", params: { type: Ps.properties.content.type }, message: "must be array,null" }], false;
        if (t === c && Array.isArray(P)) {
          var n = true;
          let k = P.length;
          for (let y = 0; y < k; y++) {
            let u = t;
            Z(P[y], { instancePath: s + "/content/" + y, parentData: P, parentDataProperty: y, rootData: $, dynamicAnchors: U }) || (e = e === null ? Z.errors : e.concat(Z.errors), t = e.length);
            var n = u === t;
            if (!n) break;
          }
        }
        var i = c === t;
      } else var i = true;
      if (i) if (a._meta !== void 0) {
        let P = a._meta, c = t;
        if (!(P && typeof P == "object" && !Array.isArray(P)) && P !== null) return Be.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Ps.properties._meta.type }, message: "must be object,null" }], false;
        var i = c === t;
      } else var i = true;
    }
  } else return Be.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Be.errors = e, t === 0;
}
H(Be, "ze"), Be.evaluated = { props: { messageId: true, content: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var bs = { description: "An agent thought or reasoning message upsert.\n\nOnly [`AgentThought::message_id`] is required. `content` has patch semantics:\nan omitted field leaves existing thought content unchanged, `null` clears the\nvalue, and a concrete array replaces the previous value. For a new\n`messageId`, omitted fields use client defaults. `content` is replaced as a\nwhole array; send `[]` or `null` to clear it.\n\nMessage updates and chunks are applied in the order they are received. When\nan `agent_thought` update includes `content`, that array replaces any\ncontent previously accumulated for the thought, including content from\nearlier chunks. Later chunks with the same `messageId` append to the current\ncontent.", type: "object", properties: { messageId: { description: "A unique identifier for the thought message.", allOf: [{ $ref: "#/$defs/MessageId" }] }, content: { description: "Complete replacement content for this thought message.", type: ["array", "null"], items: { $ref: "#/$defs/ContentBlock" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted leaves the stored metadata unchanged; \`null\`
clears it. An object patches the stored metadata by top-level key: keys it omits are
unchanged, a key set to \`null\` is removed, and any other value replaces that key's
stored value without merging nested objects. Beyond this patch rule, implementations
MUST NOT make assumptions about values at these keys.

See protocol docs: [Metadata Patches](https://agentclientprotocol.com/protocol/v2/draft/extensibility#metadata-patches)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["messageId"] };
function Re(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Re.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let d;
    if (a.messageId === void 0 && (d = "messageId")) return Re.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], false;
    if (a.messageId !== void 0) {
      let r = t;
      if (typeof a.messageId != "string") return Re.errors = [{ instancePath: s + "/messageId", schemaPath: "#/$defs/MessageId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = r === t;
    } else var i = true;
    if (i) {
      if (a.content !== void 0) {
        let P = a.content, c = t;
        if (!Array.isArray(P) && P !== null) return Re.errors = [{ instancePath: s + "/content", schemaPath: "#/properties/content/type", keyword: "type", params: { type: bs.properties.content.type }, message: "must be array,null" }], false;
        if (t === c && Array.isArray(P)) {
          var n = true;
          let k = P.length;
          for (let y = 0; y < k; y++) {
            let u = t;
            Z(P[y], { instancePath: s + "/content/" + y, parentData: P, parentDataProperty: y, rootData: $, dynamicAnchors: U }) || (e = e === null ? Z.errors : e.concat(Z.errors), t = e.length);
            var n = u === t;
            if (!n) break;
          }
        }
        var i = c === t;
      } else var i = true;
      if (i) if (a._meta !== void 0) {
        let P = a._meta, c = t;
        if (!(P && typeof P == "object" && !Array.isArray(P)) && P !== null) return Re.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: bs.properties._meta.type }, message: "must be object,null" }], false;
        var i = c === t;
      } else var i = true;
    }
  } else return Re.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Re.errors = e, t === 0;
}
H(Re, "Re"), Re.evaluated = { props: { messageId: true, content: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Ti = { description: "Foreground work is in progress.", type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Di = { description: `The foreground workflow as a whole is blocked on user action.

Agents SHOULD report this state when foreground work cannot progress without
user action. Pending permissions or elicitations alone do not imply this
state if other foreground work can progress, or if the requests belong only
to independent background activity. Once reported, agents MUST report
\`running\` when progress resumes, or \`idle\` if the work ends without resuming.
Responding to one request does not itself imply \`running\`.`, type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Ui = { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

The Agent cannot currently determine foreground activity.

Report this when activity becomes unobservable, not merely because the session
has been quiet. The Client MUST stop presenting the previous state as confirmed
current activity, but may retain it as last known. A later state replaces this
snapshot normally.

This is not a task outcome or session closure. It does not cancel work, resolve
pending requests, or revoke capabilities; capabilities are updated separately.`, type: "object", properties: { _meta: { description: "The _meta property is reserved by ACP for additional metadata.\nImplementations MUST NOT make assumptions about values at these keys.\nOptional; omitted and `null` mean no metadata for this state snapshot.", type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var ks = { description: `No foreground work is active. Background activity may continue.

Agents SHOULD include a \`stopReason\` when the idle transition ends foreground
work. An idle update that does not end foreground work need not include one.
Receivers treat an omitted, \`null\`, or malformed \`stopReason\` as the agent not
reporting one.
Repeated or resume snapshots may carry the last stop reason for context.
They MUST NOT be counted as new completions, cancellations, or additional usage.`, type: "object", properties: { usage: { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Token usage for completed foreground work.

Optional. Omitted or \`null\` both mean the agent is not reporting token
usage for this state update.`, anyOf: [{ $ref: "#/$defs/Usage" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true }, stopReason: { description: `Why foreground work stopped. The value selects one of this type's variants, which may add fields of their own.

Optional. Omitted or \`null\` both mean the agent is not reporting a stop reason; a malformed value is treated the same way.

See protocol docs: [Stop Reasons](https://agentclientprotocol.com/protocol/v2/draft/prompt-lifecycle#stop-reasons)`, type: ["string", "null"], "x-deserialize-default-on-error": true } }, anyOf: [{ description: `The active work ended successfully.
Includes locally handled commands that required no model call.`, type: "object", properties: { stopReason: { type: "string", const: "end_turn" } }, required: ["stopReason"] }, { description: "The active work ended because the agent reached the maximum number of tokens.", type: "object", properties: { stopReason: { type: "string", const: "max_tokens" } }, required: ["stopReason"] }, { description: `The active work ended because the agent reached the maximum number of
allowed agent requests before returning idle.`, type: "object", properties: { stopReason: { type: "string", const: "max_turn_requests" } }, required: ["stopReason"] }, { description: `The active work ended because the agent refused to continue. The user
prompt and everything that comes after it won't be included in the next
prompt, so this should be reflected in the UI.`, type: "object", properties: { stopReason: { type: "string", const: "refusal" } }, required: ["stopReason"] }, { description: "Active session work was cancelled by the client via `session/cancel`.\n\nAgents MUST report this stop reason on an idle `state_update` when\ncancellation ends active foreground work, even if aborting causes\nexceptions. Agents MUST catch these errors and report `cancelled`, not\n`error`.", type: "object", properties: { stopReason: { type: "string", const: "cancelled" } }, required: ["stopReason"] }, { description: `The active work ended because something failed.

This includes pre-insertion foreground work. A prompt failure before
insertion also requires an error response to \`session/prompt\`; after
insertion, the prompt's response remains successful.`, type: "object", properties: { stopReason: { type: "string", const: "error" } }, required: ["stopReason"], allOf: [{ $ref: "#/$defs/ErrorStopReason" }] }, { title: "other", description: "Custom or future stop reason.\n\nValues beginning with `_` are reserved for implementation-specific\nextensions. Unknown values that do not begin with `_` are reserved for\nfuture ACP variants.", type: "object", properties: { stopReason: { description: "Custom or future stop reason.\n\nValues beginning with `_` are reserved for implementation-specific\nextensions. Unknown values that do not begin with `_` are reserved for\nfuture ACP variants.", type: "string" } }, required: ["stopReason"], not: { anyOf: [{ type: "object", properties: { stopReason: { type: "string", const: "end_turn" } }, required: ["stopReason"] }, { type: "object", properties: { stopReason: { type: "string", const: "max_tokens" } }, required: ["stopReason"] }, { type: "object", properties: { stopReason: { type: "string", const: "max_turn_requests" } }, required: ["stopReason"] }, { type: "object", properties: { stopReason: { type: "string", const: "refusal" } }, required: ["stopReason"] }, { type: "object", properties: { stopReason: { type: "string", const: "cancelled" } }, required: ["stopReason"] }, { type: "object", properties: { stopReason: { type: "string", const: "error" } }, required: ["stopReason"] }] }, additionalProperties: true }, { title: "none", description: "No stop reason: `stopReason` is omitted or `null`.", type: "object", properties: { stopReason: { type: "null" } } }] };
var es = { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Token usage information for completed session work.`, type: "object", properties: { totalTokens: { description: "Sum of all token types across session.", type: "integer", format: "uint64", minimum: 0 }, inputTokens: { description: "Total input tokens.", type: "integer", format: "uint64", minimum: 0 }, outputTokens: { description: "Total output tokens.", type: "integer", format: "uint64", minimum: 0 }, thoughtTokens: { description: "Total thought/reasoning tokens", type: ["integer", "null"], format: "uint64", minimum: 0, "x-deserialize-default-on-error": true }, cachedReadTokens: { description: "Total cache read tokens.", type: ["integer", "null"], format: "uint64", minimum: 0, "x-deserialize-default-on-error": true }, cachedWriteTokens: { description: "Total cache write tokens.", type: ["integer", "null"], format: "uint64", minimum: 0, "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["totalTokens", "inputTokens", "outputTokens"] };
function Mt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Mt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let d;
    if (a.code === void 0 && (d = "code") || a.message === void 0 && (d = "message")) return Mt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], false;
    if (a.code !== void 0) {
      let r = a.code, P = t, c = t, f = false, k = t;
      if (!(typeof r == "number" && !(r % 1) && !isNaN(r))) {
        let g = { instancePath: s + "/code", schemaPath: "#/$defs/ErrorCode/anyOf/0/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
        e === null ? e = [g] : e.push(g), t++;
      }
      if (r !== -32700) {
        let g = { instancePath: s + "/code", schemaPath: "#/$defs/ErrorCode/anyOf/0/const", keyword: "const", params: { allowedValue: -32700 }, message: "must be equal to constant" };
        e === null ? e = [g] : e.push(g), t++;
      }
      var i = k === t;
      f = f || i;
      let y = t;
      if (!(typeof r == "number" && !(r % 1) && !isNaN(r))) {
        let g = { instancePath: s + "/code", schemaPath: "#/$defs/ErrorCode/anyOf/1/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
        e === null ? e = [g] : e.push(g), t++;
      }
      if (r !== -32600) {
        let g = { instancePath: s + "/code", schemaPath: "#/$defs/ErrorCode/anyOf/1/const", keyword: "const", params: { allowedValue: -32600 }, message: "must be equal to constant" };
        e === null ? e = [g] : e.push(g), t++;
      }
      var i = y === t;
      f = f || i;
      let u = t;
      if (!(typeof r == "number" && !(r % 1) && !isNaN(r))) {
        let g = { instancePath: s + "/code", schemaPath: "#/$defs/ErrorCode/anyOf/2/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
        e === null ? e = [g] : e.push(g), t++;
      }
      if (r !== -32601) {
        let g = { instancePath: s + "/code", schemaPath: "#/$defs/ErrorCode/anyOf/2/const", keyword: "const", params: { allowedValue: -32601 }, message: "must be equal to constant" };
        e === null ? e = [g] : e.push(g), t++;
      }
      var i = u === t;
      f = f || i;
      let w = t;
      if (!(typeof r == "number" && !(r % 1) && !isNaN(r))) {
        let g = { instancePath: s + "/code", schemaPath: "#/$defs/ErrorCode/anyOf/3/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
        e === null ? e = [g] : e.push(g), t++;
      }
      if (r !== -32602) {
        let g = { instancePath: s + "/code", schemaPath: "#/$defs/ErrorCode/anyOf/3/const", keyword: "const", params: { allowedValue: -32602 }, message: "must be equal to constant" };
        e === null ? e = [g] : e.push(g), t++;
      }
      var i = w === t;
      f = f || i;
      let T = t;
      if (!(typeof r == "number" && !(r % 1) && !isNaN(r))) {
        let g = { instancePath: s + "/code", schemaPath: "#/$defs/ErrorCode/anyOf/4/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
        e === null ? e = [g] : e.push(g), t++;
      }
      if (r !== -32603) {
        let g = { instancePath: s + "/code", schemaPath: "#/$defs/ErrorCode/anyOf/4/const", keyword: "const", params: { allowedValue: -32603 }, message: "must be equal to constant" };
        e === null ? e = [g] : e.push(g), t++;
      }
      var i = T === t;
      f = f || i;
      let b = t;
      if (!(typeof r == "number" && !(r % 1) && !isNaN(r))) {
        let g = { instancePath: s + "/code", schemaPath: "#/$defs/ErrorCode/anyOf/5/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
        e === null ? e = [g] : e.push(g), t++;
      }
      if (r !== -32800) {
        let g = { instancePath: s + "/code", schemaPath: "#/$defs/ErrorCode/anyOf/5/const", keyword: "const", params: { allowedValue: -32800 }, message: "must be equal to constant" };
        e === null ? e = [g] : e.push(g), t++;
      }
      var i = b === t;
      f = f || i;
      let D = t;
      if (!(typeof r == "number" && !(r % 1) && !isNaN(r))) {
        let g = { instancePath: s + "/code", schemaPath: "#/$defs/ErrorCode/anyOf/6/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
        e === null ? e = [g] : e.push(g), t++;
      }
      if (r !== -32e3) {
        let g = { instancePath: s + "/code", schemaPath: "#/$defs/ErrorCode/anyOf/6/const", keyword: "const", params: { allowedValue: -32e3 }, message: "must be equal to constant" };
        e === null ? e = [g] : e.push(g), t++;
      }
      var i = D === t;
      f = f || i;
      let _ = t;
      if (!(typeof r == "number" && !(r % 1) && !isNaN(r))) {
        let g = { instancePath: s + "/code", schemaPath: "#/$defs/ErrorCode/anyOf/7/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
        e === null ? e = [g] : e.push(g), t++;
      }
      if (r !== -32002) {
        let g = { instancePath: s + "/code", schemaPath: "#/$defs/ErrorCode/anyOf/7/const", keyword: "const", params: { allowedValue: -32002 }, message: "must be equal to constant" };
        e === null ? e = [g] : e.push(g), t++;
      }
      var i = _ === t;
      f = f || i;
      let A = t;
      if (!(typeof r == "number" && !(r % 1) && !isNaN(r))) {
        let g = { instancePath: s + "/code", schemaPath: "#/$defs/ErrorCode/anyOf/8/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
        e === null ? e = [g] : e.push(g), t++;
      }
      var i = A === t;
      if (f = f || i, f) t = c, e !== null && (c ? e.length = c : e = null);
      else {
        let g = { instancePath: s + "/code", schemaPath: "#/$defs/ErrorCode/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
        return e === null ? e = [g] : e.push(g), t++, Mt.errors = e, false;
      }
      var n = P === t;
    } else var n = true;
    if (n) if (a.message !== void 0) {
      let r = t;
      if (typeof a.message != "string") return Mt.errors = [{ instancePath: s + "/message", schemaPath: "#/properties/message/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var n = r === t;
    } else var n = true;
  } else return Mt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Mt.errors = e, t === 0;
}
H(Mt, "It"), Mt.evaluated = { props: { code: true, message: true, data: true }, dynamicProps: false, dynamicItems: false };
function na(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = na.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.error !== void 0) {
      let d = a.error, r = t, P = false, c = t;
      Mt(d, { instancePath: s + "/error", parentData: a, parentDataProperty: "error", rootData: $, dynamicAnchors: U }) || (e = e === null ? Mt.errors : e.concat(Mt.errors), t = e.length);
      var n = c === t;
      if (P = P || n, n) {
        var i = {};
        i.code = true, i.message = true, i.data = true;
      }
      let f = t;
      if (d !== null) {
        let k = { instancePath: s + "/error", schemaPath: "#/properties/error/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
        e === null ? e = [k] : e.push(k), t++;
      }
      var n = f === t;
      if (P = P || n, P) t = r, e !== null && (r ? e.length = r : e = null);
      else {
        let k = { instancePath: s + "/error", schemaPath: "#/properties/error/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
        return e === null ? e = [k] : e.push(k), t++, na.errors = e, false;
      }
    }
  } else return na.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return na.errors = e, t === 0;
}
H(na, "ts"), na.evaluated = { props: { error: true }, dynamicProps: false, dynamicItems: false };
function dt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = dt.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let L;
    if (a.stopReason === void 0 && (L = "stopReason")) {
      let K = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: L }, message: "must have required property '" + L + "'" };
      e === null ? e = [K] : e.push(K), t++;
    } else if (a.stopReason !== void 0) {
      let K = a.stopReason;
      if (typeof K != "string") {
        let B = { instancePath: s + "/stopReason", schemaPath: "#/anyOf/0/properties/stopReason/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [B] : e.push(B), t++;
      }
      if (K !== "end_turn") {
        let B = { instancePath: s + "/stopReason", schemaPath: "#/anyOf/0/properties/stopReason/const", keyword: "const", params: { allowedValue: "end_turn" }, message: "must be equal to constant" };
        e === null ? e = [B] : e.push(B), t++;
      }
    }
  } else {
    let L = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [L] : e.push(L), t++;
  }
  var M = d === t;
  if (n = n || M, M) {
    var r = {};
    r.stopReason = true;
  }
  let P = t;
  if (t === P) if (a && typeof a == "object" && !Array.isArray(a)) {
    let L;
    if (a.stopReason === void 0 && (L = "stopReason")) {
      let K = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: L }, message: "must have required property '" + L + "'" };
      e === null ? e = [K] : e.push(K), t++;
    } else if (a.stopReason !== void 0) {
      let K = a.stopReason;
      if (typeof K != "string") {
        let B = { instancePath: s + "/stopReason", schemaPath: "#/anyOf/1/properties/stopReason/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [B] : e.push(B), t++;
      }
      if (K !== "max_tokens") {
        let B = { instancePath: s + "/stopReason", schemaPath: "#/anyOf/1/properties/stopReason/const", keyword: "const", params: { allowedValue: "max_tokens" }, message: "must be equal to constant" };
        e === null ? e = [B] : e.push(B), t++;
      }
    }
  } else {
    let L = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [L] : e.push(L), t++;
  }
  var M = P === t;
  n = n || M, M && r !== true && (r = r || {}, r.stopReason = true);
  let c = t;
  if (t === c) if (a && typeof a == "object" && !Array.isArray(a)) {
    let L;
    if (a.stopReason === void 0 && (L = "stopReason")) {
      let K = { instancePath: s, schemaPath: "#/anyOf/2/required", keyword: "required", params: { missingProperty: L }, message: "must have required property '" + L + "'" };
      e === null ? e = [K] : e.push(K), t++;
    } else if (a.stopReason !== void 0) {
      let K = a.stopReason;
      if (typeof K != "string") {
        let B = { instancePath: s + "/stopReason", schemaPath: "#/anyOf/2/properties/stopReason/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [B] : e.push(B), t++;
      }
      if (K !== "max_turn_requests") {
        let B = { instancePath: s + "/stopReason", schemaPath: "#/anyOf/2/properties/stopReason/const", keyword: "const", params: { allowedValue: "max_turn_requests" }, message: "must be equal to constant" };
        e === null ? e = [B] : e.push(B), t++;
      }
    }
  } else {
    let L = { instancePath: s, schemaPath: "#/anyOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [L] : e.push(L), t++;
  }
  var M = c === t;
  n = n || M, M && r !== true && (r = r || {}, r.stopReason = true);
  let f = t;
  if (t === f) if (a && typeof a == "object" && !Array.isArray(a)) {
    let L;
    if (a.stopReason === void 0 && (L = "stopReason")) {
      let K = { instancePath: s, schemaPath: "#/anyOf/3/required", keyword: "required", params: { missingProperty: L }, message: "must have required property '" + L + "'" };
      e === null ? e = [K] : e.push(K), t++;
    } else if (a.stopReason !== void 0) {
      let K = a.stopReason;
      if (typeof K != "string") {
        let B = { instancePath: s + "/stopReason", schemaPath: "#/anyOf/3/properties/stopReason/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [B] : e.push(B), t++;
      }
      if (K !== "refusal") {
        let B = { instancePath: s + "/stopReason", schemaPath: "#/anyOf/3/properties/stopReason/const", keyword: "const", params: { allowedValue: "refusal" }, message: "must be equal to constant" };
        e === null ? e = [B] : e.push(B), t++;
      }
    }
  } else {
    let L = { instancePath: s, schemaPath: "#/anyOf/3/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [L] : e.push(L), t++;
  }
  var M = f === t;
  n = n || M, M && r !== true && (r = r || {}, r.stopReason = true);
  let k = t;
  if (t === k) if (a && typeof a == "object" && !Array.isArray(a)) {
    let L;
    if (a.stopReason === void 0 && (L = "stopReason")) {
      let K = { instancePath: s, schemaPath: "#/anyOf/4/required", keyword: "required", params: { missingProperty: L }, message: "must have required property '" + L + "'" };
      e === null ? e = [K] : e.push(K), t++;
    } else if (a.stopReason !== void 0) {
      let K = a.stopReason;
      if (typeof K != "string") {
        let B = { instancePath: s + "/stopReason", schemaPath: "#/anyOf/4/properties/stopReason/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [B] : e.push(B), t++;
      }
      if (K !== "cancelled") {
        let B = { instancePath: s + "/stopReason", schemaPath: "#/anyOf/4/properties/stopReason/const", keyword: "const", params: { allowedValue: "cancelled" }, message: "must be equal to constant" };
        e === null ? e = [B] : e.push(B), t++;
      }
    }
  } else {
    let L = { instancePath: s, schemaPath: "#/anyOf/4/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [L] : e.push(L), t++;
  }
  var M = k === t;
  n = n || M, M && r !== true && (r = r || {}, r.stopReason = true);
  let y = t;
  if (na(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? na.errors : e.concat(na.errors), t = e.length), t === y) if (a && typeof a == "object" && !Array.isArray(a)) {
    let L;
    if (a.stopReason === void 0 && (L = "stopReason")) {
      let K = { instancePath: s, schemaPath: "#/anyOf/5/required", keyword: "required", params: { missingProperty: L }, message: "must have required property '" + L + "'" };
      e === null ? e = [K] : e.push(K), t++;
    } else if (a.stopReason !== void 0) {
      let K = a.stopReason;
      if (typeof K != "string") {
        let B = { instancePath: s + "/stopReason", schemaPath: "#/anyOf/5/properties/stopReason/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [B] : e.push(B), t++;
      }
      if (K !== "error") {
        let B = { instancePath: s + "/stopReason", schemaPath: "#/anyOf/5/properties/stopReason/const", keyword: "const", params: { allowedValue: "error" }, message: "must be equal to constant" };
        e === null ? e = [B] : e.push(B), t++;
      }
    }
  } else {
    let L = { instancePath: s, schemaPath: "#/anyOf/5/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [L] : e.push(L), t++;
  }
  var M = y === t;
  n = n || M, M && r !== true && (r = r || {}, r.stopReason = true, r.error = true);
  let u = t, w = t, T = t, b = t, D = false, _ = t;
  if (t === _) if (a && typeof a == "object" && !Array.isArray(a)) {
    let L;
    if (a.stopReason === void 0 && (L = "stopReason")) {
      let K = {};
      e === null ? e = [K] : e.push(K), t++;
    } else if (a.stopReason !== void 0) {
      let K = a.stopReason;
      if (typeof K != "string") {
        let B = {};
        e === null ? e = [B] : e.push(B), t++;
      }
      if (K !== "end_turn") {
        let B = {};
        e === null ? e = [B] : e.push(B), t++;
      }
    }
  } else {
    let L = {};
    e === null ? e = [L] : e.push(L), t++;
  }
  var q = _ === t;
  if (D = D || q, q) {
    var A = {};
    A.stopReason = true;
  }
  let O = t;
  if (t === O) if (a && typeof a == "object" && !Array.isArray(a)) {
    let L;
    if (a.stopReason === void 0 && (L = "stopReason")) {
      let K = {};
      e === null ? e = [K] : e.push(K), t++;
    } else if (a.stopReason !== void 0) {
      let K = a.stopReason;
      if (typeof K != "string") {
        let B = {};
        e === null ? e = [B] : e.push(B), t++;
      }
      if (K !== "max_tokens") {
        let B = {};
        e === null ? e = [B] : e.push(B), t++;
      }
    }
  } else {
    let L = {};
    e === null ? e = [L] : e.push(L), t++;
  }
  var q = O === t;
  D = D || q, q && A !== true && (A = A || {}, A.stopReason = true);
  let g = t;
  if (t === g) if (a && typeof a == "object" && !Array.isArray(a)) {
    let L;
    if (a.stopReason === void 0 && (L = "stopReason")) {
      let K = {};
      e === null ? e = [K] : e.push(K), t++;
    } else if (a.stopReason !== void 0) {
      let K = a.stopReason;
      if (typeof K != "string") {
        let B = {};
        e === null ? e = [B] : e.push(B), t++;
      }
      if (K !== "max_turn_requests") {
        let B = {};
        e === null ? e = [B] : e.push(B), t++;
      }
    }
  } else {
    let L = {};
    e === null ? e = [L] : e.push(L), t++;
  }
  var q = g === t;
  D = D || q, q && A !== true && (A = A || {}, A.stopReason = true);
  let v = t;
  if (t === v) if (a && typeof a == "object" && !Array.isArray(a)) {
    let L;
    if (a.stopReason === void 0 && (L = "stopReason")) {
      let K = {};
      e === null ? e = [K] : e.push(K), t++;
    } else if (a.stopReason !== void 0) {
      let K = a.stopReason;
      if (typeof K != "string") {
        let B = {};
        e === null ? e = [B] : e.push(B), t++;
      }
      if (K !== "refusal") {
        let B = {};
        e === null ? e = [B] : e.push(B), t++;
      }
    }
  } else {
    let L = {};
    e === null ? e = [L] : e.push(L), t++;
  }
  var q = v === t;
  D = D || q, q && A !== true && (A = A || {}, A.stopReason = true);
  let h = t;
  if (t === h) if (a && typeof a == "object" && !Array.isArray(a)) {
    let L;
    if (a.stopReason === void 0 && (L = "stopReason")) {
      let K = {};
      e === null ? e = [K] : e.push(K), t++;
    } else if (a.stopReason !== void 0) {
      let K = a.stopReason;
      if (typeof K != "string") {
        let B = {};
        e === null ? e = [B] : e.push(B), t++;
      }
      if (K !== "cancelled") {
        let B = {};
        e === null ? e = [B] : e.push(B), t++;
      }
    }
  } else {
    let L = {};
    e === null ? e = [L] : e.push(L), t++;
  }
  var q = h === t;
  D = D || q, q && A !== true && (A = A || {}, A.stopReason = true);
  let j = t;
  if (t === j) if (a && typeof a == "object" && !Array.isArray(a)) {
    let L;
    if (a.stopReason === void 0 && (L = "stopReason")) {
      let K = {};
      e === null ? e = [K] : e.push(K), t++;
    } else if (a.stopReason !== void 0) {
      let K = a.stopReason;
      if (typeof K != "string") {
        let B = {};
        e === null ? e = [B] : e.push(B), t++;
      }
      if (K !== "error") {
        let B = {};
        e === null ? e = [B] : e.push(B), t++;
      }
    }
  } else {
    let L = {};
    e === null ? e = [L] : e.push(L), t++;
  }
  var q = j === t;
  if (D = D || q, q && A !== true && (A = A || {}, A.stopReason = true), D) t = b, e !== null && (b ? e.length = b : e = null);
  else {
    let L = {};
    e === null ? e = [L] : e.push(L), t++;
  }
  var I = T === t;
  if (I) {
    let L = { instancePath: s, schemaPath: "#/anyOf/6/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [L] : e.push(L), t++;
  } else t = w, e !== null && (w ? e.length = w : e = null);
  if (t === u) if (a && typeof a == "object" && !Array.isArray(a)) {
    let L;
    if (a.stopReason === void 0 && (L = "stopReason")) {
      let K = { instancePath: s, schemaPath: "#/anyOf/6/required", keyword: "required", params: { missingProperty: L }, message: "must have required property '" + L + "'" };
      e === null ? e = [K] : e.push(K), t++;
    } else if (a.stopReason !== void 0 && typeof a.stopReason != "string") {
      let K = { instancePath: s + "/stopReason", schemaPath: "#/anyOf/6/properties/stopReason/type", keyword: "type", params: { type: "string" }, message: "must be string" };
      e === null ? e = [K] : e.push(K), t++;
    }
  } else {
    let L = { instancePath: s, schemaPath: "#/anyOf/6/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [L] : e.push(L), t++;
  }
  var M = u === t;
  n = n || M, M && r !== true && (r = true);
  let x = t;
  if (t === x) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.stopReason !== void 0 && a.stopReason !== null) {
      let L = { instancePath: s + "/stopReason", schemaPath: "#/anyOf/7/properties/stopReason/type", keyword: "type", params: { type: "null" }, message: "must be null" };
      e === null ? e = [L] : e.push(L), t++;
    }
  } else {
    let L = { instancePath: s, schemaPath: "#/anyOf/7/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [L] : e.push(L), t++;
  }
  var M = x === t;
  if (n = n || M, M && r !== true && (r = r || {}, r.stopReason = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let L = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [L] : e.push(L), t++, dt.errors = e, false;
  }
  if (t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (r !== true && (r = r || {}, r.usage = true, r._meta = true, r.stopReason = true), a.usage !== void 0) {
      let L = a.usage, K = t, B = t, W = false, ut = t;
      if (t === t) if (L && typeof L == "object" && !Array.isArray(L)) {
        let re;
        if (L.totalTokens === void 0 && (re = "totalTokens") || L.inputTokens === void 0 && (re = "inputTokens") || L.outputTokens === void 0 && (re = "outputTokens")) {
          let Y = { instancePath: s + "/usage", schemaPath: "#/$defs/Usage/required", keyword: "required", params: { missingProperty: re }, message: "must have required property '" + re + "'" };
          e === null ? e = [Y] : e.push(Y), t++;
        } else {
          if (L.totalTokens !== void 0) {
            let Y = L.totalTokens, me = t;
            if (!(typeof Y == "number" && !(Y % 1) && !isNaN(Y))) {
              let J = { instancePath: s + "/usage/totalTokens", schemaPath: "#/$defs/Usage/properties/totalTokens/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
              e === null ? e = [J] : e.push(J), t++;
            }
            if (t === me && typeof Y == "number" && (Y < 0 || isNaN(Y))) {
              let J = { instancePath: s + "/usage/totalTokens", schemaPath: "#/$defs/Usage/properties/totalTokens/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
              e === null ? e = [J] : e.push(J), t++;
            }
            var V = me === t;
          } else var V = true;
          if (V) {
            if (L.inputTokens !== void 0) {
              let me = L.inputTokens, _e = t;
              if (!(typeof me == "number" && !(me % 1) && !isNaN(me))) {
                let ie = { instancePath: s + "/usage/inputTokens", schemaPath: "#/$defs/Usage/properties/inputTokens/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                e === null ? e = [ie] : e.push(ie), t++;
              }
              if (t === _e && typeof me == "number" && (me < 0 || isNaN(me))) {
                let ie = { instancePath: s + "/usage/inputTokens", schemaPath: "#/$defs/Usage/properties/inputTokens/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                e === null ? e = [ie] : e.push(ie), t++;
              }
              var V = _e === t;
            } else var V = true;
            if (V) {
              if (L.outputTokens !== void 0) {
                let _e = L.outputTokens, J = t;
                if (!(typeof _e == "number" && !(_e % 1) && !isNaN(_e))) {
                  let X = { instancePath: s + "/usage/outputTokens", schemaPath: "#/$defs/Usage/properties/outputTokens/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                  e === null ? e = [X] : e.push(X), t++;
                }
                if (t === J && typeof _e == "number" && (_e < 0 || isNaN(_e))) {
                  let X = { instancePath: s + "/usage/outputTokens", schemaPath: "#/$defs/Usage/properties/outputTokens/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                  e === null ? e = [X] : e.push(X), t++;
                }
                var V = J === t;
              } else var V = true;
              if (V) {
                if (L.thoughtTokens !== void 0) {
                  let J = L.thoughtTokens, ie = t;
                  if (!(typeof J == "number" && !(J % 1) && !isNaN(J)) && J !== null) {
                    let Pe = { instancePath: s + "/usage/thoughtTokens", schemaPath: "#/$defs/Usage/properties/thoughtTokens/type", keyword: "type", params: { type: es.properties.thoughtTokens.type }, message: "must be integer,null" };
                    e === null ? e = [Pe] : e.push(Pe), t++;
                  }
                  if (t === ie && typeof J == "number" && (J < 0 || isNaN(J))) {
                    let Pe = { instancePath: s + "/usage/thoughtTokens", schemaPath: "#/$defs/Usage/properties/thoughtTokens/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [Pe] : e.push(Pe), t++;
                  }
                  var V = ie === t;
                } else var V = true;
                if (V) {
                  if (L.cachedReadTokens !== void 0) {
                    let ie = L.cachedReadTokens, X = t;
                    if (!(typeof ie == "number" && !(ie % 1) && !isNaN(ie)) && ie !== null) {
                      let ht = { instancePath: s + "/usage/cachedReadTokens", schemaPath: "#/$defs/Usage/properties/cachedReadTokens/type", keyword: "type", params: { type: es.properties.cachedReadTokens.type }, message: "must be integer,null" };
                      e === null ? e = [ht] : e.push(ht), t++;
                    }
                    if (t === X && typeof ie == "number" && (ie < 0 || isNaN(ie))) {
                      let ht = { instancePath: s + "/usage/cachedReadTokens", schemaPath: "#/$defs/Usage/properties/cachedReadTokens/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                      e === null ? e = [ht] : e.push(ht), t++;
                    }
                    var V = X === t;
                  } else var V = true;
                  if (V) {
                    if (L.cachedWriteTokens !== void 0) {
                      let X = L.cachedWriteTokens, Pe = t;
                      if (!(typeof X == "number" && !(X % 1) && !isNaN(X)) && X !== null) {
                        let Ce = { instancePath: s + "/usage/cachedWriteTokens", schemaPath: "#/$defs/Usage/properties/cachedWriteTokens/type", keyword: "type", params: { type: es.properties.cachedWriteTokens.type }, message: "must be integer,null" };
                        e === null ? e = [Ce] : e.push(Ce), t++;
                      }
                      if (t === Pe && typeof X == "number" && (X < 0 || isNaN(X))) {
                        let Ce = { instancePath: s + "/usage/cachedWriteTokens", schemaPath: "#/$defs/Usage/properties/cachedWriteTokens/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                        e === null ? e = [Ce] : e.push(Ce), t++;
                      }
                      var V = Pe === t;
                    } else var V = true;
                    if (V) if (L._meta !== void 0) {
                      let X = L._meta, Pe = t;
                      if (!(X && typeof X == "object" && !Array.isArray(X)) && X !== null) {
                        let Ce = { instancePath: s + "/usage/_meta", schemaPath: "#/$defs/Usage/properties/_meta/type", keyword: "type", params: { type: es.properties._meta.type }, message: "must be object,null" };
                        e === null ? e = [Ce] : e.push(Ce), t++;
                      }
                      var V = Pe === t;
                    } else var V = true;
                  }
                }
              }
            }
          }
        }
      } else {
        let re = { instancePath: s + "/usage", schemaPath: "#/$defs/Usage/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        e === null ? e = [re] : e.push(re), t++;
      }
      var N = ut === t;
      if (W = W || N, N) {
        var z = {};
        z.totalTokens = true, z.inputTokens = true, z.outputTokens = true, z.thoughtTokens = true, z.cachedReadTokens = true, z.cachedWriteTokens = true, z._meta = true;
      }
      let E = t;
      if (L !== null) {
        let re = { instancePath: s + "/usage", schemaPath: "#/properties/usage/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
        e === null ? e = [re] : e.push(re), t++;
      }
      var N = E === t;
      if (W = W || N, W) t = B, e !== null && (B ? e.length = B : e = null);
      else {
        let re = { instancePath: s + "/usage", schemaPath: "#/properties/usage/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
        return e === null ? e = [re] : e.push(re), t++, dt.errors = e, false;
      }
      var G = K === t;
    } else var G = true;
    if (G) {
      if (a._meta !== void 0) {
        let K = a._meta, B = t;
        if (!(K && typeof K == "object" && !Array.isArray(K)) && K !== null) return dt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: ks.properties._meta.type }, message: "must be object,null" }], false;
        var G = B === t;
      } else var G = true;
      if (G) if (a.stopReason !== void 0) {
        let K = a.stopReason, B = t;
        if (typeof K != "string" && K !== null) return dt.errors = [{ instancePath: s + "/stopReason", schemaPath: "#/properties/stopReason/type", keyword: "type", params: { type: ks.properties.stopReason.type }, message: "must be string,null" }], false;
        var G = B === t;
      } else var G = true;
    }
  } else return dt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return dt.errors = e, o.props = r, t === 0;
}
H(dt, "lt"), dt.evaluated = { dynamicProps: true, dynamicItems: false };
function xe(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = xe.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (t === t) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a._meta !== void 0) {
      let q = a._meta;
      if (!(q && typeof q == "object" && !Array.isArray(q)) && q !== null) {
        let I = { instancePath: s + "/_meta", schemaPath: "#/$defs/RunningStateUpdate/properties/_meta/type", keyword: "type", params: { type: Ti.properties._meta.type }, message: "must be object,null" };
        e === null ? e = [I] : e.push(I), t++;
      }
    }
  } else {
    let q = { instancePath: s, schemaPath: "#/$defs/RunningStateUpdate/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [q] : e.push(q), t++;
  }
  if (t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let q;
    if (a.state === void 0 && (q = "state")) {
      let I = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: q }, message: "must have required property '" + q + "'" };
      e === null ? e = [I] : e.push(I), t++;
    } else if (a.state !== void 0) {
      let I = a.state;
      if (typeof I != "string") {
        let x = { instancePath: s + "/state", schemaPath: "#/anyOf/0/properties/state/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [x] : e.push(x), t++;
      }
      if (I !== "running") {
        let x = { instancePath: s + "/state", schemaPath: "#/anyOf/0/properties/state/const", keyword: "const", params: { allowedValue: "running" }, message: "must be equal to constant" };
        e === null ? e = [x] : e.push(x), t++;
      }
    }
  } else {
    let q = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [q] : e.push(q), t++;
  }
  var j = d === t;
  if (n = n || j, j) {
    var r = {};
    r.state = true, r._meta = true;
  }
  let P = t;
  if (!dt(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U })) e = e === null ? dt.errors : e.concat(dt.errors), t = e.length;
  else var c = dt.evaluated.props;
  if (t === P) if (a && typeof a == "object" && !Array.isArray(a)) {
    let q;
    if (a.state === void 0 && (q = "state")) {
      let I = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: q }, message: "must have required property '" + q + "'" };
      e === null ? e = [I] : e.push(I), t++;
    } else if (c !== true && (c = c || {}, c.state = true), a.state !== void 0) {
      let I = a.state;
      if (typeof I != "string") {
        let x = { instancePath: s + "/state", schemaPath: "#/anyOf/1/properties/state/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [x] : e.push(x), t++;
      }
      if (I !== "idle") {
        let x = { instancePath: s + "/state", schemaPath: "#/anyOf/1/properties/state/const", keyword: "const", params: { allowedValue: "idle" }, message: "must be equal to constant" };
        e === null ? e = [x] : e.push(x), t++;
      }
    }
  } else {
    let q = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [q] : e.push(q), t++;
  }
  var j = P === t;
  n = n || j, j && r !== true && c !== void 0 && (c === true ? r = true : (r = r || {}, Object.assign(r, c)));
  let f = t;
  if (t === t) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a._meta !== void 0) {
      let q = a._meta;
      if (!(q && typeof q == "object" && !Array.isArray(q)) && q !== null) {
        let I = { instancePath: s + "/_meta", schemaPath: "#/$defs/RequiresActionStateUpdate/properties/_meta/type", keyword: "type", params: { type: Di.properties._meta.type }, message: "must be object,null" };
        e === null ? e = [I] : e.push(I), t++;
      }
    }
  } else {
    let q = { instancePath: s, schemaPath: "#/$defs/RequiresActionStateUpdate/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [q] : e.push(q), t++;
  }
  if (t === f) if (a && typeof a == "object" && !Array.isArray(a)) {
    let q;
    if (a.state === void 0 && (q = "state")) {
      let I = { instancePath: s, schemaPath: "#/anyOf/2/required", keyword: "required", params: { missingProperty: q }, message: "must have required property '" + q + "'" };
      e === null ? e = [I] : e.push(I), t++;
    } else if (a.state !== void 0) {
      let I = a.state;
      if (typeof I != "string") {
        let x = { instancePath: s + "/state", schemaPath: "#/anyOf/2/properties/state/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [x] : e.push(x), t++;
      }
      if (I !== "requires_action") {
        let x = { instancePath: s + "/state", schemaPath: "#/anyOf/2/properties/state/const", keyword: "const", params: { allowedValue: "requires_action" }, message: "must be equal to constant" };
        e === null ? e = [x] : e.push(x), t++;
      }
    }
  } else {
    let q = { instancePath: s, schemaPath: "#/anyOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [q] : e.push(q), t++;
  }
  var j = f === t;
  n = n || j, j && r !== true && (r = r || {}, r.state = true, r._meta = true);
  let k = t;
  if (t === t) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a._meta !== void 0) {
      let q = a._meta;
      if (!(q && typeof q == "object" && !Array.isArray(q)) && q !== null) {
        let I = { instancePath: s + "/_meta", schemaPath: "#/$defs/UnknownStateUpdate/properties/_meta/type", keyword: "type", params: { type: Ui.properties._meta.type }, message: "must be object,null" };
        e === null ? e = [I] : e.push(I), t++;
      }
    }
  } else {
    let q = { instancePath: s, schemaPath: "#/$defs/UnknownStateUpdate/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [q] : e.push(q), t++;
  }
  if (t === k) if (a && typeof a == "object" && !Array.isArray(a)) {
    let q;
    if (a.state === void 0 && (q = "state")) {
      let I = { instancePath: s, schemaPath: "#/anyOf/3/required", keyword: "required", params: { missingProperty: q }, message: "must have required property '" + q + "'" };
      e === null ? e = [I] : e.push(I), t++;
    } else if (a.state !== void 0) {
      let I = a.state;
      if (typeof I != "string") {
        let x = { instancePath: s + "/state", schemaPath: "#/anyOf/3/properties/state/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [x] : e.push(x), t++;
      }
      if (I !== "unknown") {
        let x = { instancePath: s + "/state", schemaPath: "#/anyOf/3/properties/state/const", keyword: "const", params: { allowedValue: "unknown" }, message: "must be equal to constant" };
        e === null ? e = [x] : e.push(x), t++;
      }
    }
  } else {
    let q = { instancePath: s, schemaPath: "#/anyOf/3/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [q] : e.push(q), t++;
  }
  var j = k === t;
  n = n || j, j && r !== true && (r = r || {}, r.state = true, r._meta = true);
  let y = t, u = t, w = t, T = t, b = false, D = t;
  if (t === D) if (a && typeof a == "object" && !Array.isArray(a)) {
    let q;
    if (a.state === void 0 && (q = "state")) {
      let I = {};
      e === null ? e = [I] : e.push(I), t++;
    } else if (a.state !== void 0) {
      let I = a.state;
      if (typeof I != "string") {
        let x = {};
        e === null ? e = [x] : e.push(x), t++;
      }
      if (I !== "running") {
        let x = {};
        e === null ? e = [x] : e.push(x), t++;
      }
    }
  } else {
    let q = {};
    e === null ? e = [q] : e.push(q), t++;
  }
  var v = D === t;
  if (b = b || v, v) {
    var _ = {};
    _.state = true;
  }
  let A = t;
  if (t === A) if (a && typeof a == "object" && !Array.isArray(a)) {
    let q;
    if (a.state === void 0 && (q = "state")) {
      let I = {};
      e === null ? e = [I] : e.push(I), t++;
    } else if (a.state !== void 0) {
      let I = a.state;
      if (typeof I != "string") {
        let x = {};
        e === null ? e = [x] : e.push(x), t++;
      }
      if (I !== "idle") {
        let x = {};
        e === null ? e = [x] : e.push(x), t++;
      }
    }
  } else {
    let q = {};
    e === null ? e = [q] : e.push(q), t++;
  }
  var v = A === t;
  b = b || v, v && _ !== true && (_ = _ || {}, _.state = true);
  let O = t;
  if (t === O) if (a && typeof a == "object" && !Array.isArray(a)) {
    let q;
    if (a.state === void 0 && (q = "state")) {
      let I = {};
      e === null ? e = [I] : e.push(I), t++;
    } else if (a.state !== void 0) {
      let I = a.state;
      if (typeof I != "string") {
        let x = {};
        e === null ? e = [x] : e.push(x), t++;
      }
      if (I !== "requires_action") {
        let x = {};
        e === null ? e = [x] : e.push(x), t++;
      }
    }
  } else {
    let q = {};
    e === null ? e = [q] : e.push(q), t++;
  }
  var v = O === t;
  b = b || v, v && _ !== true && (_ = _ || {}, _.state = true);
  let g = t;
  if (t === g) if (a && typeof a == "object" && !Array.isArray(a)) {
    let q;
    if (a.state === void 0 && (q = "state")) {
      let I = {};
      e === null ? e = [I] : e.push(I), t++;
    } else if (a.state !== void 0) {
      let I = a.state;
      if (typeof I != "string") {
        let x = {};
        e === null ? e = [x] : e.push(x), t++;
      }
      if (I !== "unknown") {
        let x = {};
        e === null ? e = [x] : e.push(x), t++;
      }
    }
  } else {
    let q = {};
    e === null ? e = [q] : e.push(q), t++;
  }
  var v = g === t;
  if (b = b || v, v && _ !== true && (_ = _ || {}, _.state = true), b) t = T, e !== null && (T ? e.length = T : e = null);
  else {
    let q = {};
    e === null ? e = [q] : e.push(q), t++;
  }
  var h = w === t;
  if (h) {
    let q = { instancePath: s, schemaPath: "#/anyOf/4/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [q] : e.push(q), t++;
  } else t = u, e !== null && (u ? e.length = u : e = null);
  if (t === y) if (a && typeof a == "object" && !Array.isArray(a)) {
    let q;
    if (a.state === void 0 && (q = "state")) {
      let I = { instancePath: s, schemaPath: "#/anyOf/4/required", keyword: "required", params: { missingProperty: q }, message: "must have required property '" + q + "'" };
      e === null ? e = [I] : e.push(I), t++;
    } else if (a.state !== void 0 && typeof a.state != "string") {
      let I = { instancePath: s + "/state", schemaPath: "#/anyOf/4/properties/state/type", keyword: "type", params: { type: "string" }, message: "must be string" };
      e === null ? e = [I] : e.push(I), t++;
    }
  } else {
    let q = { instancePath: s, schemaPath: "#/anyOf/4/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [q] : e.push(q), t++;
  }
  var j = y === t;
  if (n = n || j, j && r !== true && (r = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let q = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [q] : e.push(q), t++, xe.errors = e, false;
  }
  return xe.errors = e, o.props = r, t === 0;
}
H(xe, "xe"), xe.evaluated = { dynamicProps: true, dynamicItems: false };
var $i = { description: "A streamed item of tool-call content.\n\nTool-call content chunks append one [`ToolCallContent`] item to the current\ncontent for the matching [`ToolCallId`]. Agents can use\n[`ToolCallUpdate::content`] when they need to replace the whole content\ncollection instead.", type: "object", properties: { toolCallId: { description: "The ID of the tool call this content belongs to.", allOf: [{ $ref: "#/$defs/ToolCallId" }] }, content: { description: "A single item of content produced by the tool call.", allOf: [{ $ref: "#/$defs/ToolCallContent" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. This field is chunk-scoped.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["toolCallId", "content"] };
function Xe(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Xe.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.toolCallId === void 0 && (n = "toolCallId") || a.content === void 0 && (n = "content")) return Xe.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.toolCallId !== void 0) {
      let d = t;
      if (typeof a.toolCallId != "string") return Xe.errors = [{ instancePath: s + "/toolCallId", schemaPath: "#/$defs/ToolCallId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) {
      if (a.content !== void 0) {
        let r = t;
        Ut(a.content, { instancePath: s + "/content", parentData: a, parentDataProperty: "content", rootData: $, dynamicAnchors: U }) || (e = e === null ? Ut.errors : e.concat(Ut.errors), t = e.length);
        var i = r === t;
      } else var i = true;
      if (i) if (a._meta !== void 0) {
        let r = a._meta, P = t;
        if (!(r && typeof r == "object" && !Array.isArray(r)) && r !== null) return Xe.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: $i.properties._meta.type }, message: "must be object,null" }], false;
        var i = P === t;
      } else var i = true;
    }
  } else return Xe.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Xe.errors = e, t === 0;
}
H(Xe, "Je"), Xe.evaluated = { props: { toolCallId: true, content: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var ws = { description: "An upsert for the stored state of an agent-owned terminal.\n\nOnly [`TerminalUpdate::terminal_id`] is required. Other fields have patch\nsemantics: omitted fields leave the stored value unchanged, `null` clears\nit, and concrete values replace it. A concrete `_meta` object instead\npatches the stored metadata by top-level key. When the terminal ID is new,\nomitted fields start unknown.", type: "object", properties: { terminalId: { description: "Unique identifier for this terminal within the session.", allOf: [{ $ref: "#/$defs/TerminalId" }] }, command: { description: "The command being run.", type: ["string", "null"], "x-deserialize-default-on-error": true }, cwd: { description: "The absolute working directory of the command.", anyOf: [{ $ref: "#/$defs/AbsolutePath" }, { type: "null" }], "x-deserialize-default-on-error": true }, output: { description: "An authoritative replacement snapshot of terminal output bytes.", anyOf: [{ $ref: "#/$defs/TerminalOutput" }, { type: "null" }], "x-deserialize-default-on-error": true }, exitStatus: { description: "Exit information. A concrete object marks the terminal as exited.", anyOf: [{ $ref: "#/$defs/TerminalExitStatus" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted leaves the stored metadata unchanged; \`null\`
clears it. An object patches the stored metadata by top-level key: keys it omits are
unchanged, a key set to \`null\` is removed, and any other value replaces that key's
stored value without merging nested objects. Beyond this patch rule, implementations
MUST NOT make assumptions about values at these keys.

See protocol docs: [Metadata Patches](https://agentclientprotocol.com/protocol/v2/draft/extensibility#metadata-patches)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["terminalId"] };
var xi = { description: "An authoritative replacement snapshot of terminal output bytes.", type: "object", properties: { data: { description: "Base64-encoded replacement terminal output bytes.", type: "string", contentEncoding: "base64" }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. This metadata is scoped to the replacement snapshot. Omitted
and \`null\` are equivalent and mean no snapshot metadata was provided.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["data"] };
var ss = { description: `Exit information for an agent-owned terminal.

The presence of this object marks the terminal as exited, even when neither
an exit code nor a signal is known.`, type: "object", properties: { exitCode: { description: "Process exit code, when known. Omitted and `null` are equivalent.", type: ["integer", "null"], format: "uint32", minimum: 0, "x-deserialize-default-on-error": true }, signal: { description: "Signal that terminated the process, when known.\n\nAgents should use the conventional platform signal name. POSIX examples\ninclude `SIGTERM`, `SIGKILL`, and `SIGINT`. Other platforms may use a\nplatform-specific name. Omitted and `null` are equivalent.", type: ["string", "null"], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. This metadata is scoped to the exit information. Omitted
and \`null\` are equivalent and mean no exit metadata was provided.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
function fe(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = fe.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let y;
    if (a.terminalId === void 0 && (y = "terminalId")) return fe.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: y }, message: "must have required property '" + y + "'" }], false;
    if (a.terminalId !== void 0) {
      let u = t;
      if (typeof a.terminalId != "string") return fe.errors = [{ instancePath: s + "/terminalId", schemaPath: "#/$defs/TerminalId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = u === t;
    } else var i = true;
    if (i) {
      if (a.command !== void 0) {
        let w = a.command, T = t;
        if (typeof w != "string" && w !== null) return fe.errors = [{ instancePath: s + "/command", schemaPath: "#/properties/command/type", keyword: "type", params: { type: ws.properties.command.type }, message: "must be string,null" }], false;
        var i = T === t;
      } else var i = true;
      if (i) {
        if (a.cwd !== void 0) {
          let T = a.cwd, b = t, D = t, _ = false, A = t;
          if (typeof T != "string") {
            let v = { instancePath: s + "/cwd", schemaPath: "#/$defs/AbsolutePath/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [v] : e.push(v), t++;
          }
          var n = A === t;
          _ = _ || n;
          let O = t;
          if (T !== null) {
            let v = { instancePath: s + "/cwd", schemaPath: "#/properties/cwd/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
            e === null ? e = [v] : e.push(v), t++;
          }
          var n = O === t;
          if (_ = _ || n, _) t = D, e !== null && (D ? e.length = D : e = null);
          else {
            let v = { instancePath: s + "/cwd", schemaPath: "#/properties/cwd/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            return e === null ? e = [v] : e.push(v), t++, fe.errors = e, false;
          }
          var i = b === t;
        } else var i = true;
        if (i) {
          if (a.output !== void 0) {
            let b = a.output, D = t, _ = t, A = false, O = t;
            if (t === t) if (b && typeof b == "object" && !Array.isArray(b)) {
              let h;
              if (b.data === void 0 && (h = "data")) {
                let j = { instancePath: s + "/output", schemaPath: "#/$defs/TerminalOutput/required", keyword: "required", params: { missingProperty: h }, message: "must have required property '" + h + "'" };
                e === null ? e = [j] : e.push(j), t++;
              } else {
                if (b.data !== void 0) {
                  let j = t;
                  if (typeof b.data != "string") {
                    let I = { instancePath: s + "/output/data", schemaPath: "#/$defs/TerminalOutput/properties/data/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [I] : e.push(I), t++;
                  }
                  var d = j === t;
                } else var d = true;
                if (d) if (b._meta !== void 0) {
                  let j = b._meta, q = t;
                  if (!(j && typeof j == "object" && !Array.isArray(j)) && j !== null) {
                    let x = { instancePath: s + "/output/_meta", schemaPath: "#/$defs/TerminalOutput/properties/_meta/type", keyword: "type", params: { type: xi.properties._meta.type }, message: "must be object,null" };
                    e === null ? e = [x] : e.push(x), t++;
                  }
                  var d = q === t;
                } else var d = true;
              }
            } else {
              let h = { instancePath: s + "/output", schemaPath: "#/$defs/TerminalOutput/type", keyword: "type", params: { type: "object" }, message: "must be object" };
              e === null ? e = [h] : e.push(h), t++;
            }
            var P = O === t;
            if (A = A || P, P) {
              var r = {};
              r.data = true, r._meta = true;
            }
            let g = t;
            if (b !== null) {
              let h = { instancePath: s + "/output", schemaPath: "#/properties/output/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
              e === null ? e = [h] : e.push(h), t++;
            }
            var P = g === t;
            if (A = A || P, A) t = _, e !== null && (_ ? e.length = _ : e = null);
            else {
              let h = { instancePath: s + "/output", schemaPath: "#/properties/output/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
              return e === null ? e = [h] : e.push(h), t++, fe.errors = e, false;
            }
            var i = D === t;
          } else var i = true;
          if (i) {
            if (a.exitStatus !== void 0) {
              let D = a.exitStatus, _ = t, A = t, O = false, g = t;
              if (t === t) if (D && typeof D == "object" && !Array.isArray(D)) {
                if (D.exitCode !== void 0) {
                  let j = D.exitCode, q = t;
                  if (!(typeof j == "number" && !(j % 1) && !isNaN(j)) && j !== null) {
                    let x = { instancePath: s + "/exitStatus/exitCode", schemaPath: "#/$defs/TerminalExitStatus/properties/exitCode/type", keyword: "type", params: { type: ss.properties.exitCode.type }, message: "must be integer,null" };
                    e === null ? e = [x] : e.push(x), t++;
                  }
                  if (t === q && typeof j == "number" && (j < 0 || isNaN(j))) {
                    let x = { instancePath: s + "/exitStatus/exitCode", schemaPath: "#/$defs/TerminalExitStatus/properties/exitCode/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [x] : e.push(x), t++;
                  }
                  var c = q === t;
                } else var c = true;
                if (c) {
                  if (D.signal !== void 0) {
                    let q = D.signal, I = t;
                    if (typeof q != "string" && q !== null) {
                      let M = { instancePath: s + "/exitStatus/signal", schemaPath: "#/$defs/TerminalExitStatus/properties/signal/type", keyword: "type", params: { type: ss.properties.signal.type }, message: "must be string,null" };
                      e === null ? e = [M] : e.push(M), t++;
                    }
                    var c = I === t;
                  } else var c = true;
                  if (c) if (D._meta !== void 0) {
                    let q = D._meta, I = t;
                    if (!(q && typeof q == "object" && !Array.isArray(q)) && q !== null) {
                      let M = { instancePath: s + "/exitStatus/_meta", schemaPath: "#/$defs/TerminalExitStatus/properties/_meta/type", keyword: "type", params: { type: ss.properties._meta.type }, message: "must be object,null" };
                      e === null ? e = [M] : e.push(M), t++;
                    }
                    var c = I === t;
                  } else var c = true;
                }
              } else {
                let j = { instancePath: s + "/exitStatus", schemaPath: "#/$defs/TerminalExitStatus/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                e === null ? e = [j] : e.push(j), t++;
              }
              var k = g === t;
              if (O = O || k, k) {
                var f = {};
                f.exitCode = true, f.signal = true, f._meta = true;
              }
              let v = t;
              if (D !== null) {
                let j = { instancePath: s + "/exitStatus", schemaPath: "#/properties/exitStatus/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                e === null ? e = [j] : e.push(j), t++;
              }
              var k = v === t;
              if (O = O || k, O) t = A, e !== null && (A ? e.length = A : e = null);
              else {
                let j = { instancePath: s + "/exitStatus", schemaPath: "#/properties/exitStatus/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                return e === null ? e = [j] : e.push(j), t++, fe.errors = e, false;
              }
              var i = _ === t;
            } else var i = true;
            if (i) if (a._meta !== void 0) {
              let D = a._meta, _ = t;
              if (!(D && typeof D == "object" && !Array.isArray(D)) && D !== null) return fe.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: ws.properties._meta.type }, message: "must be object,null" }], false;
              var i = _ === t;
            } else var i = true;
          }
        }
      }
    }
  } else return fe.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return fe.errors = e, t === 0;
}
H(fe, "me"), fe.evaluated = { props: { terminalId: true, command: true, cwd: true, output: true, exitStatus: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Si = { description: "A chunk of bytes appended to an agent-owned terminal's output.", type: "object", properties: { terminalId: { description: "The terminal receiving these bytes.", allOf: [{ $ref: "#/$defs/TerminalId" }] }, data: { description: "Independently base64-encoded terminal output bytes.", type: "string", contentEncoding: "base64" }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys. This field is chunk-scoped. Omitted and \`null\` are
equivalent and mean no chunk metadata was provided.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["terminalId", "data"] };
function Fe(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Fe.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.terminalId === void 0 && (n = "terminalId") || a.data === void 0 && (n = "data")) return Fe.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.terminalId !== void 0) {
      let d = t;
      if (typeof a.terminalId != "string") return Fe.errors = [{ instancePath: s + "/terminalId", schemaPath: "#/$defs/TerminalId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) {
      if (a.data !== void 0) {
        let r = t;
        if (typeof a.data != "string") return Fe.errors = [{ instancePath: s + "/data", schemaPath: "#/properties/data/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = r === t;
      } else var i = true;
      if (i) if (a._meta !== void 0) {
        let r = a._meta, P = t;
        if (!(r && typeof r == "object" && !Array.isArray(r)) && r !== null) return Fe.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Si.properties._meta.type }, message: "must be object,null" }], false;
        var i = P === t;
      } else var i = true;
    }
  } else return Fe.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Fe.errors = e, t === 0;
}
H(Fe, "De"), Fe.evaluated = { props: { terminalId: true, data: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Ci = { description: "A content update for a plan identified by ID.", type: "object", properties: { plan: { description: "The updated plan content.", allOf: [{ $ref: "#/$defs/PlanUpdateContent" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["plan"] };
var Mi = { description: "A plan represented as structured entries.", type: "object", properties: { planId: { description: "The plan ID to update.", allOf: [{ $ref: "#/$defs/PlanId" }] }, entries: { description: `The list of tasks to be accomplished.

When updating an item-based plan, the agent must send a complete list of all entries
with their current status. The client replaces that plan with each update.`, type: "array", items: { $ref: "#/$defs/PlanEntry" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["planId", "entries"] };
var Ni = { description: `A single entry in the execution plan.

Represents a task or goal that the assistant intends to accomplish
as part of fulfilling the user's request.
See protocol docs: [Plan Entries](https://agentclientprotocol.com/protocol/v2/draft/agent-plan#plan-entries)`, type: "object", properties: { content: { description: "Human-readable description of what this task aims to accomplish.", type: "string" }, priority: { description: `The relative importance of this task.
Used to indicate which tasks are most critical to the overall goal.`, allOf: [{ $ref: "#/$defs/PlanEntryPriority" }] }, status: { description: "Current execution status of this task.", allOf: [{ $ref: "#/$defs/PlanEntryStatus" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["content", "priority", "status"] };
function yt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = yt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let r;
    if (a.content === void 0 && (r = "content") || a.priority === void 0 && (r = "priority") || a.status === void 0 && (r = "status")) return yt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: r }, message: "must have required property '" + r + "'" }], false;
    if (a.content !== void 0) {
      let P = t;
      if (typeof a.content != "string") return yt.errors = [{ instancePath: s + "/content", schemaPath: "#/properties/content/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = P === t;
    } else var i = true;
    if (i) {
      if (a.priority !== void 0) {
        let c = a.priority, f = t, k = t, y = false, u = t;
        if (typeof c != "string") {
          let _ = { instancePath: s + "/priority", schemaPath: "#/$defs/PlanEntryPriority/anyOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [_] : e.push(_), t++;
        }
        if (c !== "high") {
          let _ = { instancePath: s + "/priority", schemaPath: "#/$defs/PlanEntryPriority/anyOf/0/const", keyword: "const", params: { allowedValue: "high" }, message: "must be equal to constant" };
          e === null ? e = [_] : e.push(_), t++;
        }
        var n = u === t;
        y = y || n;
        let w = t;
        if (typeof c != "string") {
          let _ = { instancePath: s + "/priority", schemaPath: "#/$defs/PlanEntryPriority/anyOf/1/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [_] : e.push(_), t++;
        }
        if (c !== "medium") {
          let _ = { instancePath: s + "/priority", schemaPath: "#/$defs/PlanEntryPriority/anyOf/1/const", keyword: "const", params: { allowedValue: "medium" }, message: "must be equal to constant" };
          e === null ? e = [_] : e.push(_), t++;
        }
        var n = w === t;
        y = y || n;
        let T = t;
        if (typeof c != "string") {
          let _ = { instancePath: s + "/priority", schemaPath: "#/$defs/PlanEntryPriority/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [_] : e.push(_), t++;
        }
        if (c !== "low") {
          let _ = { instancePath: s + "/priority", schemaPath: "#/$defs/PlanEntryPriority/anyOf/2/const", keyword: "const", params: { allowedValue: "low" }, message: "must be equal to constant" };
          e === null ? e = [_] : e.push(_), t++;
        }
        var n = T === t;
        y = y || n;
        let b = t;
        if (typeof c != "string") {
          let _ = { instancePath: s + "/priority", schemaPath: "#/$defs/PlanEntryPriority/anyOf/3/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [_] : e.push(_), t++;
        }
        var n = b === t;
        if (y = y || n, y) t = k, e !== null && (k ? e.length = k : e = null);
        else {
          let _ = { instancePath: s + "/priority", schemaPath: "#/$defs/PlanEntryPriority/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
          return e === null ? e = [_] : e.push(_), t++, yt.errors = e, false;
        }
        var i = f === t;
      } else var i = true;
      if (i) {
        if (a.status !== void 0) {
          let f = a.status, k = t, y = t, u = false, w = t;
          if (typeof f != "string") {
            let O = { instancePath: s + "/status", schemaPath: "#/$defs/PlanEntryStatus/anyOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [O] : e.push(O), t++;
          }
          if (f !== "pending") {
            let O = { instancePath: s + "/status", schemaPath: "#/$defs/PlanEntryStatus/anyOf/0/const", keyword: "const", params: { allowedValue: "pending" }, message: "must be equal to constant" };
            e === null ? e = [O] : e.push(O), t++;
          }
          var d = w === t;
          u = u || d;
          let T = t;
          if (typeof f != "string") {
            let O = { instancePath: s + "/status", schemaPath: "#/$defs/PlanEntryStatus/anyOf/1/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [O] : e.push(O), t++;
          }
          if (f !== "in_progress") {
            let O = { instancePath: s + "/status", schemaPath: "#/$defs/PlanEntryStatus/anyOf/1/const", keyword: "const", params: { allowedValue: "in_progress" }, message: "must be equal to constant" };
            e === null ? e = [O] : e.push(O), t++;
          }
          var d = T === t;
          u = u || d;
          let b = t;
          if (typeof f != "string") {
            let O = { instancePath: s + "/status", schemaPath: "#/$defs/PlanEntryStatus/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [O] : e.push(O), t++;
          }
          if (f !== "completed") {
            let O = { instancePath: s + "/status", schemaPath: "#/$defs/PlanEntryStatus/anyOf/2/const", keyword: "const", params: { allowedValue: "completed" }, message: "must be equal to constant" };
            e === null ? e = [O] : e.push(O), t++;
          }
          var d = b === t;
          u = u || d;
          let D = t;
          if (typeof f != "string") {
            let O = { instancePath: s + "/status", schemaPath: "#/$defs/PlanEntryStatus/anyOf/3/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [O] : e.push(O), t++;
          }
          if (f !== "cancelled") {
            let O = { instancePath: s + "/status", schemaPath: "#/$defs/PlanEntryStatus/anyOf/3/const", keyword: "const", params: { allowedValue: "cancelled" }, message: "must be equal to constant" };
            e === null ? e = [O] : e.push(O), t++;
          }
          var d = D === t;
          u = u || d;
          let _ = t;
          if (typeof f != "string") {
            let O = { instancePath: s + "/status", schemaPath: "#/$defs/PlanEntryStatus/anyOf/4/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [O] : e.push(O), t++;
          }
          var d = _ === t;
          if (u = u || d, u) t = y, e !== null && (y ? e.length = y : e = null);
          else {
            let O = { instancePath: s + "/status", schemaPath: "#/$defs/PlanEntryStatus/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            return e === null ? e = [O] : e.push(O), t++, yt.errors = e, false;
          }
          var i = k === t;
        } else var i = true;
        if (i) if (a._meta !== void 0) {
          let f = a._meta, k = t;
          if (!(f && typeof f == "object" && !Array.isArray(f)) && f !== null) return yt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Ni.properties._meta.type }, message: "must be object,null" }], false;
          var i = k === t;
        } else var i = true;
      }
    }
  } else return yt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return yt.errors = e, t === 0;
}
H(yt, "at"), yt.evaluated = { props: { content: true, priority: true, status: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function Ot(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Ot.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let d;
    if (a.planId === void 0 && (d = "planId") || a.entries === void 0 && (d = "entries")) return Ot.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], false;
    if (a.planId !== void 0) {
      let r = t;
      if (typeof a.planId != "string") return Ot.errors = [{ instancePath: s + "/planId", schemaPath: "#/$defs/PlanId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = r === t;
    } else var i = true;
    if (i) {
      if (a.entries !== void 0) {
        let P = a.entries, c = t;
        if (t === c) if (Array.isArray(P)) {
          var n = true;
          let k = P.length;
          for (let y = 0; y < k; y++) {
            let u = t;
            yt(P[y], { instancePath: s + "/entries/" + y, parentData: P, parentDataProperty: y, rootData: $, dynamicAnchors: U }) || (e = e === null ? yt.errors : e.concat(yt.errors), t = e.length);
            var n = u === t;
            if (!n) break;
          }
        } else return Ot.errors = [{ instancePath: s + "/entries", schemaPath: "#/properties/entries/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
        var i = c === t;
      } else var i = true;
      if (i) if (a._meta !== void 0) {
        let P = a._meta, c = t;
        if (!(P && typeof P == "object" && !Array.isArray(P)) && P !== null) return Ot.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Mi.properties._meta.type }, message: "must be object,null" }], false;
        var i = c === t;
      } else var i = true;
    }
  } else return Ot.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Ot.errors = e, t === 0;
}
H(Ot, "vt"), Ot.evaluated = { props: { planId: true, entries: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var zi = { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A plan represented by a file URI.`, type: "object", properties: { planId: { description: "The plan ID to update.", allOf: [{ $ref: "#/$defs/PlanId" }] }, uri: { description: "The URI of the file containing the plan.", type: "string", format: "uri" }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["planId", "uri"] };
function jt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = jt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.planId === void 0 && (n = "planId") || a.uri === void 0 && (n = "uri")) return jt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.planId !== void 0) {
      let d = t;
      if (typeof a.planId != "string") return jt.errors = [{ instancePath: s + "/planId", schemaPath: "#/$defs/PlanId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) {
      if (a.uri !== void 0) {
        let r = t;
        if (t === r && t === r && typeof a.uri != "string") return jt.errors = [{ instancePath: s + "/uri", schemaPath: "#/properties/uri/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = r === t;
      } else var i = true;
      if (i) if (a._meta !== void 0) {
        let r = a._meta, P = t;
        if (!(r && typeof r == "object" && !Array.isArray(r)) && r !== null) return jt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: zi.properties._meta.type }, message: "must be object,null" }], false;
        var i = P === t;
      } else var i = true;
    }
  } else return jt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return jt.errors = e, t === 0;
}
H(jt, "bt"), jt.evaluated = { props: { planId: true, uri: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Ei = { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A plan represented as raw markdown content.`, type: "object", properties: { planId: { description: "The plan ID to update.", allOf: [{ $ref: "#/$defs/PlanId" }] }, content: { description: "Markdown content for the plan.", type: "string" }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["planId", "content"] };
function _t(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = _t.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.planId === void 0 && (n = "planId") || a.content === void 0 && (n = "content")) return _t.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.planId !== void 0) {
      let d = t;
      if (typeof a.planId != "string") return _t.errors = [{ instancePath: s + "/planId", schemaPath: "#/$defs/PlanId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) {
      if (a.content !== void 0) {
        let r = t;
        if (typeof a.content != "string") return _t.errors = [{ instancePath: s + "/content", schemaPath: "#/properties/content/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var i = r === t;
      } else var i = true;
      if (i) if (a._meta !== void 0) {
        let r = a._meta, P = t;
        if (!(r && typeof r == "object" && !Array.isArray(r)) && r !== null) return _t.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Ei.properties._meta.type }, message: "must be object,null" }], false;
        var i = P === t;
      } else var i = true;
    }
  } else return _t.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return _t.errors = e, t === 0;
}
H(_t, "_t"), _t.evaluated = { props: { planId: true, content: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function Pa(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Pa.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (Ot(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Ot.errors : e.concat(Ot.errors), t = e.length), t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let h;
    if (a.type === void 0 && (h = "type")) {
      let j = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: h }, message: "must have required property '" + h + "'" };
      e === null ? e = [j] : e.push(j), t++;
    } else if (a.type !== void 0) {
      let j = a.type;
      if (typeof j != "string") {
        let q = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [q] : e.push(q), t++;
      }
      if (j !== "items") {
        let q = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/const", keyword: "const", params: { allowedValue: "items" }, message: "must be equal to constant" };
        e === null ? e = [q] : e.push(q), t++;
      }
    }
  } else {
    let h = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [h] : e.push(h), t++;
  }
  var v = d === t;
  if (n = n || v, v) {
    var r = {};
    r.type = true, r.planId = true, r.entries = true, r._meta = true;
  }
  let P = t;
  if (jt(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? jt.errors : e.concat(jt.errors), t = e.length), t === P) if (a && typeof a == "object" && !Array.isArray(a)) {
    let h;
    if (a.type === void 0 && (h = "type")) {
      let j = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: h }, message: "must have required property '" + h + "'" };
      e === null ? e = [j] : e.push(j), t++;
    } else if (a.type !== void 0) {
      let j = a.type;
      if (typeof j != "string") {
        let q = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [q] : e.push(q), t++;
      }
      if (j !== "file") {
        let q = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/const", keyword: "const", params: { allowedValue: "file" }, message: "must be equal to constant" };
        e === null ? e = [q] : e.push(q), t++;
      }
    }
  } else {
    let h = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [h] : e.push(h), t++;
  }
  var v = P === t;
  n = n || v, v && r !== true && (r = r || {}, r.type = true, r.planId = true, r.uri = true, r._meta = true);
  let c = t;
  if (_t(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? _t.errors : e.concat(_t.errors), t = e.length), t === c) if (a && typeof a == "object" && !Array.isArray(a)) {
    let h;
    if (a.type === void 0 && (h = "type")) {
      let j = { instancePath: s, schemaPath: "#/anyOf/2/required", keyword: "required", params: { missingProperty: h }, message: "must have required property '" + h + "'" };
      e === null ? e = [j] : e.push(j), t++;
    } else if (a.type !== void 0) {
      let j = a.type;
      if (typeof j != "string") {
        let q = { instancePath: s + "/type", schemaPath: "#/anyOf/2/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [q] : e.push(q), t++;
      }
      if (j !== "markdown") {
        let q = { instancePath: s + "/type", schemaPath: "#/anyOf/2/properties/type/const", keyword: "const", params: { allowedValue: "markdown" }, message: "must be equal to constant" };
        e === null ? e = [q] : e.push(q), t++;
      }
    }
  } else {
    let h = { instancePath: s, schemaPath: "#/anyOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [h] : e.push(h), t++;
  }
  var v = c === t;
  n = n || v, v && r !== true && (r = r || {}, r.type = true, r.planId = true, r.content = true, r._meta = true);
  let f = t, k = t, y = t, u = t, w = false, T = t;
  if (t === T) if (a && typeof a == "object" && !Array.isArray(a)) {
    let h;
    if (a.type === void 0 && (h = "type")) {
      let j = {};
      e === null ? e = [j] : e.push(j), t++;
    } else if (a.type !== void 0) {
      let j = a.type;
      if (typeof j != "string") {
        let q = {};
        e === null ? e = [q] : e.push(q), t++;
      }
      if (j !== "items") {
        let q = {};
        e === null ? e = [q] : e.push(q), t++;
      }
    }
  } else {
    let h = {};
    e === null ? e = [h] : e.push(h), t++;
  }
  var A = T === t;
  if (w = w || A, A) {
    var b = {};
    b.type = true;
  }
  let D = t;
  if (t === D) if (a && typeof a == "object" && !Array.isArray(a)) {
    let h;
    if (a.type === void 0 && (h = "type")) {
      let j = {};
      e === null ? e = [j] : e.push(j), t++;
    } else if (a.type !== void 0) {
      let j = a.type;
      if (typeof j != "string") {
        let q = {};
        e === null ? e = [q] : e.push(q), t++;
      }
      if (j !== "file") {
        let q = {};
        e === null ? e = [q] : e.push(q), t++;
      }
    }
  } else {
    let h = {};
    e === null ? e = [h] : e.push(h), t++;
  }
  var A = D === t;
  w = w || A, A && b !== true && (b = b || {}, b.type = true);
  let _ = t;
  if (t === _) if (a && typeof a == "object" && !Array.isArray(a)) {
    let h;
    if (a.type === void 0 && (h = "type")) {
      let j = {};
      e === null ? e = [j] : e.push(j), t++;
    } else if (a.type !== void 0) {
      let j = a.type;
      if (typeof j != "string") {
        let q = {};
        e === null ? e = [q] : e.push(q), t++;
      }
      if (j !== "markdown") {
        let q = {};
        e === null ? e = [q] : e.push(q), t++;
      }
    }
  } else {
    let h = {};
    e === null ? e = [h] : e.push(h), t++;
  }
  var A = _ === t;
  if (w = w || A, A && b !== true && (b = b || {}, b.type = true), w) t = u, e !== null && (u ? e.length = u : e = null);
  else {
    let h = {};
    e === null ? e = [h] : e.push(h), t++;
  }
  var O = y === t;
  if (O) {
    let h = { instancePath: s, schemaPath: "#/anyOf/3/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [h] : e.push(h), t++;
  } else t = k, e !== null && (k ? e.length = k : e = null);
  if (t === f) if (a && typeof a == "object" && !Array.isArray(a)) {
    let h;
    if (a.type === void 0 && (h = "type") || a.planId === void 0 && (h = "planId")) {
      let j = { instancePath: s, schemaPath: "#/anyOf/3/required", keyword: "required", params: { missingProperty: h }, message: "must have required property '" + h + "'" };
      e === null ? e = [j] : e.push(j), t++;
    } else {
      if (a.type !== void 0) {
        let j = t;
        if (typeof a.type != "string") {
          let I = { instancePath: s + "/type", schemaPath: "#/anyOf/3/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [I] : e.push(I), t++;
        }
        var g = j === t;
      } else var g = true;
      if (g) if (a.planId !== void 0) {
        let j = t;
        if (typeof a.planId != "string") {
          let I = { instancePath: s + "/planId", schemaPath: "#/$defs/PlanId/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [I] : e.push(I), t++;
        }
        var g = j === t;
      } else var g = true;
    }
  } else {
    let h = { instancePath: s, schemaPath: "#/anyOf/3/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [h] : e.push(h), t++;
  }
  var v = f === t;
  if (n = n || v, v && r !== true && (r = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let h = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [h] : e.push(h), t++, Pa.errors = e, false;
  }
  return Pa.errors = e, o.props = r, t === 0;
}
H(Pa, "cs"), Pa.evaluated = { dynamicProps: true, dynamicItems: false };
function ct(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ct.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.plan === void 0 && (n = "plan")) return ct.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.plan !== void 0) {
      let d = t;
      Pa(a.plan, { instancePath: s + "/plan", parentData: a, parentDataProperty: "plan", rootData: $, dynamicAnchors: U }) || (e = e === null ? Pa.errors : e.concat(Pa.errors), t = e.length);
      var i = d === t;
    } else var i = true;
    if (i) if (a._meta !== void 0) {
      let d = a._meta, r = t;
      if (!(d && typeof d == "object" && !Array.isArray(d)) && d !== null) return ct.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Ci.properties._meta.type }, message: "must be object,null" }], false;
      var i = r === t;
    } else var i = true;
  } else return ct.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return ct.errors = e, t === 0;
}
H(ct, "pt"), ct.evaluated = { props: { plan: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Vi = { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Removal notice for a plan identified by ID.`, type: "object", properties: { planId: { description: "The plan ID to remove.", allOf: [{ $ref: "#/$defs/PlanId" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["planId"] };
function et(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = et.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.planId === void 0 && (n = "planId")) return et.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.planId !== void 0) {
      let d = t;
      if (typeof a.planId != "string") return et.errors = [{ instancePath: s + "/planId", schemaPath: "#/$defs/PlanId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) if (a._meta !== void 0) {
      let d = a._meta, r = t;
      if (!(d && typeof d == "object" && !Array.isArray(d)) && d !== null) return et.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Vi.properties._meta.type }, message: "must be object,null" }], false;
      var i = r === t;
    } else var i = true;
  } else return et.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return et.errors = e, t === 0;
}
H(et, "Ge"), et.evaluated = { props: { planId: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Li = { description: "Available commands are ready or have changed", type: "object", properties: { availableCommands: { description: "Commands the agent can execute.", type: "array", items: { $ref: "#/$defs/AvailableCommand" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["availableCommands"] };
function tt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = tt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let d;
    if (a.availableCommands === void 0 && (d = "availableCommands")) return tt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], false;
    if (a.availableCommands !== void 0) {
      let r = a.availableCommands, P = t;
      if (t === P) if (Array.isArray(r)) {
        var i = true;
        let f = r.length;
        for (let k = 0; k < f; k++) {
          let y = t;
          oe(r[k], { instancePath: s + "/availableCommands/" + k, parentData: r, parentDataProperty: k, rootData: $, dynamicAnchors: U }) || (e = e === null ? oe.errors : e.concat(oe.errors), t = e.length);
          var i = y === t;
          if (!i) break;
        }
      } else return tt.errors = [{ instancePath: s + "/availableCommands", schemaPath: "#/properties/availableCommands/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
      var n = P === t;
    } else var n = true;
    if (n) if (a._meta !== void 0) {
      let r = a._meta, P = t;
      if (!(r && typeof r == "object" && !Array.isArray(r)) && r !== null) return tt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Li.properties._meta.type }, message: "must be object,null" }], false;
      var n = P === t;
    } else var n = true;
  } else return tt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return tt.errors = e, t === 0;
}
H(tt, "Ye"), tt.evaluated = { props: { availableCommands: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Bi = { description: "Session configuration options have been updated.", type: "object", properties: { configOptions: { description: "The full set of configuration options and their current values.", type: "array", items: { $ref: "#/$defs/SessionConfigOption" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["configOptions"] };
function at(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = at.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let d;
    if (a.configOptions === void 0 && (d = "configOptions")) return at.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], false;
    if (a.configOptions !== void 0) {
      let r = a.configOptions, P = t;
      if (t === P) if (Array.isArray(r)) {
        var i = true;
        let f = r.length;
        for (let k = 0; k < f; k++) {
          let y = t;
          te(r[k], { instancePath: s + "/configOptions/" + k, parentData: r, parentDataProperty: k, rootData: $, dynamicAnchors: U }) || (e = e === null ? te.errors : e.concat(te.errors), t = e.length);
          var i = y === t;
          if (!i) break;
        }
      } else return at.errors = [{ instancePath: s + "/configOptions", schemaPath: "#/properties/configOptions/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
      var n = P === t;
    } else var n = true;
    if (n) if (a._meta !== void 0) {
      let r = a._meta, P = t;
      if (!(r && typeof r == "object" && !Array.isArray(r)) && r !== null) return at.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Bi.properties._meta.type }, message: "must be object,null" }], false;
      var n = P === t;
    } else var n = true;
  } else return at.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return at.errors = e, t === 0;
}
H(at, "Ze"), at.evaluated = { props: { configOptions: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Ri = { description: "Context window and cost update for a session.", type: "object", properties: { used: { description: "Tokens currently in context.", type: "integer", format: "uint64", minimum: 0 }, size: { description: "Total context window size in tokens.", type: "integer", format: "uint64", minimum: 0 }, cost: { description: "Cumulative session cost (optional).", anyOf: [{ $ref: "#/$defs/Cost" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["used", "size"] };
var Fi = { description: "Cost information for a session.", type: "object", properties: { amount: { description: "Total cumulative cost for session.", type: "number", format: "double" }, currency: { description: 'ISO 4217 currency code (e.g., "USD", "EUR").', type: "string", pattern: "^[A-Z]{3}$" }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["amount", "currency"] };
var Hi = new RegExp("^[A-Z]{3}$", "u");
function ge(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ge.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let P;
    if (a.used === void 0 && (P = "used") || a.size === void 0 && (P = "size")) return ge.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: P }, message: "must have required property '" + P + "'" }], false;
    if (a.used !== void 0) {
      let c = a.used, f = t;
      if (!(typeof c == "number" && !(c % 1) && !isNaN(c))) return ge.errors = [{ instancePath: s + "/used", schemaPath: "#/properties/used/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }], false;
      if (t === f && typeof c == "number" && (c < 0 || isNaN(c))) return ge.errors = [{ instancePath: s + "/used", schemaPath: "#/properties/used/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }], false;
      var i = f === t;
    } else var i = true;
    if (i) {
      if (a.size !== void 0) {
        let f = a.size, k = t;
        if (!(typeof f == "number" && !(f % 1) && !isNaN(f))) return ge.errors = [{ instancePath: s + "/size", schemaPath: "#/properties/size/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }], false;
        if (t === k && typeof f == "number" && (f < 0 || isNaN(f))) return ge.errors = [{ instancePath: s + "/size", schemaPath: "#/properties/size/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }], false;
        var i = k === t;
      } else var i = true;
      if (i) {
        if (a.cost !== void 0) {
          let k = a.cost, y = t, u = t, w = false, T = t;
          if (t === t) if (k && typeof k == "object" && !Array.isArray(k)) {
            let _;
            if (k.amount === void 0 && (_ = "amount") || k.currency === void 0 && (_ = "currency")) {
              let A = { instancePath: s + "/cost", schemaPath: "#/$defs/Cost/required", keyword: "required", params: { missingProperty: _ }, message: "must have required property '" + _ + "'" };
              e === null ? e = [A] : e.push(A), t++;
            } else {
              if (k.amount !== void 0) {
                let A = t;
                if (t === A && typeof k.amount != "number") {
                  let g = { instancePath: s + "/cost/amount", schemaPath: "#/$defs/Cost/properties/amount/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                  e === null ? e = [g] : e.push(g), t++;
                }
                var n = A === t;
              } else var n = true;
              if (n) {
                if (k.currency !== void 0) {
                  let O = k.currency, g = t;
                  if (t === g) if (typeof O == "string") {
                    if (!Hi.test(O)) {
                      let h = { instancePath: s + "/cost/currency", schemaPath: "#/$defs/Cost/properties/currency/pattern", keyword: "pattern", params: { pattern: "^[A-Z]{3}$" }, message: 'must match pattern "^[A-Z]{3}$"' };
                      e === null ? e = [h] : e.push(h), t++;
                    }
                  } else {
                    let h = { instancePath: s + "/cost/currency", schemaPath: "#/$defs/Cost/properties/currency/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [h] : e.push(h), t++;
                  }
                  var n = g === t;
                } else var n = true;
                if (n) if (k._meta !== void 0) {
                  let O = k._meta, g = t;
                  if (!(O && typeof O == "object" && !Array.isArray(O)) && O !== null) {
                    let h = { instancePath: s + "/cost/_meta", schemaPath: "#/$defs/Cost/properties/_meta/type", keyword: "type", params: { type: Fi.properties._meta.type }, message: "must be object,null" };
                    e === null ? e = [h] : e.push(h), t++;
                  }
                  var n = g === t;
                } else var n = true;
              }
            }
          } else {
            let _ = { instancePath: s + "/cost", schemaPath: "#/$defs/Cost/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [_] : e.push(_), t++;
          }
          var r = T === t;
          if (w = w || r, r) {
            var d = {};
            d.amount = true, d.currency = true, d._meta = true;
          }
          let b = t;
          if (k !== null) {
            let _ = { instancePath: s + "/cost", schemaPath: "#/properties/cost/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
            e === null ? e = [_] : e.push(_), t++;
          }
          var r = b === t;
          if (w = w || r, w) t = u, e !== null && (u ? e.length = u : e = null);
          else {
            let _ = { instancePath: s + "/cost", schemaPath: "#/properties/cost/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            return e === null ? e = [_] : e.push(_), t++, ge.errors = e, false;
          }
          var i = y === t;
        } else var i = true;
        if (i) if (a._meta !== void 0) {
          let k = a._meta, y = t;
          if (!(k && typeof k == "object" && !Array.isArray(k)) && k !== null) return ge.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Ri.properties._meta.type }, message: "must be object,null" }], false;
          var i = y === t;
        } else var i = true;
      }
    }
  } else return ge.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return ge.errors = e, t === 0;
}
H(ge, "ye"), ge.evaluated = { props: { used: true, size: true, cost: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var As = { description: `Fire-and-forget information for the user.

Notices are live events rather than session history. Agents must not rely on
a notice being received, displayed, or seen by the user.
No Client capability is required, and unsupported Clients may ignore notices.

See RFD: [Session Notices](https://agentclientprotocol.com/rfds/session-notices)`, type: "object", properties: { severity: { description: "Presentation severity hint.", allOf: [{ $ref: "#/$defs/NoticeSeverity" }] }, title: { description: "Required non-empty plain-text title that can stand alone.", type: "string", minLength: 1 }, description: { description: "Optional plain-text detail or guidance.\n\nOmitted and `null` are equivalent and mean no description was supplied.", type: ["string", "null"], "x-deserialize-default-on-error": true }, _meta: { description: "Metadata scoped to this notice.\n\nOmitted and `null` are equivalent and mean no metadata was supplied.", type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["severity", "title"] };
var Wi = qs().default;
function Ae(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Ae.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let d;
    if (a.severity === void 0 && (d = "severity") || a.title === void 0 && (d = "title")) return Ae.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], false;
    if (a.severity !== void 0) {
      let r = a.severity, P = t, c = t, f = false, k = t;
      if (typeof r != "string") {
        let b = { instancePath: s + "/severity", schemaPath: "#/$defs/NoticeSeverity/anyOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [b] : e.push(b), t++;
      }
      if (r !== "info") {
        let b = { instancePath: s + "/severity", schemaPath: "#/$defs/NoticeSeverity/anyOf/0/const", keyword: "const", params: { allowedValue: "info" }, message: "must be equal to constant" };
        e === null ? e = [b] : e.push(b), t++;
      }
      var i = k === t;
      f = f || i;
      let y = t;
      if (typeof r != "string") {
        let b = { instancePath: s + "/severity", schemaPath: "#/$defs/NoticeSeverity/anyOf/1/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [b] : e.push(b), t++;
      }
      if (r !== "warning") {
        let b = { instancePath: s + "/severity", schemaPath: "#/$defs/NoticeSeverity/anyOf/1/const", keyword: "const", params: { allowedValue: "warning" }, message: "must be equal to constant" };
        e === null ? e = [b] : e.push(b), t++;
      }
      var i = y === t;
      f = f || i;
      let u = t;
      if (typeof r != "string") {
        let b = { instancePath: s + "/severity", schemaPath: "#/$defs/NoticeSeverity/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [b] : e.push(b), t++;
      }
      if (r !== "error") {
        let b = { instancePath: s + "/severity", schemaPath: "#/$defs/NoticeSeverity/anyOf/2/const", keyword: "const", params: { allowedValue: "error" }, message: "must be equal to constant" };
        e === null ? e = [b] : e.push(b), t++;
      }
      var i = u === t;
      f = f || i;
      let w = t;
      if (typeof r != "string") {
        let b = { instancePath: s + "/severity", schemaPath: "#/$defs/NoticeSeverity/anyOf/3/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [b] : e.push(b), t++;
      }
      var i = w === t;
      if (f = f || i, f) t = c, e !== null && (c ? e.length = c : e = null);
      else {
        let b = { instancePath: s + "/severity", schemaPath: "#/$defs/NoticeSeverity/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
        return e === null ? e = [b] : e.push(b), t++, Ae.errors = e, false;
      }
      var n = P === t;
    } else var n = true;
    if (n) {
      if (a.title !== void 0) {
        let P = a.title, c = t;
        if (t === c) if (typeof P == "string") {
          if (Wi(P) < 1) return Ae.errors = [{ instancePath: s + "/title", schemaPath: "#/properties/title/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }], false;
        } else return Ae.errors = [{ instancePath: s + "/title", schemaPath: "#/properties/title/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
        var n = c === t;
      } else var n = true;
      if (n) {
        if (a.description !== void 0) {
          let c = a.description, f = t;
          if (typeof c != "string" && c !== null) return Ae.errors = [{ instancePath: s + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: As.properties.description.type }, message: "must be string,null" }], false;
          var n = f === t;
        } else var n = true;
        if (n) if (a._meta !== void 0) {
          let c = a._meta, f = t;
          if (!(c && typeof c == "object" && !Array.isArray(c)) && c !== null) return Ae.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: As.properties._meta.type }, message: "must be object,null" }], false;
          var n = f === t;
        } else var n = true;
      }
    }
  } else return Ae.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Ae.errors = e, t === 0;
}
H(Ae, "_e"), Ae.evaluated = { props: { severity: true, title: true, description: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var rs = { description: "A context compaction upsert. The first notification fixes the compaction's\ntimeline position. Later updates with the same ID patch that entity in place.\n\n`summary`, `error`, and `_meta` have patch semantics: omission leaves the\nstored value unchanged, `null` clears it, and a concrete value replaces it.\n`summary: []` also clears the summary. A concrete `_meta` object patches the\nstored metadata by top-level key instead of replacing it.", type: "object", properties: { compactionId: { description: "The Agent-owned ID of this compaction, unique within the session.", allOf: [{ $ref: "#/$defs/CompactionId" }] }, status: { description: "Current lifecycle status.", allOf: [{ $ref: "#/$defs/CompactionStatus" }] }, summary: { description: "Complete replacement user-displayable summary content for the compaction.", type: ["array", "null"], items: { $ref: "#/$defs/ContentBlock" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, error: { description: "Human-readable error details for the compaction.", type: ["string", "null"], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted leaves the stored metadata unchanged; \`null\`
clears it. An object patches the stored metadata by top-level key: keys it omits are
unchanged, a key set to \`null\` is removed, and any other value replaces that key's
stored value without merging nested objects. Beyond this patch rule, implementations
MUST NOT make assumptions about values at these keys.

See protocol docs: [Metadata Patches](https://agentclientprotocol.com/protocol/v2/draft/extensibility#metadata-patches)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["compactionId", "status"] };
function Oe(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Oe.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let r;
    if (a.compactionId === void 0 && (r = "compactionId") || a.status === void 0 && (r = "status")) return Oe.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: r }, message: "must have required property '" + r + "'" }], false;
    if (a.compactionId !== void 0) {
      let P = t;
      if (typeof a.compactionId != "string") return Oe.errors = [{ instancePath: s + "/compactionId", schemaPath: "#/$defs/CompactionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = P === t;
    } else var i = true;
    if (i) {
      if (a.status !== void 0) {
        let c = a.status, f = t, k = t, y = false, u = t;
        if (typeof c != "string") {
          let A = { instancePath: s + "/status", schemaPath: "#/$defs/CompactionStatus/anyOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [A] : e.push(A), t++;
        }
        if (c !== "in_progress") {
          let A = { instancePath: s + "/status", schemaPath: "#/$defs/CompactionStatus/anyOf/0/const", keyword: "const", params: { allowedValue: "in_progress" }, message: "must be equal to constant" };
          e === null ? e = [A] : e.push(A), t++;
        }
        var n = u === t;
        y = y || n;
        let w = t;
        if (typeof c != "string") {
          let A = { instancePath: s + "/status", schemaPath: "#/$defs/CompactionStatus/anyOf/1/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [A] : e.push(A), t++;
        }
        if (c !== "completed") {
          let A = { instancePath: s + "/status", schemaPath: "#/$defs/CompactionStatus/anyOf/1/const", keyword: "const", params: { allowedValue: "completed" }, message: "must be equal to constant" };
          e === null ? e = [A] : e.push(A), t++;
        }
        var n = w === t;
        y = y || n;
        let T = t;
        if (typeof c != "string") {
          let A = { instancePath: s + "/status", schemaPath: "#/$defs/CompactionStatus/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [A] : e.push(A), t++;
        }
        if (c !== "failed") {
          let A = { instancePath: s + "/status", schemaPath: "#/$defs/CompactionStatus/anyOf/2/const", keyword: "const", params: { allowedValue: "failed" }, message: "must be equal to constant" };
          e === null ? e = [A] : e.push(A), t++;
        }
        var n = T === t;
        y = y || n;
        let b = t;
        if (typeof c != "string") {
          let A = { instancePath: s + "/status", schemaPath: "#/$defs/CompactionStatus/anyOf/3/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [A] : e.push(A), t++;
        }
        if (c !== "cancelled") {
          let A = { instancePath: s + "/status", schemaPath: "#/$defs/CompactionStatus/anyOf/3/const", keyword: "const", params: { allowedValue: "cancelled" }, message: "must be equal to constant" };
          e === null ? e = [A] : e.push(A), t++;
        }
        var n = b === t;
        y = y || n;
        let D = t;
        if (typeof c != "string") {
          let A = { instancePath: s + "/status", schemaPath: "#/$defs/CompactionStatus/anyOf/4/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [A] : e.push(A), t++;
        }
        var n = D === t;
        if (y = y || n, y) t = k, e !== null && (k ? e.length = k : e = null);
        else {
          let A = { instancePath: s + "/status", schemaPath: "#/$defs/CompactionStatus/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
          return e === null ? e = [A] : e.push(A), t++, Oe.errors = e, false;
        }
        var i = f === t;
      } else var i = true;
      if (i) {
        if (a.summary !== void 0) {
          let f = a.summary, k = t;
          if (!Array.isArray(f) && f !== null) return Oe.errors = [{ instancePath: s + "/summary", schemaPath: "#/properties/summary/type", keyword: "type", params: { type: rs.properties.summary.type }, message: "must be array,null" }], false;
          if (t === k && Array.isArray(f)) {
            var d = true;
            let u = f.length;
            for (let w = 0; w < u; w++) {
              let T = t;
              Z(f[w], { instancePath: s + "/summary/" + w, parentData: f, parentDataProperty: w, rootData: $, dynamicAnchors: U }) || (e = e === null ? Z.errors : e.concat(Z.errors), t = e.length);
              var d = T === t;
              if (!d) break;
            }
          }
          var i = k === t;
        } else var i = true;
        if (i) {
          if (a.error !== void 0) {
            let k = a.error, y = t;
            if (typeof k != "string" && k !== null) return Oe.errors = [{ instancePath: s + "/error", schemaPath: "#/properties/error/type", keyword: "type", params: { type: rs.properties.error.type }, message: "must be string,null" }], false;
            var i = y === t;
          } else var i = true;
          if (i) if (a._meta !== void 0) {
            let k = a._meta, y = t;
            if (!(k && typeof k == "object" && !Array.isArray(k)) && k !== null) return Oe.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: rs.properties._meta.type }, message: "must be object,null" }], false;
            var i = y === t;
          } else var i = true;
        }
      }
    }
  } else return Oe.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Oe.errors = e, t === 0;
}
H(Oe, "we"), Oe.evaluated = { props: { compactionId: true, status: true, summary: true, error: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Ki = { description: `A content block appended to a compaction's summary. A first-seen ID creates
an in-progress compaction. Chunks append in receive order.`, type: "object", properties: { compactionId: { description: "ID of the compaction whose summary receives this content.", allOf: [{ $ref: "#/$defs/CompactionId" }] }, content: { description: "One content block to append.", allOf: [{ $ref: "#/$defs/ContentBlock" }] }, _meta: { description: "Metadata scoped to this chunk. Omission and `null` both mean absent.", type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["compactionId", "content"] };
function st(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = st.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.compactionId === void 0 && (n = "compactionId") || a.content === void 0 && (n = "content")) return st.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.compactionId !== void 0) {
      let d = t;
      if (typeof a.compactionId != "string") return st.errors = [{ instancePath: s + "/compactionId", schemaPath: "#/$defs/CompactionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) {
      if (a.content !== void 0) {
        let r = t;
        Z(a.content, { instancePath: s + "/content", parentData: a, parentDataProperty: "content", rootData: $, dynamicAnchors: U }) || (e = e === null ? Z.errors : e.concat(Z.errors), t = e.length);
        var i = r === t;
      } else var i = true;
      if (i) if (a._meta !== void 0) {
        let r = a._meta, P = t;
        if (!(r && typeof r == "object" && !Array.isArray(r)) && r !== null) return st.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Ki.properties._meta.type }, message: "must be object,null" }], false;
        var i = P === t;
      } else var i = true;
    }
  } else return st.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return st.errors = e, t === 0;
}
H(st, "Xe"), st.evaluated = { props: { compactionId: true, content: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var is = { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Notification that the enclosing parent session created and owns a child session.

Later updates modify the existing association's metadata, not its ownership.

Sent on the immediate parent session. The first update for an unknown
[\`SubagentUpdate::session_id\`] announces the child and MUST be sent
before any live request or notification bearing the child's session ID,
including messages naming it as sender or recipient. Child events are
delivered automatically; no separate child load, resume, or subscription is needed.
Understanding this update, registering child sessions, and applying their
operation restrictions are baseline v2 requirements; no Client capability
is required.

Only [\`SubagentUpdate::session_id\`] is required. Other fields have
patch semantics: omitted fields leave the stored value unchanged, \`null\`
clears or unsets the value, and concrete values replace it. A concrete
\`_meta\` object instead patches the stored metadata by top-level key. For
\`state\`, \`null\` removes the current state report and leaves activity
unconfirmed; it does not report idle or cancellation. A child whose capabilities are
unset permits no Client-initiated session mutations.

The title and description provide the parent's display metadata for the
child. Agents SHOULD mirror known child state changes in the parent's
[\`SubagentUpdate::state\`] using the same [\`StateUpdate\`] snapshot as the
ordinary \`state_update\` notification on the child session. This reports
child state, not a separate parent-owned lifecycle. Consumers should
treat duplicate reports idempotently.
Completing or cancelling work does not end the association: the parent may
message the same child again. Individual messages and their outcomes do not
change this association.`, type: "object", properties: { sessionId: { description: "The opaque session ID identifying the child in all ACP messages.", allOf: [{ $ref: "#/$defs/SessionId" }] }, title: { description: `The parent's human-readable display title for this child. It need not be unique.

Optional and nullable. Omitted means unchanged; \`null\` clears it. If no
title is set, the Client chooses a fallback presentation.`, type: ["string", "null"], "x-deserialize-default-on-error": true }, description: { description: `The parent's human-readable description of the child's role or purpose.

Optional and nullable. Omitted means unchanged; \`null\` clears it. This is
current display metadata, not the history of instructions sent to the child.`, type: ["string", "null"], "x-deserialize-default-on-error": true }, capabilities: { description: `Client-initiated session mutations permitted for this subagent session.

Read-only operations retain their normal protocol semantics and
capability requirements.`, anyOf: [{ $ref: "#/$defs/SubagentSessionCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, state: { description: "The child's current foreground state, mirrored onto its parent association.\n\nOptional and nullable. Omitted means unchanged; `null` removes the\ncurrent report and leaves activity unconfirmed (not idle or cancelled).\nA concrete [`StateUpdate`] replaces the entire previous snapshot.", anyOf: [{ $ref: "#/$defs/StateUpdate" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted leaves the stored metadata unchanged; \`null\`
clears it. An object patches the stored metadata by top-level key: keys it omits are
unchanged, a key set to \`null\` is removed, and any other value replaces that key's
stored value without merging nested objects. Beyond this patch rule, implementations
MUST NOT make assumptions about values at these keys.

See protocol docs: [Metadata Patches](https://agentclientprotocol.com/protocol/v2/draft/extensibility#metadata-patches)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["sessionId"] };
var Gi = { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

Client-initiated session mutations permitted for a specific subagent session.

A mutation requires an explicit per-child capability; support for the method
on ordinary sessions does not grant support on a child.`, type: "object", properties: { cancel: { description: "Permits the client to cancel this child's current work without ending\nthe session. Omitted or `null` means unsupported; an object (including\n`{}`) means supported.", anyOf: [{ $ref: "#/$defs/SessionCancelCapabilities" }, { type: "null" }], "x-deserialize-default-on-error": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
var Ji = { description: "**UNSTABLE**\n\nThis capability is not part of the spec yet, and may be removed or changed at any point.\n\nCapability to cancel work in a subagent session without ending that session.\n\nSupplying `{}` advertises support; an omitted or `null` `cancel` does not.", type: "object", properties: { _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } } };
function Gt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Gt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.cancel !== void 0) {
      let r = a.cancel, P = t, c = t, f = false, k = t;
      if (t === t) if (r && typeof r == "object" && !Array.isArray(r)) {
        if (r._meta !== void 0) {
          let w = r._meta;
          if (!(w && typeof w == "object" && !Array.isArray(w)) && w !== null) {
            let T = { instancePath: s + "/cancel/_meta", schemaPath: "#/$defs/SessionCancelCapabilities/properties/_meta/type", keyword: "type", params: { type: Ji.properties._meta.type }, message: "must be object,null" };
            e === null ? e = [T] : e.push(T), t++;
          }
        }
      } else {
        let w = { instancePath: s + "/cancel", schemaPath: "#/$defs/SessionCancelCapabilities/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        e === null ? e = [w] : e.push(w), t++;
      }
      var n = k === t;
      if (f = f || n, n) {
        var i = {};
        i._meta = true;
      }
      let y = t;
      if (r !== null) {
        let w = { instancePath: s + "/cancel", schemaPath: "#/properties/cancel/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
        e === null ? e = [w] : e.push(w), t++;
      }
      var n = y === t;
      if (f = f || n, f) t = c, e !== null && (c ? e.length = c : e = null);
      else {
        let w = { instancePath: s + "/cancel", schemaPath: "#/properties/cancel/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
        return e === null ? e = [w] : e.push(w), t++, Gt.errors = e, false;
      }
      var d = P === t;
    } else var d = true;
    if (d) if (a._meta !== void 0) {
      let r = a._meta, P = t;
      if (!(r && typeof r == "object" && !Array.isArray(r)) && r !== null) return Gt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Gi.properties._meta.type }, message: "must be object,null" }], false;
      var d = P === t;
    } else var d = true;
  } else return Gt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Gt.errors = e, t === 0;
}
H(Gt, "Lt"), Gt.evaluated = { props: { cancel: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function ve(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ve.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let P;
    if (a.sessionId === void 0 && (P = "sessionId")) return ve.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: P }, message: "must have required property '" + P + "'" }], false;
    if (a.sessionId !== void 0) {
      let c = t;
      if (typeof a.sessionId != "string") return ve.errors = [{ instancePath: s + "/sessionId", schemaPath: "#/$defs/SessionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = c === t;
    } else var i = true;
    if (i) {
      if (a.title !== void 0) {
        let f = a.title, k = t;
        if (typeof f != "string" && f !== null) return ve.errors = [{ instancePath: s + "/title", schemaPath: "#/properties/title/type", keyword: "type", params: { type: is.properties.title.type }, message: "must be string,null" }], false;
        var i = k === t;
      } else var i = true;
      if (i) {
        if (a.description !== void 0) {
          let k = a.description, y = t;
          if (typeof k != "string" && k !== null) return ve.errors = [{ instancePath: s + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: is.properties.description.type }, message: "must be string,null" }], false;
          var i = y === t;
        } else var i = true;
        if (i) {
          if (a.capabilities !== void 0) {
            let y = a.capabilities, u = t, w = t, T = false, b = t;
            Gt(y, { instancePath: s + "/capabilities", parentData: a, parentDataProperty: "capabilities", rootData: $, dynamicAnchors: U }) || (e = e === null ? Gt.errors : e.concat(Gt.errors), t = e.length);
            var d = b === t;
            if (T = T || d, d) {
              var n = {};
              n.cancel = true, n._meta = true;
            }
            let D = t;
            if (y !== null) {
              let A = { instancePath: s + "/capabilities", schemaPath: "#/properties/capabilities/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
              e === null ? e = [A] : e.push(A), t++;
            }
            var d = D === t;
            if (T = T || d, T) t = w, e !== null && (w ? e.length = w : e = null);
            else {
              let A = { instancePath: s + "/capabilities", schemaPath: "#/properties/capabilities/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
              return e === null ? e = [A] : e.push(A), t++, ve.errors = e, false;
            }
            var i = u === t;
          } else var i = true;
          if (i) {
            if (a.state !== void 0) {
              let u = a.state, w = t, T = t, b = false, D = t;
              xe(u, { instancePath: s + "/state", parentData: a, parentDataProperty: "state", rootData: $, dynamicAnchors: U }) || (e = e === null ? xe.errors : e.concat(xe.errors), t = e.length);
              var r = D === t;
              b = b || r;
              let _ = t;
              if (u !== null) {
                let O = { instancePath: s + "/state", schemaPath: "#/properties/state/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                e === null ? e = [O] : e.push(O), t++;
              }
              var r = _ === t;
              if (b = b || r, b) t = T, e !== null && (T ? e.length = T : e = null);
              else {
                let O = { instancePath: s + "/state", schemaPath: "#/properties/state/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                return e === null ? e = [O] : e.push(O), t++, ve.errors = e, false;
              }
              var i = w === t;
            } else var i = true;
            if (i) if (a._meta !== void 0) {
              let u = a._meta, w = t;
              if (!(u && typeof u == "object" && !Array.isArray(u)) && u !== null) return ve.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: is.properties._meta.type }, message: "must be object,null" }], false;
              var i = w === t;
            } else var i = true;
          }
        }
      }
    }
  } else return ve.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return ve.errors = e, t === 0;
}
H(ve, "he"), ve.evaluated = { props: { sessionId: true, title: true, description: true, capabilities: true, state: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Os = { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

An upsert for an inter-session message.`, type: "object", properties: { messageId: { description: "Identifier of this message within the enclosing session's transcript.", allOf: [{ $ref: "#/$defs/MessageId" }] }, senderSessionId: { description: "Optional sending session identity; omission or `null` retains a known value.", anyOf: [{ $ref: "#/$defs/SessionId" }, { type: "null" }], "x-deserialize-default-on-error": true }, recipientSessionId: { description: "Optional receiving session identity; omission or `null` retains a known value.", anyOf: [{ $ref: "#/$defs/SessionId" }, { type: "null" }], "x-deserialize-default-on-error": true }, content: { description: "Omitted leaves content unchanged; `null` clears it; a concrete array\nreplaces the whole content collection.", type: ["array", "null"], items: { $ref: "#/$defs/ContentBlock" }, "x-deserialize-default-on-error": true, "x-deserialize-skip-invalid-items": true }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Omitted leaves the stored metadata unchanged; \`null\`
clears it. An object patches the stored metadata by top-level key: keys it omits are
unchanged, a key set to \`null\` is removed, and any other value replaces that key's
stored value without merging nested objects. Beyond this patch rule, implementations
MUST NOT make assumptions about values at these keys.

See protocol docs: [Metadata Patches](https://agentclientprotocol.com/protocol/v2/draft/extensibility#metadata-patches)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["messageId"] };
function je(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = je.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let P;
    if (a.messageId === void 0 && (P = "messageId")) return je.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: P }, message: "must have required property '" + P + "'" }], false;
    if (a.messageId !== void 0) {
      let c = t;
      if (typeof a.messageId != "string") return je.errors = [{ instancePath: s + "/messageId", schemaPath: "#/$defs/MessageId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = c === t;
    } else var i = true;
    if (i) {
      if (a.senderSessionId !== void 0) {
        let f = a.senderSessionId, k = t, y = t, u = false, w = t;
        if (typeof f != "string") {
          let D = { instancePath: s + "/senderSessionId", schemaPath: "#/$defs/SessionId/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [D] : e.push(D), t++;
        }
        var n = w === t;
        u = u || n;
        let T = t;
        if (f !== null) {
          let D = { instancePath: s + "/senderSessionId", schemaPath: "#/properties/senderSessionId/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
          e === null ? e = [D] : e.push(D), t++;
        }
        var n = T === t;
        if (u = u || n, u) t = y, e !== null && (y ? e.length = y : e = null);
        else {
          let D = { instancePath: s + "/senderSessionId", schemaPath: "#/properties/senderSessionId/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
          return e === null ? e = [D] : e.push(D), t++, je.errors = e, false;
        }
        var i = k === t;
      } else var i = true;
      if (i) {
        if (a.recipientSessionId !== void 0) {
          let k = a.recipientSessionId, y = t, u = t, w = false, T = t;
          if (typeof k != "string") {
            let _ = { instancePath: s + "/recipientSessionId", schemaPath: "#/$defs/SessionId/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [_] : e.push(_), t++;
          }
          var d = T === t;
          w = w || d;
          let b = t;
          if (k !== null) {
            let _ = { instancePath: s + "/recipientSessionId", schemaPath: "#/properties/recipientSessionId/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
            e === null ? e = [_] : e.push(_), t++;
          }
          var d = b === t;
          if (w = w || d, w) t = u, e !== null && (u ? e.length = u : e = null);
          else {
            let _ = { instancePath: s + "/recipientSessionId", schemaPath: "#/properties/recipientSessionId/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            return e === null ? e = [_] : e.push(_), t++, je.errors = e, false;
          }
          var i = y === t;
        } else var i = true;
        if (i) {
          if (a.content !== void 0) {
            let y = a.content, u = t;
            if (!Array.isArray(y) && y !== null) return je.errors = [{ instancePath: s + "/content", schemaPath: "#/properties/content/type", keyword: "type", params: { type: Os.properties.content.type }, message: "must be array,null" }], false;
            if (t === u && Array.isArray(y)) {
              var r = true;
              let T = y.length;
              for (let b = 0; b < T; b++) {
                let D = t;
                Z(y[b], { instancePath: s + "/content/" + b, parentData: y, parentDataProperty: b, rootData: $, dynamicAnchors: U }) || (e = e === null ? Z.errors : e.concat(Z.errors), t = e.length);
                var r = D === t;
                if (!r) break;
              }
            }
            var i = u === t;
          } else var i = true;
          if (i) if (a._meta !== void 0) {
            let y = a._meta, u = t;
            if (!(y && typeof y == "object" && !Array.isArray(y)) && y !== null) return je.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Os.properties._meta.type }, message: "must be object,null" }], false;
            var i = u === t;
          } else var i = true;
        }
      }
    }
  } else return je.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return je.errors = e, t === 0;
}
H(je, "ke"), je.evaluated = { props: { messageId: true, senderSessionId: true, recipientSessionId: true, content: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Yi = { description: `**UNSTABLE**

This capability is not part of the spec yet, and may be removed or changed at any point.

A streamed content block of an inter-session message.`, type: "object", properties: { messageId: { description: "Identifier of this message within the enclosing session's transcript.", allOf: [{ $ref: "#/$defs/MessageId" }] }, senderSessionId: { description: "Optional sending session identity; omission or `null` retains a known value.", anyOf: [{ $ref: "#/$defs/SessionId" }, { type: "null" }], "x-deserialize-default-on-error": true }, recipientSessionId: { description: "Optional receiving session identity; omission or `null` retains a known value.", anyOf: [{ $ref: "#/$defs/SessionId" }, { type: "null" }], "x-deserialize-default-on-error": true }, content: { description: "A single content block appended to the message.", allOf: [{ $ref: "#/$defs/ContentBlock" }] }, _meta: { description: "Optional and nullable chunk-scoped metadata; omitted or `null` means none.\n\nImplementations MUST NOT make assumptions about values in `_meta`.", type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["messageId", "content"] };
function Se(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Se.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let r;
    if (a.messageId === void 0 && (r = "messageId") || a.content === void 0 && (r = "content")) return Se.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: r }, message: "must have required property '" + r + "'" }], false;
    if (a.messageId !== void 0) {
      let P = t;
      if (typeof a.messageId != "string") return Se.errors = [{ instancePath: s + "/messageId", schemaPath: "#/$defs/MessageId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = P === t;
    } else var i = true;
    if (i) {
      if (a.senderSessionId !== void 0) {
        let c = a.senderSessionId, f = t, k = t, y = false, u = t;
        if (typeof c != "string") {
          let b = { instancePath: s + "/senderSessionId", schemaPath: "#/$defs/SessionId/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [b] : e.push(b), t++;
        }
        var n = u === t;
        y = y || n;
        let w = t;
        if (c !== null) {
          let b = { instancePath: s + "/senderSessionId", schemaPath: "#/properties/senderSessionId/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
          e === null ? e = [b] : e.push(b), t++;
        }
        var n = w === t;
        if (y = y || n, y) t = k, e !== null && (k ? e.length = k : e = null);
        else {
          let b = { instancePath: s + "/senderSessionId", schemaPath: "#/properties/senderSessionId/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
          return e === null ? e = [b] : e.push(b), t++, Se.errors = e, false;
        }
        var i = f === t;
      } else var i = true;
      if (i) {
        if (a.recipientSessionId !== void 0) {
          let f = a.recipientSessionId, k = t, y = t, u = false, w = t;
          if (typeof f != "string") {
            let D = { instancePath: s + "/recipientSessionId", schemaPath: "#/$defs/SessionId/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [D] : e.push(D), t++;
          }
          var d = w === t;
          u = u || d;
          let T = t;
          if (f !== null) {
            let D = { instancePath: s + "/recipientSessionId", schemaPath: "#/properties/recipientSessionId/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
            e === null ? e = [D] : e.push(D), t++;
          }
          var d = T === t;
          if (u = u || d, u) t = y, e !== null && (y ? e.length = y : e = null);
          else {
            let D = { instancePath: s + "/recipientSessionId", schemaPath: "#/properties/recipientSessionId/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            return e === null ? e = [D] : e.push(D), t++, Se.errors = e, false;
          }
          var i = k === t;
        } else var i = true;
        if (i) {
          if (a.content !== void 0) {
            let k = t;
            Z(a.content, { instancePath: s + "/content", parentData: a, parentDataProperty: "content", rootData: $, dynamicAnchors: U }) || (e = e === null ? Z.errors : e.concat(Z.errors), t = e.length);
            var i = k === t;
          } else var i = true;
          if (i) if (a._meta !== void 0) {
            let k = a._meta, y = t;
            if (!(k && typeof k == "object" && !Array.isArray(k)) && k !== null) return Se.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Yi.properties._meta.type }, message: "must be object,null" }], false;
            var i = y === t;
          } else var i = true;
        }
      }
    }
  } else return Se.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Se.errors = e, t === 0;
}
H(Se, "Ue"), Se.evaluated = { props: { messageId: true, senderSessionId: true, recipientSessionId: true, content: true, _meta: true }, dynamicProps: false, dynamicItems: false };
function Ha(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Ha.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (ae(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? ae.errors : e.concat(ae.errors), t = e.length), t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/0/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "user_message_chunk") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/0/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "user_message_chunk" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = d === t;
  if (n = n || R, R) {
    var r = {};
    r.sessionUpdate = true, r.messageId = true, r.content = true, r._meta = true;
  }
  let P = t;
  if (Le(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Le.errors : e.concat(Le.errors), t = e.length), t === P) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/1/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "user_message") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/1/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "user_message" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = P === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.messageId = true, r.content = true, r._meta = true);
  let c = t;
  if (ae(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? ae.errors : e.concat(ae.errors), t = e.length), t === c) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/2/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/2/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "agent_message_chunk") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/2/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "agent_message_chunk" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = c === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.messageId = true, r.content = true, r._meta = true);
  let f = t;
  if (Be(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Be.errors : e.concat(Be.errors), t = e.length), t === f) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/3/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/3/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "agent_message") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/3/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "agent_message" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/3/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = f === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.messageId = true, r.content = true, r._meta = true);
  let k = t;
  if (ae(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? ae.errors : e.concat(ae.errors), t = e.length), t === k) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/4/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/4/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "agent_thought_chunk") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/4/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "agent_thought_chunk" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/4/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = k === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.messageId = true, r.content = true, r._meta = true);
  let y = t;
  if (Re(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Re.errors : e.concat(Re.errors), t = e.length), t === y) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/5/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/5/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "agent_thought") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/5/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "agent_thought" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/5/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = y === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.messageId = true, r.content = true, r._meta = true);
  let u = t;
  if (!xe(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U })) e = e === null ? xe.errors : e.concat(xe.errors), t = e.length;
  else var w = xe.evaluated.props;
  if (t === u) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/6/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (w !== true && (w = w || {}, w.sessionUpdate = true), a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/6/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "state_update") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/6/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "state_update" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/6/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = u === t;
  n = n || R, R && r !== true && w !== void 0 && (w === true ? r = true : (r = r || {}, Object.assign(r, w)));
  let T = t;
  if (Xe(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Xe.errors : e.concat(Xe.errors), t = e.length), t === T) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/7/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/7/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "tool_call_content_chunk") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/7/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "tool_call_content_chunk" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/7/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = T === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.toolCallId = true, r.content = true, r._meta = true);
  let b = t;
  if (ne(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? ne.errors : e.concat(ne.errors), t = e.length), t === b) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/8/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/8/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "tool_call_update") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/8/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "tool_call_update" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/8/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = b === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.toolCallId = true, r.name = true, r.title = true, r.kind = true, r.status = true, r.content = true, r.locations = true, r.rawInput = true, r.rawOutput = true, r._meta = true);
  let D = t;
  if (fe(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? fe.errors : e.concat(fe.errors), t = e.length), t === D) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/9/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/9/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "terminal_update") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/9/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "terminal_update" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/9/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = D === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.terminalId = true, r.command = true, r.cwd = true, r.output = true, r.exitStatus = true, r._meta = true);
  let _ = t;
  if (Fe(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Fe.errors : e.concat(Fe.errors), t = e.length), t === _) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/10/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/10/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "terminal_output_chunk") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/10/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "terminal_output_chunk" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/10/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = _ === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.terminalId = true, r.data = true, r._meta = true);
  let A = t;
  if (ct(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? ct.errors : e.concat(ct.errors), t = e.length), t === A) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/11/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/11/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "plan_update") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/11/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "plan_update" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/11/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = A === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.plan = true, r._meta = true);
  let O = t;
  if (et(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? et.errors : e.concat(et.errors), t = e.length), t === O) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/12/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/12/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "plan_removed") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/12/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "plan_removed" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/12/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = O === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.planId = true, r._meta = true);
  let g = t;
  if (tt(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? tt.errors : e.concat(tt.errors), t = e.length), t === g) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/13/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/13/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "available_commands_update") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/13/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "available_commands_update" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/13/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = g === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.availableCommands = true, r._meta = true);
  let v = t;
  if (at(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? at.errors : e.concat(at.errors), t = e.length), t === v) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/14/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/14/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "config_option_update") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/14/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "config_option_update" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/14/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = v === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.configOptions = true, r._meta = true);
  let h = t;
  if (t === t) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.title !== void 0) {
      let p = a.title, l = t;
      if (typeof p != "string" && p !== null) {
        let La = { instancePath: s + "/title", schemaPath: "#/$defs/SessionInfoUpdate/properties/title/type", keyword: "type", params: { type: Ta.properties.title.type }, message: "must be string,null" };
        e === null ? e = [La] : e.push(La), t++;
      }
      var j = l === t;
    } else var j = true;
    if (j) {
      if (a.updatedAt !== void 0) {
        let l = a.updatedAt, m = t;
        if (typeof l != "string" && l !== null) {
          let ft = { instancePath: s + "/updatedAt", schemaPath: "#/$defs/SessionInfoUpdate/properties/updatedAt/type", keyword: "type", params: { type: Ta.properties.updatedAt.type }, message: "must be string,null" };
          e === null ? e = [ft] : e.push(ft), t++;
        }
        var j = m === t;
      } else var j = true;
      if (j) if (a._meta !== void 0) {
        let l = a._meta, m = t;
        if (!(l && typeof l == "object" && !Array.isArray(l)) && l !== null) {
          let ft = { instancePath: s + "/_meta", schemaPath: "#/$defs/SessionInfoUpdate/properties/_meta/type", keyword: "type", params: { type: Ta.properties._meta.type }, message: "must be object,null" };
          e === null ? e = [ft] : e.push(ft), t++;
        }
        var j = m === t;
      } else var j = true;
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/$defs/SessionInfoUpdate/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  if (t === h) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/15/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/15/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "session_info_update") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/15/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "session_info_update" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/15/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = h === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.title = true, r.updatedAt = true, r._meta = true);
  let q = t;
  if (ge(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? ge.errors : e.concat(ge.errors), t = e.length), t === q) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/16/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/16/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "usage_update") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/16/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "usage_update" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/16/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = q === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.used = true, r.size = true, r.cost = true, r._meta = true);
  let I = t;
  if (Ae(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Ae.errors : e.concat(Ae.errors), t = e.length), t === I) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/17/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/17/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "notice") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/17/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "notice" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/17/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = I === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.severity = true, r.title = true, r.description = true, r._meta = true);
  let x = t;
  if (Oe(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Oe.errors : e.concat(Oe.errors), t = e.length), t === x) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/18/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/18/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "compaction_update") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/18/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "compaction_update" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/18/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = x === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.compactionId = true, r.status = true, r.summary = true, r.error = true, r._meta = true);
  let M = t;
  if (st(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? st.errors : e.concat(st.errors), t = e.length), t === M) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/19/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/19/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "compaction_summary_chunk") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/19/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "compaction_summary_chunk" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/19/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = M === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.compactionId = true, r.content = true, r._meta = true);
  let V = t;
  if (ve(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? ve.errors : e.concat(ve.errors), t = e.length), t === V) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/20/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/20/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "subagent_update") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/20/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "subagent_update" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/20/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = V === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.sessionId = true, r.title = true, r.description = true, r.capabilities = true, r.state = true, r._meta = true);
  let z = t;
  if (je(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? je.errors : e.concat(je.errors), t = e.length), t === z) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/21/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/21/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "session_message") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/21/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "session_message" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/21/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = z === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.messageId = true, r.senderSessionId = true, r.recipientSessionId = true, r.content = true, r._meta = true);
  let N = t;
  if (Se(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Se.errors : e.concat(Se.errors), t = e.length), t === N) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/22/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/22/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "session_message_chunk") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/22/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "session_message_chunk" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/22/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = N === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.messageId = true, r.senderSessionId = true, r.recipientSessionId = true, r.content = true, r._meta = true);
  let G = t, L = t, K = t, B = t, W = false, ut = t;
  if (t === ut) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "user_message_chunk") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = ut === t;
  if (W = W || F, F) {
    var E = {};
    E.sessionUpdate = true;
  }
  let Nt = t;
  if (t === Nt) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "user_message") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Nt === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let re = t;
  if (t === re) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "agent_message_chunk") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = re === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Y = t;
  if (t === Y) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "agent_message") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Y === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let me = t;
  if (t === me) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "agent_thought_chunk") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = me === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let _e = t;
  if (t === _e) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "agent_thought") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = _e === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let J = t;
  if (t === J) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "state_update") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = J === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let ie = t;
  if (t === ie) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "tool_call_content_chunk") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = ie === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let X = t;
  if (t === X) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "tool_call_update") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = X === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Pe = t;
  if (t === Pe) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "terminal_update") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Pe === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let ht = t;
  if (t === ht) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "terminal_output_chunk") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = ht === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Ce = t;
  if (t === Ce) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "plan_update") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Ce === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Da = t;
  if (t === Da) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "available_commands_update") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Da === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Ua = t;
  if (t === Ua) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "config_option_update") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Ua === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let $a = t;
  if (t === $a) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "session_info_update") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = $a === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let xa = t;
  if (t === xa) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "plan_removed") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = xa === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Sa = t;
  if (t === Sa) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "usage_update") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Sa === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Ca = t;
  if (t === Ca) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "notice") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Ca === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Ma = t;
  if (t === Ma) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "compaction_update") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Ma === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Na = t;
  if (t === Na) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "compaction_summary_chunk") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Na === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let za = t;
  if (t === za) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "subagent_update") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = za === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Ea = t;
  if (t === Ea) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "session_message") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Ea === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Va = t;
  if (t === Va) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "session_message_chunk") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Va === t;
  if (W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true), W) t = B, e !== null && (B ? e.length = B : e = null);
  else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var ts = K === t;
  if (ts) {
    let p = { instancePath: s, schemaPath: "#/anyOf/23/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [p] : e.push(p), t++;
  } else t = L, e !== null && (L ? e.length = L : e = null);
  if (t === G) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/23/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0 && typeof a.sessionUpdate != "string") {
      let l = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/23/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
      e === null ? e = [l] : e.push(l), t++;
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/23/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = G === t;
  if (n = n || R, R && r !== true && (r = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let p = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [p] : e.push(p), t++, Ha.errors = e, false;
  }
  return Ha.errors = e, o.props = r, t === 0;
}
H(Ha, "Fs"), Ha.evaluated = { dynamicProps: true, dynamicItems: false };
var Zi = oa;
var Qi = { description: `Notification containing a session update from the agent.

Agents can send session updates at any point while the session exists.

See protocol docs: [Agent Reports Output](https://agentclientprotocol.com/protocol/v2/draft/prompt-lifecycle#3-agent-reports-output)`, type: "object", properties: { sessionId: { description: "The ID of the session this update pertains to.", allOf: [{ $ref: "#/$defs/SessionId" }] }, update: { description: "The actual update content.", allOf: [{ $ref: "#/$defs/SessionUpdate" }] }, _meta: { description: `The _meta property is reserved by ACP to allow clients and agents to attach additional
metadata to their interactions. Implementations MUST NOT make assumptions about values at
these keys.

See protocol docs: [Extensibility](https://agentclientprotocol.com/protocol/v2/draft/extensibility)`, type: ["object", "null"], "x-deserialize-default-on-error": true, additionalProperties: true } }, required: ["sessionId", "update"], "x-side": "client", "x-method": "session/update" };
function ba(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = ba.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (ae(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? ae.errors : e.concat(ae.errors), t = e.length), t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/0/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "user_message_chunk") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/0/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "user_message_chunk" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = d === t;
  if (n = n || R, R) {
    var r = {};
    r.sessionUpdate = true, r.messageId = true, r.content = true, r._meta = true;
  }
  let P = t;
  if (Le(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Le.errors : e.concat(Le.errors), t = e.length), t === P) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/1/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "user_message") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/1/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "user_message" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = P === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.messageId = true, r.content = true, r._meta = true);
  let c = t;
  if (ae(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? ae.errors : e.concat(ae.errors), t = e.length), t === c) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/2/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/2/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "agent_message_chunk") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/2/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "agent_message_chunk" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = c === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.messageId = true, r.content = true, r._meta = true);
  let f = t;
  if (Be(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Be.errors : e.concat(Be.errors), t = e.length), t === f) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/3/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/3/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "agent_message") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/3/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "agent_message" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/3/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = f === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.messageId = true, r.content = true, r._meta = true);
  let k = t;
  if (ae(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? ae.errors : e.concat(ae.errors), t = e.length), t === k) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/4/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/4/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "agent_thought_chunk") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/4/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "agent_thought_chunk" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/4/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = k === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.messageId = true, r.content = true, r._meta = true);
  let y = t;
  if (Re(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Re.errors : e.concat(Re.errors), t = e.length), t === y) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/5/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/5/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "agent_thought") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/5/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "agent_thought" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/5/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = y === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.messageId = true, r.content = true, r._meta = true);
  let u = t;
  if (!xe(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U })) e = e === null ? xe.errors : e.concat(xe.errors), t = e.length;
  else var w = xe.evaluated.props;
  if (t === u) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/6/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (w !== true && (w = w || {}, w.sessionUpdate = true), a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/6/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "state_update") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/6/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "state_update" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/6/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = u === t;
  n = n || R, R && r !== true && w !== void 0 && (w === true ? r = true : (r = r || {}, Object.assign(r, w)));
  let T = t;
  if (Xe(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Xe.errors : e.concat(Xe.errors), t = e.length), t === T) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/7/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/7/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "tool_call_content_chunk") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/7/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "tool_call_content_chunk" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/7/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = T === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.toolCallId = true, r.content = true, r._meta = true);
  let b = t;
  if (ne(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? ne.errors : e.concat(ne.errors), t = e.length), t === b) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/8/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/8/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "tool_call_update") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/8/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "tool_call_update" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/8/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = b === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.toolCallId = true, r.name = true, r.title = true, r.kind = true, r.status = true, r.content = true, r.locations = true, r.rawInput = true, r.rawOutput = true, r._meta = true);
  let D = t;
  if (fe(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? fe.errors : e.concat(fe.errors), t = e.length), t === D) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/9/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/9/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "terminal_update") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/9/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "terminal_update" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/9/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = D === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.terminalId = true, r.command = true, r.cwd = true, r.output = true, r.exitStatus = true, r._meta = true);
  let _ = t;
  if (Fe(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Fe.errors : e.concat(Fe.errors), t = e.length), t === _) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/10/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/10/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "terminal_output_chunk") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/10/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "terminal_output_chunk" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/10/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = _ === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.terminalId = true, r.data = true, r._meta = true);
  let A = t;
  if (ct(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? ct.errors : e.concat(ct.errors), t = e.length), t === A) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/11/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/11/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "plan_update") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/11/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "plan_update" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/11/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = A === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.plan = true, r._meta = true);
  let O = t;
  if (et(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? et.errors : e.concat(et.errors), t = e.length), t === O) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/12/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/12/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "plan_removed") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/12/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "plan_removed" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/12/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = O === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.planId = true, r._meta = true);
  let g = t;
  if (tt(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? tt.errors : e.concat(tt.errors), t = e.length), t === g) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/13/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/13/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "available_commands_update") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/13/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "available_commands_update" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/13/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = g === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.availableCommands = true, r._meta = true);
  let v = t;
  if (at(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? at.errors : e.concat(at.errors), t = e.length), t === v) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/14/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/14/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "config_option_update") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/14/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "config_option_update" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/14/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = v === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.configOptions = true, r._meta = true);
  let h = t;
  if (t === t) if (a && typeof a == "object" && !Array.isArray(a)) {
    if (a.title !== void 0) {
      let p = a.title, l = t;
      if (typeof p != "string" && p !== null) {
        let La = { instancePath: s + "/title", schemaPath: "#/$defs/SessionInfoUpdate/properties/title/type", keyword: "type", params: { type: Ta.properties.title.type }, message: "must be string,null" };
        e === null ? e = [La] : e.push(La), t++;
      }
      var j = l === t;
    } else var j = true;
    if (j) {
      if (a.updatedAt !== void 0) {
        let l = a.updatedAt, m = t;
        if (typeof l != "string" && l !== null) {
          let ft = { instancePath: s + "/updatedAt", schemaPath: "#/$defs/SessionInfoUpdate/properties/updatedAt/type", keyword: "type", params: { type: Ta.properties.updatedAt.type }, message: "must be string,null" };
          e === null ? e = [ft] : e.push(ft), t++;
        }
        var j = m === t;
      } else var j = true;
      if (j) if (a._meta !== void 0) {
        let l = a._meta, m = t;
        if (!(l && typeof l == "object" && !Array.isArray(l)) && l !== null) {
          let ft = { instancePath: s + "/_meta", schemaPath: "#/$defs/SessionInfoUpdate/properties/_meta/type", keyword: "type", params: { type: Ta.properties._meta.type }, message: "must be object,null" };
          e === null ? e = [ft] : e.push(ft), t++;
        }
        var j = m === t;
      } else var j = true;
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/$defs/SessionInfoUpdate/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  if (t === h) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/15/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/15/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "session_info_update") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/15/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "session_info_update" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/15/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = h === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.title = true, r.updatedAt = true, r._meta = true);
  let q = t;
  if (ge(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? ge.errors : e.concat(ge.errors), t = e.length), t === q) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/16/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/16/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "usage_update") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/16/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "usage_update" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/16/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = q === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.used = true, r.size = true, r.cost = true, r._meta = true);
  let I = t;
  if (Ae(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Ae.errors : e.concat(Ae.errors), t = e.length), t === I) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/17/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/17/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "notice") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/17/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "notice" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/17/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = I === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.severity = true, r.title = true, r.description = true, r._meta = true);
  let x = t;
  if (Oe(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Oe.errors : e.concat(Oe.errors), t = e.length), t === x) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/18/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/18/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "compaction_update") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/18/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "compaction_update" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/18/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = x === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.compactionId = true, r.status = true, r.summary = true, r.error = true, r._meta = true);
  let M = t;
  if (st(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? st.errors : e.concat(st.errors), t = e.length), t === M) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/19/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/19/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "compaction_summary_chunk") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/19/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "compaction_summary_chunk" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/19/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = M === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.compactionId = true, r.content = true, r._meta = true);
  let V = t;
  if (ve(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? ve.errors : e.concat(ve.errors), t = e.length), t === V) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/20/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/20/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "subagent_update") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/20/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "subagent_update" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/20/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = V === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.sessionId = true, r.title = true, r.description = true, r.capabilities = true, r.state = true, r._meta = true);
  let z = t;
  if (je(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? je.errors : e.concat(je.errors), t = e.length), t === z) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/21/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/21/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "session_message") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/21/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "session_message" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/21/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = z === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.messageId = true, r.senderSessionId = true, r.recipientSessionId = true, r.content = true, r._meta = true);
  let N = t;
  if (Se(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Se.errors : e.concat(Se.errors), t = e.length), t === N) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/22/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/22/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "session_message_chunk") {
        let m = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/22/properties/sessionUpdate/const", keyword: "const", params: { allowedValue: "session_message_chunk" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/22/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = N === t;
  n = n || R, R && r !== true && (r = r || {}, r.sessionUpdate = true, r.messageId = true, r.senderSessionId = true, r.recipientSessionId = true, r.content = true, r._meta = true);
  let G = t, L = t, K = t, B = t, W = false, ut = t;
  if (t === ut) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "user_message_chunk") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = ut === t;
  if (W = W || F, F) {
    var E = {};
    E.sessionUpdate = true;
  }
  let Nt = t;
  if (t === Nt) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "user_message") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Nt === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let re = t;
  if (t === re) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "agent_message_chunk") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = re === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Y = t;
  if (t === Y) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "agent_message") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Y === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let me = t;
  if (t === me) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "agent_thought_chunk") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = me === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let _e = t;
  if (t === _e) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "agent_thought") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = _e === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let J = t;
  if (t === J) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "state_update") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = J === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let ie = t;
  if (t === ie) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "tool_call_content_chunk") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = ie === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let X = t;
  if (t === X) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "tool_call_update") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = X === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Pe = t;
  if (t === Pe) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "terminal_update") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Pe === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let ht = t;
  if (t === ht) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "terminal_output_chunk") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = ht === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Ce = t;
  if (t === Ce) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "plan_update") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Ce === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Da = t;
  if (t === Da) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "available_commands_update") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Da === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Ua = t;
  if (t === Ua) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "config_option_update") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Ua === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let $a = t;
  if (t === $a) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "session_info_update") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = $a === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let xa = t;
  if (t === xa) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "plan_removed") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = xa === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Sa = t;
  if (t === Sa) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "usage_update") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Sa === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Ca = t;
  if (t === Ca) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "notice") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Ca === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Ma = t;
  if (t === Ma) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "compaction_update") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Ma === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Na = t;
  if (t === Na) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "compaction_summary_chunk") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Na === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let za = t;
  if (t === za) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "subagent_update") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = za === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Ea = t;
  if (t === Ea) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "session_message") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Ea === t;
  W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true);
  let Va = t;
  if (t === Va) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = {};
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0) {
      let l = a.sessionUpdate;
      if (typeof l != "string") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
      if (l !== "session_message_chunk") {
        let m = {};
        e === null ? e = [m] : e.push(m), t++;
      }
    }
  } else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var F = Va === t;
  if (W = W || F, F && E !== true && (E = E || {}, E.sessionUpdate = true), W) t = B, e !== null && (B ? e.length = B : e = null);
  else {
    let p = {};
    e === null ? e = [p] : e.push(p), t++;
  }
  var ts = K === t;
  if (ts) {
    let p = { instancePath: s, schemaPath: "#/anyOf/23/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [p] : e.push(p), t++;
  } else t = L, e !== null && (L ? e.length = L : e = null);
  if (t === G) if (a && typeof a == "object" && !Array.isArray(a)) {
    let p;
    if (a.sessionUpdate === void 0 && (p = "sessionUpdate")) {
      let l = { instancePath: s, schemaPath: "#/anyOf/23/required", keyword: "required", params: { missingProperty: p }, message: "must have required property '" + p + "'" };
      e === null ? e = [l] : e.push(l), t++;
    } else if (a.sessionUpdate !== void 0 && typeof a.sessionUpdate != "string") {
      let l = { instancePath: s + "/sessionUpdate", schemaPath: "#/anyOf/23/properties/sessionUpdate/type", keyword: "type", params: { type: "string" }, message: "must be string" };
      e === null ? e = [l] : e.push(l), t++;
    }
  } else {
    let p = { instancePath: s, schemaPath: "#/anyOf/23/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), t++;
  }
  var R = G === t;
  if (n = n || R, R && r !== true && (r = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let p = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [p] : e.push(p), t++, ba.errors = e, false;
  }
  return ba.errors = e, o.props = r, t === 0;
}
H(ba, "ms"), ba.evaluated = { dynamicProps: true, dynamicItems: false };
function oa(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = oa.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let n;
    if (a.sessionId === void 0 && (n = "sessionId") || a.update === void 0 && (n = "update")) return oa.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: n }, message: "must have required property '" + n + "'" }], false;
    if (a.sessionId !== void 0) {
      let d = t;
      if (typeof a.sessionId != "string") return oa.errors = [{ instancePath: s + "/sessionId", schemaPath: "#/$defs/SessionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }], false;
      var i = d === t;
    } else var i = true;
    if (i) {
      if (a.update !== void 0) {
        let r = t;
        ba(a.update, { instancePath: s + "/update", parentData: a, parentDataProperty: "update", rootData: $, dynamicAnchors: U }) || (e = e === null ? ba.errors : e.concat(ba.errors), t = e.length);
        var i = r === t;
      } else var i = true;
      if (i) if (a._meta !== void 0) {
        let r = a._meta, P = t;
        if (!(r && typeof r == "object" && !Array.isArray(r)) && r !== null) return oa.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: Qi.properties._meta.type }, message: "must be object,null" }], false;
        var i = P === t;
      } else var i = true;
    }
  } else return oa.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return oa.errors = e, t === 0;
}
H(oa, "Qt"), oa.evaluated = { props: { sessionId: true, update: true, _meta: true }, dynamicProps: false, dynamicItems: false };
var Xi = Wa;
function Wa(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Wa.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (se(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? se.errors : e.concat(se.errors), t = e.length), t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let g;
    if (a.type === void 0 && (g = "type")) {
      let v = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: g }, message: "must have required property '" + g + "'" };
      e === null ? e = [v] : e.push(v), t++;
    } else if (a.type !== void 0) {
      let v = a.type;
      if (typeof v != "string") {
        let h = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [h] : e.push(h), t++;
      }
      if (v !== "terminal") {
        let h = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/const", keyword: "const", params: { allowedValue: "terminal" }, message: "must be equal to constant" };
        e === null ? e = [h] : e.push(h), t++;
      }
    }
  } else {
    let g = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [g] : e.push(g), t++;
  }
  var O = d === t;
  if (n = n || O, O) {
    var r = {};
    r.type = true, r.methodId = true, r.name = true, r.description = true, r.args = true, r.env = true, r._meta = true;
  }
  let P = t;
  if (De(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? De.errors : e.concat(De.errors), t = e.length), t === P) if (a && typeof a == "object" && !Array.isArray(a)) {
    let g;
    if (a.type === void 0 && (g = "type")) {
      let v = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: g }, message: "must have required property '" + g + "'" };
      e === null ? e = [v] : e.push(v), t++;
    } else if (a.type !== void 0) {
      let v = a.type;
      if (typeof v != "string") {
        let h = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [h] : e.push(h), t++;
      }
      if (v !== "agent") {
        let h = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/const", keyword: "const", params: { allowedValue: "agent" }, message: "must be equal to constant" };
        e === null ? e = [h] : e.push(h), t++;
      }
    }
  } else {
    let g = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [g] : e.push(g), t++;
  }
  var O = P === t;
  n = n || O, O && r !== true && (r = r || {}, r.type = true, r.methodId = true, r.name = true, r.description = true, r._meta = true);
  let c = t, f = t, k = t, y = t, u = false, w = t;
  if (t === w) if (a && typeof a == "object" && !Array.isArray(a)) {
    let g;
    if (a.type === void 0 && (g = "type")) {
      let v = {};
      e === null ? e = [v] : e.push(v), t++;
    } else if (a.type !== void 0) {
      let v = a.type;
      if (typeof v != "string") {
        let h = {};
        e === null ? e = [h] : e.push(h), t++;
      }
      if (v !== "agent") {
        let h = {};
        e === null ? e = [h] : e.push(h), t++;
      }
    }
  } else {
    let g = {};
    e === null ? e = [g] : e.push(g), t++;
  }
  var D = w === t;
  if (u = u || D, D) {
    var T = {};
    T.type = true;
  }
  let b = t;
  if (t === b) if (a && typeof a == "object" && !Array.isArray(a)) {
    let g;
    if (a.type === void 0 && (g = "type")) {
      let v = {};
      e === null ? e = [v] : e.push(v), t++;
    } else if (a.type !== void 0) {
      let v = a.type;
      if (typeof v != "string") {
        let h = {};
        e === null ? e = [h] : e.push(h), t++;
      }
      if (v !== "terminal") {
        let h = {};
        e === null ? e = [h] : e.push(h), t++;
      }
    }
  } else {
    let g = {};
    e === null ? e = [g] : e.push(g), t++;
  }
  var D = b === t;
  if (u = u || D, D && T !== true && (T = T || {}, T.type = true), u) t = y, e !== null && (y ? e.length = y : e = null);
  else {
    let g = {};
    e === null ? e = [g] : e.push(g), t++;
  }
  var _ = k === t;
  if (_) {
    let g = { instancePath: s, schemaPath: "#/anyOf/2/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [g] : e.push(g), t++;
  } else t = f, e !== null && (f ? e.length = f : e = null);
  if (t === c) if (a && typeof a == "object" && !Array.isArray(a)) {
    let g;
    if (a.type === void 0 && (g = "type") || a.methodId === void 0 && (g = "methodId") || a.name === void 0 && (g = "name")) {
      let v = { instancePath: s, schemaPath: "#/anyOf/2/required", keyword: "required", params: { missingProperty: g }, message: "must have required property '" + g + "'" };
      e === null ? e = [v] : e.push(v), t++;
    } else {
      if (a.type !== void 0) {
        let v = t;
        if (typeof a.type != "string") {
          let j = { instancePath: s + "/type", schemaPath: "#/anyOf/2/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          e === null ? e = [j] : e.push(j), t++;
        }
        var A = v === t;
      } else var A = true;
      if (A) {
        if (a.methodId !== void 0) {
          let h = t;
          if (typeof a.methodId != "string") {
            let q = { instancePath: s + "/methodId", schemaPath: "#/$defs/AuthMethodId/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [q] : e.push(q), t++;
          }
          var A = h === t;
        } else var A = true;
        if (A) {
          if (a.name !== void 0) {
            let j = t;
            if (typeof a.name != "string") {
              let I = { instancePath: s + "/name", schemaPath: "#/anyOf/2/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              e === null ? e = [I] : e.push(I), t++;
            }
            var A = j === t;
          } else var A = true;
          if (A) {
            if (a.description !== void 0) {
              let q = a.description, I = t;
              if (typeof q != "string" && q !== null) {
                let M = { instancePath: s + "/description", schemaPath: "#/anyOf/2/properties/description/type", keyword: "type", params: { type: Xa.anyOf[2].properties.description.type }, message: "must be string,null" };
                e === null ? e = [M] : e.push(M), t++;
              }
              var A = I === t;
            } else var A = true;
            if (A) if (a._meta !== void 0) {
              let q = a._meta, I = t;
              if (!(q && typeof q == "object" && !Array.isArray(q)) && q !== null) {
                let M = { instancePath: s + "/_meta", schemaPath: "#/anyOf/2/properties/_meta/type", keyword: "type", params: { type: Xa.anyOf[2].properties._meta.type }, message: "must be object,null" };
                e === null ? e = [M] : e.push(M), t++;
              }
              var A = I === t;
            } else var A = true;
          }
        }
      }
    }
  } else {
    let g = { instancePath: s, schemaPath: "#/anyOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [g] : e.push(g), t++;
  }
  var O = c === t;
  if (n = n || O, O && r !== true && (r = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let g = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [g] : e.push(g), t++, Wa.errors = e, false;
  }
  return Wa.errors = e, o.props = r, t === 0;
}
H(Wa, "Hs"), Wa.evaluated = { dynamicProps: true, dynamicItems: false };
var en = Ka;
function Ka(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Ka.evaluated;
  o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0);
  let i = t, n = false, d = t;
  if (Ne(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Ne.errors : e.concat(Ne.errors), t = e.length), t === d) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = { instancePath: s, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: I }, message: "must have required property '" + I + "'" };
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0) {
      let x = a.type;
      if (typeof x != "string") {
        let M = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [M] : e.push(M), t++;
      }
      if (x !== "text") {
        let M = { instancePath: s + "/type", schemaPath: "#/anyOf/0/properties/type/const", keyword: "const", params: { allowedValue: "text" }, message: "must be equal to constant" };
        e === null ? e = [M] : e.push(M), t++;
      }
    }
  } else {
    let I = { instancePath: s, schemaPath: "#/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [I] : e.push(I), t++;
  }
  var q = d === t;
  if (n = n || q, q) {
    var r = {};
    r.type = true, r.text = true, r.annotations = true, r._meta = true;
  }
  let P = t;
  if (we(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? we.errors : e.concat(we.errors), t = e.length), t === P) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = { instancePath: s, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: I }, message: "must have required property '" + I + "'" };
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0) {
      let x = a.type;
      if (typeof x != "string") {
        let M = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [M] : e.push(M), t++;
      }
      if (x !== "image") {
        let M = { instancePath: s + "/type", schemaPath: "#/anyOf/1/properties/type/const", keyword: "const", params: { allowedValue: "image" }, message: "must be equal to constant" };
        e === null ? e = [M] : e.push(M), t++;
      }
    }
  } else {
    let I = { instancePath: s, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [I] : e.push(I), t++;
  }
  var q = P === t;
  n = n || q, q && r !== true && (r = r || {}, r.type = true, r.data = true, r.mimeType = true, r.uri = true, r.annotations = true, r._meta = true);
  let c = t;
  if (Ie(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Ie.errors : e.concat(Ie.errors), t = e.length), t === c) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = { instancePath: s, schemaPath: "#/anyOf/2/required", keyword: "required", params: { missingProperty: I }, message: "must have required property '" + I + "'" };
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0) {
      let x = a.type;
      if (typeof x != "string") {
        let M = { instancePath: s + "/type", schemaPath: "#/anyOf/2/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [M] : e.push(M), t++;
      }
      if (x !== "audio") {
        let M = { instancePath: s + "/type", schemaPath: "#/anyOf/2/properties/type/const", keyword: "const", params: { allowedValue: "audio" }, message: "must be equal to constant" };
        e === null ? e = [M] : e.push(M), t++;
      }
    }
  } else {
    let I = { instancePath: s, schemaPath: "#/anyOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [I] : e.push(I), t++;
  }
  var q = c === t;
  n = n || q, q && r !== true && (r = r || {}, r.type = true, r.data = true, r.mimeType = true, r.annotations = true, r._meta = true);
  let f = t;
  if (pe(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? pe.errors : e.concat(pe.errors), t = e.length), t === f) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = { instancePath: s, schemaPath: "#/anyOf/3/required", keyword: "required", params: { missingProperty: I }, message: "must have required property '" + I + "'" };
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0) {
      let x = a.type;
      if (typeof x != "string") {
        let M = { instancePath: s + "/type", schemaPath: "#/anyOf/3/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [M] : e.push(M), t++;
      }
      if (x !== "resource_link") {
        let M = { instancePath: s + "/type", schemaPath: "#/anyOf/3/properties/type/const", keyword: "const", params: { allowedValue: "resource_link" }, message: "must be equal to constant" };
        e === null ? e = [M] : e.push(M), t++;
      }
    }
  } else {
    let I = { instancePath: s, schemaPath: "#/anyOf/3/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [I] : e.push(I), t++;
  }
  var q = f === t;
  n = n || q, q && r !== true && (r = r || {}, r.type = true, r.name = true, r.uri = true, r.title = true, r.description = true, r.icons = true, r.mimeType = true, r.size = true, r.annotations = true, r._meta = true);
  let k = t;
  if (Ke(a, { instancePath: s, parentData: S, parentDataProperty: C, rootData: $, dynamicAnchors: U }) || (e = e === null ? Ke.errors : e.concat(Ke.errors), t = e.length), t === k) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = { instancePath: s, schemaPath: "#/anyOf/4/required", keyword: "required", params: { missingProperty: I }, message: "must have required property '" + I + "'" };
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0) {
      let x = a.type;
      if (typeof x != "string") {
        let M = { instancePath: s + "/type", schemaPath: "#/anyOf/4/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [M] : e.push(M), t++;
      }
      if (x !== "resource") {
        let M = { instancePath: s + "/type", schemaPath: "#/anyOf/4/properties/type/const", keyword: "const", params: { allowedValue: "resource" }, message: "must be equal to constant" };
        e === null ? e = [M] : e.push(M), t++;
      }
    }
  } else {
    let I = { instancePath: s, schemaPath: "#/anyOf/4/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [I] : e.push(I), t++;
  }
  var q = k === t;
  n = n || q, q && r !== true && (r = r || {}, r.type = true, r.resource = true, r.annotations = true, r._meta = true);
  let y = t, u = t, w = t, T = t, b = false, D = t;
  if (t === D) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = {};
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0) {
      let x = a.type;
      if (typeof x != "string") {
        let M = {};
        e === null ? e = [M] : e.push(M), t++;
      }
      if (x !== "text") {
        let M = {};
        e === null ? e = [M] : e.push(M), t++;
      }
    }
  } else {
    let I = {};
    e === null ? e = [I] : e.push(I), t++;
  }
  var h = D === t;
  if (b = b || h, h) {
    var _ = {};
    _.type = true;
  }
  let A = t;
  if (t === A) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = {};
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0) {
      let x = a.type;
      if (typeof x != "string") {
        let M = {};
        e === null ? e = [M] : e.push(M), t++;
      }
      if (x !== "image") {
        let M = {};
        e === null ? e = [M] : e.push(M), t++;
      }
    }
  } else {
    let I = {};
    e === null ? e = [I] : e.push(I), t++;
  }
  var h = A === t;
  b = b || h, h && _ !== true && (_ = _ || {}, _.type = true);
  let O = t;
  if (t === O) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = {};
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0) {
      let x = a.type;
      if (typeof x != "string") {
        let M = {};
        e === null ? e = [M] : e.push(M), t++;
      }
      if (x !== "audio") {
        let M = {};
        e === null ? e = [M] : e.push(M), t++;
      }
    }
  } else {
    let I = {};
    e === null ? e = [I] : e.push(I), t++;
  }
  var h = O === t;
  b = b || h, h && _ !== true && (_ = _ || {}, _.type = true);
  let g = t;
  if (t === g) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = {};
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0) {
      let x = a.type;
      if (typeof x != "string") {
        let M = {};
        e === null ? e = [M] : e.push(M), t++;
      }
      if (x !== "resource_link") {
        let M = {};
        e === null ? e = [M] : e.push(M), t++;
      }
    }
  } else {
    let I = {};
    e === null ? e = [I] : e.push(I), t++;
  }
  var h = g === t;
  b = b || h, h && _ !== true && (_ = _ || {}, _.type = true);
  let v = t;
  if (t === v) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = {};
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0) {
      let x = a.type;
      if (typeof x != "string") {
        let M = {};
        e === null ? e = [M] : e.push(M), t++;
      }
      if (x !== "resource") {
        let M = {};
        e === null ? e = [M] : e.push(M), t++;
      }
    }
  } else {
    let I = {};
    e === null ? e = [I] : e.push(I), t++;
  }
  var h = v === t;
  if (b = b || h, h && _ !== true && (_ = _ || {}, _.type = true), b) t = T, e !== null && (T ? e.length = T : e = null);
  else {
    let I = {};
    e === null ? e = [I] : e.push(I), t++;
  }
  var j = w === t;
  if (j) {
    let I = { instancePath: s, schemaPath: "#/anyOf/5/not", keyword: "not", params: {}, message: "must NOT be valid" };
    e === null ? e = [I] : e.push(I), t++;
  } else t = u, e !== null && (u ? e.length = u : e = null);
  if (t === y) if (a && typeof a == "object" && !Array.isArray(a)) {
    let I;
    if (a.type === void 0 && (I = "type")) {
      let x = { instancePath: s, schemaPath: "#/anyOf/5/required", keyword: "required", params: { missingProperty: I }, message: "must have required property '" + I + "'" };
      e === null ? e = [x] : e.push(x), t++;
    } else if (a.type !== void 0 && typeof a.type != "string") {
      let x = { instancePath: s + "/type", schemaPath: "#/anyOf/5/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
      e === null ? e = [x] : e.push(x), t++;
    }
  } else {
    let I = { instancePath: s, schemaPath: "#/anyOf/5/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [I] : e.push(I), t++;
  }
  var q = y === t;
  if (n = n || q, q && r !== true && (r = true), n) t = i, e !== null && (i ? e.length = i : e = null);
  else {
    let I = { instancePath: s, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    return e === null ? e = [I] : e.push(I), t++, Ka.errors = e, false;
  }
  return Ka.errors = e, o.props = r, t === 0;
}
H(Ka, "Ws"), Ka.evaluated = { dynamicProps: true, dynamicItems: false };
var tn = Jt;
function Jt(a, { instancePath: s = "", parentData: S, parentDataProperty: C, rootData: $ = a, dynamicAnchors: U = {} } = {}) {
  let e = null, t = 0, o = Jt.evaluated;
  if (o.dynamicProps && (o.props = void 0), o.dynamicItems && (o.items = void 0), t === 0) if (a && typeof a == "object" && !Array.isArray(a)) {
    let P;
    if (a.changes === void 0 && (P = "changes")) return Jt.errors = [{ instancePath: s, schemaPath: "#/required", keyword: "required", params: { missingProperty: P }, message: "must have required property '" + P + "'" }], false;
    if (a.changes !== void 0) {
      let c = a.changes, f = t;
      if (t === f) if (Array.isArray(c)) {
        var i = true;
        let y = c.length;
        for (let u = 0; u < y; u++) {
          let w = t;
          ze(c[u], { instancePath: s + "/changes/" + u, parentData: c, parentDataProperty: u, rootData: $, dynamicAnchors: U }) || (e = e === null ? ze.errors : e.concat(ze.errors), t = e.length);
          var i = w === t;
          if (!i) break;
        }
      } else return Jt.errors = [{ instancePath: s + "/changes", schemaPath: "#/properties/changes/type", keyword: "type", params: { type: "array" }, message: "must be array" }], false;
      var n = f === t;
    } else var n = true;
    if (n) {
      if (a.patch !== void 0) {
        let f = a.patch, k = t, y = t, u = false, w = t;
        Ye(f, { instancePath: s + "/patch", parentData: a, parentDataProperty: "patch", rootData: $, dynamicAnchors: U }) || (e = e === null ? Ye.errors : e.concat(Ye.errors), t = e.length);
        var r = w === t;
        if (u = u || r, r) {
          var d = {};
          d.format = true, d.text = true;
        }
        let T = t;
        if (f !== null) {
          let D = { instancePath: s + "/patch", schemaPath: "#/properties/patch/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
          e === null ? e = [D] : e.push(D), t++;
        }
        var r = T === t;
        if (u = u || r, u) t = y, e !== null && (y ? e.length = y : e = null);
        else {
          let D = { instancePath: s + "/patch", schemaPath: "#/properties/patch/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
          return e === null ? e = [D] : e.push(D), t++, Jt.errors = e, false;
        }
        var n = k === t;
      } else var n = true;
      if (n) if (a._meta !== void 0) {
        let f = a._meta, k = t;
        if (!(f && typeof f == "object" && !Array.isArray(f)) && f !== null) return Jt.errors = [{ instancePath: s + "/_meta", schemaPath: "#/properties/_meta/type", keyword: "type", params: { type: ms.properties._meta.type }, message: "must be object,null" }], false;
        var n = k === t;
      } else var n = true;
    }
  } else return Jt.errors = [{ instancePath: s, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], false;
  return Jt.errors = e, t === 0;
}
H(Jt, "Mt"), Jt.evaluated = { props: { changes: true, patch: true, _meta: true }, dynamicProps: false, dynamicItems: false };
export {
  Xi as AuthMethod,
  wi as CancelSessionNotification,
  Ls as CloseSessionRequest,
  Zr as CloseSessionResponse,
  ji as CompleteElicitationNotification,
  en as ContentBlock,
  Rs as CreateElicitationRequest,
  Xr as CreateElicitationResponse,
  Ks as DeleteSessionRequest,
  ai as DeleteSessionResponse,
  tn as Diff,
  Js as ForkSessionRequest,
  ri as ForkSessionResponse,
  Is as InitializeRequest,
  _r as InitializeResponse,
  pr as ListSessionsRequest,
  li as ListSessionsResponse,
  Ns as LoginAuthRequest,
  Kr as LoginAuthResponse,
  Es as LogoutAuthRequest,
  Jr as LogoutAuthResponse,
  Oi as MessageMcpNotification,
  Ms as MessageMcpRequest,
  Wr as MessageMcpResponse,
  mr as NewSessionRequest,
  di as NewSessionResponse,
  yr as PromptRequest,
  ci as PromptResponse,
  ur as RequestPermissionRequest,
  hi as RequestPermissionResponse,
  br as ResumeSessionRequest,
  vi as ResumeSessionResponse,
  qi as SessionUpdate,
  Or as SetSessionConfigOptionRequest,
  bi as SetSessionConfigOptionResponse,
  Zi as UpdateSessionNotification
};
