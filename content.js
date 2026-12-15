/*
 * X Views Reveal
 *
 * X never removed view counts from its API. The web app hides them behind one
 * client-side feature switch, `responsive_web_grok_replaces_view_count_enabled`,
 * which swaps the native views button for a Grok button. We force that switch
 * to `false` everywhere X reads it, so X's own views button renders again on
 * every post and reply. No extra network requests, no DOM hacking.
 *
 * X reads feature switches from three places:
 *   1. window.__INITIAL_DATA__.featureSwitchPayload.features  (boot payload)
 *   2. window.__INITIAL_STATE__.featureSwitch.{defaultConfig,user.config}
 *   3. /1.1/help/settings.json responses (switch refresh while the app runs)
 *
 * Runs in the MAIN world at document_start so it's in place before X's scripts.
 */
(() => {
  'use strict';
  if (window.__xViewsReveal) return;
  window.__xViewsReveal = true;

  const FLAGS = ['responsive_web_grok_replaces_view_count_enabled'];
  const SETTINGS_RE = /\/1\.1\/help\/settings\.json(?:[?#]|$)/;

  // --- patchers -------------------------------------------------------------

  // { features: { flag: bool } }
  function patchInitialData(data) {
    const payload = data && data.featureSwitchPayload;
    if (!payload || typeof payload !== 'object') return;
    if (!payload.features || typeof payload.features !== 'object') payload.features = {};
    for (const f of FLAGS) payload.features[f] = false;
  }

  // { featureSwitch: { defaultConfig: { flag: {value} }, user: { config: {...} } } }
  function patchInitialState(state) {
    const fs = state && state.featureSwitch;
    if (!fs || typeof fs !== 'object') return;
    for (const cfg of [fs.defaultConfig, fs.user && fs.user.config, fs.config]) {
      if (cfg && typeof cfg === 'object') for (const f of FLAGS) cfg[f] = { value: false };
    }
  }

  // settings.json: { config: { flag: {value} } }
  function patchSettingsObject(obj) {
    if (obj && typeof obj === 'object' && obj.config && typeof obj.config === 'object') {
      for (const f of FLAGS) obj.config[f] = { value: false };
    }
    return obj;
  }

  function patchSettingsText(text) {
    try {
      const obj = JSON.parse(text);
      if (!obj || !obj.config) return text;
      return JSON.stringify(patchSettingsObject(obj));
    } catch (_) {
      return text;
    }
  }

  // --- 1 & 2: boot globals --------------------------------------------------
  // Patch the value whenever X assigns or reads it.
  function watchGlobal(name, patch) {
    try {
      let value = window[name];
      patch(value);
      Object.defineProperty(window, name, {
        configurable: true,
        enumerable: true,
        get() { patch(value); return value; },
        set(v) { value = v; patch(value); },
      });
    } catch (_) {}
  }
  watchGlobal('__INITIAL_DATA__', patchInitialData);
  watchGlobal('__INITIAL_STATE__', patchInitialState);

  // --- 3a: settings.json via fetch -----------------------------------------
  const origFetch = window.fetch;
  if (typeof origFetch === 'function') {
    window.fetch = function (input, init) {
      const p = origFetch.apply(this, arguments);
      let url = '';
      try {
        url = typeof input === 'string' ? input : input instanceof URL ? input.href : (input && input.url) || '';
      } catch (_) {}
      if (!SETTINGS_RE.test(url)) return p;
      return p.then(async (res) => {
        if (!res.ok) return res;
        try {
          const body = patchSettingsText(await res.clone().text());
          const headers = new Headers(res.headers);
          headers.delete('content-length');
          headers.delete('content-encoding');
          const out = new Response(body, { status: res.status, statusText: res.statusText, headers });
          try { Object.defineProperty(out, 'url', { value: res.url }); } catch (_) {}
          return out;
        } catch (_) {
          return res;
        }
      });
    };
  }

  // --- 3b: settings.json via XHR -------------------------------------------
  const XHR = XMLHttpRequest.prototype;
  const origOpen = XHR.open;
  const textDesc = Object.getOwnPropertyDescriptor(XHR, 'responseText');
  const respDesc = Object.getOwnPropertyDescriptor(XHR, 'response');

  function isDone(xhr) {
    return xhr.readyState === 4 && xhr.status >= 200 && xhr.status < 300;
  }

  XHR.open = function (method, url) {
    try {
      this.__xvrSettings = SETTINGS_RE.test(String(url));
      if (this.__xvrSettings && !this.__xvrPatched) {
        this.__xvrPatched = true;
        if (textDesc && textDesc.get) {
          Object.defineProperty(this, 'responseText', {
            configurable: true,
            get() {
              const t = textDesc.get.call(this);
              return this.__xvrSettings && isDone(this) ? patchSettingsText(t) : t;
            },
          });
        }
        if (respDesc && respDesc.get) {
          Object.defineProperty(this, 'response', {
            configurable: true,
            get() {
              const r = respDesc.get.call(this);
              if (!this.__xvrSettings || !isDone(this)) return r;
              if (typeof r === 'string') return patchSettingsText(r);
              if (r && typeof r === 'object') return patchSettingsObject(r);
              return r;
            },
          });
        }
      }
    } catch (_) {}
    return origOpen.apply(this, arguments);
  };
})();
