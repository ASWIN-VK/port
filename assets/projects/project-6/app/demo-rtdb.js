/**
 * Local Offline Demo Shim for NexSys
 * Intercepts WebSocket connections to the dummy Firebase RTDB host
 * (nexsys-demo-app-default-rtdb.firebaseio.com) and serves an interactive
 * in-browser / in-APK state backed by localStorage.
 */
(function () {
  const DUMMY_HOST = "nexsys-demo-app-default-rtdb.firebaseio.com";
  const STORAGE_KEY = "nexsys-demo-rtdb-state-v1";

  function buildInitialDb() {
    const sw = {};
    for (let i = 1; i <= 40; i++) {
      sw["SW" + i] = i <= 2 ? 1 : 0;
      sw["SW" + i + "-ON_TIMING"] = "";
      sw["SW" + i + "-OFF_TIMING"] = "";
    }
    const motors = {};
    for (let i = 1; i <= 10; i++) {
      motors["M" + i] = {
        STATUS: i === 1 ? 1 : 0,
        TIMER: { ON_TIME: "", OFF_TIME: "" }
      };
      motors["M" + i + "-PUSH"] = 0;
    }
    const alarms = {};
    for (let i = 1; i <= 10; i++) {
      alarms["alarm" + i] = 0;
      alarms["alarm" + i + "-PUSH"] = 0;
    }
    return {
      SWITCH_CONTROL: sw,
      MOTOR_CONTROL: motors,
      ALARM_CONTROLS: alarms
    };
  }

  function loadDb() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    const init = buildInitialDb();
    saveDb(init);
    return init;
  }

  function saveDb(db) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (_) {}
  }

  function getAtPath(db, path) {
    const parts = (path || "").split("/").filter(Boolean);
    let cur = db;
    for (const p of parts) {
      if (cur == null || typeof cur !== "object") return null;
      cur = cur[p];
    }
    return cur === undefined ? null : cur;
  }

  function setAtPath(db, path, val) {
    const parts = (path || "").split("/").filter(Boolean);
    if (parts.length === 0) return;
    let cur = db;
    for (let i = 0; i < parts.length - 1; i++) {
      if (cur[parts[i]] == null || typeof cur[parts[i]] !== "object") {
        cur[parts[i]] = {};
      }
      cur = cur[parts[i]];
    }
    if (val === null) {
      delete cur[parts[parts.length - 1]];
    } else {
      cur[parts[parts.length - 1]] = val;
    }
    saveDb(db);
  }

  function mergeAtPath(db, path, val) {
    if (!val || typeof val !== "object") {
      setAtPath(db, path, val);
      return;
    }
    const existing = getAtPath(db, path);
    const merged = Object.assign({}, typeof existing === "object" && existing ? existing : {}, val);
    setAtPath(db, path, merged);
  }

  const NativeWebSocket = window.WebSocket;
  const activeSockets = new Set();

  function MockFirebaseWebSocket(url) {
    this.url = url;
    this.readyState = 0; // CONNECTING
    this.bufferedAmount = 0;
    this.extensions = "";
    this.protocol = "";
    this.binaryType = "blob";
    this.onopen = null;
    this.onmessage = null;
    this.onerror = null;
    this.onclose = null;
    this._listeners = {};
    this._listens = new Set();
    activeSockets.add(this);

    setTimeout(() => {
      this.readyState = 1; // OPEN
      this._emit("open", { type: "open" });
      this._sendServer({
        t: "c",
        d: {
          t: "h",
          d: { ts: Date.now(), v: "5", h: DUMMY_HOST, s: "nexsys-demo-session" }
        }
      });
    }, 60);
  }

  MockFirebaseWebSocket.CONNECTING = 0;
  MockFirebaseWebSocket.OPEN = 1;
  MockFirebaseWebSocket.CLOSING = 2;
  MockFirebaseWebSocket.CLOSED = 3;

  MockFirebaseWebSocket.prototype.addEventListener = function (type, fn) {
    (this._listeners[type] = this._listeners[type] || []).push(fn);
  };
  MockFirebaseWebSocket.prototype.removeEventListener = function (type, fn) {
    if (!this._listeners[type]) return;
    this._listeners[type] = this._listeners[type].filter((f) => f !== fn);
  };
  MockFirebaseWebSocket.prototype._emit = function (type, evt) {
    const prop = this["on" + type];
    if (typeof prop === "function") prop.call(this, evt);
    (this._listeners[type] || []).forEach((fn) => fn.call(this, evt));
  };
  MockFirebaseWebSocket.prototype._sendServer = function (obj) {
    if (this.readyState !== 1) return;
    const data = JSON.stringify(obj);
    this._emit("message", { type: "message", data });
  };
  MockFirebaseWebSocket.prototype.close = function () {
    this.readyState = 3;
    activeSockets.delete(this);
    this._emit("close", { type: "close", wasClean: true, code: 1000, reason: "" });
  };
  MockFirebaseWebSocket.prototype.send = function (raw) {
    let msg;
    try {
      msg = JSON.parse(raw);
    } catch (_) {
      return;
    }
    if (!msg || msg.t !== "d" || !msg.d) return;
    const req = msg.d;
    const r = req.r;
    const a = req.a;
    const b = req.b || {};
    const db = loadDb();

    if (a === "q" || a === "l") {
      const path = (b.p || "").replace(/^\/+/, "");
      this._listens.add(path);
      const val = getAtPath(db, path);
      this._sendServer({ t: "d", d: { r, b: { s: "ok", d: "" } } });
      this._sendServer({ t: "d", d: { a: "d", b: { p: path, d: val } } });
      return;
    }

    if (a === "p" || a === "m") {
      const path = (b.p || "").replace(/^\/+/, "");
      if (a === "p") setAtPath(db, path, b.d);
      else mergeAtPath(db, path, b.d);
      this._sendServer({ t: "d", d: { r, b: { s: "ok", d: "" } } });
      // Broadcast updated data to listeners
      const updatedDb = loadDb();
      for (const sock of activeSockets) {
        sock._sendServer({ t: "d", d: { a: "d", b: { p: path, d: getAtPath(updatedDb, path) } } });
      }
      return;
    }

    // Acknowledge auth / stats / unlisten / keepalive requests cleanly
    if (r !== undefined) {
      this._sendServer({ t: "d", d: { r, b: { s: "ok", d: {} } } });
    }
  };

  window.WebSocket = function (url, protocols) {
    if (typeof url === "string" && url.indexOf(DUMMY_HOST) !== -1) {
      return new MockFirebaseWebSocket(url);
    }
    return protocols !== undefined
      ? new NativeWebSocket(url, protocols)
      : new NativeWebSocket(url);
  };
  window.WebSocket.CONNECTING = 0;
  window.WebSocket.OPEN = 1;
  window.WebSocket.CLOSING = 2;
  window.WebSocket.CLOSED = 3;
})();
