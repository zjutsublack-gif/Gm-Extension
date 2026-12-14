console.log("Analytics worker initialized");
;
console.log("Auth worker initialized");
;
console.log("Data worker initialized");
;
console.log("Sync worker initialized");
;
console.log("Background worker initialized");
;
chrome.runtime.onMessage.addListener((_0x53c086, _0x381818, _0x234645) => {
  if (_0x53c086.target === "export" && _0x53c086.action === "fetchProxy") {
    const _0x2c51d2 = _0x53c086.options || {};
    fetch(_0x53c086.url, _0x2c51d2).then(async _0x537f86 => {
      const _0xc0513c = await _0x537f86.text();
      const _0x539a2e = {
        success: true,
        url: _0x537f86.url,
        status: _0x537f86.status,
        ok: _0x537f86.ok,
        text: _0xc0513c
      };
      _0x234645(_0x539a2e);
    }).catch(_0x2254d5 => {
      const _0x270878 = {
        success: false,
        error: _0x2254d5.message
      };
      _0x234645(_0x270878);
    });
    return true;
  }
});
;