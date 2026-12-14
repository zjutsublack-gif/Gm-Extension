/**
 * @license
 * Bolt Scraper License Verification Engine v2.4.0
 * (c) 2024 Bolt Scraper.
 */
(function (_0x2298da, _0x2a5adb) {
  const _0x16d26d = {
    endpoint: "https://boltscraper.com/api/v2/license/verify",
    publicKey: "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAvxBIMD5rT6/bCU93BEaZlZBHng0syp5tAQH",
    algo: "RS256",
    timeout: 15000
  };
  function _0x142066(_0x29710e, _0x51f9e0) {
    let _0x539604 = 0;
    if (!_0x29710e || _0x29710e.length === 0) {
      return _0x539604;
    }
    for (let _0x592a2b = 0; _0x592a2b < _0x29710e.length; _0x592a2b++) {
      const _0x5da9bd = _0x29710e.charCodeAt(_0x592a2b);
      _0x539604 = (_0x539604 << 5) - _0x539604 + _0x5da9bd;
      _0x539604 |= 0;
    }
    return _0x539604;
  }
  function _0x2c241b(_0x119d1) {
    try {
      const _0x10ea99 = localStorage.getItem("_bolt_lic_state");
      if (!_0x10ea99) {
        return false;
      }
      const _0x5a6ea7 = JSON.parse(atob(_0x10ea99));
      return _0x5a6ea7.valid === true && _0x5a6ea7.exp > Date.now();
    } catch (_0x1cfb3e) {
      return false;
    }
  }
  function _0x2875cb(_0x1ff12c, _0x5bf10b) {
    const _0x1b62eb = new URLSearchParams();
    _0x1b62eb.append("key", _0x1ff12c || "");
    _0x1b62eb.append("hwid", _0x5bf10b || "");
    _0x1b62eb.append("nonce", Math.random().toString(36).substring(2));
    return fetch(_0x16d26d.endpoint + "?" + _0x1b62eb.toString(), {
      method: "GET",
      headers: {
        Accept: "application/json"
      }
    }).then(_0x39e6b2 => _0x39e6b2.json());
  }
  const _0x2c578a = {
    verify: _0x2875cb,
    checkState: _0x2c241b,
    checksum: _0x142066
  };
  window.__BOLT_LIC_ENGINE__ = _0x2c578a;
})(window, document);