(function () {
  'use strict';

  function _0x54874f(_0x398e78, _0x4d8b58 = 30000) {
    return new Promise((_0x20c207, _0x5d0c06) => {
      const _0x412e04 = document.querySelector(_0x398e78);
      if (_0x412e04) {
        return _0x20c207(_0x412e04);
      }
      const _0x4a6fbe = new MutationObserver(() => {
        const _0x380420 = document.querySelector(_0x398e78);
        if (_0x380420) {
          _0x4a6fbe.disconnect();
          clearTimeout(_0x256e3a);
          _0x20c207(_0x380420);
        }
      });
      _0x4a6fbe.observe(document.body, {
        childList: true,
        subtree: true
      });
      const _0x256e3a = setTimeout(() => {
        _0x4a6fbe.disconnect();
        _0x5d0c06(new Error("Timeout waiting for element: " + _0x398e78));
      }, _0x4d8b58);
    });
  }
  function _0x4def52(_0x22003a) {
    return new Promise(_0xeafec4 => setTimeout(_0xeafec4, _0x22003a));
  }
  function _0x3e0387(_0x37e004) {
    const _0x47997e = {
      ERROR_WRONG_USER_KEY: "Wrong API Key",
      ERROR_KEY_DOES_NOT_EXIST: "API Key does not exist",
      ERROR_ZERO_BALANCE: "Zero balance - Please top up",
      ERROR_IP_NOT_ALLOWED: "IP not allowed",
      ERROR_IP_BANNED: "IP banned",
      ERROR_CAPTCHA_UNSOLVABLE: "CAPTCHA unsolvable",
      ERROR_NO_SLOT_AVAILABLE: "No slot available - Try again"
    };
    return _0x47997e[_0x37e004] || _0x37e004;
  }
  const _0xe8b6d9 = {
    primaryColor: "rgb(255, 71, 71)",
    cardBg: "#2a2a2a",
    bgColor: "#1a1a1a",
    textColor: "#e0e0e0",
    secondaryText: "#a0a0a0",
    borderRadius: "12px",
    boxShadow: "4px 4px 0 0 rgba(0, 0, 0, 1)",
    fontFamily: "'Lexend', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
  };
  const _0x452f65 = document.createElement("link");
  _0x452f65.href = "https://fonts.googleapis.com/css2?family=Lexend:wght@400;700&display=swap";
  _0x452f65.rel = "stylesheet";
  document.head.appendChild(_0x452f65);
  function _0x6c07c0() {
    const _0x321cc9 = document.createElement("div");
    _0x321cc9.id = "bolt-captcha-status";
    _0x321cc9.style.cssText = "\n            position: fixed;\n            top: 20px;\n            left: 50%;\n            transform: translateX(-50%);\n            padding: 20px 28px;\n            border-radius: " + _0xe8b6d9.borderRadius + ";\n            font-family: " + _0xe8b6d9.fontFamily + ";\n            font-size: 14px;\n            z-index: 999999;\n            box-shadow: " + _0xe8b6d9.boxShadow + ";\n            background: " + _0xe8b6d9.cardBg + ";\n            border: 2px solid #000;\n            color: " + _0xe8b6d9.textColor + ";\n            min-width: 320px;\n        ";
    document.body.appendChild(_0x321cc9);
    return _0x321cc9;
  }
  function _0x131e44(_0x2edd10, _0x42a97c = "info", _0x3f63cb = false) {
    let _0x2b01d0 = document.getElementById("bolt-captcha-status");
    if (!_0x2b01d0) {
      _0x2b01d0 = _0x6c07c0();
    }
    const _0x43f430 = {
      info: "⏳",
      success: "✅",
      error: "❌",
      manual: "🖐️"
    };
    const _0x4591ad = {
      info: _0xe8b6d9.primaryColor,
      success: "#2ecc71",
      error: "#e74c3c",
      manual: "#f39c12"
    };
    const _0x1d9284 = _0x4591ad;
    let _0x5e2f3f = "";
    let _0x9e132d = "";
    if (_0x3f63cb) {
      _0x5e2f3f = "\n                <button id=\"bolt-solved-btn\" style=\"\n                    background: " + _0xe8b6d9.primaryColor + ";\n                    color: #000;\n                    border: 2px solid #000;\n                    padding: 12px 24px;\n                    border-radius: 8px;\n                    font-family: " + _0xe8b6d9.fontFamily + ";\n                    font-size: 14px;\n                    font-weight: 700;\n                    cursor: pointer;\n                    margin-top: 12px;\n                    width: 100%;\n                    box-shadow: 3px 3px 0 0 rgba(0,0,0,1);\n                    transition: all 0.2s ease;\n                \">\n                    I've Solved the CAPTCHA ✓\n                </button>\n            ";
      _0x9e132d = "\n                <div style=\"\n                    margin-top: 12px;\n                    padding: 10px 12px;\n                    background: rgba(255, 193, 7, 0.1);\n                    border: 1px solid rgba(255, 193, 7, 0.3);\n                    border-radius: 8px;\n                    color: #ffc107;\n                    font-size: 12px;\n                    display: flex;\n                    align-items: flex-start;\n                    gap: 8px;\n                \">\n                    <span style=\"font-size: 14px;\">💡</span>\n                    <span>Tip: You can enable auto-solve in Settings to solve CAPTCHAs automatically.</span>\n                </div>\n            ";
    }
    _0x2b01d0.innerHTML = "\n            <button id=\"bolt-close-overlay-btn\" style=\"\n                position: absolute;\n                top: 8px;\n                right: 8px;\n                background: transparent;\n                border: none;\n                color: " + _0xe8b6d9.secondaryText + ";\n                font-size: 18px;\n                cursor: pointer;\n                padding: 4px 8px;\n                line-height: 1;\n                border-radius: 4px;\n                transition: all 0.2s ease;\n            \" title=\"Close overlay\">×</button>\n            <div style=\"display: flex; align-items: center; gap: 12px; margin-bottom: " + (_0x3f63cb ? "8px" : "0") + ";\">\n                <div style=\"\n                    width: 44px; height: 44px; \n                    border-radius: 50%; \n                    background: " + _0x1d9284[_0x42a97c] + "20;\n                    border: 2px solid " + _0x1d9284[_0x42a97c] + ";\n                    display: flex; align-items: center; justify-content: center;\n                    font-size: 20px;\n                \">" + _0x43f430[_0x42a97c] + "</div>\n                <div style=\"flex: 1;\">\n                    <div style=\"font-weight: 700; font-size: 16px; color: #fff; margin-bottom: 2px;\">Bolt Scraper</div>\n                    <div style=\"color: " + _0xe8b6d9.secondaryText + "; font-size: 13px;\">" + _0x2edd10 + "</div>\n                </div>\n            </div>\n            " + _0x5e2f3f + "\n            " + _0x9e132d + "\n        ";
    const _0x22cd1f = document.getElementById("bolt-close-overlay-btn");
    if (_0x22cd1f) {
      _0x22cd1f.addEventListener("click", () => {
        _0x2b01d0.remove();
      });
      _0x22cd1f.addEventListener("mouseenter", () => {
        _0x22cd1f.style.color = _0xe8b6d9.primaryColor;
        _0x22cd1f.style.background = "rgba(255,255,255,0.1)";
      });
      _0x22cd1f.addEventListener("mouseleave", () => {
        _0x22cd1f.style.color = _0xe8b6d9.secondaryText;
        _0x22cd1f.style.background = "transparent";
      });
    }
    if (_0x3f63cb) {
      const _0x52dc7f = document.getElementById("bolt-solved-btn");
      if (_0x52dc7f) {
        _0x52dc7f.addEventListener("click", () => {
          _0x131e44("Resuming scraping...", "success", false);
          chrome.runtime.sendMessage({
            action: "captchaSolved"
          });
          setTimeout(() => {
            window.close();
          }, 1000);
        });
        _0x52dc7f.addEventListener("mouseenter", () => {
          _0x52dc7f.style.transform = "translate(-2px, -2px)";
          _0x52dc7f.style.boxShadow = "5px 5px 0 0 rgba(0,0,0,1)";
        });
        _0x52dc7f.addEventListener("mouseleave", () => {
          _0x52dc7f.style.transform = "translate(0, 0)";
          _0x52dc7f.style.boxShadow = "3px 3px 0 0 rgba(0,0,0,1)";
        });
      }
    }
  }
  function _0x22fd7a(_0x4d9cea, _0x1696a5, _0x2cd62c, _0x57bc55, _0x52f744) {
    return new Promise((_0x4da97c, _0x2b9492) => {
      const _0x315822 = {
        action: "submitCaptcha",
        provider: _0x4d9cea,
        apiKey: _0x1696a5,
        sitekey: _0x2cd62c,
        dataS: _0x57bc55,
        pageUrl: _0x52f744
      };
      chrome.runtime.sendMessage(_0x315822, _0x164425 => {
        if (chrome.runtime.lastError) {
          _0x2b9492(new Error(chrome.runtime.lastError.message));
        } else {
          _0x4da97c(_0x164425);
        }
      });
    });
  }
  function _0x2b5969(_0x2aa11b, _0x13ee9d, _0x14b43c) {
    return new Promise((_0x44ccb6, _0x5af954) => {
      const _0x3bde99 = {
        action: "getCaptchaResult",
        provider: _0x2aa11b,
        apiKey: _0x13ee9d,
        captchaId: _0x14b43c
      };
      chrome.runtime.sendMessage(_0x3bde99, _0x4c70a3 => {
        if (chrome.runtime.lastError) {
          _0x5af954(new Error(chrome.runtime.lastError.message));
        } else {
          _0x44ccb6(_0x4c70a3);
        }
      });
    });
  }
  async function _0x5440a3(_0x320bb6, _0x27ecab, _0x10005d, _0x7d69cc = 60) {
    for (let _0x47afee = 0; _0x47afee < _0x7d69cc; _0x47afee++) {
      await _0x4def52(5000);
      _0x131e44("Solving CAPTCHA... (" + (_0x47afee + 1) + "/" + _0x7d69cc + ")", "info");
      const _0x5c2663 = await _0x2b5969(_0x320bb6, _0x27ecab, _0x10005d);
      if (_0x5c2663.success) {
        return _0x5c2663.token;
      }
      if (!_0x5c2663.notReady) {
        throw new Error(_0x5c2663.error || "Unknown error");
      }
    }
    throw new Error("Timeout waiting for CAPTCHA solution");
  }
  async function _0x1f3fd5() {
    try {
      let _0x132a47 = "manual";
      let _0x4c7961 = "";
      try {
        const _0x3ff800 = await new Promise(_0x3189b1 => {
          if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
            chrome.storage.local.get(["captchaProvider", "captchaApiKey_2captcha", "captchaApiKey_solvecaptcha"], _0x3189b1);
          } else {
            _0x3189b1(null);
          }
        });
        if (_0x3ff800) {
          const _0x2bd667 = _0x3ff800.captchaProvider || "manual";
          let _0x5cd08b = "";
          if (_0x2bd667 === "2captcha") {
            _0x5cd08b = _0x3ff800.captchaApiKey_2captcha || "";
          } else if (_0x2bd667 === "solvecaptcha") {
            _0x5cd08b = _0x3ff800.captchaApiKey_solvecaptcha || "";
          }
          if (_0x2bd667 !== "manual" && _0x5cd08b) {
            _0x132a47 = _0x2bd667;
            _0x4c7961 = _0x5cd08b;
          }
        }
      } catch (_0x2136aa) {
        console.warn("[Bolt CAPTCHA] Failed to read settings from chrome.storage.local:", _0x2136aa);
      }
      if (_0x132a47 === "manual" || !_0x4c7961) {
        let _0x29d4a8 = null;
        try {
          _0x29d4a8 = await new Promise((_0x682e7a, _0x4467de) => {
            chrome.runtime.sendMessage({
              action: "getCaptchaSettings"
            }, _0x419e41 => {
              if (chrome.runtime.lastError) {
                _0x4467de(chrome.runtime.lastError);
              } else {
                _0x682e7a(_0x419e41);
              }
            });
          });
        } catch (_0x14db10) {
          console.warn("[Bolt CAPTCHA] Could not retrieve CAPTCHA settings:", _0x14db10);
        }
        const _0x27c9b3 = _0x29d4a8 || {};
        const _0x5bd8ae = _0x27c9b3.captchaProvider || "manual";
        let _0x5ac29d = "";
        if (_0x5bd8ae === "2captcha") {
          _0x5ac29d = _0x27c9b3.captchaApiKey_2captcha || "";
        } else if (_0x5bd8ae === "solvecaptcha") {
          _0x5ac29d = _0x27c9b3.captchaApiKey_solvecaptcha || "";
        }
        if (_0x5bd8ae !== "manual" && _0x5ac29d) {
          _0x132a47 = _0x5bd8ae;
          _0x4c7961 = _0x5ac29d;
        }
      }
      if (_0x132a47 === "manual" || !_0x4c7961) {
        let _0x547436 = "Solve the CAPTCHA to resume scraping, then click the button below.";
        if (_0x132a47 !== "manual" && !_0x4c7961) {
          _0x547436 = "No API key configured for " + _0x132a47 + ". Please solve the CAPTCHA manually, then click below.";
        }
        _0x131e44(_0x547436, "manual", true);
        return;
      }
      console.log("[Bolt CAPTCHA] Using " + _0x132a47 + " to solve...");
      _0x131e44("Solving with " + _0x132a47 + "...", "info");
      const _0x10f6cd = await _0x54874f("[data-sitekey]");
      const _0x513bff = _0x10f6cd.getAttribute("data-sitekey");
      const _0x4a76a3 = _0x10f6cd.getAttribute("data-s") || "";
      const _0x4e802b = window.location.href;
      console.log("[Bolt CAPTCHA] Sitekey:", _0x513bff);
      console.log("[Bolt CAPTCHA] data-s:", _0x4a76a3 ? "Found" : "Not Found", _0x4a76a3);
      _0x131e44("Submitting to " + _0x132a47 + "...", "info");
      const _0x1aacde = await _0x22fd7a(_0x132a47, _0x4c7961, _0x513bff, _0x4a76a3, _0x4e802b);
      if (!_0x1aacde.success) {
        throw new Error(_0x3e0387(_0x1aacde.error));
      }
      console.log("[Bolt CAPTCHA] ID:", _0x1aacde.captchaId);
      _0x131e44("Solving CAPTCHA (20-60 seconds)...", "info");
      const _0x122d7f = await _0x5440a3(_0x132a47, _0x4c7961, _0x1aacde.captchaId);
      console.log("[Bolt CAPTCHA] Got token");
      const _0x7e91bd = document.getElementById("g-recaptcha-response");
      if (_0x7e91bd) {
        _0x7e91bd.innerHTML = _0x122d7f;
        _0x7e91bd.value = _0x122d7f;
        _0x7e91bd.dispatchEvent(new Event("input", {
          bubbles: true
        }));
      }
      _0x131e44("CAPTCHA solved! Submitting...", "success");
      await _0x4def52(500);
      const _0x1546d4 = document.querySelector("form");
      if (_0x1546d4) {
        _0x1546d4.submit();
      } else {
        const _0x44b42b = document.querySelector("input[type=\"submit\"], button[type=\"submit\"]");
        if (_0x44b42b) {
          _0x44b42b.click();
        }
      }
      chrome.runtime.sendMessage({
        action: "captchaSolved"
      });
      await _0x4def52(2000);
      window.close();
    } catch (_0x1ee309) {
      console.error("[Bolt CAPTCHA] Error:", _0x1ee309);
      _0x131e44("Error: " + _0x1ee309.message + ". Retrying in 15 seconds...", "error", true);
      setTimeout(() => {
        window.close();
      }, 15000);
    }
  }
  console.log("[Bolt CAPTCHA] Content script loaded on:", window.location.href);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x1f3fd5);
  } else {
    _0x1f3fd5();
  }
})();
;
(function () {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x5a1bfc);
  } else {
    _0x5a1bfc();
  }
  function _0x5a1bfc() {
    const _0x38524c = document.getElementById("bolt-oauth-result");
    if (!_0x38524c) {
      return;
    }
    try {
      const _0x228dda = _0x38524c.getAttribute("data-tokens");
      if (_0x228dda) {
        const _0x4c974b = JSON.parse(_0x228dda);
        const _0x2b39ac = new URLSearchParams(window.location.search);
        const _0x5d998d = _0x2b39ac.get("state");
        const _0x5d4b01 = {
          action: "oauthTokenResult",
          state: _0x5d998d,
          tokens: _0x4c974b
        };
        chrome.runtime.sendMessage(_0x5d4b01);
      } else {
        chrome.runtime.sendMessage({
          action: "oauthTokenResult",
          error: "No tokens found in callback page"
        });
      }
    } catch (_0x4896a4) {
      console.error("Error parsing token data:", _0x4896a4);
      chrome.runtime.sendMessage({
        action: "oauthTokenResult",
        error: "Error parsing tokens from callback page"
      });
    }
  }
})();
;
chrome.runtime.onMessage.addListener((_0x57d6ba, _0x3eba59, _0xb6b585) => {
  if (_0x57d6ba.target === "export" && _0x57d6ba.action === "fetchProxy") {
    const _0x44c178 = _0x57d6ba.options || {};
    fetch(_0x57d6ba.url, _0x44c178).then(async _0x12d0ed => {
      const _0x4084c6 = await _0x12d0ed.text();
      const _0x6569e7 = {
        success: true,
        url: _0x12d0ed.url,
        status: _0x12d0ed.status,
        ok: _0x12d0ed.ok,
        text: _0x4084c6
      };
      _0xb6b585(_0x6569e7);
    }).catch(_0x3aa1a2 => {
      const _0x42eb25 = {
        success: false,
        error: _0x3aa1a2.message
      };
      _0xb6b585(_0x42eb25);
    });
    return true;
  }
});
;