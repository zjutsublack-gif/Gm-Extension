// Local agency edition. No activation key or paid account required.
const agencyAccess = true;
const agencySettings = Object.freeze({isLicensed:true, licenseKey:null, leadLimit:null, planTier:"Agency", scraping_allowed:"true", scraper_update_available:"false"});
function exportCell(value) {
  if (value == null) return "";
  return typeof value === "object" ? JSON.stringify(value) : value;
}
var a0_0x5a52a8 = Object.defineProperty;
var a0_0x577176 = Object.getOwnPropertyNames;
var a0_0x33161c = (_0x14b162, _0x4de3ef, _0x20ca81) => function _0x594d49() {
  if (_0x20ca81) {
    throw _0x20ca81[0];
  }
  try {
    if (_0x14b162) {
      _0x4de3ef = (0, _0x14b162[a0_0x577176(_0x14b162)[0]])(_0x14b162 = 0);
    }
    return _0x4de3ef;
  } catch (_0x36f576) {
    _0x20ca81 = [_0x36f576];
    throw _0x36f576;
  }
};
var a0_0x30a514 = (_0x4b3262, _0x2948e8) => {
  for (var _0x139a98 in _0x2948e8) {
    a0_0x5a52a8(_0x4b3262, _0x139a98, {
      get: _0x2948e8[_0x139a98],
      enumerable: true
    });
  }
};
async function a0_0x4239dc(_0x3dfe46, _0x509dcb) {
  if (!a0_0x28f873[_0x3dfe46]) {
    throw new Error("Unknown provider: " + _0x3dfe46);
  }
  const _0xca5dce = a0_0x28f873[_0x3dfe46].fetchUrl;
  const _0x41e0e3 = {
    key: _0x509dcb,
    action: "getbalance",
    json: 1
  };
  const _0x2275d2 = new URLSearchParams(_0x41e0e3);
  try {
    const _0x5650bf = await fetch(_0xca5dce + "?" + _0x2275d2.toString());
    const _0x56f41e = await _0x5650bf.json();
    if (_0x56f41e.status === 1) {
      return _0x56f41e.request;
    }
    const _0x6d16ef = {
      ERROR_WRONG_USER_KEY: "Wrong API Key - Please check your API key",
      ERROR_KEY_DOES_NOT_EXIST: "API Key does not exist",
      ERROR_ZERO_BALANCE: "Zero balance - Please top up your account",
      ERROR_IP_NOT_ALLOWED: "IP not allowed - Check your account settings",
      ERROR_IP_BANNED: "IP banned - Contact support"
    };
    const _0x1d3305 = _0x6d16ef[_0x56f41e.request] || _0x56f41e.request || "Unknown error";
    throw new Error(_0x1d3305);
  } catch (_0x28abcf) {
    console.error("[CaptchaSolver] Balance check failed:", _0x28abcf);
    throw _0x28abcf;
  }
}
var a0_0x28f873;
const a0_0x2951aa = {
  "Bolt's Google Maps Scraper 2.4.2/js/captcha-solver.js": function () {
    const _0x4e09d3 = {};
    _0x4e09d3.submitUrl = "https://2captcha.com/in.php";
    _0x4e09d3.fetchUrl = "https://2captcha.com/res.php";
    const _0x43306e = {};
    _0x43306e.submitUrl = "https://api.solvecaptcha.com/in.php";
    _0x43306e.fetchUrl = "https://api.solvecaptcha.com/res.php";
    const _0xa142c4 = {};
    _0xa142c4["2captcha"] = _0x4e09d3;
    _0xa142c4.solvecaptcha = _0x43306e;
    a0_0x28f873 = _0xa142c4;
  }
};
var a0_0x160ea8 = a0_0x33161c(a0_0x2951aa);
var a0_0x1aa669 = {};
const a0_0x5676e9 = {
  addLeads: () => a0_0xc58642,
  checkExistingPlaceIds: () => a0_0x2c2853,
  clearLeads: () => a0_0x4920e0,
  clearSessionState: () => a0_0x3bca45,
  deleteLeadsByKeyword: () => a0_0xc8550e,
  deleteScrapeHistory: () => a0_0xccac4e,
  generateUUID: () => a0_0x3ea5c5,
  getAllLeads: () => a0_0x34ef6b,
  getCounts: () => a0_0x4cfbd1,
  getFreeLeadsUsage: () => a0_0x373894,
  getHistoryByUUID: () => a0_0xc56ee4,
  getHistoryEntryById: () => a0_0x17594e,
  getLeadCount: () => a0_0xa7427f,
  getLeadsPaginated: () => a0_0x303e36,
  getScrapeHistory: () => a0_0x2e8e3a,
  getSessionState: () => a0_0x1b61ea,
  getSystemSetting: () => readSetting,
  migrateHistoryUUIDs: () => a0_0x348766,
  migrateLegacyStorage: () => a0_0xcbd692,
  openDb: () => a0_0x518a1f,
  removeSystemSetting: () => a0_0x356630,
  resetAllSyncStatus: () => a0_0x5dfbe6,
  resetFreeLeadsUsage: () => a0_0x287b9a,
  saveScrapeHistory: () => a0_0x514741,
  saveSessionState: () => a0_0x29703a,
  saveSystemSetting: () => saveSetting,
  updateFreeLeadsUsage: () => a0_0xa7ad8,
  updateHistoryEntry: () => a0_0x33e4ce,
  updateHistoryNote: () => a0_0x3ffb52,
  updateHistorySheetInfo: () => a0_0x1e1eaf,
  updateHistorySyncStatus: () => a0_0x51c71f
};
a0_0x30a514(a0_0x1aa669, a0_0x5676e9);
function a0_0x25bf9e(_0x2eaa5f) {
  const _0x2e2114 = JSON.stringify(_0x2eaa5f);
  return btoa(_0x2e2114.split("").reverse().join(""));
}
function a0_0xd66f8e(_0x575894) {
  try {
    const _0x20576c = atob(_0x575894);
    const _0x32c066 = _0x20576c.split("").reverse().join("");
    return JSON.parse(_0x32c066);
  } catch (_0x1b160f) {
    console.error("Decryption error:", _0x1b160f);
    return null;
  }
}
function a0_0x518a1f() {
  return new Promise((_0x6cfec1, _0x4349fd) => {
    if (a0_0xcc7040) {
      _0x6cfec1(a0_0xcc7040);
      return;
    }
    const _0x34dfbe = indexedDB.open(a0_0x4826d8, a0_0x4710c1);
    _0x34dfbe.onerror = _0x7234c5 => {
      _0x4349fd("IndexedDB error: " + _0x7234c5.target.error);
    };
    _0x34dfbe.onsuccess = _0x17cff0 => {
      a0_0xcc7040 = _0x17cff0.target.result;
      _0x6cfec1(a0_0xcc7040);
    };
    _0x34dfbe.onupgradeneeded = _0x5a3cf6 => {
      const _0x4a0aba = _0x5a3cf6.target.result;
      const _0x16ad51 = _0x5a3cf6.target.transaction;
      let _0x280715;
      if (!_0x4a0aba.objectStoreNames.contains(a0_0x3298f2)) {
        _0x280715 = _0x4a0aba.createObjectStore(a0_0x3298f2, {
          keyPath: "id",
          autoIncrement: true
        });
      } else {
        _0x280715 = _0x16ad51.objectStore(a0_0x3298f2);
      }
      const _0x2b6bba = {
        unique: false
      };
      function _0x3d820f(_0x387bf3, _0x1e798e, _0x2a734a, _0x4a0743 = _0x2b6bba) {
        try {
          if (!_0x387bf3.indexNames.contains(_0x1e798e)) {
            _0x387bf3.createIndex(_0x1e798e, _0x2a734a, _0x4a0743);
          }
        } catch (_0x4e972f) {
          console.warn("Index " + _0x1e798e + " might already exist:", _0x4e972f);
        }
      }
      {
        _0x3d820f(_0x280715, "keyword", "keyword");
        _0x3d820f(_0x280715, "name", "name");
        _0x3d820f(_0x280715, "placeId", "placeId");
        _0x3d820f(_0x280715, "fullAddress", "fullAddress");
        _0x3d820f(_0x280715, "streetAddress", "streetAddress");
        _0x3d820f(_0x280715, "city", "city");
        _0x3d820f(_0x280715, "zip", "zip");
        _0x3d820f(_0x280715, "municipality", "municipality");
        _0x3d820f(_0x280715, "state", "state");
        _0x3d820f(_0x280715, "country", "country");
        _0x3d820f(_0x280715, "timezone", "timezone");
        _0x3d820f(_0x280715, "latitude", "latitude");
        _0x3d820f(_0x280715, "longitude", "longitude");
        _0x3d820f(_0x280715, "coordinates", "coordinates");
        _0x3d820f(_0x280715, "phone", "phone");
        _0x3d820f(_0x280715, "phoneStandardFormat", "phoneStandardFormat");
        _0x3d820f(_0x280715, "website", "website");
        _0x3d820f(_0x280715, "cleanWebsiteUrl", "cleanWebsiteUrl");
        _0x3d820f(_0x280715, "domain", "domain");
        _0x3d820f(_0x280715, "firstCategory", "firstCategory");
        _0x3d820f(_0x280715, "secondCategory", "secondCategory");
        _0x3d820f(_0x280715, "claimedGoogleMyBusiness", "claimedGoogleMyBusiness");
        _0x3d820f(_0x280715, "reviewsCount", "reviewsCount");
        _0x3d820f(_0x280715, "averageRating", "averageRating");
        _0x3d820f(_0x280715, "businessStatus", "businessStatus");
        _0x3d820f(_0x280715, "kgmid", "kgmid");
        _0x3d820f(_0x280715, "googleFeatureId", "googleFeatureId");
        _0x3d820f(_0x280715, "cid", "cid");
        _0x3d820f(_0x280715, "cid", "cid");
        _0x3d820f(_0x280715, "utmSource", "utmSource");
        _0x3d820f(_0x280715, "utmMedium", "utmMedium");
        _0x3d820f(_0x280715, "utmCampaign", "utmCampaign");
        _0x3d820f(_0x280715, "email1", "email1");
        _0x3d820f(_0x280715, "email2", "email2");
        _0x3d820f(_0x280715, "facebook", "facebook");
        _0x3d820f(_0x280715, "instagram", "instagram");
        _0x3d820f(_0x280715, "linkedin", "linkedin");
        _0x3d820f(_0x280715, "youtube", "youtube");
        _0x3d820f(_0x280715, "tiktok", "tiktok");
        _0x3d820f(_0x280715, "twitter", "twitter");
        _0x3d820f(_0x280715, "yelp", "yelp");
        _0x3d820f(_0x280715, "favicon_url", "favicon_url");
        _0x3d820f(_0x280715, "logo_url", "logo_url");
        _0x3d820f(_0x280715, "facebook_pixel_id", "facebook_pixel_id");
        _0x3d820f(_0x280715, "gtm_container_id", "gtm_container_id");
      }
      if (!_0x4a0aba.objectStoreNames.contains(a0_0x59da79)) {
        _0x4a0aba.createObjectStore(a0_0x59da79, {
          keyPath: "id"
        });
      }
      if (!_0x4a0aba.objectStoreNames.contains(a0_0x49a408)) {
        const _0x48c67f = _0x4a0aba.createObjectStore(a0_0x49a408, {
          keyPath: "id",
          autoIncrement: true
        });
        _0x48c67f.createIndex("timestamp", "timestamp");
      }
      if (!_0x4a0aba.objectStoreNames.contains(a0_0x1add59)) {
        _0x4a0aba.createObjectStore(a0_0x1add59, {
          keyPath: "id"
        });
      }
    };
  });
}
async function a0_0x373894() {
  const _0x1a5bd6 = await a0_0x518a1f();
  return new Promise((_0x1843d1, _0x5e6c58) => {
    const _0x3e4b90 = _0x1a5bd6.transaction(a0_0x59da79, "readonly");
    const _0x23ec51 = _0x3e4b90.objectStore(a0_0x59da79);
    const _0x529e33 = _0x23ec51.get("stat_usage");
    _0x529e33.onerror = _0xbd24e5 => {
      _0x5e6c58("Error reading usage data: " + _0xbd24e5.target.error);
    };
    _0x529e33.onsuccess = _0x6d9961 => {
      const _0x455f90 = _0x6d9961.target.result;
      if (_0x455f90 && _0x455f90.data) {
        try {
          const _0x2e3496 = a0_0xd66f8e(_0x455f90.data);
          if (_0x2e3496) {
            _0x1843d1({
              freeLeadsLastDate: _0x2e3496.csv || null,
              freeLeadsUsed: _0x2e3496.excel || 0,
              freeLeadsLastReset: _0x2e3496.copy || new Date().toISOString()
            });
          } else {
            _0x1843d1({
              freeLeadsLastDate: null,
              freeLeadsUsed: 0,
              freeLeadsLastReset: new Date().toISOString()
            });
          }
        } catch (_0x1ba00b) {
          console.error("Data processing error:", _0x1ba00b);
          _0x1843d1({
            freeLeadsLastDate: null,
            freeLeadsUsed: 0,
            freeLeadsLastReset: new Date().toISOString()
          });
        }
      } else {
        _0x1843d1({
          freeLeadsLastDate: null,
          freeLeadsUsed: 0,
          freeLeadsLastReset: new Date().toISOString()
        });
      }
    };
  });
}
async function a0_0xa7ad8(_0x4fe562) {
  const _0x5ddde9 = await a0_0x518a1f();
  return new Promise((_0x22e702, _0xc2acc1) => {
    const _0x2ca8d2 = _0x5ddde9.transaction(a0_0x59da79, "readwrite");
    const _0x189c8c = _0x2ca8d2.objectStore(a0_0x59da79);
    const _0x331da8 = {
      csv: _0x4fe562.freeLeadsLastDate,
      excel: _0x4fe562.freeLeadsUsed,
      copy: _0x4fe562.freeLeadsLastReset
    };
    const _0x43a96d = _0x331da8;
    const _0x4f38da = a0_0x25bf9e(_0x43a96d);
    const _0x1f641a = {
      id: "stat_usage",
      data: _0x4f38da
    };
    const _0x41cd06 = _0x1f641a;
    const _0x50288e = _0x189c8c.put(_0x41cd06);
    _0x50288e.onerror = _0x50e5ef => {
      _0xc2acc1("Error updating usage data: " + _0x50e5ef.target.error);
    };
    _0x50288e.onsuccess = () => {
      _0x22e702();
    };
  });
}
async function a0_0x287b9a() {
  const _0x1974c7 = new Date().toISOString().split("T")[0];
  const _0x575562 = new Date().toISOString();
  const _0x1efbe3 = {
    freeLeadsLastDate: _0x1974c7,
    freeLeadsUsed: 0,
    freeLeadsLastReset: _0x575562
  };
  const _0x5b5b74 = _0x1efbe3;
  await a0_0xa7ad8(_0x5b5b74);
  return _0x5b5b74;
}
async function a0_0xc58642(_0x23785d) {
  return new Promise((_0x2e7ec1, _0x3df0a8) => {
    a0_0x518a1f().then(async _0x449360 => {
      if (_0x23785d && _0x23785d.length > 0) {
        try {
          let _0x42a8dd = function (_0x27ead4) {
            return new Promise(_0x1b99cc => {
              if (!_0x27ead4.placeId) {
                const _0x105fb3 = _0x19a083.index("name");
                const _0x38e4d0 = _0x105fb3.getAll(_0x27ead4.name);
                _0x38e4d0.onsuccess = _0x1154b8 => {
                  const _0x19b004 = _0x1154b8.target.result || [];
                  const _0x1f84c9 = _0x19b004.some(_0x5bc118 => _0x5bc118.kgmid && _0x27ead4.kgmid && _0x5bc118.kgmid === _0x27ead4.kgmid);
                  _0x1b99cc(_0x1f84c9);
                };
                _0x38e4d0.onerror = () => _0x1b99cc(false);
                return;
              }
              const _0x4fdd58 = _0x19a083.index("placeId");
              const _0x514b91 = _0x4fdd58.get(_0x27ead4.placeId);
              _0x514b91.onsuccess = _0x36a0c8 => {
                const _0x254f6d = _0x36a0c8.target.result;
                _0x1b99cc(!!_0x254f6d);
              };
              _0x514b91.onerror = () => _0x1b99cc(false);
            });
          };
          let _0x3ddacc = false;
          try {
            const _0x3ace83 = await readSetting("isLicensed");
            _0x3ddacc = _0x3ace83 === true;
          } catch (_0x251d36) {}
          const _0xfec1af = ["email1", "email2", "facebook", "instagram", "linkedin", "youtube", "tiktok", "twitter", "yelp", "kgmid", "google_knowledge_url", "google_place_id", "google_feature_id", "google_maps_url", "google_maps_review_url", "latitude", "longitude", "coordinates", "phone_standard_format", "utm_source", "utm_medium", "utm_campaign", "phone_tracking_attribution", "website_tracking_id", "hveid_tracking"];
          const _0x4c3b7d = _0x23785d.map(_0x284676 => {
            const _0x448b2d = {
              ..._0x284676
            };
            const _0x8fd08 = _0x448b2d;
            if (!_0x3ddacc) {
              _0xfec1af.forEach(_0xeaeaa6 => {
                _0x8fd08[_0xeaeaa6] &&= "Premium";
              });
            }
            return _0x8fd08;
          });
          const _0x154e67 = _0x449360.transaction(["leads"], "readwrite");
          const _0x19a083 = _0x154e67.objectStore("leads");
          let _0x3ef45a = 0;
          let _0x3f3786 = 0;
          const _0x26ba95 = _0x4c3b7d.map(async _0x185058 => {
            if (!_0x185058.name) {
              return new Promise(_0xeb391f => {
                const _0x1efcd5 = _0x19a083.add(_0x185058);
                _0x1efcd5.onsuccess = () => {
                  _0x3ef45a++;
                  _0xeb391f();
                };
                _0x1efcd5.onerror = () => {
                  _0x3f3786++;
                  _0xeb391f();
                };
              });
            }
            const _0x2ceffd = await _0x42a8dd(_0x185058);
            if (_0x2ceffd) {
              _0x3f3786++;
              return;
            }
            return new Promise(_0x4a948f => {
              const _0x358ebf = _0x19a083.add(_0x185058);
              _0x358ebf.onsuccess = () => {
                _0x3ef45a++;
                _0x4a948f();
              };
              _0x358ebf.onerror = () => {
                _0x3f3786++;
                _0x4a948f();
              };
            });
          });
          await Promise.all(_0x26ba95.filter(_0x49e4db => _0x49e4db));
          _0x154e67.oncomplete = () => {
            const _0x1b0492 = {
              added: _0x3ef45a,
              skipped: _0x3f3786
            };
            _0x2e7ec1(_0x1b0492);
          };
          _0x154e67.onerror = _0x2f4762 => {
            console.error("Error in transaction:", _0x2f4762.target.error);
            const _0x14b6e6 = {
              added: _0x3ef45a,
              skipped: _0x3f3786
            };
            _0x2e7ec1(_0x14b6e6);
          };
        } catch (_0x3ca64c) {
          console.error("Error in addLeads transaction:", _0x3ca64c);
          _0x2e7ec1({
            added: 0,
            skipped: 0
          });
        }
      } else {
        _0x2e7ec1({
          added: 0,
          skipped: 0
        });
      }
    }).catch(_0x91d350 => {
      console.error("Failed to open database:", _0x91d350);
      _0x2e7ec1({
        added: 0,
        skipped: 0
      });
    });
  });
}
async function a0_0x303e36(_0x2f4696, _0x473707) {
  const _0x3f9729 = await a0_0x518a1f();
  return new Promise((_0x328139, _0x2b7788) => {
    const _0x171100 = _0x3f9729.transaction(a0_0x3298f2, "readonly");
    const _0x5a8dfb = _0x171100.objectStore(a0_0x3298f2);
    const _0x5793ac = [];
    const _0x28e99d = (_0x2f4696 - 1) * _0x473707;
    let _0x324b5a = 0;
    let _0x34896f = false;
    const _0x578c8f = _0x5a8dfb.openCursor();
    _0x578c8f.onerror = _0xd2437 => {
      _0x2b7788("Cursor error: " + _0xd2437.target.error);
    };
    _0x578c8f.onsuccess = _0x1aea40 => {
      const _0x5b3bce = _0x1aea40.target.result;
      if (!_0x34896f && _0x28e99d > 0) {
        _0x34896f = true;
        _0x5b3bce?.advance(_0x28e99d);
        return;
      }
      if (_0x5b3bce && _0x5793ac.length < _0x473707) {
        _0x5793ac.push(_0x5b3bce.value);
        _0x5b3bce.continue();
      } else {
        _0x328139(_0x5793ac);
      }
    };
  });
}
async function a0_0xa7427f() {
  const _0x4b5f21 = await a0_0x518a1f();
  return new Promise((_0x59fa13, _0x2cb827) => {
    const _0x4b7793 = _0x4b5f21.transaction(a0_0x3298f2, "readonly");
    const _0x57def6 = _0x4b7793.objectStore(a0_0x3298f2);
    const _0x33b481 = _0x57def6.count();
    _0x33b481.onerror = _0x29d69e => {
      _0x2cb827("Count error: " + _0x29d69e.target.error);
    };
    _0x33b481.onsuccess = () => {
      _0x59fa13(_0x33b481.result);
    };
  });
}
async function a0_0x4cfbd1() {
  const _0x28c60c = await a0_0x518a1f();
  return new Promise((_0x23f660, _0x44cc2) => {
    const _0xcae8c0 = _0x28c60c.transaction(a0_0x3298f2, "readonly");
    const _0x42c861 = _0xcae8c0.objectStore(a0_0x3298f2);
    let _0x3e606e = 0;
    let _0x59c442 = 0;
    let _0xa57f5 = 0;
    const _0x49eeb7 = _0x42c861.openCursor();
    _0x49eeb7.onerror = _0xe60d2d => {
      _0x44cc2("Cursor error during counts: " + _0xe60d2d.target.error);
    };
    _0x49eeb7.onsuccess = _0x311bb4 => {
      const _0x4bdf4b = _0x311bb4.target.result;
      if (_0x4bdf4b) {
        _0x3e606e++;
        if (_0x4bdf4b.value.email1) {
          _0x59c442++;
        }
        if (_0x4bdf4b.value.email2) {
          _0x59c442++;
        }
        if (_0x4bdf4b.value.phone) {
          _0xa57f5++;
        }
        _0x4bdf4b.continue();
      } else {
        const _0x2a59c9 = {
          total: _0x3e606e,
          emailCount: _0x59c442,
          phoneCount: _0xa57f5
        };
        _0x23f660(_0x2a59c9);
      }
    };
  });
}
async function a0_0x34ef6b() {
  const _0x54126e = await a0_0x518a1f();
  return new Promise((_0x53c124, _0x59ae22) => {
    const _0x570233 = _0x54126e.transaction(a0_0x3298f2, "readonly");
    const _0x362412 = _0x570233.objectStore(a0_0x3298f2);
    const _0x16147f = _0x362412.getAll();
    _0x16147f.onerror = _0x37a71a => {
      _0x59ae22("getAll error: " + _0x37a71a.target.error);
    };
    _0x16147f.onsuccess = () => {
      _0x53c124(_0x16147f.result);
    };
  });
}
async function a0_0x4920e0() {
  const _0x5846b2 = await a0_0x518a1f();
  return new Promise((_0x4d04f1, _0x102751) => {
    const _0x875b39 = _0x5846b2.transaction(a0_0x3298f2, "readwrite");
    const _0x1b6dc1 = _0x875b39.objectStore(a0_0x3298f2);
    const _0x7aab6f = _0x1b6dc1.clear();
    _0x7aab6f.onerror = _0x58d7b4 => {
      _0x102751("Clear error: " + _0x58d7b4.target.error);
    };
    _0x7aab6f.onsuccess = () => {
      _0x4d04f1();
    };
    _0x875b39.oncomplete = () => {};
    _0x875b39.onerror = _0x5a1b87 => {};
  });
}
function a0_0x3ea5c5() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (_0x75db2a) {
    var _0x5089fa = Math.random() * 16 | 0;
    var _0x3f0f09 = _0x75db2a == "x" ? _0x5089fa : _0x5089fa & 3 | 8;
    return _0x3f0f09.toString(16);
  });
}
async function a0_0x514741(_0x3ad764) {
  const _0x6fb60b = await a0_0x518a1f();
  return new Promise((_0xa80637, _0x3e7c4) => {
    const _0xd5a0cc = _0x6fb60b.transaction(a0_0x49a408, "readwrite");
    const _0x3289f8 = _0xd5a0cc.objectStore(a0_0x49a408);
    const _0x3ed87c = {
      uuid: _0x3ad764.uuid || a0_0x3ea5c5(),
      leads: _0x3ad764.leads,
      timestamp: _0x3ad764.timestamp || new Date().toISOString(),
      keywordCount: _0x3ad764.keywordCount || 0,
      note: _0x3ad764.note || "",
      _driveFileId: _0x3ad764._driveFileId || null,
      googleSheetId: _0x3ad764.googleSheetId || null,
      googleSheetUrl: _0x3ad764.googleSheetUrl || null,
      _syncStatus: _0x3ad764._syncStatus || "local"
    };
    if (_0x3ad764.id) {
      _0x3ed87c.id = _0x3ad764.id;
    }
    const _0x37f41e = _0x3289f8.put(_0x3ed87c);
    _0x37f41e.onerror = _0x4ce35b => {
      _0x3e7c4("Error saving history: " + _0x4ce35b.target.error);
    };
    _0x37f41e.onsuccess = _0x3ce68c => {
      _0xa80637(_0x3ce68c.target.result);
    };
  });
}
async function a0_0x348766() {
  const _0x39366a = await readSetting("historyUUIDMigrationDone");
  if (_0x39366a) {
    return;
  }
  const _0x4a1352 = await a0_0x518a1f();
  return new Promise((_0x215fb6, _0x18f0af) => {
    const _0xc251f = _0x4a1352.transaction(a0_0x49a408, "readwrite");
    const _0x143646 = _0xc251f.objectStore(a0_0x49a408);
    const _0x3bff10 = _0x143646.openCursor();
    _0x3bff10.onsuccess = _0x2a9a51 => {
      const _0x3f5944 = _0x2a9a51.target.result;
      if (_0x3f5944) {
        const _0x59c091 = _0x3f5944.value;
        if (!_0x59c091.uuid) {
          _0x59c091.uuid = a0_0x3ea5c5();
          _0x3f5944.update(_0x59c091);
        }
        _0x3f5944.continue();
      } else {
        saveSetting("historyUUIDMigrationDone", true);
        _0x215fb6();
      }
    };
    _0x3bff10.onerror = _0x13aaf0 => _0x18f0af("Error migrating UUIDs: " + _0x13aaf0.target.error);
  });
}
async function a0_0xc56ee4(_0x46ee06) {
  const _0x3b0f4d = await a0_0x518a1f();
  return new Promise((_0x30c9b7, _0x1ebb2b) => {
    const _0x475781 = _0x3b0f4d.transaction(a0_0x49a408, "readonly");
    const _0x4af525 = _0x475781.objectStore(a0_0x49a408);
    const _0x11b4ff = _0x4af525.openCursor();
    _0x11b4ff.onsuccess = _0x58296c => {
      const _0x474d28 = _0x58296c.target.result;
      if (_0x474d28) {
        if (_0x474d28.value.uuid === _0x46ee06) {
          _0x30c9b7(_0x474d28.value);
        } else {
          _0x474d28.continue();
        }
      } else {
        _0x30c9b7(null);
      }
    };
    _0x11b4ff.onerror = _0x6c9cbc => _0x1ebb2b("Error searching history by UUID: " + _0x6c9cbc.target.error);
  });
}
async function a0_0x2e8e3a(_0x5e16dc = null, _0x2d3e3b = null) {
  const _0x1d0405 = await a0_0x518a1f();
  return new Promise((_0x20dff4, _0x205dae) => {
    const _0x121b36 = _0x1d0405.transaction(a0_0x49a408, "readonly");
    const _0x478784 = _0x121b36.objectStore(a0_0x49a408);
    const _0x561300 = _0x478784.index("timestamp");
    const _0x41f078 = _0x561300.openCursor(null, "prev");
    const _0x4296f4 = [];
    let _0x43107b = 0;
    _0x41f078.onerror = _0x31a7fc => {
      _0x205dae("Error reading history: " + _0x31a7fc.target.error);
    };
    _0x41f078.onsuccess = _0x5c8f5b => {
      const _0x336fe6 = _0x5c8f5b.target.result;
      if (_0x336fe6 && (!_0x5e16dc || _0x43107b < _0x5e16dc)) {
        let _0x140ccc = true;
        if (_0x2d3e3b) {
          const _0x5a04cc = new Date(_0x336fe6.value.timestamp);
          if (_0x2d3e3b.from) {
            const _0x4392b2 = new Date(_0x2d3e3b.from);
            _0x4392b2.setHours(0, 0, 0, 0);
            _0x140ccc = _0x140ccc && _0x5a04cc >= _0x4392b2;
          }
          if (_0x2d3e3b.to) {
            const _0x23c612 = new Date(_0x2d3e3b.to);
            _0x23c612.setHours(23, 59, 59, 999);
            _0x140ccc = _0x140ccc && _0x5a04cc <= _0x23c612;
          }
        }
        if (_0x140ccc) {
          _0x4296f4.push(_0x336fe6.value);
          _0x43107b++;
        }
        _0x336fe6.continue();
      } else {
        _0x20dff4(_0x4296f4);
      }
    };
  });
}
async function a0_0x17594e(_0x5b5fc1) {
  const _0x1fc088 = await a0_0x518a1f();
  return new Promise((_0x4202e2, _0x1f2852) => {
    const _0x46549b = _0x1fc088.transaction(a0_0x49a408, "readonly");
    const _0x5dfe0c = _0x46549b.objectStore(a0_0x49a408);
    const _0x3e55e5 = _0x5dfe0c.get(_0x5b5fc1);
    _0x3e55e5.onerror = _0x5d094c => {
      _0x1f2852("Error getting history entry: " + _0x5d094c.target.error);
    };
    _0x3e55e5.onsuccess = _0x495771 => {
      _0x4202e2(_0x495771.target.result || null);
    };
  });
}
async function a0_0x33e4ce(_0x9e22d4, _0x1f6fe9, _0x3160bb, _0x4e531c) {
  const _0x97411c = await a0_0x518a1f();
  return new Promise((_0x5d508f, _0x5334bd) => {
    const _0x5d9768 = _0x97411c.transaction(a0_0x49a408, "readwrite");
    const _0x2577ae = _0x5d9768.objectStore(a0_0x49a408);
    const _0x4f0056 = _0x2577ae.get(_0x9e22d4);
    _0x4f0056.onerror = _0x5f574c => {
      _0x5334bd("Error getting history entry: " + _0x5f574c.target.error);
    };
    _0x4f0056.onsuccess = _0x358cf2 => {
      const _0x2dd304 = _0x358cf2.target.result;
      if (!_0x2dd304) {
        _0x5334bd("History entry not found");
        return;
      }
      _0x2dd304.leads = _0x1f6fe9;
      if (_0x3160bb !== undefined) {
        _0x2dd304.keywordCount = _0x3160bb;
      }
      if (_0x4e531c !== undefined) {
        _0x2dd304.note = _0x4e531c;
      }
      const _0xf1cdbf = _0x2577ae.put(_0x2dd304);
      _0xf1cdbf.onerror = _0x5f3697 => {
        _0x5334bd("Error updating history entry: " + _0x5f3697.target.error);
      };
      _0xf1cdbf.onsuccess = () => {
        _0x5d508f();
      };
    };
  });
}
async function a0_0x3ffb52(_0x2564f1, _0x3a7f1a) {
  const _0x1379a1 = await a0_0x518a1f();
  return new Promise((_0x35278f, _0x57574b) => {
    const _0x4708ba = _0x1379a1.transaction(a0_0x49a408, "readwrite");
    const _0x13f9f0 = _0x4708ba.objectStore(a0_0x49a408);
    const _0x4882f9 = _0x13f9f0.get(_0x2564f1);
    _0x4882f9.onerror = _0x44ae0b => {
      _0x57574b("Error getting history entry: " + _0x44ae0b.target.error);
    };
    _0x4882f9.onsuccess = _0x13456c => {
      const _0x5efcb9 = _0x13456c.target.result;
      if (!_0x5efcb9) {
        _0x57574b("History entry not found");
        return;
      }
      _0x5efcb9.note = _0x3a7f1a;
      const _0x21d2ba = _0x13f9f0.put(_0x5efcb9);
      _0x21d2ba.onerror = _0x1d23a8 => {
        _0x57574b("Error updating history note: " + _0x1d23a8.target.error);
      };
      _0x21d2ba.onsuccess = () => {
        _0x35278f();
      };
    };
  });
}
async function a0_0xccac4e(_0x1a35f2) {
  const _0x392189 = await a0_0x518a1f();
  return new Promise((_0x41ee14, _0x5c6d5a) => {
    const _0x3dfbb9 = _0x392189.transaction(a0_0x49a408, "readwrite");
    const _0x927bd8 = _0x3dfbb9.objectStore(a0_0x49a408);
    const _0x27f73a = _0x927bd8.delete(_0x1a35f2);
    _0x27f73a.onerror = _0xc36d98 => {
      _0x5c6d5a("Error deleting history: " + _0xc36d98.target.error);
    };
    _0x27f73a.onsuccess = () => {
      _0x41ee14();
    };
  });
}
async function a0_0xc8550e(_0x5da17c) {
  const _0x1c129d = await a0_0x518a1f();
  return new Promise((_0x241e8c, _0x2bfc99) => {
    const _0x402bf6 = _0x1c129d.transaction(a0_0x3298f2, "readwrite");
    const _0x3af739 = _0x402bf6.objectStore(a0_0x3298f2);
    const _0x4a3493 = _0x3af739.index("keyword");
    let _0x51ef36 = 0;
    const _0x525e05 = _0x4a3493.getAll(_0x5da17c);
    _0x525e05.onerror = _0x5cdfdd => {
      _0x2bfc99("Error getting leads by keyword: " + _0x5cdfdd.target.error);
    };
    _0x525e05.onsuccess = _0x5c80c4 => {
      const _0x431fbe = _0x5c80c4.target.result || [];
      const _0x55ba2b = _0x431fbe.map(_0x33f639 => {
        return new Promise((_0x287e46, _0x5801d9) => {
          const _0x2f26db = _0x3af739.delete(_0x33f639.id);
          _0x2f26db.onerror = () => _0x5801d9(_0x2f26db.error);
          _0x2f26db.onsuccess = () => {
            _0x51ef36++;
            _0x287e46();
          };
        });
      });
      Promise.all(_0x55ba2b).then(() => _0x241e8c(_0x51ef36)).catch(_0x57d8b7 => _0x2bfc99("Error deleting leads: " + _0x57d8b7));
    };
  });
}
async function a0_0x29703a(_0x1e2b90) {
  const _0x44bfe1 = await a0_0x518a1f();
  return new Promise((_0x5cb7a1, _0x5008f1) => {
    const _0x2c4caf = _0x44bfe1.transaction(a0_0x1add59, "readwrite");
    const _0x1035f4 = _0x2c4caf.objectStore(a0_0x1add59);
    const _0x4104bf = {
      id: 1,
      historyId: _0x1e2b90.historyId,
      keywords: _0x1e2b90.keywords,
      currentIndex: _0x1e2b90.currentIndex,
      totalLeads: _0x1e2b90.totalLeads || 0,
      totalLeadsProcessed: _0x1e2b90.totalLeadsProcessed || 0,
      uniqueLeads: _0x1e2b90.uniqueLeads || 0,
      leadsScraped: _0x1e2b90.leadsScraped || 0,
      elapsedTime: _0x1e2b90.elapsedTime || 0,
      gridIndex: _0x1e2b90.gridIndex || 0,
      totalGrids: _0x1e2b90.totalGrids || 1,
      timestamp: new Date().toISOString(),
      status: _0x1e2b90.status || "active"
    };
    const _0x105a38 = _0x1035f4.put(_0x4104bf);
    _0x105a38.onerror = _0x20a0d3 => {
      console.error("[db.js] saveSessionState error:", _0x20a0d3.target.error);
      _0x5008f1("Error saving session state: " + _0x20a0d3.target.error);
    };
    _0x105a38.onsuccess = () => {
      _0x5cb7a1();
    };
  });
}
async function a0_0x1b61ea() {
  const _0x13b26e = await a0_0x518a1f();
  return new Promise((_0x1b893d, _0x186983) => {
    const _0x41025e = _0x13b26e.transaction(a0_0x1add59, "readonly");
    const _0x123159 = _0x41025e.objectStore(a0_0x1add59);
    const _0x50fd83 = _0x123159.get(1);
    _0x50fd83.onerror = _0x501c91 => {
      console.error("[db.js] getSessionState error:", _0x501c91.target.error);
      _0x186983("Error getting session state: " + _0x501c91.target.error);
    };
    _0x50fd83.onsuccess = _0x2b701d => {
      const _0x114d93 = _0x2b701d.target.result;
      if (_0x114d93) {
        console.log("[db.js] Session state retrieved:", _0x114d93);
      }
      _0x1b893d(_0x114d93 || null);
    };
  });
}
async function a0_0x3bca45() {
  const _0x552d24 = await a0_0x518a1f();
  return new Promise((_0x348905, _0x3f2a89) => {
    const _0x2f1749 = _0x552d24.transaction(a0_0x1add59, "readwrite");
    const _0x1096ac = _0x2f1749.objectStore(a0_0x1add59);
    const _0x5150f7 = _0x1096ac.delete(1);
    _0x5150f7.onerror = _0x27a2d5 => {
      console.error("[db.js] clearSessionState error:", _0x27a2d5.target.error);
      _0x3f2a89("Error clearing session state: " + _0x27a2d5.target.error);
    };
    _0x5150f7.onsuccess = () => {
      _0x348905();
    };
  });
}
async function a0_0x2c2853(_0x15241f) {
  if (!_0x15241f || _0x15241f.length === 0) {
    return new Set();
  }
  const _0x127893 = await a0_0x518a1f();
  return new Promise((_0x4fb369, _0x19bd9b) => {
    const _0x500b30 = new Set();
    const _0x28ccf7 = _0x127893.transaction(a0_0x3298f2, "readonly");
    const _0x183456 = _0x28ccf7.objectStore(a0_0x3298f2);
    if (!_0x183456.indexNames.contains("placeId")) {
      console.warn("[db.js] placeId index not found, returning empty set");
      _0x4fb369(_0x500b30);
      return;
    }
    const _0x25f96f = _0x183456.index("placeId");
    let _0x4991d1 = _0x15241f.length;
    _0x15241f.forEach(_0x5564c3 => {
      if (!_0x5564c3) {
        _0x4991d1--;
        if (_0x4991d1 === 0) {
          _0x4fb369(_0x500b30);
        }
        return;
      }
      const _0x4a296c = _0x25f96f.get(_0x5564c3);
      _0x4a296c.onsuccess = _0x1d23b9 => {
        if (_0x1d23b9.target.result) {
          _0x500b30.add(_0x5564c3);
        }
        _0x4991d1--;
        if (_0x4991d1 === 0) {
          _0x4fb369(_0x500b30);
        }
      };
      _0x4a296c.onerror = () => {
        _0x4991d1--;
        if (_0x4991d1 === 0) {
          _0x4fb369(_0x500b30);
        }
      };
    });
    if (_0x4991d1 === 0) {
      _0x4fb369(_0x500b30);
    }
  });
}
async function a0_0x1e1eaf(_0x2568d1, _0x47cc2d, _0x3372dd) {
  const _0x58689b = await a0_0x518a1f();
  return new Promise((_0xb9aeb7, _0x53a81f) => {
    const _0x219de1 = _0x58689b.transaction(a0_0x49a408, "readwrite");
    const _0x28f58b = _0x219de1.objectStore(a0_0x49a408);
    const _0x52b84 = _0x28f58b.get(_0x2568d1);
    _0x52b84.onerror = _0x1ce992 => _0x53a81f("Error getting history entry: " + _0x1ce992.target.error);
    _0x52b84.onsuccess = _0x2b057a => {
      const _0x2fc5a8 = _0x2b057a.target.result;
      if (!_0x2fc5a8) {
        _0x53a81f("History entry not found");
        return;
      }
      _0x2fc5a8.googleSheetId = _0x47cc2d;
      _0x2fc5a8.googleSheetUrl = _0x3372dd;
      _0x2fc5a8._syncStatus = "synced";
      const _0x8afcf3 = _0x28f58b.put(_0x2fc5a8);
      _0x8afcf3.onerror = _0x21b21e => _0x53a81f("Error updating history: " + _0x21b21e.target.error);
      _0x8afcf3.onsuccess = () => _0xb9aeb7();
    };
  });
}
async function a0_0x51c71f(_0x39e7ff, _0x530087) {
  const _0x18d275 = await a0_0x518a1f();
  return new Promise((_0x1ac058, _0x518b9f) => {
    const _0x215037 = _0x18d275.transaction(a0_0x49a408, "readwrite");
    const _0x1c8438 = _0x215037.objectStore(a0_0x49a408);
    const _0x45f072 = _0x1c8438.get(_0x39e7ff);
    _0x45f072.onerror = _0x4deafa => _0x518b9f("Error getting history entry: " + _0x4deafa.target.error);
    _0x45f072.onsuccess = _0x16cbde => {
      const _0x56f3fc = _0x16cbde.target.result;
      if (!_0x56f3fc) {
        _0x518b9f("History entry not found");
        return;
      }
      _0x56f3fc._driveFileId = _0x530087;
      _0x56f3fc._syncStatus = "synced";
      const _0x2ebc13 = _0x1c8438.put(_0x56f3fc);
      _0x2ebc13.onerror = _0x506635 => _0x518b9f("Error updating history: " + _0x506635.target.error);
      _0x2ebc13.onsuccess = () => _0x1ac058();
    };
  });
}
async function a0_0x5dfbe6() {
  const _0x5ba002 = await a0_0x518a1f();
  return new Promise((_0x2463ee, _0x1c5a01) => {
    const _0x5a839d = _0x5ba002.transaction(a0_0x49a408, "readwrite");
    const _0x46e0f4 = _0x5a839d.objectStore(a0_0x49a408);
    const _0x2ce754 = _0x46e0f4.openCursor();
    _0x2ce754.onsuccess = _0xaba932 => {
      const _0x285cd6 = _0xaba932.target.result;
      if (_0x285cd6) {
        const _0x49ca38 = _0x285cd6.value;
        if (_0x49ca38._syncStatus === "synced" || _0x49ca38.googleSheetId || _0x49ca38._driveFileId) {
          _0x49ca38._syncStatus = "local";
          _0x49ca38._driveFileId = null;
          _0x49ca38.googleSheetId = null;
          _0x49ca38.googleSheetUrl = null;
          _0x285cd6.update(_0x49ca38);
        }
        _0x285cd6.continue();
      } else {
        _0x2463ee();
      }
    };
    _0x2ce754.onerror = _0x1c0f24 => _0x1c5a01("Error resetting sync status: " + _0x1c0f24.target.error);
  });
}
async function readSetting(_0x23d149) {
  if (Object.hasOwn(agencySettings, _0x23d149)) return agencySettings[_0x23d149];
  const _0x2369e5 = a0_0x2c8137[_0x23d149] || _0x23d149;
  const _0x2984ce = await a0_0x518a1f();
  return new Promise(_0x4b45f5 => {
    const _0x4fd2ce = _0x2984ce.transaction(a0_0x59da79, "readonly");
    const _0xc64e66 = _0x4fd2ce.objectStore(a0_0x59da79);
    const _0x226c83 = _0xc64e66.get(_0x2369e5);
    _0x226c83.onsuccess = () => {
      const _0x10b40e = _0x226c83.result;
      if (_0x10b40e && _0x10b40e.data) {
        const _0x4c443c = a0_0xd66f8e(_0x10b40e.data);
        _0x4b45f5(_0x4c443c);
      } else {
        _0x4b45f5(null);
      }
    };
    _0x226c83.onerror = () => _0x4b45f5(null);
  });
}
async function saveSetting(_0x5d2e04, _0x4acc68) {
  if (_0x4acc68 === undefined) {
    return;
  }
  const _0x4288ab = a0_0x2c8137[_0x5d2e04] || _0x5d2e04;
  const _0x114902 = await a0_0x518a1f();
  const _0x1719ca = a0_0x25bf9e(_0x4acc68);
  return new Promise((_0x14a65c, _0x123e8c) => {
    const _0x5db24c = _0x114902.transaction(a0_0x59da79, "readwrite");
    const _0x43496e = _0x5db24c.objectStore(a0_0x59da79);
    const _0x2a0f16 = {
      id: _0x4288ab,
      data: _0x1719ca
    };
    const _0x5f374a = _0x43496e.put(_0x2a0f16);
    _0x5f374a.onsuccess = () => {
      a0_0xb43627(_0x5d2e04, _0x4acc68);
      _0x14a65c();
    };
    _0x5f374a.onerror = _0x235f76 => _0x123e8c("Error saving system setting: " + _0x235f76.target.error);
  });
}
async function a0_0x356630(_0x3f4a3c) {
  const _0x4f042b = a0_0x2c8137[_0x3f4a3c] || _0x3f4a3c;
  const _0x406b31 = await a0_0x518a1f();
  return new Promise((_0x219e0f, _0x35d515) => {
    const _0x55d1b1 = _0x406b31.transaction(a0_0x59da79, "readwrite");
    const _0x321336 = _0x55d1b1.objectStore(a0_0x59da79);
    const _0xf99799 = _0x321336.delete(_0x4f042b);
    _0xf99799.onsuccess = () => {
      a0_0xb43627(_0x3f4a3c, null);
      _0x219e0f();
    };
    _0xf99799.onerror = _0x34f791 => _0x35d515("Error removing system setting: " + _0x34f791.target.error);
  });
}
function a0_0xb43627(_0x1e5c12, _0x39c805) {
  if (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.sendMessage) {
    try {
      const _0x29c40b = {
        action: "system_setting_changed",
        key: _0x1e5c12,
        newValue: _0x39c805
      };
      chrome.runtime.sendMessage(_0x29c40b).catch(() => {});
    } catch (_0x1a4fa4) {}
  }
}
async function a0_0xcbd692() {
  try {
    const _0x392499 = indexedDB.open("BoltAuthDB", 1);
    _0x392499.onsuccess = _0x110eee => {
      const _0xeef21f = _0x110eee.target.result;
      if (_0xeef21f.objectStoreNames.contains("google_tokens")) {
        const _0x3b8f26 = _0xeef21f.transaction("google_tokens", "readonly");
        const _0x48346c = _0x3b8f26.objectStore("google_tokens");
        const _0x19d3cc = _0x48346c.get("googleRefreshToken");
        _0x19d3cc.onsuccess = async () => {
          if (_0x19d3cc.result && _0x19d3cc.result.token) {
            await saveSetting("googleRefreshToken", _0x19d3cc.result.token);
          }
        };
        const _0x491fbe = _0x48346c.get("googleAuthState");
        _0x491fbe.onsuccess = async () => {
          if (_0x491fbe.result && _0x491fbe.result.token) {
            await saveSetting("googleAuthState", _0x491fbe.result.token);
          }
        };
        _0x3b8f26.oncomplete = () => _0xeef21f.close();
      } else {
        _0xeef21f.close();
      }
    };
  } catch (_0x34c548) {}
  try {
    const _0x573cdf = ["captchaProvider", "captchaApiKey_2captcha", "captchaApiKey_solvecaptcha"];
    const _0x5e4b58 = Object.keys(a0_0x2c8137).filter(_0x23e0af => !_0x573cdf.includes(_0x23e0af));
    const _0x60762b = await chrome.storage.local.get(_0x5e4b58);
    for (const [_0x1af96c, _0x4b3d61] of Object.entries(_0x60762b)) {
      if (_0x4b3d61 !== undefined) {
        await saveSetting(_0x1af96c, _0x4b3d61);
        await chrome.storage.local.remove(_0x1af96c);
      }
    }
  } catch (_0x1be186) {}
  try {
    const _0x37d4d3 = await readSetting("scraperKeysMigrationDone");
    if (!_0x37d4d3) {
      const _0x1b5720 = ["scraper_tutorial_video", "scraper_fix_video", "scraper_local_url", "scraper_update_available", "scraper_update_version", "scraper_update_url", "scraper_update_notes", "scraper_update_date", "scraper_update_remind_later", "scraper_plan_pricing", "scraper_coupon_info", "scraper_product_ids", "scraper_free_leads_limit", "scraper_free_keywords_limit"];
      const _0xd93715 = await a0_0x518a1f();
      for (const _0x589f91 of _0x1b5720) {
        const _0x272acd = a0_0x2c8137[_0x589f91];
        if (!_0x272acd) {
          continue;
        }
        const _0x559cc0 = await new Promise(_0x1de304 => {
          const _0x5dc1a1 = _0xd93715.transaction(a0_0x59da79, "readonly");
          const _0x4517c0 = _0x5dc1a1.objectStore(a0_0x59da79);
          const _0x5ba784 = _0x4517c0.get(_0x589f91);
          _0x5ba784.onsuccess = () => _0x1de304(_0x5ba784.result !== undefined ? _0x5ba784.result : null);
          _0x5ba784.onerror = () => _0x1de304(null);
        });
        if (_0x559cc0 !== null) {
          await saveSetting(_0x589f91, _0x559cc0);
          await new Promise(_0x141c5e => {
            const _0x4a7d5d = _0xd93715.transaction(a0_0x59da79, "readwrite");
            const _0x41df7a = _0x4a7d5d.objectStore(a0_0x59da79);
            _0x41df7a.delete(_0x589f91);
            _0x4a7d5d.oncomplete = () => _0x141c5e();
            _0x4a7d5d.onerror = () => _0x141c5e();
          });
        }
      }
      await saveSetting("scraperKeysMigrationDone", true);
    }
  } catch (_0x214180) {}
}
var a0_0x4826d8;
var a0_0x3298f2;
var a0_0x59da79;
var a0_0x49a408;
var a0_0x1add59;
var a0_0x4710c1;
var a0_0xcc7040;
var a0_0x2c8137;
var a0_0x1bb0b7 = a0_0x33161c({
  "Bolt's Google Maps Scraper 2.4.2/js/db.js"() {
    a0_0x4826d8 = "GoogleMapsDB";
    a0_0x3298f2 = "leads";
    a0_0x59da79 = "export";
    a0_0x49a408 = "scrape_history";
    a0_0x1add59 = "scraping_session";
    a0_0x4710c1 = 11;
    a0_0xcc7040 = null;
    a0_0x2c8137 = {
      googleRefreshToken: "_grt_v2",
      googleAuthState: "_gst_v2",
      emailNotificationsEnabled: "_en_on",
      recipientEmail: "_en_to",
      autoSaveEnabled: "_as_on",
      autoSaveInterval: "_as_iv",
      autoDownloadOnComplete: "_ad_oc",
      scraperName: "_scr_nm",
      customFilename: "_scr_fn",
      captchaProvider: "_cpt_pv",
      captchaApiKey_2captcha: "_cpt_k1",
      captchaApiKey_solvecaptcha: "_cpt_k2",
      exactCategoryMatchEnabled: "_cat_ex",
      exactCategoryText: "_cat_tx",
      _st: "_sc_st",
      _ch: "_sc_ch",
      _ss: "_sc_ss",
      _ss_ts: "_sc_ts",
      ctrlBShortcutEnabled: "_kb_cb",
      telegramSendCsvEnabled: "_tg_csv",
      telegramChatId: "_tg_cid",
      telegramUsername: "_tg_usr",
      telegramLastUpdateId: "_tg_uid",
      customExportOnlyNoWebsite: "_ef_nw",
      customExportOnlyNotClaimed: "_ef_nc",
      customExportFields: "_ef_fld",
      ultraModeEnabled: "_um_on",
      scrapeWebsiteEnabled: "_sw_on",
      deviceId: "_dev_id",
      isLicensed: "_lic_on",
      licenseKey: "_lic_ky",
      licenseExpiry: "_lic_ex",
      planTier: "_lic_pt",
      leadLimit: "_lic_ll",
      usageCount: "_lic_uc",
      periodStart: "_lic_ps",
      maxDevices: "_lic_md",
      devicesUsed: "_lic_du",
      bonusCreditsRemaining: "_lic_bc",
      subscriptionId: "_lic_si",
      cancelAtNextBillingDate: "_lic_cn",
      cancelledAt: "_lic_ca",
      customerName: "_lic_nm",
      customerEmail: "_lic_em",
      dodoCustomerId: "_lic_dc",
      dodoPaymentId: "_lic_dp",
      googleAutoSyncEnabled: "_gs_as",
      googleCloudSyncEnabled: "_gs_cs",
      driveHistoryFolderId: "_dv_fid",
      totalLeadsProcessed: "_tlp_ct",
      oauthState: "_oa_st",
      deviceIdentifier: "_dev_id2",
      licenseUsage: "_lic_usg",
      scrapeWebsiteEnabled: "_sw_en",
      ultraModeEnabled: "_um_en",
      exactCategoryMatchEnabled: "_ecm_en",
      telegramSendCsvEnabled: "_tg_csv",
      dodoSubscriptionStatus: "_dodo_ss",
      proTrialLimitReached: "_ptl_r",
      customerName: "_cust_n",
      customerEmail: "_cust_e",
      googleAutoSyncEnabled: "_gas_en",
      googleCloudSyncEnabled: "_gcs_en",
      keepAlivePing: "_ka_p",
      status: "_sts",
      historyUUIDMigrationDone: "_h_uuid_m",
      scraperKeysMigrationDone: "_scr_mig",
      scraper_tutorial_video: "_scr_tv",
      scraper_fix_video: "_scr_fv",
      scraper_local_url: "_scr_lu",
      scraper_update_available: "_scr_ua",
      scraper_update_version: "_scr_uv",
      scraper_update_url: "_scr_uu",
      scraper_update_notes: "_scr_un",
      scraper_update_date: "_scr_ud",
      scraper_update_remind_later: "_scr_rl",
      scraper_plan_pricing: "_scr_pp",
      scraper_coupon_info: "_scr_ci",
      scraper_product_ids: "_scr_pi",
      scraper_free_leads_limit: "_scr_fll",
      scraper_free_keywords_limit: "_scr_fkl"
    };
  }
});
async function a0_0x5878d2(_0x1a6bcb) {
  return new Promise(_0x225970 => setTimeout(_0x225970, _0x1a6bcb));
}
async function a0_0x21121a(_0x47789a, _0x1b3484 = {}) {
  await chrome.runtime.sendMessage({
    action: "ensureOffscreen"
  }).catch(() => {});
  const _0x225e16 = {
    target: "export",
    action: "fetchProxy",
    url: _0x47789a,
    options: _0x1b3484
  };
  const _0x6d3c1a = await chrome.runtime.sendMessage(_0x225e16);
  if (!_0x6d3c1a || !_0x6d3c1a.success) {
    throw new Error(_0x6d3c1a ? _0x6d3c1a.error : "Failed to fetch from proxy");
  }
  return {
    ok: _0x6d3c1a.ok,
    status: _0x6d3c1a.status,
    url: _0x6d3c1a.url,
    text: async () => _0x6d3c1a.text,
    json: async () => JSON.parse(_0x6d3c1a.text)
  };
}
async function a0_0x46f35e() {
  return new Promise(async (_0x3f2bcd, _0x3089da) => {
    try {
      const _0x913e70 = await readSetting("deviceId");
      if (_0x913e70) {
        _0x3f2bcd(_0x913e70);
      } else {
        const _0x1f161d = crypto.randomUUID();
        await saveSetting("deviceId", _0x1f161d);
        _0x3f2bcd(_0x1f161d);
      }
    } catch (_0x2be891) {
      _0x3089da("Could not determine device ID.");
    }
  });
}
async function a0_0xbc1b70(_0x178fcb) {
  const _0x468e05 = new TextEncoder();
  const _0x15ff9c = _0x468e05.encode(_0x178fcb);
  const _0x41febe = await crypto.subtle.digest("SHA-256", _0x15ff9c);
  const _0x4f7aef = Array.from(new Uint8Array(_0x41febe));
  const _0x533589 = _0x4f7aef.map(_0x423993 => _0x423993.toString(16).padStart(2, "0")).join("");
  return _0x533589;
}
async function agencyPlan(_0x12eef6 = false) {
  return {licensed:true, status:"Agency", planTier:"Agency", key:null, leadLimit:null, usageCount:0, expiry:null};
}
async function a0_0x4cbbb6(_0x5df2f6, _0x6ab654, _0x36a92d, _0x36c976) {
  if (!navigator.onLine) {
    return {
      success: false,
      message: "You're offline. Please connect to the internet to activate your license.",
      expiry: null
    };
  }
  if (!_0x5df2f6 || !_0x6ab654) {
    return {
      success: false,
      message: "License key is required.",
      expiry: null
    };
  }
  const _0x17211c = /^LO-\d{4}-[\w\d]{6}$/i;
  if (_0x17211c.test(_0x5df2f6)) {
    return {
      success: false,
      message: "<span style='color: white;'>Your license key format is outdated due to a system update. Please contact support (support@boltscraper.com or <a href='https://t.me/boltscraper' target='_blank' style='color: red; text-decoration: none;'>Telegram: @boltscraper</a>) to receive a new, compatible key.</span>",
      expiry: null
    };
  }
  try {
    const _0x2ff44f = {
      licenseKey: _0x5df2f6,
      deviceId: _0x6ab654,
      deviceInfo: _0x36a92d,
      extensionVersion: _0x36c976
    };
    const _0x187b34 = await a0_0x21121a(a0_0x141f03 + "/beta2", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(_0x2ff44f)
    });
    if (!_0x187b34.ok) {
      const _0x44e3cf = await _0x187b34.text();
      try {
        const _0x416d35 = JSON.parse(_0x44e3cf);
        const _0x41fdea = {
          success: false,
          message: _0x416d35.message || "Server error: " + _0x187b34.status,
          expiry: _0x416d35.expiry || null
        };
        return _0x41fdea;
      } catch (_0xa3d6dd) {
        const _0x274d01 = {
          success: false,
          message: "Server error: " + _0x187b34.status + " - " + _0x44e3cf,
          expiry: null
        };
        return _0x274d01;
      }
    }
    const _0x1747da = await _0x187b34.json();
    if (!_0x1747da.success) {
      const _0x3a6101 = {
        success: false,
        message: _0x1747da.message || "Activation failed",
        expiry: _0x1747da.expiry || null
      };
      return _0x3a6101;
    }
    let _0x196d49 = _0x1747da.leadLimit;
    let _0x72aef2 = _0x1747da.usageCount;
    const _0x5acc5b = {
      success: true,
      message: _0x1747da.message || "License activated successfully!",
      expiry: _0x1747da.expiry,
      planTier: _0x1747da.planTier,
      leadLimit: _0x196d49,
      usageCount: _0x72aef2,
      maxDevices: _0x1747da.maxDevices,
      devicesUsed: _0x1747da.devicesUsed,
      subscriptionId: _0x1747da.subscriptionId || null,
      cancelAtNextBillingDate: _0x1747da.cancelAtNextBillingDate || false,
      dodoSubscriptionStatus: _0x1747da.dodoSubscriptionStatus || null,
      cancelledAt: _0x1747da.cancelledAt || null,
      customerName: _0x1747da.customerName || null,
      dodoPaymentId: _0x1747da.dodoPaymentId || null,
      dodoCustomerId: _0x1747da.dodoCustomerId || null,
      bonusCreditsRemaining: _0x1747da.bonusCreditsRemaining || 0,
      deepModeEnabled: _0x1747da.deepModeEnabled || false,
      st: _0x1747da.st || null,
      ch: _0x1747da.ch || null
    };
    return _0x5acc5b;
  } catch (_0x4f56f1) {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
      expiry: null
    };
  }
}
async function a0_0x175103(_0x4493a7) {
  if (!navigator.onLine) {
    return {
      success: false,
      message: "You're offline. Please connect to the internet to deactivate your license."
    };
  }
  if (!_0x4493a7) {
    return {
      success: false,
      message: "Device ID missing. Please try refreshing the extension."
    };
  }
  try {
    const _0x5956e0 = await readSetting("licenseKey");
    const _0x2a66d8 = {
      deviceId: _0x4493a7,
      licenseKey: _0x5956e0
    };
    const _0x4d355c = await a0_0x21121a(a0_0x141f03 + "/gamma3", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(_0x2a66d8)
    });
    if (!_0x4d355c.ok) {
      const _0x3ae42e = await _0x4d355c.text();
      try {
        const _0x428ac7 = JSON.parse(_0x3ae42e);
        const _0x1161d8 = {
          success: false,
          message: _0x428ac7.message || "Server error: " + _0x4d355c.status
        };
        return _0x1161d8;
      } catch (_0x16d936) {
        const _0x499542 = {
          success: false,
          message: "Server error: " + _0x4d355c.status + " - " + _0x3ae42e
        };
        return _0x499542;
      }
    }
    const _0x5160a8 = await _0x4d355c.json();
    if (!_0x5160a8.success) {
      const _0x303def = {
        success: false,
        message: _0x5160a8.message || "Deactivation failed"
      };
      return _0x303def;
    }
    await Promise.all([a0_0x356630("isLicensed"), a0_0x356630("licenseKey"), a0_0x356630("licenseExpiry"), a0_0x356630("planTier"), a0_0x356630("leadLimit"), a0_0x356630("usageCount"), a0_0x356630("periodStart"), a0_0x356630("maxDevices"), a0_0x356630("devicesUsed")]);
    const _0x4f8341 = {
      success: true,
      message: _0x5160a8.message || "License deactivated successfully!"
    };
    return _0x4f8341;
  } catch (_0x189c8d) {
    return {
      success: false,
      message: "Something went wrong. Please try again."
    };
  }
}
async function a0_0x3f3dee(_0x3aa11f, _0x2ea3a9, _0x5ca268) {
  if (!navigator.onLine) {
    return {
      success: false,
      message: "Cannot update usage while offline"
    };
  }
  if (!_0x3aa11f || !_0x2ea3a9 || _0x5ca268 === undefined) {
    return {
      success: false,
      message: "Missing required parameters"
    };
  }
  try {
    const _0x534f16 = await a0_0x46f35e();
    const _0x3feb8f = await readSetting("_st");
    const _0x2c7eb8 = {
      licenseKey: _0x3aa11f,
      deviceId: _0x534f16,
      leadsCount: _0x5ca268,
      st: _0x3feb8f
    };
    const _0x21decd = await a0_0x21121a(a0_0x141f03 + "/delta4", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(_0x2c7eb8)
    });
    if (_0x21decd.status === 401) {
      const _0x302f6e = await _0x21decd.json().catch(() => ({}));
      await saveSetting("isLicensed", false);
      await saveSetting("_st", null);
      return {
        success: false,
        message: "License verification failed.",
        unauthorized: true
      };
    }
    if (!_0x21decd.ok) {
      return {
        success: false,
        message: "License verification failed."
      };
    }
    const _0x1cc551 = await _0x21decd.json();
    if (!_0x1cc551.success) {
      const _0xf95a1d = {
        success: false,
        message: _0x1cc551.message || "Failed to update usage stats"
      };
      return _0xf95a1d;
    }
    const _0x41e0fc = {};
    if (_0x1cc551.usageCount !== undefined) {
      _0x41e0fc.usageCount = _0x1cc551.usageCount;
    }
    if (_0x1cc551.bonusCreditsRemaining !== undefined) {
      _0x41e0fc.bonusCreditsRemaining = _0x1cc551.bonusCreditsRemaining;
    }
    if (Object.keys(_0x41e0fc).length > 0) {
      const _0x1533bc = Object.entries(_0x41e0fc).map(([_0x50d9f6, _0x4c0938]) => saveSetting(_0x50d9f6, _0x4c0938));
      await Promise.all(_0x1533bc);
    }
    const _0x797caa = {
      success: true,
      message: _0x1cc551.message,
      usageCount: _0x1cc551.usageCount,
      leadLimit: _0x1cc551.leadLimit,
      limitExceeded: _0x1cc551.limitExceeded,
      periodStart: _0x1cc551.periodStart,
      bonusCreditsRemaining: _0x1cc551.bonusCreditsRemaining
    };
    return _0x797caa;
  } catch (_0x1a6534) {
    return {
      success: false,
      message: "Something went wrong. Please try again."
    };
  }
}
async function a0_0x58fdc2(_0x264a93 = false) {
  return {allowed:true, session:"local"};
}
var a0_0x141f03;
var a0_0x56ed8d = a0_0x33161c({
  "Bolt's Google Maps Scraper 2.4.2/core/get.js"() {
    a0_0x1bb0b7();
    a0_0x141f03 = "https://boltscraper.com/api/v2";
  }
});
function a0_0x5de509(_0x38e07f) {
  return new Promise(_0x214786 => setTimeout(_0x214786, _0x38e07f));
}
function a0_0x3c175d(_0x3921cc = "") {
  if (!_0x3921cc) {
    return "";
  }
  const _0x1b8ded = _0x3921cc.match(/https:\/\/www\.google\.com\/sorry\/index[^"'\\s<]*/i);
  if (_0x1b8ded) {
    return _0x1b8ded[0];
  }
  const _0xfc6679 = _0x3921cc.match(/\/sorry\/index[^"'\\s<]*/i);
  if (_0xfc6679) {
    return "https://www.google.com" + _0xfc6679[0];
  }
  return "";
}
async function a0_0xe09da(_0x1a9800) {
  try {
    const _0x4a5123 = _0x1a9800.trim();
    const _0x178688 = /^\d{5}(?:-\d{4})?$/.test(_0x4a5123);
    const _0xd8aa82 = /[0-9]/.test(_0x4a5123) && _0x4a5123.length <= 16 && !_0x4a5123.includes(",");
    const _0x39e6b2 = [];
    if (_0xd8aa82) {
      _0x39e6b2.push("https://nominatim.openstreetmap.org/search?postalcode=" + encodeURIComponent(_0x4a5123) + "&format=json&limit=1");
    }
    if (_0x178688) {
      _0x39e6b2.push("https://nominatim.openstreetmap.org/search?postalcode=" + encodeURIComponent(_0x4a5123) + "&countrycodes=us&format=json&limit=1");
    }
    _0x39e6b2.push("https://nominatim.openstreetmap.org/search?q=" + encodeURIComponent(_0x4a5123) + "&format=json&limit=1");
    if (_0x178688) {
      _0x39e6b2.push("https://nominatim.openstreetmap.org/search?q=" + encodeURIComponent(_0x4a5123 + ", United States") + "&format=json&limit=1");
    }
    for (let _0x3cdc0a = 0; _0x3cdc0a < _0x39e6b2.length; _0x3cdc0a++) {
      const _0x1e5d2c = await fetch(_0x39e6b2[_0x3cdc0a], {
        headers: {
          "User-Agent": "BoltGoogleMapsScraper/1.0",
          Referer: "https://www.google.com/"
        }
      });
      if (_0x1e5d2c.ok) {
        const _0x10c333 = await _0x1e5d2c.json();
        if (_0x10c333 && _0x10c333.length > 0 && Array.isArray(_0x10c333[0].boundingbox)) {
          const _0x2f9868 = _0x10c333[0].boundingbox.map(_0x264a5a => parseFloat(_0x264a5a));
          const _0x51c5e0 = a0_0x595249(_0x2f9868, _0xd8aa82);
          if (_0x51c5e0) {
            return _0x51c5e0;
          }
        }
      }
      if (_0x3cdc0a < _0x39e6b2.length - 1) {
        await a0_0x5de509(1200);
      }
    }
    return null;
  } catch (_0x1abb3e) {
    return null;
  }
}
function a0_0x595249(_0x525802, _0x10c7e3) {
  if (!Array.isArray(_0x525802) || _0x525802.length !== 4) {
    return null;
  }
  let [_0x3f755b, _0x2df5d9, _0xbd39ba, _0xfd8ed5] = _0x525802.map(_0x4a1e0e => Number(_0x4a1e0e));
  if ([_0x3f755b, _0x2df5d9, _0xbd39ba, _0xfd8ed5].some(_0x437c0a => Number.isNaN(_0x437c0a))) {
    return null;
  }
  if (_0x3f755b > _0x2df5d9) {
    [_0x3f755b, _0x2df5d9] = [_0x2df5d9, _0x3f755b];
  }
  if (_0xbd39ba > _0xfd8ed5) {
    [_0xbd39ba, _0xfd8ed5] = [_0xfd8ed5, _0xbd39ba];
  }
  const _0x495f6a = _0x10c7e3 ? 0.06 : 0.04;
  const _0x431a7d = _0x2df5d9 - _0x3f755b;
  const _0x10efed = _0xfd8ed5 - _0xbd39ba;
  if (_0x431a7d < _0x495f6a) {
    const _0x242352 = (_0x3f755b + _0x2df5d9) / 2;
    _0x3f755b = _0x242352 - _0x495f6a / 2;
    _0x2df5d9 = _0x242352 + _0x495f6a / 2;
  }
  if (_0x10efed < _0x495f6a) {
    const _0x11d8c6 = (_0xbd39ba + _0xfd8ed5) / 2;
    _0xbd39ba = _0x11d8c6 - _0x495f6a / 2;
    _0xfd8ed5 = _0x11d8c6 + _0x495f6a / 2;
  }
  _0x3f755b = Math.max(-89.9, _0x3f755b);
  _0x2df5d9 = Math.min(89.9, _0x2df5d9);
  _0xbd39ba = Math.max(-179.9, _0xbd39ba);
  _0xfd8ed5 = Math.min(179.9, _0xfd8ed5);
  return [_0x3f755b, _0x2df5d9, _0xbd39ba, _0xfd8ed5];
}
function a0_0x123168(_0x3f3ea5, _0x4e3043 = 3, _0x54aef0 = 3) {
  const [_0xcc38e6, _0x538d30, _0x5b7a37, _0x328e48] = _0x3f3ea5;
  const _0x53beec = (_0x538d30 - _0xcc38e6) / _0x4e3043;
  const _0x23f9c1 = (_0x328e48 - _0x5b7a37) / _0x54aef0;
  const _0x1e1239 = [];
  for (let _0x93a87a = 0; _0x93a87a < _0x4e3043; _0x93a87a++) {
    for (let _0x17fd85 = 0; _0x17fd85 < _0x54aef0; _0x17fd85++) {
      const _0x43c14a = _0xcc38e6 + _0x53beec * _0x93a87a + _0x53beec / 2;
      const _0x5cfc58 = _0x5b7a37 + _0x23f9c1 * _0x17fd85 + _0x23f9c1 / 2;
      const _0x12f5b0 = {
        lat: _0x43c14a,
        lng: _0x5cfc58
      };
      _0x1e1239.push(_0x12f5b0);
    }
  }
  return _0x1e1239;
}
async function a0_0xb8ee5() {
  if (typeof window.isScrapeAllowed === "function") {
    return await window.isScrapeAllowed();
  }
  const _0x593238 = await readSetting("scraping_allowed");
  return _0x593238 !== "false";
}
async function a0_0x301d4e() {
  const [_0x28b79d, _0x1a423a, _0x2db8b5, _0x2aedaa] = await Promise.all([readSetting("scraper_update_version"), readSetting("scraper_update_url"), readSetting("scraper_update_notes"), readSetting("scraper_update_date")]);
  const _0x3d224e = {
    version: _0x28b79d,
    downloadUrl: _0x1a423a,
    releaseNotes: JSON.parse(_0x2db8b5 || "[]"),
    releaseDate: _0x2aedaa
  };
  if (typeof window.showUpdateDetailsModal === "function") {
    window.showUpdateDetailsModal(_0x3d224e);
    return;
  }
  alert("Update required! Please update the extension to continue using the scraper.");
}
function a0_0x422656(_0x2180bc) {
  const _0x5a79cd = [!!_0x2180bc.website, !!_0x2180bc.phone, !!_0x2180bc.hours, !!_0x2180bc.summary, !!_0x2180bc.menuLink, _0x2180bc.reviewsCount > 0, !!_0x2180bc.averageRating, !!_0x2180bc.firstCategory, !!_0x2180bc.fullAddress, !!_0x2180bc.placeId, _0x2180bc.claimedGoogleMyBusiness === "Yes", !!_0x2180bc.serviceOptions, !!_0x2180bc.accessibility];
  return Math.round(_0x5a79cd.filter(Boolean).length / _0x5a79cd.length * 100);
}
function a0_0xaac262(_0x3a7392, _0xd119a2, _0x13677f) {
  const _0x5596aa = Math.max(0, 100 - ((_0xd119a2 || 1) - 1) * 5);
  const _0x896fe5 = _0x13677f > 0 ? Math.min(100, _0x3a7392.reviewsCount / _0x13677f * 100) : 0;
  const _0x427c45 = _0x3a7392.averageRating ? parseFloat(_0x3a7392.averageRating) / 5 * 100 : 0;
  const _0x1d912b = a0_0x422656(_0x3a7392);
  return Math.round(_0x5596aa * 0.4 + _0x896fe5 * 0.3 + _0x427c45 * 0.2 + _0x1d912b * 0.1);
}
function a0_0x900758(_0x15389b) {
  if (!_0x15389b) {
    return "";
  }
  if (Array.isArray(_0x15389b)) {
    if (Array.isArray(_0x15389b[1]) && typeof _0x15389b[1][0] === "string" && _0x15389b[1][0].includes("merchantdescription")) {
      if (typeof _0x15389b[0] === "string") {
        return _0x15389b[0];
      }
      if (Array.isArray(_0x15389b[0]) && typeof _0x15389b[0][0] === "string") {
        return _0x15389b[0][0];
      }
    }
    for (const _0x19330f of _0x15389b) {
      const _0x46a076 = a0_0x900758(_0x19330f);
      if (_0x46a076) {
        return _0x46a076;
      }
    }
  }
  return "";
}
function a0_0x3181ea(_0x45d6f2) {
  if (!_0x45d6f2) {
    return null;
  }
  if (Array.isArray(_0x45d6f2)) {
    if (_0x45d6f2.length > 0 && Array.isArray(_0x45d6f2[0]) && typeof _0x45d6f2[0][0] === "string" && ["service_options", "accessibility", "parking", "payments", "amenities", "highlights", "offerings", "dining_options", "atmosphere", "crowd"].includes(_0x45d6f2[0][0])) {
      return _0x45d6f2;
    }
    for (const _0x4a8498 of _0x45d6f2) {
      const _0x31e365 = a0_0x3181ea(_0x4a8498);
      if (_0x31e365) {
        return _0x31e365;
      }
    }
  }
  return null;
}
function a0_0x2eb767(_0xa28a40) {
  let _0x549ebd = _0xa28a40[100]?.[1];
  if (!Array.isArray(_0x549ebd)) {
    _0x549ebd = a0_0x3181ea(_0xa28a40);
  }
  const _0x474b0 = {
    priceLevel: "",
    serviceOptions: "",
    highlights: "",
    popularFor: "",
    diningOptions: "",
    offerings: "",
    atmosphere: "",
    crowd: "",
    payments: "",
    children: "",
    parking: "",
    accessibility: "",
    amenities: "",
    pets: "",
    fromBusiness: ""
  };
  if (!Array.isArray(_0x549ebd)) {
    return _0x474b0;
  }
  _0x549ebd.forEach(_0x1f2618 => {
    if (!Array.isArray(_0x1f2618)) {
      return;
    }
    const _0x14c27c = _0x1f2618[0];
    const _0x5bcc70 = _0x1f2618[2];
    if (!_0x14c27c || !Array.isArray(_0x5bcc70)) {
      return;
    }
    const _0x161748 = [];
    _0x5bcc70.forEach(_0x1fc112 => {
      if (!Array.isArray(_0x1fc112)) {
        return;
      }
      const _0x3c1f97 = _0x1fc112[1];
      const _0x81352 = _0x1fc112[2];
      const _0x5dd859 = _0x1fc112[3];
      if (_0x5dd859 === 1) {
        return;
      }
      if (!Array.isArray(_0x81352)) {
        return;
      }
      const _0x222029 = _0x81352[0];
      if (_0x222029 === 1) {
        const _0x500235 = _0x81352[1];
        if (Array.isArray(_0x500235) && _0x500235[0]) {
          _0x161748.push(_0x500235[0][1] || _0x3c1f97);
        } else {
          _0x161748.push(_0x3c1f97);
        }
      } else if (_0x222029 === 2) {
        const _0x2bdd26 = _0x81352[3];
        if (Array.isArray(_0x2bdd26)) {
          _0x161748.push(_0x2bdd26[2] || _0x2bdd26[1] || _0x3c1f97);
        }
      }
    });
    const _0x2bf0cf = _0x161748.join(", ");
    if (_0x14c27c === "service_options") {
      _0x474b0.serviceOptions = _0x2bf0cf;
    } else if (_0x14c27c === "highlights") {
      _0x474b0.highlights = _0x2bf0cf;
    } else if (_0x14c27c === "popular_for") {
      _0x474b0.popularFor = _0x2bf0cf;
    } else if (_0x14c27c === "dining_options") {
      _0x474b0.diningOptions = _0x2bf0cf;
    } else if (_0x14c27c === "offerings") {
      _0x474b0.offerings = _0x2bf0cf;
    } else if (_0x14c27c === "atmosphere") {
      _0x474b0.atmosphere = _0x2bf0cf;
    } else if (_0x14c27c === "crowd") {
      _0x474b0.crowd = _0x2bf0cf;
    } else if (_0x14c27c === "payments") {
      _0x5bcc70.forEach(_0xd48feb => {
        if (!Array.isArray(_0xd48feb)) {
          return;
        }
        const _0x53e9ed = _0xd48feb[0];
        const _0xa2a48f = _0xd48feb[2];
        if (_0x53e9ed && _0x53e9ed.includes("price_level") && Array.isArray(_0xa2a48f) && Array.isArray(_0xa2a48f[3])) {
          _0x474b0.priceLevel = _0xa2a48f[3][2] || _0xa2a48f[3][1] || "";
        }
      });
      _0x474b0.payments = _0x2bf0cf;
    } else if (_0x14c27c === "children") {
      _0x474b0.children = _0x2bf0cf;
    } else if (_0x14c27c === "parking") {
      _0x474b0.parking = _0x2bf0cf;
    } else if (_0x14c27c === "accessibility") {
      _0x474b0.accessibility = _0x2bf0cf;
    } else if (_0x14c27c === "amenities") {
      _0x474b0.amenities = _0x2bf0cf;
    } else if (_0x14c27c === "pets") {
      _0x474b0.pets = _0x2bf0cf;
    } else if (_0x14c27c === "from_business") {
      _0x474b0.fromBusiness = _0x2bf0cf;
    }
  });
  return _0x474b0;
}
async function a0_0x41f64a(_0x3abbd9, _0x18a0a3, _0x4409bb) {
  if (!_0x3abbd9 || _0x3abbd9.length === 0) {
    return;
  }
  if (typeof _0x18a0a3 === "function") {
    _0x18a0a3("🔍 Deep Mode: Extracting Place Cards for " + _0x3abbd9.length + " leads...", {
      extracting: true
    });
  }
  const _0x192681 = typeof _0x4409bb === "function" ? _0x4409bb : () => false;
  let _0x25f282 = false;
  const _0x9becb5 = async _0x356cee => {
    if (_0x25f282) {
      while (_0x25f282) {
        await a0_0x5de509(500);
      }
      return;
    }
    _0x25f282 = true;
    try {
      const _0x57321b = await readSetting("captchaProvider");
      const _0x115504 = _0x57321b || "manual";
      const _0x5d84db = _0x115504 === "2captcha" ? await readSetting("captchaApiKey_2captcha") : _0x115504 === "solvecaptcha" ? await readSetting("captchaApiKey_solvecaptcha") : "";
      const _0xc4d948 = _0x115504 !== "manual" && _0x5d84db;
      const _0x2f0e50 = _0x356cee.includes("/sorry/") ? _0x356cee : "https://www.google.com/sorry/index";
      if (typeof _0x18a0a3 === "function") {
        if (_0xc4d948) {
          _0x18a0a3("🤖 Deep Mode: CAPTCHA detected! Opening tab for " + _0x115504 + " auto-solve...", {
            captchaDetected: true
          });
        } else {
          _0x18a0a3("⚠️ Deep Mode: CAPTCHA detected! Opening tab for manual solve...", {
            captchaDetected: true,
            manual: true
          });
          _0x18a0a3("⏸️ PAUSED: Please solve the CAPTCHA in the new tab to resume automatically.", {
            captchaDetected: true,
            manual: true
          });
        }
      }
      const _0x452f95 = {
        url: _0x2f0e50,
        active: true
      };
      const _0x1276bd = await new Promise(_0x228781 => chrome.tabs.create(_0x452f95, _0x228781));
      const _0x21fb12 = {
        action: "monitorCaptchaTab",
        captchaTabId: _0x1276bd.id
      };
      await chrome.runtime.sendMessage(_0x21fb12);
      const _0x542072 = (_0xc4d948 ? 2 : 5) * 60 * 1000;
      let _0x197684;
      await Promise.race([new Promise(_0x129fb5 => {
        const _0x2b2ec5 = _0x4e61e0 => {
          if (_0x4e61e0.action === "captchaTabClosed" && _0x4e61e0.captchaTabId === _0x1276bd.id) {
            chrome.runtime.onMessage.removeListener(_0x2b2ec5);
            clearTimeout(_0x197684);
            _0x129fb5("solved");
          }
        };
        chrome.runtime.onMessage.addListener(_0x2b2ec5);
      }), new Promise(_0x4a8823 => {
        _0x197684 = setTimeout(async () => {
          if (typeof _0x18a0a3 === "function") {
            _0x18a0a3("⏰ Timeout reached. Auto-closing tab...", {
              error: true
            });
          }
          try {
            await chrome.tabs.remove(_0x1276bd.id);
          } catch (_0x20eae0) {}
          _0x4a8823("timeout");
        }, _0x542072);
      })]);
      if (typeof _0x18a0a3 === "function") {
        _0x18a0a3("✅ CAPTCHA tab closed. Resuming Deep Mode...", {
          success: true
        });
      }
      await a0_0x5de509(2000);
    } finally {
      _0x25f282 = false;
    }
  };
  const _0x3e8160 = 3;
  for (let _0x4d8687 = 0; _0x4d8687 < _0x3abbd9.length; _0x4d8687 += _0x3e8160) {
    if (_0x192681()) {
      break;
    }
    const _0x400b88 = _0x3abbd9.slice(_0x4d8687, _0x4d8687 + _0x3e8160);
    await Promise.all(_0x400b88.map(async _0x3b6b15 => {
      try {
        await a0_0x5de509(400 + Math.random() * 400);
        const _0x116acc = encodeURIComponent(_0x3b6b15.name + (_0x3b6b15.city ? " " + _0x3b6b15.city : ""));
        const _0x442f28 = _0x3b6b15.latitude || 30.2543755;
        const _0x2fbd36 = _0x3b6b15.longitude || -97.83812;
        const _0x1e0e66 = "https://www.google.com/search?tbm=map&authuser=0&hl=en&gl=us&pb=!4m8!1m3!1d25000!2d" + _0x2fbd36 + "!3d" + _0x442f28 + "!3m2!1i1024!2i768!4f13.1!7i20!8i0!10b1&q=" + _0x116acc;
        await chrome.runtime.sendMessage({
          action: "ensureOffscreen"
        }).catch(() => {});
        const _0x4ee36d = await new Promise(_0x4af1bf => {
          const _0xee712a = {
            target: "export",
            action: "fetchProxy",
            url: _0x1e0e66
          };
          chrome.runtime.sendMessage(_0xee712a, _0x2d4bee => _0x4af1bf(_0x2d4bee));
        });
        const _0x21037b = _0x4ee36d?.url || "";
        const _0x325fbb = _0x21037b.includes("/sorry/") || _0x21037b.includes("sorry/index") || _0x4ee36d?.status === 429;
        if (_0x325fbb) {
          await _0x9becb5(_0x21037b);
          return;
        }
        if (_0x4ee36d && _0x4ee36d.success && _0x4ee36d.text) {
          const _0x3a3670 = _0x4ee36d.text;
          if (_0x3a3670.includes("sorry/index") || _0x3a3670.includes("unusual traffic") || _0x3a3670.includes("solve this captcha")) {
            const _0x242841 = a0_0x3c175d(_0x3a3670) || _0x21037b;
            await _0x9becb5(_0x242841);
            return;
          }
          let _0x726d8d = _0x3a3670;
          if (_0x726d8d.startsWith(")]}'")) {
            _0x726d8d = _0x726d8d.substring(4);
          }
          const _0xb5a6d2 = JSON.parse(_0x726d8d);
          const _0x151650 = _0xb5a6d2[0]?.[1]?.[0]?.[14] || _0xb5a6d2[0]?.[1]?.[14];
          const _0x5eff56 = a0_0x900758(_0xb5a6d2);
          if (_0x5eff56) {
            _0x3b6b15.summary = _0x5eff56;
          }
          if (_0x151650) {
            const _0x61dd49 = a0_0x2eb767(_0x151650);
            if (_0x61dd49.serviceOptions) {
              _0x3b6b15.serviceOptions = _0x61dd49.serviceOptions;
            }
            if (_0x61dd49.crowd) {
              _0x3b6b15.crowd = _0x61dd49.crowd;
            }
            if (_0x61dd49.payments) {
              _0x3b6b15.payments = _0x61dd49.payments;
            }
            if (_0x61dd49.parking) {
              _0x3b6b15.parking = _0x61dd49.parking;
            }
            if (_0x61dd49.accessibility) {
              _0x3b6b15.accessibility = _0x61dd49.accessibility;
            }
            if (_0x61dd49.amenities) {
              _0x3b6b15.amenities = _0x61dd49.amenities;
            }
            if (_0x61dd49.offerings) {
              _0x3b6b15.offerings = _0x61dd49.offerings;
            }
            if (_0x61dd49.fromBusiness) {
              _0x3b6b15.fromTheBusiness = _0x61dd49.fromBusiness;
            }
            const _0x5cfa6b = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
            const _0x476c8f = _0x5cfa6b[new Date().getDay()];
            let _0x37e006 = _0x3b6b15[_0x476c8f] || "";
            if (!_0x37e006 && (_0x151650[203]?.[0] || _0x151650[34]?.[1])) {
              const _0x4a55a9 = _0x151650[203]?.[0] || _0x151650[34]?.[1];
              if (Array.isArray(_0x4a55a9) && _0x4a55a9[0]?.[1]) {
                _0x37e006 = _0x4a55a9[0][1];
              }
            }
            _0x3b6b15.todaysHours = _0x37e006;
            const _0x4ca17a = ((_0x3b6b15.hours || "") + " " + (_0x3b6b15.todaysHours || "")).toLowerCase();
            _0x3b6b15.is24Hours = _0x4ca17a.includes("24 hour") || _0x4ca17a.includes("open 24") ? "Yes" : "No";
            const _0xb7e0b1 = a0_0x1cb7f2(_0xb5a6d2, _0x151650, _0x3b6b15);
            if (_0xb7e0b1) {
              _0x3b6b15.allCategories = _0xb7e0b1;
            }
          }
          _0x3b6b15.hasSummary = _0x3b6b15.summary ? "Yes" : "No";
          _0x3b6b15.hasServices = _0x3b6b15.serviceOptions || _0x3b6b15.offerings ? "Yes" : "No";
        }
      } catch (_0xec3ba0) {
        console.log("Deep fetch failed for:", _0x3b6b15.name, _0xec3ba0);
      }
    }));
  }
}
function a0_0x1cb7f2(_0xe6b699, _0x50f3ee, _0x770584) {
  const _0x41a2bf = new Set();
  if (_0x770584?.firstCategory) {
    _0x41a2bf.add(_0x770584.firstCategory.trim());
  }
  if (_0x770584?.secondCategory) {
    _0x41a2bf.add(_0x770584.secondCategory.trim());
  }
  if (_0x50f3ee && Array.isArray(_0x50f3ee[13])) {
    _0x50f3ee[13].forEach(_0x48a34e => {
      if (typeof _0x48a34e === "string" && _0x48a34e.trim()) {
        _0x41a2bf.add(_0x48a34e.trim());
      }
    });
  }
  function _0x4f6d77(_0x16d163) {
    if (!_0x16d163 || typeof _0x16d163 !== "object") {
      return;
    }
    if (Array.isArray(_0x16d163)) {
      const _0x10d065 = _0x16d163.filter(_0x23e5eb => typeof _0x23e5eb === "string" && _0x23e5eb.trim().length > 2);
      if (_0x10d065.length > 0) {
        const _0x544dc2 = Array.from(_0x41a2bf).some(_0x78b048 => _0x10d065.includes(_0x78b048));
        if (_0x544dc2) {
          _0x10d065.forEach(_0x22e650 => {
            if (!_0x22e650.startsWith("http") && !_0x22e650.startsWith("/g/") && !_0x22e650.startsWith("0x") && _0x22e650.length < 60) {
              _0x41a2bf.add(_0x22e650.trim());
            }
          });
        }
      }
      for (const _0x20f308 of _0x16d163) {
        _0x4f6d77(_0x20f308);
      }
    } else {
      for (const _0x50ab5a in _0x16d163) {
        _0x4f6d77(_0x16d163[_0x50ab5a]);
      }
    }
  }
  if (_0xe6b699) {
    _0x4f6d77(_0xe6b699);
  }
  return Array.from(_0x41a2bf).join(", ");
}
function a0_0x33ac01(_0x42790f, _0x376bb8) {
  try {
    const _0x44f3af = [];
    const _0x35f4f4 = _0x42790f[0]?.[1];
    if (!_0x35f4f4) {
      return [];
    }
    for (const _0x2aec1e of _0x35f4f4) {
      const _0x2d542e = _0x2aec1e[14];
      if (!_0x2d542e) {
        continue;
      }
      const _0x21ab66 = _0x2d542e[11]?.replace(/,/g, " ") || "";
      const _0x2c1887 = a0_0x900758(_0x2d542e) || "";
      const _0x499106 = _0x2d542e[39]?.replace(/,/g, " ") || "";
      let _0xb2fd25 = "";
      let _0x55baee = "";
      if (_0x2d542e[178] && _0x2d542e[178][0]) {
        const _0x1ce8be = _0x2d542e[178][0][0] || "";
        const _0x14e612 = _0x2d542e[178][0][3] || "";
        _0xb2fd25 = _0x14e612 || _0x1ce8be;
        const _0x522d23 = _0xb2fd25;
        const _0x398036 = _0x522d23.replace(/\D/g, "");
        if (_0x398036.length === 10) {
          _0x55baee = "(" + _0x398036.slice(0, 3) + ") " + _0x398036.slice(3, 6) + "-" + _0x398036.slice(6);
        } else if (_0x398036.length === 11 && _0x398036[0] === "1") {
          _0x55baee = "(" + _0x398036.slice(1, 4) + ") " + _0x398036.slice(4, 7) + "-" + _0x398036.slice(7);
        } else {
          _0x55baee = _0x522d23;
        }
      }
      let _0x1b919b = "";
      let _0x5125d2 = "";
      if (_0x2d542e[7] && _0x2d542e[7][0]) {
        _0x1b919b = _0x2d542e[7][0];
        _0x5125d2 = _0x2d542e[7][1] || "";
      }
      const _0x349924 = _0x2d542e[13] && _0x2d542e[13][0] || "";
      const _0x430802 = _0x2d542e[13] && _0x2d542e[13][1] || "";
      let _0x4e339d = "";
      let _0x16450c = 0;
      if (_0x2d542e[4]) {
        if (_0x2d542e[4][9]) {
          _0x16450c = _0x2d542e[4][9];
        } else if (_0x2d542e[4][8]) {
          _0x16450c = _0x2d542e[4][8];
        }
        if (!_0x16450c && _0x2d542e[4][1]) {
          try {
            const _0xc20866 = _0x2d542e[4][1].toString().replace(/,/g, "");
            const _0x5cbfc5 = parseInt(_0xc20866);
            if (!isNaN(_0x5cbfc5)) {
              _0x16450c = _0x5cbfc5;
            }
          } catch (_0x3846a0) {}
        }
        if (!_0x16450c && _0x2d542e[4][3] && _0x2d542e[4][3][1]) {
          try {
            const _0xf5fe87 = _0x2d542e[4][3][1].toString().replace(/,/g, "");
            const _0x299caa = parseInt(_0xf5fe87);
            if (!isNaN(_0x299caa)) {
              _0x16450c = _0x299caa;
            }
          } catch (_0x51af32) {}
        }
        _0x4e339d = _0x2d542e[4][7] || "";
      }
      let _0x1cb116 = "";
      let _0x2d84ca = "";
      if (_0x2d542e[2]) {
        const _0x10f020 = _0x2d542e[2];
        const _0x2e2182 = _0x10f020.length;
        if (_0x2e2182 === 2) {
          _0x1cb116 = _0x10f020[0]?.replace(/,/g, " ") || "";
          _0x2d84ca = _0x10f020[1]?.replace(/,/g, " ") || "";
        } else if (_0x2e2182 === 3) {
          _0x1cb116 = _0x10f020[0]?.replace(/,/g, " ") || "";
          _0x2d84ca = _0x10f020[2]?.replace(/,/g, " ") || "";
        } else if (_0x2e2182 === 4) {
          _0x1cb116 = _0x10f020[0]?.replace(/,/g, " ") || "";
          _0x2d84ca = _0x10f020[1]?.replace(/,/g, " ") || "";
        }
      }
      let _0x1aacde = "";
      let _0x44ca97 = "";
      let _0x6821d5 = "";
      if (_0x2d542e[9] && _0x2d542e[9][2]) {
        _0x1aacde = _0x2d542e[9][2];
        _0x44ca97 = _0x2d542e[9][3] || "";
        _0x6821d5 = _0x2d542e[9][3] ? _0x2d542e[9][2] + "," + _0x2d542e[9][3] : "";
      }
      const _0x5132fb = _0x2d542e[78] || "";
      const _0x2c9b28 = _0x5132fb ? "https://www.google.com/maps/place/?q=place_id:" + _0x5132fb : "";
      const _0x12feb6 = _0x2d542e[89] ? "https://www.google.com/search?kgmid=" + _0x2d542e[89] : "";
      const _0x5d6d47 = _0x2d542e[89] || "";
      const _0x1b938b = _0x2d542e[49] === null ? "Yes" : "No";
      let _0x2c3c77 = "open";
      if (_0x2d542e[88] && _0x2d542e[88][0] === "CLOSED") {
        _0x2c3c77 = "permanently closed";
      }
      const _0x412dfc = _0x2d542e[183] && _0x2d542e[183][1] && _0x2d542e[183][1][3] || "";
      const _0x5e186f = _0x2d542e[183] && _0x2d542e[183][1] && _0x2d542e[183][1][5] || "";
      const _0x526674 = _0x2d542e[183] && _0x2d542e[183][1] && _0x2d542e[183][1][4] || "";
      const _0x32f1bd = _0x2d542e[183] && _0x2d542e[183][1] && _0x2d542e[183][1][6] || "";
      const _0x3c6c0f = _0x2d542e[30] || "";
      let _0x303737 = "";
      let _0x3fb91d = "";
      let _0x306348 = "";
      let _0x4848d3 = "";
      let _0x2be9a4 = "";
      let _0x4d2c76 = "";
      let _0x7b381f = "";
      let _0x363563 = "";
      let _0x2c6c4a = null;
      if (_0x2d542e[203] && _0x2d542e[203][0] && Array.isArray(_0x2d542e[203][0])) {
        _0x2c6c4a = _0x2d542e[203][0];
      } else if (_0x2d542e[34] && _0x2d542e[34][1]) {
        _0x2c6c4a = _0x2d542e[34][1];
      }
      if (_0x2c6c4a && Array.isArray(_0x2c6c4a)) {
        _0x2c6c4a.forEach(_0x98fdbe => {
          if (_0x98fdbe && _0x98fdbe[0]) {
            const _0x1c1848 = _0x98fdbe[0];
            let _0x375c73 = "";
            if (_0x98fdbe[3] && _0x98fdbe[3][0] && _0x98fdbe[3][0][0]) {
              _0x375c73 = _0x98fdbe[3][0][0].replace("–", "-");
            } else if (_0x98fdbe[1] && typeof _0x98fdbe[1] === "string") {
              _0x375c73 = _0x98fdbe[1].replace("–", "-");
            } else if (Array.isArray(_0x98fdbe[1])) {
              _0x375c73 = _0x98fdbe[1].map(_0x238ad8 => _0x238ad8.replace("–", "-")).join(" | ");
            }
            switch (_0x1c1848.toLowerCase()) {
              case "saturday":
                _0x3fb91d = _0x375c73;
                break;
              case "sunday":
                _0x306348 = _0x375c73;
                break;
              case "monday":
                _0x4848d3 = _0x375c73;
                break;
              case "tuesday":
                _0x2be9a4 = _0x375c73;
                break;
              case "wednesday":
                _0x4d2c76 = _0x375c73;
                break;
              case "thursday":
                _0x7b381f = _0x375c73;
                break;
              case "friday":
                _0x363563 = _0x375c73;
                break;
            }
          }
        });
        const _0x38076c = [];
        _0x2c6c4a.forEach(_0x4f1de4 => {
          if (_0x4f1de4 && _0x4f1de4[0]) {
            let _0x17c0f6 = "";
            if (_0x4f1de4[3] && _0x4f1de4[3][0] && _0x4f1de4[3][0][0]) {
              _0x17c0f6 = _0x4f1de4[3][0][0];
            } else if (_0x4f1de4[1] && typeof _0x4f1de4[1] === "string") {
              _0x17c0f6 = _0x4f1de4[1];
            } else if (Array.isArray(_0x4f1de4[1])) {
              _0x17c0f6 = _0x4f1de4[1].join(" | ");
            }
            if (_0x17c0f6) {
              _0x38076c.push(_0x4f1de4[0] + ": " + _0x17c0f6);
            }
          }
        });
        _0x303737 = _0x38076c.join("; ");
      }
      const _0x3317b7 = _0x2d542e[4] && _0x2d542e[4][3] && _0x2d542e[4][3][0] || "";
      let _0x8f06de = "";
      if (_0x2d542e[38] && _0x2d542e[38][0]) {
        _0x8f06de = _0x2d542e[38][0];
      } else if (_0x2d542e[75]?.[0]?.[0]?.[2]?.[0]?.[1]?.[2]?.[0]) {
        _0x8f06de = _0x2d542e[75][0][0][2][0][1][2][0];
      }
      const _0x546cc5 = _0x1b919b ? "https://t1.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=" + _0x1b919b + "&size=48" : "";
      let _0x1c9d57 = "";
      if (_0x2d542e[10]) {
        try {
          const _0x323490 = _0x2d542e[10].split(":");
          if (_0x323490[1]) {
            _0x1c9d57 = BigInt(_0x323490[1]).toString();
          }
        } catch (_0x204057) {
          _0x1c9d57 = "";
        }
      }
      let _0x559c24 = "";
      let _0x45f079 = "";
      let _0x4ece0c = "";
      let _0x5815f4 = "";
      let _0x2e603e = "";
      let _0x562c00 = "";
      let _0xe956d1 = "";
      if (_0x2d542e[100] && _0x2d542e[100][1]) {
        _0x2d542e[100][1].forEach(([_0x479103, _0x7cf97d, _0x3c044f]) => {
          if (!_0x7cf97d || !_0x3c044f) {
            return;
          }
          const _0xd2688a = _0x7cf97d.replace(/\s+/g, "_").toLowerCase();
          const _0x2ee47c = _0x3c044f.map(([, _0x496ccf]) => _0x496ccf).join(", ");
          if (_0xd2688a.includes("accessibility")) {
            _0x559c24 = _0x2ee47c;
          } else if (_0xd2688a.includes("service")) {
            _0x45f079 = _0x2ee47c;
          } else if (_0xd2688a.includes("crowd")) {
            _0x4ece0c = _0x2ee47c;
          } else if (_0xd2688a.includes("amenities")) {
            _0x5815f4 = _0x2ee47c;
          } else if (_0xd2688a.includes("business")) {
            _0x2e603e = _0x2ee47c;
          } else if (_0xd2688a.includes("payment")) {
            _0x562c00 = _0x2ee47c;
          } else if (_0xd2688a.includes("offering")) {
            _0xe956d1 = _0x2ee47c;
          }
        });
      }
      const _0x3c5792 = _0x2d542e[10] || "";
      let _0x28f63d = "";
      let _0x34f64a = "";
      let _0x1258ca = "";
      let _0x37f683 = "";
      if (_0x1b919b) {
        try {
          const _0xf9f574 = new URL(_0x1b919b);
          _0x34f64a = _0xf9f574.searchParams.get("utm_source") || "";
          _0x1258ca = _0xf9f574.searchParams.get("utm_medium") || "";
          _0x37f683 = _0xf9f574.searchParams.get("utm_campaign") || "";
          _0xf9f574.searchParams.delete("utm_source");
          _0xf9f574.searchParams.delete("utm_medium");
          _0xf9f574.searchParams.delete("utm_campaign");
          _0xf9f574.searchParams.delete("utm_content");
          _0xf9f574.searchParams.delete("utm_term");
          _0x28f63d = _0xf9f574.toString();
        } catch (_0x4fa832) {
          _0x28f63d = _0x1b919b;
        }
      }
      let _0x22aaec = "";
      if (_0x2d542e[153] && _0x2d542e[153][0] && _0x2d542e[153][0][0]) {
        const _0x1b28b6 = _0x2d542e[153][0][0];
        if (_0x1b28b6 && _0x1b28b6[0] && _0x1b28b6[0][0]) {
          _0x22aaec = _0x1b28b6[0][0];
        }
      }
      if (!_0x22aaec && _0x2d542e[157] && _0x2d542e[157][0] && _0x2d542e[157][0][0] && _0x2d542e[157][0][0][0]) {
        _0x22aaec = _0x2d542e[157][0][0][0][0] || "";
      }
      if (!_0x22aaec && _0x2d542e[4] && _0x2d542e[4][3] && _0x2d542e[4][3][1]) {
        _0x22aaec = _0x2d542e[4][3][1] || "";
      }
      _0x22aaec &&= _0x22aaec.replace(/^[""]|[""]$/g, "").trim();
      let _0x37ed90 = "";
      if (_0x2d542e[37] && _0x2d542e[37][0] && _0x2d542e[37][0][0]) {
        const _0x3f3209 = _0x2d542e[37][0][0];
        if (_0x3f3209[6] && _0x3f3209[6][0]) {
          let _0x5444fb = _0x3f3209[6][0];
          if (_0x5444fb.includes("googleusercontent.com")) {
            _0x37ed90 = _0x5444fb.split("=")[0] + "=w800-h600";
          } else {
            _0x37ed90 = _0x5444fb;
          }
        }
      }
      if (!_0x37ed90 && _0x2d542e[72] && _0x2d542e[72][0] && _0x2d542e[72][0][1] && _0x2d542e[72][0][1][6]) {
        const _0x547bfc = _0x2d542e[72][0][1][6];
        if (_0x547bfc && _0x547bfc[0]) {
          _0x37ed90 = _0x547bfc[0].split("=")[0] + "=w800-h600";
        }
      }
      const _0x20dca8 = _0x5132fb ? "https://www.google.com/maps/place/?q=place_id:" + _0x5132fb + "#photos" : "";
      const _0x5b8177 = _0x2d542e[178] && _0x2d542e[178][0] && _0x2d542e[178][0][3] || _0xb2fd25;
      const _0x4102c3 = _0xb2fd25 ? "tel:" + _0xb2fd25.replace(/\D/g, "") : "";
      const _0x19087b = _0x1cb116 ? _0x1cb116.match(/^\d+[\w-]*/)?.[0] || "" : "";
      const _0x2ed179 = _0x2d542e[183] && _0x2d542e[183][1] && _0x2d542e[183][1][6] || _0x32f1bd || "";
      const _0x1c91e1 = typeof navigator !== "undefined" ? navigator.language || "en" : "en";
      const _0x5ec72a = "en_US";
      const _0x472b82 = _0x2d542e[32] && _0x2d542e[32][1] && _0x2d542e[32][1][0] || "Local Business";
      const _0x420ad5 = _0x3c5792 || _0x5132fb;
      const _0x5a8981 = _0x349924 ? "category_" + _0x349924.replace(/\s+/g, "_").toLowerCase() : "establishment";
      const _0x395ae8 = _0x1b919b ? "Yes" : "No";
      const _0x355479 = _0xb2fd25 ? "Yes" : "No";
      const _0x2463cc = _0x303737 ? "Yes" : "No";
      const _0x4937ae = _0x8f06de ? "Yes" : "No";
      const _0x4eafb3 = _0x16450c > 0 ? "Yes" : "No";
      const _0x3bdfb3 = _0x2d542e[75] || _0x2d542e[38] ? "Yes" : "No";
      const _0x45e847 = {
        keyword: _0x376bb8,
        name: _0x21ab66,
        fullAddress: _0x499106,
        streetAddress: _0x1cb116,
        streetNumber: _0x19087b,
        city: _0x412dfc,
        zip: _0x526674,
        municipality: _0x2d84ca,
        state: _0x5e186f,
        country: _0x32f1bd,
        countryCode: _0x2ed179,
        language: _0x1c91e1,
        locale: _0x5ec72a,
        timezone: _0x3c6c0f,
        phone: _0xb2fd25,
        phoneStandardFormat: _0x55baee,
        internationalPhone: _0x5b8177,
        phoneUri: _0x4102c3,
        website: _0x1b919b,
        cleanWebsiteUrl: _0x28f63d,
        domain: _0x5125d2,
        firstCategory: _0x349924,
        secondCategory: _0x430802,
        businessTypeId: _0x5a8981,
        claimedGoogleMyBusiness: _0x1b938b,
        reviewsCount: _0x16450c,
        averageRating: _0x4e339d,
        businessStatus: _0x2c3c77,
        hours: _0x303737,
        saturday: _0x3fb91d,
        sunday: _0x306348,
        monday: _0x4848d3,
        tuesday: _0x2be9a4,
        wednesday: _0x4d2c76,
        thursday: _0x7b381f,
        friday: _0x363563,
        latitude: _0x1aacde,
        longitude: _0x44ca97,
        coordinates: _0x6821d5,
        placeId: _0x5132fb,
        googleFeatureId: _0x3c5792,
        googleMapsInternalId: _0x420ad5,
        searchResultType: _0x472b82,
        menuLink: _0x8f06de,
        gmbUrl: _0x2c9b28,
        cid: _0x1c9d57,
        googleKnowledgeUrl: _0x12feb6,
        kgmid: _0x5d6d47,
        photosPageUrl: _0x20dca8,
        favicon: _0x546cc5,
        reviewUrl: _0x3317b7,
        utmSource: _0x34f64a,
        utmMedium: _0x1258ca,
        utmCampaign: _0x37f683,
        accessibility: _0x559c24,
        serviceOptions: _0x45f079,
        crowd: _0x4ece0c,
        amenities: _0x5815f4,
        fromTheBusiness: _0x2e603e,
        payments: _0x562c00,
        offerings: _0xe956d1,
        hasWebsite: _0x395ae8,
        hasPhone: _0x355479,
        hasHours: _0x2463cc,
        hasSummary: _0x2c1887 ? "Yes" : "No",
        hasReviews: _0x4eafb3,
        summary: _0x2c1887,
        todaysHours: "",
        is24Hours: "",
        allCategories: _0x349924 || "",
        parking: _0x5815f4 || "",
        hasServices: _0x45f079 ? "Yes" : "No",
        searchRank: 0,
        searchKeyword: _0x376bb8 || "",
        searchCity: _0x412dfc || "",
        searchState: _0x5e186f || "",
        searchCountry: _0x32f1bd || "",
        localSeoScore: null,
        profileCompleteness: null,
        reviewScore: null,
        reviewGap: null,
        ratingGap: null,
        email1: null,
        email2: null,
        facebook: null,
        instagram: null,
        linkedin: null,
        youtube: null,
        tiktok: null,
        twitter: null,
        yelp: null,
        whatsapp: null,
        telegram: null,
        pinterest: null,
        snapchat: null,
        favicon_url: null,
        logo_url: null,
        facebook_pixel_id: null,
        gtm_container_id: null
      };
      if (_0x21ab66) {
        _0x44f3af.push(_0x45e847);
      }
    }
    return _0x44f3af;
  } catch (_0xabd2ab) {
    console.error("Error extracting business data", _0xabd2ab);
    return [];
  }
}
async function scrapeKeyword(_0x13210d, _0x3b332b, _0x53c478, _0x573315, _0x492a19, _0x53c1d2 = false) {
  if (!(await a0_0xb8ee5())) {
    await a0_0x301d4e();
    return {
      businesses: [],
      totalResults: 0,
      scrapedResults: 0,
      error: "Update required. Please update the extension to continue using the scraper."
    };
  }
  try {
    const _0x140e83 = await a0_0x58fdc2();
    if (!_0x140e83.allowed) {
      const _0x44b5d8 = {
        businesses: [],
        totalResults: 0,
        scrapedResults: 0,
        error: "Scraping unauthorized: " + (_0x140e83.error || "Challenge failed.")
      };
      return _0x44b5d8;
    }
  } catch (_0x40f003) {
    return {
      businesses: [],
      totalResults: 0,
      scrapedResults: 0,
      error: "Security check failed. Refusing to scrape."
    };
  }
  const _0x52f742 = await readSetting("exactCategoryMatchEnabled");
  const _0x1e0e09 = await readSetting("exactCategoryText");
  const _0x499b44 = _0x1e0e09 ? _0x1e0e09.trim().toLowerCase() : "";
  let _0x502972 = [];
  let _0x1fcaf9 = false;
  let _0x211de3 = null;
  const _0x347357 = (await readSetting("ultraModeEnabled")) || false;
  if (_0x347357 && _0x3b332b && _0x3b332b.trim().length > 0) {
    _0x53c478("🚀 Ultra Mode: Resolving location area for grid search...", {
      initializing: true
    });
    const _0x28464d = await a0_0xe09da(_0x3b332b);
    if (_0x28464d) {
      _0x502972 = a0_0x123168(_0x28464d, 3, 3);
      _0x1fcaf9 = true;
      const [_0x3bd80f, _0x31ee79, _0x26b868, _0x486fb0] = _0x28464d;
      const _0x4d6e5f = (_0x3bd80f + _0x31ee79) / 2;
      const _0x2dfd97 = (_0x26b868 + _0x486fb0) / 2;
      const _0xc8108a = {
        lat: _0x4d6e5f,
        lng: _0x2dfd97
      };
      _0x211de3 = _0xc8108a;
      _0x53c478("🚀 Ultra Mode: Area detected. Splitting into 9 sub-regions for better coverage.", {
        initializing: true
      });
    } else {
      _0x53c478("Could not resolve specific location area. Using standard search.", {
        initializing: true
      });
      _0x1fcaf9 = false;
    }
  }
  if (_0x502972.length === 0) {
    _0x502972 = [{
      lat: null,
      lng: null
    }];
  }
  const _0x2b8649 = [];
  const _0x70d55a = new Set();
  const _0x20f48b = 20;
  let estimatedPages = 20;
  const _0x4f92cf = 12000;
  const websiteBatchSize = 100;
  const _0x5c83fb = _0x492a19 || (() => false);
  const _0x2de3d3 = _0x13210d.trim();
  const _0x1efc37 = _0x3b332b.trim() ? _0x2de3d3 + " in " + _0x3b332b.trim() : _0x2de3d3;
  let _0x3856d4 = 0;
  let _0x1ea463 = (await readSetting("isLicensed")) || false;
  let _0x49b662 = (await readSetting("scrapeWebsiteEnabled")) || false;

  
  const _0x38b589 = _0x1ea463 && _0x49b662;
  const _0x21573e = [];
  const _0x374eb4 = async (_0x56bd75, _0x4c3a23, _0x349e0f) => {
    if (!_0x56bd75 || _0x56bd75.length === 0) {
      return;
    }
    _0x2b8649.push(..._0x56bd75);
    _0x3856d4 += _0x56bd75.length;
    if (_0x573315) {
      try {
        await _0x573315(_0x56bd75);
        const _0x437d25 = {
          currentPage: _0x4c3a23,
          totalPages: estimatedPages,
          savedToDb: true,
          gridIndex: _0x349e0f,
          totalGrids: _0x502972.length
        };
        _0x53c478("Found " + _0x56bd75.length + " new leads (Total unique: " + _0x3856d4 + ")", _0x437d25);
      } catch (_0x720fb6) {
        console.error("Error in pageDataCallback:", _0x720fb6);
      }
    }
  };
  const _0x4d591e = async _0x11660a => {
    if (!_0x11660a || _0x11660a.length === 0 || !_0x38b589) {
      return;
    }
    _0x53c478("Extracting emails/socials for " + _0x11660a.length + " new leads...", {
      extracting: true
    });
    const _0x6037b3 = 50;
    const _0xe9576d = [];
    for (let _0x55bb52 = 0; _0x55bb52 < _0x11660a.length; _0x55bb52 += _0x6037b3) {
      _0xe9576d.push(_0x11660a.slice(_0x55bb52, _0x55bb52 + _0x6037b3));
    }
    for (const _0x28fc0e of _0xe9576d) {
      if (_0x5c83fb()) {
        break;
      }
      await Promise.all(_0x28fc0e.map(async _0x310c72 => {
        if (_0x310c72.website && _0x310c72.website.startsWith("http")) {
          try {
            const _0x13a0ed = {
              action: "scrapeWebsite",
              url: _0x310c72.website
            };
            const _0x4cf0bb = await Promise.race([chrome.runtime.sendMessage(_0x13a0ed).catch(() => null), new Promise(_0x379523 => setTimeout(() => _0x379523(null), _0x4f92cf))]);
            if (_0x4cf0bb && _0x4cf0bb.success && _0x4cf0bb.details) {
              const {
                emails: _0x314cee,
                socialLinks: _0x58a398,
                favicon_url: _0x320613,
                logo_url: _0x2b903b,
                facebook_pixel_id: _0x448004,
                gtm_container_id: _0x5744df
              } = _0x4cf0bb.details;
              const _0x5ce4a6 = [...new Set(_0x314cee || [])];
              _0x310c72.email1 = _0x5ce4a6[0] || null;
              _0x310c72.email2 = _0x5ce4a6[1] || null;
              _0x310c72.facebook = _0x58a398?.facebook || null;
              _0x310c72.instagram = _0x58a398?.instagram || null;
              _0x310c72.linkedin = _0x58a398?.linkedin || null;
              _0x310c72.youtube = _0x58a398?.youtube || null;
              _0x310c72.tiktok = _0x58a398?.tiktok || null;
              _0x310c72.twitter = _0x58a398?.twitter || null;
              _0x310c72.yelp = _0x58a398?.yelp || null;
              _0x310c72.whatsapp = _0x58a398?.whatsapp || null;
              _0x310c72.telegram = _0x58a398?.telegram || null;
              _0x310c72.pinterest = _0x58a398?.pinterest || null;
              _0x310c72.snapchat = _0x58a398?.snapchat || null;
              _0x310c72.favicon_url = _0x320613 || null;
              _0x310c72.logo_url = _0x2b903b || null;
              _0x310c72.facebook_pixel_id = _0x448004 || null;
              _0x310c72.gtm_container_id = _0x5744df || null;
            }
          } catch (_0x5498e4) {}
        }
      }));
    }
  };
  const _0x42660e = async (_0x2fe9f7, _0x544067, _0x4a62f4) => {
    if (!_0x38b589) {
      return;
    }
    while (_0x21573e.length >= websiteBatchSize || _0x2fe9f7 && _0x21573e.length > 0) {
      if (_0x5c83fb()) {
        break;
      }
      const _0x291f63 = _0x2fe9f7 ? _0x21573e.length : websiteBatchSize;
      const _0x39c821 = _0x21573e.splice(0, _0x291f63);
      await _0x4d591e(_0x39c821);
      await _0x374eb4(_0x39c821, _0x544067, _0x4a62f4);
    }
  };
  if (_0x1fcaf9) {
    _0x53c478("Performing initial global search for \"" + _0x1efc37 + "\"...", {
      initializing: true
    });
    _0x502972.unshift({
      isGlobal: true
    });
  }
  const _0x591e95 = _0x1fcaf9 ? 1 : 0;
  const _0x193b9d = Array.from({
    length: _0x502972.length - _0x591e95
  }, (_0xc7ea13, _0x53d024) => _0x53d024 + _0x591e95);
  for (let _0x4fd9af = _0x193b9d.length - 1; _0x4fd9af > 0; _0x4fd9af--) {
    const _0xd2379e = Math.floor(Math.random() * (_0x4fd9af + 1));
    [_0x193b9d[_0x4fd9af], _0x193b9d[_0xd2379e]] = [_0x193b9d[_0xd2379e], _0x193b9d[_0x4fd9af]];
  }
  const _0x425f08 = _0x1fcaf9 ? [0, ..._0x193b9d] : _0x193b9d;
  for (let _0x57afab = 0; _0x57afab < _0x425f08.length; _0x57afab++) {
    const _0xc92002 = _0x425f08[_0x57afab];
    const _0x5204ea = _0x502972[_0xc92002];
    const _0x4f794d = _0x57afab === _0x425f08.length - 1;
    const _0x41f6ea = _0x5204ea.isGlobal === true;
    if (_0x5c83fb()) {
      _0x53c478("Scraping stopped.", {
        completed: false
      });
      break;
    }
    if (_0x1fcaf9) {
      const _0x3b8212 = _0x41f6ea ? "Global City Search" : "Sub-region " + _0x57afab + " of " + (_0x502972.length - 1);
      const _0x281212 = {
        initializing: false,
        gridIndex: _0x57afab,
        totalGrids: _0x502972.length,
        currentPage: 0,
        totalPages: estimatedPages
      };
      _0x53c478("Scanning " + _0x3b8212 + "... (" + _0x3856d4 + " leads so far)", _0x281212);
    }
    const _0x4fae95 = _0x4d5092 => {
      let _0x2221ec = "";
      let _0x342f44 = "";
      let _0x1c983e = "";
      if (_0x41f6ea) {
        const _0x5d1d4c = _0x211de3 ? _0x211de3.lat : 30.2543755;
        const _0x2c3774 = _0x211de3 ? _0x211de3.lng : -97.83812;
        _0x2221ec = "!1d25000!2d" + _0x2c3774 + "!3d" + _0x5d1d4c;
        _0x342f44 = encodeURIComponent(_0x1efc37);
        if (_0x3b332b.trim()) {
          _0x1c983e = "&near=" + encodeURIComponent(_0x3b332b.trim());
        }
      } else if (_0x1fcaf9 && _0x5204ea.lat && _0x5204ea.lng) {
        _0x2221ec = "!1d4500!2d" + _0x5204ea.lng + "!3d" + _0x5204ea.lat;
        _0x342f44 = encodeURIComponent(_0x2de3d3);
        if (_0x3b332b.trim()) {
          _0x1c983e = "&near=" + encodeURIComponent(_0x3b332b.trim());
        }
      } else {
        _0x2221ec = "!1d25000!2d-97.83812!3d30.2543755";
        _0x342f44 = encodeURIComponent(_0x1efc37);
        if (_0x3b332b.trim()) {
          _0x1c983e = "&near=" + encodeURIComponent(_0x3b332b.trim());
        }
      }
      return "https://www.google.com/search?tbm=map&authuser=0&hl=en&gl=us&pb=!4m8!1m3" + _0x2221ec + "!3m2!1i1024!2i768!4f13.1!7i20!8i" + _0x4d5092 + "!10b1&q=" + _0x342f44 + _0x1c983e;
    };
    let _0x3776e0 = true;
    let _0x3b75cb = 0;
    let _0xd8bbd9 = 1;
    let _0x1d425f = 0;
    let _0x51eb8a = 0;
    const _0x27824f = 3;
    while (_0x3776e0) {
      estimatedPages = Math.max(estimatedPages, _0xd8bbd9 + 1);
      if (_0x5c83fb()) {
        break;
      }
      if (!navigator.onLine) {
        _0x53c478("Offline: Scraping paused.", {
          completed: false,
          error: true,
          offline: true
        });
        break;
      }
      _0x53c478("Scraping page " + _0xd8bbd9 + "... (" + _0x3856d4 + " leads found)", {
        currentPage: _0xd8bbd9,
        totalPages: estimatedPages,
        gridIndex: _0x57afab,
        totalGrids: _0x502972.length
      });
      const _0x2d3a02 = _0x4fae95(_0x3b75cb);
      try {
        await chrome.runtime.sendMessage({
          action: "ensureOffscreen"
        }).catch(() => {});
        const _0x560e1c = {
          target: "export",
          action: "fetchProxy",
          url: _0x2d3a02
        };
        const _0x20efce = await chrome.runtime.sendMessage(_0x560e1c);
        if (!_0x20efce || !_0x20efce.success) {
          throw new Error(_0x20efce ? _0x20efce.error : "Failed to fetch from offscreen document");
        }
        const _0x2c3ec8 = {
          url: _0x20efce.url,
          status: _0x20efce.status,
          text: async () => _0x20efce.text
        };
        const _0x3b974e = _0x2c3ec8;
        const _0x2363cc = _0x3b974e.url.includes("/sorry/") || _0x3b974e.url.includes("sorry/index") || _0x3b974e.status === 429;
        if (_0x2363cc) {
          _0x51eb8a++;
          console.log("⚠️ CAPTCHA detected! (Retry " + _0x51eb8a + "/" + _0x27824f + ")");
          const _0xa806e1 = await readSetting("captchaProvider");
          const _0x16ece2 = await readSetting("captchaApiKey_2captcha");
          const _0x5ed490 = await readSetting("captchaApiKey_solvecaptcha");
          const _0x2c8617 = {
            captchaProvider: _0xa806e1,
            captchaApiKey_2captcha: _0x16ece2,
            captchaApiKey_solvecaptcha: _0x5ed490
          };
          const _0x3d9bf0 = _0x2c8617;
          const _0x4fe67e = _0x3d9bf0.captchaProvider || "manual";
          let _0x5a94ee = "";
          if (_0x4fe67e === "2captcha") {
            _0x5a94ee = _0x3d9bf0.captchaApiKey_2captcha;
          } else if (_0x4fe67e === "solvecaptcha") {
            _0x5a94ee = _0x3d9bf0.captchaApiKey_solvecaptcha;
          }
          const _0xcc65bb = _0x4fe67e && _0x4fe67e !== "manual" && _0x5a94ee;
          const _0xcc8657 = _0x3b974e.url.includes("/sorry/") ? _0x3b974e.url : "https://www.google.com/sorry/index";
          if (_0xcc65bb) {
            _0x53c478("🤖 CAPTCHA detected! Opening tab for " + _0x4fe67e + " auto-solve... (Retry " + _0x51eb8a + "/" + _0x27824f + ")", {
              captchaDetected: true
            });
          } else {
            _0x53c478("⚠️ CAPTCHA detected! Opening tab for manual solve... (Retry " + _0x51eb8a + "/" + _0x27824f + ")", {
              captchaDetected: true,
              manual: true
            });
            _0x53c478("⏸️ PAUSED: Please solve the CAPTCHA in the new tab to resume automatically.", {
              captchaDetected: true,
              manual: true
            });
          }
          const _0x18afae = await new Promise(_0x1f4060 => {
            const _0x1a5f29 = {
              url: _0xcc8657,
              active: true
            };
            chrome.tabs.create(_0x1a5f29, _0x1f4060);
          });
          const _0x3c5e43 = {
            action: "monitorCaptchaTab",
            captchaTabId: _0x18afae.id
          };
          await chrome.runtime.sendMessage(_0x3c5e43);
          const _0x1719f9 = (_0xcc65bb ? 2 : 5) * 60 * 1000;
          let _0x27d55f;
          await Promise.race([new Promise(_0x55d705 => {
            const _0x589baa = _0x18e4f4 => {
              if (_0x18e4f4.action === "captchaTabClosed" && _0x18e4f4.captchaTabId === _0x18afae.id) {
                chrome.runtime.onMessage.removeListener(_0x589baa);
                clearTimeout(_0x27d55f);
                _0x55d705("solved");
              }
            };
            chrome.runtime.onMessage.addListener(_0x589baa);
          }), new Promise(_0x1dc3c5 => {
            _0x27d55f = setTimeout(async () => {
              _0x53c478("⏰ 5-minute timeout reached. Auto-closing tab and retrying...", {
                error: true
              });
              try {
                await chrome.tabs.remove(_0x18afae.id);
              } catch (_0x14baca) {}
              _0x1dc3c5("timeout");
            }, _0x1719f9);
          })]);
          _0x53c478("✅ CAPTCHA tab closed. Resuming...", {
            success: true
          });
          await a0_0x5de509(2000);
          if (_0x51eb8a >= _0x27824f) {
            _0x53c478("❌ Max CAPTCHA retries (" + _0x27824f + ") reached. Stopping cell.", {
              error: true
            });
            _0x3776e0 = false;
            break;
          }
          continue;
        }
        const _0x5d7ae9 = await _0x3b974e.text();
        if (_0x5d7ae9.includes("sorry/index") || _0x5d7ae9.includes("unusual traffic") || _0x5d7ae9.includes("solve this captcha")) {
          _0x51eb8a++;
          const _0x1d0714 = await readSetting("captchaProvider");
          const _0x18bc3b = await readSetting("captchaApiKey_2captcha");
          const _0x112752 = await readSetting("captchaApiKey_solvecaptcha");
          const _0x40c597 = _0x1d0714 || "manual";
          const _0x57655c = _0x40c597 === "2captcha" ? _0x18bc3b : _0x40c597 === "solvecaptcha" ? _0x112752 : "";
          const _0x5b3f4c = _0x40c597 && _0x40c597 !== "manual" && _0x57655c;
          if (_0x5b3f4c) {
            _0x53c478("🤖 CAPTCHA detected in response! Opening tab for " + _0x40c597 + " auto-solve... (Retry " + _0x51eb8a + "/" + _0x27824f + ")", {
              captchaDetected: true
            });
          } else {
            _0x53c478("⚠️ CAPTCHA detected in response! Opening tab for manual solve... (Retry " + _0x51eb8a + "/" + _0x27824f + ")", {
              error: true,
              manual: true
            });
          }
          const _0xb84f72 = a0_0x3c175d(_0x5d7ae9);
          const _0x34fff1 = await new Promise(_0x4cbd9e => {
            chrome.tabs.create({
              url: _0xb84f72 || "https://www.google.com/sorry/index",
              active: true
            }, _0x4cbd9e);
          });
          const _0x5567db = {
            action: "monitorCaptchaTab",
            captchaTabId: _0x34fff1.id
          };
          await chrome.runtime.sendMessage(_0x5567db);
          const _0x4cd671 = (_0x5b3f4c ? 2 : 5) * 60 * 1000;
          let _0x1e5ebc;
          await Promise.race([new Promise(_0x8d8fb2 => {
            const _0x5e246f = _0x129561 => {
              if (_0x129561.action === "captchaTabClosed" && _0x129561.captchaTabId === _0x34fff1.id) {
                chrome.runtime.onMessage.removeListener(_0x5e246f);
                clearTimeout(_0x1e5ebc);
                _0x8d8fb2("solved");
              }
            };
            chrome.runtime.onMessage.addListener(_0x5e246f);
          }), new Promise(_0x4c0be4 => {
            _0x1e5ebc = setTimeout(async () => {
              _0x53c478("⏰ Timeout reached. Auto-closing tab...", {
                error: true
              });
              try {
                await chrome.tabs.remove(_0x34fff1.id);
              } catch (_0x3be52a) {}
              _0x4c0be4("timeout");
            }, _0x4cd671);
          })]);
          _0x53c478("✅ CAPTCHA tab closed. Resuming...", {
            success: true
          });
          await a0_0x5de509(2000);
          if (_0x51eb8a >= _0x27824f) {
            _0x53c478("❌ Max CAPTCHA retries reached. Stopping cell.", {
              error: true
            });
            _0x3776e0 = false;
            break;
          }
          continue;
        }
        _0x51eb8a = 0;
        let _0x48fd67 = _0x5d7ae9;
        if (_0x5d7ae9.startsWith(")]}'")) {
          _0x48fd67 = _0x5d7ae9.substring(4);
        }
        let _0x958b34;
        try {
          _0x958b34 = JSON.parse(_0x48fd67);
        } catch (_0x4f1ee9) {
          console.log("Direct JSON parse failed, checking for embedded data...");
          _0x3776e0 = false;
          continue;
        }
        const _0xf4a125 = a0_0x33ac01(_0x958b34, _0x1efc37);
        if (_0xf4a125.length === 0) {
          _0x3776e0 = false;
        } else {
          const _0xaca061 = [];
          for (const _0x5f3da7 of _0xf4a125) {
            const resultKey = _0x5f3da7.placeId || _0x5f3da7.cid || JSON.stringify([_0x5f3da7.name, _0x5f3da7.fullAddress, _0x5f3da7.phone, _0x5f3da7.latitude, _0x5f3da7.longitude]);
            if (resultKey) {
              if (_0x70d55a.has(resultKey)) {
                continue;
              }
              _0x70d55a.add(resultKey);
            }
            _0xaca061.push(_0x5f3da7);
          }
          if (_0xaca061.length > 0) {
            _0x1d425f = 0;
            const _0x3f5d25 = Math.max(..._0xaca061.map(_0x5ce512 => _0x5ce512.reviewsCount || 0), 1);
            const _0x1fd45d = _0xaca061.reduce((_0x3775ae, _0x4e0147) => _0x3775ae + (parseFloat(_0x4e0147.averageRating) || 0), 0) / (_0xaca061.length || 1);
            const _0x36b8e1 = _0xaca061.reduce((_0x3a0d1b, _0x14b5bd) => _0x3a0d1b + (_0x14b5bd.reviewsCount || 0), 0) / (_0xaca061.length || 1);
            _0xaca061.forEach((_0x361ea1, _0x420bd8) => {
              _0x361ea1.searchRank = _0x3856d4 + _0x420bd8 + 1;
              _0x361ea1.searchKeyword = _0x2de3d3;
              _0x361ea1.searchCity = _0x3b332b.trim() || _0x361ea1.city || "";
              _0x361ea1.searchState = _0x361ea1.state || "";
              _0x361ea1.searchCountry = _0x361ea1.country || "";
              _0x361ea1.profileCompleteness = a0_0x422656(_0x361ea1);
              _0x361ea1.reviewScore = Math.min(100, Math.round(_0x361ea1.reviewsCount / _0x3f5d25 * 100));
              _0x361ea1.localSeoScore = a0_0xaac262(_0x361ea1, _0x361ea1.searchRank, _0x3f5d25);
              _0x361ea1.reviewGap = Math.round(_0x36b8e1 - (_0x361ea1.reviewsCount || 0));
              _0x361ea1.ratingGap = parseFloat((_0x1fd45d - (parseFloat(_0x361ea1.averageRating) || 0)).toFixed(1));
            });
            const _0xa23d90 = (await readSetting("isLicensed")) || false;
            let _0x5450b3 = _0xa23d90 ? (await readSetting("scrapeMode")) || "fast" : "fast";
            if (_0x5450b3 === "deep") {
              if (typeof verifyExportPermission === "function") {
                try {
                  await verifyExportPermission({
                    checkDeepMode: true
                  });
                } catch (_0x5c6293) {
                  console.warn("[Deep Mode] License verification failed, falling back to Fast Mode:", _0x5c6293.message);
                  _0x5450b3 = "fast";
                }
              }
            }
            if (_0x5450b3 === "deep") {
              await a0_0x41f64a(_0xaca061, _0x53c478, _0x5c83fb);
            }
            if (_0x38b589) {
              _0x21573e.push(..._0xaca061);
              if (_0x21573e.length >= websiteBatchSize) {
                await _0x42660e(false, _0xd8bbd9, _0x57afab);
              }
            } else {
              await _0x374eb4(_0xaca061, _0xd8bbd9, _0x57afab);
            }
          } else {
            _0x1d425f++;
            if (_0x1d425f >= 2) {
              _0x3776e0 = false;
            }
          }
          _0x3b75cb += _0x20f48b;
          _0xd8bbd9++;
          await a0_0x5de509(1000 + Math.random() * 400);
        }
      } catch (_0xc9ff5b) {
        console.error("Error fetching data:", _0xc9ff5b);
        _0x53c478("Error fetching data: " + _0xc9ff5b.message, {
          error: true
        });
        _0x3776e0 = false;
        await a0_0x5de509(5000);
      }
    }
    await _0x42660e(true, _0xd8bbd9, _0x57afab);
    if (_0x1fcaf9 && !_0x4f794d) {
      await a0_0x5de509(1500);
    }
  }
  if (_0x21573e.length > 0) {
    await _0x42660e(true, estimatedPages, _0x425f08.length - 1);
  }
  return _0x2b8649;
}
var a0_0x3f9be0 = a0_0x33161c({
  "Bolt's Google Maps Scraper 2.4.2/js/custom-export.js"() {
    a0_0x160ea8();
    a0_0x1bb0b7();
    a0_0x56ed8d();
  }
});
async function a0_0x307d2d(_0x50b2ed, _0x329d55 = {}) {
  await chrome.runtime.sendMessage({
    action: "ensureOffscreen"
  }).catch(() => {});
  const _0x2905b8 = {
    target: "export",
    action: "fetchProxy",
    url: _0x50b2ed,
    options: _0x329d55
  };
  const _0x2568d8 = await chrome.runtime.sendMessage(_0x2905b8);
  if (!_0x2568d8 || !_0x2568d8.success) {
    throw new Error(_0x2568d8 ? _0x2568d8.error : "Failed to fetch from proxy");
  }
  return {
    ok: _0x2568d8.ok,
    status: _0x2568d8.status,
    url: _0x2568d8.url,
    text: async () => _0x2568d8.text,
    json: async () => JSON.parse(_0x2568d8.text)
  };
}
async function a0_0x3894b4() {
  return false; // Agency builds are updated manually.
}
async function a0_0x240228() {
  return a0_0x5201f5();
}
async function a0_0x5201f5() {
  a0_0x120ba6 = true;
  await saveSetting("scraping_allowed", "true");
  const _0x186188 = document.getElementById("scrapeButton");
  if (_0x186188 && _0x186188.classList.contains("disabled")) {
    _0x186188.disabled = false;
    _0x186188.title = "";
    _0x186188.classList.remove("disabled");
    _0x186188.innerHTML = "<i class=\"fa-solid fa-search\"></i> Scrape";
    const _0x395d39 = _0x186188.cloneNode(true);
    _0x186188.parentNode.replaceChild(_0x395d39, _0x186188);
  }
  a0_0x568e9b();
}
function a0_0x568e9b() {
  window.isScrapeAllowed = async function () {
    const _0x3dafb4 = (await readSetting("scraper_update_available")) === "true";
    if (_0x3dafb4) {
      return false;
    }
    const _0x5cad96 = await readSetting("scraping_allowed");
    return a0_0x120ba6 && _0x5cad96 !== "false";
  };
  window.showUpdateDetailsModal = a0_0x25a957;
}
async function a0_0x5d7eef() {
  await Promise.all([a0_0x356630("scraper_update_available"), a0_0x356630("scraper_update_version"), a0_0x356630("scraper_update_url"), a0_0x356630("scraper_update_notes"), a0_0x356630("scraper_update_date")]);
}
function a0_0x537d5e(_0x59c552, _0xb696f9) {
  const _0x5099dd = String(_0x59c552).trim().split(".").map(_0x16eaea => parseInt(_0x16eaea, 10));
  const _0x4e5fcc = String(_0xb696f9).trim().split(".").map(_0x4d6f55 => parseInt(_0x4d6f55, 10));
  if (_0x5099dd.join(".") === _0x4e5fcc.join(".")) {
    return false;
  }
  for (let _0x343b78 = 0; _0x343b78 < Math.max(_0x5099dd.length, _0x4e5fcc.length); _0x343b78++) {
    const _0x402886 = _0x5099dd[_0x343b78] || 0;
    const _0xe95513 = _0x4e5fcc[_0x343b78] || 0;
    if (_0x402886 > _0xe95513) {
      return true;
    } else if (_0x402886 < _0xe95513) {
      return false;
    }
  }
  return false;
}
function a0_0x23321d(_0x39feab) {
  if (document.getElementById("update-notification")) {
    return;
  }
  const _0xbd8257 = document.createElement("div");
  _0xbd8257.id = "update-notification";
  _0xbd8257.className = "update-toast";
  _0xbd8257.innerHTML = "\n        <i class=\"fa-solid fa-bell\"></i>\n        <span>New update available: v" + _0x39feab.version + "</span>\n        <button id=\"update-details-btn\" class=\"toast-details-btn\">See details</button>\n        <button id=\"update-close-btn\" class=\"toast-close-btn\">&times;</button>\n    ";
  document.body.appendChild(_0xbd8257);
  document.getElementById("update-close-btn").addEventListener("click", () => {
    _0xbd8257.remove();
  });
  document.getElementById("update-details-btn").addEventListener("click", () => {
    a0_0x25a957(_0x39feab);
  });
}
function a0_0x25a957(_0x44a605) {
  if (!document.getElementById("update-details-modal")) {
    const _0x41b38f = document.createElement("div");
    _0x41b38f.id = "update-details-modal";
    _0x41b38f.className = "custom-modal";
    const _0x2f04c4 = _0x44a605.releaseNotes.map(_0x76759a => "<li>" + _0x76759a + "</li>").join("");
    _0x41b38f.innerHTML = "\n            <div class=\"modal-content\">\n                <span class=\"modal-close\">&times;</span>\n                <h2><i class=\"fa-solid fa-arrow-up-from-bracket\"></i> Update Available</h2>\n                <div id=\"update-modal-body\" class=\"modal-body\">\n                    <p>A new version of Google Maps Scraper is available.</p>\n                    <p><strong>Current version:</strong> " + a0_0x3d73b9 + "</p>\n                    <p><strong>New version:</strong> " + _0x44a605.version + "</p>\n                    <p><strong>Release date:</strong> " + _0x44a605.releaseDate + "</p>\n                    \n                    <h3>What's New:</h3>\n                    <ul>\n                        " + _0x2f04c4 + "\n                    </ul>\n                    \n                    <div style=\"background: rgba(255, 193, 7, 0.1); border: 1px solid rgba(255, 193, 7, 0.3); border-radius: 8px; padding: 12px 16px; margin-top: 20px; display: flex; align-items: flex-start; gap: 10px;\">\n                            <i class=\"fa-solid fa-triangle-exclamation\" style=\"color: #ffc107; margin-top: 2px;\"></i>\n                            <span style=\"color: #e0e0e0; font-size: 13px; line-height: 1.5;\"><strong style=\"color: #ffc107;\">Important:</strong> Please deactivate your license key in License Manager before updating. You can reactivate it after installing the new version.</span>\n                        </div>\n                    <div class=\"update-modal-buttons\">\n                        <a href=\"" + _0x44a605.downloadUrl + "\" target=\"_blank\" class=\"update-modal-button primary\">\n                            <i class=\"fa-solid fa-download\"></i> Download Update\n                        </a>\n                        <button id=\"update-later-btn\" class=\"update-modal-button secondary\">\n                            <i class=\"fa-solid fa-clock\"></i> Remind Me Later\n                        </button>\n                    </div>\n                </div>\n            </div>\n        ";
    document.body.appendChild(_0x41b38f);
    const _0x542b56 = _0x41b38f.querySelector(".modal-close");
    const _0x151020 = _0x41b38f.querySelector("#update-later-btn");
    _0x542b56.addEventListener("click", async () => {
      _0x41b38f.classList.remove("show");
      await saveSetting("scraper_update_remind_later", (Date.now() + 600000).toString());
    });
    _0x151020.addEventListener("click", async () => {
      _0x41b38f.classList.remove("show");
      await saveSetting("scraper_update_remind_later", (Date.now() + 600000).toString());
    });
    _0x41b38f.addEventListener("click", _0x3d5788 => {
      if (_0x3d5788.target === _0x41b38f) {
        _0x41b38f.classList.remove("show");
      }
    });
  }
  const _0x4ca804 = document.getElementById("update-details-modal");
  _0x4ca804.classList.add("show");
}
async function a0_0x44ee37() {
  let _0x16d245 = null;
  let _0x44d57c = null;
  let _0xe47cc5 = null;
  try {
    const _0x259253 = await readSetting("scraper_plan_pricing");
    if (_0x259253) {
      _0x16d245 = JSON.parse(_0x259253);
    }
  } catch (_0x202bae) {}
  try {
    const _0x3ab660 = await readSetting("scraper_coupon_info");
    if (_0x3ab660) {
      _0x44d57c = JSON.parse(_0x3ab660);
    }
  } catch (_0x3c1f58) {}
  try {
    const _0x73d22e = await readSetting("scraper_product_ids");
    if (_0x73d22e) {
      _0xe47cc5 = JSON.parse(_0x73d22e);
    }
  } catch (_0x21316c) {}
  return {
    pricing: _0x16d245 || {
      starter: {
        price: 79,
        oldPrice: 119
      },
      proTrial: {
        price: 5
      },
      pro: {
        price: 159,
        oldPrice: 200
      }
    },
    coupon: _0x44d57c,
    productIds: _0xe47cc5 || {
      starter: "pdt_zRcz0UVPz8iZZei03jECC",
      pro: "pdt_gpJWGgYsThNK9bV6pfu9o",
      proTrial: "pdt_ylYIVquYdtlWmTY3XOF2i"
    }
  };
}
var a0_0x3d73b9;
var a0_0x120ba6;
var a0_0x36b103 = a0_0x33161c({
  "Bolt's Google Maps Scraper 2.4.2/core/update.js"() {
    a0_0x1bb0b7();
    a0_0x3d73b9 = "2.4.2";
    a0_0x120ba6 = true;
    document.addEventListener("DOMContentLoaded", async () => {
      a0_0x568e9b();
      if (location.pathname.includes("newtab.html")) {
        const _0x5db6d4 = (await readSetting("scraper_update_available")) === "true";
        const _0x59f2df = await readSetting("scraper_update_version");
        if (_0x5db6d4 && _0x59f2df) {
          if (!a0_0x537d5e(_0x59f2df, a0_0x3d73b9)) {
            await a0_0x5d7eef();
            await a0_0x5201f5();
            const _0x8b55e0 = document.getElementById("update-notification");
            if (_0x8b55e0) {
              _0x8b55e0.remove();
            }
            const _0x1d0aef = document.getElementById("update-details-modal");
            if (_0x1d0aef) {
              _0x1d0aef.classList.remove("show");
            }
          } else {
            await a0_0x240228();
          }
        }
        const _0x1ea80c = parseInt((await readSetting("scraper_update_remind_later")) || "0");
        const _0x5e5fe7 = Date.now();
        if (_0x1ea80c > _0x5e5fe7) {
          const _0x184093 = _0x1ea80c - _0x5e5fe7;
          setTimeout(async () => {
            a0_0x3894b4().then(async _0x4ca1ab => {
              if (_0x4ca1ab) {
                const [_0x18aca1, _0x16c068, _0x994f, _0x1ed07b] = await Promise.all([readSetting("scraper_update_version"), readSetting("scraper_update_url"), readSetting("scraper_update_notes"), readSetting("scraper_update_date")]);
                const _0x4aace8 = {
                  version: _0x18aca1,
                  downloadUrl: _0x16c068,
                  releaseNotes: JSON.parse(_0x994f || "[]"),
                  releaseDate: _0x1ed07b
                };
                if (_0x4aace8.version) {
                  a0_0x23321d(_0x4aace8);
                  a0_0x240228();
                }
              }
            }).catch(_0x58b863 => {});
          }, _0x184093);
        } else {
          await saveSetting("scraper_update_remind_later", "0");
          a0_0x3894b4().then(async _0x54f64e => {
            if (_0x54f64e) {
              const [_0x5e1d73, _0x21b2d8, _0x448fbe, _0x29dce1] = await Promise.all([readSetting("scraper_update_version"), readSetting("scraper_update_url"), readSetting("scraper_update_notes"), readSetting("scraper_update_date")]);
              const _0x3ac012 = {
                version: _0x5e1d73,
                downloadUrl: _0x21b2d8,
                releaseNotes: JSON.parse(_0x448fbe || "[]"),
                releaseDate: _0x29dce1
              };
              if (_0x3ac012.version) {
                a0_0x23321d(_0x3ac012);
                a0_0x240228();
              }
            }
          }).catch(_0x19c0c8 => {});
        }
        setInterval(async () => {
          const _0x4dcb17 = (await readSetting("scraper_update_available")) === "true";
          if (_0x4dcb17) {
            await a0_0x240228();
          }
        }, 2000);
      }
    });
  }
});
var a0_0x1d59cf = {};
const a0_0x50965a = {
  authenticatedFetch: () => a0_0x1434b3,
  connectGoogleAccount: () => a0_0x2a85af,
  deleteSpreadsheet: () => a0_0x372c8f,
  extractSheetIdFromUrl: () => a0_0x1f3d1a,
  getAuthToken: () => a0_0x478b6f,
  isGoogleConnected: () => a0_0x504495,
  removeCachedToken: () => a0_0x39ac29,
  signOutGoogle: () => a0_0x37271b,
  verifySpreadsheetExists: () => a0_0x36f8f1
};
a0_0x30a514(a0_0x1d59cf, a0_0x50965a);
async function a0_0x3bafb4() {
  return await readSetting("googleRefreshToken");
}
async function a0_0x2f0331(_0x447704) {
  await saveSetting("googleRefreshToken", _0x447704);
}
async function a0_0x2d1d60() {
  await a0_0x356630("googleRefreshToken");
}
async function a0_0x53657a() {
  return await readSetting("googleAuthState");
}
async function a0_0x23b89e(_0x55018b) {
  await saveSetting("googleAuthState", _0x55018b);
}
async function a0_0x37add7(_0x113235) {
  const _0x13f28d = (await a0_0x53657a()) || {};
  const _0xf7741d = {
    ..._0x13f28d,
    ..._0x113235
  };
  const _0x14083b = _0xf7741d;
  await a0_0x23b89e(_0x14083b);
  return _0x14083b;
}
async function a0_0x326013() {
  await a0_0x356630("googleAuthState");
}
function a0_0x353bab() {
  return "https://boltscraper.com/api/v2/oauth/callback";
}
async function a0_0x350703(_0x3d4340) {
  const _0x2f9f3e = {
    refresh_token: _0x3d4340
  };
  const _0x5a9e94 = await fetch(a0_0x3d4a75, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(_0x2f9f3e)
  });
  if (!_0x5a9e94.ok) {
    const _0x2edf6e = await _0x5a9e94.text();
    if (_0x5a9e94.status === 400 || _0x5a9e94.status === 401) {
      await a0_0x326013();
      await a0_0x2d1d60();
    }
    throw new Error("Token refresh failed: " + _0x5a9e94.status + " - " + _0x2edf6e);
  }
  let _0x36a8ac = await _0x5a9e94.json();
  if (_0x36a8ac.success && _0x36a8ac.tokens) {
    _0x36a8ac = _0x36a8ac.tokens;
  }
  const _0x47d3e1 = _0x36a8ac.expires_in || 3600;
  await a0_0x37add7({
    accessToken: _0x36a8ac.access_token,
    tokenExpiry: Date.now() + _0x47d3e1 * 1000 - 60000
  });
  return _0x36a8ac.access_token;
}
async function a0_0x478b6f(_0x29ef4f = true) {
  const _0x47d905 = await a0_0x53657a().catch(() => null);
  if (_0x47d905?.accessToken && _0x47d905?.tokenExpiry && Date.now() < _0x47d905.tokenExpiry) {
    return _0x47d905.accessToken;
  }
  let _0x5b5efb = await a0_0x3bafb4().catch(() => null);
  if (!_0x5b5efb) {
    const {
      googleRefreshToken: _0x17571a
    } = await chrome.storage.local.get(["googleRefreshToken"]);
    if (_0x17571a) {
      try {
        await a0_0x2f0331(_0x17571a);
        await chrome.storage.local.remove(["googleRefreshToken"]).catch(() => {});
        _0x5b5efb = _0x17571a;
      } catch (_0x49c17c) {
        _0x5b5efb = _0x17571a;
      }
    }
  }
  if (_0x5b5efb) {
    try {
      const _0x125e0e = await a0_0x350703(_0x5b5efb);
      return _0x125e0e;
    } catch (_0x19b118) {
      console.warn("[Auth] Refresh token failed, may need re-login:", _0x19b118.message);
    }
  }
  if (!_0x29ef4f) {
    throw new Error("No valid token and interactive mode is off");
  }
  const _0x503cf8 = Math.random().toString(36).substring(2, 15);
  await saveSetting("oauthState", _0x503cf8);
  const _0x472852 = a0_0x353bab();
  const _0x4774d9 = "https://accounts.google.com/o/oauth2/v2/auth?client_id=" + encodeURIComponent(a0_0x5a8f0d) + "&response_type=code&redirect_uri=" + encodeURIComponent(_0x472852) + "&scope=" + encodeURIComponent(a0_0x44114e) + "&access_type=offline&state=" + encodeURIComponent(_0x503cf8) + "&prompt=consent";
  return new Promise((_0x1c3405, _0x5b3014) => {
    const _0x297fd1 = 600;
    const _0x2cc3d6 = 750;
    const _0x1a1094 = Math.round((screen.width - _0x297fd1) / 2);
    const _0x5c0b05 = Math.round((screen.height - _0x2cc3d6) / 2);
    const _0x1ad8b7 = {
      url: _0x4774d9,
      type: "popup",
      width: _0x297fd1,
      height: _0x2cc3d6,
      left: _0x1a1094,
      top: _0x5c0b05,
      focused: true
    };
    chrome.windows.create(_0x1ad8b7, _0x467b2c => {
      const _0x2ab83b = _0x467b2c.id;
      const _0x1905cc = async function (_0x25c6aa, _0x147b24, _0x2f79a9) {
        if (_0x25c6aa.action === "oauthTokenResult" && _0x25c6aa.state === _0x503cf8) {
          chrome.runtime.onMessage.removeListener(_0x1905cc);
          chrome.windows.remove(_0x2ab83b).catch(() => {});
          if (_0x25c6aa.error) {
            _0x5b3014(new Error(_0x25c6aa.error));
            return;
          }
          const _0x5d400c = _0x25c6aa.tokens;
          const _0xdcaa2c = _0x5d400c.expires_in || 3600;
          try {
            if (_0x5d400c.refresh_token) {
              await a0_0x2f0331(_0x5d400c.refresh_token);
            }
            await a0_0x37add7({
              accessToken: _0x5d400c.access_token,
              tokenExpiry: Date.now() + _0xdcaa2c * 1000 - 60000
            });
            await a0_0x356630("oauthState");
            _0x1c3405(_0x5d400c.access_token);
          } catch (_0x857add) {
            _0x5b3014(_0x857add);
          }
        }
      };
      chrome.runtime.onMessage.addListener(_0x1905cc);
      const _0x394c4b = function (_0x2691d6) {
        if (_0x2691d6 === _0x2ab83b) {
          chrome.windows.onRemoved.removeListener(_0x394c4b);
          chrome.runtime.onMessage.removeListener(_0x1905cc);
          _0x5b3014(new Error("Authorization window was closed by user"));
        }
      };
      chrome.windows.onRemoved.addListener(_0x394c4b);
    });
  });
}
async function a0_0x39ac29(_0x4eb197) {
  await a0_0x326013();
  await a0_0x2d1d60();
  await a0_0x547510();
  if (_0x4eb197) {
    await fetch("https://accounts.google.com/o/oauth2/revoke?token=" + _0x4eb197).catch(() => {});
  }
}
async function a0_0x37271b() {
  try {
    const _0x25ec44 = await a0_0x53657a();
    const _0x342ed6 = _0x25ec44?.accessToken;
    if (_0x342ed6) {
      await a0_0x39ac29(_0x342ed6);
    }
    await chrome.storage.local.remove(["googleUserEmail", "googleUserName", "googleConnected", "googleAccessToken", "googleTokenExpiry", "googleRefreshToken"]);
    return {
      success: true
    };
  } catch (_0x54f8ce) {
    const _0x118b7e = {
      success: false,
      error: _0x54f8ce.message
    };
    return _0x118b7e;
  }
}
async function a0_0x38ea09(_0x347cc0) {
  const _0x15cdcf = {
    Authorization: "Bearer " + _0x347cc0
  };
  const _0x50cbdf = {
    headers: _0x15cdcf
  };
  const _0x3f3ee8 = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", _0x50cbdf);
  if (!_0x3f3ee8.ok) {
    throw new Error("Failed to get user profile: " + _0x3f3ee8.status);
  }
  return _0x3f3ee8.json();
}
async function a0_0x2a85af() {
  try {
    const _0x4bbc67 = await a0_0x478b6f(true);
    const _0x28bc2c = await a0_0x38ea09(_0x4bbc67);
    const _0x2177a9 = {
      connected: true,
      userEmail: _0x28bc2c.email,
      userName: _0x28bc2c.name || _0x28bc2c.email
    };
    await a0_0x37add7(_0x2177a9);
    const _0x39df98 = {
      success: true,
      email: _0x28bc2c.email,
      name: _0x28bc2c.name || _0x28bc2c.email
    };
    return _0x39df98;
  } catch (_0x107d95) {
    const _0x2c994f = {
      success: false,
      error: _0x107d95.message
    };
    return _0x2c994f;
  }
}
async function a0_0x1434b3(_0x1fd230, _0x86b853 = {}) {
  let _0x380e7b = await a0_0x478b6f(false).catch(() => null);
  if (!_0x380e7b) {
    _0x380e7b = await a0_0x478b6f(true);
  }
  const _0x144c38 = async _0x16e37f => {
    const _0x2b2223 = {
      Authorization: "Bearer " + _0x16e37f,
      "Content-Type": "application/json",
      ...(_0x86b853.headers || {})
    };
    const _0x51edf2 = _0x2b2223;
    const _0x49cbe7 = {
      ..._0x86b853
    };
    _0x49cbe7.headers = _0x51edf2;
    return fetch(_0x1fd230, _0x49cbe7);
  };
  let _0x4f9a37 = await _0x144c38(_0x380e7b);
  if (_0x4f9a37.status === 401) {
    await a0_0x39ac29(_0x380e7b);
    _0x380e7b = await a0_0x478b6f(true);
    _0x4f9a37 = await _0x144c38(_0x380e7b);
  }
  return _0x4f9a37;
}
async function a0_0x547510() {
  await a0_0x356630("googleConnected");
  await a0_0x356630("googleUserEmail");
  await a0_0x356630("googleUserName");
}
async function a0_0x504495() {
  try {
    const _0x2b3044 = await a0_0x53657a().catch(() => null);
    if (_0x2b3044?.connected && _0x2b3044?.userEmail) {
      return {
        connected: true,
        email: _0x2b3044.userEmail
      };
    }
    const _0x2037e6 = await readSetting("googleConnected");
    const _0x304d57 = await readSetting("googleUserEmail");
    if (_0x2037e6 === "true" && _0x304d57) {
      const _0x3c8243 = {
        connected: true,
        email: _0x304d57
      };
      return _0x3c8243;
    }
    return {
      connected: false
    };
  } catch {
    return {
      connected: false
    };
  }
}
async function a0_0x372c8f(_0x3b717d) {
  const _0x2d9657 = await a0_0x1434b3(a0_0x333cc4 + "/" + _0x3b717d, {
    method: "DELETE"
  });
  return _0x2d9657.ok || _0x2d9657.status === 404;
}
async function a0_0x36f8f1(_0x295d00) {
  if (!_0x295d00) {
    return false;
  }
  try {
    const _0x193714 = await a0_0x1434b3(a0_0x333cc4 + "/" + _0x295d00 + "?fields=id,trashed", {
      method: "GET"
    });
    if (!_0x193714.ok) {
      return false;
    }
    const _0xd2cdfb = await _0x193714.json();
    return !_0xd2cdfb.trashed;
  } catch (_0x255a83) {
    console.error("[Sheets] Error verifying sheet existence:", _0x255a83);
    return false;
  }
}
function a0_0x1f3d1a(_0x48e367) {
  if (!_0x48e367) {
    return null;
  }
  const _0x547742 = _0x48e367.match(/\/d\/([a-zA-Z0-9-_]+)/);
  if (_0x547742) {
    return _0x547742[1];
  } else {
    return null;
  }
}
var a0_0x333cc4;
var a0_0x5a8f0d;
var a0_0x3d4a75;
var a0_0x44114e;
var a0_0x362cce = a0_0x33161c({
  "Bolt's Google Maps Scraper 2.4.2/core/google-sheets.js"() {
    a0_0x1bb0b7();
    a0_0x333cc4 = "https://www.googleapis.com/drive/v3/files";
    a0_0x5a8f0d = "783836397027-f1ku243ko1r8drolcmmrlsa02ce0kheh.apps.googleusercontent.com";
    a0_0x3d4a75 = "https://boltscraper.com/api/v2/oauth/refresh";
    a0_0x44114e = ["https://www.googleapis.com/auth/drive.file", "https://www.googleapis.com/auth/userinfo.email", "https://www.googleapis.com/auth/userinfo.profile"].join(" ");
  }
});
var a0_0x16f5a0;
var a0_0x2fe2c7;
const a0_0x2600af = {
  "Bolt's Google Maps Scraper 2.4.2/html/view.js": function () {
    a0_0x16f5a0 = "\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>Bolt's Google Maps Scraper</title>\n    <link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css\">\n    <script src=\"../js/vendor/csv.min.js\"></script> <!-- Load Supabase JS Client (renamed file) -->\n</head>\n<body>\n    <div class=\"container\">\n        <div class=\"header\">\n            <div class=\"header-left\">\n                <img src=\"../assets/logo.png\" alt=\"Logo\" class=\"logo\">\n                <h1 id=\"dynamicText\">Bolt's Google Maps Scraper</h1>\n            </div>\n            <div class=\"link-container\">\n                <h4>\n                    <span id=\"link1\" class=\"author-link\" data-tooltip=\"By BoltScraper\">\n                        <i class=\"fa-solid fa-bolt\"></i>\n                    </span>\n                </h4>\n                <h4>\n                    <span id=\"link2\" class=\"icon-link\" data-tooltip=\"Get Support\">\n                        <i class=\"fa-solid fa-headset\"></i>\n                    </span>\n                </h4>\n                <h4>\n                    <span id=\"tutorial-btn\" class=\"icon-link\" data-tooltip=\"Watch Tutorial\">\n                        <i class=\"fa-brands fa-youtube\"></i>\n                    </span>\n                </h4>\n                \n                <h4>\n                    <span id=\"more-scrapers-btn\" class=\"icon-link\" data-tooltip=\"More Scrapers\">\n                        <i class=\"fa-solid fa-boxes-stacked\"></i>\n                    </span>\n                </h4>\n                \n                <h4>\n                    <span id=\"info-btn\" class=\"icon-link\" data-tooltip=\"How to use\">\n                        <i class=\"fa-solid fa-circle-question\"></i>\n                    </span>\n                </h4>\n                \n                <h4>\n                    <span id=\"feedback-btn\" class=\"icon-link\" data-tooltip=\"Send Feedback\">\n                        <i class=\"fa-solid fa-comment-dots\"></i>\n                    </span>\n                </h4>\n              \n                <h4>\n                    <span id=\"license-btn\" class=\"icon-link\" data-tooltip=\"license Manager\">\n                    <i class=\"fa-solid fa-key\"></i>\n                    </span>\n                </h4>\n            </div>\n        </div>\n        \n        <div class=\"input-scrape-container\">\n            <div class=\"textarea-container\">\n                <input \n                    type=\"text\"\n                    id=\"keywordInput\" \n                    placeholder=\"Enter keywords separated by comma (e.g., roofing in Austin TX, plumbing in Dallas TX)\"\n                    spellcheck=\"false\"\n                />\n            </div>\n             <!-- Add CSV Upload Button -->\n            <button id=\"upload-csv-btn\" class=\"upload-btn\" title=\"Upload keywords file (CSV/TXT). Supports: 1) One keyword per line OR 2) Comma-separated keywords in a single line\">\n                <i class=\"fa-solid fa-file-arrow-up\"></i> Upload keyword\n            </button>\n            <button id=\"keyword-gen-btn\" class=\"upload-btn\" title=\"Generate keywords using our bulk keyword generator\">\n                <i class=\"fa-solid fa-wand-magic-sparkles\"></i> Generate Keywords\n            </button>\n           \n            <!-- Scrape Website Toggle Button (PRO only) -->\n            <button id=\"scrape-website-btn\" class=\"upload-btn\" title=\"Scrape websites for emails &amp; social links (PRO only)\">\n                <i class=\"fa-solid fa-globe\"></i> Scrape Website\n            </button>\n            <!-- Ultra Mode Toggle Button (PRO only) -->\n            <button id=\"ultra-mode-btn\" class=\"upload-btn\" title=\"Ultra Mode: Scrape sub-regions for maximum lead coverage (PRO only)\">\n                <i class=\"fa-solid fa-rocket\"></i> Ultra Mode (Off)\n            </button>\n            <!-- Scrape Mode Toggle Button (Fast vs Deep) -->\n            <button id=\"scrape-mode-btn\" class=\"upload-btn\" style=\"display: none;\" title=\"Toggle Scraping Mode: Fast Mode (Fastest ~20 leads/sec) vs Deep Mode (Rich Place Card & GMB attributes)\">\n                <i class=\"fa-solid fa-bolt\"></i> Mode: Fast\n            </button>\n            <!-- Get PRO Button (shown only in free mode) -->\n            <button id=\"get-pro-btn\" class=\"upload-btn\" title=\"Upgrade to PRO for website scraping\" style=\"display: none;\">\n            <i class=\"fa-solid fa-crown\"></i>\n            Try Pro At $1\n        </button>\n            <!-- Hidden file input -->\n            <input type=\"file\" id=\"csv-file-input\" accept=\".csv,.txt\" style=\"display: none;\" />\n        </div>\n        \n        <!-- Move Buttons Up -->\n        <div class=\"button-container\">\n            <button id=\"scrapeButton\"><i class=\"fa-solid fa-play\"></i> Scrape</button>\n            <button id=\"pauseResumeBtn\" disabled><i class=\"fa-solid fa-pause\"></i> Pause</button>\n            <button id=\"csv-btn\"><i class=\"fa-solid fa-file-csv\"></i> Download CSV</button>\n            <button id=\"excel-btn\"><i class=\"fa-solid fa-file-excel\"></i> Download Excel</button>\n            <button id=\"sheets-btn\" title=\"Open in Google Sheets\"><i class=\"fa-solid fa-table\"></i> Google Sheet</button>\n           \n            <button id=\"clear-btn\"><i class=\"fa-solid fa-trash\"></i> Clear Results</button>\n            <button id=\"history-btn\"><i class=\"fa-solid fa-clock-rotate-left\"></i> History</button>\n             <button id=\"settings-btn\">\n                <i class=\"fa-solid fa-gear\"></i> Settings\n            </button>\n        </div>\n        \n        <!-- Move Stats Down -->\n        <div class=\"stats-info\">\n            <p><strong>Keywords Progress</strong><span id=\"keywordCount\">0/0</span></p>\n            <p><strong>Scraping Progress</strong><span id=\"scrapingProgress\">0.0%</span></p>\n            <p><strong>Total Leads Scraped</strong><span id=\"totalLeadsCount\">0</span></p>\n            <p><strong>Unique Leads</strong><span id=\"uniqueLeadCount\">0</span></p>\n            <p><strong>Emails</strong><span id=\"emailCount\">0</span></p>\n            <p><strong>Phone Numbers</strong><span id=\"phoneCount\">0</span></p>\n            <p><strong>Total Scraping Time</strong><span id=\"scrapingTime\">00:00</span></p>\n        </div>\n\n        <!-- Status Message Area -->\n        <div id=\"status-area\" class=\"status-area\"></div> \n\n        <!-- Resume Session Banner - shows when previous session was interrupted -->\n        <div id=\"resume-session-banner\" class=\"resume-session-banner\" style=\"display: none;\">\n            <div class=\"resume-content\">\n                <i class=\"fa-solid fa-rotate-right\"></i>\n                <span>Previous session interrupted at keyword <strong id=\"resume-keyword-index\">0</strong> \n                of <strong id=\"resume-keyword-total\">0</strong>. \n                <strong id=\"resume-lead-count\">0</strong> leads already saved.</span>\n            </div>\n            <div class=\"resume-actions\">\n                <button id=\"resume-session-btn\" class=\"settings-button primary\">\n                    <i class=\"fa-solid fa-play\"></i> Resume\n                </button>\n                <button id=\"discard-session-btn\" class=\"settings-button secondary\">\n                    <i class=\"fa-solid fa-trash\"></i> Discard\n                </button>\n            </div>\n        </div>\n\n        <div class=\"table-container\">\n            <table id=\"resultsTable\">\n                <colgroup>\n                    <col style=\"width: 150px;\"> <!-- Keyword -->\n                    <col style=\"width: 250px;\"> <!-- Name -->\n                    <col class=\"col-deep-mode\" style=\"width: 250px;\"> <!-- Summary -->\n                    <col style=\"width: 300px;\"> <!-- Full Address -->\n                    <col style=\"width: 200px;\"> <!-- Street Address -->\n                    <col style=\"width: 100px;\"> <!-- City -->\n                    <col style=\"width: 80px;\">  <!-- Zip -->\n                    <col style=\"width: 120px;\"> <!-- Municipality -->\n                    <col style=\"width: 80px;\">  <!-- State -->\n                    <col style=\"width: 100px;\"> <!-- Country -->\n                    <col style=\"width: 100px;\"> <!-- Timezone -->\n                    <col style=\"width: 150px;\"> <!-- Phone -->\n                    <col style=\"width: 180px;\"> <!-- Phone Standard Format -->\n                    <col style=\"width: 250px;\"> <!-- Website -->\n                    <col style=\"width: 200px;\"> <!-- Clean Website URL -->\n                    <col style=\"width: 120px;\"> <!-- Domain -->\n                     <!-- Website Scraping Fields -->\n                    <col style=\"width: 200px;\"> <!-- Email 1 -->\n                    <col style=\"width: 200px;\"> <!-- Email 2 -->\n                    <col style=\"width: 100px;\"> <!-- Facebook -->\n                    <col style=\"width: 100px;\"> <!-- Instagram -->\n                    <col style=\"width: 100px;\"> <!-- LinkedIn -->\n                    <col style=\"width: 100px;\"> <!-- YouTube -->\n                    <col style=\"width: 100px;\"> <!-- TikTok -->\n                    <col style=\"width: 100px;\"> <!-- Twitter -->\n                    <col style=\"width: 100px;\"> <!-- Yelp -->\n                    <col style=\"width: 100px;\"> <!-- WhatsApp -->\n                    <col style=\"width: 100px;\"> <!-- Telegram -->\n                    <col style=\"width: 100px;\"> <!-- Pinterest -->\n                    <col style=\"width: 100px;\"> <!-- Snapchat -->\n                    <col style=\"width: 150px;\"> <!-- First Category -->\n                    <col style=\"width: 150px;\"> <!-- Second Category -->\n                    <col class=\"col-deep-mode\" style=\"width: 200px;\"> <!-- All Categories -->\n                    <col style=\"width: 120px;\">  <!-- Claimed -->\n                    <col style=\"width: 100px;\"> <!-- Reviews Count -->\n                    <col style=\"width: 100px;\"> <!-- Average Rating -->\n                    <col style=\"width: 100px;\"> <!-- Business Status -->\n                    <col style=\"width: 300px;\"> <!-- Hours -->\n                    <col class=\"col-deep-mode\" style=\"width: 160px;\"> <!-- Today's Hours -->\n                    <col class=\"col-deep-mode\" style=\"width: 110px;\"> <!-- 24 Hours -->\n                    <col style=\"width: 120px;\"> <!-- Saturday -->\n                    <col style=\"width: 120px;\"> <!-- Sunday -->\n                    <col style=\"width: 120px;\"> <!-- Monday -->\n                    <col style=\"width: 120px;\"> <!-- Tuesday -->\n                    <col style=\"width: 120px;\"> <!-- Wednesday -->\n                    <col style=\"width: 120px;\"> <!-- Thursday -->\n                    <col style=\"width: 120px;\"> <!-- Friday -->\n\n                    <col style=\"width: 200px;\"> <!-- Favicon URL -->\n                    <col style=\"width: 200px;\"> <!-- Logo URL -->\n                    <col style=\"width: 150px;\"> <!-- Facebook Pixel ID -->\n                    <col style=\"width: 150px;\"> <!-- GTM Container ID -->\n                    <col style=\"width: 120px;\"> <!-- Latitude -->\n                    <col style=\"width: 120px;\"> <!-- Longitude -->\n                    <col style=\"width: 200px;\"> <!-- Coordinates -->\n                    <col style=\"width: 200px;\"> <!-- Place ID -->\n                    <col style=\"width: 200px;\"> <!-- Google Feature ID -->\n                    <col style=\"width: 200px;\"> <!-- Menu Link -->\n                    <col style=\"width: 200px;\"> <!-- GMB URL -->\n                    <col style=\"width: 150px;\"> <!-- CID -->\n                    <col style=\"width: 200px;\"> <!-- Google Knowledge URL -->\n                    <col style=\"width: 150px;\"> <!-- KGMID -->\n                    <col style=\"width: 200px;\"> <!-- Photos Page URL -->\n                    <col style=\"width: 200px;\"> <!-- Favicon -->\n                    <col style=\"width: 200px;\"> <!-- Review URL -->\n                    <col style=\"width: 100px;\"> <!-- UTM Source -->\n                    <col style=\"width: 100px;\"> <!-- UTM Medium -->\n                    <col style=\"width: 100px;\"> <!-- UTM Campaign -->\n                    <col style=\"width: 200px;\"> <!-- Accessibility -->\n                    <col style=\"width: 200px;\"> <!-- Service Options -->\n                    <col style=\"width: 200px;\"> <!-- Crowd -->\n                    <col style=\"width: 200px;\"> <!-- Amenities -->\n                    <col style=\"width: 200px;\"> <!-- From Business -->\n                    <col style=\"width: 200px;\"> <!-- Payments -->\n                    <col style=\"width: 200px;\"> <!-- Offerings -->\n                    <col class=\"col-deep-mode\" style=\"width: 180px;\"> <!-- Parking -->\n                    <!-- SEO & Instant Calculated Metrics -->\n                    <col style=\"width: 120px;\"> <!-- Search Rank -->\n                    <col style=\"width: 150px;\"> <!-- Local SEO Score -->\n                    <col style=\"width: 180px;\"> <!-- Profile Completeness % -->\n                    <col style=\"width: 130px;\"> <!-- Review Score -->\n                    <col style=\"width: 130px;\"> <!-- Review Gap -->\n                    <col style=\"width: 130px;\"> <!-- Rating Gap -->\n                    <!-- Search Context & Formatting -->\n                    <col style=\"width: 180px;\"> <!-- Search Keyword -->\n                    <col style=\"width: 160px;\"> <!-- Search City -->\n                    <col style=\"width: 130px;\"> <!-- Search State -->\n                    <col style=\"width: 160px;\"> <!-- Search Country -->\n                    <col style=\"width: 160px;\"> <!-- Result Type -->\n                    <col style=\"width: 180px;\"> <!-- Phone URI -->\n                    <col style=\"width: 190px;\"> <!-- International Phone -->\n                    <col style=\"width: 140px;\"> <!-- Street Number -->\n                    <col style=\"width: 130px;\"> <!-- Country Code -->\n                    <col style=\"width: 120px;\"> <!-- Language -->\n                    <col style=\"width: 120px;\"> <!-- Locale -->\n                    <col style=\"width: 200px;\"> <!-- Google Internal ID -->\n                    <col style=\"width: 190px;\"> <!-- Business Type ID -->\n                    <!-- Instant Completeness Flags -->\n                    <col style=\"width: 130px;\"> <!-- Has Website -->\n                    <col style=\"width: 130px;\"> <!-- Has Phone -->\n                    <col style=\"width: 130px;\"> <!-- Has Hours -->\n                    <col style=\"width: 150px;\"> <!-- Has Summary -->\n                    <col style=\"width: 130px;\"> <!-- Has Reviews -->\n                    <col class=\"col-deep-mode\" style=\"width: 130px;\"> <!-- Has Services -->\n                </colgroup>\n                <thead>\n                    <tr>\n                        <th>Keyword</th>\n                        <th>Name</th>\n                        <th class=\"col-deep-mode\">Summary</th>\n                        <th>Full Address</th>\n                        <th>Street Address</th>\n                        <th>City</th>\n                        <th>Zip</th>\n                        <th>Municipality</th>\n                        <th>State</th>\n                        <th>Country</th>\n                        <th>Timezone</th>\n                        <th>Phone</th>\n                        <th>Phone Standard Format</th>\n                        <th>Website</th>\n                        <th>Clean Website URL</th>\n                        <th>Domain</th>\n                        <!-- Website Scraping Fields -->\n                        <th>Email 1</th>\n                        <th>Email 2</th>\n                        <th>Facebook</th>\n                        <th>Instagram</th>\n                        <th>LinkedIn</th>\n                        <th>YouTube</th>\n                        <th>TikTok</th>\n                        <th>Twitter</th>\n                        <th>Yelp</th>\n                        <th>WhatsApp</th>\n                        <th>Telegram</th>\n                        <th>Pinterest</th>\n                        <th>Snapchat</th>\n                \n                        <th>First Category</th>\n                        <th>Second Category</th>\n                        <th class=\"col-deep-mode\">All Categories</th>\n                        <th>Claimed</th>\n                        <th>Reviews Count</th>\n                        <th>Average Rating</th>\n                        <th class=\"col-business-status\">Business Status</th>\n                        <th>Hours</th>\n                        <th class=\"col-deep-mode\">Today's Hours</th>\n                        <th class=\"col-deep-mode\">24 Hours</th>\n                        <th>Saturday</th>\n                        <th>Sunday</th>\n                        <th>Monday</th>\n                        <th>Tuesday</th>\n                        <th>Wednesday</th>\n                        <th>Thursday</th>\n                        <th>Friday</th>\n                        <th>Favicon URL</th>\n                        <th>Logo URL</th>\n                        <th>Facebook Pixel ID</th>\n                        <th>GTM Container ID</th>\n                        <th>Latitude</th>\n                        <th>Longitude</th>\n                        <th>Coordinates</th>\n                        <th>Place ID</th>\n                        <th>Google Feature ID</th>\n                        <th>Menu Link</th>\n                        <th>GMB URL</th>\n                        <th>CID</th>\n                        <th>Google Knowledge URL</th>\n                        <th>KGMID</th>\n                        <th>Photos Page URL</th>\n                        <th>Favicon</th>\n                        <th>Review URL</th> \n                        <th>UTM Source</th>\n                        <th>UTM Medium</th>\n                        <th>UTM Campaign</th>\n                        <th>Accessibility</th>\n                        <th>Service Options</th>\n                        <th>Crowd</th>\n                        <th>Amenities</th>\n                        <th>From Business</th>\n                        <th>Payments</th>\n                        <th>Offerings</th>\n                        <th class=\"col-deep-mode\">Parking</th>\n                        <!-- SEO & Instant Calculated Metrics -->\n                        <th>Search Rank</th>\n                        <th>Local SEO Score</th>\n                        <th>Profile Completeness %</th>\n                        <th>Review Score</th>\n                        <th>Review Gap</th>\n                        <th>Rating Gap</th>\n                        <!-- Search Context & Formatting -->\n                        <th>Search Keyword</th>\n                        <th>Search City</th>\n                        <th>Search State</th>\n                        <th>Search Country</th>\n                        <th>Result Type</th>\n                        <th>Phone URI</th>\n                        <th>International Phone</th>\n                        <th>Street Number</th>\n                        <th>Country Code</th>\n                        <th>Language</th>\n                        <th>Locale</th>\n                        <th>Google Internal ID</th>\n                        <th>Business Type ID</th>\n                        <!-- Instant Completeness Flags -->\n                        <th>Has Website</th>\n                        <th>Has Phone</th>\n                        <th>Has Hours</th>\n                        <th>Has Summary</th>\n                        <th>Has Reviews</th>\n                        <th class=\"col-deep-mode\">Has Services</th>\n                    </tr>\n                </thead>\n                <tbody>\n\n                </tbody>\n            </table>\n        </div>\n        \n        <!-- Pagination Controls -->\n        <div class=\"pagination-controls\">\n            <button id=\"prevPage\" disabled>&laquo; Previous</button>\n            <span id=\"paginationInfo\">Page 1 of 1</span>\n            <button id=\"nextPage\" disabled>Next &raquo;</button>\n            \n            <select id=\"itemsPerPage\">\n                <option value=\"10\">10 per page</option>\n                <option value=\"25\" selected>25 per page</option>\n                <option value=\"50\">50 per page</option>\n                <option value=\"100\">100 per page</option>\n            </select>\n        </div>\n\n    </div>\n    \n    <!-- Add video modal -->\n    <div id=\"video-modal\" class=\"video-modal\">\n        <div class=\"video-modal-content\">\n            <span class=\"video-close\">&times;</span>\n            <iframe \n                id=\"tutorial-video\"\n                width=\"800\" \n                height=\"450\" \n                src=\"\" \n                frameborder=\"0\" \n                allow=\"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture\" \n                allowfullscreen>\n            </iframe>\n        </div>\n    </div>\n\n    <div id=\"confirm-modal\" class=\"custom-modal\">\n        <div class=\"modal-content confirm-modal-content\">\n            <span class=\"modal-close confirm-modal-close\">&times;</span>\n            <h2><i class=\"fa-solid fa-triangle-exclamation\"></i> Confirm Action</h2>\n            <div class=\"modal-body\">\n                <p id=\"confirm-modal-message\">Are you sure?</p>\n                <div class=\"confirm-modal-actions\">\n                    <button id=\"confirm-modal-cancel-btn\" class=\"confirm-modal-button secondary\">Cancel</button>\n                    <button id=\"confirm-modal-confirm-btn\" class=\"confirm-modal-button danger\">Confirm</button> \n                </div>\n            </div>\n        </div>\n    </div>\n\n    <!-- License Modal -->\n    <div id=\"license-modal\" class=\"custom-modal\">\n        <div class=\"modal-content\">\n            <span class=\"modal-close\">&times;</span>\n            <h2><i class=\"fa-solid fa-key\"></i> License Manager</h2>\n            <div class=\"modal-body\">\n                <p class=\"license-info-text\">After purchasing, your license key will be sent to your email address.</p>\n                <div id=\"license-status-area\" class=\"license-status-display\">\n                    <p class=\"license-info-line\">\n                       <span>Status: <strong id=\"license-status-message\">Checking...</strong></span>\n                       <span id=\"license-plan-info\" style=\"display: none;\">Plan: <strong id=\"license-plan-tier\">N/A</strong></span>\n                    </p>\n                    \n                    <p class=\"license-info-line\">\n                      <span id=\"license-expiry-info\" style=\"display: none;\"><span id=\"license-expiry-label\">Expires</span>: <strong id=\"license-expiry-date\">N/A</strong></span>\n                      <span id=\"device-count-display\" style=\"display: none;\">Device Usage: <strong id=\"device-usage-value\">N/A</strong></span>\n                    </p>\n                    <p class=\"license-info-line\">\n                       <span id=\"license-usage-info\" style=\"display: none;\">Credits: <strong id=\"license-usage-count\">N/A</strong></span>\n                       <span id=\"bonus-credit-info\" style=\"display: none;\">Bonus Credit: <strong id=\"bonus-credit-count\">N/A</strong></span>\n                     </p>\n                 </div>\n                \n                <div class=\"feedback-field\">\n                    <label for=\"license-key-input\">Enter License Key:</label>\n                    <input type=\"text\" id=\"license-key-input\" placeholder=\"Enter your license key\">\n                </div>\n                \n                <div id=\"license-actions-primary\" class=\"license-modal-actions\">\n                    <button id=\"activate-license-btn\" class=\"settings-button primary\">\n                        <i class=\"fa-solid fa-check-circle\"></i> Activate Key\n                    </button>\n                        <a href=\"https://boltscraper.com/google-maps-scraper/\" id=\"purchase-license-btn\" class=\"settings-button primary\" style=\"text-decoration: none;\" target=\"_blank\">\n                            <i class=\"fa-solid fa-credit-card\"></i> Purchase License\n                        </a>\n                        <a href=\"http://boltscraper.com/my-license/\" id=\"forgot-license-btn\" class=\"settings-button secondary\" style=\"text-decoration: none; display: none;\" target=\"_blank\">\n                            <i class=\"fa-solid fa-key\"></i> Forgot License\n                        </a>\n                    <button id=\"deactivate-license-btn\" class=\"settings-button danger\" style=\"display: none;\">\n                        <i class=\"fa-solid fa-times-circle\"></i> Deactivate Device\n                    </button>\n                </div>\n                <div id=\"license-actions-loading\" style=\"display: none; text-align: center; padding: 20px 0;\">\n                    <i class=\"fa-solid fa-spinner fa-spin\" style=\"font-size: 24px; color: var(--primary-color);\"></i>\n                    <p style=\"margin-top: 8px; color: #aaa; font-size: 13px;\">Checking license status...</p>\n                </div>\n                <div id=\"license-actions-secondary\" class=\"license-modal-actions\">\n                    <button id=\"buy-credits-btn\" class=\"settings-button success\" style=\"display: none; color: black;\">\n                        <i class=\"fa-solid fa-coins\"></i> Buy Credits\n                    </button>\n                    <button id=\"buy-device-addon-btn\" class=\"settings-button success\" style=\"display: none; color: black;\">\n                        <i class=\"fa-solid fa-plus-circle\"></i> Add Device Slots\n                    </button>\n                    <button id=\"upgrade-plan-btn\" class=\"settings-button success\" style=\"display: none; color: black;\">\n                        <i class=\"fa-solid fa-arrow-up\"></i> Upgrade Plan\n                    </button>\n                    <button id=\"manage-devices-btn\" class=\"settings-button secondary\" style=\"display: none;\">\n                        <i class=\"fa-solid fa-mobile-alt\"></i> Manage Devices\n                    </button>\n                    <button id=\"cancel-subscription-btn\" class=\"settings-button warning\" style=\"display: none;\">\n                        <i class=\"fa-solid fa-ban\"></i> Cancel Subscription\n                    </button>\n                    <button id=\"revoke-cancellation-btn\" class=\"settings-button success\" style=\"display: none;\">\n                        <i class=\"fa-solid fa-undo\"></i> Revoke Cancellation\n                    </button>\n                </div>\n                <div id=\"license-action-status\" class=\"feedback-status\" style=\"margin-top: 15px;\"></div>\n                \n                <!-- Premium Features Information (shows only for unlicensed users) -->\n                <div id=\"premium-features-info\" style=\"display: none; margin-top: 20px;\">\n                    <h3><i class=\"fa-solid fa-star\"></i> Premium Features Requiring License</h3>\n                    <ul class=\"premium-features-list\">\n                    <li><i class=\"fa-solid fa-check\"></i> <strong>Ultra Mode:</strong> Advanced scraping mode that delivers up to 3× more leads</li>\n\n                        <li><i class=\"fa-solid fa-check\"></i> <strong>Bulk Scraping:</strong> Scrape multiple keywords with comma separation</li>\n                        <li><i class=\"fa-solid fa-check\"></i> <strong>Email & Contact Info:</strong> Access to emails and social media profiles</li>\n                        <li><i class=\"fa-solid fa-check\"></i> <strong>Complete Data:</strong> KGMID and Google Knowledge Graph data</li>\n                        <li><i class=\"fa-solid fa-check\"></i> <strong>Automation:</strong> Email notifications and auto-save functionality</li>\n                        <li><i class=\"fa-solid fa-check\"></i> <strong>Telegram Integration:</strong> Notifications and remote control</li>\n                        <li><i class=\"fa-solid fa-check\"></i> <strong>Custom Export:</strong> Tailor exports to your specific needs</li>\n                        <li><i class=\"fa-solid fa-check\"></i> <strong>Exact Category Filter:</strong> When enabled, only businesses with the exact specified category will be saved</li>\n                    </ul>\n                    <p style=\"text-align: center; margin-top: 15px;\">\n                        <strong>Activate your license now to unlock all premium features!</strong>\n                    </p>\n                </div>\n            </div>\n        </div>\n    </div>\n\n    <!-- Device Management Modal -->\n    <div id=\"device-management-modal\" class=\"custom-modal\">\n        <div class=\"modal-content device-modal\">\n            <h2><i class=\"fa-solid fa-mobile-alt\"></i> Manage Connected Devices</h2>\n            <div class=\"modal-body\">\n                <p class=\"device-info-text\">Manage your connected devices and license settings. You can remove them to free up license slots.</p>\n                <p class=\"device-warning-text\"><i class=\"fa-solid fa-triangle-exclamation\"></i> <strong>Warning:</strong> Removing a device will immediately revoke its access to PRO features.</p>\n                \n                <div id=\"device-list-container\">\n                    <div id=\"device-loading\" class=\"device-loading\" style=\"display: none;\">\n                        <i class=\"fa-solid fa-spinner fa-spin\"></i> Loading devices...\n                    </div>\n                    <div id=\"device-list\" class=\"device-list\">\n                        <!-- Device cards will be populated here -->\n                    </div>\n                    <div id=\"device-list-empty\" class=\"device-list-empty\" style=\"display: none;\">\n                        <i class=\"fa-solid fa-mobile-alt\"></i>\n                        <p>No devices found for this license.</p>\n                    </div>\n                </div>\n                \n                <div class=\"device-modal-actions\">\n                    <button id=\"refresh-devices-btn\" class=\"settings-button secondary\">\n                        <i class=\"fa-solid fa-refresh\"></i> Refresh\n                    </button>\n                    <button id=\"close-device-modal-btn\" class=\"settings-button primary\">\n                        <i class=\"fa-solid fa-times\"></i> Close\n                    </button>\n                </div>\n            </div>\n        </div>\n    </div>\n\n    <!-- Credit Purchase Modal -->\n    <div id=\"credit-purchase-modal\" class=\"custom-modal\">\n        <div class=\"modal-content credit-modal\">\n            <span class=\"modal-close\">&times;</span>\n            <h2><i class=\"fa-solid fa-coins\"></i> Buy Credits</h2>\n            <div class=\"modal-body\">\n                <p class=\"credit-info-text\">Purchase additional credits to extend your scraping capacity.</p>\n                \n                <div id=\"credit-packages-container\" class=\"credit-packages-container\">\n                    <!-- Credit packages will be dynamically populated here -->\n                    <div class=\"credit-packages-loading\" style=\"text-align: center; padding: 20px;\">\n                        <i class=\"fa-solid fa-spinner fa-spin\"></i> Loading credit packages...\n                    </div>\n                </div>\n                <div class=\"credit-info-footer\">\n                    <span><i class=\"fa-solid fa-info-circle\"></i> Credits never expire • Main credits used first • Secure payment</span>\n                </div>\n                \n                \n                \n                <div id=\"credit-purchase-status\" class=\"feedback-status\"></div>\n            </div>\n        </div>\n    </div>\n\n    <!-- Device Addon Purchase Modal -->\n    <div id=\"device-addon-purchase-modal\" class=\"custom-modal\">\n        <div class=\"modal-content credit-modal\">\n            <span class=\"modal-close\">&times;</span>\n            <h2><i class=\"fa-solid fa-plus-circle\"></i> Add Device Slots</h2>\n            <div class=\"modal-body\">\n                <p class=\"credit-info-text\">Purchase additional device slots to increase your maximum device limit.</p>\n                \n                <div id=\"device-packages-container\" class=\"credit-packages-container\">\n                    <!-- Device packages will be dynamically populated here -->\n                    <div class=\"credit-packages-loading\" style=\"text-align: center; padding: 20px;\">\n                        <i class=\"fa-solid fa-spinner fa-spin\"></i> Loading device packages...\n                    </div>\n                </div>\n                <div class=\"credit-info-footer\">\n                    <span><i class=\"fa-solid fa-info-circle\"></i> Device slots are permanent • Lifetime plans only • Secure payment</span>\n                </div>\n                \n                <div id=\"device-addon-purchase-status\" class=\"feedback-status\"></div>\n            </div>\n        </div>\n    </div>\n\n    <!-- Plan upgrade modal -->\n    <div id=\"plan-upgrade-modal\" class=\"custom-modal\">\n        <div class=\"modal-content\">\n            <span class=\"modal-close\">&times;</span>\n            <h2><i class=\"fa-solid fa-arrow-up\"></i> Upgrade Your Plan</h2>\n            <div class=\"modal-body\">\n                <p class=\"upgrade-info-text\">Upgrade your lifetime plan and pay only the difference. Choose your new plan below.</p>\n                <div id=\"upgrade-loading\" class=\"upgrade-loading\" style=\"display: none;\">\n                    <i class=\"fa-solid fa-spinner fa-spin\"></i> Loading upgrade options...\n                </div>\n                <div id=\"upgrade-options\" class=\"upgrade-options\">\n                    <!-- Upgrade options will be populated here -->\n                </div>\n                <div id=\"upgrade-error\" class=\"upgrade-error\" style=\"display: none;\">\n                    <i class=\"fa-solid fa-exclamation-triangle\"></i>\n                    <p>Unable to load upgrade options. Please try again later.</p>\n                </div>\n            </div>\n        </div>\n    </div>\n\n    <!-- Scraping History Modal -->\n    <div id=\"history-modal\" class=\"custom-modal\">\n        <div class=\"modal-content history-modal\">\n            <span class=\"modal-close\">&times;</span>\n            <h2><i class=\"fa-solid fa-clock-rotate-left\"></i> Scraping History</h2>\n            <div class=\"modal-body\">\n                <p class=\"history-info-text\">View your past scraping sessions and export data from previous scrapes.</p>\n                \n                <div class=\"history-filter-controls\">\n                  <div class=\"filter-group search-group\">\n                        <label for=\"history-search-note\">Search by note:</label>\n                        <input type=\"text\" id=\"history-search-note\" class=\"history-search-input\" placeholder=\"Search sessions by note or name...\">\n                    </div>\n                    <div class=\"filter-group\">\n                        <label for=\"history-date-from\">From:</label>\n                        <input type=\"date\" id=\"history-date-from\" class=\"history-date-input\">\n                    </div>\n                    <div class=\"filter-group\">\n                    \n                        <label for=\"history-date-to\">To:</label>\n                        <input type=\"date\" id=\"history-date-to\" class=\"history-date-input\">\n                    </div>\n                  \n                    <div class=\"filter-buttons\">\n                        <button id=\"apply-history-filter\" class=\"settings-button secondary\">\n                            <i class=\"fa-solid fa-filter\"></i> Filter\n                        </button>\n                        <button id=\"clear-history-filter\" class=\"settings-button secondary\">\n                            <i class=\"fa-solid fa-times\"></i> Clear\n                        </button>\n                      \n                    </div>\n                </div>\n                \n                <div id=\"history-status-area\" class=\"status-area\"></div>\n\n                <div id=\"history-list-container\">\n                    <div id=\"history-loading\" class=\"history-loading\" style=\"display: none;\">\n                        <i class=\"fa-solid fa-spinner fa-spin\"></i> Loading history...\n                    </div>\n                    <div id=\"history-list\" class=\"history-list\">\n                        <!-- History entries will be populated here -->\n                    </div>\n                    <div id=\"history-list-empty\" class=\"history-list-empty\" style=\"display: none;\">\n                        <i class=\"fa-solid fa-clock-rotate-left\"></i>\n                        <p>No scraping history found.</p>\n                        <p class=\"empty-history-hint\">Your scraping history will appear here after you clear data to start a new scrape.</p>\n                    </div>\n                </div>\n                \n                <div class=\"history-modal-actions\">\n                    <button id=\"refresh-history-btn\" class=\"settings-button secondary\">\n                        <i class=\"fa-solid fa-refresh\"></i> Refresh\n                    </button>\n                      <button id=\"clear-cloud-history\" class=\"settings-button danger\" title=\"Delete all sessions from Google Drive\">\n                            <i class=\"fa-solid fa-cloud-bolt\"></i> Clear Drive\n                        </button>\n                        <button id=\"delete-all-history\" class=\"settings-button danger\" title=\"Delete all local sessions\">\n                            <i class=\"fa-solid fa-trash\"></i> Delete All\n                        </button>\n                </div>\n            </div>\n        </div>\n    </div>\n\n    <!-- History Session View Modal -->\n    <div id=\"history-session-modal\" class=\"custom-modal\">\n        <div class=\"modal-content history-session-modal\">\n            <span class=\"modal-close\">&times;</span>\n            <h2><i class=\"fa-solid fa-table\"></i> Session Data</h2>\n            <div class=\"modal-body\">\n                <p class=\"history-session-info-text\">Viewing scraped data from this session. Use pagination to navigate through results.</p>\n                \n                <div class=\"history-session-controls\">\n                    <div class=\"session-info\">\n                        <span id=\"session-date-info\"></span>\n                        <span id=\"session-stats-info\"></span>\n                    </div>\n                    <div class=\"session-pagination-info\">\n                        <span id=\"session-pagination-info-text\"></span>\n                    </div>\n                    <div class=\"session-export-buttons\">\n                        <button id=\"export-session-csv-btn\" class=\"settings-button secondary\">\n                            <i class=\"fa-solid fa-file-csv\"></i> CSV\n                        </button>\n                        <button id=\"export-session-excel-btn\" class=\"settings-button secondary\">\n                            <i class=\"fa-solid fa-file-excel\"></i> Excel\n                        </button>\n                        <button id=\"export-session-sheets-btn\" class=\"settings-button secondary\" title=\"Open in Google Sheets\">\n                            <i class=\"fa-solid fa-table\"></i> Sheets\n                        </button>\n                    </div>\n                </div>\n                \n                <div class=\"history-session-table-container\">\n                    <div id=\"history-session-loading\" class=\"history-session-loading\" style=\"display: none;\">\n                        <i class=\"fa-solid fa-spinner fa-spin\"></i> Loading session data...\n                    </div>\n                    <div id=\"history-session-table-wrapper\" class=\"table-wrapper\">\n                        <table id=\"history-session-table\" class=\"results-table\">\n                            <thead>\n                                <tr>\n                                    <th>Keyword</th>\n                                    <th>Name</th>\n                                    <th class=\"col-deep-mode\">Summary</th>\n                                    <th>Full Address</th>\n                                    <th>Street Address</th>\n                                    <th>City</th>\n                                    <th>Zip</th>\n                                    <th>Municipality</th>\n                                    <th>State</th>\n                                    <th>Country</th>\n                                    <th>Timezone</th>\n                                    <th>Phone</th>\n                                    <th>Phone Standard Format</th>\n                                    <th>Website</th>\n                                    <th>Clean Website URL</th>\n                                    <th>Domain</th>\n                                    <!-- Website Scraping Fields -->\n                                    <th>Email 1</th>\n                                    <th>Email 2</th>\n                                    <th>Facebook</th>\n                                    <th>Instagram</th>\n                                    <th>LinkedIn</th>\n                                    <th>YouTube</th>\n                                    <th>TikTok</th>\n                                    <th>Twitter</th>\n                                    <th>Yelp</th>\n                                    <th>WhatsApp</th>\n                                    <th>Telegram</th>\n                                    <th>Pinterest</th>\n                                    <th>Snapchat</th>\n                                    <!-- Categories & Rating -->\n                                    <th>First Category</th>\n                                    <th>Second Category</th>\n                                    <th class=\"col-deep-mode\">All Categories</th>\n                                    <th>Claimed</th>\n                                    <th>Reviews Count</th>\n                                    <th>Average Rating</th>\n                                    <th class=\"col-business-status\">Business Status</th>\n                                    <!-- Hours -->\n                                    <th>Hours</th>\n                                    <th class=\"col-deep-mode\">Today's Hours</th>\n                                    <th class=\"col-deep-mode\">24 Hours</th>\n                                    <th>Saturday</th>\n                                    <th>Sunday</th>\n                                    <th>Monday</th>\n                                    <th>Tuesday</th>\n                                    <th>Wednesday</th>\n                                    <th>Thursday</th>\n                                    <th>Friday</th>\n                                    <!-- Website Metadata -->\n                                    <th>Favicon URL</th>\n                                    <th>Logo URL</th>\n                                    <th>Facebook Pixel ID</th>\n                                    <th>GTM Container ID</th>\n                                    <!-- Location & IDs -->\n                                    <th>Latitude</th>\n                                    <th>Longitude</th>\n                                    <th>Coordinates</th>\n                                    <th>Place ID</th>\n                                    <th>Google Feature ID</th>\n                                    <th>Menu Link</th>\n                                    <th>GMB URL</th>\n                                    <th>CID</th>\n                                    <th>Google Knowledge URL</th>\n                                    <th>KGMID</th>\n                                    <th>Photos Page URL</th>\n                                    <th>Favicon</th>\n                                    <th>Review URL</th>\n                                    <th>UTM Source</th>\n                                    <th>UTM Medium</th>\n                                    <th>UTM Campaign</th>\n                                    <!-- Business Features -->\n                                    <th>Accessibility</th>\n                                    <th>Service Options</th>\n                                    <th>Crowd</th>\n                                    <th>Amenities</th>\n                                    <th>From Business</th>\n                                    <th>Payments</th>\n                                    <th>Offerings</th>\n                                    <th class=\"col-deep-mode\">Parking</th>\n                                    <!-- SEO & Instant Calculated Metrics -->\n                                    <th>Search Rank</th>\n                                    <th>Local SEO Score</th>\n                                    <th>Profile Completeness %</th>\n                                    <th>Review Score</th>\n                                    <th>Review Gap</th>\n                                    <th>Rating Gap</th>\n                                    <!-- Search Context & Formatting -->\n                                    <th>Search Keyword</th>\n                                    <th>Search City</th>\n                                    <th>Search State</th>\n                                    <th>Search Country</th>\n                                    <th>Result Type</th>\n                                    <th>Phone URI</th>\n                                    <th>International Phone</th>\n                                    <th>Street Number</th>\n                                    <th>Country Code</th>\n                                    <th>Language</th>\n                                    <th>Locale</th>\n                                    <th>Google Internal ID</th>\n                                    <th>Business Type ID</th>\n                                    <!-- Instant Completeness Flags -->\n                                    <th>Has Website</th>\n                                    <th>Has Phone</th>\n                                    <th>Has Hours</th>\n                                    <th>Has Summary</th>\n                                    <th>Has Reviews</th>\n                                    <th class=\"col-deep-mode\">Has Services</th>\n                                </tr>\n                            </thead>\n                            <tbody id=\"history-session-table-body\">\n                                <!-- Session data will be populated here -->\n                            </tbody>\n                        </table>\n                    </div>\n                    <div id=\"history-session-empty\" class=\"history-session-empty\" style=\"display: none;\">\n                        <i class=\"fa-solid fa-table\"></i>\n                        <p>No data found for this session.</p>\n                    </div>\n                </div>\n                \n                <div class=\"history-session-pagination\">\n                    <button id=\"session-prev-page\" class=\"settings-button secondary\" disabled>\n                        <i class=\"fa-solid fa-chevron-left\"></i> Previous\n                    </button>\n                    <div class=\"session-pagination-info\">\n                        <span id=\"session-page-info\">Page 1 of 1</span>\n                    </div>\n                    <button id=\"session-next-page\" class=\"settings-button secondary\" disabled>\n                        Next <i class=\"fa-solid fa-chevron-right\"></i>\n                    </button>\n                </div>\n                \n                <div class=\"history-session-actions\">\n                    <!-- Export buttons moved to session controls -->\n                </div>\n            </div>\n        </div>\n    </div>\n\n    <!-- Status indicator dot -->\n    <div id=\"status-indicator\" class=\"status-dot unknown\" data-tooltip=\"Checking Google...\"></div>\n\n    <!-- License notification banner - will show for free version users -->\n    <div id=\"license-notification\" class=\"license-notification\">\n        <div class=\"license-notification-content\">\n            <span><i class=\"fa-solid fa-info-circle\"></i> Free Version: Limited to 500 leads per day.</span>\n            <button id=\"activate-license-btn-banner\" class=\"btn activate-btn\">\n                <i class=\"fa-solid fa-key\"></i> Activate License\n            </button>\n        </div>\n    </div>\n\n   \n    <script src=\"js/vendor/dodo.js\"></script>\n</body>\n</html>\n";
    a0_0x2fe2c7 = a0_0x16f5a0;
  }
};
var a0_0x3df6fe = a0_0x33161c(a0_0x2600af);
var a0_0x1cb7b0;
var a0_0x41d6b5;
const a0_0x3e62ae = {
  "Bolt's Google Maps Scraper 2.4.2/css/look.js": function () {
    a0_0x1cb7b0 = "\n@import url('https://fonts.googleapis.com/css2?family=Lexend:wght@400;700&display=swap');\n\n:root {\n    --dark-grey: #2c2c2c;\n    --light-grey: #3a3a3a;\n    --black: #000000;\n    --white: #ffffff;\n    --header-font-size: 60px;\n    --transition-duration: 0.3s;\n    --primary-color:rgb(255, 71, 71);\n    --secondary-color: #2ecc71;\n    --accent-color: #f39c12;\n    --box-shadow: 4px 4px 0 0 rgba(0, 0, 0, 1);\n    --hover-box-shadow: 6px 6px 0 0 rgba(0, 0, 0, 1);\n    --border-radius: 12px;\n    --font-family: 'Lexend', sans-serif;\n    \n    /* Dark theme colors */\n    --bg-color:#1a1a1a;\n    --card-bg: #2a2a2a;\n    --text-color: #e0e0e0;\n    --border-color: #000;\n    --secondary-text: #a0a0a0;\n    --table-alt-row: #222;\n    --table-hover: rgba(255, 82, 82, 0.15);\n}\n\n::selection {\n  background:rgb(255, 122, 122); /* Use the primary red color for selection */\n  color: #000000;         /* black text for contrast */\n}\n\nbody {\n    box-sizing: border-box;\n    padding: 25px;\n    padding-bottom: 60px;\n    margin: 0;\n    background: var(--bg-color);\n    min-height: 100vh;\n    overflow-y: auto;\n    font-family: var(--font-family);\n    color: var(--text-color);\n}\n\n.cursor {\n    pointer-events: none;\n    position: absolute;\n    display: block;\n    border-radius: 0;\n    mix-blend-mode: difference;\n    z-index: 9999999999999999;\n}\n\n.circle {\n    position: absolute;\n    display: block;\n    width: 16px;\n    height: 16px;\n    border-radius: 50%;\n    background-color: rgba(255, 255, 255, 0.5);\n    pointer-events: none;\n    transform: scale(0);\n    transition: transform 0.2s ease, opacity 0.2s ease;\n}\n\n/* Header styles */\n.header {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    padding: 15px 25px;\n    position: relative;\n    animation: slideInFromTop 0.5s ease-out;\n    background: var(--card-bg);\n    border-radius: var(--border-radius);\n    border: 2px solid var(--border-color);\n    box-shadow: var(--box-shadow);\n    margin-bottom: 0;\n    position: relative;\n    overflow: hidden;\n}\n\n.header::after {\n    display: none;\n}\n\n@keyframes headerShine {\n    from { transform: translateX(-200%); }\n    to { transform: translateX(200%); }\n}\n\n.header-left {\n    display: flex;\n    align-items: center;\n    flex: 1;\n}\n\nh1 {\n    margin: 0;\n    font-size: var(--header-font-size);\n    color: var(--text-color);\n    font-family: var(--font-family);\n    text-shadow: none;\n    letter-spacing: -0.02em;\n}\n\nh1 span {\n    display: inline-block; /* Enables transformations */\n    transition: color 0.1s ease-in-out, transform 0.1s ease-in-out;\n}\n\nh1 span:hover {\n    color: var(--primary-color); \n    transform: scale(1.2); \n}\n\nh1 .space {\n    display: inline-block;\n    width: 0.5em; \n}\n\n.logo {\n    height: 50px;\n    margin-right: 15px;\n    transition: all 0.3s ease;\n    border: 2px solid var(--border-color);\n    border-radius: 50%;\n    padding: 3px;\n    background: var(--primary-color);\n    box-shadow: var(--box-shadow);\n}\n\n.logo:hover {\n    transform: rotate(360deg) scale(1.1);\n    box-shadow: var(--hover-box-shadow);\n}\n\n#get-started-btn {\n    position: absolute;\n    top: 10px;\n    right: 10px;\n    background-color: var(--dark-grey);\n    color: var(--text-color);\n    border: none;\n    padding: 10px 15px;\n    cursor: pointer;\n    border-radius: var(--border-radius);\n    box-shadow: var(--box-shadow);\n    transition: background-color var(--transition-duration), transform 0.3s ease, box-shadow 0.3s ease;\n}\n\n#get-started-btn:hover {\n    background-color: var(--primary-color);\n    transform: translateY(-3px);\n    box-shadow: var(--hover-box-shadow);\n}\n\nh4 {\n    margin: 0;\n    font-size: 16px;\n    color: var(--text-color);\n}\n\n.link-container {\n    position: static;\n    display: flex;\n    flex-direction: row;\n    gap: 10px;\n    margin-left: 20px;\n}\n\n.link-container h4 {\n    margin: 0;\n}\n\n.link-container .author-link,\n.link-container .icon-link {\n    width: 35px;\n    height: 35px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    background: var(--card-bg);\n    border: 2px solid var(--border-color);\n    border-radius: 50%;\n    box-shadow: var(--box-shadow);\n    transition: all 0.2s ease;\n    cursor: pointer;\n}\n\n.link-container .author-link {\n    width: 40px;\n    height: 40px;\n    background: var(--card-bg);\n    border: 2px solid var(--border-color);\n}\n\n.link-container .author-link img {\n    width: 24px;\n    height: 24px;\n}\n\n.link-container .icon-link {\n    width: 40px;\n    height: 40px;\n    background: var(--card-bg);\n    border: 2px solid var(--border-color);\n}\n\n.link-container .icon-link img {\n    width: 24px;\n    height: 24px;\n}\n\n.link-container .author-link i,\n.link-container .icon-link i {\n    font-size: 24px;\n    color: var(--text-color);\n}\n\n.link-container .author-link:hover,\n.link-container .icon-link:hover {\n    transform: translateY(-3px);\n    box-shadow: var(--hover-box-shadow);\n    opacity: 0.9;\n}\n\n/* Change icon color on hover */\n.link-container .author-link:hover i,\n.link-container .icon-link:hover i {\n    color: var(--primary-color);\n}\n\n/* Add tooltip styles */\n.link-container span {\n    position: relative;\n}\n\n.link-container span::before {\n    content: attr(data-tooltip);\n    position: absolute;\n    right: auto;\n    left: 50%;\n    top: calc(100% + 10px);\n    transform: translateX(-50%);\n    background: var(--black);\n    color: var(--text-color);\n    padding: 8px 12px;\n    border-radius: 6px;\n    font-size: 12px;\n    white-space: nowrap;\n    opacity: 0;\n    visibility: hidden;\n    transition: all 0.2s ease;\n}\n\n.link-container span::after {\n    content: '';\n    position: absolute;\n    right: auto;\n    left: 50%;\n    top: calc(100% + 4px);\n    transform: translateX(-50%) rotate(90deg);\n    border: 6px solid transparent;\n    border-left-color: var(--black);\n    opacity: 0;\n    visibility: hidden;\n    transition: all 0.2s ease;\n}\n\n.link-container span:hover::before,\n.link-container span:hover::after {\n    opacity: 1;\n    visibility: visible;\n}\n\n/* Update textarea styles */\n/* Keep general styles for consistency, but target input specifically */\ninput#keywordInput[type=\"text\"] {\n    width: 100%; /* Match previous textarea width */\n    padding: 15px;\n    background: var(--card-bg);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    box-shadow: var(--box-shadow);\n    transition: all 0.2s ease;\n    font-family: var(--font-family);\n    font-size: 14px;\n    line-height: 1.5;\n    /* resize: none; Remove resize property */\n    margin: 0;\n    color: var(--text-color);\n    box-sizing: border-box; /* Ensure padding is included in width */\n}\n\n/* Style the placeholder */\ninput#keywordInput[type=\"text\"]::placeholder {\n    color: var(--secondary-text);\n    font-style: italic;\n    opacity: 0.8;\n}\n\n/* Remove container padding if input handles it */\n.textarea-container { \n    /* position: relative; Keep if needed for other elements */\n    width: 100%;\n    background: var(--card-bg); /* Keep background */\n    border-radius: var(--border-radius); /* Keep border-radius */\n    padding: 0; /* Remove padding as input has its own */\n}\n\n/* Focus state */\ninput#keywordInput[type=\"text\"]:focus {\n    outline: none;\n    border-color: var(--primary-color);\n    transform: translateY(-2px);\n    box-shadow: var(--hover-box-shadow);\n}\n\n/* Hover state */\ninput#keywordInput[type=\"text\"]:hover {\n    border-color: var(--primary-color);\n    box-shadow: var(--hover-box-shadow);\n}\n\n/* Fix browser autocomplete background color */\ninput#keywordInput[type=\"text\"]:-webkit-autofill,\ninput#keywordInput[type=\"text\"]:-webkit-autofill:hover,\ninput#keywordInput[type=\"text\"]:-webkit-autofill:focus,\ninput#keywordInput[type=\"text\"]:-webkit-autofill:active {\n    -webkit-box-shadow: 0 0 0 30px var(--card-bg) inset !important;\n    -webkit-text-fill-color: var(--text-color) !important;\n    transition: background-color 5000s ease-in-out 0s;\n    caret-color: var(--text-color);\n}\n\n/* Firefox-specific fix */\ninput#keywordInput[type=\"text\"]:autofill {\n    background-color: var(--card-bg) !important;\n    color: var(--text-color) !important;\n}\n\n/* License key input general styles */\ninput#license-key-input[type=\"text\"] {\n    width: 100%;\n    padding: 15px;\n    background: var(--card-bg);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    box-shadow: var(--box-shadow);\n    transition: all 0.2s ease;\n    font-family: var(--font-family);\n    font-size: 14px;\n    line-height: 1.5;\n    box-sizing: border-box;\n    margin: 0;\n    color: var(--text-color);\n}\n\ninput#license-key-input[type=\"text\"]::placeholder {\n    color: var(--secondary-text);\n    font-style: italic;\n    opacity: 0.8;\n}\n\ninput#license-key-input[type=\"text\"]:focus {\n    outline: none;\n    border-color: var(--primary-color);\n    transform: translateY(-2px);\n    box-shadow: var(--hover-box-shadow);\n}\n\ninput#license-key-input[type=\"text\"]:hover {\n    border-color: var(--primary-color);\n    box-shadow: var(--hover-box-shadow);\n}\n\n/* Fix browser autocomplete background color for license key input */\ninput#license-key-input[type=\"text\"]:-webkit-autofill,\ninput#license-key-input[type=\"text\"]:-webkit-autofill:hover,\ninput#license-key-input[type=\"text\"]:-webkit-autofill:focus,\ninput#license-key-input[type=\"text\"]:-webkit-autofill:active {\n    -webkit-box-shadow: 0 0 0 30px var(--card-bg) inset !important;\n    -webkit-text-fill-color: var(--text-color) !important;\n    transition: background-color 5000s ease-in-out 0s;\n    caret-color: var(--text-color);\n}\n\n/* Firefox-specific fix for license key input */\ninput#license-key-input[type=\"text\"]:autofill {\n    background-color: var(--card-bg) !important;\n    color: var(--text-color) !important;\n}\n\n/* Remove textarea scrollbar styles */\n/* \ntextarea::-webkit-scrollbar { ... } \ntextarea::-webkit-scrollbar-track { ... }\ntextarea::-webkit-scrollbar-thumb { ... }\ntextarea::-webkit-scrollbar-thumb:hover { ... }\n*/\n\n/* Update general button styles */\nbutton {\n    background: var(--primary-color);\n    color: var(--text-color);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    padding: 12px 24px;\n    cursor: pointer;\n    margin-top: 10px;\n    box-shadow: var(--box-shadow);\n    font-family: var(--font-family);\n    font-weight: bold;\n    transition: all 0.2s ease;\n    position: relative; /* Required for shine effect */\n    overflow: hidden; /* Required for shine effect */\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 8px;\n}\n\n/* Add shine effect for all buttons */\nbutton:before {\n    content: '';\n    position: absolute;\n    top: 0;\n    left: -100%;\n    width: 100%;\n    height: 100%;\n    background: linear-gradient(\n        to right,\n        transparent 0%,\n        rgba(255, 255, 255, 0.2) 50%,\n        transparent 100%\n    );\n    transition: all 0.8s ease;\n    z-index: 1;\n}\n\nbutton:hover:before {\n    left: 100%;\n}\n\n/* Ensure consistent box shadow on hover for all buttons */\nbutton:hover {\n    transform: translateY(-2px);\n    box-shadow: 3px 3px 0 0 var(--primary-color);\n    background: var(--primary-color);\n    opacity: 0.9;\n}\n\nbutton:active {\n    transform: translateY(0);\n    box-shadow: none;\n}\n\nbutton a {\n    color: var(--text-color);\n    text-decoration: none;\n    display: block;\n    height: 100%;\n    width: 100%;\n    position: relative;\n    z-index: 2; /* Make link appear above shine effect */\n}\n\n/* Ensure button content is above shine effect */\nbutton > * {\n    position: relative;\n    z-index: 2;\n}\n\ntable {\n    width: 100%;\n    min-width: 5500px; /* Updated for 72 columns */\n    margin-top: 20px;\n    border-collapse: separate;\n    border-spacing: 0;\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    overflow: hidden;\n    background: var(--card-bg);\n    box-shadow: var(--box-shadow);\n    table-layout: fixed; /* Enable fixed table layout for better column control */\n}\n\nth {\n    background: var(--primary-color);\n    color: var(--text-color);\n    font-family: var(--font-family);\n    font-weight: bold;\n    padding: 10px 8px;\n    text-transform: none;\n    font-size: 12px;\n    letter-spacing: 0.3px;\n    border-bottom: 2px solid var(--border-color);\n    position: sticky;\n    top: 0;\n    z-index: 10;\n    white-space: nowrap;\n    min-width: 80px;\n    max-width: 350px;\n}\n\ntd {\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    color: var(--text-color);\n    border: 1px solid var(--dark-grey);\n    font-size: 12px;\n    transition: all 0.2s ease;\n    padding: 8px 6px;\n    min-width: 80px;\n    max-width: 350px;\n}\n\n/* Style links in the table */\ntd a {\n    color: var(--text-color);\n    text-decoration: none;\n    font-weight: normal;\n    transition: all 0.2s ease;\n}\n\ntd a:hover {\n    text-decoration: underline;\n    opacity: 0.8;\n}\n\ntr {\n    transition: all 0.2s ease;\n    background: var(--card-bg);\n}\n\ntr:nth-child(even) {\n    background: var(--table-alt-row);\n}\n\ntr:hover {\n    background: var(--table-hover);\n    transform: translateY(-2px);\n    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);\n}\n\n.modal {\n    display: none;\n    position: fixed;\n    z-index: 1;\n    left: 0;\n    top: 0;\n    width: 100%;\n    height: 100%;\n    overflow: auto;\n    background-color: rgba(0, 0, 0, 0.7);\n    animation: modalSlideIn 0.5s;\n}\n\n.modal-content {\n    background-color: var(--card-bg);\n    margin: 15% auto;\n    padding: 20px;\n    border: 1px solid var(--border-color);\n    width: 300px;\n    border-radius: var(--border-radius);\n    box-shadow: var(--box-shadow);\n}\n\n.close-button {\n    color: var(--secondary-text);\n    float: right;\n    font-size: 28px;\n    font-weight: bold;\n    cursor: pointer;\n}\n\n.close-button:hover,\n.close-button:focus {\n    color: var(--text-color);\n    text-decoration: none;\n}\n\n.alert {\n    display: none;\n    position: fixed;\n    z-index: 2;\n    left: 50%;\n    top: 20%;\n    transform: translate(-50%, -100%);\n    background: var(--primary-color);\n    color: var(--text-color);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    box-shadow: var(--box-shadow);\n    padding: 16px;\n    font-family: var(--font-family);\n    font-weight: bold;\n    text-align: center;\n    animation: alertSlideDown 0.5s;\n}\n\n/* Business Status Column Style */\n.col-business-status {\n    text-transform: capitalize !important;\n    min-width: 120px !important;\n}\n\n/* Scrape Mode Dynamic Column Visibility */\nbody.scrape-mode-fast th.col-deep-mode,\nbody.scrape-mode-fast td.col-deep-mode,\nbody.scrape-mode-fast col.col-deep-mode,\nbody:not(.scrape-mode-deep) th.col-deep-mode,\nbody:not(.scrape-mode-deep) td.col-deep-mode,\nbody:not(.scrape-mode-deep) col.col-deep-mode {\n    display: none !important;\n    visibility: collapse !important;\n    width: 0 !important;\n}\n\nbody.scrape-mode-deep th.col-deep-mode,\nbody.scrape-mode-deep td.col-deep-mode {\n    display: table-cell !important;\n    visibility: visible !important;\n}\n\nbody.scrape-mode-deep col.col-deep-mode {\n    display: table-column !important;\n    visibility: visible !important;\n}\n\n.alert.second {\n    top: 15%;\n}\n\n.alert.show {\n    display: block;\n    opacity: 1;\n    transform: translate(-50%, 0);\n}\n\n@keyframes fadeIn {\n    from {\n        opacity: 0;\n    }\n    to {\n        opacity: 1;\n    }\n}\n\n@keyframes slideInFromTop {\n    from {\n        transform: translateY(-100%);\n    }\n    to {\n        transform: translateY(0);\n    }\n}\n\n@keyframes modalSlideIn {\n    from {\n        transform: translateY(-100%);\n    }\n    to {\n        transform: translateY(0);\n    }\n}\n\n@keyframes alertSlideDown {\n    from {\n        transform: translate(-50%, -100%);\n        opacity: 0;\n    }\n    to {\n        transform: translate(-50%, 0);\n        opacity: 1;\n    }\n}\n\n.customization-options {\n    display: flex;\n    flex-direction: row;\n    align-items: center;\n}\n\n.customization-options label {\n    display: flex;\n    align-items: center;\n    cursor: pointer;\n    margin-right: 15px;\n}\n\n.customization-options select {\n    margin-top: 5px;\n    padding: 5px;\n    font-size: 14px;\n    border-radius: var(--border-radius);\n    border: 1px solid var(--dark-grey);\n    transition: border var(--transition-duration);\n    background: var(--card-bg);\n    color: var(--text-color);\n}\n\n.customization-options select:focus {\n    border: 2px solid var(--primary-color);\n    outline: none;\n}\n\n#scrollToTop {\n    position: fixed; \n    bottom: 20px; \n    right: 20px; \n    background: var(--primary-color);\n    color: var(--text-color); \n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    padding: 10px; \n    font-size: 24px; \n    cursor: pointer; \n    transition: all 0.2s ease; \n    display: none; \n    z-index: 1000; \n    box-shadow: var(--box-shadow);\n}\n\n#scrollToTop:hover {\n    transform: translateY(-2px);\n    box-shadow: 3px 3px 0 0 var(--primary-color);\n}\n\n/* Add scrollable container for table */\n.table-container {\n    max-height: 600px;\n    overflow-y: auto;\n    overflow-x: auto;\n    margin-top: 0;\n    border-radius: var(--border-radius);\n    box-shadow: var(--box-shadow);\n}\n\n/* Custom scrollbar for table container */\n.table-container::-webkit-scrollbar {\n    width: 12px;\n    height: 12px;\n}\n\n.table-container::-webkit-scrollbar-track {\n    background: var(--dark-grey);\n    border-radius: 6px;\n}\n\n.table-container::-webkit-scrollbar-thumb {\n    background: var(--primary-color);\n    border-radius: 6px;\n    border: 3px solid var(--dark-grey);\n}\n\n.table-container::-webkit-scrollbar-thumb:hover {\n    background:rgb(255, 255, 255);\n}\n\n/* Update button container styling */\n.button-container {\n    display: flex;\n    gap: 8px;\n    flex-wrap: wrap;\n    margin: 0;\n}\n\n.button-container button {\n    flex: 1;\n    min-width: 150px;\n    text-align: center;\n    white-space: nowrap;\n}\n\n/* Add stats container styling */\n.stats-container {\n    display: grid;\n    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n    gap: 20px;\n    margin: 20px 0;\n}\n\n.stat-box {\n    background: var(--card-bg);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    padding: 20px;\n    text-align: center;\n    box-shadow: var(--box-shadow);\n    transition: all 0.2s ease;\n}\n\n.stat-box:hover {\n    transform: translateY(-2px);\n    box-shadow: var(--hover-box-shadow);\n}\n\n.stat-value {\n    font-size: 24px;\n    font-weight: bold;\n    color: var(--primary-color);\n    margin-bottom: 8px;\n}\n\n.stat-label {\n    font-size: 14px;\n    color: var(--secondary-text);\n    text-transform: uppercase;\n    letter-spacing: 0.5px;\n}\n\n/* Update stats-info styles for more compact layout */\n.stats-info {\n    display: flex;\n    width: 100%;\n    gap: 10px;\n    margin: 0;\n    flex-wrap: nowrap;\n    overflow-x: auto;\n    padding-bottom: 10px;\n}\n\n.stats-info p {\n    flex: 1 1 0;\n    min-width: 0;\n    background: var(--card-bg);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    padding: 10px 15px;\n    text-align: center;\n    box-shadow: var(--box-shadow);\n    transition: all 0.2s ease;\n    margin: 0;\n    white-space: nowrap;\n}\n\n.stats-info strong {\n    display: block;\n    color: var(--secondary-text) !important;\n    font-size: 12px; /* Smaller font size */\n    text-transform: uppercase;\n    letter-spacing: 0.5px;\n    margin-bottom: 4px; /* Reduced margin */\n}\n\n.stats-info span {\n    display: block;\n    font-size: 20px; /* Smaller font size */\n    font-weight: bold;\n    color: var(--primary-color) !important;\n    line-height: 1.2; /* Tighter line height */\n}\n\n.stats-info p:hover {\n    transform: translateY(-2px);\n    box-shadow: var(--hover-box-shadow);\n}\n\n/* Update container spacing */\n.container {\n    display: flex;\n    flex-direction: column;\n    gap: 10px; /* Reduced gap from 15px */\n}\n\n/* Update header margin */\n.header {\n    margin-bottom: 0;\n}\n\n/* Update textarea container */\ndiv:has(> textarea) {\n    margin: 0;\n}\n\n/* Update stats-info margins */\n.stats-info {\n    margin: 0;\n}\n\n/* Update button container margins */\n.button-container {\n    margin: 0;\n}\n\n/* Update table container margins */\n.table-container {\n    margin-top: 0;\n}\n\n/* Optional: Make the layout more compact by reducing some paddings */\n.header {\n    padding: 15px 25px;\n}\n\n.stats-info p {\n    padding: 10px;\n}\n\n.button-container {\n    gap: 8px;\n}\n\n/* Enhanced Video Modal Styles */\n.video-modal {\n    display: none;\n    position: fixed;\n    z-index: 10000;\n    left: 0;\n    top: 0;\n    width: 100%;\n    height: 100%;\n    background-color: rgba(0, 0, 0, 0.85);\n    opacity: 0;\n    transition: all 0.3s ease;\n    backdrop-filter: blur(5px);\n}\n\n.video-modal.show {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    opacity: 1;\n}\n\n.video-modal-content {\n    position: relative;\n    background: var(--card-bg);\n    padding: 20px;\n    border-radius: var(--border-radius);\n    border: 2px solid var(--border-color);\n    box-shadow: var(--box-shadow);\n    transform: scale(0.7);\n    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);\n    width: 70%;\n    max-width: 900px;\n    background: #222;\n}\n\n.video-modal.show .video-modal-content {\n    transform: scale(1);\n}\n\n.video-close {\n    position: absolute;\n    right: -15px;\n    top: -15px;\n    width: 35px;\n    height: 35px;\n    background: var(--primary-color);\n    color: var(--text-color);\n    border: 2px solid var(--border-color);\n    border-radius: 50%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    cursor: pointer;\n    font-size: 20px;\n    box-shadow: var(--box-shadow);\n    transition: all 0.2s ease;\n    z-index: 2;\n}\n\n.video-close:hover {\n    transform: scale(1.1) rotate(90deg);\n    background: var(--primary-color);\n    opacity: 0.9;\n    box-shadow: var(--hover-box-shadow);\n}\n\n#tutorial-video {\n    width: 100%;\n    height: 500px;\n    border-radius: 8px;\n    display: block;\n    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);\n    background: var(--black);\n}\n\n/* Add animation for modal opening */\n@keyframes modalPop {\n    0% {\n        transform: scale(0.7);\n        opacity: 0;\n    }\n    100% {\n        transform: scale(1);\n        opacity: 1;\n    }\n}\n\n.video-modal.show .video-modal-content {\n    animation: modalPop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;\n}\n\n/* Style for tutorial button */\n#tutorial-btn img {\n    width: 24px;\n    height: 24px;\n}\n\n#tutorial-btn:hover {\n    transform: translateY(-3px);\n}\n\n/* Custom modals for How to Use and Upgrade */\n.license-info-line {\n    display: flex;\n    justify-content: space-between;\n    width: 100%;\n    gap: 10px;\n    flex-wrap: wrap;\n}\n\n.license-info-line span {\n    flex: 1 1 auto;\n    min-width: 150px; /* Adjust as needed */\n    text-align: left;\n}\n\n/* Buy Credits Button */\n#buy-credits-btn {\n    background: var(--secondary-color);\n    color: var(--text-color);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    padding: 10px 16px;\n    cursor: pointer;\n    box-shadow: var(--box-shadow);\n    font-family: var(--font-family);\n    font-weight: bold;\n    transition: all 0.2s ease;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 8px;\n    margin-top: 10px;\n}\n\n#buy-credits-btn:hover {\n    transform: translateY(-2px);\n    box-shadow: var(--hover-box-shadow);\n    background: #27ae60;\n}\n\n#buy-credits-btn i {\n    font-size: 16px;\n}\n\n/* Buy Device Addon Button */\n#buy-device-addon-btn {\n    background: var(--secondary-color);\n    color: var(--text-color);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    padding: 10px 16px;\n    cursor: pointer;\n    box-shadow: var(--box-shadow);\n    font-family: var(--font-family);\n    font-weight: bold;\n    transition: all 0.2s ease;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 8px;\n    margin-top: 10px;\n}\n\n#buy-device-addon-btn:hover {\n    transform: translateY(-2px);\n    box-shadow: var(--hover-box-shadow);\n}\n\n#buy-device-addon-btn i {\n    font-size: 16px;\n}\n\n/* Credit Purchase Modal */\n#creditPurchaseModal .modal-content {\n    width: 600px;\n    max-width: 90vw;\n    padding: 25px;\n    background: var(--card-bg);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    box-shadow: var(--box-shadow);\n}\n\n#creditPurchaseModal h2 {\n    color: var(--text-color);\n    font-family: var(--font-family);\n    margin-bottom: 20px;\n    text-align: center;\n    font-size: 24px;\n}\n\n/* Device Addon Purchase Modal */\n#device-addon-purchase-modal .modal-content {\n    width: 600px;\n    max-width: 90vw;\n    padding: 25px;\n    background: var(--card-bg);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    box-shadow: var(--box-shadow);\n}\n\n#device-addon-purchase-modal h2 {\n    color: var(--text-color);\n    font-family: var(--font-family);\n    margin-bottom: 20px;\n    text-align: center;\n    font-size: 24px;\n}\n\n#device-addon-purchase-modal h2 i {\n    color: var(--primary-color);\n}\n\n/* Credit Modal Specific Styles */\n.modal-content.credit-modal {\n    max-width: 700px;\n    width: 90%;\n}\n\n/* Consolidated Credit and Device Package Styles */\n.credit-packages-container, \n#credit-packages-container,\n.device-packages-container,\n#device-packages-container {\n    display: flex !important;\n    flex-wrap: wrap !important;\n    gap: 15px !important;\n    justify-content: center !important;\n    padding: 20px 0 !important;\n    width: 100% !important;\n    min-height: auto !important;\n}\n\n.credit-package {\n    background: rgba(0, 0, 0, 0.2);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    padding: 15px 12px;\n    text-align: center;\n    transition: all 0.3s ease;\n    cursor: pointer;\n    position: relative;\n    overflow: hidden;\n    flex: 1;\n    min-width: 140px;\n    max-width: 160px;\n}\n\n.credit-package:hover {\n    transform: translateY(-3px);\n    box-shadow: var(--hover-box-shadow);\n    border-color: var(--primary-color);\n}\n\n\n.package-name {\n    font-size: 16px;\n    font-weight: bold;\n    color: var(--text-color);\n    margin-bottom: 8px;\n    margin-top: 5px;\n}\n\n.package-credits {\n    font-size: 24px;\n    font-weight: bold;\n    color: var(--primary-color);\n    margin-bottom: 8px;\n}\n\n.package-price {\n    font-size: 18px;\n    color: var(--text-color);\n    margin-bottom: 5px;\n    font-weight: bold;\n}\n\n.package-savings {\n    font-size: 12px;\n    color: var(--accent-color);\n    margin-bottom: 10px;\n    font-weight: bold;\n}\n\n.select-package-btn {\n    background: var(--primary-color);\n    color: var(--text-color);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    padding: 8px 12px;\n    cursor: pointer;\n    font-family: var(--font-family);\n    font-weight: bold;\n    transition: all 0.2s ease;\n    width: 100%;\n    font-size: 12px;\n    position: relative;\n    overflow: hidden;\n}\n\n.select-package-btn:hover {\n    transform: translateY(-2px);\n    box-shadow: 3px 3px 0 0 var(--primary-color);\n    opacity: 0.9;\n}\n\n.select-package-btn:before {\n    content: '';\n    position: absolute;\n    top: 0;\n    left: -100%;\n    width: 100%;\n    height: 100%;\n    background: linear-gradient(\n        to right,\n        transparent 0%,\n        rgba(255, 255, 255, 0.2) 50%,\n        transparent 100%\n    );\n    transition: all 0.8s ease;\n    z-index: 1;\n}\n\n.select-package-btn:hover:before {\n    left: 100%;\n}\n\n.select-package-btn > * {\n    position: relative;\n    z-index: 2;\n}\n\n.credit-info-footer {\n    background: rgba(0, 0, 0, 0.2);\n    border: 1px solid rgba(255, 255, 255, 0.1);\n    border-radius: var(--border-radius);\n    padding: 10px;\n    margin: 15px 0;\n    text-align: center;\n}\n\n.credit-info-footer span {\n    color: var(--secondary-text);\n    font-size: 12px;\n    line-height: 1.4;\n}\n\n.credit-info-footer i {\n    color: var(--primary-color);\n    margin-right: 5px;\n}\n\n/* Handled above in consolidated styles */\n\n/* Handled above in consolidated styles */\n\n/* Device package specific styles */\n.device-package {\n    background: rgba(0, 0, 0, 0.2);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    padding: 15px 12px;\n    text-align: center;\n    transition: all 0.3s ease;\n    cursor: pointer;\n    position: relative;\n    overflow: hidden;\n    flex: 1;\n    min-width: 140px;\n    max-width: 160px;\n}\n\n.device-package:hover {\n    transform: translateY(-3px);\n    box-shadow: var(--hover-box-shadow);\n    border-color: var(--primary-color);\n}\n\n.device-package .package-name {\n    font-size: 16px;\n    font-weight: bold;\n    color: var(--text-color);\n    margin-bottom: 8px;\n    margin-top: 5px;\n}\n\n.device-package .package-devices {\n    font-size: 24px;\n    font-weight: bold;\n    color: var(--primary-color);\n    margin-bottom: 8px;\n}\n\n.device-package .package-price {\n    font-size: 18px;\n    color: var(--text-color);\n    margin-bottom: 5px;\n    font-weight: bold;\n}\n\n.device-package .package-savings {\n    font-size: 12px;\n    color: var(--accent-color);\n    margin-bottom: 10px;\n    font-weight: bold;\n}\n\n.device-package .select-package-btn {\n    background: var(--primary-color);\n    color: var(--text-color);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    padding: 8px 12px;\n    cursor: pointer;\n    font-family: var(--font-family);\n    font-weight: bold;\n    transition: all 0.2s ease;\n    width: 100%;\n    font-size: 12px;\n    position: relative;\n    overflow: hidden;\n}\n\n.device-package .select-package-btn:hover {\n    transform: translateY(-2px);\n    box-shadow: 3px 3px 0 0 var(--primary-color);\n    opacity: 0.9;\n}\n\n.device-package .select-package-btn:before {\n    content: '';\n    position: absolute;\n    top: 0;\n    left: -100%;\n    width: 100%;\n    height: 100%;\n    background: linear-gradient(\n        to right,\n        transparent 0%,\n        rgba(255, 255, 255, 0.2) 50%,\n        transparent 100%\n    );\n    transition: all 0.8s ease;\n    z-index: 1;\n}\n\n.device-package .select-package-btn:hover:before {\n    left: 100%;\n}\n\n.device-package .select-package-btn > * {\n    position: relative;\n    z-index: 2;\n}\n\n/* Row wrapper no longer needed */\n\n.loading-spinner {\n    display: inline-block;\n    width: 40px;\n    height: 40px;\n    border: 4px solid rgba(255, 255, 255, 0.3);\n    border-radius: 50%;\n    border-top-color: var(--primary-color);\n    animation: spin 1s ease-in-out infinite;\n}\n\n@keyframes spin {\n    to { transform: rotate(360deg); }\n}\n\n.loading-text {\n    color: var(--secondary-text);\n    font-size: 14px;\n    margin-left: 10px;\n}\n\n/* Purchase button styles */\n.purchase-btn {\n    background: var(--primary-color);\n    color: var(--text-color);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    padding: 8px 12px;\n    cursor: pointer;\n    font-family: var(--font-family);\n    font-weight: bold;\n    transition: all 0.2s ease;\n    width: 100%;\n    font-size: 12px;\n    position: relative;\n    overflow: hidden;\n}\n\n.purchase-btn:hover {\n    transform: translateY(-2px);\n    box-shadow: 3px 3px 0 0 var(--primary-color);\n    opacity: 0.9;\n}\n\n.purchase-btn:before {\n    content: '';\n    position: absolute;\n    top: 0;\n    left: -100%;\n    width: 100%;\n    height: 100%;\n    background: linear-gradient(\n        to right,\n        transparent 0%,\n        rgba(255, 255, 255, 0.2) 50%,\n        transparent 100%\n    );\n    transition: all 0.8s ease;\n    z-index: 1;\n}\n\n.purchase-btn:hover:before {\n    left: 100%;\n}\n\n.purchase-btn > * {\n    position: relative;\n    z-index: 2;\n}\n\n/* Row wrapper no longer needed */\n\n/* Responsive adjustments */\n@media (max-width: 768px) {\n    .credit-packages-container, #credit-packages-container,\n    .device-packages-container, #device-packages-container {\n        flex-direction: column !important;\n        align-items: center !important;\n    }\n    \n    .credit-package {\n        max-width: 200px;\n        width: 100%;\n    }\n    \n    /* Row wrapper no longer exists */\n    \n    .device-package {\n        max-width: 200px;\n        width: 100%;\n    }\n   \n}\n\n@media (max-width: 480px) {\n    .modal-content.credit-modal {\n        width: 95%;\n        margin: 10px;\n    }\n    \n    .credit-packages-container, #credit-packages-container,\n    .device-packages-container, #device-packages-container {\n        gap: 8px !important;\n    }\n    \n    /* Row wrapper no longer exists */\n    \n    #device-addon-purchase-modal .modal-content {\n        width: 95%;\n        margin: 10px;\n    }\n}\n    margin: 8px 0;\n}\n\n.credit-info ul {\n    margin: 10px 0;\n    padding-left: 20px;\n}\n\n.credit-info ul li {\n    color: var(--secondary-text);\n    font-size: 14px;\n    margin: 5px 0;\n}\n\n.custom-modal {\n    display: none;\n    position: fixed;\n    z-index: 9999;\n    left: 0;\n    top: 0;\n    width: 100%;\n    height: 100%;\n    background-color: rgba(0, 0, 0, 0.8);\n    opacity: 0;\n    transition: opacity 0.3s ease;\n    backdrop-filter: blur(5px);\n    overflow-y: auto;\n}\n\n.custom-modal.show {\n    display: block;\n    opacity: 1;\n}\n\n.custom-modal .modal-content {\n    position: relative;\n    background: var(--card-bg);\n    margin: 50px auto;\n    padding: 30px;\n    width: 95%;\n    max-width: 1000px;\n    border-radius: var(--border-radius);\n    border: 2px solid var(--border-color);\n    box-shadow: var(--box-shadow);\n    transform: translateY(-50px);\n    opacity: 0;\n    transition: all 0.3s ease;\n    max-height: 80vh;\n    overflow-y: auto;\n}\n\n.custom-modal.show .modal-content {\n    transform: translateY(0);\n    opacity: 1;\n}\n\n.modal-close {\n    position: absolute;\n    right: 20px;\n    top: 20px;\n    width: 30px;\n    height: 30px;\n    background: var(--primary-color);\n    color: var(--text-color);\n    border-radius: 50%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    cursor: pointer;\n    font-size: 20px;\n    transition: all 0.2s ease;\n    border: 2px solid var(--border-color);\n    box-shadow: 2px 2px 0 0 rgba(0, 0, 0, 1);\n}\n\n.modal-close:hover {\n    transform: rotate(90deg);\n    box-shadow: 3px 3px 0 0 rgba(0, 0, 0, 1);\n}\n\n.custom-modal h2 {\n    font-size: 28px;\n    margin-bottom: 20px;\n    color: var(--text-color);\n    display: flex;\n    align-items: center;\n    gap: 10px;\n}\n\n.custom-modal h2 i {\n    color: var(--primary-color);\n}\n\n.modal-body {\n    padding: 10px 0;\n    color: var(--text-color);\n}\n\n/* How to use modal specific styles */\n.instruction-step {\n    display: flex;\n    margin-bottom: 30px;\n    position: relative;\n}\n\n.step-number {\n    width: 40px;\n    height: 40px;\n    background: var(--primary-color);\n    color: var(--text-color);\n    border-radius: 50%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 20px;\n    font-weight: bold;\n    flex-shrink: 0;\n    border: 2px solid var(--border-color);\n    box-shadow: 2px 2px 0 0 rgba(0, 0, 0, 1);\n    margin-right: 20px;\n    margin-top: 5px;\n}\n\n.step-content {\n    flex: 1;\n}\n\n.step-content h3 {\n    font-size: 20px;\n    margin-top: 0;\n    margin-bottom: 10px;\n    color: var(--text-color);\n}\n\n.step-content p {\n    margin: 0 0 10px;\n    color: var(--secondary-text);\n    line-height: 1.5;\n}\n\n.step-content ul {\n    margin: 10px 0;\n    padding-left: 20px;\n}\n\n.step-content li {\n    margin-bottom: 5px;\n    color: var(--secondary-text);\n}\n\n.step-content i.fa-exclamation-triangle {\n    color: #f39c12;\n    margin-right: 5px;\n}\n\n/* Upgrade to PRO modal specific styles */\n.pro-header {\n    text-align: center;\n    margin-bottom: 20px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 15px;\n}\n\n.pro-header i {\n    font-size: 30px;\n    color: #f1c40f;\n}\n\n.pro-intro {\n    text-align: center;\n    font-size: 16px;\n    margin-bottom: 30px;\n    color: var(--secondary-text);\n}\n\n.feature-grid {\n    display: grid;\n    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));\n    gap: 20px;\n    margin-bottom: 30px;\n}\n\n.feature-card {\n    background: #222;\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    padding: 20px;\n    box-shadow: var(--box-shadow);\n    transition: all 0.2s ease;\n    text-align: center;\n}\n\n.feature-card:hover {\n    transform: translateY(-5px);\n    box-shadow: var(--hover-box-shadow);\n}\n\n.feature-card i {\n    font-size: 28px;\n    color: var(--primary-color);\n    margin-bottom: 10px;\n}\n\n.feature-card h3 {\n    font-size: 18px;\n    margin: 10px 0;\n    color: var(--text-color);\n}\n\n.feature-card p {\n    font-size: 14px;\n    color: var(--secondary-text);\n    line-height: 1.4;\n    margin: 0;\n}\n\n.pro-cta {\n    text-align: center;\n    margin-top: 20px;\n    display: flex;\n    gap: 15px;\n    justify-content: center;\n    flex-wrap: wrap;\n}\n\n.pro-button {\n    display: inline-block;\n    background: #f1c40f;\n    color: var(--black);\n    padding: 15px 30px;\n    border-radius: var(--border-radius);\n    text-decoration: none;\n    font-weight: bold;\n    font-size: 18px;\n    border: 2px solid var(--border-color);\n    box-shadow: var(--box-shadow);\n    transition: all 0.2s ease;\n}\n\n.sample-button {\n    display: inline-block;\n    background: var(--primary-color);\n    color: var(--text-color);\n    padding: 15px 30px;\n    border-radius: var(--border-radius);\n    text-decoration: none;\n    font-weight: bold;\n    font-size: 18px;\n    border: 2px solid var(--border-color);\n    box-shadow: var(--box-shadow);\n    transition: all 0.2s ease;\n}\n\n.pro-button:hover {\n    transform: translateY(-5px);\n    box-shadow: 3px 3px 0 0 #cca300;\n}\n\n.sample-button:hover {\n    transform: translateY(-5px);\n    box-shadow: 3px 3px 0 0 var(--primary-color);\n}\n\n.pro-button i, .sample-button i {\n    margin-right: 8px;\n}\n\n/* Scraper limitations note */\n.scraper-note {\n    position: fixed;\n    bottom: 0;\n    left: 0;\n    right: 0;\n    width: 100%;\n    padding: 12px;\n    background-color: #222;\n    border-top: 2px solid var(--border-color);\n    box-shadow: 0 -4px 0 0 rgba(0, 0, 0, 1);\n    text-align: center;\n    z-index: 100;\n}\n\n.scraper-note p {\n    margin: 0;\n    font-size: 14px;\n    color: var(--secondary-text);\n    line-height: 1.5;\n    padding: 0 15px;\n}\n\n.scraper-note i {\n    color: var(--primary-color);\n    margin-right: 5px;\n}\n\n.mini-pro-button {\n    display: inline-block;\n    background: #f1c40f;\n    color: var(--black);\n    padding: 5px 10px;\n    border-radius: var(--border-radius);\n    font-size: 12px;\n    font-weight: bold;\n    border: 1px solid var(--border-color);\n    box-shadow: 2px 2px 0 0 rgba(0, 0, 0, 1);\n    margin-left: 10px;\n    cursor: pointer;\n    transition: all 0.2s ease;\n    vertical-align: middle;\n}\n\n.mini-pro-button:hover {\n    transform: translateY(-2px);\n    box-shadow: 3px 3px 0 0 #cca300;\n}\n\n.mini-pro-button i {\n    color: var(--black);\n    margin-right: 5px;\n}\n\n/* More Scrapers Modal specific styles */\n.scraper-list {\n    display: flex;\n    flex-direction: column;\n    gap: 25px;\n}\n\n.scraper-item {\n    display: flex;\n    align-items: flex-start;\n    gap: 20px;\n    background: #222;\n    padding: 20px;\n    border-radius: var(--border-radius);\n    border: 2px solid var(--border-color);\n    box-shadow: var(--box-shadow);\n    transition: all 0.2s ease;\n}\n\n.scraper-item:hover {\n    transform: translateX(5px);\n    box-shadow: var(--hover-box-shadow);\n}\n\n.scraper-icon {\n    font-size: 32px;\n    color: var(--primary-color);\n    margin-top: 5px;\n    flex-shrink: 0;\n    width: 40px;\n    text-align: center;\n}\n\n.scraper-icon.pro-icon {\n    color: #f1c40f; /* Optional: Use gold color for PRO icon */\n}\n\n.scraper-info {\n    flex: 1;\n}\n\n.scraper-info h3 {\n    margin: 0 0 8px;\n    font-size: 20px;\n    color: var(--text-color);\n}\n\n.scraper-info p {\n    margin: 0 0 12px;\n    color: var(--secondary-text);\n    line-height: 1.5;\n    font-size: 14px;\n}\n\n.scraper-link {\n    display: inline-block;\n    color: var(--primary-color);\n    text-decoration: none;\n    font-weight: bold;\n    font-size: 14px;\n    transition: all 0.2s ease;\n}\n\n.scraper-link:hover {\n    color: #fff;\n    text-decoration: underline;\n}\n\n.scraper-link i {\n    margin-left: 5px;\n    transition: transform 0.2s ease;\n}\n\n.scraper-link:hover i {\n    transform: translateX(4px);\n}\n\n/* Update Toast Notification */\n.update-toast {\n    position: fixed;\n    bottom: 20px;\n    left: 20px;\n    background-color: var(--card-bg);\n    color: var(--text-color);\n    padding: 15px 20px;\n    border-radius: var(--border-radius);\n    border: 2px solid var(--primary-color);\n    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3), var(--box-shadow);\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    z-index: 10000;\n    animation: slideUp 0.5s ease-out;\n    font-size: 14px;\n}\n\n@keyframes slideUp {\n    from {\n        transform: translateY(100%);\n        opacity: 0;\n    }\n    to {\n        transform: translateY(0);\n        opacity: 1;\n    }\n}\n\n.update-toast i {\n    color: var(--primary-color);\n    font-size: 18px;\n}\n\n.toast-details-btn {\n    background: none;\n    border: none;\n    color: var(--primary-color);\n    font-weight: bold;\n    text-decoration: underline;\n    cursor: pointer;\n    padding: 0 5px;\n    font-size: 14px;\n    box-shadow: none;\n}\n\n.toast-details-btn:hover {\n    color: var(--text-color);\n    transform: none;\n    box-shadow: none;\n}\n\n.toast-close-btn {\n    background: none;\n    border: none;\n    color: var(--secondary-text);\n    font-size: 20px;\n    font-weight: bold;\n    cursor: pointer;\n    padding: 0 0 0 5px;\n    line-height: 1;\n    opacity: 0.7;\n    box-shadow: none;\n}\n\n.toast-close-btn:hover {\n    opacity: 1;\n    color: var(--text-color);\n    transform: none;\n    box-shadow: none;\n}\n\n/* Update Details Modal specific styles */\n#update-details-modal .modal-content {\n    max-width: 600px; /* Smaller max-width */\n}\n\n#update-modal-body ul {\n    list-style: disc;\n    margin-left: 20px;\n    margin-top: 10px;\n    color: var(--secondary-text);\n}\n\n#update-modal-body li {\n    margin-bottom: 8px;\n    line-height: 1.5;\n}\n\n.update-modal-buttons {\n    display: flex;\n    justify-content: flex-end;\n    gap: 15px;\n    margin-top: 25px;\n    padding-top: 15px;\n    border-top: 1px solid var(--dark-grey);\n}\n\n.update-modal-button {\n    padding: 10px 20px;\n    border-radius: var(--border-radius);\n    border: 2px solid var(--border-color);\n    box-shadow: var(--box-shadow);\n    font-weight: bold;\n    font-size: 14px;\n    cursor: pointer;\n    transition: all 0.2s ease;\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    text-decoration: none;\n}\n\n.update-modal-button.primary {\n    background: var(--primary-color);\n    color: var(--text-color);\n}\n\n.update-modal-button.secondary {\n    background: var(--card-bg);\n    color: var(--text-color);\n}\n\n.update-modal-button:hover {\n    transform: translateY(-2px);\n    box-shadow: 3px 3px 0 0 var(--primary-color);\n    opacity: 0.9;\n}\n\n/* Pagination Controls */\n.pagination-controls {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    margin: 15px 0;\n    gap: 15px;\n    padding: 10px 0 20px;\n    background: var(--card-bg);\n    border-radius: 0 0 var(--border-radius) var(--border-radius);\n    border: 2px solid var(--border-color);\n    border-top: none;\n    margin-top: -3px; /* Connect with table */\n    box-shadow: var(--box-shadow);\n}\n\n.pagination-controls button {\n    padding: 8px 15px;\n    background: var(--primary-color);\n    color: var(--text-color);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    cursor: pointer;\n    transition: all 0.2s ease;\n    box-shadow: var(--box-shadow);\n    margin-top: 0;\n}\n\n.pagination-controls button:hover:not(:disabled) {\n    transform: translateY(-2px);\n    box-shadow: 3px 3px 0 0 var(--primary-color);\n}\n\n.pagination-controls button:disabled {\n    opacity: 0.5;\n    cursor: not-allowed;\n    background: var(--dark-grey);\n}\n\n.pagination-controls span {\n    font-weight: bold;\n    color: var(--text-color);\n}\n\n.pagination-controls select {\n    padding: 8px;\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    background: var(--card-bg);\n    color: var(--text-color);\n    cursor: pointer;\n    box-shadow: var(--box-shadow);\n    transition: all 0.2s ease;\n}\n\n.pagination-controls select:hover {\n    transform: translateY(-2px);\n    box-shadow: var(--hover-box-shadow);\n}\n\n.pagination-controls select:focus {\n    outline: none;\n    border-color: var(--primary-color);\n}\n\n/* Hide pagination when no data */\n.pagination-controls.hidden {\n    display: none;\n}\n\n/* Scraping progress styles */\n#scrapingProgress {\n    font-weight: bold;\n    color: #ff3333;\n    position: relative;\n}\n\n.stats-info p:has(> #scrapingProgress) {\n    position: relative;\n}\n\n.stats-info p:has(> #scrapingProgress)::after {\n    content: '';\n    position: absolute;\n    left: 0;\n    bottom: -5px;\n    height: 2px;\n    background-color: #ff3333;\n    border-radius: 2px;\n    width: var(--progress-width, 0%);\n    transition: width 0.3s ease-in-out;\n}\n\n/* Feedback Form Styles */\n.feedback-intro {\n    text-align: center;\n    margin-bottom: 25px;\n    color: var(--secondary-text);\n}\n\n.feedback-field {\n    margin-bottom: 20px;\n}\n\n.feedback-field label {\n    display: block;\n    margin-bottom: 5px;\n    font-weight: bold;\n    color: var(--text-color);\n}\n\n.feedback-field input,\n.feedback-field select,\n.feedback-field textarea {\n    width: 100%;\n    padding: 10px;\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    background: var(--dark-grey);\n    color: var(--text-color);\n    font-family: var(--font-family);\n    box-sizing: border-box;\n    transition: all 0.2s ease;\n}\n\n.feedback-field input:focus,\n.feedback-field select:focus,\n.feedback-field textarea:focus {\n    border-color: var(--primary-color);\n    outline: none;\n    box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.25);\n}\n\n.feedback-field textarea {\n    resize: vertical;\n    min-height: 100px;\n}\n\n.contact-info {\n    margin-top: 25px;\n    padding-top: 15px;\n    border-top: 1px solid var(--dark-grey);\n}\n\n.contact-info h3 {\n    margin-top: 0;\n    margin-bottom: 15px;\n    font-size: 16px;\n    color: var(--text-color);\n}\n\n.contact-field {\n    margin-bottom: 15px;\n}\n\n.feedback-actions {\n    display: flex;\n    align-items: center;\n    gap: 15px;\n    margin-top: 25px;\n}\n\n.submit-feedback-btn {\n    background-color: var(--primary-color);\n    color: var(--text-color);\n    border: 2px solid var(--border-color);\n    padding: 10px 20px;\n    border-radius: var(--border-radius);\n    font-weight: bold;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    transition: all 0.2s ease;\n    box-shadow: var(--box-shadow);\n    margin-top: 0;\n}\n\n.submit-feedback-btn:hover {\n    transform: translateY(-2px);\n    box-shadow: 3px 3px 0 0 var(--primary-color);\n}\n\n.submit-feedback-btn:disabled {\n    opacity: 0.7;\n    cursor: not-allowed;\n}\n\n.feedback-status {\n    flex: 1;\n    font-weight: bold;\n}\n\n/* Image upload styles for feedback form */\n.image-upload-container {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    margin-bottom: 10px;\n}\n\n.image-upload-input {\n    width: 0.1px;\n    height: 0.1px;\n    opacity: 0;\n    overflow: hidden;\n    position: absolute;\n    z-index: -1;\n}\n\n.image-upload-label {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    background-color: var(--dark-grey);\n    color: var(--text-color);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    padding: 8px 15px;\n    cursor: pointer;\n    font-size: 14px;\n    transition: all 0.2s ease;\n    box-shadow: var(--box-shadow);\n    margin-top: 0;\n}\n\n.image-upload-label:hover {\n    background-color: var(--primary-color);\n    transform: translateY(-2px);\n    box-shadow: 3px 3px 0 0 var(--primary-color);\n}\n\n#selected-file-name {\n    flex: 1;\n    font-size: 13px;\n    color: var(--secondary-text);\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n\n.image-preview-container {\n    position: relative;\n    margin: 10px 0;\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    overflow: hidden;\n    max-width: 100%;\n    max-height: 250px;\n}\n\n#image-preview {\n    display: block;\n    max-width: 100%;\n    max-height: 250px;\n    object-fit: contain;\n}\n\n.remove-image {\n    position: absolute;\n    top: 5px;\n    right: 5px;\n    width: 30px;\n    height: 30px;\n    border-radius: 50%;\n    background-color: rgba(0, 0, 0, 0.6);\n    color: white;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    cursor: pointer;\n    border: none;\n    padding: 0;\n    font-size: 16px;\n    transition: all 0.2s ease;\n}\n\n.remove-image:hover {\n    background-color: var(--primary-color);\n    transform: scale(1.1);\n}\n\n/* Contact info note */\n.contact-info-note {\n    margin: 0 0 15px;\n    font-size: 14px;\n    color: var(--secondary-text);\n    font-style: italic;\n}\n\n/* Thank you page styles */\n.thank-you-page {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    text-align: center;\n    padding: 30px 20px;\n    animation: fadeIn 0.5s ease-out;\n}\n\n.thank-you-icon {\n    font-size: 60px;\n    color: #4CAF50;\n    margin-bottom: 20px;\n    animation: scaleIn 0.5s ease-out;\n}\n\n@keyframes scaleIn {\n    0% {\n        transform: scale(0);\n        opacity: 0;\n    }\n    50% {\n        transform: scale(1.2);\n    }\n    100% {\n        transform: scale(1);\n        opacity: 1;\n    }\n}\n\n.thank-you-page h2 {\n    color: var(--text-color);\n    font-size: 28px;\n    margin: 0 0 15px;\n}\n\n.thank-you-page p {\n    color: var(--text-color);\n    font-size: 16px;\n    margin: 0 0 10px;\n}\n\n.thank-you-subtext {\n    color: var(--secondary-text) !important;\n    font-size: 14px !important;\n    margin-bottom: 25px !important;\n}\n\n.contact-notice {\n    background-color: rgba(52, 152, 219, 0.1);\n    border-left: 3px solid var(--primary-color);\n    padding: 10px 15px;\n    border-radius: 4px;\n    margin: 15px 0 25px !important;\n    text-align: left;\n    font-size: 14px !important;\n}\n\n.thank-you-button {\n    background-color: var(--primary-color);\n    color: var(--text-color);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    padding: 12px 30px;\n    font-weight: bold;\n    cursor: pointer;\n    box-shadow: var(--box-shadow);\n    transition: all 0.2s ease;\n    margin-top: 10px;\n}\n\n.thank-you-button:hover {\n    transform: translateY(-3px);\n    box-shadow: 3px 3px 0 0 var(--primary-color);\n}\n\n/* Settings Modal Styles */\n.settings-intro {\n    text-align: center;\n    margin-bottom: 30px;\n    color: var(--secondary-text);\n    font-size: 14px;\n}\n\n.setting-item {\n    background-color: var(--dark-grey);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    padding: 20px;\n    margin-bottom: 20px;\n    box-shadow: var(--box-shadow);\n}\n\n.setting-item h3 {\n    margin-top: 0;\n    margin-bottom: 8px;\n    font-size: 18px;\n    color: var(--text-color);\n    display: flex;\n    align-items: center;\n    gap: 8px;\n}\n\n.setting-description {\n    font-size: 14px;\n    color: var(--secondary-text);\n    margin-bottom: 15px;\n    line-height: 1.5;\n}\n\n.setting-controls {\n    display: flex;\n    align-items: center;\n    gap: 15px;\n}\n\n.setting-sub-options {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    margin-left: 10px;\n}\n\n.setting-sub-options label {\n    font-size: 14px;\n    color: var(--secondary-text);\n}\n\n.setting-sub-options select {\n    padding: 5px 8px;\n    border-radius: 6px;\n    border: 2px solid var(--border-color);\n    background-color: var(--card-bg);\n    color: var(--text-color);\n    font-family: var(--font-family);\n    cursor: pointer;\n    box-shadow: var(--box-shadow);\n    transition: all 0.2s ease;\n}\n\n.setting-sub-options select:hover {\n     transform: translateY(-1px);\n     box-shadow: var(--hover-box-shadow);\n}\n\n.settings-actions {\n    display: flex;\n    align-items: center;\n    gap: 15px;\n    margin-top: 30px;\n    border-top: 1px solid var(--dark-grey);\n    padding-top: 20px;\n}\n\n.settings-button {\n    background-color: var(--primary-color);\n    color: var(--text-color);\n    border: 2px solid var(--border-color);\n    padding: 10px 20px;\n    border-radius: var(--border-radius);\n    font-weight: bold;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    transition: all 0.2s ease;\n    box-shadow: var(--box-shadow);\n    margin-top: 0;\n}\n\n.settings-button:hover {\n    transform: translateY(-2px);\n    box-shadow: 3px 3px 0 0 var(--primary-color);\n}\n\n/* Scrape Website Button Styles */\n#scrape-website-btn.danger {\n    background-color: var(--primary-color);\n    color: var(--text-color);\n}\n\n#scrape-website-btn.danger:hover {\n    box-shadow: 3px 3px 0 0 #c0392b;\n    background-color: #c0392b;\n}\n\n/* Ultra Mode Button Styles */\n#ultra-mode-btn.danger {\n    background-color: var(--primary-color);\n    color: var(--text-color);\n}\n\n#ultra-mode-btn.danger:hover {\n    box-shadow: 3px 3px 0 0 #c0392b;\n    background-color: #c0392b;\n}\n\n/* Warning Button Styles */\n.settings-button.warning {\n    background-color: #f39c12;\n    color: #fff;\n    border-color: #f39c12;\n}\n\n.settings-button.warning:hover {\n    box-shadow: 3px 3px 0 0 #d68910;\n    background-color: #d68910;\n}\n\n.settings-status {\n}\n\n/* Basic Switch styles */\n.switch {\n    position: relative;\n    display: inline-block;\n    width: 50px;\n    height: 26px;\n}\n\n.switch input { \n    opacity: 0;\n    width: 0;\n    height: 0;\n}\n\n.slider {\n    position: absolute;\n    cursor: pointer;\n    top: 0;\n    left: 0;\n    right: 0;\n    bottom: 0;\n    background-color: #ccc;\n    transition: .4s;\n    border: 2px solid var(--border-color);\n    box-shadow: inset 1px 1px 1px rgba(0,0,0,0.5);\n}\n\n.slider:before {\n    position: absolute;\n    content: \"\";\n    height: 16px;\n    width: 16px;\n    left: 3px;\n    bottom: 3px;\n    background-color: white;\n    transition: .4s;\n    border: 1px solid var(--border-color);\n}\n\ninput:checked + .slider {\n    background-color: var(--primary-color);\n}\n\ninput:focus + .slider {\n    box-shadow: 0 0 1px var(--primary-color);\n}\n\ninput:checked + .slider:before {\n    transform: translateX(24px);\n}\n\n/* Rounded sliders */\n.slider.round {\n    border-radius: 34px;\n}\n\n.slider.round:before {\n    border-radius: 50%;\n}\n\n.table-container table {\n    border-collapse: collapse;\n    table-layout: fixed; /* Apply fixed layout */\n}\n\n.table-container th, .table-container td {\n    border: 1px solid #ddd;\n    padding: 8px 10px; /* Slightly more horizontal padding */\n    text-align: left;\n    white-space: nowrap; /* Prevent text wrapping */\n    overflow: hidden; /* Hide overflow */\n    text-overflow: ellipsis; /* Add ellipsis for overflow */\n}\n\n.table-container th {\n    background: var(--primary-color);\n    color: var(--text-color);\n    font-family: var(--font-family);\n    font-weight: bold;\n    padding: 15px;\n    text-transform: none;\n    font-size: 14px;\n    letter-spacing: 0.5px;\n    border-bottom: 2px solid var(--border-color);\n    position: sticky;\n    top: 0;\n    z-index: 10;\n}\n\n/* Custom Confirmation Modal Styles */\n.custom-modal#confirm-modal .modal-content {\n    width: 380px; /* Set explicit width */\n    max-width: 90%; /* Prevent overflow on very small screens */\n    padding: 20px; /* Reduced padding */\n    text-align: center;\n    margin: 50px auto; /* Ensure it's centered vertically/horizontally */\n}\n\n/* Adjust styles for elements inside the specific modal */\n#confirm-modal .modal-content h2 {\n    font-size: 20px; /* Smaller heading */\n    margin-bottom: 12px;\n    justify-content: center; \n}\n\n#confirm-modal .modal-content h2 i {\n    color: #f39c12; \n    font-size: 18px; /* Smaller icon */\n}\n\n#confirm-modal-message {\n    font-size: 14px; /* Smaller text */\n    color: var(--secondary-text);\n    margin-bottom: 20px; \n    line-height: 1.5;\n}\n\n#confirm-modal .confirm-modal-actions {\n    display: flex;\n    justify-content: center;\n    gap: 15px; \n    margin-top: 10px; \n}\n\n#confirm-modal .confirm-modal-button {\n    padding: 8px 20px; \n    border-radius: var(--border-radius);\n    border: 2px solid var(--border-color);\n    box-shadow: var(--box-shadow);\n    font-weight: bold;\n    font-size: 13px; /* Slightly smaller button text */\n    cursor: pointer;\n    transition: all 0.2s ease;\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    text-decoration: none;\n    min-width: 80px; /* Smaller min-width */\n    justify-content: center;\n}\n\n.confirm-modal-button.secondary {\n    background: var(--dark-grey);\n    color: var(--text-color);\n}\n\n.confirm-modal-button.danger {\n    background: var(--primary-color); /* Red color */\n    color: var(--text-color);\n}\n\n.confirm-modal-button:hover {\n    transform: translateY(-2px);\n    box-shadow: 3px 3px 0 0 var(--primary-color);\n    opacity: 0.9;\n}\n\n.custom-modal#confirm-modal {\n    z-index: 10000; /* Ensure confirmation is above other modals */\n}\n\n/* Status Area Styles */\n.status-area {\n    padding: 10px 15px;\n    margin: 0; /* Remove initial margins when hidden */\n    background-color: var(--card-bg);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    box-shadow: var(--box-shadow);\n    color: var(--secondary-text);\n    font-size: 14px;\n    text-align: center;\n    min-height: 1.5em; \n    line-height: 1.5; \n    transition: all 0.3s ease;\n    opacity: 0; \n    max-height: 0; \n    overflow: hidden; \n}\n\n.status-area .status-loading-dot {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    margin-right: 8px;\n}\n\n.status-area .status-message-text {\n    display: inline;\n}\n\n.status-area.show {\n    opacity: 1;\n    max-height: 100px; \n    margin-top: 10px; /* Reduced margin when shown */\n    margin-bottom: 10px; /* Reduced margin when shown */\n}\n\n.status-area.info {\n    color: var(--primary-color);\n    /* border-left: 4px solid var(--primary-color); */\n}\n\n.status-area.success {\n    color: #2ecc71; /* Green */\n    /* border-left: 4px solid #2ecc71; */\n}\n\n.status-area.error {\n    color: var(--primary-color); /* Red */\n    /* border-left: 4px solid var(--primary-color); */\n}\n\n/* Status Area Link Color */\n.status-area a {\n    color: var(--white); /* Set link color to white */\n    text-decoration: underline;\n}\n\n/* Custom Confirmation Modal Buttons */\n#confirm-modal .confirm-modal-button:hover {\n    transform: translateY(-2px);\n    box-shadow: 3px 3px 0 0 var(--primary-color); /* Ensure 3px blue shadow */\n    opacity: 0.9;\n}\n#confirm-modal .confirm-modal-button.danger:hover {\n    box-shadow: 3px 3px 0 0 #c0392b; /* Ensure 3px Darker red shadow */\n}\n\n/* Settings Modal Dropdown */\n.setting-sub-options select#auto-save-interval,\n/* Pagination Dropdown */\n.pagination-controls select#itemsPerPage {\n    padding: 8px 30px 8px 12px; /* Adjust padding for custom arrow */\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    background-color: var(--card-bg);\n    color: var(--text-color);\n    font-family: var(--font-family);\n    font-size: 14px;\n    cursor: pointer;\n    box-shadow: var(--box-shadow);\n    transition: all 0.2s ease;\n    appearance: none; /* Remove default arrow */\n    -webkit-appearance: none;\n    -moz-appearance: none;\n    /* Custom arrow */\n    background-image: url('data:image/svg+xml;charset=US-ASCII,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"12\" height=\"12\" fill=\"%23e0e0e0\" viewBox=\"0 0 16 16\"><path fill-rule=\"evenodd\" d=\"M8 1a.5.5 0 0 1 .5.5v11.793l3.146-3.147a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 .708-.708L7.5 13.293V1.5A.5.5 0 0 1 8 1z\" transform=\"rotate(180 8 8)\"/></svg>'); \n    background-repeat: no-repeat;\n    background-position: right 10px center;\n    background-size: 12px 12px;\n}\n\n.setting-sub-options select#auto-save-interval:hover,\n.pagination-controls select#itemsPerPage:hover {\n     transform: translateY(-1px);\n     box-shadow: 3px 3px 0 0 var(--primary-color); /* Add blue shadow */\n     border-color: var(--primary-color); /* Highlight border on hover */\n}\n\n.setting-sub-options select#auto-save-interval:focus,\n.pagination-controls select#itemsPerPage:focus {\n    outline: none;\n    border-color: var(--primary-color);\n    box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.25), var(--box-shadow); /* Add focus ring + keep shadow */\n}\n\n/* Style for options (limited cross-browser support) */\n.setting-sub-options select#auto-save-interval option,\n.pagination-controls select#itemsPerPage option {\n    background-color: var(--card-bg);\n    color: var(--text-color);\n}\n\n/* Styles for Modal Tabs */\n.modal-tabs {\n    display: flex;\n    margin-bottom: 0;\n    padding-left: 10px;\n    position: relative;\n    top: 2px;\n}\n\n.tab-button {\n    padding: 10px 20px;\n    cursor: pointer;\n    background: var(--dark-grey);\n    border: 2px solid var(--border-color);\n    border-bottom: none;\n    color: var(--secondary-text);\n    font-size: 15px;\n    font-weight: bold;\n    font-family: var(--font-family);\n    transition: all 0.2s ease;\n    margin-top: 0;\n    box-shadow: none;\n    border-radius: 8px 8px 0 0;\n    margin-right: 5px;\n    position: relative;\n}\n\n.tab-button:hover {\n    color: var(--text-color);\n    background: var(--light-grey);\n    box-shadow: 3px -3px 0 0 var(--primary-color);\n    transform: translateY(-1px);\n    z-index: 1;\n}\n\n.tab-button.active {\n    color: var(--primary-color);\n    background: var(--card-bg);\n    border-bottom-color: var(--card-bg);\n    z-index: 2;\n    box-shadow: none;\n    transform: none;\n}\n\n/* Styles for Tab Panels */\n.tab-panel {\n    display: none;\n    animation: fadeIn 0.5s ease-out;\n}\n\n.tab-panel.active {\n    display: block;\n}\n\n/* Specific styles within Settings tab panel */\n.setting-explanation {\n    margin-bottom: 25px;\n    background-color: var(--dark-grey);\n    padding: 15px;\n    border-radius: var(--border-radius);\n    border: 2px solid var(--border-color);\n    box-shadow: var(--box-shadow);\n}\n\n.setting-explanation h3 {\n    margin-top: 0;\n    margin-bottom: 8px;\n    color: var(--text-color);\n    font-size: 18px;\n    display: flex;\n    align-items: center;\n    gap: 8px;\n}\n\n.setting-explanation h3 i {\n    color: var(--primary-color);\n}\n\n.setting-explanation p {\n    margin-bottom: 5px;\n    color: var(--secondary-text);\n    font-size: 14px;\n    line-height: 1.5;\n}\n\n.setting-explanation p strong {\n    color: var(--text-color);\n}\n\n/* Shared note style */\n.usage-note {\n    text-align: center;\n    margin-top: 20px;\n    padding: 10px;\n    background-color: rgba(0,0,0,0.2);\n    border-radius: var(--border-radius);\n    color: var(--secondary-text);\n    font-size: 13px;\n    line-height: 1.5;\n}\n\n.usage-note i {\n    margin-right: 5px;\n    color: var(--primary-color);\n}\n\n/* Adjust modal body border/padding for BOTH info and settings modals */\n#info-modal .modal-body,\n#settings-modal .modal-body {\n    padding: 25px;\n    border: 2px solid var(--border-color);\n    border-radius: 0 0 var(--border-radius) var(--border-radius);\n    background-color: var(--card-bg);\n    box-shadow: var(--box-shadow);\n    margin-top: 0;\n    clear: both;\n\n}\n\n/* Status Indicator Dot */\n.status-dot {\n    position: fixed;\n    bottom: 15px;\n    right: 15px;\n    width: 12px;\n    height: 12px;\n    border-radius: 50%;\n    background-color: #888;\n    z-index: 1100; /* Increased z-index to be above license notification */\n    transition: transform 0.2s ease;\n    cursor: pointer;\n    border: 2px solid var(--border-color);\n    box-shadow: var(--box-shadow);\n}\n\n/* Add hover transform */\n.status-dot:hover {\n    transform: scale(1.2);\n}\n\n/* Enhanced tooltip on hover */\n.status-dot::after {\n    content: attr(data-tooltip);\n    position: absolute;\n    bottom: 25px; /* Position above the dot */\n    right: 0px; /* Align right edge with the dot */\n    min-width: 140px; /* Minimum width */\n    max-width: 250px; /* Maximum width */\n    background: var(--card-bg); /* Use card background */\n    color: var(--text-color); /* Use main text color */\n    padding: 12px 15px; /* Adjusted padding */\n    border-radius: var(--border-radius); /* Use defined border radius */\n    font-size: 12px; /* Slightly larger font */\n    line-height: 1.5; /* Increased line height */\n    white-space: pre-line; /* Respect newlines, wrap text */\n    opacity: 0;\n    visibility: hidden;\n    transform: translateY(10px) scale(0.95); /* Start slightly down and smaller */\n    transition: opacity 0.2s ease, visibility 0.2s ease, transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275); /* Smooth transition with pop */\n    pointer-events: none;\n    border: 2px solid var(--border-color); /* Use border color */\n    box-shadow: var(--box-shadow); /* Use box shadow */\n    text-align: left;\n    font-family: var(--font-family); /* Use main font */\n    z-index: 1001; /* Ensure tooltip is above the dot */\n}\n\n.status-dot:hover::after {\n    opacity: 1;\n    visibility: visible;\n    transform: translateY(0) scale(1); /* Animate to final position and size */\n}\n\n.status-dot.online {\n    background-color: #2ecc71;\n}\n\n.status-dot.offline {\n    background-color: #F44336; /* Red */\n}\n\n.status-dot.error {\n    background-color: #FF9800; /* Orange */\n}\n\n.status-dot.unknown {\n    background-color: #9E9E9E; /* Gray */\n}\n\n/* Pulse animation for issues */\n@keyframes pulse {\n    0% { transform: scale(1); opacity: 1; }\n    50% { transform: scale(1.1); opacity: 0.8; }\n    100% { transform: scale(1); opacity: 1; }\n}\n\n.status-dot.warning,\n.status-dot.error {\n    animation: pulse 2s infinite;\n}\n\n/* License Modal Specific Styles */\n#license-modal .modal-content {\n    max-width: 650px; /* Increased width by 100px */\n}\n\n.license-status-display {\n    background-color: var(--dark-grey);\n    padding: 20px;\n    border-radius: var(--border-radius);\n    margin-bottom: 20px;\n    border: 2px solid var(--border-color);\n    box-shadow: var(--box-shadow);\n    display: flex;\n    flex-wrap: wrap;\n    justify-content: space-between;\n}\n\n.license-status-display p {\n    margin: 10px 0;\n    font-size: 15px;\n    color: var(--secondary-text);\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n    padding-bottom: 8px;\n    width: 48%; /* Make each paragraph take up roughly half the width */\n}\n\n/* Status should be full width and properly aligned */\n.license-status-display p {\n    width: 100%;\n    display: flex;\n    justify-content: flex-start;\n    align-items: center;\n    margin-top: 0;\n}\n\n.license-status-display p:first-of-type span {\n    margin-right: 5px;\n}\n\n.license-status-display p:last-child {\n    border-bottom: none;\n    margin-bottom: 0;\n    padding-bottom: 0;\n}\n\n/* Customer name should be full width */\n.license-status-display .customer-name {\n    width: 100%;\n}\n\n.license-status-display strong {\n    color: var(--text-color); /* Default color */\n    font-weight: bold;\n    padding: 4px 8px;\n    border-radius: 4px;\n    background-color: rgba(0, 0, 0, 0.2);\n}\n\n\n\n@keyframes spin {\n    to { transform: rotate(360deg); }\n}\n\n.license-status-display .customer-name {\n    font-size: 16px;\n    font-weight: bold;\n    color: var(--primary-color);\n    text-align: center;\n    margin-bottom: 15px;\n    padding-bottom: 10px;\n    border-bottom: 2px solid var(--primary-color);\n}\n\n/* Color coding for status messages */\n#license-status-message.status-licensed {\n    color: #2ecc71; /* Green */\n}\n#license-status-message.status-unlicensed,\n#license-status-message.status-expired,\n#license-status-message.status-cancelled {\n    color: var(--primary-color); /* Red */\n}\n#license-status-message.status-checking,\n#license-status-message.status-error,\n#license-status-message.status-cancels-at-next-billing {\n    color: #f39c12; /* Orangish Yellow/Orange */\n}\n#license-status-message.status-offline {\n    color: #3498db; /* Blue (fixed this too as it was wrong color in previous version) */\n}\n\n.license-modal-actions {\n    display: flex;\n    justify-content: space-between; /* Align buttons */\n    gap: 15px;\n    margin-top: 20px;\n}\n\n/* Use settings button styles, but allow for danger color */\n#license-modal .settings-button {\n    flex: 1; /* Make buttons take equal space */\n    margin-top: 0; /* Override default button margin */\n    justify-content: center; /* Ensure text is centered */\n}\n\n/* Ensure anchor tags within license modal buttons have centered text */\n#license-modal a.settings-button {\n    text-align: center;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\n#license-modal .settings-button.danger {\n    background-color: var(--primary-color);\n}\n\n#license-modal .settings-button.danger:hover {\n    box-shadow: 3px 3px 0 0 #c0392b;\n    background-color: #c0392b;\n}\n\n#license-modal .settings-button.success {\n    background-color: var(--secondary-color);\n    color: #000000;\n}\n\n#license-modal .settings-button.success:hover {\n    box-shadow: 3px 3px 0 0 #27ae60;\n    background-color: #27ae60;\n}\n\n#license-modal .feedback-status {\n    min-height: 1.5em; /* Ensure space for message */\n    text-align: center;\n    font-weight: bold;\n}\n\n/* Device Management Modal Styles */\n.modal-content.device-modal {\n    max-width: 700px;\n    width: 90%;\n}\n\n.device-info-text {\n    color: var(--secondary-text);\n    margin-bottom: 15px;\n    text-align: center;\n    font-size: 14px;\n    line-height: 1.4;\n}\n\n.device-warning-text {\n    background: rgba(255, 152, 0, 0.1);\n    border: 1px solid rgba(255, 152, 0, 0.3);\n    border-radius: var(--border-radius);\n    padding: 12px;\n    margin-bottom: 20px;\n    color: var(--text-color);\n    font-size: 13px;\n    text-align: center;\n    line-height: 1.4;\n}\n\n.device-warning-text i {\n    color: var(--primary-color);\n    margin-right: 5px;\n}\n\n#device-list-container {\n    min-height: 200px;\n    margin: 20px 0;\n}\n\n.device-loading {\n    text-align: center;\n    padding: 40px;\n    color: var(--secondary-text);\n}\n\n.device-loading i {\n    font-size: 24px;\n    color: var(--primary-color);\n    margin-right: 10px;\n    animation: spin 1s linear infinite;\n}\n\n@keyframes spin {\n    from { transform: rotate(0deg); }\n    to { transform: rotate(360deg); }\n}\n\n.device-list {\n    display: flex;\n    flex-direction: column;\n    gap: 12px;\n    margin-bottom: 20px;\n    max-height: 400px;\n    overflow-y: auto;\n}\n\n.device-card {\n    background: rgba(0, 0, 0, 0.2);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    padding: 15px;\n    transition: all 0.3s ease;\n    position: relative;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    min-height: 60px;\n}\n\n.device-card:hover {\n    transform: translateY(-3px);\n    box-shadow: var(--hover-box-shadow);\n    border-color: var(--primary-color);\n}\n\n.device-card.current-device {\n    border-color: var(--secondary-color);\n    background: rgba(46, 204, 113, 0.1);\n    transform: scale(1.02);\n}\n\n.device-card.current-device:hover {\n    transform: scale(1.02) translateY(-3px);\n}\n\n.current-device-badge {\n    position: absolute;\n    top: -8px;\n    left: 50%;\n    transform: translateX(-50%);\n    background: var(--secondary-color);\n    color: var(--text-color);\n    padding: 2px 8px;\n    font-size: 10px;\n    font-weight: bold;\n    border-radius: 10px;\n    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);\n}\n\n.device-info {\n    flex: 1;\n    margin-right: 15px;\n}\n\n/* Device Name Section Styles */\n.device-name-section {\n    margin-bottom: 8px;\n}\n\n.device-display-name {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    margin-bottom: 4px;\n}\n\n.device-name-text {\n    font-size: 16px;\n    font-weight: bold;\n    color: var(--text-color);\n    word-break: break-word;\n    flex: 1;\n}\n\n.device-id-secondary {\n    font-size: 12px;\n    color: var(--secondary-text);\n    margin-top: 2px;\n    font-style: italic;\n}\n\n.edit-device-name-btn {\n    background: transparent;\n    border: 1px solid var(--border-color);\n    border-radius: 4px;\n    padding: 4px 6px;\n    cursor: pointer;\n    color: var(--secondary-text);\n    font-size: 12px;\n    transition: all 0.2s ease;\n    opacity: 0.7;\n    margin-left: auto;\n    flex-shrink: 0;\n}\n\n.edit-device-name-btn:hover {\n    background: var(--primary-color);\n    color: var(--text-color);\n    opacity: 1;\n    transform: translateY(-1px);\n    box-shadow: 2px 2px 0 0 var(--primary-color);\n}\n\n.edit-device-name-btn:before {\n    display: none;\n}\n\n.device-name-edit {\n    display: none;\n    align-items: center;\n    gap: 8px;\n    margin-bottom: 4px;\n}\n\n.device-name-input {\n    flex: 1;\n    padding: 6px 10px;\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    background: var(--card-bg);\n    color: var(--text-color);\n    font-family: var(--font-family);\n    font-size: 14px;\n    transition: all 0.2s ease;\n}\n\n.device-name-input:focus {\n    outline: none;\n    border-color: var(--primary-color);\n    box-shadow: 0 0 0 2px rgba(255, 71, 71, 0.2);\n}\n\n.device-name-actions {\n    display: flex;\n    gap: 4px;\n}\n\n.save-device-name-btn,\n.cancel-device-name-btn {\n    background: var(--primary-color);\n    border: 1px solid var(--border-color);\n    border-radius: 4px;\n    padding: 6px 8px;\n    cursor: pointer;\n    color: var(--text-color);\n    font-size: 12px;\n    transition: all 0.2s ease;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    min-width: 28px;\n    height: 28px;\n}\n\n.save-device-name-btn:hover,\n.cancel-device-name-btn:hover {\n    transform: translateY(-1px);\n    box-shadow: 2px 2px 0 0 var(--primary-color);\n    opacity: 0.9;\n}\n\n.save-device-name-btn:before,\n.cancel-device-name-btn:before {\n    display: none;\n}\n\n.cancel-device-name-btn {\n    background: var(--dark-grey);\n}\n\n.cancel-device-name-btn:hover {\n    box-shadow: 2px 2px 0 0 var(--dark-grey);\n}\n\n.save-device-name-btn:disabled {\n    opacity: 0.5;\n    cursor: not-allowed;\n    transform: none;\n    box-shadow: none;\n}\n\n.save-device-name-btn:disabled:hover {\n    transform: none;\n    box-shadow: none;\n}\n\n/* Legacy device-id class for backward compatibility */\n.device-id {\n    font-size: 16px;\n    font-weight: bold;\n    color: var(--text-color);\n    margin-bottom: 4px;\n    word-break: break-word;\n}\n\n.device-details {\n    font-size: 12px;\n    color: var(--secondary-text);\n    margin-bottom: 2px;\n    display: flex;\n    gap: 15px;\n    flex-wrap: wrap;\n    line-height: 1.4;\n}\n\n.device-details span {\n    display: flex;\n    align-items: center;\n    gap: 4px;\n}\n\n.device-details strong {\n    color: var(--text-color);\n}\n\n.device-details i {\n    color: var(--primary-color);\n    font-size: 10px;\n}\n\n.device-actions {\n    display: flex;\n    gap: 8px;\n    align-items: center;\n}\n\n.device-action-btn {\n    background: var(--primary-color);\n    color: var(--text-color);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    padding: 8px 12px;\n    cursor: pointer;\n    font-family: var(--font-family);\n    font-size: 12px;\n    font-weight: bold;\n    transition: all 0.2s ease;\n    position: relative;\n    overflow: hidden;\n    white-space: nowrap;\n    display: flex;\n    align-items: center;\n    gap: 5px;\n}\n\n.device-action-btn:before {\n    content: '';\n    position: absolute;\n    top: 0;\n    left: -100%;\n    width: 100%;\n    height: 100%;\n    background: linear-gradient(\n        to right,\n        transparent 0%,\n        rgba(255, 255, 255, 0.2) 50%,\n        transparent 100%\n    );\n    transition: all 0.8s ease;\n    z-index: 1;\n}\n\n.device-action-btn:hover:before {\n    left: 100%;\n}\n\n.device-action-btn > * {\n    position: relative;\n    z-index: 2;\n}\n\n.device-action-btn:hover {\n    transform: translateY(-2px);\n    box-shadow: 3px 3px 0 0 var(--primary-color);\n    opacity: 0.9;\n}\n\n.device-action-btn:disabled {\n    opacity: 0.5;\n    cursor: not-allowed;\n    transform: none;\n    box-shadow: none;\n}\n\n.device-action-btn:disabled:hover:before {\n    left: -100%;\n}\n\n.device-list-empty {\n    text-align: center;\n    padding: 40px;\n    color: var(--secondary-text);\n    background: rgba(0, 0, 0, 0.1);\n    border: 1px dashed var(--border-color);\n    border-radius: var(--border-radius);\n}\n\n.device-list-empty i {\n    font-size: 48px;\n    color: var(--primary-color);\n    margin-bottom: 15px;\n    display: block;\n}\n\n.device-modal-actions {\n    display: flex;\n    gap: 12px;\n    justify-content: center;\n    margin-top: 20px;\n    padding-top: 15px;\n    border-top: 1px solid rgba(255, 255, 255, 0.1);\n}\n\n.device-modal-actions .settings-button {\n    flex: 1;\n    max-width: 150px;\n    min-width: 120px;\n}\n\n/* Responsive adjustments for device modal */\n@media (max-width: 768px) {\n    .device-card {\n        flex-direction: column;\n        align-items: flex-start;\n        gap: 10px;\n        min-height: auto;\n    }\n    \n    .device-info {\n        margin-right: 0;\n        width: 100%;\n    }\n    \n    .device-actions {\n        width: 100%;\n        justify-content: flex-end;\n    }\n    \n    .device-card.current-device {\n        transform: none;\n    }\n    \n    .device-card.current-device:hover {\n        transform: translateY(-3px);\n    }\n}\n\n@media (max-width: 480px) {\n    .modal-content.device-modal {\n        width: 95%;\n        margin: 10px;\n    }\n    \n    .device-modal-actions {\n        flex-direction: column;\n    }\n    \n    .device-modal-actions .settings-button {\n        max-width: none;\n    }\n}\n\n/* Resume Session Banner - for crash/interruption recovery */\n.resume-session-banner {\n    display: none;\n    background: linear-gradient(135deg, #1a5a3a 0%, #0d2d1d 100%);\n    border: 2px solid var(--secondary-color);\n    border-radius: var(--border-radius);\n    padding: 15px 20px;\n    margin: 15px 0;\n    align-items: center;\n    justify-content: space-between;\n    gap: 15px;\n    box-shadow: var(--box-shadow);\n    animation: slideInFromTop 0.3s ease-out;\n}\n\n.resume-session-banner.show {\n    display: flex;\n}\n\n.resume-content {\n    display: flex;\n    align-items: center;\n    gap: 12px;\n    color: #e0e0e0;\n    flex: 1;\n}\n\n.resume-content i {\n    font-size: 1.5em;\n    color: var(--secondary-color);\n}\n\n.resume-content strong {\n    color: var(--secondary-color);\n}\n\n.resume-actions {\n    display: flex;\n    gap: 10px;\n    flex-shrink: 0;\n}\n\n.resume-actions .settings-button.primary {\n    background-color: var(--secondary-color);\n    color: #000;\n    border: 2px solid var(--border-color);\n}\n\n.resume-actions .settings-button.primary:hover {\n    transform: translateY(-2px);\n    box-shadow: var(--hover-box-shadow);\n}\n\n.resume-actions .settings-button.secondary {\n    background-color: transparent;\n    color: #aaa;\n    border: 1px solid #555;\n}\n\n.resume-actions .settings-button.secondary:hover {\n    color: var(--primary-color);\n    border-color: var(--primary-color);\n}\n\n/* License notification banner */\n.license-notification {\n    position: fixed;\n    bottom: 0;\n    left: 0;\n    right: 0;\n    background-color: #333; /* ADDED: Subtle dark background */\n    color: var(--text-color);\n    padding: 12px 15px; /* INCREASED padding */\n    text-align: center;\n    font-size: 14px;\n    z-index: 1050; /* Set to be below status dot but above regular content */\n    box-shadow: 0 -2px 5px rgba(0,0,0,0.2); /* ADDED: Subtle top shadow */\n    border-top: 1px solid #444; /* ADDED: Slightly lighter border */\n    display: none; /* Hidden by default, will be shown via JS */\n}\n\n.license-notification-content {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    gap: 15px;\n    padding-right: 30px; /* Add padding to avoid overlapping with status dot */\n}\n\n.license-notification .activate-btn {\n    background-color: var(--primary-color);\n    color: white;\n    border: 1px solid var(--border-color);\n    padding: 5px 10px;\n    border-radius: 4px;\n    cursor: pointer;\n    font-size: 13px;\n    transition: all 0.3s;\n}\n\n.license-notification .activate-btn:hover {\n    transform: translateY(-2px);\n    box-shadow: var(--hover-box-shadow);\n    background-color: var(--primary-color);\n    opacity: 0.9;\n}\n\n/* <<< ADDED License info text styling */\n.license-info-text {\n    font-size: 13px;\n    color: var(--secondary-text);\n    text-align: center;\n    margin-bottom: 15px; /* Space below the text */\n    padding: 5px 10px;\n    background-color: rgba(0,0,0,0.1); /* Subtle background */\n    border-radius: 4px;\n}\n\n/* Premium Features List Styling */\n.premium-features-list {\n    list-style: none;\n    padding-left: 5px;\n    margin-top: 10px;\n}\n\n.premium-features-list li {\n    margin-bottom: 8px;\n    color: var(--secondary-text);\n}\n\n.premium-features-list li i {\n    color: var(--primary-color);\n    margin-right: 8px;\n}\n\n.premium-features-list li strong {\n    color: var(--text-color);\n}\n\n#premium-features-info h3 i {\n    color: #f1c40f;\n}\n\n/* Style for the new device count display */\n#device-count-display {\n    /* Inherits styles from the rule above */\n    /* No additional specific styles needed unless we want to visually differentiate it */\n}\n\n/* New styles for input and scrape button container */\n.input-scrape-container {\n    display: flex;\n    gap: 10px; /* Space between input and button */\n    align-items: stretch; /* Stretch items to fill height */\n    margin-bottom: 10px; /* Keep existing gap logic */\n}\n\n.input-scrape-container .textarea-container {\n    flex-grow: 1; /* Input takes up available space */\n    /* Remove individual background/border for textarea-container if input-scrape-container handles it */\n    background: none;\n    border-radius: 0;\n    padding: 0;\n}\n\n.input-scrape-container input#keywordInput[type=\"text\"] {\n    height: 100%; /* Make input fill the height of the container */\n    margin: 0; /* Remove margin from input itself */\n}\n\n.input-scrape-container button#scrapeButton {\n    flex-shrink: 0; /* Prevent button from shrinking */\n    margin-top: 0; /* Align with input */\n    height: auto; /* Let padding define height or set explicitly */\n    align-self: stretch; /* Make button same height as input field */\n    padding-left: 50px; /* Increase left padding */\n    padding-right: 50px; /* Increase right padding */\n    position: relative;\n    overflow: hidden;\n    transition: all 0.3s ease;\n}\n\n/* Add a \"glow\" effect on hover */\n.input-scrape-container button#scrapeButton:before {\n    content: '';\n    position: absolute;\n    top: 0;\n    left: -100%;\n    width: 100%;\n    height: 100%;\n    background: linear-gradient(\n        to right,\n        transparent 0%,\n        rgba(255, 255, 255, 0.2) 50%,\n        transparent 100%\n    );\n    transition: all 0.8s ease;\n    z-index: 1;\n}\n\n.input-scrape-container button#scrapeButton:hover:before {\n    left: 100%;\n}\n\n/* Scrape button text position relative for icon */\n.input-scrape-container button#scrapeButton {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 8px;\n}\n\n/* Button icon will be added via JS */\n.input-scrape-container button#scrapeButton:before {\n    margin-right: 5px;\n}\n\n/* Stop button styles */\n.input-scrape-container button#scrapeButton.stop-state {\n    background-color: var(--primary-color); /* Red color for stop */\n    animation: pulse 1.5s infinite;\n}\n\n.input-scrape-container button#scrapeButton.stop-state:hover {\n    animation: none;\n    background-color: #c0392b; /* Darker red on hover */\n    box-shadow: 3px 3px 0 0 #c0392b;\n}\n\n/* Pulse animation for the stop button */\n@keyframes pulse {\n    0% {\n        box-shadow: 0 0 0 0 rgba(231, 76, 60, 0.7);\n    }\n    70% {\n        box-shadow: 0 0 0 10px rgba(231, 76, 60, 0);\n    }\n    100% {\n        box-shadow: 0 0 0 0 rgba(231, 76, 60, 0);\n    }\n}\n\n/* Pause button styles */\n.input-scrape-container button#pauseResumeBtn.pause-state {\n    background-color: var(--accent-color); /* Orange color for pause */\n}\n\n.input-scrape-container button#pauseResumeBtn.pause-state:hover {\n    background-color: #e67e22; /* Darker orange on hover */\n    box-shadow: 3px 3px 0 0 #e67e22;\n}\n\n/* Resume button styles */\n.input-scrape-container button#pauseResumeBtn.resume-state {\n    background-color: var(--secondary-color); /* Green color for resume */\n}\n\n.input-scrape-container button#pauseResumeBtn.resume-state:hover {\n    background-color: #27ae60; /* Darker green on hover */\n    box-shadow: 3px 3px 0 0 #27ae60;\n}\n\n/* Export Settings Styles */\n.setting-option-row {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    margin: 10px 0;\n}\n\n.setting-option-label {\n    font-weight: 600;\n    color: var(--text-color);\n}\n\n.setting-controls select {\n    padding: 8px 30px 8px 12px;\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    background-color: var(--card-bg);\n    color: var(--text-color);\n    font-family: var(--font-family);\n    font-size: 14px;\n    cursor: pointer;\n    box-shadow: var(--box-shadow);\n    transition: all 0.2s ease;\n    appearance: none;\n    -webkit-appearance: none;\n    -moz-appearance: none;\n    background-image: url('data:image/svg+xml;charset=US-ASCII,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"12\" height=\"12\" fill=\"%23e0e0e0\" viewBox=\"0 0 16 16\"><path fill-rule=\"evenodd\" d=\"M8 1a.5.5 0 0 1 .5.5v11.793l3.146-3.147a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 .708-.708L7.5 13.293V1.5A.5.5 0 0 1 8 1z\" transform=\"rotate(180 8 8)\"/></svg>');\n    background-repeat: no-repeat;\n    background-position: right 10px center;\n    background-size: 12px 12px;\n}\n\n.setting-controls select:hover {\n    transform: translateY(-1px);\n    box-shadow: 3px 3px 0 0 var(--primary-color);\n    border-color: var(--primary-color);\n}\n\n.setting-help-text {\n    font-size: 13px;\n    color: var(--secondary-text);\n    margin-top: 5px;\n    line-height: 1.4;\n}\n\n/* Field group styles */\n.field-group {\n    background-color: rgba(0,0,0,0.1);\n    padding: 12px;\n    border-radius: var(--border-radius);\n    border: 1px solid rgba(255,255,255,0.1);\n}\n\n.field-group h4 {\n    margin-top: 0;\n    margin-bottom: 10px;\n    font-size: 15px;\n    color: var(--primary-color);\n    border-bottom: 1px solid rgba(255,255,255,0.1);\n    padding-bottom: 5px;\n}\n\n/* Checkbox label styles */\n.checkbox-label {\n    display: flex;\n    align-items: center;\n    margin-bottom: 8px;\n    color: var(--text-color);\n    cursor: pointer;\n    font-size: 14px;\n    transition: all 0.2s ease;\n}\n\n.checkbox-label:hover {\n    color: var(--primary-color);\n}\n\n.checkbox-label input[type=\"checkbox\"] {\n    margin-right: 8px;\n    cursor: pointer;\n    position: relative;\n    width: 16px;\n    height: 16px;\n    -webkit-appearance: none;\n    -moz-appearance: none;\n    appearance: none;\n    border: 2px solid var(--border-color);\n    border-radius: 3px;\n    background: var(--card-bg);\n    transition: all 0.2s ease;\n}\n\n.checkbox-label input[type=\"checkbox\"]:checked {\n    background-color: var(--primary-color);\n    border-color: var(--primary-color);\n}\n\n.checkbox-label input[type=\"checkbox\"]:checked::before {\n    content: '✓';\n    position: absolute;\n    top: 50%;\n    left: 50%;\n    transform: translate(-50%, -50%);\n    font-size: 10px;\n    color: white;\n}\n\n.checkbox-label input[type=\"checkbox\"]:hover {\n    border-color: var(--primary-color);\n    box-shadow: 0 0 5px rgba(255, 82, 82, 0.5);\n}\n\n/* Checkbox grid layout */\n.checkbox-grid {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    grid-gap: 10px;\n    margin-bottom: 10px;\n}\n\n@media (max-width: 768px) {\n    .checkbox-grid {\n        grid-template-columns: repeat(2, 1fr);\n    }\n}\n\n@media (max-width: 480px) {\n    .checkbox-grid {\n        grid-template-columns: 1fr;\n    }\n}\n\n/* Blurred Content Styles */\n.blurred-content {\n    position: relative;\n    display: inline-block;\n    color: var(--text-color);\n    font-family: var(--font-family);\n    letter-spacing: 0.5px;\n    user-select: none;\n    cursor: not-allowed;\n    border-radius: 4px;\n    padding: 3px 6px;\n    background: rgba(0, 0, 0, 0.2);\n    border: 1px solid rgba(255, 255, 255, 0.1);\n    overflow: hidden;\n    pointer-events: none; /* Prevents hovering and clicking */\n}\n\n.blurred-content::before {\n    content: '';\n    position: absolute;\n    left: 0;\n    top: 0;\n    right: 0;\n    bottom: 0;\n    background: rgba(0, 0, 0, 0.2);\n    z-index: 1;\n    /* Removed blur effect */\n}\n\n.blurred-content::after {\n    content: '🔒';\n    position: absolute;\n    right: 3px;\n    top: 50%;\n    transform: translateY(-50%);\n    font-size: 10px;\n    color: var(--primary-color);\n    z-index: 2;\n}\n\n.table-container td:has(.blurred-content) {\n    position: relative;\n    background-color: rgba(0, 0, 0, 0.1); /* Subtle different background */\n    pointer-events: none; /* Prevents selection and clicking */\n}\n\n/* Extra protection: ensures data can't be extracted through inspector */\n.blurred-content[data-scrambled]::before {\n    content: attr(data-scrambled);\n    position: absolute;\n    opacity: 0;\n    clip: rect(0, 0, 0, 0);\n    width: 1px;\n    height: 1px;\n    overflow: hidden;\n    white-space: nowrap;\n    user-select: none;\n    pointer-events: none;\n}\n\n/* Fix toast buttons that shouldn't have the shine effect */\n.toast-details-btn, \n.toast-close-btn {\n    background: none;\n    border: none;\n    box-shadow: none;\n    overflow: initial;\n}\n\n.toast-details-btn:before,\n.toast-close-btn:before {\n    display: none;\n}\n\n.toast-details-btn:hover,\n.toast-close-btn:hover {\n    transform: none;\n    box-shadow: none;\n}\n\n/* Fix modal close button to prevent shine effect issues */\n.modal-close {\n    overflow: initial;\n}\n\n.modal-close:before {\n    display: none;\n}\n\n/* Fix .video-close button */\n.video-close {\n    overflow: initial;\n}\n\n.video-close:before {\n    display: none;\n}\n\n/* Fix other specialty buttons that need modifications */\n.status-dot {\n    overflow: initial;\n}\n\n.status-dot:before {\n    display: none;\n}\n\n/* Ensure pagination control buttons work correctly with shine effect */\n.pagination-controls button {\n    justify-content: center;\n}\n\n/* Upload CSV Button Styles */\n.upload-btn {\n    flex-shrink: 0;\n    margin-left: 10px;\n    margin-top: 0;\n    height: auto;\n    align-self: stretch;\n    padding: 0 15px;\n    background-color: var(--dark-grey);\n    color: var(--text-color);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    box-shadow: var(--box-shadow);\n    transition: all 0.3s ease;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    position: relative;\n    overflow: hidden;\n}\n\n/* Custom tooltip for upload button */\n.upload-btn[title]::after {\n    content: attr(title);\n    position: absolute;\n    bottom: -40px;\n    left: 50%;\n    transform: translateX(-50%);\n    white-space: nowrap;\n    background-color: var(--card-bg);\n    color: var(--text-color);\n    padding: 8px 12px;\n    border-radius: var(--border-radius);\n    font-size: 12px;\n    font-weight: bold;\n    box-shadow: var(--box-shadow);\n    border: 2px solid var(--border-color);\n    z-index: 1000;\n    opacity: 0;\n    visibility: hidden;\n    transition: opacity 0.1s ease, visibility 0.1s ease;\n    pointer-events: none;\n}\n\n.upload-btn[title]:hover::after {\n    opacity: 1;\n    visibility: visible;\n    transition-delay: 0.1s;\n}\n\n.upload-btn:hover {\n    background-color: var(--primary-color);\n    transform: translateY(-2px);\n    box-shadow: var(--hover-box-shadow);\n}\n\n\n\n.upload-btn:before {\n    content: '';\n    position: absolute;\n    top: 0;\n    left: -100%;\n    width: 100%;\n    height: 100%;\n    background: linear-gradient(\n        to right,\n        transparent 0%,\n        rgba(255, 255, 255, 0.2) 50%,\n        transparent 100%\n    );\n    transition: all 0.8s ease;\n    z-index: 1;\n}\n\n.upload-btn:hover:before {\n    left: 100%;\n}\n\n.upload-btn i {\n    font-size: 18px;\n    position: relative;\n    z-index: 2;\n}\n\n/* Stop button styles */\n\n/* Upgrade tabs styles */\n.upgrade-tabs {\n    display: flex;\n    margin-bottom: 20px;\n    border-radius: var(--border-radius);\n    overflow: hidden;\n    border: 2px solid var(--border-color);\n    background: var(--card-bg);\n}\n\n.upgrade-tab {\n    flex: 1;\n    padding: 12px 20px;\n    background: var(--card-bg);\n    color: var(--secondary-text);\n    border: none;\n    cursor: pointer;\n    transition: all 0.3s ease;\n    font-family: var(--font-family);\n    font-weight: bold;\n    position: relative;\n    overflow: hidden;\n}\n\n.upgrade-tab:not(:last-child) {\n    border-right: 2px solid var(--border-color);\n}\n\n.upgrade-tab.active {\n    background: var(--primary-color);\n    color: var(--text-color);\n}\n\n.upgrade-tab:hover {\n    background: var(--primary-color);\n    color: var(--text-color);\n    transform: translateY(-1px);\n}\n\n.upgrade-tab:before {\n    content: '';\n    position: absolute;\n    top: 0;\n    left: -100%;\n    width: 100%;\n    height: 100%;\n    background: linear-gradient(\n        to right,\n        transparent 0%,\n        rgba(255, 255, 255, 0.2) 50%,\n        transparent 100%\n    );\n    transition: all 0.8s ease;\n    z-index: 1;\n}\n\n.upgrade-tab:hover:before {\n    left: 100%;\n}\n\n.upgrade-tab > * {\n    position: relative;\n    z-index: 2;\n}\n\n/* Monthly limit packages container */\n#monthly-limit-packages-container {\n    display: none;\n}\n\n#monthly-limit-packages-container.active {\n    display: block;\n}\n\n/* Credit info footer for monthly limits */\n.credit-info-footer.monthly-limit {\n    display: none;\n}\n\n.credit-info-footer.monthly-limit.active {\n    display: block;\n}\n\n/* Monthly limit packages styling */\n.monthly-limit-packages-row {\n    display: flex;\n    gap: 15px;\n    margin-bottom: 15px;\n    justify-content: center;\n}\n\n.monthly-limit-package {\n    background: var(--card-bg);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    padding: 20px;\n    text-align: center;\n    min-width: 140px;\n    transition: all 0.3s ease;\n    cursor: pointer;\n    box-shadow: var(--box-shadow);\n}\n\n.monthly-limit-package:hover {\n    border-color: var(--primary-color);\n    transform: translateY(-2px);\n    box-shadow: var(--hover-box-shadow);\n}\n\n.monthly-limit-package .package-limit {\n    font-size: 16px;\n    font-weight: bold;\n    color: var(--text-color);\n    margin-bottom: 8px;\n}\n\n.monthly-limit-package .package-price {\n    font-size: 24px;\n    font-weight: bold;\n    color: var(--primary-color);\n    margin-bottom: 8px;\n}\n\n.monthly-limit-package .package-description {\n    font-size: 12px;\n    color: var(--secondary-text);\n    margin-bottom: 15px;\n}\n\n.select-monthly-limit-btn {\n    background: var(--primary-color);\n    color: var(--text-color);\n    border: 2px solid var(--border-color);\n    padding: 8px 16px;\n    border-radius: var(--border-radius);\n    cursor: pointer;\n    font-size: 14px;\n    font-weight: 500;\n    transition: all 0.3s ease;\n    width: 100%;\n    box-shadow: var(--box-shadow);\n    font-family: var(--font-family);\n    position: relative;\n    overflow: hidden;\n}\n\n.select-monthly-limit-btn:before {\n    content: '';\n    position: absolute;\n    top: 0;\n    left: -100%;\n    width: 100%;\n    height: 100%;\n    background: linear-gradient(\n        to right,\n        transparent 0%,\n        rgba(255, 255, 255, 0.2) 50%,\n        transparent 100%\n    );\n    transition: all 0.8s ease;\n    z-index: 1;\n}\n\n.select-monthly-limit-btn:hover:before {\n    left: 100%;\n}\n\n.select-monthly-limit-btn:hover {\n    transform: translateY(-2px);\n    box-shadow: var(--hover-box-shadow);\n    opacity: 0.9;\n}\n\n.select-monthly-limit-btn > * {\n    position: relative;\n    z-index: 2;\n}\n\n/* Upgrade Modal Styles */\n.upgrade-options,\n.upgrade-options-container {\n    display: flex;\n    gap: 16px;\n    margin-top: 20px;\n    justify-content: center;\n    align-items: stretch;\n    flex-wrap: nowrap;\n}\n\n.upgrade-option {\n    background: var(--card-bg);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    padding: 25px;\n    text-align: center;\n    transition: all 0.3s ease;\n    cursor: pointer;\n    box-shadow: var(--box-shadow);\n    position: relative;\n    overflow: hidden;\n    flex: 0 1 300px;\n    min-width: 280px;\n    max-width: 460px;\n}\n\n.upgrade-option:hover {\n    border-color: var(--primary-color);\n    transform: translateY(-3px);\n    box-shadow: var(--hover-box-shadow);\n}\n\n.upgrade-option.recommended {\n    border-color: var(--primary-color);\n    background: linear-gradient(135deg, var(--card-bg) 0%, rgba(255, 71, 71, 0.1) 100%);\n}\n\n.upgrade-option.recommended::before {\n    content: 'RECOMMENDED';\n    position: absolute;\n    top: 10px;\n    right: -30px;\n    background: var(--primary-color);\n    color: var(--text-color);\n    padding: 5px 40px;\n    font-size: 12px;\n    font-weight: bold;\n    transform: rotate(45deg);\n    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);\n}\n\n.upgrade-plan-name {\n    font-size: 24px;\n    font-weight: bold;\n    color: var(--text-color);\n    margin-bottom: 10px;\n}\n\n/* Legacy plan price (kept for compatibility) */\n.upgrade-plan-price {\n    font-size: 32px;\n    font-weight: bold;\n    color: var(--primary-color);\n    margin-bottom: 5px;\n}\n\n/* Legacy plan savings (kept for compatibility) */\n.upgrade-plan-savings {\n    font-size: 14px;\n    color: var(--secondary-color);\n    margin-bottom: 15px;\n    font-weight: bold;\n}\n\n/* New pricing block used by dynamic upgrade options */\n.upgrade-pricing {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 6px;\n    margin-bottom: 15px;\n}\n\n.upgrade-original-price {\n    font-size: 13px;\n    color: var(--secondary-text);\n    text-decoration: line-through;\n    opacity: 0.85;\n}\n\n.upgrade-price {\n    font-size: 20px;\n    font-weight: bold;\n    color: var(--primary-color);\n}\n\n.upgrade-savings {\n    font-size: 12px;\n    color: var(--secondary-color);\n    font-weight: bold;\n}\n\n.upgrade-plan-btn {\n    background: var(--primary-color);\n    color: var(--text-color);\n    border: 2px solid var(--border-color);\n    padding: 12px 24px;\n    border-radius: var(--border-radius);\n    cursor: pointer;\n    font-size: 16px;\n    font-weight: bold;\n    transition: all 0.3s ease;\n    width: 100%;\n    box-shadow: var(--box-shadow);\n    font-family: var(--font-family);\n    position: relative;\n    overflow: hidden;\n    margin-top: 15px;\n}\n\n.upgrade-plan-btn:before {\n    content: '';\n    position: absolute;\n    top: 0;\n    left: -100%;\n    width: 100%;\n    height: 100%;\n    background: linear-gradient(\n        to right,\n        transparent 0%,\n        rgba(255, 255, 255, 0.2) 50%,\n        transparent 100%\n    );\n    transition: all 0.8s ease;\n    z-index: 1;\n}\n\n.upgrade-plan-btn:hover:before {\n    left: 100%;\n}\n\n.upgrade-plan-btn:hover {\n    transform: translateY(-2px);\n    box-shadow: var(--hover-box-shadow);\n    opacity: 0.9;\n}\n\n.upgrade-plan-btn:disabled {\n    background: var(--secondary-text);\n    cursor: not-allowed;\n    opacity: 0.6;\n}\n\n.upgrade-plan-btn:disabled:hover {\n    transform: none;\n    box-shadow: var(--box-shadow);\n}\n\n.upgrade-plan-btn > * {\n    position: relative;\n    z-index: 2;\n}\n\n.upgrade-loading {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    padding: 40px;\n    color: var(--text-color);\n    font-size: 16px;\n}\n\n.upgrade-error {\n    background: rgba(255, 71, 71, 0.1);\n    border: 2px solid var(--primary-color);\n    border-radius: var(--border-radius);\n    padding: 20px;\n    margin-top: 20px;\n    text-align: center;\n    color: var(--text-color);\n}\n\n@media (max-width: 768px) {\n    .upgrade-options,\n    .upgrade-options-container {\n        flex-wrap: wrap;\n    }\n    \n    .upgrade-option {\n        padding: 20px;\n        flex: 1 1 100%;\n        max-width: none;\n    }\n    \n    .upgrade-plan-name {\n        font-size: 20px;\n    }\n    \n    .upgrade-plan-price,\n    .upgrade-price {\n        font-size: 28px;\n    }\n}\n\n/* History Modal Styles */\n.modal-content.history-modal {\n    max-width: 1200px;\n    width: 95%;\n}\n\n.history-info-text {\n    text-align: center;\n    color: var(--secondary-text);\n    margin-bottom: 20px;\n    font-size: 14px;\n}\n\n.history-filter-controls {\n    display: flex;\n    align-items: center;\n    gap: 15px;\n    margin-bottom: 20px;\n    padding: 15px;\n    background: var(--card-bg);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    flex-wrap: wrap;\n}\n\n.filter-group {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n}\n\n.filter-group label {\n    font-size: 14px;\n    color: var(--text-color);\n    font-weight: 500;\n}\n\n.history-date-input {\n    padding: 8px 12px;\n    border: 1px solid var(--border-color);\n    border-radius: var(--border-radius);\n    background: var(--input-bg);\n    color: var(--text-color);\n    font-size: 14px;\n    outline: none;\n    transition: border-color 0.2s ease;\n}\n\n.history-date-input:focus {\n    border-color: var(--primary-color);\n}\n\n.history-note-search {\n    padding: 8px 12px;\n    border: 1px solid var(--border-color);\n    border-radius: var(--border-radius);\n    background: var(--input-bg);\n    color: var(--text-color);\n    font-size: 14px;\n    outline: none;\n    transition: border-color 0.2s ease;\n    width: 250px;\n}\n\n.history-note-search:focus {\n    border-color: var(--primary-color);\n}\n\n.history-note-search::placeholder {\n    color: var(--secondary-text);\n    opacity: 0.7;\n}\n\n.history-search-input {\n    padding: 8px 12px;\n    border: 1px solid var(--border-color);\n    border-radius: var(--border-radius);\n    background: var(--input-bg);\n    color: var(--text-color);\n    font-size: 14px;\n    outline: none;\n    transition: border-color 0.2s ease;\n    width: 250px;\n}\n\n.history-search-input:focus {\n    border-color: var(--primary-color);\n}\n\n.history-search-input::placeholder {\n    color: var(--secondary-text);\n    opacity: 0.7;\n}\n\n#apply-history-filter,\n#clear-history-filter,\n#clear-cloud-history,\n#delete-all-history,\n#clear-all-sheets {\n    padding: 8px 16px;\n    font-size: 14px;\n}\n\n.filter-buttons {\n    display: flex;\n    gap: 8px;\n    margin-left: auto;\n    align-items: center;\n}\n\n.history-list-container {\n    margin: 20px 0;\n}\n\n.history-loading {\n    text-align: center;\n    padding: 40px;\n    color: var(--text-color);\n    font-size: 16px;\n}\n\n.history-list {\n    max-height: 340px;\n    overflow-y: auto;\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    background: var(--card-bg);\n}\n\n.history-list-empty {\n    text-align: center;\n    padding: 60px 20px;\n    color: var(--secondary-text);\n}\n\n.history-list-empty i {\n    font-size: 48px;\n    color: var(--secondary-text);\n    margin-bottom: 20px;\n    opacity: 0.5;\n}\n\n.history-list-empty p {\n    margin: 10px 0;\n    font-size: 16px;\n}\n\n.empty-history-hint {\n    font-size: 14px;\n    color: var(--secondary-text);\n    opacity: 0.8;\n}\n\n.history-entry {\n    padding: 12px 15px;\n    border-bottom: 1px solid var(--border-color);\n    transition: background-color 0.2s ease;\n    cursor: pointer;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    gap: 15px;\n}\n\n.history-entry:hover {\n    background: rgba(255, 71, 71, 0.05);\n}\n\n.history-entry:last-child {\n    border-bottom: none;\n}\n\n.history-entry-main {\n    display: flex;\n    align-items: center;\n    gap: 20px;\n    flex: 1;\n}\n\n.history-entry-date {\n    color: var(--secondary-text);\n    font-size: 14px;\n    min-width: 120px;\n}\n\n.history-entry-inline-sync-slot {\n    display: flex;\n    align-items: center;\n}\n\n.history-entry-stats {\n    display: flex;\n    align-items: center;\n    gap: 15px;\n    flex: 1;\n}\n\n.history-entry-detail {\n    display: flex;\n    align-items: center;\n    gap: 5px;\n    font-size: 14px;\n    color: var(--secondary-text);\n}\n\n.history-entry-detail i {\n    color: var(--primary-color);\n    font-size: 12px;\n}\n\n.history-entry-note {\n    flex: 1;\n    margin: 0 15px;\n}\n\n.note-display {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    padding: 6px 10px;\n    border-radius: var(--border-radius);\n    background: rgba(255, 255, 255, 0.05);\n    border: 1px solid transparent;\n    cursor: pointer;\n    transition: all 0.2s ease;\n    min-height: 32px;\n}\n\n.note-display:hover {\n    background: rgba(255, 255, 255, 0.1);\n    border-color: var(--primary-color);\n}\n\n.note-display.empty-note {\n    opacity: 0.6;\n    font-style: italic;\n}\n\n.note-display i {\n    color: var(--primary-color);\n    font-size: 14px;\n    flex-shrink: 0;\n}\n\n.note-text {\n    flex: 1;\n    font-size: 14px;\n    color: var(--text-color);\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n\n.note-edit {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    padding: 4px;\n    background: rgba(255, 255, 255, 0.05);\n    border-radius: var(--border-radius);\n    border: 1px solid var(--primary-color);\n}\n\n.note-input {\n    flex: 1;\n    background: transparent;\n    border: none;\n    color: var(--text-color);\n    font-size: 14px;\n    padding: 4px 8px;\n    outline: none;\n    min-width: 0;\n}\n\n.note-input::placeholder {\n    color: var(--secondary-text);\n    opacity: 0.7;\n}\n\n.note-edit-buttons {\n    display: flex;\n    gap: 4px;\n}\n\n.note-save-btn,\n.note-cancel-btn {\n    width: 24px;\n    height: 24px;\n    border: none;\n    border-radius: 4px;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 12px;\n    transition: all 0.2s ease;\n    padding: 0;\n}\n\n.note-save-btn {\n    background: var(--success-color, #27ae60);\n    color: white;\n}\n\n.note-save-btn:hover {\n    background: #229954;\n    transform: scale(1.1);\n}\n\n.note-cancel-btn {\n    background: var(--error-color, #e74c3c);\n    color: white;\n}\n\n.note-cancel-btn:hover {\n    background: #c0392b;\n    transform: scale(1.1);\n}\n\n.history-entry-actions {\n    display: flex;\n    gap: 8px;\n    align-items: center;\n    flex-wrap: wrap;\n    flex-shrink: 0;\n}\n\n.history-action-btn {\n    padding: 6px 10px;\n    border: 1px solid var(--border-color);\n    border-radius: var(--border-radius);\n    font-size: 11px;\n    cursor: pointer;\n    transition: all 0.2s ease;\n    display: flex;\n    align-items: center;\n    gap: 4px;\n    min-width: 60px;\n    justify-content: center;\n    background: var(--primary-color);\n    color: var(--text-color);\n}\n\n.history-action-btn:hover {\n    background: #c0392b;\n    transform: translateY(-1px);\n}\n\n.history-modal-actions {\n    display: flex;\n    justify-content: center;\n    gap: 15px;\n    margin-top: 20px;\n    padding-top: 20px;\n    border-top: 1px solid var(--border-color);\n}\n\n/* History Session View Modal Styles */\n.modal-content.history-session-modal {\n    max-width: 1200px;\n    width: 95%;\n}\n\n.history-session-info-text {\n    text-align: center;\n    color: var(--secondary-text);\n    margin-bottom: 20px;\n    font-size: 14px;\n}\n\n.history-session-controls {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    margin-bottom: 20px;\n    padding: 15px;\n    background: var(--card-bg);\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    flex-wrap: wrap;\n    gap: 15px;\n}\n\n.session-info {\n    display: flex;\n    align-items: center;\n    gap: 20px;\n    flex-wrap: wrap;\n}\n\n#session-date-info,\n#session-stats-info {\n    font-size: 14px;\n    color: var(--text-color);\n}\n\n#session-stats-info {\n    font-weight: 500;\n}\n\n.session-pagination-info {\n    font-size: 14px;\n    color: var(--secondary-text);\n}\n\n.session-export-buttons {\n    display: flex;\n    gap: 10px;\n    align-items: center;\n}\n\n.session-export-buttons .settings-button {\n    padding: 8px 16px;\n    font-size: 14px;\n    min-width: auto;\n}\n\n.history-session-table-container {\n    margin: 20px 0;\n}\n\n.history-session-loading {\n    text-align: center;\n    padding: 40px;\n    color: var(--text-color);\n    font-size: 16px;\n}\n\n.history-session-table-container .table-wrapper {\n    max-height: 500px;\n    overflow: auto;\n    border: 2px solid var(--border-color);\n    border-radius: var(--border-radius);\n    background: var(--card-bg);\n}\n\n.history-session-table-container .results-table {\n    width: 100%;\n    border-collapse: collapse;\n    margin: 0;\n}\n\n.history-session-table-container .results-table th {\n    background: var(--header-bg);\n    color: var(--text-color);\n    padding: 8px 6px;\n    text-align: left;\n    font-weight: 500;\n    font-size: 11px;\n    border-bottom: 2px solid var(--border-color);\n    position: sticky;\n    top: 0;\n    z-index: 10;\n    white-space: nowrap;\n    max-width: 150px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n\n.history-session-table-container .results-table td {\n    padding: 6px 6px;\n    border-bottom: 1px solid var(--border-color);\n    font-size: 11px;\n    color: var(--text-color);\n    white-space: nowrap;\n    max-width: 150px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n\n.history-session-table-container .results-table tr:hover {\n    background: rgba(255, 71, 71, 0.05);\n}\n\n.history-session-table-container .results-table .blurred {\n    filter: blur(3px);\n    user-select: none;\n}\n\n.history-session-empty {\n    text-align: center;\n    padding: 60px 20px;\n    color: var(--secondary-text);\n}\n\n.history-session-empty i {\n    font-size: 48px;\n    color: var(--secondary-text);\n    margin-bottom: 20px;\n    opacity: 0.5;\n}\n\n.history-session-empty p {\n    margin: 10px 0;\n    font-size: 16px;\n}\n\n.history-session-pagination {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    gap: 20px;\n    margin: 20px 0;\n}\n\n.history-session-pagination .settings-button {\n    padding: 8px 16px;\n    font-size: 14px;\n}\n\n.history-session-pagination .settings-button:disabled {\n    opacity: 0.5;\n    cursor: not-allowed;\n}\n\n#session-page-info {\n    font-size: 14px;\n    color: var(--text-color);\n    font-weight: 500;\n}\n\n.history-session-actions {\n    display: flex;\n    justify-content: flex-end;\n    gap: 12px;\n    margin-top: 20px;\n    padding-top: 20px;\n    border-top: 1px solid var(--border-color);\n}\n\n.history-session-actions button {\n    min-width: 120px;\n}\n\n@media (max-width: 768px) {\n    .modal-content.history-modal {\n        width: 98%;\n        margin: 10px auto;\n        padding: 15px;\n    }\n    \n    .modal-content.history-session-modal {\n        width: 98%;\n        margin: 10px auto;\n        padding: 15px;\n    }\n    \n    .history-filter-controls {\n        flex-direction: column;\n        align-items: stretch;\n        gap: 10px;\n    }\n    \n    .filter-group {\n        flex-direction: column;\n        align-items: stretch;\n        gap: 5px;\n    }\n    \n    .filter-group label {\n        font-size: 13px;\n    }\n    \n    .history-date-input {\n        width: 100%;\n    }\n    \n    #apply-history-filter,\n    #clear-history-filter,\n    #clear-cloud-history,\n    #delete-all-history,\n    #clear-all-sheets {\n        margin-left: 0;\n        width: 100%;\n    }\n    \n    .filter-buttons {\n        width: 100%;\n        flex-direction: column;\n        gap: 8px;\n    }\n    \n    .history-entry {\n        flex-direction: column;\n        align-items: flex-start;\n        gap: 10px;\n    }\n    \n    .history-entry-main {\n        width: 100%;\n        justify-content: space-between;\n    }\n\n    .history-entry-inline-sync-slot {\n        margin-left: auto;\n    }\n    \n    .history-entry-date {\n        min-width: auto;\n    }\n    \n    .history-entry-actions {\n        width: 100%;\n        justify-content: flex-end;\n    }\n    \n    .history-action-btn {\n        flex: 1;\n    }\n}\n\n\n\n.beta-tag {\n    background: linear-gradient(135deg, #3498db, #2980b9);\n    color: #fff;\n    font-size: 9px;\n    font-weight: bold;\n    padding: 2px 6px;\n    border-radius: 6px;\n    margin-left: 5px;\n    vertical-align: middle;\n    line-height: 1;\n    letter-spacing: 0.5px;\n    text-transform: uppercase;\n}\n\n";
    a0_0x41d6b5 = a0_0x1cb7b0;
  }
};
var a0_0x5f5dff = a0_0x33161c(a0_0x3e62ae);
var a0_0xe207bb = {};
const a0_0x5430b0 = {
  createSettingsUI: () => a0_0xcfed38,
  loadSettings: () => a0_0xe6b0e8,
  saveSettings: () => a0_0x4746eb,
  sendCompletionEmail: () => a0_0x25a535,
  sendFeedbackEmail: () => a0_0x1a4fc1
};
a0_0x30a514(a0_0xe207bb, a0_0x5430b0);
async function a0_0x4746eb(_0x486bfa) {
  try {
    const _0x4413d5 = Object.entries(_0x486bfa).map(([_0x5435e6, _0x23f1b1]) => {
      return saveSetting(_0x5435e6, _0x23f1b1);
    });
    await Promise.all(_0x4413d5);
    return {
      success: true
    };
  } catch (_0x2abdc6) {
    const _0x3ecc7f = {
      success: false,
      error: _0x2abdc6.message
    };
    return _0x3ecc7f;
  }
}
async function a0_0xe6b0e8() {
  try {
    const _0x1def01 = {};
    const _0x313052 = Object.keys(a0_0x1ed25b);
    for (const _0x2f0328 of _0x313052) {
      const _0x343650 = await readSetting(_0x2f0328);
      if (_0x343650 !== null) {
        _0x1def01[_0x2f0328] = _0x343650;
      }
    }
    const _0xe9254c = {
      ...a0_0x1ed25b,
      ..._0x1def01
    };
    return _0xe9254c;
  } catch (_0x41783d) {
    return a0_0x1ed25b;
  }
}
async function a0_0x140a33() {
  try {
    const _0x2e6ff4 = await readSetting("_st");
    return _0x2e6ff4 || null;
  } catch (_0x1a217a) {
    console.error("Error retrieving license token:", _0x1a217a);
    return null;
  }
}
async function a0_0x25a535(_0x372772) {
  try {
    const _0x3e0ef6 = await a0_0xe6b0e8();
    if (!_0x3e0ef6.emailNotificationsEnabled) {
      return {
        success: false,
        message: "Email notifications are not enabled."
      };
    }
    const _0x53b7d6 = await a0_0x140a33(_0x3e0ef6.recipientEmail);
    if (!_0x53b7d6) {
      return {
        success: false,
        message: "Could not generate authentication token. License may be invalid."
      };
    }
    const _0x148aee = _0x3e0ef6.scraperName || "Bolt Scraper";
    const _0x54cf12 = "\n        <div style=\"font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 5px;\">\n            <h2 style=\"color: #333;\">Scraping Job Summary (" + _0x148aee + ")</h2>\n            <p>Your " + _0x148aee + " job has finished.</p>\n            \n            <div style=\"background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin: 15px 0;\">\n                <p><strong>Queries Processed:</strong> " + (_0x372772.keywords || 0) + "</p>\n                <p><strong>Total Leads Processed:</strong> " + (_0x372772.totalLeadsProcessed || 0) + "</p>\n                <p><strong>Unique Leads Added:</strong> " + (_0x372772.uniqueLeadsAdded || 0) + "</p>\n                <p><strong>Leads with Emails:</strong> " + (_0x372772.emailCount || 0) + "</p>\n                <p><strong>Total Time:</strong> " + (_0x372772.time || "00:00") + "</p>\n            </div>\n            \n            <p>You can view the results in the extension. You can also use the Telegram command '/save' to export the results as a CSV file directly to your Telegram chat.</p>\n            \n            <hr style=\"border: none; border-top: 1px solid #eee; margin: 20px 0;\">\n            <p style=\"color: #777; font-size: 12px;\">This is an automated notification from " + _0x148aee + ".</p>\n        </div>\n        ";
    const _0x291f91 = {
      email: _0x3e0ef6.recipientEmail,
      subject: _0x148aee + " - Scraping Job Complete",
      message: _0x54cf12
    };
    const _0x170993 = _0x291f91;
    try {
      const _0x424d7f = {
        "Content-Type": "application/json",
        Authorization: "Bearer " + _0x53b7d6
      };
      const _0x27bfda = await fetch(a0_0x30664a, {
        method: "POST",
        headers: _0x424d7f,
        body: JSON.stringify(_0x170993)
      });
      if (!_0x27bfda.ok) {
        const _0x258f2d = await _0x27bfda.text();
        try {
          const _0x3f7e11 = JSON.parse(_0x258f2d);
          const _0x2d05ab = {
            success: false,
            error: _0x3f7e11.error || _0x3f7e11.message || _0x27bfda.statusText
          };
          return _0x2d05ab;
        } catch (_0x673c7a) {
          const _0x20a6a4 = {
            success: false,
            error: _0x27bfda.status + " " + _0x27bfda.statusText
          };
          return _0x20a6a4;
        }
      }
      const _0x20c285 = await _0x27bfda.json();
      if (_0x20c285.message && _0x20c285.message.includes("success")) {
        return {
          success: true
        };
      } else {
        const _0x2e4ae3 = {
          success: false,
          error: _0x20c285.error || _0x20c285.message || "Unknown error"
        };
        return _0x2e4ae3;
      }
    } catch (_0x49abdc) {
      const _0x56f26f = {
        success: false,
        error: "Connection error: " + _0x49abdc.message
      };
      return _0x56f26f;
    }
  } catch (_0x4d38ff) {
    const _0x355360 = {
      success: false,
      error: _0x4d38ff.message
    };
    return _0x355360;
  }
}
async function a0_0x1a4fc1(_0x34cb0a) {
  try {
    const _0x365837 = await a0_0x140a33();
    if (!_0x365837) {
      return {
        success: false,
        message: "Could not generate authentication token. License may be invalid."
      };
    }
    const _0x16cc81 = {
      email: "support@boltscraper.com",
      subject: "FEEDBACK: " + _0x34cb0a.subject + " [" + _0x34cb0a.type + "]",
      message: _0x34cb0a.message
    };
    const _0x5a21ea = _0x16cc81;
    const _0xaa76f3 = {
      "Content-Type": "application/json",
      Authorization: "Bearer " + _0x365837
    };
    const _0x7af664 = await fetch(a0_0x30664a, {
      method: "POST",
      headers: _0xaa76f3,
      body: JSON.stringify(_0x5a21ea)
    });
    if (!_0x7af664.ok) {
      const _0x47e891 = await _0x7af664.text();
      try {
        const _0x53a309 = JSON.parse(_0x47e891);
        const _0x498c04 = {
          success: false,
          error: _0x53a309.error || _0x53a309.message || _0x7af664.statusText
        };
        return _0x498c04;
      } catch (_0x1aa92e) {
        const _0x38471c = {
          success: false,
          error: _0x7af664.status + " " + _0x7af664.statusText
        };
        return _0x38471c;
      }
    }
    const _0x282bf9 = await _0x7af664.json();
    if (_0x282bf9.message && _0x282bf9.message.includes("success")) {
      return {
        success: true
      };
    } else {
      return {
        success: false,
        error: _0x282bf9.error || _0x282bf9.message || "Unknown error"
      };
    }
  } catch (_0x3c8c58) {
    const _0x577567 = {
      success: false,
      error: _0x3c8c58.message
    };
    return _0x577567;
  }
}
function a0_0xcfed38(_0x1dc189) {
  const _0x5d0b01 = document.getElementById(_0x1dc189);
  if (!_0x5d0b01) {
    return;
  }
  const _0xf8adab = "\n        <div class=\"setting-item\" style=\"border: 1px solid #333; border-radius: 8px; padding: 15px; margin-bottom: 20px; background-color: #2a2a2a;\">\n            <h3><i class=\"fa-solid fa-envelope\"></i> Email Notifications</h3>\n            <div class=\"setting-controls\">\n                <label class=\"switch\">\n                    <input type=\"checkbox\" id=\"email-notifications-toggle\">\n                    <span class=\"slider round\"></span>\n                </label>\n            </div>\n            <p class=\"setting-description\">\n                Receive email notifications when scraping is complete\n            </p>\n            \n            <div class=\"setting-sub-options\" id=\"email-settings-options\" style=\"display: none;\">\n                <div class=\"feedback-field\">\n                    <label for=\"recipient-email\">Send Notifications To:</label>\n                    <input type=\"email\" id=\"recipient-email\" placeholder=\"recipient@example.com\">\n                </div>\n            </div>\n        </div>\n    ";
  _0x5d0b01.innerHTML = _0xf8adab;
  setTimeout(() => {
    a0_0x2cd1b2();
  }, 0);
}
function a0_0x2cd1b2() {
  const _0x57338c = document.getElementById("email-notifications-toggle");
  const _0xd79f65 = document.getElementById("email-settings-options");
  const _0x51898f = document.getElementById("recipient-email");
  if (!_0x57338c || !_0xd79f65) {
    return;
  }
  a0_0xe6b0e8().then(_0x3e75b1 => {
    _0x57338c.checked = _0x3e75b1.emailNotificationsEnabled;
    if (_0x3e75b1.emailNotificationsEnabled) {
      _0xd79f65.style.display = "block";
    }
    if (_0x51898f) {
      _0x51898f.value = _0x3e75b1.recipientEmail || "";
    }
  });
  _0x57338c.addEventListener("change", async () => {
    const _0x5a9ab3 = _0x57338c.checked;
    _0xd79f65.style.display = _0x5a9ab3 ? "block" : "none";
    const _0x5c759d = {
      emailNotificationsEnabled: _0x5a9ab3
    };
    await a0_0x4746eb(_0x5c759d);
  });
  if (_0x51898f) {
    _0x51898f.addEventListener("blur", async () => {
      const _0xf8e21f = {
        recipientEmail: _0x51898f.value
      };
      await a0_0x4746eb(_0xf8e21f);
    });
  }
}
var a0_0x30664a;
var a0_0x1ed25b;
var a0_0xbfbb77 = a0_0x33161c({
  "Bolt's Google Maps Scraper 2.4.2/core/setting.js"() {
    a0_0x1bb0b7();
    a0_0x30664a = "https://boltscraper.com/api/v2/send-email";
    a0_0x1ed25b = {
      scraperName: "",
      autoSaveEnabled: false,
      autoSaveInterval: 100,
      autoDownloadOnComplete: false,
      customFilename: "",
      emailNotificationsEnabled: false,
      recipientEmail: "",
      captchaProvider: "manual",
      captchaApiKey_2captcha: "",
      captchaApiKey_solvecaptcha: "",
      exactCategoryMatchEnabled: false,
      exactCategoryText: ""
    };
  }
});
var a0_0x2406ee = {};
const a0_0x25c097 = {
  disconnectTelegram: () => a0_0x20cfdc,
  getTelegramChatId: () => a0_0x1d9008,
  getTelegramConnectUrl: () => a0_0x487cb7,
  getTelegramUsername: () => a0_0x39e184,
  isTelegramConnected: () => a0_0x50fbef,
  pollForConnection: () => a0_0x5153e1,
  saveTelegramChatId: () => a0_0x485574,
  sendMessageToUser: () => a0_0x2d64cc,
  sendScrapingCompletionNotification: () => a0_0x277e53,
  sendScrapingResultsFile: () => a0_0x4ff192,
  startCommandPolling: () => a0_0x1ac11e,
  stopCommandPolling: () => a0_0x22dfa7
};
a0_0x30a514(a0_0x2406ee, a0_0x25c097);
async function a0_0x53b826() {
  try {
    const _0x1c1a8a = await readSetting("telegramLastUpdateId");
    return _0x1c1a8a || 0;
  } catch (_0x5f170d) {
    return 0;
  }
}
async function a0_0x5da82b(_0x58e1e8) {
  try {
    await saveSetting("telegramLastUpdateId", _0x58e1e8);
  } catch (_0x2b3ada) {}
}
function a0_0x487cb7(_0x135172) {
  if (!_0x135172) {
    return null;
  }
  const _0x2fa0f0 = encodeURIComponent(_0x135172);
  return "https://t.me/" + a0_0x1e7b82 + "?start=" + _0x2fa0f0;
}
async function a0_0x50fbef() {
  try {
    const _0x40af37 = await readSetting("telegramChatId");
    return !!_0x40af37;
  } catch (_0x5f7bfa) {
    return false;
  }
}
async function a0_0x1d9008() {
  try {
    const _0x28376a = await readSetting("telegramChatId");
    return _0x28376a || null;
  } catch (_0x1681a6) {
    return null;
  }
}
async function a0_0x39e184() {
  try {
    const _0x41333c = await readSetting("telegramUsername");
    return _0x41333c || null;
  } catch (_0xbd8247) {
    return null;
  }
}
async function a0_0x485574(_0x317b2a, _0x564bf1 = null) {
  try {
    await saveSetting("telegramChatId", _0x317b2a);
    if (_0x564bf1) {
      await saveSetting("telegramUsername", _0x564bf1);
    }
    return true;
  } catch (_0x5a784c) {
    return false;
  }
}
async function a0_0x20cfdc() {
  try {
    a0_0x22dfa7();
    await a0_0x356630("telegramChatId");
    await a0_0x356630("telegramUsername");
    await a0_0x356630("telegramLastUpdateId");
    return true;
  } catch (_0xa939d4) {
    return false;
  }
}
async function a0_0x5153e1(_0x4dd4e1, _0x2c86c7, _0x51e30b, _0x4b36f7 = 12, _0x5d8bd0 = 5000) {
  const _0x10fa1a = await a0_0x9dffba(0);
  let _0x599b2e = 0;
  let _0x1ebea9 = false;
  if (_0x10fa1a.length > 0) {
    _0x599b2e = _0x10fa1a[_0x10fa1a.length - 1].update_id;
  }
  let _0x36ddaa = 0;
  const _0x486efe = async () => {
    if (_0x1ebea9) {
      return;
    }
    if (_0x36ddaa >= _0x4b36f7) {
      if (_0x51e30b) {
        _0x51e30b();
      }
      return;
    }
    _0x36ddaa++;
    const _0x4403a1 = await a0_0x9dffba(0);
    if (_0x4403a1.length > 0) {
      for (const _0x5fc631 of _0x4403a1) {
        if (_0x5fc631.message && _0x5fc631.message.text && _0x5fc631.message.text.startsWith("/start")) {
          if (_0x5fc631.message.text.includes(_0x4dd4e1)) {
            _0x1ebea9 = true;
            const _0x465c7f = _0x5fc631.message.chat.id;
            const _0x2cd9fa = _0x5fc631.message.from?.username || _0x5fc631.message.chat?.username || ((_0x5fc631.message.from?.first_name || "") + " " + (_0x5fc631.message.from?.last_name || "")).trim();
            await a0_0x485574(_0x465c7f, _0x2cd9fa);
            const _0x44dca0 = await a0_0xe6b0e8();
            const _0x3ee941 = _0x44dca0.scraperName || "Bolt Scraper";
            const _0x19ae41 = "✅ *Connection Successful!*\n\nYour '" + _0x3ee941 + "' instance has been linked to this chat. You will receive notifications here when your scraping jobs complete.\n\nYou can use the following commands in this chat:\n  • /status [\"Instance Name\"] - Get status.\n  • /save [\"Instance Name\"] - Export current data.\n  • /scrape [\"Instance Name\"] keywords - Start scraping the provided keywords (e.g., /scrape restaurants in chicago).\n  • /stop [\"Instance Name\"] - Stop the current scrape.\n  • /clear [\"Instance Name\"] - Clear keywords and results in the specified instance.\n\n*Note:* Replace [\"Instance Name\"] with your scraper's specific name in quotes if you have multiple instances connected. If omitted, commands affect all instances.";
            await a0_0x2d64cc(_0x465c7f, _0x19ae41);
            a0_0x22dfa7();
            if (_0x2c86c7) {
              _0x2c86c7(_0x465c7f, _0x2cd9fa);
            }
            return;
          } else {}
        }
      }
      _0x599b2e = _0x4403a1[_0x4403a1.length - 1].update_id;
    }
    if (!_0x1ebea9) {
      setTimeout(_0x486efe, _0x5d8bd0);
    }
  };
  _0x486efe();
}
async function a0_0xf8292e() {
  try {
    const _0x33a227 = await a0_0xe6b0e8();
    if (_0x33a227 && _0x33a227.scraperName && _0x33a227.scraperName.trim()) {
      return _0x33a227.scraperName.trim();
    }
  } catch (_0x115337) {}
  let _0x1ec860 = await readSetting("telegramInstanceId");
  if (!_0x1ec860) {
    _0x1ec860 = Math.random().toString(36).substring(2, 12);
    await saveSetting("telegramInstanceId", _0x1ec860);
  }
  return _0x1ec860;
}
async function a0_0x1ac11e(_0x58c1d2) {
  const _0x646551 = await a0_0x1d9008();
  if (!_0x646551) {
    return;
  }
  try {
    a0_0x5e1182 = await a0_0x53b826();
  } catch (_0x34364e) {
    a0_0x5e1182 = 0;
  }
  const _0x5e5685 = {
    action: "startTelegramPolling",
    chatId: _0x646551,
    lastUpdateId: a0_0x5e1182
  };
  chrome.runtime.sendMessage(_0x5e5685);
  if (!a0_0x37d129) {
    chrome.runtime.onMessage.addListener((_0x2a09f2, _0x215439, _0x3ed51d) => {
      if (_0x2a09f2.action === "telegramCommands" && _0x2a09f2.commands && _0x2a09f2.commands.length > 0) {
        if (_0x2a09f2.lastUpdateId > a0_0x5e1182) {
          a0_0x5e1182 = _0x2a09f2.lastUpdateId;
          a0_0x5da82b(a0_0x5e1182).catch(_0x4d3201 => {});
        }
        _0x2a09f2.commands.forEach(async _0x453305 => {
          const _0x4e2fcc = 300000;
          const _0x4e7d68 = _0x453305.date * 1000;
          const _0x5bce86 = Date.now() - _0x4e7d68;
          if (_0x5bce86 > _0x4e2fcc) {
            try {
              const _0x508431 = await a0_0x1d9008();
              const _0x58fe74 = await a0_0xf8292e();
              const _0x5f54ab = Math.floor(_0x5bce86 / 60000);
              const _0xcd2534 = Math.floor(_0x5bce86 % 60000 / 1000);
              const _0x136d45 = _0x5f54ab > 0 ? _0x5f54ab + " minute" + (_0x5f54ab > 1 ? "s" : "") : _0xcd2534 + " second" + (_0xcd2534 !== 1 ? "s" : "");
              await a0_0x2d64cc(_0x508431, "Command " + _0x453305.command + " for \"" + _0x58fe74 + "\" ignored because it was sent over " + _0x136d45 + " ago. Please resend if needed.");
            } catch (_0x47b08a) {}
            return;
          }
          if (_0x453305.command === "/status") {
            try {
              await _0x58c1d2("status");
            } catch (_0x31b7d5) {}
          } else if (_0x453305.command === "/save") {
            try {
              await _0x58c1d2("save");
            } catch (_0x3233c3) {}
          } else if (_0x453305.command === "/scrape") {
            try {
              await _0x58c1d2("scrape", _0x453305.keywords);
            } catch (_0x179bcd) {}
          } else if (_0x453305.command === "/stop") {
            try {
              await _0x58c1d2("stop");
            } catch (_0x34633d) {}
          } else if (_0x453305.command === "/clear") {
            try {
              await _0x58c1d2("clear");
            } catch (_0x2731d3) {}
          } else if (_0x453305.command === "/bulkscrape") {
            try {
              await _0x58c1d2("bulkscrape", _0x453305.message);
            } catch (_0x37ec2f) {}
          }
        });
        _0x3ed51d({
          success: true
        });
      }
    });
    a0_0x37d129 = true;
  }
  a0_0x40e43d = 1;
}
function a0_0x22dfa7() {
  if (a0_0x40e43d) {
    chrome.runtime.sendMessage({
      action: "stopTelegramPolling"
    });
    a0_0x40e43d = null;
  }
}
async function a0_0x9dffba(_0x10163c = 0) {
  try {
    return new Promise((_0x26bf27, _0x35401d) => {
      const _0x4aff70 = {
        action: "getTelegramUpdates",
        offset: _0x10163c
      };
      chrome.runtime.sendMessage(_0x4aff70, _0x427350 => {
        if (_0x427350 && _0x427350.success) {
          _0x26bf27(_0x427350.updates || []);
        } else {
          _0x26bf27([]);
        }
      });
    });
  } catch (_0x2a9a50) {
    return [];
  }
}
async function a0_0x277e53(_0x38e2c0) {
  try {
    const _0x435ea7 = await a0_0x1d9008();
    if (!_0x435ea7) {
      return {
        success: false,
        error: "User not connected"
      };
    }
    const _0x198fbb = await a0_0xf8292e();
    let _0x1bde06 = false;
    try {
      const _0x5d176a = await readSetting("isLicensed");
      if (_0x5d176a === true) {
        _0x1bde06 = true;
      } else {
        const _0x1f4a22 = await readSetting("isLicensed");
        _0x1bde06 = _0x1f4a22 === true;
      }
    } catch (_0x2d8c08) {
      _0x1bde06 = false;
    }
    if (!_0x1bde06) {
      return {
        success: false,
        error: "License not active"
      };
    }
    const _0x133a9f = "\nScraping Complete on \"" + _0x198fbb + "\"! 📊\n\nKeywords Processed: " + (_0x38e2c0.keywords || 0) + "\nTotal Leads Processed: " + (_0x38e2c0.totalLeadsProcessed || 0) + "\nUnique Leads Added: " + (_0x38e2c0.uniqueLeads || _0x38e2c0.uniqueLeadsAdded || 0) + "\nEmail Count: " + (_0x38e2c0.emailCount || 0) + "\nDuration: " + (_0x38e2c0.time || "00:00") + "\n\nUse /save to export your data as CSV.\n";
    await a0_0x2d64cc(_0x435ea7, _0x133a9f);
    return {
      success: true
    };
  } catch (_0x4783a4) {
    const _0x5181f3 = {
      success: false,
      error: _0x4783a4.message
    };
    return _0x5181f3;
  }
}
async function a0_0x4ff192(_0x1d8c71) {
  try {
    const _0x48d091 = await a0_0x1d9008();
    if (!_0x48d091) {
      return {
        success: false,
        error: "User not connected"
      };
    }
    let _0x5d1838 = false;
    try {
      const _0x1b2ef8 = await readSetting("isLicensed");
      if (_0x1b2ef8 === true) {
        _0x5d1838 = true;
      } else {
        const _0x1c06f9 = await readSetting("isLicensed");
        _0x5d1838 = _0x1c06f9 === true;
      }
    } catch (_0x249995) {
      _0x5d1838 = false;
    }
    const _0x1db6ec = await a0_0xf8292e();
    if (!_0x5d1838) {
      await a0_0x2d64cc(_0x48d091, "⚠️ *Premium Feature Locked* ⚠️\n\nYour license for \"" + _0x1db6ec + "\" is inactive or expired. Telegram file export is only available with an active license.\n\nPlease activate your license to use Telegram file exports:\n1. Open the extension\n2. Click the Account button\n3. Enter your license key and activate\n\nNeed a license? Visit https://boltscraper.com/");
      return {
        success: false,
        error: "License not active"
      };
    }
    if (!_0x1d8c71 || !Array.isArray(_0x1d8c71) || _0x1d8c71.length === 0) {
      await a0_0x2d64cc(_0x48d091, "❌ No data to export on \"" + _0x1db6ec + "\". Run a scrape first.");
      return {
        success: false,
        error: "No data"
      };
    }
    const _0x4f3bab = await a0_0x489709(_0x1d8c71);
    const _0x1e0857 = new Date().toISOString().split("T")[0];
    const _0x933a32 = "google_maps_scraper_" + _0x1db6ec.replace(/[^\w\d]/g, "_") + "_" + _0x1e0857 + ".csv";
    const _0x49f33d = new Blob([_0x4f3bab]).size;
    if (_0x49f33d > a0_0xb4befe) {
      const _0x20f8a9 = a0_0x30b45f(_0x4f3bab, _0x1d8c71);
      await a0_0x2d64cc(_0x48d091, "📊 Data from \"" + _0x1db6ec + "\" is large (" + Math.round(_0x49f33d / 1024 / 1024) + "MB), sending in " + _0x20f8a9.length + " parts...");
      for (let _0x5907d = 0; _0x5907d < _0x20f8a9.length; _0x5907d++) {
        const _0x272f1e = "google_maps_scraper_" + _0x1db6ec.replace(/[^\w\d-]/g, "_") + "_" + _0x1e0857 + "_part" + (_0x5907d + 1) + "of" + _0x20f8a9.length + ".csv";
        const _0x33ecdb = new File([_0x20f8a9[_0x5907d]], _0x272f1e, {
          type: "text/csv"
        });
        await a0_0x4993d3(_0x48d091, _0x33ecdb, "Part " + (_0x5907d + 1) + " of " + _0x20f8a9.length + " from \"" + _0x1db6ec + "\" (" + _0x1d8c71.length + " leads total)");
      }
      await a0_0x2d64cc(_0x48d091, "✅ Data export from \"" + _0x1db6ec + "\" complete. Sent " + _0x20f8a9.length + " files with " + _0x1d8c71.length + " leads total.");
    } else {
      const _0x153723 = new File([_0x4f3bab], _0x933a32, {
        type: "text/csv"
      });
      await a0_0x4993d3(_0x48d091, _0x153723, "Google Maps data export from \"" + _0x1db6ec + "\" (" + _0x1d8c71.length + " leads)");
    }
    return {
      success: true
    };
  } catch (_0x394bc9) {
    try {
      const _0x56868e = await a0_0x1d9008();
      if (_0x56868e) {
        const _0x3db442 = await a0_0xf8292e();
        await a0_0x2d64cc(_0x56868e, "⚠️ Error exporting data from \"" + _0x3db442 + "\": " + _0x394bc9.message);
      }
    } catch (_0x220eb7) {}
    const _0x2c8356 = {
      success: false,
      error: _0x394bc9.message
    };
    return _0x2c8356;
  }
}
async function a0_0x489709(_0x30c1d2) {
  if (!_0x30c1d2 || !_0x30c1d2.length) {
    return "";
  }
  const _0xd063ce = (await readSetting("isLicensed")) === true;
  const _0x165e0d = ["email1", "email2", "facebook", "instagram", "linkedin", "youtube", "tiktok", "twitter", "yelp", "kgmid", "googleKnowledgeUrl", "google_place_id", "google_feature_id", "google_maps_url", "google_maps_review_url", "latitude", "longitude", "coordinates", "phone_standard_format", "utm_source", "utm_medium", "utm_campaign", "google_tracking_id", "phone_tracking_attribution", "website_tracking_id", "hveid_tracking", "favicon_url", "logo_url", "facebook_pixel_id", "gtm_container_id"];
  let _0x76f3a0 = Object.keys(_0x30c1d2.reduce((_0x34e15e, _0x240083) => {
    Object.keys(_0x240083).forEach(_0x57261a => {
      _0x34e15e[_0x57261a] = true;
    });
    return _0x34e15e;
  }, {}));
  if (!_0xd063ce) {
    _0x76f3a0 = _0x76f3a0.filter(_0x1ff308 => !_0x165e0d.includes(_0x1ff308));
  }
  let _0xa17d75 = _0x76f3a0.map(_0x19026a => "\"" + _0x19026a + "\"").join(",") + "\n";
  _0x30c1d2.forEach(_0x4183d9 => {
    const _0x49271d = _0x76f3a0.map(_0x2e858b => {
      const _0x10bc39 = _0x4183d9[_0x2e858b] === null || _0x4183d9[_0x2e858b] === undefined ? "" : _0x4183d9[_0x2e858b];
      return "\"" + String(_0x10bc39).replace(/"/g, "\"\"") + "\"";
    });
    _0xa17d75 += _0x49271d.join(",") + "\n";
  });
  return _0xa17d75;
}
function a0_0x30b45f(_0x4e0b21, _0x6c028) {
  const _0x2ddb1e = _0x4e0b21.trim().split("\n");
  if (_0x2ddb1e.length <= 1) {
    return [_0x4e0b21];
  }
  const _0x1d271b = _0x2ddb1e[0];
  const _0x434c98 = _0x2ddb1e.slice(1);
  const _0x555773 = [];
  let _0x1c1aa0 = _0x1d271b + "\n";
  let _0x25af2a = new Blob([_0x1c1aa0]).size;
  for (const _0x517e21 of _0x434c98) {
    const _0x19f07e = new Blob([_0x517e21 + "\n"]).size;
    if (_0x25af2a + _0x19f07e > a0_0xb4befe * 0.98) {
      _0x555773.push(_0x1c1aa0);
      _0x1c1aa0 = _0x1d271b + "\n" + _0x517e21 + "\n";
      _0x25af2a = new Blob([_0x1c1aa0]).size;
    } else {
      _0x1c1aa0 += _0x517e21 + "\n";
      _0x25af2a += _0x19f07e;
    }
  }
  if (_0x1c1aa0 !== _0x1d271b + "\n") {
    _0x555773.push(_0x1c1aa0);
  }
  return _0x555773;
}
async function a0_0x4993d3(_0x45e805, _0x5e438b, _0x561a66 = "") {
  const _0x26a6d7 = new FormData();
  _0x26a6d7.append("chat_id", _0x45e805);
  _0x26a6d7.append("document", _0x5e438b);
  if (_0x561a66) {
    _0x26a6d7.append("caption", _0x561a66);
    _0x26a6d7.append("parse_mode", "Markdown");
  }
  const _0x4d35fd = "https://api.telegram.org/bot" + a0_0x3fb0f2 + "/sendDocument";
  try {
    const _0x15a00a = await fetch(_0x4d35fd, {
      method: "POST",
      body: _0x26a6d7
    });
    const _0x240daa = await _0x15a00a.json();
    if (!_0x15a00a.ok) {
      throw new Error("Telegram API error: " + (_0x240daa.description || "Unknown error"));
    }
    return _0x240daa;
  } catch (_0x3bad80) {
    throw _0x3bad80;
  }
}
async function a0_0x2d64cc(_0x385973, _0x49a589) {
  const _0x5c1c64 = "https://api.telegram.org/bot" + a0_0x3fb0f2 + "/sendMessage";
  try {
    const _0x24fd72 = {
      chat_id: _0x385973,
      text: _0x49a589,
      parse_mode: "Markdown"
    };
    const _0x434456 = await fetch(_0x5c1c64, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(_0x24fd72)
    });
    const _0x4ac997 = await _0x434456.json();
    if (!_0x434456.ok) {
      if (_0x4ac997.error_code === 403 && _0x4ac997.description.includes("blocked")) {
        await a0_0x20cfdc();
      }
      throw new Error("Telegram API error: " + (_0x4ac997.description || "Unknown error"));
    }
    return _0x4ac997;
  } catch (_0x38ba8b) {
    throw _0x38ba8b;
  }
}
var a0_0x3fb0f2;
var a0_0x1e7b82;
var a0_0xb4befe;
var a0_0x40e43d;
var a0_0x5e1182;
var a0_0x37d129;
var a0_0xd7d1c2 = a0_0x33161c({
  "Bolt's Google Maps Scraper 2.4.2/core/tel.js"() {
    a0_0xbfbb77();
    a0_0x1bb0b7();
    a0_0x3fb0f2 = "7876748805:AAGER9Fc8ZLoKrUxEB_PfCLrhOCuV18WUhc";
    a0_0x1e7b82 = "boltNotifierbot";
    a0_0xb4befe = 52428800;
    a0_0x40e43d = null;
    a0_0x5e1182 = 0;
    a0_0x37d129 = false;
  }
});
async function a0_0x2cbc0a() {
  try {
    if (a0_0x495abb) {
      return true;
    }
    if (chrome.power && chrome.power.requestKeepAwake) {
      chrome.power.requestKeepAwake("display");
      a0_0x495abb = true;
      return true;
    } else {
      console.error("[awake.js] Chrome power API not available");
      return false;
    }
  } catch (_0x556e47) {
    console.error("[awake.js] Error activating wake lock:", _0x556e47);
    return false;
  }
}
async function a0_0x25b0b0() {
  try {
    if (!a0_0x495abb) {
      return;
    }
    if (chrome.power && chrome.power.releaseKeepAwake) {
      chrome.power.releaseKeepAwake();
      a0_0x495abb = false;
    }
  } catch (_0x278e7a) {
    console.error("[awake.js] Error releasing wake lock:", _0x278e7a);
  }
}
var a0_0x495abb;
const a0_0x5d2f8b = {
  "Bolt's Google Maps Scraper 2.4.2/core/awake.js": function () {
    a0_0x495abb = false;
  }
};
var a0_0xcee065 = a0_0x33161c(a0_0x5d2f8b);
var a0_0x1fe973 = {};
const a0_0x51aa56 = {
  deleteCloudSession: () => a0_0xc405e8,
  downloadSession: () => a0_0x7c969,
  findCloudSession: () => a0_0x12f473,
  getHistoryFolderId: () => a0_0x450e4f,
  listCloudSessions: () => a0_0x1db974,
  uploadAsSpreadsheet: () => a0_0x84a9e1,
  uploadSession: () => a0_0x48ef5d
};
a0_0x30a514(a0_0x1fe973, a0_0x51aa56);
async function a0_0x5da725(_0x116f70, _0x2bf7a2 = {}, _0x5cecff = false) {
  let _0x388fd2 = await a0_0x478b6f(false).catch(() => null);
  if (!_0x388fd2) {
    if (!_0x5cecff) {
      throw new Error("No valid token — user needs to re-authenticate in Settings");
    }
    _0x388fd2 = await a0_0x478b6f(true);
  }
  const _0x192124 = async _0x34f182 => {
    const _0x1e2b3b = {
      Authorization: "Bearer " + _0x34f182,
      ...(_0x2bf7a2.headers || {})
    };
    const _0x25e1bf = _0x1e2b3b;
    const _0x2d9a26 = {
      ..._0x2bf7a2
    };
    _0x2d9a26.headers = _0x25e1bf;
    return fetch(_0x116f70, _0x2d9a26);
  };
  let _0x40c260 = await _0x192124(_0x388fd2);
  if (_0x40c260.status === 401) {
    const {
      removeCachedToken: _0x17a71d
    } = await Promise.resolve().then(() => {
      a0_0x362cce();
      return a0_0x1d59cf;
    });
    await _0x17a71d(_0x388fd2);
    _0x388fd2 = await a0_0x478b6f(false).catch(() => null);
    if (_0x388fd2) {
      _0x40c260 = await _0x192124(_0x388fd2);
    } else if (_0x5cecff) {
      _0x388fd2 = await a0_0x478b6f(true);
      _0x40c260 = await _0x192124(_0x388fd2);
    } else {
      throw new Error("Token expired — user needs to re-authenticate in Settings");
    }
  }
  if (_0x40c260.status === 403) {
    const _0x33480f = await _0x40c260.clone().text().catch(() => "");
    const _0x51bf43 = /insufficientPermissions|ACCESS_TOKEN_SCOPE_INSUFFICIENT|insufficient authentication scopes/i.test(_0x33480f);
    if (_0x51bf43) {
      if (!_0x5cecff) {
        throw new Error("Google Drive permission is missing. Reconnect Google in Settings and allow Drive access.");
      }
      await a0_0x2a85af();
      const _0x138fd2 = (await a0_0x478b6f(false).catch(() => null)) || (await a0_0x478b6f(true));
      _0x40c260 = await _0x192124(_0x138fd2);
      if (_0x40c260.status === 403) {
        throw new Error("Google Drive permission is missing. Please reconnect Google in Settings and allow Drive access.");
      }
    }
  }
  return _0x40c260;
}
async function a0_0x3fe37e(_0x2f5231, _0x28109c = null, _0x4391c1 = false) {
  let _0x4518d5 = "name='" + _0x2f5231 + "' and mimeType='application/vnd.google-apps.folder' and trashed=false";
  if (_0x28109c) {
    _0x4518d5 += " and '" + _0x28109c + "' in parents";
  } else {
    _0x4518d5 += " and 'root' in parents";
  }
  const _0x3cf788 = a0_0x23b6f2 + "?q=" + encodeURIComponent(_0x4518d5) + "&fields=files(id,name)&spaces=drive";
  const _0x59159b = await a0_0x5da725(_0x3cf788, {}, _0x4391c1);
  if (!_0x59159b.ok) {
    return null;
  }
  const _0x3c6ecb = await _0x59159b.json();
  if (_0x3c6ecb.files && _0x3c6ecb.files.length > 0) {
    return _0x3c6ecb.files[0].id;
  } else {
    return null;
  }
}
async function a0_0x1a64b6(_0x4a257f, _0x2748a9 = null, _0x505ee1 = false) {
  const _0x47f70b = {
    name: _0x4a257f,
    mimeType: "application/vnd.google-apps.folder"
  };
  const _0x47885f = _0x47f70b;
  if (_0x2748a9) {
    _0x47885f.parents = [_0x2748a9];
  }
  const _0x1be420 = await a0_0x5da725(a0_0x23b6f2, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(_0x47885f)
  }, _0x505ee1);
  if (!_0x1be420.ok) {
    const _0x53cf16 = await _0x1be420.text();
    throw new Error("Failed to create folder: " + _0x1be420.status + " - " + _0x53cf16);
  }
  const _0x2d229d = await _0x1be420.json();
  return _0x2d229d.id;
}
async function a0_0x450e4f(_0x131b58 = false) {
  const _0x232446 = await readSetting("driveHistoryFolderId");
  if (_0x232446) {
    const _0x52efc9 = a0_0x23b6f2 + "/" + _0x232446 + "?fields=id,trashed";
    try {
      const _0x55d145 = await a0_0x5da725(_0x52efc9, {}, _0x131b58);
      if (_0x55d145.ok) {
        const _0x48e1ea = await _0x55d145.json();
        if (!_0x48e1ea.trashed) {
          return _0x232446;
        }
      }
    } catch (_0xe80078) {}
  }
  let _0x49c0fd = await a0_0x3fe37e(a0_0x5d0043, null, _0x131b58);
  if (!_0x49c0fd) {
    _0x49c0fd = await a0_0x1a64b6(a0_0x5d0043, null, _0x131b58);
  }
  let _0x9c1c6e = await a0_0x3fe37e(a0_0xa28326, _0x49c0fd, _0x131b58);
  if (!_0x9c1c6e) {
    _0x9c1c6e = await a0_0x1a64b6(a0_0xa28326, _0x49c0fd, _0x131b58);
  }
  let _0x620f9d = await a0_0x3fe37e(a0_0x147205, _0x9c1c6e, _0x131b58);
  if (!_0x620f9d) {
    _0x620f9d = await a0_0x1a64b6(a0_0x147205, _0x9c1c6e, _0x131b58);
  }
  await saveSetting("driveHistoryFolderId", _0x620f9d);
  return _0x620f9d;
}
function a0_0x174b30(_0x225493, _0x23a025, _0x2c4fbc, _0x49213d, _0x2a843d = "") {
  const _0x2f9d4b = new Date(_0x23a025).toLocaleString();
  let _0x228ffd = _0x2a843d ? _0x2a843d.replace(/[^a-zA-Z0-9 -]/g, "").trim().substring(0, 50) : "";
  const _0x1cb906 = _0x228ffd ? _0x228ffd + " (" + _0x225493 + ")" : "Session (" + _0x225493 + ")";
  return _0x1cb906 + " - " + _0x2c4fbc + " keywords - " + _0x49213d + " leads - " + _0x2f9d4b;
}
function a0_0x2d7423(_0x134547) {
  if (!_0x134547.appProperties || _0x134547.appProperties.scraper !== "bolt-google-maps") {
    return null;
  }
  const {
    sessionUUID: _0x29be5e,
    localId: _0x219479,
    timestamp: _0xc46671,
    keywordCount: _0x1beb6b,
    leadCount: _0x4866ed,
    note: _0x107c97,
    format: _0x5aabba
  } = _0x134547.appProperties;
  return {
    driveFileId: _0x134547.id,
    id: parseInt(_0x219479) || _0x29be5e,
    uuid: _0x29be5e,
    name: _0x134547.name,
    modifiedTime: _0x134547.modifiedTime,
    size: parseInt(_0x134547.size || 0),
    source: "cloud",
    isSpreadsheet: _0x134547.mimeType === "application/vnd.google-apps.spreadsheet",
    leadsCount: parseInt(_0x4866ed || 0),
    keywordCount: parseInt(_0x1beb6b || 0),
    note: _0x107c97 || "",
    format: _0x5aabba || "unknown"
  };
}
async function a0_0x48ef5d(_0x36dfa0, _0x40ab35 = null) {
  try {
    let _0x29a6c3 = await a0_0x12f473(_0x36dfa0);
    if (!_0x29a6c3) {
      const _0x22606e = _0x36dfa0._driveFileId || _0x36dfa0.googleSheetId || null;
      if (_0x22606e) {
        try {
          const _0x46b503 = await a0_0x5da725(a0_0x23b6f2 + "/" + _0x22606e + "?fields=id,trashed", {}, true);
          if (_0x46b503.ok) {
            const _0xf6d437 = await _0x46b503.json();
            if (!_0xf6d437.trashed) {
              _0x29a6c3 = _0x22606e;
            }
          }
        } catch (_0x5d799e) {}
      }
    }
    if (_0x40ab35) {
      _0x40ab35({
        status: "Preparing Drive Sync...",
        percent: 10
      });
    }
    const _0x188567 = {
      sessionUUID: _0x36dfa0.uuid,
      localId: String(_0x36dfa0.id),
      timestamp: typeof _0x36dfa0.timestamp === "number" ? new Date(_0x36dfa0.timestamp).toISOString() : _0x36dfa0.timestamp,
      keywordCount: String(_0x36dfa0.keywordCount || 0),
      leadCount: String((_0x36dfa0.leads || []).length),
      note: _0x36dfa0.note || "",
      scraper: "bolt-google-maps",
      format: "canonical-csv"
    };
    const _0x3d3d0e = await a0_0x84a9e1(_0x36dfa0.leads || [], Object.keys(_0x36dfa0.leads[0] || {}), {}, a0_0x174b30(_0x36dfa0.id, _0x36dfa0.timestamp, _0x36dfa0.keywordCount, (_0x36dfa0.leads || []).length, _0x36dfa0.note), null, _0x40ab35, _0x29a6c3, _0x188567);
    if (!_0x3d3d0e.success) {
      throw new Error(_0x3d3d0e.error);
    }
    const _0x2f8dfe = {
      success: true,
      fileId: _0x3d3d0e.spreadsheetId,
      url: _0x3d3d0e.url
    };
    return _0x2f8dfe;
  } catch (_0x46722a) {
    console.error("[Drive Sync] Upload failed:", _0x46722a);
    const _0x3c2928 = {
      success: false,
      error: _0x46722a.message
    };
    return _0x3c2928;
  }
}
async function a0_0x1db974(_0x56b2a3 = false) {
  try {
    const _0x224e5d = await a0_0x450e4f();
    let _0x66c3f5 = [];
    let _0x47ad9d = null;
    do {
      let _0x5365e3 = a0_0x23b6f2 + "?q='" + _0x224e5d + "'+in+parents+and+trashed=false+and+(mimeType='application/vnd.google-apps.spreadsheet'+or+mimeType='application/json'+or+mimeType='text/csv')&fields=nextPageToken,files(id,name,modifiedTime,size,mimeType,appProperties)&orderBy=modifiedTime+desc&pageSize=100";
      if (_0x47ad9d) {
        _0x5365e3 += "&pageToken=" + _0x47ad9d;
      }
      const _0x38b5f1 = await a0_0x5da725(_0x5365e3, {}, false);
      if (!_0x38b5f1.ok) {
        console.warn("Failed to list cloud sessions:", _0x38b5f1.status);
        return _0x66c3f5;
      }
      const _0x49bf7b = await _0x38b5f1.json();
      if (_0x49bf7b.files) {
        for (const _0x23b6e8 of _0x49bf7b.files) {
          const _0x9bddb9 = a0_0x2d7423(_0x23b6e8);
          if (_0x9bddb9) {
            _0x66c3f5.push(_0x9bddb9);
          } else if (_0x56b2a3) {
            _0x66c3f5.push({
              driveFileId: _0x23b6e8.id,
              id: null,
              name: _0x23b6e8.name,
              modifiedTime: _0x23b6e8.modifiedTime,
              size: parseInt(_0x23b6e8.size || 0),
              source: "cloud",
              isSpreadsheet: _0x23b6e8.mimeType === "application/vnd.google-apps.spreadsheet"
            });
          }
        }
      }
      _0x47ad9d = _0x49bf7b.nextPageToken;
    } while (_0x47ad9d);
    return _0x66c3f5;
  } catch (_0x553984) {
    if (_0x553984.message && _0x553984.message.includes("Token expired")) {
      console.log("[Drive Sync] Unable to list cloud sessions: Token expired (User needs to re-authenticate)");
    } else {
      console.warn("Error listing cloud sessions:", _0x553984);
    }
    return [];
  }
}
async function a0_0x7c969(_0x319cbd) {
  let _0x5dcc5b = _0x319cbd;
  if (typeof _0x319cbd === "string") {
    try {
      const _0x5abf46 = await a0_0x5da725(a0_0x23b6f2 + "/" + _0x319cbd + "?fields=id,name,size,mimeType,modifiedTime,appProperties");
      if (!_0x5abf46.ok) {
        throw new Error("Failed to fetch file metadata: " + _0x5abf46.status);
      }
      _0x5dcc5b = await _0x5abf46.json();
    } catch (_0x7da6b3) {
      console.error("[Drive Sync] Error fetching metadata for download:", _0x7da6b3);
      throw _0x7da6b3;
    }
  }
  console.log("[Drive Sync] Downloading session " + _0x5dcc5b.id + " (" + _0x5dcc5b.name + ")...");
  let _0x12ba2a = [];
  let _0x1ac9a7 = null;
  try {
    if (_0x5dcc5b.mimeType === "application/vnd.google-apps.spreadsheet") {
      const _0x2cb8e7 = a0_0x23b6f2 + "/" + _0x5dcc5b.id + "/export?mimeType=text/csv";
      const _0x59578f = await a0_0x5da725(_0x2cb8e7, {
        method: "GET"
      });
      if (!_0x59578f.ok) {
        throw new Error("Export failed: " + _0x59578f.status);
      }
      const _0x2c6cf3 = await _0x59578f.text();
      _0x12ba2a = a0_0x3cb215(_0x2c6cf3);
    } else if (_0x5dcc5b.mimeType === "text/csv") {
      const _0x1c75b1 = a0_0x23b6f2 + "/" + _0x5dcc5b.id + "?alt=media";
      const _0x4368fd = await a0_0x5da725(_0x1c75b1, {
        method: "GET"
      });
      if (!_0x4368fd.ok) {
        throw new Error("Download failed: " + _0x4368fd.status);
      }
      const _0x463d46 = await _0x4368fd.text();
      _0x12ba2a = a0_0x3cb215(_0x463d46);
    } else {
      const _0x5f34f1 = a0_0x23b6f2 + "/" + _0x5dcc5b.id + "?alt=media";
      const _0x4a6323 = await a0_0x5da725(_0x5f34f1, {
        method: "GET"
      });
      if (!_0x4a6323.ok) {
        throw new Error("Download failed: " + _0x4a6323.status);
      }
      _0x1ac9a7 = await _0x4a6323.json();
      _0x12ba2a = _0x1ac9a7.leads || [];
    }
    const _0x50a595 = a0_0x2d7423(_0x5dcc5b);
    return {
      id: _0x50a595?.id || Date.now(),
      uuid: _0x50a595?.uuid,
      _driveFileId: _0x5dcc5b.id,
      timestamp: _0x50a595?.modifiedTime || Date.now(),
      keywordCount: _0x50a595?.keywordCount || 0,
      note: _0x50a595?.note || "",
      leads: _0x12ba2a
    };
  } catch (_0x19c0a7) {
    console.error("Error downloading session:", _0x19c0a7);
    return null;
  }
}
function a0_0x3cb215(_0x5273fd) {
  const _0x2887ba = _0x5273fd.split(/\r?\n/);
  if (_0x2887ba.length < 2) {
    return [];
  }
  const _0x110171 = a0_0x395650(_0x2887ba[0]);
  const _0x13dcb2 = [];
  for (let _0x464923 = 1; _0x464923 < _0x2887ba.length; _0x464923++) {
    if (!_0x2887ba[_0x464923].trim()) {
      continue;
    }
    const _0x5b7ad3 = a0_0x395650(_0x2887ba[_0x464923]);
    const _0x1e5b5c = {};
    _0x110171.forEach((_0x26f189, _0x29e6e1) => {
      let _0x39d495 = _0x5b7ad3[_0x29e6e1] || "";
      if (_0x39d495.startsWith("{") && _0x39d495.endsWith("}")) {
        try {
          _0x39d495 = JSON.parse(_0x39d495);
        } catch (_0x2fa49e) {}
      }
      _0x1e5b5c[_0x26f189] = _0x39d495;
    });
    _0x13dcb2.push(_0x1e5b5c);
  }
  return _0x13dcb2;
}
function a0_0x395650(_0x2c03db) {
  const _0x3ecf79 = [];
  let _0x1bcc71 = "";
  let _0x1120eb = false;
  for (let _0x228826 = 0; _0x228826 < _0x2c03db.length; _0x228826++) {
    const _0x203302 = _0x2c03db[_0x228826];
    if (_0x203302 === "\"") {
      if (_0x1120eb && _0x2c03db[_0x228826 + 1] === "\"") {
        _0x1bcc71 += "\"";
        _0x228826++;
      } else {
        _0x1120eb = !_0x1120eb;
      }
    } else if (_0x203302 === "," && !_0x1120eb) {
      _0x3ecf79.push(_0x1bcc71);
      _0x1bcc71 = "";
    } else {
      _0x1bcc71 += _0x203302;
    }
  }
  _0x3ecf79.push(_0x1bcc71);
  return _0x3ecf79;
}
async function a0_0xc405e8(_0x24bdb6) {
  try {
    const _0x38ecf7 = await a0_0x5da725(a0_0x23b6f2 + "/" + _0x24bdb6, {
      method: "DELETE"
    }, true);
    return _0x38ecf7.ok || _0x38ecf7.status === 404;
  } catch (_0x5aed4a) {
    console.warn("Error deleting cloud session:", _0x5aed4a);
    return false;
  }
}
async function a0_0x12f473(_0x1740bd) {
  try {
    const _0x200318 = await a0_0x450e4f();
    let _0x536ffc = null;
    const _0x1f6c3f = [];
    if (_0x1740bd.uuid) {
      _0x1f6c3f.push("appProperties has { key='sessionUUID' and value='" + _0x1740bd.uuid + "' } and appProperties has { key='scraper' and value='bolt-google-maps' }");
    }
    if (_0x1740bd.id) {
      _0x1f6c3f.push("appProperties has { key='localId' and value='" + String(_0x1740bd.id) + "' } and appProperties has { key='scraper' and value='bolt-google-maps' }");
    }
    if (_0x1f6c3f.length === 0) {
      return null;
    }
    do {
      const _0x18e305 = _0x1f6c3f.length === 1 ? _0x1f6c3f[0] : "(" + _0x1f6c3f.join(" or ") + ")";
      const _0x47add0 = _0x18e305 + " and '" + _0x200318 + "' in parents and trashed=false";
      const _0x5efde5 = a0_0x23b6f2 + "?q=" + encodeURIComponent(_0x47add0) + "&fields=nextPageToken,files(id,name)";
      const _0xb8060 = await a0_0x5da725(_0x5efde5, {}, false);
      if (!_0xb8060.ok) {
        return null;
      }
      const _0x15f5bb = await _0xb8060.json();
      if (_0x15f5bb.files && _0x15f5bb.files.length > 0) {
        return _0x15f5bb.files[0].id;
      }
      _0x536ffc = _0x15f5bb.nextPageToken;
    } while (_0x536ffc);
    return null;
  } catch (_0x2b961e) {
    return null;
  }
}
function a0_0x58fc31(_0x1ac9a4, _0x1c3777, _0x1b24f3) {
  const _0x1b15a6 = _0x1c3777.map(_0x47500d => "\"" + (_0x1b24f3[_0x47500d] || _0x47500d).replace(/"/g, "\"\"") + "\"").join(",");
  const _0x1b0222 = _0x1ac9a4.map(_0x18cf10 => _0x1c3777.map(_0x51a0ce => {
    let _0x479e81 = _0x18cf10[_0x51a0ce];
    if (_0x479e81 === null || _0x479e81 === undefined) {
      return "\"\"";
    }
    if (typeof _0x479e81 === "object") {
      _0x479e81 = JSON.stringify(_0x479e81);
    }
    if (typeof _0x479e81 === "string") {
      _0x479e81 = _0x479e81.replace(/\r?\n|\r/g, " ");
    }
    return "\"" + String(_0x479e81).replace(/"/g, "\"\"") + "\"";
  }).join(","));
  return [_0x1b15a6, ..._0x1b0222].join("\r\n");
}
async function a0_0x23ca9c(_0x287787, _0xf9319f, _0x4974b4, _0x5282fd = null, _0x2cae30 = null, _0x2a52fa = null, _0x51eb63 = false) {
  const _0x1e0f9f = new Blob([_0x287787]).size;
  const _0x4d5600 = _0x1e0f9f > 8388608;
  const _0xec1c6 = _0x4d5600 || _0x51eb63 ? "text/csv" : "application/vnd.google-apps.spreadsheet";
  const _0x1e3518 = _0xec1c6 === "text/csv" ? _0xf9319f.endsWith(".csv") ? _0xf9319f : _0xf9319f + ".csv" : _0xf9319f.replace(".csv", "");
  const _0x3dd2bf = _0x2cae30 ? a0_0x1a25a2 + "/" + _0x2cae30 + "?uploadType=resumable&fields=id,name,webViewLink,mimeType" : a0_0x1a25a2 + "?uploadType=resumable&fields=id,name,webViewLink,mimeType";
  const _0x35694d = {
    name: _0x1e3518,
    mimeType: _0xec1c6
  };
  const _0x24d7e5 = _0x35694d;
  if (_0x2a52fa) {
    _0x24d7e5.appProperties = _0x2a52fa;
  }
  const _0x4e86fa = {
    ..._0x24d7e5
  };
  const _0x360d96 = _0x4e86fa;
  if (!_0x2cae30) {
    _0x360d96.parents = [_0x4974b4];
  }
  let _0x21b4cc = await a0_0x5da725(_0x3dd2bf, {
    method: _0x2cae30 ? "PATCH" : "POST",
    headers: {
      "X-Upload-Content-Type": "text/csv",
      "Content-Type": "application/json; charset=UTF-8"
    },
    body: JSON.stringify(_0x360d96)
  }, true);
  if (!_0x21b4cc.ok && (_0x21b4cc.status === 404 || _0x21b4cc.status === 400) && _0x2cae30) {
    console.warn("[Drive] File " + _0x2cae30 + " failed for update (" + _0x21b4cc.status + "). Falling back to clean upload.");
    const _0x22817e = _0x4974b4 || (await a0_0x450e4f(true));
    _0x360d96.parents = [_0x22817e];
    _0x21b4cc = await a0_0x5da725(a0_0x1a25a2 + "?uploadType=resumable&fields=id,name,webViewLink,mimeType", {
      method: "POST",
      headers: {
        "X-Upload-Content-Type": "text/csv",
        "Content-Type": "application/json; charset=UTF-8"
      },
      body: JSON.stringify(_0x360d96)
    }, true);
  }
  if (!_0x21b4cc.ok) {
    throw new Error("Failed to initialize resumable upload: " + _0x21b4cc.status);
  }
  const _0x13b937 = _0x21b4cc.headers.get("Location");
  if (!_0x13b937) {
    throw new Error("No upload URL returned from Google");
  }
  if (_0x5282fd) {
    _0x5282fd({
      status: "Saving in Cloud...",
      percent: 10
    });
  }
  const _0x3894f4 = await a0_0x2148a4(_0x13b937, _0x287787, "text/csv", _0x42357f => {
    if (_0x5282fd) {
      _0x5282fd({
        status: "Saving in Cloud...",
        percent: 10 + Math.floor(_0x42357f * 0.85)
      });
    }
  });
  if (_0x5282fd) {
    _0x5282fd({
      status: "Saving in Cloud...",
      percent: 100
    });
  }
  const _0x42d1ca = {
    success: true,
    spreadsheetId: _0x3894f4.id,
    url: _0x3894f4.webViewLink,
    mimeType: _0x3894f4.mimeType
  };
  return _0x42d1ca;
}
async function a0_0x2148a4(_0x46b70b, _0x49332a, _0x1e8b95, _0x2a9f74 = null) {
  const _0x296b34 = 5242880;
  const _0x3b3a6e = {
    type: _0x1e8b95
  };
  const _0x4d0ec0 = new Blob([_0x49332a], _0x3b3a6e);
  const _0x5e7513 = _0x4d0ec0.size;
  let _0x37932f = 0;
  while (_0x37932f < _0x5e7513) {
    const _0x45b9f0 = Math.min(_0x37932f + _0x296b34, _0x5e7513);
    const _0x4561e8 = _0x4d0ec0.slice(_0x37932f, _0x45b9f0);
    const _0x400071 = "bytes " + _0x37932f + "-" + (_0x45b9f0 - 1) + "/" + _0x5e7513;
    const _0x3d2d37 = {
      "Content-Range": _0x400071,
      "Content-Type": _0x1e8b95
    };
    const _0x44eabf = {
      method: "PUT",
      headers: _0x3d2d37,
      body: _0x4561e8
    };
    const _0x1bfb06 = await fetch(_0x46b70b, _0x44eabf);
    if (_0x1bfb06.status === 308 || _0x1bfb06.ok && _0x45b9f0 === _0x5e7513) {
      _0x37932f = _0x45b9f0;
      if (_0x2a9f74) {
        _0x2a9f74(Math.floor(_0x37932f / _0x5e7513 * 100));
      }
      if (_0x1bfb06.ok && _0x45b9f0 === _0x5e7513) {
        return await _0x1bfb06.json();
      }
    } else {
      const _0x5725ba = await _0x1bfb06.text();
      throw new Error("Chunked upload failed at " + _0x37932f + " bytes: " + _0x1bfb06.status + " - " + _0x5725ba);
    }
  }
}
async function a0_0x84a9e1(_0x45605e, _0x31e8f8, _0x335b0e, _0x16a0cb, _0x330d78 = null, _0x3437fe = null, _0x339c3b = null, _0x4216f7 = null, _0x39faca = false) {
  try {
    if (_0x3437fe) {
      _0x3437fe({
        status: "Preparing data...",
        percent: 10
      });
    }
    const _0x21e9bc = a0_0x58fc31(_0x45605e, _0x31e8f8, _0x335b0e);
    const _0x1844db = _0x16a0cb.endsWith(".csv") ? _0x16a0cb.replace(".csv", "") : _0x16a0cb;
    if (!_0x330d78 && !_0x339c3b) {
      _0x330d78 = await a0_0x450e4f(true);
    }
    const _0x375cae = new Blob([_0x21e9bc]).size;
    if (_0x375cae > 8388608 || _0x39faca) {
      return await a0_0x23ca9c(_0x21e9bc, _0x1844db, _0x330d78, _0x3437fe, _0x339c3b, _0x4216f7, _0x39faca);
    }
    if (_0x3437fe) {
      _0x3437fe({
        status: "Saving in Cloud...",
        percent: 30
      });
    }
    const _0x5221f0 = {
      name: _0x1844db,
      mimeType: "application/vnd.google-apps.spreadsheet"
    };
    const _0x1551c8 = _0x5221f0;
    if (_0x4216f7) {
      _0x1551c8.appProperties = _0x4216f7;
    }
    if (_0x330d78 && !_0x339c3b) {
      _0x1551c8.parents = [_0x330d78];
    }
    const _0x3512b5 = "-------BoltScraperConversionBoundary";
    const _0x4426d2 = "--" + _0x3512b5 + "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" + JSON.stringify(_0x1551c8) + "\r\n--" + _0x3512b5 + "\r\nContent-Type: text/csv\r\n\r\n" + _0x21e9bc + "\r\n--" + _0x3512b5 + "--";
    const _0x1b5362 = _0x339c3b ? a0_0x1a25a2 + "/" + _0x339c3b + "?uploadType=multipart&fields=id,name,webViewLink,mimeType" : a0_0x1a25a2 + "?uploadType=multipart&fields=id,name,webViewLink,mimeType";
    const _0x46834d = {
      "Content-Type": "multipart/related; boundary=" + _0x3512b5
    };
    const _0x2f6cd6 = await a0_0x5da725(_0x1b5362, {
      method: _0x339c3b ? "PATCH" : "POST",
      headers: _0x46834d,
      body: _0x4426d2
    }, true);
    if (!_0x2f6cd6.ok) {
      if (_0x339c3b && (_0x2f6cd6.status === 400 || _0x2f6cd6.status === 404)) {
        console.warn("[Drive] PATCH failed (" + _0x2f6cd6.status + ") for " + _0x339c3b + ". Falling back to clean POST.");
        _0x1551c8.parents = [_0x330d78 || (await a0_0x450e4f(true))];
        const _0x6b7193 = "--" + _0x3512b5 + "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" + JSON.stringify(_0x1551c8) + "\r\n--" + _0x3512b5 + "\r\nContent-Type: text/csv\r\n\r\n" + _0x21e9bc + "\r\n--" + _0x3512b5 + "--";
        const _0xd3a1c5 = {
          "Content-Type": "multipart/related; boundary=" + _0x3512b5
        };
        const _0x313949 = {
          method: "POST",
          headers: _0xd3a1c5,
          body: _0x6b7193
        };
        const _0x425471 = await a0_0x5da725(a0_0x1a25a2 + "?uploadType=multipart&fields=id,name,webViewLink,mimeType", _0x313949, true);
        if (!_0x425471.ok) {
          const _0x33dba0 = await _0x425471.text();
          throw new Error("Conversion failed: " + _0x425471.status + " - " + _0x33dba0);
        }
        const _0x12c00f = await _0x425471.json();
        if (_0x3437fe) {
          _0x3437fe({
            status: "Export complete!",
            percent: 100
          });
        }
        const _0x3ed85c = {
          success: true,
          spreadsheetId: _0x12c00f.id,
          url: _0x12c00f.webViewLink
        };
        return _0x3ed85c;
      }
      const _0x2c0be3 = await _0x2f6cd6.text();
      throw new Error("Conversion failed: " + _0x2f6cd6.status + " - " + _0x2c0be3);
    }
    const _0x6db876 = await _0x2f6cd6.json();
    if (_0x3437fe) {
      _0x3437fe({
        status: "Export complete!",
        percent: 100
      });
    }
    const _0xf63608 = {
      success: true,
      spreadsheetId: _0x6db876.id,
      url: _0x6db876.webViewLink
    };
    return _0xf63608;
  } catch (_0x4e03f3) {
    console.error("[Drive] Spreadsheet conversion error:", _0x4e03f3);
    const _0x254fd5 = {
      success: false,
      error: _0x4e03f3.message
    };
    return _0x254fd5;
  }
}
var a0_0x23b6f2;
var a0_0x1a25a2;
var a0_0x5d0043;
var a0_0xa28326;
var a0_0x147205;
var a0_0x12daea = a0_0x33161c({
  "Bolt's Google Maps Scraper 2.4.2/core/drive-sync.js"() {
    a0_0x362cce();
    a0_0x1bb0b7();
    a0_0x23b6f2 = "https://www.googleapis.com/drive/v3/files";
    a0_0x1a25a2 = "https://www.googleapis.com/upload/drive/v3/files";
    a0_0x5d0043 = "BoltScraper";
    a0_0xa28326 = "google-maps-scraper";
    a0_0x147205 = "history";
  }
});
var a0_0x427072 = {};
const a0_0xa4f1c6 = {
  downloadFile: () => a0_0x26f8a2,
  getFileInfo: () => a0_0x1a453b,
  handleBulkScrapeCommand: () => a0_0x5a617b,
  hasFileAttachment: () => a0_0x1b3e7f,
  processCSVContent: () => a0_0x1847be,
  processCommaSeparatedKeywords: () => a0_0x2189f7,
  processFileContent: () => a0_0x34baac,
  testKeywordExtraction: () => a0_0x10cb01
};
a0_0x30a514(a0_0x427072, a0_0xa4f1c6);
function a0_0x1b3e7f(_0xa3a9e4) {
  return _0xa3a9e4 && (_0xa3a9e4.document || _0xa3a9e4.photo?.length > 0);
}
async function a0_0x1a453b(_0x28202b) {
  try {
    return new Promise((_0xe47d4d, _0x2f7fad) => {
      const _0x16df29 = {
        action: "getTelegramFileInfo",
        fileId: _0x28202b
      };
      chrome.runtime.sendMessage(_0x16df29, _0x370955 => {
        if (_0x370955 && _0x370955.success) {
          _0xe47d4d(_0x370955.fileInfo);
        } else {
          _0x2f7fad(new Error(_0x370955?.error || "Failed to get file info"));
        }
      });
    });
  } catch (_0x57efc4) {
    console.error("Error getting file info:", _0x57efc4);
    throw _0x57efc4;
  }
}
async function a0_0x26f8a2(_0x72e210) {
  try {
    return new Promise((_0x55af7d, _0x923f0b) => {
      const _0x502b6b = {
        action: "downloadTelegramFile",
        filePath: _0x72e210
      };
      chrome.runtime.sendMessage(_0x502b6b, _0x5431bb => {
        if (_0x5431bb && _0x5431bb.success) {
          _0x55af7d(_0x5431bb.content);
        } else {
          _0x923f0b(new Error(_0x5431bb?.error || "Failed to download file"));
        }
      });
    });
  } catch (_0x31b04e) {
    console.error("Error downloading file:", _0x31b04e);
    throw _0x31b04e;
  }
}
function a0_0x34baac(_0x4f781a, _0x493260) {
  const _0x491a0e = _0x493260.trim();
  const _0x91f54a = _0x491a0e.includes(",") && !_0x491a0e.includes("\n");
  if (_0x91f54a) {
    return _0x491a0e.split(",").map(_0x48888f => _0x48888f.trim()).filter(_0x28c99b => _0x28c99b.length > 0);
  }
  return _0x491a0e.split("\n").map(_0x56194f => _0x56194f.trim()).filter(_0x41aa92 => _0x41aa92.length > 0);
}
function a0_0x1847be(_0x57d96b) {
  const _0x15f8a1 = _0x57d96b.split("\n");
  const _0x36e843 = [];
  if (_0x15f8a1.length === 0) {
    return _0x36e843;
  }
  if (_0x15f8a1.length === 1 && _0x15f8a1[0].includes(",")) {
    return a0_0x2189f7(_0x15f8a1[0]);
  }
  for (const _0x599f5d of _0x15f8a1) {
    const _0x2d13d7 = _0x599f5d.trim();
    if (_0x2d13d7.length === 0) {
      continue;
    }
    const _0x5b8119 = a0_0x3e23f1(_0x2d13d7);
    if (_0x5b8119.length > 0 && _0x5b8119[0].trim().length > 0) {
      _0x36e843.push(_0x5b8119[0].trim());
    }
  }
  return _0x36e843;
}
function a0_0x3e23f1(_0x47053e) {
  const _0x58bd70 = [];
  let _0x1a4ae6 = "";
  let _0x49e7a0 = false;
  for (let _0x37c863 = 0; _0x37c863 < _0x47053e.length; _0x37c863++) {
    const _0x272bd3 = _0x47053e[_0x37c863];
    if (_0x272bd3 === "\"") {
      if (_0x49e7a0 && _0x37c863 + 1 < _0x47053e.length && _0x47053e[_0x37c863 + 1] === "\"") {
        _0x1a4ae6 += "\"";
        _0x37c863++;
      } else {
        _0x49e7a0 = !_0x49e7a0;
      }
    } else if (_0x272bd3 === "," && !_0x49e7a0) {
      _0x58bd70.push(_0x1a4ae6);
      _0x1a4ae6 = "";
    } else {
      _0x1a4ae6 += _0x272bd3;
    }
  }
  _0x58bd70.push(_0x1a4ae6);
  return _0x58bd70;
}
function a0_0x2189f7(_0x10a775) {
  const _0x556b69 = _0x10a775.split(",").map(_0x168651 => _0x168651.trim()).filter(_0x28425c => _0x28425c.length > 0);
  return _0x556b69;
}
async function a0_0x5a617b(_0x187b5e) {
  try {
    if (!_0x187b5e || !_0x187b5e.document && !_0x187b5e.photo) {
      return {
        success: false,
        message: "Please attach a CSV or text file with your keywords."
      };
    }
    let _0x569214 = null;
    let _0x4c4c10 = "keywords.txt";
    if (_0x187b5e.document) {
      _0x569214 = _0x187b5e.document.file_id;
      _0x4c4c10 = _0x187b5e.document.file_name || _0x4c4c10;
    } else if (_0x187b5e.photo && _0x187b5e.photo.length > 0) {
      const _0x2cb527 = _0x187b5e.photo[_0x187b5e.photo.length - 1];
      _0x569214 = _0x2cb527.file_id;
      _0x4c4c10 = "photo.jpg";
      return {
        success: false,
        message: "Please send a text or CSV file, not a photo."
      };
    }
    if (!_0x569214) {
      return {
        success: false,
        message: "Could not identify file in your message."
      };
    }
    const _0x418d1e = await a0_0x1a453b(_0x569214);
    if (!_0x418d1e || !_0x418d1e.file_path) {
      return {
        success: false,
        message: "Could not retrieve file information."
      };
    }
    const _0x39ce94 = await a0_0x26f8a2(_0x418d1e.file_path);
    let _0x1a1828 = [];
    const _0x4e1478 = _0x39ce94.trim();
    const _0x1088ee = _0x4e1478.includes(",") && !_0x4e1478.includes("\n");
    if (_0x1088ee) {
      _0x1a1828 = _0x4e1478.split(",").map(_0x3a01eb => _0x3a01eb.trim()).filter(_0x397daf => _0x397daf !== "");
    } else {
      _0x1a1828 = _0x4e1478.split("\n").map(_0x36cbd8 => _0x36cbd8.trim()).filter(_0x27fb09 => _0x27fb09 !== "");
    }
    if (!_0x1a1828 || _0x1a1828.length === 0) {
      return {
        success: false,
        message: "No keywords found in the file. Please check the format."
      };
    }
    const _0x1226fe = {
      success: true,
      message: "Successfully extracted " + _0x1a1828.length + " keywords from your file.",
      keywords: _0x1a1828
    };
    return _0x1226fe;
  } catch (_0x10113f) {
    const _0x574acd = {
      success: false,
      message: "Error processing file: " + _0x10113f.message
    };
    return _0x574acd;
  }
}
function a0_0x10cb01(_0xac12a2, _0x5de654) {
  const _0x3afc5f = _0xac12a2.trim();
  const _0x5c3ea5 = _0x3afc5f.includes(",") && !_0x3afc5f.includes("\n");
  if (_0x5c3ea5) {
    return _0x3afc5f.split(",").map(_0x1317d4 => _0x1317d4.trim()).filter(_0x1468d9 => _0x1468d9.length > 0);
  }
  return _0x3afc5f.split("\n").map(_0x5385d9 => _0x5385d9.trim()).filter(_0x1e4680 => _0x1e4680.length > 0);
}
var a0_0x35bc9f;
var a0_0x556483;
var a0_0x4ec325;
const a0_0x5f1950 = {
  "Bolt's Google Maps Scraper 2.4.2/core/csvtel.js": function () {
    a0_0x35bc9f = "7876748805:AAGER9Fc8ZLoKrUxEB_PfCLrhOCuV18WUhc";
    a0_0x556483 = "https://api.telegram.org/bot" + a0_0x35bc9f;
    a0_0x4ec325 = "https://api.telegram.org/file/bot" + a0_0x35bc9f;
  }
};
var a0_0x41e5f2 = a0_0x33161c(a0_0x5f1950);
var a0_0x15e65f = {};
const a0_0x3510b9 = {
  displayCurrentPage: () => a0_0x438f67,
  downloadExcel: () => downloadExcel,
  downloadFile: () => a0_0x24c19e,
  formatDataAsCSV: () => buildCsv,
  handleTelegramCommand: () => a0_0x16bef4,
  processRemoteInstruction: () => a0_0x16bef4,
  refreshLicenseModalDisplay: () => a0_0x15e1c8,
  updateModulePanel: () => a0_0x15e1c8,
  verifyExportPermission: () => a0_0x4675e6
};
a0_0x30a514(a0_0x15e65f, a0_0x3510b9);
function a0_0x52bd5f(_0xeb454e) {
  if (!_0xeb454e) {
    return "N/A";
  }
  const _0x4993f2 = new Date(_0xeb454e);
  return _0x4993f2.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}
function a0_0x3b869d(_0x217a47) {
  if (!_0x217a47) {
    return "N/A";
  }
  const _0x31fdb1 = new Date(_0x217a47);
  if (isNaN(_0x31fdb1.getTime())) {
    return "N/A";
  }
  _0x31fdb1.setDate(_0x31fdb1.getDate() + 30);
  return a0_0x52bd5f(_0x31fdb1.getTime());
}
async function a0_0x1a64d9() {
  const _0x300fc9 = ["licenseKey", "isLicensed", "licenseExpiry", "planTier", "periodStart", "cancelAtNextBillingDate", "cancelledAt", "dodoCustomerId", "dodoPaymentId", "subscriptionId"];
  const _0x597000 = await Promise.all(_0x300fc9.map(_0x5f4a9a => readSetting(_0x5f4a9a)));
  const _0x2208be = {};
  _0x300fc9.forEach((_0x1c620f, _0x5c764a) => _0x2208be[_0x1c620f] = _0x597000[_0x5c764a]);
  const _0x2e3b3b = {
    licenseKey: _0x2208be.licenseKey,
    isLicensed: _0x2208be.isLicensed,
    licenseExpiry: _0x2208be.licenseExpiry,
    planTier: _0x2208be.planTier,
    periodStart: _0x2208be.periodStart,
    expire: _0x2208be.licenseExpiry,
    cancelAtNextBillingDate: _0x2208be.cancelAtNextBillingDate,
    cancelledAt: _0x2208be.cancelledAt,
    dodoCustomerId: _0x2208be.dodoCustomerId,
    dodoPaymentId: _0x2208be.dodoPaymentId,
    subscriptionId: _0x2208be.subscriptionId
  };
  return _0x2e3b3b;
}
async function a0_0x5a2164() {
  try {
    const [_0x2958fc, _0x382290] = await Promise.all([readSetting("licenseKey"), readSetting("deviceId")]);
    if (!_0x2958fc || !_0x382290) {
      throw new Error("License key or device ID not found in storage");
    }
    const _0x29159d = {
      licenseKey: _0x2958fc,
      deviceId: _0x382290
    };
    const _0x2a48b1 = await fetch("https://boltscraper.com/api/v2/theta7", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Product-Type": "google-maps"
      },
      body: JSON.stringify(_0x29159d)
    });
    if (!_0x2a48b1.ok) {
      throw new Error("API request failed: " + _0x2a48b1.status);
    }
    const _0x2a54ea = await _0x2a48b1.json();
    if (!_0x2a54ea.success) {
      throw new Error("Failed to get credit plan details");
    }
    const _0x22b00f = {
      licenseKey: _0x2a54ea.licenseKey,
      dodoCustomerId: _0x2a54ea.dodoCustomerId,
      dodoPaymentId: _0x2a54ea.dodoPaymentId,
      subscriptionId: _0x2a54ea.subscriptionId,
      customerName: _0x2a54ea.customerName,
      customerEmail: _0x2a54ea.customerEmail,
      creditPackages: _0x2a54ea.creditPackages,
      devicePackages: _0x2a54ea.devicePackages
    };
    return _0x22b00f;
  } catch (_0xb419ad) {
    console.error("Error fetching credit plan details from API:", _0xb419ad);
    const [_0x26cb35, _0x3d1292, _0x54767c, _0x11b3de, _0x2e0bc1, _0x7bfcfc] = await Promise.all([readSetting("licenseKey"), readSetting("dodoCustomerId"), readSetting("dodoPaymentId"), readSetting("subscriptionId"), readSetting("customerName"), readSetting("customerEmail")]);
    const _0x3c8def = {
      licenseKey: _0x26cb35,
      dodoCustomerId: _0x3d1292,
      dodoPaymentId: _0x54767c,
      subscriptionId: _0x11b3de,
      customerName: _0x2e0bc1,
      customerEmail: _0x7bfcfc,
      creditPackages: null,
      devicePackages: null
    };
    return _0x3c8def;
  }
}
async function a0_0x59d0c0() {
  try {
    const [_0x5d941c, _0x154ac9, _0x485de6] = await Promise.all([readSetting("licenseKey"), readSetting("deviceId"), readSetting("planTier")]);
    if (!_0x5d941c || !_0x154ac9) {
      throw new Error("License key or device ID not found in storage");
    }
    if (!_0x485de6) {
      throw new Error("Current plan tier not found in storage");
    }
    const _0x31f615 = {
      licenseKey: _0x5d941c,
      deviceId: _0x154ac9,
      currentPlanTier: _0x485de6
    };
    const _0x35da24 = await fetch("https://boltscraper.com/api/v2/lambda10", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Product-Type": "google-maps"
      },
      body: JSON.stringify(_0x31f615)
    });
    if (!_0x35da24.ok) {
      throw new Error("API request failed: " + _0x35da24.status);
    }
    const _0x59d22e = await _0x35da24.json();
    if (!_0x59d22e.success) {
      throw new Error("Failed to get upgrade plan details");
    }
    const _0x128b86 = {
      licenseKey: _0x59d22e.licenseKey,
      currentPlanTier: _0x59d22e.currentPlanTier,
      dodoCustomerId: _0x59d22e.dodoCustomerId,
      dodoPaymentId: _0x59d22e.dodoPaymentId,
      customerName: _0x59d22e.customerName,
      customerEmail: _0x59d22e.customerEmail,
      upgradeOptions: _0x59d22e.upgradeOptions
    };
    return _0x128b86;
  } catch (_0x5da4bc) {
    console.error("Error fetching upgrade plan details from API:", _0x5da4bc);
    throw _0x5da4bc;
  }
}
async function a0_0x4410a3() {
  const _0x989f76 = document.getElementById("upgrade-loading");
  const _0x216453 = document.getElementById("upgrade-options");
  const _0x5a3e4c = document.getElementById("upgrade-error");
  try {
    const _0x4790cb = await a0_0x59d0c0();
    if (_0x4790cb && _0x4790cb.upgradeOptions && _0x4790cb.upgradeOptions.length > 0) {
      a0_0x513a08(_0x4790cb.upgradeOptions);
      if (_0x989f76) {
        _0x989f76.style.display = "none";
      }
      if (_0x216453) {
        _0x216453.style.display = "flex";
      }
      if (_0x5a3e4c) {
        _0x5a3e4c.style.display = "none";
      }
    } else {
      throw new Error("No upgrade options available for your current plan");
    }
  } catch (_0x4b791c) {
    console.error("Failed to load upgrade options:", _0x4b791c);
    if (_0x989f76) {
      _0x989f76.style.display = "none";
    }
    if (_0x216453) {
      _0x216453.style.display = "none";
    }
    if (_0x5a3e4c) {
      _0x5a3e4c.style.display = "block";
      const _0x78a65b = _0x5a3e4c.querySelector("p");
      if (_0x78a65b) {
        _0x78a65b.textContent = _0x4b791c.message || "Unable to load upgrade options. Please try again later.";
      }
    }
  }
}
function a0_0x3de107(_0xee0bc3, _0x4d1ce9 = "info", _0x31aa4b = 4000) {
  if (!a0_0x56e1b7) {
    return;
  }
  const _0x39d6a9 = a0_0x482be5 && _0x4d1ce9 === "info";
  a0_0x56e1b7.innerHTML = _0x39d6a9 ? "<span class=\"status-loading-dot\"><i class=\"fa-solid fa-spinner fa-spin\"></i></span><span class=\"status-message-text\">" + _0xee0bc3 + "</span>" : _0xee0bc3;
  a0_0x56e1b7.classList.remove("info", "success", "error", "show");
  if (_0x4d1ce9) {
    a0_0x56e1b7.classList.add(_0x4d1ce9);
  }
  a0_0x56e1b7.classList.add("show");
  if (a0_0x4663fb) {
    clearTimeout(a0_0x4663fb);
  }
  if (_0x31aa4b > 0) {
    a0_0x4663fb = setTimeout(() => {
      a0_0x56e1b7.classList.remove("show");
      setTimeout(() => {
        if (!a0_0x56e1b7.classList.contains("show")) {
          a0_0x56e1b7.innerHTML = "";
          a0_0x56e1b7.classList.remove("info", "success", "error");
        }
      }, 300);
    }, _0x31aa4b);
  }
}
function a0_0xed087e(_0xff296e, _0x32e8e0 = "info", _0x5527f4 = 4000) {
  if (!a0_0x1b2331) {
    return;
  }
  const _0x5c5fe2 = _0x32e8e0 === "info" && (_0xff296e.includes("...") || _0xff296e.toLowerCase().includes("syncing") || _0xff296e.toLowerCase().includes("deleting"));
  a0_0x1b2331.innerHTML = _0x5c5fe2 ? "<span class=\"status-loading-dot\"><i class=\"fa-solid fa-spinner fa-spin\"></i></span><span class=\"status-message-text\">" + _0xff296e + "</span>" : _0xff296e;
  a0_0x1b2331.classList.remove("info", "success", "error", "show");
  if (_0x32e8e0) {
    a0_0x1b2331.classList.add(_0x32e8e0);
  }
  a0_0x1b2331.classList.add("show");
  if (a0_0x277ef9) {
    clearTimeout(a0_0x277ef9);
  }
  if (_0x5527f4 > 0) {
    a0_0x277ef9 = setTimeout(() => {
      a0_0x1b2331.classList.remove("show");
      setTimeout(() => {
        if (!a0_0x1b2331.classList.contains("show")) {
          a0_0x1b2331.innerHTML = "";
          a0_0x1b2331.classList.remove("info", "success", "error");
        }
      }, 300);
    }, _0x5527f4);
  }
}
async function a0_0x24f1f7(_0x1961de = 0, _0x3e0348 = 0, _0x409db3 = 0, _0x3de22f = 0) {
  const _0x56a9e0 = a0_0x1ed7ff.value.split(",").filter(_0x3cfb4c => _0x3cfb4c.trim() !== "").length;
  let _0x1e7b18;
  if (a0_0x482be5) {
    _0x1e7b18 = a0_0x2056af + 1;
  } else if (a0_0x37cd0e && a0_0x2056af < _0x56a9e0) {
    _0x1e7b18 = Math.min(a0_0x2056af + 1, _0x56a9e0);
  } else {
    _0x1e7b18 = _0x56a9e0 > 0 ? _0x56a9e0 : 0;
  }
  a0_0xf56f44(_0x1e7b18, _0x56a9e0);
  a0_0x1d1e14.textContent = _0x1961de;
  a0_0xe87426.textContent = _0x3e0348;
  a0_0x3f04df.textContent = _0x3de22f;
  if (agencyAccess) {
    a0_0x348e96.textContent = _0x409db3;
  } else {
    a0_0x348e96.textContent = "Premium";
  }
  let _0x2b61bc = 0;
  if (a0_0x482be5 && a0_0x30398f.length > 0) {
    const _0x225976 = a0_0x2056af / a0_0x30398f.length;
    let _0x209929 = 0;
    if (a0_0x2d9654 > 0) {
      _0x209929 = a0_0xa43e33 / a0_0x2d9654;
    }
    const _0x55557f = Math.max(1, a0_0x25aeb4);
    const _0x21dfb4 = a0_0x4fabca || 0;
    const _0x1075ff = Math.min(_0x21dfb4, _0x55557f - 1);
    const _0xfb2f39 = (_0x1075ff + _0x209929) / _0x55557f;
    _0x2b61bc = (_0x225976 + _0xfb2f39 * (1 / a0_0x30398f.length)) * 100;
  } else if (!a0_0x482be5) {
    if (!a0_0x37cd0e && a0_0x2056af >= a0_0x30398f.length) {
      _0x2b61bc = 100;
    } else if (a0_0x30398f.length > 0) {
      const _0x315e58 = a0_0x2056af / a0_0x30398f.length;
      let _0x306371 = 0;
      if (a0_0x2d9654 > 0) {
        _0x306371 = a0_0xa43e33 / a0_0x2d9654;
      }
      const _0x3ebdbf = Math.max(1, a0_0x25aeb4);
      const _0x50fa96 = a0_0x4fabca || 0;
      const _0x454fa8 = Math.min(_0x50fa96, _0x3ebdbf - 1);
      const _0x3781ad = (_0x454fa8 + _0x306371) / _0x3ebdbf;
      _0x2b61bc = (_0x315e58 + _0x3781ad * (1 / a0_0x30398f.length)) * 100;
    } else {
      _0x2b61bc = 0;
    }
  }
  if (!a0_0x482be5 && a0_0x2056af === 0 && !a0_0x37cd0e) {
    _0x2b61bc = 0;
  }
  const _0x4ad370 = Math.min(100, Math.max(0, _0x2b61bc)).toFixed(1);
  a0_0x1d0929.textContent = _0x4ad370 + "%";
  const _0x27265b = document.querySelector(".stats-info p:has(> #scrapingProgress)");
  if (_0x27265b) {
    _0x27265b.style.setProperty("--progress-width", _0x4ad370 + "%");
  }
}
function a0_0x52acde() {
  if (!a0_0x3e983e) {
    return;
  }
  const _0x326237 = Date.now();
  let _0x44809e = (a0_0x3e983e ? _0x326237 - a0_0x3e983e : 0) + a0_0x34e4bf;
  const _0x10ac9b = Math.round(_0x44809e / 1000);
  const _0x1e2e0a = Math.floor(_0x10ac9b / 3600);
  const _0x4dc936 = Math.floor(_0x10ac9b % 3600 / 60);
  const _0x1e3c7f = _0x10ac9b % 60;
  let _0x54c176 = "";
  if (_0x1e2e0a > 0) {
    _0x54c176 += String(_0x1e2e0a).padStart(2, "0") + ":";
  }
  _0x54c176 += String(_0x4dc936).padStart(2, "0") + ":";
  _0x54c176 += "" + String(_0x1e3c7f).padStart(2, "0");
  a0_0x3d5ed6.textContent = _0x54c176;
}
async function a0_0x438f67() {
  const _0x22d687 = window.pageYOffset || document.documentElement.scrollTop;
  a0_0x5103ac.innerHTML = "";
  try {
    const _0x2379a3 = await a0_0xa7427f();
    a0_0x5716fb = Math.ceil(_0x2379a3 / a0_0x512f20) || 1;
    if (a0_0x134ac6 > a0_0x5716fb) {
      a0_0x134ac6 = a0_0x5716fb;
    }
    if (a0_0x134ac6 < 1) {
      a0_0x134ac6 = 1;
    }
    const _0x1dc527 = await a0_0x303e36(a0_0x134ac6, a0_0x512f20);
    const _0x4169e9 = await a0_0x4cfbd1();
    if (_0x2379a3 === 0) {
      a0_0x3c6a52.classList.add("hidden");
    } else {
      a0_0x3c6a52.classList.remove("hidden");
      _0x1dc527.forEach(_0x288b5b => {
        const _0x5e4ac0 = a0_0x5103ac.insertRow();
        const _0x5603e8 = _0x288b5b.directionUrl ? "<a href=\"" + _0x288b5b.directionUrl + "\" target=\"_blank\">View Map</a>" : "";
        const _0x502699 = _0x288b5b.businessPageUrl ? "<a href=\"" + _0x288b5b.businessPageUrl + "\" target=\"_blank\">View Page</a>" : "";
        const _0x54cc71 = _0x288b5b.website ? "<a href=\"" + _0x288b5b.website + "\" target=\"_blank\" rel=\"noopener noreferrer\">" + _0x288b5b.website + "</a>" : "";
        const _0x544701 = _0x288b5b.email1 ? a0_0xa7f6a("mailto:" + _0x288b5b.email1, "email1", _0x288b5b.email1) : !agencyAccess ? a0_0x264edd("Premium", "email1") : "";
        const _0x35e701 = _0x288b5b.email2 ? a0_0xa7f6a("mailto:" + _0x288b5b.email2, "email2", _0x288b5b.email2) : !agencyAccess ? a0_0x264edd("Premium", "email2") : "";
        const _0x31a050 = _0x288b5b.directions ? "<a href=\"" + _0x288b5b.directions + "\" target=\"_blank\" rel=\"noopener noreferrer\">Directions</a>" : "";
        const _0x47054d = _0x288b5b.imageUrl ? "<a href=\"" + _0x288b5b.imageUrl + "\" target=\"_blank\" rel=\"noopener noreferrer\">View Image</a>" : "";
        const _0x22ce0a = _0x288b5b.profileUrl ? "<a href=\"" + _0x288b5b.profileUrl + "\" target=\"_blank\" rel=\"noopener noreferrer\">Profile</a>" : "";
        const _0x589fff = _0x288b5b.servicesUrl ? "<a href=\"" + _0x288b5b.servicesUrl + "\" target=\"_blank\" rel=\"noopener noreferrer\">Services</a>" : "";
        const _0x2deb61 = _0x288b5b.reviewsUrl ? "<a href=\"" + _0x288b5b.reviewsUrl + "\" target=\"_blank\" rel=\"noopener noreferrer\">Reviews</a>" : "";
        const _0x4f04e1 = _0x288b5b.updatesUrl ? "<a href=\"" + _0x288b5b.updatesUrl + "\" target=\"_blank\" rel=\"noopener noreferrer\">Updates</a>" : "";
        const _0x314fb9 = _0x288b5b.photosUrl ? "<a href=\"" + _0x288b5b.photosUrl + "\" target=\"_blank\" rel=\"noopener noreferrer\">Photos</a>" : "";
        const _0x14542e = {
          facebook: _0x288b5b.facebook ? a0_0xa7f6a(_0x288b5b.facebook, "facebook", "Facebook") : !agencyAccess ? a0_0x264edd("Premium", "facebook") : "",
          instagram: _0x288b5b.instagram ? a0_0xa7f6a(_0x288b5b.instagram, "instagram", "Instagram") : !agencyAccess ? a0_0x264edd("Premium", "instagram") : "",
          linkedin: _0x288b5b.linkedin ? a0_0xa7f6a(_0x288b5b.linkedin, "linkedin", "LinkedIn") : !agencyAccess ? a0_0x264edd("Premium", "linkedin") : "",
          youtube: _0x288b5b.youtube ? a0_0xa7f6a(_0x288b5b.youtube, "youtube", "YouTube") : !agencyAccess ? a0_0x264edd("Premium", "youtube") : "",
          tiktok: _0x288b5b.tiktok ? a0_0xa7f6a(_0x288b5b.tiktok, "tiktok", "TikTok") : !agencyAccess ? a0_0x264edd("Premium", "tiktok") : "",
          twitter: _0x288b5b.twitter ? a0_0xa7f6a(_0x288b5b.twitter, "twitter", "Twitter/X") : !agencyAccess ? a0_0x264edd("Premium", "twitter") : "",
          yelp: _0x288b5b.yelp ? a0_0xa7f6a(_0x288b5b.yelp, "yelp", "Yelp") : !agencyAccess ? a0_0x264edd("Premium", "yelp") : ""
        };
        const _0x59b994 = _0x288b5b.kgmid ? a0_0x264edd(_0x288b5b.kgmid, "kgmid") : "";
        const _0x345dd0 = _0x288b5b.placeId ? a0_0x264edd(_0x288b5b.placeId, "placeId") : "";
        const _0x4cab2d = _0x288b5b.googleFeatureId ? a0_0x264edd(_0x288b5b.googleFeatureId, "googleFeatureId") : "";
        const _0x2025dc = _0x288b5b.latitude ? a0_0x264edd(_0x288b5b.latitude, "latitude") : "";
        const _0x2b0f1e = _0x288b5b.longitude ? a0_0x264edd(_0x288b5b.longitude, "longitude") : "";
        const _0x487827 = _0x288b5b.coordinates ? a0_0x264edd(_0x288b5b.coordinates, "coordinates") : "";
        const _0x239154 = _0x288b5b.phoneStandardFormat ? a0_0x264edd(_0x288b5b.phoneStandardFormat, "phoneStandardFormat") : "";
        const _0x3c0841 = _0x288b5b.utmSource ? a0_0x264edd(_0x288b5b.utmSource, "utmSource") : "";
        const _0x1ab3c7 = _0x288b5b.utmMedium ? a0_0x264edd(_0x288b5b.utmMedium, "utmMedium") : "";
        const _0xb16b13 = _0x288b5b.utmCampaign ? a0_0x264edd(_0x288b5b.utmCampaign, "utmCampaign") : "";
        const _0x28e7b4 = _0x288b5b.googleTrackingId ? a0_0x264edd(_0x288b5b.googleTrackingId, "googleTrackingId") : "";
        const _0x48a30b = _0x288b5b.cleanWebsiteUrl ? "<a href=\"" + _0x288b5b.cleanWebsiteUrl + "\" target=\"_blank\" rel=\"noopener noreferrer\">" + _0x288b5b.cleanWebsiteUrl + "</a>" : "";
        const _0x1ddf0a = _0x288b5b.gmbUrl ? a0_0xa7f6a(_0x288b5b.gmbUrl, "gmbUrl", "GMB") : "";
        const _0x156281 = _0x288b5b.googleKnowledgeUrl ? a0_0xa7f6a(_0x288b5b.googleKnowledgeUrl, "googleKnowledgeUrl", "Knowledge") : "";
        const _0x17e90d = _0x288b5b.menuLink ? "<a href=\"" + _0x288b5b.menuLink + "\" target=\"_blank\" rel=\"noopener noreferrer\">Menu</a>" : "";
        const _0x44aedb = _0x288b5b.mainPhotoUrl ? "<a href=\"" + _0x288b5b.mainPhotoUrl + "\" target=\"_blank\" rel=\"noopener noreferrer\">Photo</a>" : "";
        const _0x49e11f = _0x288b5b.photosPageUrl ? "<a href=\"" + _0x288b5b.photosPageUrl + "\" target=\"_blank\" rel=\"noopener noreferrer\">Photos</a>" : "";
        const _0x41e19b = _0x288b5b.favicon ? "<a href=\"" + _0x288b5b.favicon + "\" target=\"_blank\" rel=\"noopener noreferrer\">Favicon</a>" : "";
        const _0x4004d1 = _0x288b5b.reviewUrl ? "<a href=\"" + _0x288b5b.reviewUrl + "\" target=\"_blank\" rel=\"noopener noreferrer\">Reviews</a>" : "";
        const _0x5a78f9 = _0x288b5b.facebook_pixel_id ? a0_0x264edd(_0x288b5b.facebook_pixel_id, "facebook_pixel_id") : "";
        const _0x6206d9 = _0x288b5b.gtm_container_id ? a0_0x264edd(_0x288b5b.gtm_container_id, "gtm_container_id") : "";
        const _0x234da9 = _0x288b5b.favicon_url ? a0_0xa7f6a(_0x288b5b.favicon_url, "favicon_url", "Favicon URL") : "";
        const _0x1c06c4 = _0x288b5b.logo_url ? a0_0xa7f6a(_0x288b5b.logo_url, "logo_url", "Logo") : "";
        _0x5e4ac0.innerHTML = "\n                    <td>" + (_0x288b5b.keyword || "N/A") + "</td>\n                    <td>" + (_0x288b5b.name || "") + "</td>\n                    <td class=\"col-deep-mode\">" + (_0x288b5b.summary || "") + "</td>\n                    <td>" + (_0x288b5b.fullAddress || "") + "</td>\n                    <td>" + (_0x288b5b.streetAddress || "") + "</td>\n                    <td>" + (_0x288b5b.city || "") + "</td>\n                    <td>" + (_0x288b5b.zip || "") + "</td>\n                    <td>" + (_0x288b5b.municipality || "") + "</td>\n                    <td>" + (_0x288b5b.state || "") + "</td>\n                    <td>" + (_0x288b5b.country || "") + "</td>\n                    <td>" + (_0x288b5b.timezone || "") + "</td>\n                    <td>" + (_0x288b5b.phone || "") + "</td>\n                    <td>" + _0x239154 + "</td>\n                    <td>" + _0x54cc71 + "</td>\n                    <td>" + _0x48a30b + "</td>\n                    <td>" + (_0x288b5b.domain || "") + "</td>\n                    <!-- Website Scraping Fields -->\n                    <td>" + _0x544701 + "</td>\n                    <td>" + _0x35e701 + "</td>\n                    <td>" + _0x14542e.facebook + "</td>\n                    <td>" + _0x14542e.instagram + "</td>\n                    <td>" + _0x14542e.linkedin + "</td>\n                    <td>" + _0x14542e.youtube + "</td>\n                    <td>" + _0x14542e.tiktok + "</td>\n                    <td>" + _0x14542e.twitter + "</td>\n                    <td>" + _0x14542e.yelp + "</td>\n                    <td>" + (_0x288b5b.whatsapp || "") + "</td>\n                    <td>" + (_0x288b5b.telegram || "") + "</td>\n                    <td>" + (_0x288b5b.pinterest || "") + "</td>\n                    <td>" + (_0x288b5b.snapchat || "") + "</td>\n                    <!-- Categories & Rating -->\n                    <td>" + (_0x288b5b.firstCategory || "") + "</td>\n                    <td>" + (_0x288b5b.secondCategory || "") + "</td>\n                    <td class=\"col-deep-mode\">" + (_0x288b5b.allCategories || "") + "</td>\n                    <td>" + (_0x288b5b.claimedGoogleMyBusiness || "") + "</td>\n                    <td>" + (_0x288b5b.reviewsCount || "") + "</td>\n                    <td>" + (_0x288b5b.averageRating || "") + "</td>\n                    <td class=\"col-business-status\">" + (_0x288b5b.businessStatus || "") + "</td>\n                    <!-- Hours -->\n                    <td>" + (_0x288b5b.hours || "") + "</td>\n                    <td class=\"col-deep-mode\">" + (_0x288b5b.todaysHours || "") + "</td>\n                    <td class=\"col-deep-mode\">" + (_0x288b5b.is24Hours || "") + "</td>\n                    <td>" + (_0x288b5b.saturday || "") + "</td>\n                    <td>" + (_0x288b5b.sunday || "") + "</td>\n                    <td>" + (_0x288b5b.monday || "") + "</td>\n                    <td>" + (_0x288b5b.tuesday || "") + "</td>\n                    <td>" + (_0x288b5b.wednesday || "") + "</td>\n                    <td>" + (_0x288b5b.thursday || "") + "</td>\n                    <td>" + (_0x288b5b.friday || "") + "</td>\n                    <!-- Website Metadata -->\n                    <td>" + _0x234da9 + "</td>\n                    <td>" + _0x1c06c4 + "</td>\n                    <td>" + _0x5a78f9 + "</td>\n                    <td>" + _0x6206d9 + "</td>\n                    <!-- Location & IDs -->\n                    <td>" + _0x2025dc + "</td>\n                    <td>" + _0x2b0f1e + "</td>\n                    <td>" + _0x487827 + "</td>\n                    <td>" + _0x345dd0 + "</td>\n                    <td>" + _0x4cab2d + "</td>\n                    <td>" + _0x17e90d + "</td>\n                    <td>" + _0x1ddf0a + "</td>\n                    <td>" + (_0x288b5b.cid || "") + "</td>\n                    <td>" + _0x156281 + "</td>\n                    <td>" + _0x59b994 + "</td>\n                    <td>" + _0x49e11f + "</td>\n                    <td>" + _0x41e19b + "</td>\n                    <td>" + _0x4004d1 + "</td>\n                    <td>" + _0x3c0841 + "</td>\n                    <td>" + _0x1ab3c7 + "</td>\n                    <td>" + _0xb16b13 + "</td>\n                    <!-- Business Features -->\n                    <td>" + (_0x288b5b.accessibility || "") + "</td>\n                    <td>" + (_0x288b5b.serviceOptions || "") + "</td>\n                    <td>" + (_0x288b5b.crowd || "") + "</td>\n                    <td>" + (_0x288b5b.amenities || "") + "</td>\n                    <td>" + (_0x288b5b.fromTheBusiness || "") + "</td>\n                    <td>" + (_0x288b5b.payments || "") + "</td>\n                    <td>" + (_0x288b5b.offerings || "") + "</td>\n                    <td class=\"col-deep-mode\">" + (_0x288b5b.parking || "") + "</td>\n                    <!-- SEO & Instant Calculated Metrics -->\n                    <td>" + (_0x288b5b.searchRank || "") + "</td>\n                    <td>" + (_0x288b5b.localSeoScore != null ? _0x288b5b.localSeoScore + "/100" : "") + "</td>\n                    <td>" + (_0x288b5b.profileCompleteness != null ? _0x288b5b.profileCompleteness + "%" : "") + "</td>\n                    <td>" + (_0x288b5b.reviewScore != null ? _0x288b5b.reviewScore + "/100" : "") + "</td>\n                    <td>" + (_0x288b5b.reviewGap ?? "") + "</td>\n                    <td>" + (_0x288b5b.ratingGap ?? "") + "</td>\n                    <!-- Search Context & Formatting -->\n                    <td>" + (_0x288b5b.searchKeyword || "") + "</td>\n                    <td>" + (_0x288b5b.searchCity || "") + "</td>\n                    <td>" + (_0x288b5b.searchState || "") + "</td>\n                    <td>" + (_0x288b5b.searchCountry || "") + "</td>\n                    <td>" + (_0x288b5b.searchResultType || "") + "</td>\n                    <td>" + (_0x288b5b.phoneUri || "") + "</td>\n                    <td>" + (_0x288b5b.internationalPhone || "") + "</td>\n                    <td>" + (_0x288b5b.streetNumber || "") + "</td>\n                    <td>" + (_0x288b5b.countryCode || "") + "</td>\n                    <td>" + (_0x288b5b.language || "") + "</td>\n                    <td>" + (_0x288b5b.locale || "") + "</td>\n                    <td>" + (_0x288b5b.googleMapsInternalId || "") + "</td>\n                    <td>" + (_0x288b5b.businessTypeId || "") + "</td>\n                    <!-- Instant Completeness Flags -->\n                    <td>" + (_0x288b5b.hasWebsite || "") + "</td>\n                    <td>" + (_0x288b5b.hasPhone || "") + "</td>\n                    <td>" + (_0x288b5b.hasHours || "") + "</td>\n                    <td>" + (_0x288b5b.hasSummary || _0x288b5b.hasDescription || "") + "</td>\n                    <td>" + (_0x288b5b.hasReviews || "") + "</td>\n                    <td class=\"col-deep-mode\">" + (_0x288b5b.hasServices || "") + "</td>\n        ";
      });
    }
    a0_0x24f1f7(a0_0xfc0d12, _0x4169e9.total, _0x4169e9.emailCount, _0x4169e9.phoneCount);
    a0_0x2f2fbb();
    setTimeout(() => {
      window.scrollTo(0, _0x22d687);
    }, 0);
  } catch (_0x5bfde9) {
    a0_0x3de107("Something went wrong displaying results. Try refreshing.", "error");
    a0_0x24f1f7(0, 0, 0, 0);
    a0_0x2f2fbb();
    setTimeout(() => {
      window.scrollTo(0, _0x22d687);
    }, 0);
  }
}
function a0_0x2f2fbb() {
  const _0x29d7e7 = parseInt(a0_0x1d1e14.textContent) || 0;
  a0_0x3c8944.textContent = "Page " + a0_0x134ac6 + " of " + a0_0x5716fb;
  a0_0x43ba86.disabled = a0_0x134ac6 <= 1;
  a0_0x3f55e1.disabled = a0_0x134ac6 >= a0_0x5716fb;
  if (_0x29d7e7 === 0 || a0_0x5716fb <= 1) {
    a0_0x3c6a52.classList.add("hidden");
  } else {
    a0_0x3c6a52.classList.remove("hidden");
  }
}
function a0_0x26b6ef(_0x1ae499) {
  const _0x16ef42 = _0x1ae499.trim();
  if (!_0x16ef42) {
    return null;
  }
  const _0x2881a9 = /\s+in\s+/i;
  const _0x1629c7 = _0x16ef42.match(_0x2881a9);
  if (_0x1629c7) {
    const _0x436bc5 = _0x1629c7.index;
    const _0x3ec6db = _0x1629c7[0].length;
    const _0x272a39 = _0x16ef42.substring(0, _0x436bc5).trim();
    const _0x97386 = _0x16ef42.substring(_0x436bc5 + _0x3ec6db).trim();
    if (_0x272a39 && _0x97386) {
      const _0x399cd2 = {
        searchTerm: _0x272a39,
        geoLocation: _0x97386
      };
      return _0x399cd2;
    }
  }
  const _0x4fcd5d = {
    searchTerm: _0x16ef42,
    geoLocation: ""
  };
  return _0x4fcd5d;
}
function buildCsv(_0x50ff02, _0x167348 = null) {
  if (!_0x50ff02 || _0x50ff02.length === 0) {
    return "";
  }
  const _0x112bcd = exportFields(_0x167348, _0x50ff02);
  const _0x49f72a = {
    keyword: "Keyword",
    name: "Name",
    fullAddress: "Full Address",
    streetAddress: "Street Address",
    city: "City",
    zip: "Zip",
    municipality: "Municipality",
    state: "State",
    country: "Country",
    timezone: "Timezone",
    phone: "Phone",
    phoneStandardFormat: "Phone Standard Format",
    website: "Website",
    cleanWebsiteUrl: "Clean Website URL",
    domain: "Domain",
    email1: "Email 1",
    email2: "Email 2",
    facebook: "Facebook",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    youtube: "YouTube",
    tiktok: "TikTok",
    twitter: "Twitter",
    yelp: "Yelp",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    pinterest: "Pinterest",
    snapchat: "Snapchat",
    firstCategory: "Category",
    secondCategory: "Second Category",
    claimedGoogleMyBusiness: "Claimed",
    reviewsCount: "Reviews Count",
    averageRating: "Average Rating",
    businessStatus: "Status",
    rating: "Rating",
    reviews: "Reviews",
    category: "Category",
    years: "Years",
    location: "Location",
    highlight: "Highlight",
    hours: "Hours",
    saturday: "Saturday",
    sunday: "Sunday",
    monday: "Monday",
    tuesday: "Tuesday",
    wednesday: "Wednesday",
    thursday: "Thursday",
    friday: "Friday",
    favicon_url: "Favicon URL",
    logo_url: "Logo URL",
    facebook_pixel_id: "Facebook Pixel ID",
    gtm_container_id: "GTM Container ID",
    latitude: "Latitude",
    longitude: "Longitude",
    coordinates: "Coordinates",
    placeId: "Place ID",
    googleFeatureId: "Google Feature ID",
    menuLink: "Menu Link",
    gmbUrl: "GMB URL",
    cid: "CID",
    googleKnowledgeUrl: "Google Knowledge URL",
    kgmid: "KGMID",
    photosPageUrl: "Photos Page URL",
    favicon: "Favicon",
    reviewUrl: "Review URL",
    utmSource: "UTM Source",
    utmMedium: "UTM Medium",
    utmCampaign: "UTM Campaign",
    accessibility: "Accessibility",
    serviceOptions: "Service Options",
    crowd: "Crowd",
    amenities: "Amenities",
    fromTheBusiness: "From Business",
    payments: "Payments",
    offerings: "Offerings",
    email1: "Email 1",
    email2: "Email 2",
    facebook: "Facebook",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    youtube: "YouTube",
    tiktok: "TikTok",
    twitter: "Twitter",
    yelp: "Yelp",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    pinterest: "Pinterest",
    snapchat: "Snapchat",
    favicon_url: "Favicon URL",
    logo_url: "Logo URL",
    facebook_pixel_id: "Facebook Pixel ID",
    gtm_container_id: "GTM Container ID"
  };
  const _0x1861cf = _0x112bcd.map(_0xfb1810 => _0x49f72a[_0xfb1810] || _0xfb1810);
  const _0x291b09 = _0x50ff02.map(_0x1191ea => {
    return _0x112bcd.map(_0x9fcca2 => {
      const _0xada44f = exportCell(_0x1191ea[_0x9fcca2]);
      return _0xada44f;
    });
  });
  const _0x29dd41 = _0xaa936 => {
    if (_0xaa936 === null || _0xaa936 === undefined) {
      return "";
    }
    let _0x44c76d = String(_0xaa936);
    _0x44c76d = _0x44c76d.replace(/"/g, "\"\"");
    if (/[\r\n]/.test(_0x44c76d) || _0x44c76d.includes(",") || _0x44c76d.includes("\"")) {
      _0x44c76d = "\"" + _0x44c76d + "\"";
    }
    return _0x44c76d;
  };
  const _0x298112 = [_0x1861cf.map(_0x29dd41).join(","), ..._0x291b09.map(_0x28764a => _0x28764a.map(_0x29dd41).join(","))].join("\n");
  return _0x298112;
}
function a0_0x24c19e(_0x577b4a, _0x4394b1, _0x34498b) {
  const _0x236ed5 = {
    type: _0x34498b
  };
  const _0x309006 = new Blob([_0x4394b1], _0x236ed5);
  const _0x16a3a7 = URL.createObjectURL(_0x309006);
  const _0x5e7392 = document.createElement("a");
  _0x5e7392.href = _0x16a3a7;
  _0x5e7392.download = _0x577b4a;
  document.body.appendChild(_0x5e7392);
  _0x5e7392.click();
  document.body.removeChild(_0x5e7392);
  URL.revokeObjectURL(_0x16a3a7);
  a0_0x3de107("Downloaded " + _0x577b4a, "success");
}
function a0_0x1ea0d1() {
  if (a0_0x482be5) {
    if (a0_0x37cd0e) {
      a0_0x246369.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i> Stopping...";
      a0_0x246369.disabled = true;
    } else {
      a0_0x246369.innerHTML = "<i class=\"fa-solid fa-stop\"></i> Stop";
      a0_0x246369.disabled = false;
    }
    a0_0x246369.classList.add("stop-state");
    if (a0_0x3cb78f) {
      const _0x5dfdfa = !navigator.onLine && a0_0x32ae94;
      a0_0x3c723b.disabled = _0x5dfdfa;
      a0_0x3c723b.innerHTML = "<i class=\"fa-solid fa-play\"></i> Resume";
      a0_0x3c723b.classList.remove("pause-state");
      a0_0x3c723b.classList.add("resume-state");
    } else {
      a0_0x3c723b.disabled = false;
      a0_0x3c723b.innerHTML = "<i class=\"fa-solid fa-pause\"></i> Pause";
      a0_0x3c723b.classList.remove("resume-state");
      a0_0x3c723b.classList.add("pause-state");
    }
  } else {
    a0_0x246369.textContent = "";
    a0_0x246369.innerHTML = "<i class=\"fa-solid fa-play\"></i> Scrape";
    a0_0x246369.disabled = !navigator.onLine;
    a0_0x246369.classList.remove("stop-state");
    a0_0x3c723b.disabled = true;
    a0_0x3c723b.innerHTML = "<i class=\"fa-solid fa-pause\"></i> Pause";
    a0_0x3c723b.classList.remove("pause-state", "resume-state");
  }
}
async function a0_0x5946df() {
  await a0_0xcbd692();
  const _0x2be393 = await a0_0xe6b0e8();
  a0_0x49e9fa = !!_0x2be393.autoSaveEnabled;
  a0_0x2e7017 = _0x2be393.autoSaveInterval || 100;
  a0_0x526dba = !!_0x2be393.autoDownloadOnComplete;
  a0_0x1e8961 = _0x2be393.customFilename || "";
  const _0x3701cd = (await readSetting("isLicensed")) || false;

  await a0_0x2bc63b(_0x3701cd);
}
async function a0_0x2bc63b(_0x1d41fd) {
  const _0xb6c28f = document.getElementById("scrape-website-btn");
  const _0x468f2f = document.getElementById("get-pro-btn");
  const _0x4ed668 = document.getElementById("ultra-mode-btn");
  if (_0xb6c28f) {
    if (_0x1d41fd) {
      _0xb6c28f.style.display = "inline-flex";
      if (_0x468f2f) {
        _0x468f2f.style.display = "none";
      }
      _0xb6c28f.disabled = false;
      _0xb6c28f.title = "Scrape websites for emails & social links";
      const _0xa55f9f = (await readSetting("scrapeWebsiteEnabled")) || false;
      const _0x1815d4 = "<i class=\"fa-solid fa-globe\"></i>";
      _0xb6c28f.innerHTML = _0x1815d4 + " Scrape Website " + (_0xa55f9f ? "(On)" : "(Off)");
      if (_0xa55f9f) {
        _0xb6c28f.classList.add("danger");
      } else {
        _0xb6c28f.classList.remove("danger");
      }
    } else {
      _0xb6c28f.style.display = "none";
      if (_0x468f2f) {
        _0x468f2f.style.display = "inline-flex";
        _0x468f2f.title = "Upgrade to PRO for website scraping";
      }
    }
  }
  if (_0x4ed668) {
    const _0x5da862 = "<i class=\"fa-solid fa-rocket\"></i>";
    if (_0x1d41fd) {
      _0x4ed668.style.display = "inline-flex";
      _0x4ed668.disabled = false;
      _0x4ed668.style.opacity = "1";
      _0x4ed668.style.cursor = "pointer";
      _0x4ed668.title = "Ultra Mode: up to 3× more leads";
      const _0x353884 = (await readSetting("ultraModeEnabled")) || false;
      _0x4ed668.innerHTML = _0x5da862 + " Ultra Mode " + (_0x353884 ? "(On)" : "(Off)");
      if (_0x353884) {
        _0x4ed668.classList.add("danger");
      } else {
        _0x4ed668.classList.remove("danger");
      }
    } else {
      _0x4ed668.style.display = "inline-flex";
      _0x4ed668.disabled = true;
      _0x4ed668.style.opacity = "0.6";
      _0x4ed668.style.cursor = "not-allowed";
      _0x4ed668.title = "Ultra Mode is a PRO feature";
      _0x4ed668.classList.remove("danger");
      _0x4ed668.innerHTML = _0x5da862 + " Ultra Mode <span class=\"premium-badge\" style=\"background:#f1c40f;color:#333;font-size:9px;font-weight:bold;padding:1px 5px;border-radius:6px;margin-left:4px;\">PRO</span>";
    }
  }
}
async function saveProcessedCount(_0x5287c5) {
  try {
    await saveSetting("totalLeadsProcessed", _0x5287c5);
  } catch (_0x4b0115) {
    console.error("Error saving total leads processed count:", _0x4b0115);
  }
}
async function runScraper(_0x5eacec = false) {
  if (!_0x5eacec) {
    a0_0x422d8a = 0;
    a0_0x91c423 = 0;
    a0_0xfc0d12 = 0;
    a0_0x34e4bf = 0;
    await saveProcessedCount(0);
    a0_0x402d06 = null;
  }
  let _0x3f7854 = 0;
  a0_0x51e55f = false;
  a0_0x32ae94 = false;
  a0_0x483e64 = false;
  a0_0x44847d = false;
  a0_0x51ac75 = false;
  if (!agencyAccess) {
    await a0_0x16b15f();
    if (a0_0x50c94e >= a0_0x4be070) {
      const _0x279d34 = a0_0x470c3b();
      a0_0x3de107("Free version daily limit reached (" + a0_0x4be070 + " leads). Please try again in " + _0x279d34 + " or activate a license.", "error", 0);
      a0_0x212b60("error");
      a0_0x37cd0e = true;
      a0_0x482be5 = false;
      a0_0x1ea0d1();
      a0_0x2aa007();
      return;
    }
  }
  try {
    await a0_0x2cbc0a();
  } catch (_0x4201ed) {
    console.error("[newtab.js] Failed to request wake lock:", _0x4201ed);
  }
  a0_0x1074e5 = [];
  a0_0x1c7dcd = 0;
  a0_0x362a6f = 0;
  let _0xa83f1b = {};
  try {
    _0xa83f1b = await a0_0xe6b0e8();
  } catch (_0x71ec74) {
    a0_0x3de107("Couldn't load settings, using defaults.", "warning");
    _0xa83f1b = {
      autoSaveEnabled: false,
      autoSaveInterval: 100,
      autoDownloadOnComplete: false,
      customFilename: ""
    };
  }
  const {
    autoSaveEnabled: _0x422f23,
    autoSaveInterval: _0x4e2ee3,
    autoDownloadOnComplete: _0x26a5fa,
    customFilename: _0x2deb6d
  } = _0xa83f1b;
  a0_0x212b60("warning");
  let _0x3a82c2 = 0;
  let _0x1eb1fd = null;
  let _0x738e03 = null;
  const [_0x1b97a1, _0x54c73f, _0x2835a4, _0x32ab09, _0x35edd1, _0x43ac06, _0x1e5e44] = await Promise.all([readSetting("usageCount"), readSetting("leadLimit"), readSetting("isLicensed"), readSetting("status"), readSetting("licenseKey"), readSetting("planTier"), readSetting("bonusCreditsRemaining")]);
  const _0x2a12fd = {
    usageCount: _0x1b97a1,
    leadLimit: _0x54c73f,
    isLicensed: _0x2835a4,
    status: _0x32ab09,
    licenseKey: _0x35edd1,
    planTier: _0x43ac06,
    bonusCreditsRemaining: _0x1e5e44
  };
  const _0xb52666 = _0x2a12fd;
  _0x3a82c2 = _0xb52666.usageCount ?? 0;
  _0x1eb1fd = _0xb52666.leadLimit;

  a0_0x4868dc = null;
  _0x738e03 = _0xb52666;
  if (agencyAccess) {} else {}
  if (a0_0x37cd0e) {
    try {
      await a0_0x25b0b0();
    } catch (_0xf7c182) {}
    a0_0x482be5 = false;
    a0_0x1ea0d1();
    a0_0x3de107("Scraping stopped due to license issue at session start.", "error", 0);
    return;
  }
  if (agencyAccess && a0_0x4868dc) {
    try {
      const _0x5c2200 = await a0_0x46f35e();
      const _0x541b14 = await a0_0x3f3dee(a0_0x4868dc, _0x5c2200, 0);
      if (!_0x541b14.success) {
        if (_0x541b14.unauthorized) {
          a0_0x3de107("License verification failed.", "error", 0);
        } else {
          a0_0x3de107("License verification failed.", "error", 0);
        }
        a0_0x37cd0e = true;
      }
    } catch (_0x32b2c3) {
      a0_0x3de107("License verification failed.", "error", 0);
      a0_0x37cd0e = true;
    }
  }
  if (a0_0x37cd0e) {
    try {
      await a0_0x25b0b0();
    } catch (_0xb4e29d) {}
    a0_0x482be5 = false;
    a0_0x1ea0d1();
    a0_0x3de107("Scraping stopped due to license issue at session start.", "error", 0);
    return;
  }
  if (!a0_0x402d06) {
    try {
      const _0x5edf11 = {
        leads: [],
        keywordCount: a0_0x30398f.length,
        note: ""
      };
      a0_0x402d06 = await a0_0x514741(_0x5edf11);
    } catch (_0x5b67cd) {
      console.error("Error creating history session:", _0x5b67cd);
    }
  } else {}
  while (a0_0x2056af < a0_0x30398f.length && !a0_0x37cd0e) {
    if (a0_0x3cb78f && a0_0x32ae94 && !a0_0x37cd0e) {}
    if (!agencyAccess && a0_0x50c94e >= a0_0x4be070) {
      a0_0x37cd0e = true;
      const _0x4da969 = a0_0x470c3b();
      a0_0x3de107("Free version daily limit reached (" + a0_0x4be070 + " leads). Please try again in " + _0x4da969 + " or activate a license.", "error", 0);
      a0_0x212b60("error");
      a0_0x483e64 = true;
      a0_0x2aa007();
      break;
    }
    a0_0x2d9654 = 1;
    a0_0xa43e33 = 0;
    a0_0x4fabca = 0;
    a0_0x25aeb4 = 1;
    try {
      const _0x1b8999 = await a0_0x4cfbd1();
      a0_0x24f1f7(a0_0xfc0d12, _0x1b8999.total, _0x1b8999.emailCount, _0x1b8999.phoneCount);
    } catch (_0x359186) {}
    const _0x2bc7a6 = a0_0x30398f[a0_0x2056af];
    const _0x4d43f9 = a0_0x26b6ef(_0x2bc7a6);
    a0_0x1c7dcd = 0;
    _0x3f7854 = 0;
    a0_0x509e1d = true;
    a0_0x7500fd = 0;
    if (_0x4d43f9) {
      const _0x5da40b = _0x4d43f9.geoLocation ? _0x4d43f9.searchTerm + " in " + _0x4d43f9.geoLocation : _0x4d43f9.searchTerm;
      a0_0x3de107("Keyword " + (a0_0x2056af + 1) + "/" + a0_0x30398f.length + ": Scraping " + _0x5da40b, "info", 5000);
      try {
        const _0x5ccbe2 = _0x1eb1fd;
        const _0x556931 = async _0x244693 => {
          if (_0x244693 && _0x244693.length > 0 && !a0_0x37cd0e) {
            try {
              if (a0_0x2056af === 0) {
                try {
                  const _0x201d05 = _0x244693.map(_0x571d76 => _0x571d76 && _0x571d76.website).filter(Boolean);
                  if (_0x201d05.length > 0) {
                    a0_0x7500fd += _0x201d05.length;
                    const _0x438c38 = _0x201d05.every(_0x2dabd3 => {
                      try {
                        return /(^|\/)aclk\?/i.test(_0x2dabd3) || /https?:\/\/www\.google\.[^\/]+\/aclk/i.test(_0x2dabd3);
                      } catch (_0x55258f) {
                        return false;
                      }
                    });
                    if (!_0x438c38) {
                      a0_0x509e1d = false;
                    }
                  }
                } catch (_0x1a1b60) {}
              }
              a0_0xfc0d12 += _0x244693.length;
              await saveProcessedCount(a0_0xfc0d12);
              const _0x1341dd = _0x244693.map(_0x1e70f6 => ({
                keyword: _0x5da40b || "N/A",
                ..._0x1e70f6
              }));
              const {
                added: _0x4a7662,
                skipped: _0x4a11a2
              } = await a0_0xc58642(_0x1341dd);
              _0x3f7854 += _0x4a7662;
              a0_0xa43e33++;
              if (!agencyAccess) {
                await a0_0xd2c601(_0x4a7662);
                if (a0_0x50c94e >= a0_0x4be070) {
                  const _0x13828a = a0_0x470c3b();
                  a0_0x3de107("Free version daily limit (" + a0_0x4be070 + " leads) reached. Please try again in " + _0x13828a + " or activate a license.", "error", 0);
                  a0_0x212b60("error");
                  a0_0x37cd0e = true;
                  a0_0x483e64 = true;
                  a0_0x2aa007();
                  return;
                }
                const _0x497753 = Math.max(0, a0_0x4be070 - a0_0x50c94e);
                a0_0x3de107("Free mode: " + _0x497753 + " leads remaining today out of " + a0_0x4be070, "info", 3000);
              }
              if (agencyAccess && _0x1eb1fd !== null && _0x1eb1fd !== Infinity) {
                const _0x8c01d4 = _0x3a82c2 + a0_0x91c423 + _0x3f7854;
                const _0x5bd872 = _0x738e03?.bonusCreditsRemaining || 0;
                if (_0x8c01d4 > _0x1eb1fd && _0x5bd872 <= 0) {
                  const _0x62f060 = _0x738e03?.planTier || "your";
                  a0_0x336625 = _0x1eb1fd;
                  a0_0x167cd1 = _0x62f060;
                  if (_0x62f060 === "Pro Trial") {
                    a0_0x3de107("⏸ Lead limit reached for 'Pro Trial' plan. <a href=\"https://boltscraper.com/google-maps-scraper/#pricing\" target=\"_blank\">Get a monthly/lifetime plan</a> to continue.", "warning", 0);
                  } else if (_0x62f060.includes("Lifetime")) {
                    a0_0x3de107("⏸ Monthly lead limit (" + _0x1eb1fd.toLocaleString() + ") reached for '" + _0x62f060 + "' plan. <span class=\"purchase-credits-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Purchase credits</span> or wait for your monthly reset — then click Resume.", "warning", 0);
                  } else if (window.licenseStatusResult && window.licenseStatusResult.subscriptionId || a0_0x167cd1 && a0_0x167cd1.toLowerCase().includes("monthly")) {
                    const _0x16c0e7 = await a0_0x1a64d9();
                    const _0x240aa1 = _0x16c0e7.cancelAtNextBillingDate === true;
                    const _0x255cdd = _0x16c0e7.cancelledAt !== null;
                    const _0x2e0484 = _0x16c0e7.expire ? a0_0x52bd5f(_0x16c0e7.expire) : a0_0x52bd5f(_0x16c0e7.licenseExpiry);
                    if (_0x255cdd) {
                      a0_0x3de107("⏸ Lead limit reached for '" + (_0x62f060 || "your") + "' plan. Subscription expires on " + (_0x2e0484 || "N/A") + ". <span class=\"purchase-credits-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Purchase credits</span> then click Resume.", "warning", 0);
                    } else if (_0x240aa1) {
                      a0_0x3de107("⏸ Lead limit reached for '" + (_0x62f060 || "your") + "' plan. Subscription cancels on " + (_0x2e0484 || "N/A") + ". <span class=\"purchase-credits-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Purchase credits</span> or <span class=\"manage-sub-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Resume Subscription</span> then click Resume.", "warning", 0);
                    } else {
                      a0_0x3de107("⏸ Lead limit reached for '" + (_0x62f060 || "your") + "' plan. Renews on " + (_0x2e0484 || "N/A") + ". <span class=\"purchase-credits-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Purchase credits</span> or <span class=\"manage-sub-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Change Plan</span> then click Resume.", "warning", 0);
                    }
                  } else {
                    a0_0x3de107("⏸ Lead limit reached for '" + (_0x62f060 || "your") + "' plan. <span class=\"purchase-credits-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Purchase credits</span> then click Resume to continue.", "warning", 0);
                  }
                  a0_0x44847d = true;
                  a0_0x3cb78f = true;
                  a0_0x51ac75 = true;
                  a0_0x1ea0d1();
                }
              }
              if (_0x422f23 && a0_0x482be5 && agencyAccess) {
                const _0x302595 = await a0_0xa7427f();
                if (Math.floor(a0_0x362a6f / _0x4e2ee3) < Math.floor(_0x302595 / _0x4e2ee3)) {
                  a0_0x3de107("Preparing auto-save data (" + _0x302595 + " leads)...", "info");
                  try {
                    const _0x4b45d0 = await a0_0x34ef6b();
                    if (_0x4b45d0.length > 0) {
                      let _0x4eee2a = "";
                      if (_0x2deb6d) {
                        _0x4eee2a = _0x2deb6d.replace(/[^\w-]/g, "_").toLowerCase();
                      } else if (a0_0x30398f.length > 0) {
                        _0x4eee2a = a0_0x30398f[0].replace(/[^\w-]/g, "_").toLowerCase();
                      } else {
                        const _0x29aaf0 = new Date().toISOString().replace(/[:.]/g, "-");
                        _0x4eee2a = "googlemaps_" + _0x29aaf0;
                      }
                      const _0x1f592f = _0x302595;
                      const _0x1506fa = _0x4eee2a + "_autosave_" + _0x1f592f + ".csv";
                      const _0x431877 = buildCsv(_0x4b45d0);
                      a0_0x24c19e(_0x1506fa, _0x431877, "text/csv;charset=utf-8;");
                      if (!agencyAccess) {
                        setTimeout(() => {
                          a0_0x3de107("Some fields are restricted in free mode (emails, social media, KGMID etc)", "info", 5000);
                        }, 2000);
                      }
                      a0_0x362a6f = _0x302595;
                    } else {
                      a0_0x3de107("Auto-save skipped: No data found in DB.", "info");
                      a0_0x362a6f = _0x302595;
                    }
                  } catch (_0x4dd0a4) {
                    a0_0x3de107("Auto-save failed. Your data is still available — export manually.", "warning");
                  }
                }
              }
              let _0x4b6468 = a0_0x134ac6 === a0_0x5716fb;
              const _0x30ac13 = await a0_0x4cfbd1();
              a0_0x24f1f7(a0_0xfc0d12, _0x30ac13.total, _0x30ac13.emailCount, _0x30ac13.phoneCount);
              if (a0_0x402d06) {
                const _0x37de5d = (a0_0x3e983e ? Date.now() - a0_0x3e983e : 0) + a0_0x34e4bf;
                try {
                  const _0x36bbd8 = await a0_0x34ef6b();
                  await a0_0x33e4ce(a0_0x402d06, _0x36bbd8, a0_0x30398f.length, "");
                } catch (_0xfb3b6c) {
                  console.warn("Could not update history incrementally:", _0xfb3b6c);
                }
                await a0_0x29703a({
                  historyId: a0_0x402d06,
                  keywords: a0_0x30398f,
                  currentIndex: a0_0x2056af,
                  totalLeads: _0x30ac13.total,
                  totalLeadsProcessed: a0_0xfc0d12,
                  uniqueLeads: a0_0x91c423 + _0x3f7854,
                  leadsScraped: a0_0x195e41,
                  elapsedTime: _0x37de5d,
                  gridIndex: a0_0x4fabca,
                  totalGrids: a0_0x25aeb4,
                  status: "active"
                });
              }
              a0_0x5716fb = Math.ceil(_0x30ac13.total / a0_0x512f20) || 1;
              a0_0x2f2fbb();
              await a0_0x438f67();
            } catch (_0x571b03) {
              a0_0x3de107("Error saving lead data. Try again.", "error");
            }
          }
        };
        const _0x4caf7a = async (_0x43b7fd, _0x13984c) => {
          a0_0x3de107("Keyword " + (a0_0x2056af + 1) + "/" + a0_0x30398f.length + ": Scraping " + _0x5da40b, "info", 0);
          if (_0x13984c) {
            if (_0x13984c.totalPages) {
              a0_0x2d9654 = Math.max(1, _0x13984c.totalPages);
            }
            if (_0x13984c.gridIndex !== undefined) {
              a0_0x4fabca = _0x13984c.gridIndex;
            }
            if (_0x13984c.totalGrids !== undefined) {
              a0_0x25aeb4 = Math.max(1, _0x13984c.totalGrids);
            }
            if (a0_0x4fabca + 1 > a0_0x25aeb4) {
              a0_0x25aeb4 = a0_0x4fabca + 1;
            }
            if (_0x13984c.currentPage !== undefined) {
              a0_0xa43e33 = _0x13984c.currentPage;
            }
            const _0x26702a = await a0_0x4cfbd1();
            a0_0x24f1f7(a0_0xfc0d12, _0x26702a.total, _0x26702a.emailCount, _0x26702a.phoneCount);
          }
        };
        await scrapeKeyword(_0x4d43f9.searchTerm, _0x4d43f9.geoLocation, _0x4caf7a, _0x556931, () => a0_0x37cd0e || a0_0x3cb78f, false);
        if (!agencyAccess) {
          try {
            await a0_0xd2c601();
            a0_0x3de107("Free mode: Completed keyword " + (a0_0x2056af + 1) + ". Daily usage: " + a0_0x50c94e + "/" + a0_0x4be070, "info", 3000);
            const _0x276fe2 = document.getElementById("license-notification");
            if (_0x276fe2) {
              const _0x5ea8a2 = _0x276fe2.querySelector("span");
              if (_0x5ea8a2) {
                _0x5ea8a2.innerHTML = "<i class=\"fa-solid fa-info-circle\"></i> <span style=\"color: var(--primary-color); font-weight: bold;\">Free Mode:</span> Limited to " + a0_0x4be070 + " leads per day (" + a0_0x50c94e + "/" + a0_0x4be070 + " Daily Usage)";
              }
            }
          } catch (_0x2a0f34) {}
        }
      } catch (_0x44c7db) {
        if (!navigator.onLine) {
          a0_0x3cb78f = true;
          a0_0x912877 = true;
          a0_0x32ae94 = true;
          try {
            if (a0_0x2056af < a0_0x30398f.length) {
              const _0xfe9d19 = a0_0x30398f[a0_0x2056af];
              const _0xc8413e = a0_0x26b6ef(_0xfe9d19);
              const _0x185410 = _0xc8413e.geoLocation ? _0xc8413e.searchTerm + " in " + _0xc8413e.geoLocation : _0xc8413e.searchTerm;
              const _0x5a5c91 = await a0_0xc8550e(_0x185410);
              if (_0x5a5c91 > 0) {
                console.log("Cleaned up " + _0x5a5c91 + " partial leads for keyword: " + _0x185410);
              }
            }
          } catch (_0x54f481) {
            console.error("Error cleaning up partial data on offline pause:", _0x54f481);
          }
          a0_0x3de107("Connection lost. Scraping paused — will resume automatically.", "warning", 0);
          a0_0x212b60("offline");
          a0_0x1ea0d1();
          try {
            await a0_0x25b0b0();
          } catch (_0x1fb1d5) {}
          while (a0_0x3cb78f && !a0_0x37cd0e) {
            await new Promise(_0x1290d0 => setTimeout(_0x1290d0, 1000));
            if (navigator.onLine && a0_0x32ae94) {
              a0_0x3cb78f = false;
              a0_0x32ae94 = false;
              a0_0x912877 = true;
              a0_0x3de107("Connection restored. Resuming scraping...", "success", 3000);
              a0_0x212b60("online");
              a0_0x1ea0d1();
              try {
                await a0_0x2cbc0a();
              } catch (_0x30c2dd) {}
              break;
            }
          }
          if (a0_0x37cd0e) {
            break;
          }
          continue;
        }
        if (!a0_0x37cd0e) {}
      }
    } else {
      a0_0x3de107("Skipping invalid keyword line: \"" + _0x2bc7a6 + "\"", "error", 4000);
    }
    if (agencyAccess && a0_0x30398f.length > 50 && (a0_0x2056af + 1) % 50 === 0 && a0_0x2056af < a0_0x30398f.length - 1) {
      try {
        const _0x277429 = await agencyPlan(true);
        if (!_0x277429 || !_0x277429.licensed) {
          a0_0x37cd0e = true;
          a0_0x39c077(_0x277429?.status || "Error", _0x277429?.expiry, null, null, null, null, null, false, null, null, null, null, null);
          break;
        } else {
          _0x738e03 = _0x277429;
          _0x1eb1fd = _0x277429.leadLimit;
          _0x3a82c2 = _0x277429.usageCount ?? 0;
          a0_0x39c077(_0x277429.status, _0x277429.expiry, _0x277429.planTier, _0x277429.leadLimit, _0x277429.usageCount, _0x277429.maxDevices, _0x277429.devicesUsed, _0x277429.cancelAtNextBillingDate || false, _0x277429.cancelledAt || null, _0x277429.dodoPaymentId || null, _0x277429.dodoCustomerId || null, _0x277429.customerName || null, _0x277429.bonusCreditsRemaining || null);
        }
      } catch (_0x489150) {
        a0_0x37cd0e = true;
        a0_0x39c077("Error", null, null, null, null, null, null, false, null, null, null, null, null);
        break;
      }
    }
    if (agencyAccess && a0_0x4868dc && _0x3f7854 > 0) {
      try {
        const _0x2cb686 = await a0_0x46f35e();
        const _0x5a0958 = await a0_0x3f3dee(a0_0x4868dc, _0x2cb686, _0x3f7854);
        if (!_0x5a0958.success) {
          if (_0x5a0958.unauthorized) {
            a0_0x3de107("License verification failed.", "error", 0);
            a0_0x37cd0e = true;
          } else {
            console.error("[Usage Update] Error: " + _0x5a0958.message);
          }
        } else {
          const _0x1b3aed = {};
          if (_0x5a0958.usageCount !== undefined) {
            _0x1b3aed.usageCount = _0x5a0958.usageCount;
          }
          if (_0x5a0958.bonusCreditsRemaining !== undefined) {
            _0x1b3aed.bonusCreditsRemaining = _0x5a0958.bonusCreditsRemaining;
          }
          if (Object.keys(_0x1b3aed).length > 0) {
            const _0x75a15c = Object.entries(_0x1b3aed).map(([_0x131ccc, _0x1cef0b]) => saveSetting(_0x131ccc, _0x1cef0b));
            await Promise.all(_0x75a15c);
          }
          if (_0x5a0958.usageCount !== undefined) {
            _0x3a82c2 = _0x5a0958.usageCount;
            if (_0x738e03) {
              _0x738e03.usageCount = _0x5a0958.usageCount;
            }
          }
          if (_0x5a0958.bonusCreditsRemaining !== undefined && _0x738e03) {
            _0x738e03.bonusCreditsRemaining = _0x5a0958.bonusCreditsRemaining;
            if (window.licenseStatusResult) {
              window.licenseStatusResult.bonusCreditsRemaining = _0x5a0958.bonusCreditsRemaining;
            }
          }
          if (_0x5a0958.limitExceeded) {
            const _0x4cab81 = _0x5a0958.bonusCreditsRemaining ?? _0x738e03?.bonusCreditsRemaining ?? 0;
            if (_0x4cab81 > 0) {
              console.log("[Usage Update] Plan limit reached but bonus credits remain, continuing...");
            } else {
              const _0x175584 = _0x738e03?.planTier || "your";
              a0_0x44847d = true;
              a0_0x3cb78f = true;
              a0_0x51ac75 = true;
              a0_0x3de107("⏸ Lead limit reached for '" + _0x175584 + "' plan. <span class=\"purchase-credits-link\" style=\"color:white;cursor:pointer;text-decoration:underline;\">Purchase credits</span> then click Resume to continue.", "warning", 0);
              a0_0x1ea0d1();
            }
          }
        }
      } catch (_0x38ae7d) {
        console.error("[Usage Update] Error calling processActivityMetrics: " + _0x38ae7d.message);
      }
    }
    a0_0x91c423 += _0x3f7854;
    _0x3f7854 = 0;
    if (!a0_0x37cd0e) {
      if (a0_0x402d06 && !a0_0x912877) {
        try {
          const _0x45a61d = await a0_0x34ef6b();
          await a0_0x33e4ce(a0_0x402d06, _0x45a61d, a0_0x30398f.length, "");
          const _0x188838 = (a0_0x3e983e ? Date.now() - a0_0x3e983e : 0) + a0_0x34e4bf;
          const _0x29c2f0 = {
            historyId: a0_0x402d06,
            keywords: a0_0x30398f,
            currentIndex: a0_0x2056af,
            totalLeads: _0x45a61d.length,
            totalLeadsProcessed: a0_0xfc0d12,
            uniqueLeads: a0_0x91c423,
            leadsScraped: a0_0x195e41,
            elapsedTime: _0x188838,
            gridIndex: 0,
            totalGrids: 1,
            status: "active"
          };
          await a0_0x29703a(_0x29c2f0);
        } catch (_0x45773d) {
          console.error("Error updating history/session after keyword completion:", _0x45773d);
        }
      }
      if (a0_0x3cb78f) {
        a0_0x3de107("Scraping paused. Click Resume to continue.", "info");
        a0_0x1ea0d1();
        while (a0_0x3cb78f && !a0_0x37cd0e) {
          await new Promise(_0x5ccba6 => setTimeout(_0x5ccba6, 1000));
        }
        if (a0_0x37cd0e) {
          break;
        }
      }
      if (!a0_0x3cb78f) {
        if (a0_0x912877) {
          a0_0x912877 = false;
          console.log("[Keyword Restart] Restarting current keyword due to resume flag");
        } else {
          a0_0x2056af++;
        }
      } else {
        console.log("[Keyword Progress] Still paused, not incrementing keyword index");
      }
      if (!agencyAccess && a0_0x50c94e >= a0_0x4be070) {
        a0_0x37cd0e = true;
        const _0x257dbf = a0_0x470c3b();
        a0_0x3de107("Free version daily limit reached (" + a0_0x4be070 + " leads). Please try again in " + _0x257dbf + " or activate a license.", "error", 0);
        a0_0x212b60("error");
        a0_0x483e64 = true;
      }
    }
  }
  if (a0_0x36cb36) {
    clearInterval(a0_0x36cb36);
  }
  a0_0x36cb36 = null;
  a0_0x52acde();
  if (a0_0x37cd0e) {
    a0_0x3de107("Scraping stopped. Saving results and syncing to cloud...", "info", 0);
  }
  try {
    const _0x1a882b = await a0_0x34ef6b();
    if (_0x1a882b.length > 0) {
      if (a0_0x402d06) {
        await a0_0x33e4ce(a0_0x402d06, _0x1a882b, a0_0x30398f.length, "");
      } else {
        const _0x493a71 = {
          leads: _0x1a882b,
          keywordCount: a0_0x30398f.length
        };
        await a0_0x514741(_0x493a71);
      }
    }
    if (a0_0x402d06) {
      const _0x2059c2 = await readSetting("googleAutoSyncEnabled");
      if (_0x2059c2 === true) {
        const _0x3af53c = {
          action: "triggerCloudSync",
          sessionId: a0_0x402d06
        };
        chrome.runtime.sendMessage(_0x3af53c);
      }
    }
    await a0_0x3bca45();
  } catch (_0x1e19ca) {
    console.warn("Warning: Could not save to history after completing all keywords:", _0x1e19ca);
  }
  try {
    await a0_0x25b0b0();
  } catch (_0x3f5cfa) {
    console.error("[newtab.js] Failed to release wake lock:", _0x3f5cfa);
  }
  try {
    await a0_0x438f67();
  } catch (_0x231862) {}
  const _0x30db35 = a0_0x482be5;
  a0_0x482be5 = false;
  try {
    const _0x439882 = await a0_0x4cfbd1();
    a0_0x24f1f7(a0_0xfc0d12, _0x439882.total, _0x439882.emailCount, _0x439882.phoneCount);
  } catch (_0x42c527) {}
  a0_0x1ea0d1();
  if (_0x30db35 && !a0_0x37cd0e && !a0_0x51e55f && !a0_0x44847d && a0_0x2056af >= a0_0x30398f.length && !a0_0x3cb78f && !a0_0x32ae94) {
    let _0x1926ed = {};
    try {
      const _0x554a4b = await a0_0x4cfbd1();
      const _0x2289d9 = {
        keywords: a0_0x30398f.length,
        totalLeadsProcessed: a0_0xfc0d12,
        uniqueLeadsAdded: a0_0x91c423,
        uniqueLeads: _0x554a4b.total,
        emailCount: _0x554a4b.emailCount || 0,
        time: a0_0x3d5ed6.textContent || "00:00"
      };
      _0x1926ed = _0x2289d9;
    } catch (_0xb9f63a) {}
    try {
      const _0x4e247d = await a0_0x50fbef();
      if (_0x4e247d && _0x1926ed.keywords !== undefined) {
        await a0_0x277e53(_0x1926ed, a0_0x91c423);
        const _0x4f6718 = await readSetting("telegramSendCsvEnabled");
        if (_0x4f6718 !== false) {
          const _0x4f1702 = await a0_0x34ef6b();
          if (_0x4f1702 && _0x4f1702.length > 0) {
            await a0_0x4ff192(_0x4f1702);
          }
        }
      }
    } catch (_0x165153) {}
    try {
      const _0x88525b = await a0_0xe6b0e8();
      const _0x451e81 = await agencyPlan(true);
      const _0x11927d = _0x451e81 && _0x451e81.licensed;
      if (_0x88525b.emailNotificationsEnabled && _0x88525b.recipientEmail && _0x11927d) {
        await a0_0x25a535(_0x1926ed);
      }
    } catch (_0x3e389d) {
      if (!navigator.onLine) {
        a0_0x3de107("Scraping finished, but failed to send email notification (offline).", "warning");
      }
    }
    if (_0x26a5fa && agencyAccess) {
      a0_0x3de107("Preparing final download...", "info");
      try {
        const _0x4bded3 = await a0_0x34ef6b();
        if (_0x4bded3.length > 0) {
          let _0x49549d = "";
          if (_0x2deb6d) {
            _0x49549d = _0x2deb6d.replace(/[^\w-]/g, "_").toLowerCase();
          } else if (a0_0x30398f.length > 0) {
            _0x49549d = a0_0x30398f[0].replace(/[^\w-]/g, "_").toLowerCase();
          } else {
            const _0x3b8ad9 = new Date().toISOString().replace(/[:.]/g, "-");
            _0x49549d = "googlemaps_" + _0x3b8ad9;
          }
          const _0x2b5a92 = _0x49549d + "_autosave_complete.csv";
          const _0x5ac019 = buildCsv(_0x4bded3);
          a0_0x24c19e(_0x2b5a92, _0x5ac019, "text/csv;charset=utf-8;");
          if (!agencyAccess) {
            setTimeout(() => {
              a0_0x3de107("Some fields are restricted in free mode (emails, social media, KGMID)", "info", 5000);
            }, 2000);
          }
        } else {
          a0_0x3de107("Auto-download skipped: No leads were scraped.", "info");
        }
      } catch (_0x3c5ae6) {
        a0_0x3de107("Download failed. Try the CSV button instead.", "error");
      }
    }
  }
  let _0x230a40 = "Scraping finished.";
  let _0x39ab77 = "success";
  let _0x5cfd51 = 0;
  let _0x5ebea7 = a0_0x2056af;
  let _0x3d2c0e = a0_0x30398f.length;
  try {
    const _0x397f48 = await a0_0xa7427f();
    if (a0_0x44847d) {
      const _0x5ee275 = window.licenseStatusResult?.bonusCreditsRemaining || 0;
      if (_0x5ee275 > 0) {
        _0x230a40 = "Scraping finished. Processed " + _0x5ebea7 + "/" + _0x3d2c0e + " keywords. Found " + _0x397f48.toLocaleString() + " leads.";
        _0x39ab77 = "success";
        a0_0x212b60("online");
      } else {
        if (a0_0x167cd1 === "Pro Trial") {
          _0x230a40 = "Stopped - Lead limit (" + (a0_0x336625 ? a0_0x336625.toLocaleString() : licenseStatusResult.leadLimit.toLocaleString()) + ") reached for 'Pro Trial' plan. <a href=\"https://boltscraper.com/google-maps-scraper/#pricing\" target=\"_blank\">Get a monthly/lifetime plan</a> to continue";
        } else if (a0_0x167cd1 && a0_0x167cd1.includes("Lifetime")) {
          const _0x103fc7 = await a0_0x1a64d9();
          const _0x5eac26 = a0_0x3b869d(_0x103fc7.periodStart);
          _0x230a40 = "Stopped - Monthly lead limit (" + (a0_0x336625 ? a0_0x336625.toLocaleString() : "N/A") + ") reached for '" + a0_0x167cd1 + "' plan. Please wait for your monthly credit reset (" + _0x5eac26 + ") or <span class=\"purchase-credits-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Purchase additional credits to extend your scraping capacity</span>.";
        } else if (window.licenseStatusResult && window.licenseStatusResult.subscriptionId || a0_0x167cd1 && a0_0x167cd1.toLowerCase().includes("monthly")) {
          const _0x431d8d = await a0_0x1a64d9();
          const _0x319ea8 = _0x431d8d.cancelAtNextBillingDate === true;
          const _0xed02d0 = _0x431d8d.cancelledAt !== null;
          const _0x588ca1 = _0x431d8d.expire ? a0_0x52bd5f(_0x431d8d.expire) : a0_0x52bd5f(_0x431d8d.licenseExpiry);
          if (_0xed02d0) {
            _0x230a40 = "Stopped - Monthly lead limit reached for '" + (a0_0x167cd1 || "your") + "' plan. Your subscription is cancelled and will expire on " + (_0x588ca1 || "N/A") + ". <span class=\"purchase-credits-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Purchase additional credits</span> to continue.";
          } else if (_0x319ea8) {
            _0x230a40 = "Stopped - Monthly lead limit reached for '" + (a0_0x167cd1 || "your") + "' plan. Your subscription is set to be cancelled at next renewal (" + (_0x588ca1 || "N/A") + "). <span class=\"purchase-credits-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Purchase additional credits</span>, or <span class=\"manage-sub-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Resume Subscription</span> to extend your scraping capacity.";
          } else {
            _0x230a40 = "Stopped - Monthly lead limit reached for '" + (a0_0x167cd1 || "your") + "' plan. Please wait for your subscription renewal (" + (_0x588ca1 || "N/A") + "), <span class=\"purchase-credits-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Purchase additional credits</span>, or <span class=\"manage-sub-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Change Plan</span> to extend your scraping capacity.";
          }
        } else {
          _0x230a40 = "Stopped - Monthly lead limit reached for '" + (a0_0x167cd1 || "your") + "' plan.";
        }
        _0x39ab77 = "warning";
        a0_0x212b60("warning");
      }
    } else if (a0_0x483e64) {
      const _0x42b723 = a0_0x470c3b();
      _0x230a40 = "Free version daily limit (" + a0_0x4be070 + " leads) reached. Please try again in " + _0x42b723 + " or activate a license.";
      _0x39ab77 = "error";
      a0_0x212b60("error");
      a0_0x2aa007();
    } else if (a0_0x51e55f) {
      _0x230a40 = "Scraping stopped due to lost connection. Check connection and try again.";
      _0x39ab77 = "error";
      a0_0x212b60("offline");
    } else if (a0_0x37cd0e && !agencyAccess && _0x5ebea7 === 1) {
      _0x230a40 = "Free version limit reached. Activate a license to scrape more.";
      _0x39ab77 = "error";
      a0_0x212b60("error");
    } else if (a0_0x37cd0e) {
      _0x230a40 = "Scraping stopped.";
      _0x39ab77 = "info";
      a0_0x212b60("unknown");
    } else {
      _0x230a40 = "Scraping finished. Processed " + _0x5ebea7 + "/" + _0x3d2c0e + " keywords. Found " + _0x397f48.toLocaleString() + " leads.";
      _0x39ab77 = "success";
      a0_0x212b60("online");
    }
  } catch (_0x201756) {
    if (a0_0x44847d) {
      const _0x273fca = window.licenseStatusResult?.bonusCreditsRemaining || 0;
      if (_0x273fca > 0) {
        _0x230a40 = "Scraping finished. Processed " + _0x5ebea7 + "/" + _0x3d2c0e + " keywords. Found " + finalCount.toLocaleString() + " leads.";
        _0x39ab77 = "success";
        a0_0x212b60("online");
      } else {
        if (a0_0x167cd1 === "Pro Trial") {
          _0x230a40 = "Stopped - Lead limit (" + (licenseStatusResult.leadLimit ? licenseStatusResult.leadLimit.toLocaleString() : "1000") + ") reached for 'Pro Trial' plan. <a href=\"https://boltscraper.com/google-maps-scraper/#pricing\" target=\"_blank\">Get a monthly/lifetime plan</a> to continue";
        } else if (a0_0x167cd1 && a0_0x167cd1.includes("Lifetime")) {
          const _0x3ca97c = licenseStatusResult?.leadLimit || "N/A";
          const _0x5ecd56 = licenseStatusResult?.nextResetDate ? new Date(licenseStatusResult.nextResetDate).toLocaleDateString() : "next month";
          _0x230a40 = "Stopped - Monthly lead limit (" + _0x3ca97c + ") reached for '" + a0_0x167cd1 + "' plan. Please wait for your lead limit reset (" + _0x5ecd56 + "), <span class=\"purchase-credits-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Purchase additional credits</span>, or <span class=\"upgrade-plan-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Upgrade Plan</span> to extend your scraping capacity.";
        } else if (window.licenseStatusResult && window.licenseStatusResult.subscriptionId || a0_0x167cd1 && a0_0x167cd1.toLowerCase().includes("monthly")) {
          const _0x94868d = licenseStatusResult?.leadLimit || "N/A";
          const _0x14bb9c = licenseStatusResult?.nextResetDate ? new Date(licenseStatusResult.nextResetDate).toLocaleDateString() : "next month";
          _0x230a40 = "Stopped - Monthly lead limit (" + _0x94868d + ") reached for '" + a0_0x167cd1 + "' plan. Please wait for your subscription renewal/lead limit reset (" + _0x14bb9c + ") or <span class=\"purchase-credits-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Purchase additional credits to extend your scraping capacity</span>.";
        } else {
          _0x230a40 = "Stopped - Lead limit reached for '" + (a0_0x167cd1 || "your") + "' plan.";
        }
        _0x39ab77 = "warning";
        a0_0x212b60("warning");
      }
    } else if (a0_0x483e64) {
      const _0xd97018 = a0_0x470c3b();
      _0x230a40 = "Free version daily limit (" + a0_0x4be070 + " leads) reached. Please try again in " + _0xd97018 + " or activate a license.";
      _0x39ab77 = "error";
      a0_0x212b60("error");
      a0_0x2aa007();
    } else if (a0_0x51e55f) {
      _0x230a40 = "Scraping stopped due to lost connection. Check connection and try again.";
      _0x39ab77 = "error";
      a0_0x212b60("offline");
    } else if (a0_0x37cd0e) {
      _0x230a40 = "Scraping stopped.";
      _0x39ab77 = "info";
      a0_0x212b60("unknown");
    } else {
      _0x230a40 = "Scraping finished.";
      _0x39ab77 = "success";
      a0_0x212b60("online");
    }
  }
  a0_0x3de107(_0x230a40, _0x39ab77, _0x5cfd51);
  if (!agencyAccess) {
    try {
      await a0_0x16b15f();
      a0_0x5c8656();
    } catch (_0x56f280) {}
  }
}
function downloadExcel(_0x2337c1, _0x31b6bc = null) {
  if (!window.XLSX) {
    a0_0x3de107("Excel library (xlsx.min.js) not loaded. Cannot export Excel.", "error");
    return;
  }
  const _0x48e6fe = exportFields(_0x31b6bc, _0x2337c1);
  const _0x162790 = {
    keyword: "Keyword",
    name: "Name",
    fullAddress: "Full Address",
    streetAddress: "Street Address",
    city: "City",
    zip: "Zip",
    municipality: "Municipality",
    state: "State",
    country: "Country",
    timezone: "Timezone",
    phone: "Phone",
    phoneStandardFormat: "Phone Standard Format",
    website: "Website",
    cleanWebsiteUrl: "Clean Website URL",
    domain: "Domain",
    email1: "Email 1",
    email2: "Email 2",
    facebook: "Facebook",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    youtube: "YouTube",
    tiktok: "TikTok",
    twitter: "Twitter",
    yelp: "Yelp",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    pinterest: "Pinterest",
    snapchat: "Snapchat",
    firstCategory: "Category",
    secondCategory: "Second Category",
    claimedGoogleMyBusiness: "Claimed",
    reviewsCount: "Reviews Count",
    averageRating: "Average Rating",
    rating: "Rating",
    reviews: "Reviews",
    category: "Category",
    years: "Years",
    businessStatus: "Status",
    location: "Location",
    highlight: "Highlight",
    hours: "Hours",
    saturday: "Saturday",
    sunday: "Sunday",
    monday: "Monday",
    tuesday: "Tuesday",
    wednesday: "Wednesday",
    thursday: "Thursday",
    friday: "Friday",
    favicon_url: "Favicon URL",
    logo_url: "Logo URL",
    facebook_pixel_id: "Facebook Pixel ID",
    gtm_container_id: "GTM Container ID",
    latitude: "Latitude",
    longitude: "Longitude",
    coordinates: "Coordinates",
    placeId: "Place ID",
    googleFeatureId: "Google Feature ID",
    menuLink: "Menu Link",
    gmbUrl: "GMB URL",
    cid: "CID",
    googleKnowledgeUrl: "Google Knowledge URL",
    kgmid: "KGMID",
    photosPageUrl: "Photos Page URL",
    favicon: "Favicon",
    reviewUrl: "Review URL",
    utmSource: "UTM Source",
    utmMedium: "UTM Medium",
    utmCampaign: "UTM Campaign",
    accessibility: "Accessibility",
    serviceOptions: "Service Options",
    crowd: "Crowd",
    amenities: "Amenities",
    fromTheBusiness: "From The Business",
    payments: "Payments",
    offerings: "Offerings",
    directions: "Directions",
    google_knowledge_url: "Google Knowledge URL",
    imageUrl: "Image",
    profileUrl: "Profile Page URL",
    servicesUrl: "Services Page URL",
    reviewsUrl: "Reviews Page URL",
    updatesUrl: "Updates Page URL",
    photosUrl: "Photos Page URL",
    google_place_id: "Google Place ID",
    google_feature_id: "Google Feature ID",
    google_maps_url: "Google Maps URL",
    street_address: "Street Address",
    complete_street_address: "Complete Address",
    website_url_clean: "Clean Website URL",
    utm_source: "UTM Source",
    utm_medium: "UTM Medium",
    utm_campaign: "UTM Campaign",
    website_tracking_id: "Website Tracking ID",
    business_cover_image_alt: "Image Alt Text",
    image_quality_params: "Image Quality",
    review_author_image: "Review Author Image",
    service_highlights: "Service Highlights",
    google_tracking_id: "Google Tracking ID",
    phone_tracking_attribution: "Phone Tracking",
    viewport_context: "Viewport Context",
    interaction_data: "Interaction Data",
    node_index: "Node Index",
    hveid_tracking: "HVEID Tracking",
    is_sponsored: "Is Sponsored",
    ad_type: "Ad Type",
    hours_status: "Hours Status",
    postal_code: "Postal Code",
    service_highlight: "Service Highlight",
    share_url: "Share URL"
  };
  const _0x5c2497 = _0x48e6fe.map(_0xf0482f => _0x162790[_0xf0482f] || _0xf0482f);
  const _0x4080a7 = _0x2337c1.map(_0x45c23c => {
    return _0x48e6fe.map(_0x49708b => {
      const _0x43a55d = exportCell(_0x45c23c[_0x49708b]);
      return _0x43a55d;
    });
  });
  try {
    const _0x2729dc = XLSX.utils.aoa_to_sheet([_0x5c2497, ..._0x4080a7]);
    const _0x2c88ac = _0x134cca => {
      switch (_0x134cca) {
        case "keyword":
          return {
            wch: 20
          };
        case "name":
          return {
            wch: 30
          };
        case "rating":
        case "reviews":
        case "years":
          return {
            wch: 8
          };
        case "category":
          return {
            wch: 25
          };
        case "businessStatus":
          return {
            wch: 15
          };
        case "location":
          return {
            wch: 20
          };
        case "highlight":
          return {
            wch: 30
          };
        case "phone":
          return {
            wch: 18
          };
        case "email1":
        case "email2":
          return {
            wch: 30
          };
        case "fullAddress":
          return {
            wch: 40
          };
        default:
          return {
            wch: 35
          };
      }
    };
    _0x2729dc["!cols"] = _0x48e6fe.map(_0x50c9d5 => _0x2c88ac(_0x50c9d5));
    const _0x3a5aaa = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(_0x3a5aaa, _0x2729dc, "Google Maps Leads");
    const _0x2d534b = _0x31b6bc ? "bolts_gmap_custom_export.xlsx" : "bolts_gmap_data.xlsx";
    XLSX.writeFile(_0x3a5aaa, _0x2d534b);
    if (!agencyAccess && _0x31b6bc?.some(_0x11e2d1 => RESTRICTED_FIELDS.includes(_0x11e2d1))) {
      a0_0x3de107("Downloaded " + _0x2337c1.length + " leads as Excel file (Some fields restricted in free mode)", "info");
    } else {
      a0_0x3de107("Downloaded " + _0x2337c1.length + " leads as Excel file", "success");
    }
  } catch (_0x425089) {
    a0_0x3de107("Couldn't create Excel file. Try CSV export instead.", "error");
  }
}
async function a0_0x5d271a(_0x458507 = "csv") {
  try {
    a0_0x3de107("Preparing custom export...", "info");
    const _0x2eff34 = document.querySelectorAll(".export-field:checked");
    const _0x2da7fa = Array.from(_0x2eff34).map(_0x49131b => _0x49131b.dataset.field);
    if (_0x2da7fa.length === 0) {
      a0_0x3de107("Please select at least one field to export.", "error");
      return;
    }
    const _0x477e07 = await a0_0x34ef6b();
    if (_0x477e07.length === 0) {
      a0_0x3de107("No data to export.", "info");
      return;
    }
    if (_0x458507 === "csv") {
      const _0x4d76ff = buildCsv(_0x477e07, _0x2da7fa);
      a0_0x24c19e("bolts_gmap_custom_export.csv", _0x4d76ff, "text/csv;charset=utf-8;");
    } else if (_0x458507 === "excel") {
      downloadExcel(_0x477e07, _0x2da7fa);
    }
  } catch (_0x3471e3) {
    a0_0x3de107("Custom export failed. Check your field selection and try again.", "error");
  }
}
async function a0_0x4675e6(_0x2a4543 = {}) {
  return true;
}
function a0_0x39c077(_0x52b923 = "Checking...", _0x5b5845 = null, _0x54004a = null, _0x3cb7f7 = null, _0x5b114a = null, _0x51ceab = null, _0x2405e7 = null, _0x171bfc = false, _0x444db6 = null, _0x290c8c = null, _0xf72ba6 = null, _0x15110f = null, _0x26a49a = null) {
  if (_0x52b923 === "Licensed") {
    if (_0x171bfc) {
      _0x52b923 = "Cancels at next billing";
    } else if (_0x444db6) {
      _0x52b923 = "Cancelled";
    }
  }
  if (!_0x15110f) {
    readSetting("customerName").then(_0x339f23 => {
      if (_0x339f23) {
        _0x26aaeb(_0x339f23);
      }
    });
  } else {
    _0x26aaeb(_0x15110f);
  }
  const _0x4607f3 = _0x52b923 === "Offline" && agencyAccess;
  const _0x3e1e81 = agencyAccess || _0x4607f3;
  if (a0_0x246369) {
    a0_0x246369.disabled = false;
  }
  if (a0_0x1ed7ff) {
    a0_0x1ed7ff.disabled = false;
  }
  if (a0_0x359a45) {
    a0_0x359a45.disabled = false;
  }
  if (a0_0x319a05) {
    a0_0x319a05.disabled = false;
  }
  if (a0_0x2751f9) {
    a0_0x2751f9.disabled = false;
  }
  const _0x30ba21 = document.getElementById("scrape-website-btn");
  if (_0x30ba21) {
    _0x30ba21.style.display = _0x3e1e81 ? "inline-flex" : "none";
    _0x30ba21.disabled = !_0x3e1e81;
    _0x30ba21.title = _0x3e1e81 ? "Scrape websites for emails & social links" : "Requires PRO license";
  }
  const _0x1bae1c = document.getElementById("ultra-mode-btn");
  if (_0x1bae1c) {
    const _0x496b2d = "<i class=\"fa-solid fa-rocket\"></i>";
    _0x1bae1c.style.display = "inline-flex";
    _0x1bae1c.disabled = !_0x3e1e81;
    _0x1bae1c.style.opacity = _0x3e1e81 ? "1" : "0.6";
    _0x1bae1c.style.cursor = _0x3e1e81 ? "pointer" : "not-allowed";
    _0x1bae1c.title = _0x3e1e81 ? "Ultra Mode: up to 3× more leads" : "Ultra Mode is a PRO feature";
    if (_0x3e1e81) {
      readSetting("ultraModeEnabled").then(_0x11497d => {
        _0x11497d = _0x11497d || false;
        _0x1bae1c.innerHTML = _0x496b2d + " Ultra Mode " + (_0x11497d ? "(On)" : "(Off)");
        if (_0x11497d) {
          _0x1bae1c.classList.add("danger");
        } else {
          _0x1bae1c.classList.remove("danger");
        }
      });
    } else {
      _0x1bae1c.innerHTML = _0x496b2d + " Ultra Mode <span class=\"premium-badge\" style=\"background:#f1c40f;color:#333;font-size:9px;font-weight:bold;padding:1px 5px;border-radius:6px;margin-left:4px;\">PRO</span>";
      _0x1bae1c.classList.remove("danger");
    }
  }
  const _0x1187e2 = document.getElementById("license-notification");
  if (_0x1187e2) {
    const _0x92d4d9 = document.getElementById("activate-license-btn-banner");
    if (!agencyAccess) {
      _0x1187e2.style.display = "block";
      const _0x3fdb6b = _0x1187e2.querySelector("span");
      if (_0x3fdb6b) {
        _0x3fdb6b.innerHTML = "<i class=\"fa-solid fa-info-circle\"></i> <span style=\"color: var(--primary-color); font-weight: bold;\">Free Mode:</span> Limited to " + a0_0x4be070 + " leads per day (" + a0_0x50c94e + "/" + a0_0x4be070 + " Daily Usage)";
      }
      if (_0x92d4d9) {
        _0x92d4d9.innerHTML = "<i class=\"fa-solid fa-key\"></i> Activate License";
        _0x92d4d9.replaceWith(_0x92d4d9.cloneNode(true));
        const _0x414c31 = document.getElementById("activate-license-btn-banner");
        if (_0x414c31) {
          _0x414c31.addEventListener("click", function () {
            const _0x44bc2b = document.getElementById("license-modal");
            if (_0x44bc2b) {
              _0x44bc2b.classList.add("show");
              window.updateModulePanel?.();
            }
          });
        }
      }
    } else if (_0x4607f3) {
      _0x1187e2.style.display = "block";
      const _0x36c113 = _0x1187e2.querySelector("span");
      if (_0x36c113) {
        _0x36c113.innerHTML = "<i class=\"fa-solid fa-wifi-slash\"></i> Offline Mode: Some features may be limited.";
      }
      if (_0x92d4d9) {
        _0x92d4d9.innerHTML = "<i class=\"fa-solid fa-sync\"></i> Check Connection";
        _0x92d4d9.replaceWith(_0x92d4d9.cloneNode(true));
        const _0x393eb6 = document.getElementById("activate-license-btn-banner");
        if (_0x393eb6) {
          _0x393eb6.addEventListener("click", function () {
            a0_0x58f77c(true);
            a0_0x15e1c8();
          });
        }
      }
    } else {
      _0x1187e2.style.display = "none";
    }
  }
  if (a0_0x5d2b05) {
    if (_0x52b923 === "Offline") {
      a0_0x5d2b05.textContent = _0x4607f3 ? "Licensed (Offline Mode)" : "Offline Mode";
      a0_0x5d2b05.className = "status-offline";
    } else {
      a0_0x5d2b05.textContent = _0x52b923;
      const _0x1ba50d = ["licensed", "unlicensed", "expired", "checking", "error", "inactive", "device inactive", "cancels at next billing", "cancelled"];
      const _0x1440e = _0x52b923.toLowerCase();
      if (_0x1ba50d.includes(_0x1440e)) {
        a0_0x5d2b05.className = "status-" + _0x1440e.replace(/\s+/g, "-");
      } else {
        a0_0x5d2b05.className = "status-licensed";
      }
    }
  }
  function _0x26aaeb(_0x6c9a58) {
    if (!_0x6c9a58) {
      return;
    }
    const _0x51b32b = document.getElementById("license-status-area");
    if (!_0x51b32b) {
      return;
    }
    let _0x368b20 = _0x51b32b.querySelector(".customer-name");
    if (!_0x368b20) {
      _0x368b20 = document.createElement("div");
      _0x368b20.className = "customer-name";
      if (_0x51b32b.firstChild) {
        _0x51b32b.insertBefore(_0x368b20, _0x51b32b.firstChild);
      } else {
        _0x51b32b.appendChild(_0x368b20);
      }
    }
    if (agencyAccess) {
      _0x368b20.textContent = "Welcome, " + _0x6c9a58 + "!";
    } else {
      _0x368b20.textContent = "License deactivated successfully.";
    }
  }
  if (a0_0x5ca1fb && a0_0x1a941a) {
    if (_0x52b923 === "Offline" && _0x4607f3) {
      a0_0x5ca1fb.style.display = "none";
    } else {
      const _0x176c59 = document.getElementById("license-expiry-label");
      if (_0x176c59) {
        if (_0x171bfc) {
          _0x176c59.textContent = "Expire";
        } else {
          readSetting("subscriptionId").then(_0x4c0fd1 => {
            const _0x570e8a = _0x4c0fd1 !== null && _0x4c0fd1 !== undefined;
            const _0x4d53be = _0x54004a && _0x54004a.toLowerCase().includes("monthly");
            _0x176c59.textContent = _0x570e8a || _0x4d53be ? "Next Billing" : "Expires";
          });
        }
      }
      if ((agencyAccess || _0x4607f3) && _0x5b5845) {
        a0_0x1a941a.textContent = new Date(_0x5b5845).toLocaleDateString();
        a0_0x5ca1fb.style.display = "block";
      } else if ((agencyAccess || _0x4607f3) && _0x5b5845 === null) {
        if (_0x3cb7f7 !== null && _0x3cb7f7 !== undefined) {
          readSetting("periodStart").then(_0x280b9f => {
            if (_0x280b9f) {
              const _0x9356ea = a0_0x3b869d(_0x280b9f);
              const _0x245d40 = document.getElementById("license-expiry-label");
              _0x245d40.textContent = "Resets";
              a0_0x1a941a.textContent = _0x9356ea + " (Credit Reset)";
            } else {
              const _0x2987fe = document.getElementById("license-expiry-label");
              _0x2987fe.textContent = "Expires";
              a0_0x1a941a.textContent = "Never (Lifetime)";
            }
          });
        } else {
          const _0x5074b4 = document.getElementById("license-expiry-label");
          _0x5074b4.textContent = "Expires";
          a0_0x1a941a.textContent = "Never (Lifetime)";
        }
        a0_0x5ca1fb.style.display = "block";
      } else {
        a0_0x5ca1fb.style.display = "none";
      }
    }
  }
  if (a0_0x1bac97 && a0_0x4d63b4) {
    if (_0x52b923 === "Offline" && _0x4607f3) {
      a0_0x1bac97.style.display = "none";
    } else if (_0x3e1e81 && _0x54004a) {
      a0_0x4d63b4.textContent = _0x54004a.charAt(0).toUpperCase() + _0x54004a.slice(1);
      a0_0x1bac97.style.display = "block";
    } else {
      a0_0x1bac97.style.display = "none";
    }
  }
  if (a0_0x1721d9 && a0_0x465bec) {
    if (_0x52b923 === "Offline" && _0x4607f3) {
      a0_0x1721d9.style.display = "none";
    } else if (_0x3e1e81 && (_0x5b114a !== undefined || _0x3cb7f7 !== undefined)) {
      if (_0x3cb7f7 === null) {
        a0_0x465bec.textContent = "Unlimited";
      } else {
        let _0x52b49b;
        if (_0x3cb7f7 === Infinity || _0x3cb7f7 === undefined) {
          _0x52b49b = "Unlimited";
        } else {
          const _0x225206 = typeof _0x3cb7f7 === "string" ? parseFloat(_0x3cb7f7) : _0x3cb7f7;
          _0x52b49b = isNaN(_0x225206) ? "Unlimited" : _0x225206.toLocaleString();
        }
        const _0x3ad4b7 = typeof _0x5b114a === "string" ? parseFloat(_0x5b114a) : _0x5b114a || 0;
        const _0x31afd9 = typeof _0x3cb7f7 === "string" ? parseFloat(_0x3cb7f7) : _0x3cb7f7 || 0;
        const _0x3dd85c = typeof _0x26a49a === "string" ? parseFloat(_0x26a49a) : _0x26a49a || 0;
        const _0x4d1c39 = _0x31afd9 - _0x3ad4b7;
        const _0x5dc0ec = Math.max(0, _0x4d1c39).toLocaleString();
        a0_0x465bec.textContent = _0x5dc0ec;
      }
      a0_0x1721d9.style.display = "block";
    } else {
      a0_0x1721d9.style.display = "none";
    }
  }
  const _0x5d1476 = document.getElementById("bonus-credit-info");
  const _0x317029 = document.getElementById("bonus-credit-count");
  if (_0x5d1476 && _0x317029) {
    if (_0x52b923 === "Offline" && _0x4607f3) {
      _0x5d1476.style.display = "none";
    } else if (_0x3e1e81 && _0x26a49a !== null && _0x26a49a !== undefined) {
      const _0x4bb23c = typeof _0x26a49a === "string" ? parseFloat(_0x26a49a) : _0x26a49a || 0;
      if (_0x4bb23c > 0) {
        _0x317029.textContent = Math.max(0, _0x4bb23c).toLocaleString();
        _0x5d1476.style.display = "block";
      } else {
        _0x5d1476.style.display = "none";
      }
    } else {
      _0x5d1476.style.display = "none";
    }
  }
  const _0x11c450 = document.getElementById("device-count-display");
  const _0x4a84c5 = document.getElementById("device-usage-value");
  if (_0x11c450 && _0x4a84c5) {
    if (_0x52b923 === "Offline" && _0x4607f3) {
      _0x11c450.style.display = "none";
    } else if (_0x3e1e81 && _0x51ceab !== null && _0x2405e7 !== null) {
      _0x4a84c5.textContent = _0x2405e7 + " / " + _0x51ceab;
      _0x11c450.style.display = "block";
    } else {
      _0x11c450.style.display = "none";
    }
  } else {}
  if (a0_0x3a52b6) {
    if (_0x3e1e81) {
      a0_0x3a52b6.style.display = "flex";
    } else {
      a0_0x3a52b6.style.display = "none";
    }
  }
  if (a0_0x4a9ad2) {
    const _0x2ced8c = _0x3e1e81 && _0x3cb7f7 !== null && _0x3cb7f7 !== undefined && _0x54004a && _0x54004a.toLowerCase() !== "pro trial";
    a0_0x4a9ad2.style.display = _0x2ced8c ? "flex" : "none";
  }
  if (a0_0x2d7b44) {
    const _0xe0670 = _0x5b5845 === null;
    const _0x541625 = _0x3e1e81 && _0xe0670;
    a0_0x2d7b44.style.display = _0x541625 ? "flex" : "none";
  }
  const _0x20ef55 = document.getElementById("upgrade-plan-btn");
  if (_0x20ef55) {
    const _0x45558a = _0x54004a ? _0x54004a.toLowerCase().replace(/\s+/g, "") : "";
    const _0x51e8c1 = _0x45558a === "starterlifetime" || _0x45558a === "prolifetime";
    const _0x3f171e = _0x3e1e81 && _0x51e8c1;
    _0x20ef55.style.display = _0x3f171e ? "flex" : "none";
  }
  if (agencyAccess || _0x4607f3) {
    if (a0_0x5cd086) {
      a0_0x5cd086.style.display = "none";
    }
    if (a0_0x10a9f7) {
      a0_0x10a9f7.style.display = "none";
    }
    if (a0_0x316ff4) {
      a0_0x316ff4.style.display = "none";
    }
    if (a0_0x44f579) {
      a0_0x44f579.style.display = "flex";
    }
    if (a0_0x599b5b) {
      a0_0x599b5b.disabled = true;
    }
    if (a0_0x4fb4d4) {
      a0_0x4fb4d4.innerHTML = "<i class=\"fa-solid fa-user-gear\"></i> Manage Subscription";
      a0_0x4fb4d4.classList.remove("warning");
      a0_0x4fb4d4.classList.add("secondary");
      readSetting("subscriptionId").then(_0xc4db45 => {
        const _0xd6e5a1 = _0xc4db45 !== null && _0xc4db45 !== undefined;
        const _0x3df865 = _0x54004a && _0x54004a.toLowerCase().includes("monthly");
        a0_0x4fb4d4.style.display = _0xd6e5a1 || _0x3df865 ? "flex" : "none";
      });
    }
    if (a0_0x5c6892) {
      a0_0x5c6892.style.display = _0x171bfc ? "flex" : "none";
    }
    const _0x227ac6 = document.getElementById("premium-features-info");
    if (_0x227ac6) {
      _0x227ac6.style.display = "none";
    }
    readSetting("licenseKey").then(_0x30024e => {
      if (a0_0x599b5b && _0x30024e) {
        a0_0x599b5b.value = _0x30024e;
      }
    });
  } else {
    if (a0_0x5cd086) {
      a0_0x5cd086.style.display = "flex";
    }
    if (a0_0x10a9f7) {
      a0_0x10a9f7.style.display = "flex";
    }
    if (a0_0x316ff4) {
      a0_0x316ff4.style.display = "flex";
    }
    if (a0_0x44f579) {
      a0_0x44f579.style.display = "none";
    }
    if (a0_0x4fb4d4) {
      a0_0x4fb4d4.style.display = "none";
    }
    if (a0_0x5c6892) {
      a0_0x5c6892.style.display = "none";
    }
    if (a0_0x599b5b) {
      a0_0x599b5b.disabled = false;
    }
    const _0x31182e = document.getElementById("premium-features-info");
    if (_0x31182e) {
      _0x31182e.style.display = "block";
    }
  }
  if (_0x52b923 === "Offline") {
    a0_0x212b60("offline");
  }
}
async function a0_0x15e1c8(_0x4256e9 = null) {
  if (!a0_0x7232f9) {
    return;
  }
  a0_0x5d2b05.innerHTML = "Checking... <span class=\"license-loading\"></span>";
  a0_0x5d2b05.className = "status-checking";
  a0_0x5ca1fb.style.display = "none";
  a0_0x1bac97.style.display = "none";
  a0_0x1721d9.style.display = "none";
  a0_0x4a789d.style.display = "none";
  a0_0x5e2b97.textContent = "";
  const _0xb3e744 = document.getElementById("license-actions-primary");
  const _0x8689e1 = document.getElementById("license-actions-secondary");
  const _0x3cb23d = document.getElementById("license-actions-loading");
  if (_0xb3e744) {
    _0xb3e744.style.display = "none";
  }
  if (_0x8689e1) {
    _0x8689e1.style.display = "none";
  }
  if (_0x3cb23d) {
    _0x3cb23d.style.display = "block";
  }
  try {
    if (!_0x4256e9) {
      if (!navigator.onLine) {
        const [_0x2e1863, _0x3b2c90, _0x1a9608, _0x3ead54, _0x24d802, _0x325a76, _0x1bf0e2, _0x1b3a0f, _0x35564f] = await Promise.all([readSetting("isLicensed"), readSetting("licenseExpiry"), readSetting("planTier"), readSetting("leadLimit"), readSetting("usageCount"), readSetting("maxDevices"), readSetting("devicesUsed"), readSetting("cancelAtNextBillingDate"), readSetting("bonusCreditsRemaining")]);
        const _0x1a6e17 = _0x2e1863;
        const _0x592284 = _0x1a9608;
        const _0x2c9b96 = _0x1b3a0f;
        const _0x171a48 = _0x35564f;
        if (_0x1a6e17) {
          a0_0x44f579.style.display = "block";
        }
        a0_0x39c077("Offline", _0x3b2c90, _0x592284, _0x3ead54, _0x24d802, _0x325a76, _0x1bf0e2, _0x2c9b96 || false, null, null, null, null, _0x171a48 || null);
        if (_0x3cb23d) {
          _0x3cb23d.style.display = "none";
        }
        if (_0xb3e744) {
          _0xb3e744.style.display = "flex";
        }
        if (_0x8689e1 && _0x1a6e17) {
          _0x8689e1.style.display = "flex";
        }
        return;
      }
      const _0x50b270 = await a0_0x46f35e();
      a0_0x198a52 = _0x50b270;
      if (a0_0xdebbdf) {
        if (_0x3cb23d) {
          _0x3cb23d.style.display = "none";
        }
        if (_0xb3e744) {
          _0xb3e744.style.display = "flex";
        }
        return;
      }
      _0x4256e9 = await agencyPlan(true);
    }

    a0_0x8b746 = true;
    const [_0x267d15, _0x3a1dca, _0x26da1f] = await Promise.all([readSetting("cancelAtNextBillingDate"), readSetting("cancelledAt"), readSetting("subscriptionId")]);
    a0_0x39c077(_0x4256e9.status, _0x4256e9.expiry, _0x4256e9.planTier, _0x4256e9.leadLimit, _0x4256e9.usageCount, _0x4256e9.maxDevices, _0x4256e9.devicesUsed, _0x267d15 || false, _0x3a1dca || null, null, null, null, _0x4256e9.bonusCreditsRemaining || null);
    a0_0x316ff4.style.display = "block";
    a0_0x5cd086.style.display = "block";
    a0_0x10a9f7.style.display = "none";
    a0_0x44f579.style.display = "none";
    if (_0x4256e9.status === "Licensed" || _0x267d15 && _0x4256e9.status === "Licensed") {
      a0_0x316ff4.style.display = "none";
      a0_0x5cd086.style.display = "none";
      a0_0x44f579.style.display = "block";
    } else if (_0x4256e9.status === "Expired" || _0x4256e9.status === "Inactive") {
      a0_0x316ff4.style.display = "block";
      a0_0x5cd086.style.display = "block";
      a0_0x10a9f7.style.display = "block";
      a0_0x44f579.style.display = "none";
      if (a0_0x198a52 && _0x4256e9.key) {
        a0_0x175103(a0_0x198a52).catch(_0x11785d => console.error("Auto-deactivation failed:", _0x11785d));
      }
    } else if (_0x4256e9.status === "Offline") {
      a0_0x5d2b05.className = "status-offline";
      a0_0x316ff4.style.display = _0x4256e9.key ? "block" : "none";
      a0_0x5cd086.style.display = "block";
      a0_0x10a9f7.style.display = "block";
      a0_0x44f579.style.display = _0x4256e9.licensed ? "block" : "none";
    } else {
      a0_0x5d2b05.className = "status-licensed";
      a0_0x316ff4.style.display = "block";
      a0_0x5cd086.style.display = "block";
      a0_0x10a9f7.style.display = "block";
      a0_0x44f579.style.display = "none";
    }
    if (_0x3cb23d) {
      _0x3cb23d.style.display = "none";
    }
    if (_0xb3e744) {
      _0xb3e744.style.display = "flex";
    }
    if (_0x8689e1 && _0x4256e9.licensed) {
      _0x8689e1.style.display = "flex";
    }
    if ((_0x4256e9.licensed || _0x4256e9.status === "Offline") && _0x4256e9.key) {
      a0_0x599b5b.value = _0x4256e9.key;
      a0_0x599b5b.disabled = true;
    } else {
      a0_0x599b5b.value = "";
      a0_0x599b5b.disabled = false;
    }
  } catch (_0x467906) {
    if (!navigator.onLine) {
      try {
        const _0x3c852c = await a0_0x1a64d9();
        if (_0x3c852c && _0x3c852c.licensed) {
          a0_0x39c077("Offline", _0x3c852c.expiry, _0x3c852c.planTier, _0x3c852c.leadLimit, _0x3c852c.usageCount, _0x3c852c.maxDevices, _0x3c852c.devicesUsed, _0x3c852c.cancelAtNextBillingDate, _0x3c852c.cancelledAt, _0x3c852c.dodoPaymentId, _0x3c852c.dodoCustomerId, _0x3c852c.customerName, _0x3c852c.bonusCreditsRemaining);
          a0_0x5d2b05.className = "status-offline";

        } else {
          a0_0x5d2b05.textContent = "Offline Mode";
          a0_0x5d2b05.className = "status-offline";

        }
      } catch (_0x16ec22) {
        a0_0x5d2b05.textContent = "Offline Mode";
        a0_0x5d2b05.className = "status-offline";

      }
    } else {
      a0_0x5d2b05.textContent = "Error";
      a0_0x5d2b05.className = "status-error";

    }
    a0_0x8b746 = true;
    if (_0x3cb23d) {
      _0x3cb23d.style.display = "none";
    }
    if (_0xb3e744) {
      _0xb3e744.style.display = "flex";
    }
  }
}
async function a0_0x1e07ac() {
  const _0x5e13f4 = await readSetting("isLicensed");

  a0_0x1ea0d1();
  a0_0x3894b4();
  let _0x2ebd55 = null;
  a0_0x1d0929.textContent = "0.0%";
  const _0x2dee24 = document.querySelector(".stats-info p:has(> #scrapingProgress)");
  if (_0x2dee24) {
    _0x2dee24.style.setProperty("--progress-width", "0%");
  }
  a0_0x482be5 = false;
  a0_0x37cd0e = false;
  a0_0x2056af = 0;
  a0_0xa43e33 = 0;
  a0_0x2d9654 = 1;
  try {
    const _0x12d41a = await readSetting("totalLeadsProcessed");
    if (_0x12d41a !== undefined && _0x12d41a !== null) {
      a0_0xfc0d12 = _0x12d41a;
    }
  } catch (_0x3f1851) {
    console.error("[Init] Error loading total leads processed:", _0x3f1851);
    a0_0xfc0d12 = 0;
  }
  try {
    a0_0x198a52 = await a0_0x46f35e();
  } catch (_0x4ead2a) {
    a0_0x3de107("Critical Error: Could not initialize device ID for licensing.", "error", 0);

    a0_0x8b746 = true;
    a0_0x39c077("Error", null, null, null, null, null, null, false, null, null, null, null, null);
  }
  if (a0_0x198a52) {
    try {
      if (!navigator.onLine) {
        const [_0x549793, _0x22a9f2, _0x424b0e, _0x318dd8, _0x4dc011, _0x4af3d8, _0x323c13, _0x489c85, _0x4d3f5a, _0xd80af] = await Promise.all([readSetting("isLicensed"), readSetting("licenseExpiry"), readSetting("planTier"), readSetting("leadLimit"), readSetting("usageCount"), readSetting("maxDevices"), readSetting("devicesUsed"), readSetting("cancelAtNextBillingDate"), readSetting("cancelledAt"), readSetting("bonusCreditsRemaining")]);
        const _0x4b9ada = _0x549793;
        if (_0x4b9ada) {

          a0_0x39c077("Offline", _0x22a9f2, _0x424b0e, _0x318dd8, _0x4dc011, _0x4af3d8, _0x323c13, _0x489c85 || false, _0x4d3f5a || null, null, null, null, _0xd80af);
        } else {

          a0_0x39c077("Unlicensed", null, null, null, null, null, null, false, null, null, null, null, null);
        }
      } else {
        _0x2ebd55 = await agencyPlan(true);

        a0_0x39c077(_0x2ebd55.status, _0x2ebd55.expiry, _0x2ebd55.planTier, _0x2ebd55.leadLimit, _0x2ebd55.usageCount, _0x2ebd55.maxDevices, _0x2ebd55.devicesUsed, _0x2ebd55.cancelAtNextBillingDate || false, _0x2ebd55.cancelledAt || null);
        a0_0x8b746 = true;
      }
    } catch (_0x2eb438) {

      a0_0x39c077("Error", null, null, null, null, null, null, false, null, null, null, null, null);
      a0_0x8b746 = true;
    }
  } else {

    a0_0x39c077("Error", null, null, null, null, null, null, false, null, null, null, null, null);
    a0_0x8b746 = true;
  }
  try {
    await a0_0x518a1f();
    await a0_0x438f67();
  } catch (_0x27eece) {
    a0_0x3de107("Error initializing database. Some features might not work.", "error");
    a0_0x24f1f7(0, 0, 0, 0);
    a0_0x2f2fbb();
  }
  try {
    const _0x410051 = await a0_0x4cfbd1();
    a0_0x24f1f7(a0_0xfc0d12, _0x410051.total, _0x410051.emailCount, _0x410051.phoneCount);
  } catch (_0xdcb317) {
    a0_0x24f1f7(a0_0xfc0d12, 0, 0, 0);
  }
  a0_0x1ed7ff.addEventListener("input", async () => {
    try {
      const _0x61d8e7 = await a0_0x4cfbd1();
      a0_0x24f1f7(a0_0xfc0d12, _0x61d8e7.total, _0x61d8e7.emailCount, _0x61d8e7.phoneCount);
    } catch (_0x1a113f) {}
  });
  if (!navigator.onLine) {
    a0_0xfbd636(false);
  } else {
    a0_0x212b60("unknown");
    a0_0x58f77c();
    setInterval(a0_0x58f77c, 30000);
  }
  window.addEventListener("online", function () {
    a0_0xfbd636(true);
    a0_0x3de107("Connection restored. Scraping is now available.", "success", 4000);
    if (a0_0x3cb78f && a0_0x32ae94 && a0_0x482be5) {
      a0_0x3cb78f = false;
      a0_0x32ae94 = false;
      a0_0x912877 = true;
      a0_0x3de107("Connection restored. Auto-resuming scraping...", "success", 3000);
      a0_0x212b60("online");
      a0_0x1ea0d1();
      try {
        a0_0x2cbc0a();
      } catch (_0xb28435) {}
    }
    a0_0x15e1c8();
  });
  window.addEventListener("offline", function () {
    a0_0xfbd636(false);
    if (a0_0x482be5 && !a0_0x3cb78f) {
      a0_0x3cb78f = true;
      a0_0x912877 = true;
      a0_0x32ae94 = true;
      a0_0x3de107("Connection lost. Auto-pausing scraping...", "info", 0);
      a0_0x212b60("offline");
      a0_0x1ea0d1();
      try {
        a0_0x25b0b0();
      } catch (_0x57c392) {}
    }
  });
  a0_0x1ea0d1();
  const _0x53e4bd = await a0_0x50fbef();
  if (_0x53e4bd) {
    a0_0x59d0bb = a0_0x16bef4;
    a0_0x1ac11e(a0_0x59d0bb);
  } else {}
  try {
    const _0x106867 = await a0_0xe6b0e8();
    const _0x5de27c = _0x106867.scraperName || "Bolt Scraper";
    chrome.tabs.getCurrent(_0x40828c => {
      if (_0x40828c && _0x40828c.id) {
        const _0x2225e4 = {
          action: "registerTab",
          tabId: _0x40828c.id,
          scraperName: _0x5de27c
        };
        chrome.runtime.sendMessage(_0x2225e4);
      } else {}
    });
  } catch (_0x6775f2) {}
  await a0_0x16b15f();
  const _0x207785 = document.getElementById("upload-csv-btn");
  const _0x16ee49 = document.getElementById("csv-file-input");
  const _0x30ded2 = document.getElementById("scrape-website-btn");
  const _0x36edd5 = document.getElementById("get-pro-btn");
  if (_0x207785) {
    _0x207785.addEventListener("click", () => {
      _0x16ee49.click();
    });
  }
  if (_0x16ee49) {
    _0x16ee49.addEventListener("change", a0_0x3d01d9);
  }
  if (_0x30ded2) {
    try {
      const [_0x390b13, _0x33f172] = await Promise.all([readSetting("isLicensed"), readSetting("scrapeWebsiteEnabled")]);
      const _0x57729c = _0x390b13 || false;
      const _0x4c2cec = _0x33f172 || false;
      if (_0x57729c) {
        _0x30ded2.style.display = "inline-flex";
        if (_0x36edd5) {
          _0x36edd5.style.display = "none";
        }
        _0x30ded2.disabled = false;
        _0x30ded2.title = "Scrape websites for emails & social links (affects speed)";
        const _0x27aa34 = "<i class=\"fa-solid fa-globe\"></i>";
        _0x30ded2.innerHTML = _0x27aa34 + " Scrape Website " + (_0x4c2cec ? "(On)" : "(Off)");
        if (_0x4c2cec) {
          _0x30ded2.classList.add("danger");
        }
        _0x30ded2.addEventListener("click", async () => {
          if (a0_0x482be5) {
            a0_0x3de107("Cannot change setting while scraping is active.", "warning", 2500);
            return;
          }
          const _0x10dd97 = (await readSetting("scrapeWebsiteEnabled")) || false;
          const _0x40ac62 = !_0x10dd97;
          if (_0x40ac62) {
            try {
              await a0_0x4675e6();
            } catch (_0xcbcdee) {
              a0_0x3de107("Permission denied: " + _0xcbcdee.message, "error", 5000);
              return;
            }
          }
          await saveSetting("scrapeWebsiteEnabled", _0x40ac62);
          _0x30ded2.innerHTML = _0x27aa34 + " Scrape Website " + (_0x40ac62 ? "(On)" : "(Off)");
          if (_0x40ac62) {
            _0x30ded2.classList.add("danger");
            a0_0x3de107("Website scraping enabled.", "info", 3000);
          } else {
            _0x30ded2.classList.remove("danger");
            a0_0x3de107("Website scraping disabled.", "info", 2500);
          }
        });
      } else {
        _0x30ded2.style.display = "none";
        if (_0x36edd5) {
          _0x36edd5.style.display = "inline-flex";
          _0x36edd5.addEventListener("click", () => {
            window.open("https://boltscraper.com/google-maps-scraper/#trial", "_blank");
          });
        }
      }
    } catch (_0x5d4021) {}
  }
  const _0x5606bf = document.getElementById("ultra-mode-btn");
  if (_0x5606bf) {
    try {
      const [_0x2192ef, _0x1d5655] = await Promise.all([readSetting("isLicensed"), readSetting("ultraModeEnabled")]);
      const _0x1f4434 = _0x2192ef || false;
      const _0x523817 = _0x1d5655 || false;
      const _0x3bbad5 = "<i class=\"fa-solid fa-rocket\"></i>";
      if (_0x1f4434) {
        _0x5606bf.style.display = "inline-flex";
        _0x5606bf.disabled = false;
        _0x5606bf.title = "Ultra Mode: up to 3× more leads";
        _0x5606bf.innerHTML = _0x3bbad5 + " Ultra Mode " + (_0x523817 ? "(On)" : "(Off)");
        if (_0x523817) {
          _0x5606bf.classList.add("danger");
        }
        _0x5606bf.addEventListener("click", async () => {
          if (a0_0x482be5) {
            a0_0x3de107("Cannot change setting while scraping is active.", "warning", 2500);
            return;
          }
          const _0x19cd41 = (await readSetting("ultraModeEnabled")) || false;
          const _0x3bcd04 = !_0x19cd41;
          if (_0x3bcd04) {
            try {
              await a0_0x4675e6();
            } catch (_0x52dc6a) {
              a0_0x3de107("Ultra Mode denied: " + _0x52dc6a.message, "error", 5000);
              return;
            }
          }
          await saveSetting("ultraModeEnabled", _0x3bcd04);
          _0x5606bf.innerHTML = _0x3bbad5 + " Ultra Mode " + (_0x3bcd04 ? "(On)" : "(Off)");
          if (_0x3bcd04) {
            _0x5606bf.classList.add("danger");
            a0_0x3de107("Ultra Mode enabled — up to 3× more leads.", "info", 3000);
          } else {
            _0x5606bf.classList.remove("danger");
            a0_0x3de107("Ultra Mode disabled.", "info", 2500);
          }
        });
      } else {
        _0x5606bf.style.display = "inline-flex";
        _0x5606bf.disabled = true;
        _0x5606bf.title = "Ultra Mode requires a PRO license";
        _0x5606bf.innerHTML = _0x3bbad5 + " Ultra Mode <span class=\"premium-badge\" style=\"background:#f1c40f;color:#333;font-size:9px;font-weight:bold;padding:1px 5px;border-radius:6px;margin-left:4px;\">PRO</span>";
        _0x5606bf.style.opacity = "0.6";
        _0x5606bf.style.cursor = "not-allowed";
        if (_0x523817) {
          await saveSetting("ultraModeEnabled", false);
        }
        _0x5606bf.addEventListener("click", () => {
          window.open("https://boltscraper.com/google-maps-scraper/#trial", "_blank");
        });
      }
    } catch (_0x557581) {}
  }
  const _0x4e5bd0 = document.getElementById("scrape-mode-btn");
  if (_0x4e5bd0) {
    try {
      const _0x5d0a25 = (await readSetting("isLicensed")) || false;
      const _0xee9868 = (await readSetting("deepModeEnabled")) || false;
      let _0x3ce722 = _0x5d0a25 && _0xee9868;
      if (_0x3ce722) {
        _0x4e5bd0.style.display = "inline-flex";
        readSetting("scrapeMode").then(_0x8ee336 => {
          _0x37741e(_0x8ee336 || "fast");
        });
        _0x4e5bd0.addEventListener("click", async () => {
          if (a0_0x482be5) {
            a0_0x3de107("Cannot change mode while scraping is active.", "warning", 2500);
            return;
          }
          const _0xe836f5 = (await readSetting("scrapeMode")) || "fast";
          const _0x5c0044 = _0xe836f5 === "fast" ? "deep" : "fast";
          if (_0x5c0044 === "deep") {
            try {
              await a0_0x4675e6({
                checkDeepMode: true
              });
            } catch (_0x3c9d71) {
              a0_0x3de107("Deep Mode denied: " + _0x3c9d71.message, "error", 5000);
              _0x4e5bd0.style.display = "none";
              await saveSetting("scrapeMode", "fast");
              _0x37741e("fast");
              return;
            }
          }
          await saveSetting("scrapeMode", _0x5c0044);
          _0x37741e(_0x5c0044);
          if (_0x5c0044 === "deep") {
            a0_0x3de107("Deep Mode enabled — Extracts Place Cards & GMB attributes.", "info", 3500);
          } else {
            a0_0x3de107("Fast Mode enabled — Maximum speed (~20 leads/sec).", "info", 2500);
          }
        });
      } else {
        _0x4e5bd0.style.display = "none";
        await saveSetting("scrapeMode", "fast");
        _0x37741e("fast");
      }
    } catch (_0x2afc5b) {
      _0x4e5bd0.style.display = "none";
    }
  }
  function _0x37741e(_0x17d75a) {
    if (!_0x4e5bd0) {
      return;
    }
    if (_0x17d75a === "deep") {
      _0x4e5bd0.innerHTML = "<i class=\"fa-solid fa-magnifying-glass\"></i> Mode: Deep";
      _0x4e5bd0.classList.add("active");
      document.body.classList.remove("scrape-mode-fast");
      document.body.classList.add("scrape-mode-deep");
    } else {
      _0x4e5bd0.innerHTML = "<i class=\"fa-solid fa-bolt\"></i> Mode: Fast";
      _0x4e5bd0.classList.remove("active");
      document.body.classList.remove("scrape-mode-deep");
      document.body.classList.add("scrape-mode-fast");
    }
    if (typeof a0_0x438f67 === "function") {
      a0_0x438f67().catch(() => {});
    }
  }
  const _0x32941d = document.getElementById("keyword-gen-btn");
  if (_0x32941d) {
    _0x32941d.addEventListener("click", () => {
      window.open("https://boltscraper.com/keywords-generator", "_blank");
    });
  }
  await a0_0x15e1c8(_0x2ebd55);
  try {
    const _0x21e43f = await a0_0x1b61ea();
    if (_0x21e43f && _0x21e43f.status === "active") {
      if (a0_0x7404f8 && a0_0x2b099a && a0_0x53c0a2 && a0_0x2ed700) {
        a0_0x2b099a.textContent = _0x21e43f.currentIndex + 1;
        a0_0x53c0a2.textContent = _0x21e43f.keywords.length;
        a0_0x2ed700.textContent = _0x21e43f.totalLeads || 0;
        a0_0x7404f8.style.display = "flex";
        a0_0x7404f8.classList.add("show");
        a0_0x3de107("Previous scraping session found. Resume or discard to continue.", "info", 5000);
      }
    }
  } catch (_0x47e4ab) {
    console.error("[Session Recovery] Error checking for saved session:", _0x47e4ab);
  }
}
function a0_0x15d20e() {
  const _0x5b2f67 = document.getElementById("scrape-website-btn");
  const _0x40c4f9 = document.getElementById("ultra-mode-btn");
  if (_0x5b2f67 && _0x5b2f67.parentNode) {
    const _0x27e362 = _0x5b2f67.cloneNode(true);
    _0x5b2f67.parentNode.replaceChild(_0x27e362, _0x5b2f67);
    _0x27e362.addEventListener("click", async () => {
      if (a0_0x482be5) {
        a0_0x3de107("Cannot change setting while scraping is active.", "warning", 2500);
        return;
      }
      const _0x1c73f2 = (await readSetting("scrapeWebsiteEnabled")) || false;
      const _0x169d05 = !_0x1c73f2;
      if (_0x169d05) {
        try {
          await a0_0x4675e6();
        } catch (_0x5c48fd) {
          a0_0x3de107("Permission denied: " + _0x5c48fd.message, "error", 5000);
          return;
        }
      }
      await saveSetting("scrapeWebsiteEnabled", _0x169d05);
      a0_0x3de107("Website scraping " + (_0x169d05 ? "enabled" : "disabled") + ".", "info", 2500);
    });
  }
  if (_0x40c4f9 && _0x40c4f9.parentNode) {
    const _0x3edcaa = _0x40c4f9.cloneNode(true);
    _0x40c4f9.parentNode.replaceChild(_0x3edcaa, _0x40c4f9);
    _0x3edcaa.addEventListener("click", async () => {
      if (a0_0x482be5) {
        a0_0x3de107("Cannot change setting while scraping is active.", "warning", 2500);
        return;
      }
      const _0xc324f5 = (await readSetting("ultraModeEnabled")) || false;
      const _0x3faf13 = !_0xc324f5;
      if (_0x3faf13) {
        try {
          await a0_0x4675e6();
        } catch (_0x3cd098) {
          a0_0x3de107("Ultra Mode denied: " + _0x3cd098.message, "error", 5000);
          return;
        }
      }
      await saveSetting("ultraModeEnabled", _0x3faf13);
      if (_0x3faf13) {
        a0_0x3de107("Ultra Mode enabled — up to 3× more leads.", "info", 3000);
      } else {
        a0_0x3de107("Ultra Mode disabled.", "info", 2500);
      }
    });
  }
}
function a0_0x45a1b4(_0x4e073a) {
  return new Promise(_0x24c591 => {
    a0_0x202d7e.textContent = _0x4e073a;
    a0_0xea3b0a.classList.add("show");
    const _0x3cfb35 = () => {
      _0x1af6b6();
      _0x24c591(true);
    };
    const _0x19ae4d = () => {
      _0x1af6b6();
      _0x24c591(false);
    };
    const _0x1af6b6 = () => {
      a0_0x2626dc.removeEventListener("click", _0x3cfb35);
      a0_0x8fa7cb.removeEventListener("click", _0x19ae4d);
      a0_0x4c1423.removeEventListener("click", _0x19ae4d);
      a0_0xea3b0a.removeEventListener("click", _0x596360);
      a0_0xea3b0a.classList.remove("show");
    };
    const _0x596360 = _0x518ebf => {
      if (_0x518ebf.target === a0_0xea3b0a) {
        _0x19ae4d();
      }
    };
    a0_0x2626dc.addEventListener("click", _0x3cfb35);
    a0_0x8fa7cb.addEventListener("click", _0x19ae4d);
    a0_0x4c1423.addEventListener("click", _0x19ae4d);
    a0_0xea3b0a.addEventListener("click", _0x596360);
    a0_0x2626dc.focus();
  });
}
async function a0_0x377931() {
  return new Promise(_0xf2c0cc => {
    chrome.runtime.sendMessage({
      action: "checkActiveTabs"
    }, _0x2baa0e => {
      if (_0x2baa0e && _0x2baa0e.activeTabs && _0x2baa0e.activeTabs.length > 1) {
        _0xf2c0cc(true);
      } else {
        _0xf2c0cc(false);
      }
    });
  });
}
function a0_0x516074(_0x33331d) {
  if (!_0x33331d || !Array.isArray(_0x33331d)) {
    console.warn("No credit packages data available, using static HTML");
    return;
  }
  const _0x1f42f3 = a0_0x37641d?.querySelector("#credit-packages-container");
  if (!_0x1f42f3) {
    console.warn("Credit packages container not found");
    return;
  }
  _0x1f42f3.innerHTML = "";
  const _0x735a51 = _0x33331d.map(_0x46e33c => {
    const _0x5bbd49 = _0x46e33c.credits.toLocaleString();
    return "\n            <div class=\"credit-package\" data-credits=\"" + _0x46e33c.credits + "\" data-price=\"" + _0x46e33c.price + "\" data-product-id=\"" + _0x46e33c.productId + "\">\n                <div class=\"package-info\">\n                    <h3>" + _0x46e33c.name + "</h3>\n                    <div class=\"credits\">" + _0x5bbd49 + " Credits</div>\n                    <div class=\"price\">$" + _0x46e33c.price + "</div>\n                </div>\n                <button class=\"purchase-btn\">Purchase</button>\n            </div>\n        ";
  }).join("");
  _0x1f42f3.innerHTML = _0x735a51;
  a0_0x418e55();
}
function a0_0x4c1dba(_0x58483f) {
  if (!_0x58483f || !Array.isArray(_0x58483f)) {
    console.warn("No device packages data available, using static HTML");
    return;
  }
  const _0x3b40fc = a0_0x4104a6?.querySelector("#device-packages-container");
  if (!_0x3b40fc) {
    console.warn("Device packages container not found");
    return;
  }
  _0x3b40fc.innerHTML = "";
  const _0x4ed57a = _0x58483f.map(_0x14716b => {
    const _0x3ebfac = _0x14716b.devices === 1 ? "Device" : "Devices";
    const _0x1085dc = _0x14716b.savings ? "<div class=\"package-savings\">Save $" + _0x14716b.savings + "</div>" : "";
    return "\n            <div class=\"device-package\" data-devices=\"" + _0x14716b.devices + "\" data-price=\"" + _0x14716b.price + "\" data-product-id=\"" + _0x14716b.productId + "\">\n                <div class=\"package-devices\">+" + _0x14716b.devices + " " + _0x3ebfac + "</div>\n                <div class=\"package-price\">$" + _0x14716b.price + "</div>\n                " + _0x1085dc + "\n                <button class=\"select-package-btn\">Purchase</button>\n            </div>\n        ";
  }).join("");
  _0x3b40fc.innerHTML = _0x4ed57a;
  a0_0x5b3121();
}
function a0_0x513a08(_0x55598b) {
  if (!_0x55598b || !Array.isArray(_0x55598b)) {
    console.warn("No upgrade options data available");
    return;
  }
  const _0x4637fd = document.getElementById("upgrade-options");
  if (!_0x4637fd) {
    console.warn("Upgrade options container not found");
    return;
  }
  _0x4637fd.innerHTML = "";
  const _0x5c2968 = _0x55598b.map(_0x8c9e84 => {
    const _0x368cc2 = _0x8c9e84.savings ? "<div class=\"upgrade-savings\">Save $" + _0x8c9e84.savings + "</div>" : "";
    const _0x2873e0 = _0x8c9e84.originalPrice ? "<div class=\"upgrade-original-price\">Originally $" + _0x8c9e84.originalPrice + "</div>" : "";
    const _0x14a413 = _0x8c9e84.leadsLimit ? "<div class=\"upgrade-leads-limit\">Leads: " + _0x8c9e84.leadsLimit + "</div>" : "";
    const _0x13681d = _0x8c9e84.deviceLimit ? "<div class=\"upgrade-device-limit\">Devices: " + _0x8c9e84.deviceLimit + "</div>" : "";
    return "\n            <div class=\"upgrade-option\" data-target-plan=\"" + _0x8c9e84.targetPlan + "\" data-price=\"" + _0x8c9e84.upgradePrice + "\" data-product-id=\"" + _0x8c9e84.productId + "\">\n                <div class=\"upgrade-plan-name\">" + _0x8c9e84.planName + "</div>\n                <div class=\"upgrade-pricing\">\n                    " + _0x2873e0 + "\n                    <div class=\"upgrade-price\">Pay only $" + _0x8c9e84.upgradePrice + "</div>\n                    " + _0x368cc2 + "\n                </div>\n                <div class=\"upgrade-features\">\n                    " + _0x14a413 + "\n                    " + _0x13681d + "\n                </div>\n                <button class=\"upgrade-plan-btn\" data-target-plan=\"" + _0x8c9e84.targetPlan + "\" data-price=\"" + _0x8c9e84.upgradePrice + "\" data-product-id=\"" + _0x8c9e84.productId + "\">\n                    Upgrade to " + _0x8c9e84.planName + "\n                </button>\n            </div>\n        ";
  }).join("");
  _0x4637fd.innerHTML = _0x5c2968;
  a0_0x17279c();
}
function a0_0x17279c() {
  const _0x4237d6 = document.querySelectorAll(".upgrade-plan-btn");
  _0x4237d6.forEach(_0x32d6d1 => {
    _0x32d6d1.addEventListener("click", async _0x2d5bb0 => {
      console.log("Upgrade button clicked:", _0x2d5bb0.target);
      const _0x102183 = _0x2d5bb0.target.dataset.targetPlan;
      const _0x1e6763 = _0x2d5bb0.target.dataset.price;
      const _0x28e468 = _0x2d5bb0.target.dataset.productId;
      _0x2d5bb0.target.disabled = true;
      const _0x417bb9 = _0x2d5bb0.target.innerHTML;
      _0x2d5bb0.target.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i> Processing...";
      try {
        const _0x33e138 = await a0_0x59d0c0();
        const _0x43d906 = _0x33e138.customerEmail || null;
        const _0x3097f3 = "https://checkout.dodopayments.com/buy/" + _0x28e468;
        const _0xc4e744 = new URLSearchParams({
          quantity: "1",
          minimalAddress: "true",
          theme: "dark"
        });
        if (_0x33e138.dodoCustomerId) {
          _0xc4e744.append("metadata_customer_id", _0x33e138.dodoCustomerId);
        }
        if (_0x33e138.dodoPaymentId) {
          _0xc4e744.append("metadata_payment_id", _0x33e138.dodoPaymentId);
        }
        if (_0x33e138.licenseKey) {
          _0xc4e744.append("metadata_license_key", _0x33e138.licenseKey);
        }
        _0xc4e744.append("metadata_current_plan", _0x33e138.currentPlanTier);
        _0xc4e744.append("metadata_target_plan", _0x102183);
        _0xc4e744.append("metadata_upgrade_price", _0x1e6763);
        _0xc4e744.append("metadata_upgrade_type", "lifetime");
        if (_0x43d906) {
          _0xc4e744.append("email", _0x43d906);
          _0xc4e744.append("disableEmail", "true");
        }
        if (_0x33e138.customerName) {
          _0xc4e744.append("fullName", _0x33e138.customerName);
          _0xc4e744.append("disableFullName", "true");
        }
        const _0x4c78a6 = _0x3097f3 + "?" + _0xc4e744.toString();
        window.open(_0x4c78a6, "_blank");
        a0_0x3de107("Opening payment for " + _0x102183 + " upgrade...", "info");
      } catch (_0x191e53) {
        console.error("Error creating upgrade payment link:", _0x191e53);
        a0_0x3de107("Error creating payment link. Please try again.", "error");
      } finally {
        _0x2d5bb0.target.disabled = false;
        _0x2d5bb0.target.innerHTML = _0x417bb9;
      }
    });
  });
}
function a0_0x418e55() {
  if (!a0_0x37641d) {
    return;
  }
  const _0x37f532 = a0_0x37641d.querySelectorAll(".purchase-btn");
  _0x37f532.forEach(_0x1520c0 => {
    _0x1520c0.addEventListener("click", async _0x558c4a => {
      console.log("Button clicked:", _0x558c4a.target);
      const _0x27cd45 = _0x558c4a.target.closest(".credit-package");
      if (!_0x27cd45) {
        console.error("Could not find parent credit-package div");
        return;
      }
      const _0x54b580 = _0x27cd45.dataset.credits;
      const _0xb1bc25 = _0x27cd45.dataset.price;
      const _0x119724 = _0x27cd45.dataset.productId;
      _0x558c4a.target.disabled = true;
      const _0x4133f9 = _0x558c4a.target.innerHTML;
      _0x558c4a.target.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i> Processing...";
      try {
        const _0x3d03f6 = await a0_0x5a2164();
        if (_0x3d03f6.creditPackages) {
          a0_0x516074(_0x3d03f6.creditPackages);
        }
        const _0xc3d2a = {
          customer_id: _0x3d03f6.dodoCustomerId,
          payment_id: _0x3d03f6.dodoPaymentId,
          subscription_id: _0x3d03f6.subscriptionId || null
        };
        const _0x46ab4e = {
          credits: parseInt(_0x54b580),
          price: parseFloat(_0xb1bc25),
          metadata: _0xc3d2a
        };
        const _0x1d2c5b = _0x3d03f6.customerEmail || null;
        const _0x214272 = "https://checkout.dodopayments.com/buy/" + _0x119724;
        const _0x5f44d9 = new URLSearchParams({
          quantity: "1",
          minimalAddress: "true",
          theme: "dark"
        });
        if (_0x3d03f6.dodoCustomerId) {
          _0x5f44d9.append("metadata_customer_id", _0x3d03f6.dodoCustomerId);
        }
        if (_0x3d03f6.dodoPaymentId) {
          _0x5f44d9.append("metadata_payment_id", _0x3d03f6.dodoPaymentId);
        }
        if (_0x3d03f6.subscriptionId) {
          _0x5f44d9.append("metadata_subscription_id", _0x3d03f6.subscriptionId);
        }
        if (_0x3d03f6.licenseKey) {
          _0x5f44d9.append("metadata_license_key", _0x3d03f6.licenseKey);
        }
        _0x5f44d9.append("metadata_credits", _0x54b580);
        if (_0x1d2c5b) {
          _0x5f44d9.append("email", _0x1d2c5b);
          _0x5f44d9.append("disableEmail", "true");
        }
        if (_0x3d03f6.customerName) {
          _0x5f44d9.append("fullName", _0x3d03f6.customerName);
          _0x5f44d9.append("disableFullName", "true");
        }
        const _0x11ca61 = _0x214272 + "?" + _0x5f44d9.toString();
        window.open(_0x11ca61, "_blank");
        a0_0x3de107("Opening payment for " + _0x54b580 + " credits...", "info");
      } catch (_0x153e8d) {
        console.error("Error creating payment link:", _0x153e8d);
        a0_0x3de107("Error creating payment link. Please try again.", "error");
      } finally {
        _0x558c4a.target.disabled = false;
        _0x558c4a.target.innerHTML = _0x4133f9;
      }
    });
  });
}
function a0_0x5b3121() {
  if (!a0_0x4104a6) {
    return;
  }
  const _0x195650 = a0_0x4104a6.querySelectorAll(".select-package-btn");
  _0x195650.forEach(_0x8d81ab => {
    _0x8d81ab.addEventListener("click", async _0x141772 => {
      console.log("Device addon button clicked:", _0x141772.target);
      const _0x250b1e = _0x141772.target.closest(".device-package");
      if (!_0x250b1e) {
        console.error("Could not find parent device-package div");
        return;
      }
      const _0xf1c942 = _0x250b1e.dataset.devices;
      const _0x3669e6 = _0x250b1e.dataset.price;
      const _0x39ed98 = _0x250b1e.dataset.productId;
      _0x141772.target.disabled = true;
      const _0x3471f7 = _0x141772.target.innerHTML;
      _0x141772.target.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i> Processing...";
      try {
        const _0xfb8ffa = await a0_0x5a2164();
        if (_0xfb8ffa.devicePackages) {
          a0_0x4c1dba(_0xfb8ffa.devicePackages);
        }
        const _0x325649 = _0xfb8ffa.customerEmail || null;
        const _0x27d52f = "https://checkout.dodopayments.com/buy/" + _0x39ed98;
        const _0x3627a3 = new URLSearchParams({
          quantity: "1",
          minimalAddress: "true",
          theme: "dark"
        });
        if (_0xfb8ffa.dodoCustomerId) {
          _0x3627a3.append("metadata_customer_id", _0xfb8ffa.dodoCustomerId);
        }
        if (_0xfb8ffa.dodoPaymentId) {
          _0x3627a3.append("metadata_payment_id", _0xfb8ffa.dodoPaymentId);
        }
        if (_0xfb8ffa.subscriptionId) {
          _0x3627a3.append("metadata_subscription_id", _0xfb8ffa.subscriptionId);
        }
        if (_0xfb8ffa.licenseKey) {
          _0x3627a3.append("metadata_license_key", _0xfb8ffa.licenseKey);
        }
        _0x3627a3.append("metadata_devices", _0xf1c942);
        _0x3627a3.append("metadata_device_addon", "true");
        if (_0x325649) {
          _0x3627a3.append("email", _0x325649);
          _0x3627a3.append("disableEmail", "true");
        }
        if (_0xfb8ffa.customerName) {
          _0x3627a3.append("fullName", _0xfb8ffa.customerName);
          _0x3627a3.append("disableFullName", "true");
        }
        const _0x2a29c5 = _0x27d52f + "?" + _0x3627a3.toString();
        window.open(_0x2a29c5, "_blank");
        a0_0x3de107("Opening payment for +" + _0xf1c942 + " device" + (_0xf1c942 > 1 ? "s" : "") + "...", "info");
      } catch (_0x199ecd) {
        console.error("Error creating device addon payment link:", _0x199ecd);
        a0_0x3de107("Error creating payment link. Please try again.", "error");
      } finally {
        _0x141772.target.disabled = false;
        _0x141772.target.innerHTML = _0x3471f7;
      }
    });
  });
}
function a0_0x212b60(_0x2eec10, _0x446ce9 = null) {
  const _0x38c5a7 = document.getElementById("status-indicator");
  if (!_0x38c5a7) {
    return;
  }
  _0x38c5a7.classList.remove("online", "offline", "error", "unknown", "warning");
  const _0x28a3a3 = new Date();
  const _0x19b929 = _0x28a3a3.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  let _0x3332e6 = "";
  switch (_0x2eec10) {
    case "online":
      _0x38c5a7.classList.add("online");
      _0x3332e6 = "Status: Healthy";
      break;
    case "offline":
      _0x38c5a7.classList.add("offline");
      _0x3332e6 = "Status: Disconnected";
      break;
    case "error":
      _0x38c5a7.classList.add("error");
      _0x3332e6 = "Status: Error";
      break;
    case "warning":
      _0x38c5a7.classList.add("warning");
      _0x3332e6 = "Status: Warning";
      break;
    default:
      _0x38c5a7.classList.add("unknown");
      _0x3332e6 = "Status: Unknown";
  }
  let _0x2d7d6a = "Checking Google Maps...\n";
  if (_0x446ce9) {
    _0x2d7d6a += "Response Time: " + _0x446ce9 + "ms\n";
  }
  _0x2d7d6a += "Last Check: " + _0x19b929 + "\n" + _0x3332e6;
  _0x38c5a7.setAttribute("data-tooltip", _0x2d7d6a);
  if (!_0x38c5a7.hasAttribute("listener")) {
    _0x38c5a7.setAttribute("listener", "true");
    _0x38c5a7.addEventListener("click", function () {
      a0_0x58f77c(true);
    });
  }
}
function a0_0x58f77c(_0x3fe588 = false) {
  if (_0x3fe588) {
    const _0x4ea6b6 = document.getElementById("status-indicator");
    if (_0x4ea6b6) {
      _0x4ea6b6.classList.remove("online", "offline", "error", "unknown", "warning");
      _0x4ea6b6.classList.add("unknown");
      _0x4ea6b6.setAttribute("data-tooltip", "Checking connection...");
    }
  }
  if (!navigator.onLine) {
    a0_0xfbd636(false);
    return;
  }
  const _0x44b2db = performance.now();
  (async () => {
    try {
      const _0xc1b94d = new AbortController();
      const _0x4d5f8c = setTimeout(() => _0xc1b94d.abort(), 5000);
      const _0x2dd52a = "https://www.google.com/favicon.ico";
      try {
        const _0xf8a5 = await fetch(_0x2dd52a, {
          cache: "no-store",
          signal: _0xc1b94d.signal
        });
        clearTimeout(_0x4d5f8c);
        if (_0xf8a5.ok) {
          const _0x517a94 = performance.now();
          const _0xdb596e = Math.round(_0x517a94 - _0x44b2db);
          a0_0x212b60("online", _0xdb596e);
          if (!a0_0x482be5) {
            a0_0x246369.disabled = false;
          }
          return;
        }
      } catch (_0x53bd93) {}
      const _0x16471e = new AbortController();
      const _0x18b755 = setTimeout(() => _0x16471e.abort(), 5000);
      const _0x319554 = "https://maps.google.com/";
      const _0x463271 = {
        method: "GET",
        cache: "no-store",
        signal: _0x16471e.signal
      };
      const _0x41a696 = await fetch(_0x319554, _0x463271);
      clearTimeout(_0x18b755);
      if (_0x41a696.ok) {
        const _0x3b3ca8 = performance.now();
        const _0x1ac324 = Math.round(_0x3b3ca8 - _0x44b2db);
        a0_0x212b60("online", _0x1ac324);
        if (!a0_0x482be5) {
          a0_0x246369.disabled = false;
        }
      } else {
        try {
          const _0x46acb9 = new AbortController();
          const _0x28747b = setTimeout(() => _0x46acb9.abort(), 5000);
          const _0x21d7ef = {
            cache: "no-store",
            signal: _0x46acb9.signal
          };
          const _0xfd2fc8 = await fetch("https://www.cloudflare.com/cdn-cgi/trace", _0x21d7ef);
          clearTimeout(_0x28747b);
          if (_0xfd2fc8.ok) {
            const _0x2c3161 = performance.now();
            const _0x429aa5 = Math.round(_0x2c3161 - _0x44b2db);
            a0_0x212b60("online", _0x429aa5);
            if (!a0_0x482be5) {
              a0_0x246369.disabled = false;
            }
          } else {
            a0_0xfbd636(false);
          }
        } catch (_0x9be4d9) {
          a0_0xfbd636(false);
        }
      }
    } catch (_0x3f1df7) {
      if (!navigator.onLine) {
        a0_0xfbd636(false);
        return;
      }
      try {
        const _0x224ddf = new AbortController();
        const _0x1c9f76 = setTimeout(() => _0x224ddf.abort(), 3000);
        const _0x4eea95 = await fetch("https://www.bing.com/favicon.ico", {
          cache: "no-store",
          signal: _0x224ddf.signal
        });
        clearTimeout(_0x1c9f76);
        if (_0x4eea95.ok) {
          const _0x222cd9 = performance.now();
          const _0x54df6e = Math.round(_0x222cd9 - _0x44b2db);
          a0_0x212b60("online", _0x54df6e);
          if (!a0_0x482be5) {
            a0_0x246369.disabled = false;
          }
        } else {
          a0_0xfbd636(false);
        }
      } catch (_0x93a658) {
        a0_0xfbd636(false);
      }
    }
  })();
}
function a0_0xfbd636(_0x3c41e6) {
  if (_0x3c41e6) {
    a0_0x212b60("online");
    if (!a0_0x482be5) {
      a0_0x246369.disabled = false;
    }
  } else {
    a0_0x212b60("offline");
    a0_0x246369.disabled = true;
    a0_0x3de107("You are currently offline. Scraping is disabled until connection is restored.", "error", 0);
    if (agencyAccess) {
      a0_0x39c077("Offline", null, null, null, null, null, null, false, null, null, null, null, null);
      if (a0_0x44f579) {
        a0_0x44f579.disabled = false;
      }
      if (a0_0x3a52b6) {
        a0_0x3a52b6.disabled = false;
      }
      if (a0_0x4a9ad2) {
        a0_0x4a9ad2.disabled = false;
      }
      if (a0_0x4fb4d4) {
        a0_0x4fb4d4.disabled = false;
      }
    }
  }
}
async function a0_0x16bef4(_0x452a3a, _0x27c3a2 = null) {
  const _0x2595ca = await a0_0x1d9008();
  if (!_0x2595ca) {
    return;
  }
  const _0x43d1ee = await a0_0xe6b0e8();
  const _0x51a6b9 = _0x43d1ee.scraperName || "Bolt Scraper";
  const _0x4d6547 = navigator.onLine;
  const _0x2ff9e = await agencyPlan(_0x4d6547);
  const _0x6ebf30 = _0x2ff9e && _0x2ff9e.licensed;
  if (!_0x6ebf30) {
    const _0x1cc55d = _0x2ff9e.status === "Expired" ? "expired" : "inactive";
    await a0_0x2d64cc(_0x2595ca, "⚠️ *Premium Feature Locked* ⚠️\n\nYour license for \"" + _0x51a6b9 + "\" is " + _0x1cc55d + ". Telegram command features are only available with an active license.\n\nPlease activate your license to use Telegram commands:\n1. Open the extension\n2. Click the Account button\n3. Enter your license key and activate\n\nNeed a license? Visit https://boltscraper.com/google-maps-scraper");
    throw new Error("Premium feature locked. License is " + _0x1cc55d + ".");
  }
  const _0x3adfa7 = 300000;
  let _0x133746 = false;
  let _0x4bfa8f = setTimeout(() => {
    if (!_0x133746) {
      try {
        a0_0x2d64cc(_0x2595ca, "❌ Command /" + _0x452a3a + " for \"" + _0x51a6b9 + "\" timed out after 5 minutes.");
      } catch (_0x4c53e7) {}
    }
  }, _0x3adfa7);
  try {
    if (_0x452a3a === "status") {
      try {
        const _0x383fdd = navigator.onLine;
        const _0x122038 = await a0_0x39e184();
        const _0x35409a = _0x122038 ? "CONNECTED (@" + _0x122038 + ")" : "CONNECTED (Username not available)";
        const _0x397200 = await agencyPlan(_0x383fdd);
        const _0x5d7d61 = _0x397200.licensed ? _0x397200.status === "Offline" ? "✅ Active (Offline Cache)" : "✅ Active" : _0x397200.status === "Expired" ? "❌ Expired" : "❌ Inactive";
        const _0x4dc2b5 = a0_0x482be5 ? "⚙️ RUNNING" : "😴 INACTIVE";
        const _0x249baf = await a0_0x4cfbd1();
        const _0x3a2c94 = _0x249baf.total || 0;
        const _0x9773ce = _0x249baf.emailCount || 0;
        const _0x2dad70 = _0x249baf.phoneCount || 0;
        const _0x5279c4 = a0_0x482be5 ? a0_0x3d5ed6.textContent : "00:00";
        const _0x4963c6 = a0_0x482be5 ? a0_0x2056af + 1 + " of " + a0_0x30398f.length : "N/A";
        const _0x125119 = new Date().toLocaleString();
        const _0x78f90c = "📊 *Status Report: " + _0x51a6b9 + "*\n\n*Connection:* " + _0x35409a + "\n*License:* " + _0x5d7d61 + "\n\n*Scraping:* " + _0x4dc2b5 + "\n*Duration:* " + _0x5279c4 + "\n*Keywords Processed:* " + _0x4963c6 + "\n\n*Stats Summary:*\n  • Total Leads Processed: " + a0_0xfc0d12 + "\n  • Unique Leads Added: " + _0x3a2c94 + "\n  • Emails Found: " + _0x9773ce + "\n  • Phone Numbers Found: " + _0x2dad70 + "\n\n_Report generated: " + _0x125119 + "_";
        await a0_0x2d64cc(_0x2595ca, _0x78f90c);
      } catch (_0x2a481b) {
        try {
          await a0_0x2d64cc(_0x2595ca, "❌ Error getting status for \"" + _0x51a6b9 + "\": " + _0x2a481b.message);
        } catch (_0x32ec8e) {}
      }
    } else if (_0x452a3a === "save") {
      try {
        if (a0_0x482be5) {
          await a0_0x2d64cc(_0x2595ca, "⚠️ Exporting current data while scraping is in progress on \"" + _0x51a6b9 + "\". Note that this export will not include any data that is currently being processed.");
        }
        const _0x3fb3e1 = await a0_0x34ef6b();
        if (!_0x3fb3e1 || _0x3fb3e1.length === 0) {
          await a0_0x2d64cc(_0x2595ca, "❌ No data to export on \"" + _0x51a6b9 + "\". Run a scrape first.");
        } else {
          const _0xd0a5dc = await readSetting("telegramSendCsvEnabled");
          await a0_0x4ff192(_0x3fb3e1);
        }
      } catch (_0x126b1b) {
        try {
          await a0_0x2d64cc(_0x2595ca, "❌ Error during export from \"" + _0x51a6b9 + "\": " + _0x126b1b.message);
        } catch (_0x10fae0) {}
      }
    } else if (_0x452a3a === "scrape") {
      try {
        if (a0_0x482be5) {
          await a0_0x2d64cc(_0x2595ca, "⚠️ Scraping is already running on \"" + _0x51a6b9 + "\". Use /stop first if needed.");
        } else {
          const _0x28be3b = await a0_0xa7427f();
          if (_0x28be3b > 0) {
            await a0_0x2d64cc(_0x2595ca, "⚠️ There is existing data (" + _0x28be3b + " leads) on \"" + _0x51a6b9 + "\". Please use /clear first if you want to start a fresh scrape.");
          } else {
            const _0x3e7266 = typeof _0x27c3a2 === "string" && _0x27c3a2.trim() !== "" ? _0x27c3a2.trim() : a0_0x1ed7ff.value.trim();
            if (!_0x3e7266) {
              await a0_0x2d64cc(_0x2595ca, "❌ Cannot start scraping on \"" + _0x51a6b9 + "\": No keywords provided or found.");
            } else {
              if (a0_0x1ed7ff) {
                a0_0x1ed7ff.value = _0x3e7266;
                a0_0x1ed7ff.dispatchEvent(new Event("input", {
                  bubbles: true
                }));
                try {
                  const _0x4ef012 = await a0_0x4cfbd1();
                  a0_0x24f1f7(a0_0xfc0d12, _0x4ef012.total, _0x4ef012.emailCount, _0x4ef012.phoneCount);
                } catch (_0x398564) {}
              } else {
                await a0_0x2d64cc(_0x2595ca, "❌ Internal error on \"" + _0x51a6b9 + "\": Cannot find keyword input.");
                return;
              }
              await a0_0x2d64cc(_0x2595ca, "✅ Starting scrape on \"" + _0x51a6b9 + "\" with keywords: \"" + _0x3e7266 + "\"");
              a0_0x246369.click();
            }
          }
        }
      } catch (_0x412ee5) {
        try {
          await a0_0x2d64cc(_0x2595ca, "❌ Error processing /scrape for \"" + _0x51a6b9 + "\": " + _0x412ee5.message);
        } catch (_0x304a4c) {}
      }
    } else if (_0x452a3a === "stop") {
      try {
        if (!a0_0x482be5) {
          await a0_0x2d64cc(_0x2595ca, "⚠️ Scraping is not currently active on \"" + _0x51a6b9 + "\".");
        } else {
          a0_0x246369.click();
          await a0_0x2d64cc(_0x2595ca, "✅ Stop command initiated for \"" + _0x51a6b9 + "\". Scraping should stop shortly.");
        }
      } catch (_0xc012f4) {
        try {
          await a0_0x2d64cc(_0x2595ca, "❌ Error processing /stop for \"" + _0x51a6b9 + "\": " + _0xc012f4.message);
        } catch (_0x15762f) {}
      }
    } else if (_0x452a3a === "clear") {
      try {
        if (a0_0x482be5) {
          await a0_0x2d64cc(_0x2595ca, "⚠️ Cannot clear data on \"" + _0x51a6b9 + "\" while scraping is in progress. Use /stop first.");
        } else {
          await a0_0x4920e0();
          a0_0x3e983e = null;
          if (a0_0x36cb36) {
            clearInterval(a0_0x36cb36);
          }
          a0_0x36cb36 = null;
          a0_0x3d5ed6.textContent = "00:00";
          a0_0x1ed7ff.value = "";
          a0_0x134ac6 = 1;
          a0_0x91c423 = 0;
          a0_0xfc0d12 = 0;
          a0_0x1d0929.textContent = "0.0%";
          const _0x5dfe37 = document.querySelector(".stats-info p:has(> #scrapingProgress)");
          if (_0x5dfe37) {
            _0x5dfe37.style.setProperty("--progress-width", "0%");
          }
          a0_0x2056af = 0;
          a0_0x30398f = [];
          a0_0xa43e33 = 0;
          a0_0x2d9654 = 1;
          await a0_0x438f67();
          await a0_0x2d64cc(_0x2595ca, "✅ Keywords and results cleared successfully on \"" + _0x51a6b9 + "\".");
        }
      } catch (_0x507aaa) {
        try {
          await a0_0x2d64cc(_0x2595ca, "❌ Error processing /clear for \"" + _0x51a6b9 + "\": " + _0x507aaa.message);
        } catch (_0x478188) {}
      }
    } else if (_0x452a3a === "bulkscrape") {
      try {
        if (a0_0x482be5) {
          await a0_0x2d64cc(_0x2595ca, "⚠️ Scraping is already running on \"" + _0x51a6b9 + "\". Use /stop first if needed.");
        } else {
          if (!_0x27c3a2) {
            await a0_0x2d64cc(_0x2595ca, "📄 *Bulk Scrape Instructions*\n\nTo use bulk scrape, please:\n1. Attach a CSV or TXT file with keywords\n2. Add \"/bulkscrape\" in the caption or reply to this message with your file\n\n*File Format:*\n- CSV: First column will be used as keywords\n- TXT: Each line will be treated as a separate keyword");
            return;
          }
          await a0_0x2d64cc(_0x2595ca, "⏳ Processing your file for bulk scraping on \"" + _0x51a6b9 + "\"...");
          const {
            handleBulkScrapeCommand: _0x3081f0
          } = await Promise.resolve().then(() => {
            a0_0x41e5f2();
            return a0_0x427072;
          });
          const _0x5d156e = await _0x3081f0(_0x27c3a2);
          if (!_0x5d156e.success) {
            await a0_0x2d64cc(_0x2595ca, "❌ " + _0x5d156e.message);
            return;
          }
          const _0x40681a = await a0_0xa7427f();
          if (_0x40681a > 0) {
            await a0_0x2d64cc(_0x2595ca, "⚠️ There is existing data (" + _0x40681a + " leads) on \"" + _0x51a6b9 + "\". Please use /clear first if you want to start a fresh scrape.");
            return;
          }
          const _0x315d7a = _0x5d156e.keywords.join(", ");
          if (a0_0x1ed7ff) {
            a0_0x1ed7ff.value = _0x315d7a;
            a0_0x1ed7ff.dispatchEvent(new Event("input", {
              bubbles: true
            }));
            try {
              const _0x2c7aa3 = await a0_0x4cfbd1();
              a0_0x24f1f7(a0_0xfc0d12, _0x2c7aa3.total, _0x2c7aa3.emailCount, _0x2c7aa3.phoneCount);
            } catch (_0x1bba96) {}
            await a0_0x2d64cc(_0x2595ca, "✅ Starting bulk scrape on \"" + _0x51a6b9 + "\" with " + _0x5d156e.keywords.length + " keywords from your file.");
            a0_0x246369.click();
          } else {
            await a0_0x2d64cc(_0x2595ca, "❌ Internal error on \"" + _0x51a6b9 + "\": Cannot find keyword input.");
          }
        }
      } catch (_0x1fd9b9) {
        try {
          await a0_0x2d64cc(_0x2595ca, "❌ Error processing /bulkscrape for \"" + _0x51a6b9 + "\": " + _0x1fd9b9.message);
        } catch (_0x4d20fa) {}
      }
    }
    _0x133746 = true;
    clearTimeout(_0x4bfa8f);
  } catch (_0x5ca1f2) {
    try {
      await a0_0x2d64cc(_0x2595ca, "❌ Error processing /" + _0x452a3a + " for \"" + _0x51a6b9 + "\": " + _0x5ca1f2.message);
    } catch (_0x5d7eec) {}
    _0x133746 = true;
    clearTimeout(_0x4bfa8f);
  }
}
async function a0_0x16b15f() {
  try {
    const _0x23994a = await readSetting("scraper_free_leads_limit");
    if (_0x23994a !== null && _0x23994a !== undefined) {
      a0_0x4be070 = parseInt(_0x23994a, 10) || 500;
    }
    const _0xcb7932 = await readSetting("scraper_free_keywords_limit");
    if (_0xcb7932 !== null && _0xcb7932 !== undefined) {
      a0_0x4bdb7d = parseInt(_0xcb7932, 10) || 5;
    }
    const _0x50b264 = await a0_0x373894();
    const _0x12eff4 = new Date().toISOString().split("T")[0];
    if (_0x50b264.freeLeadsLastDate !== _0x12eff4) {
      const _0x53cd1a = await a0_0x287b9a();
      a0_0x50c94e = 0;
      a0_0x5ee791 = _0x53cd1a.freeLeadsLastReset;
    } else {
      a0_0x50c94e = parseInt(_0x50b264.freeLeadsUsed || "0", 10);
      a0_0x5ee791 = _0x50b264.freeLeadsLastReset || new Date().toISOString();
    }
    a0_0x5c8656();
    return a0_0x50c94e;
  } catch (_0xc241df) {
    console.error("Data retrieval error:", _0xc241df);
    return 0;
  }
}
function a0_0x5c8656() {
  if (agencyAccess) {
    return;
  }
  const _0x2e6521 = document.getElementById("license-notification");
  if (_0x2e6521) {
    const _0x435901 = _0x2e6521.querySelector("span");
    if (_0x435901) {
      _0x435901.innerHTML = "<i class=\"fa-solid fa-info-circle\"></i> <span style=\"color: var(--primary-color); font-weight: bold;\">Free Mode:</span> Limited to " + a0_0x4be070 + " leads per day (" + a0_0x50c94e + "/" + a0_0x4be070 + " Daily Usage)";
    }
  }
  document.querySelectorAll(".free-mode-counter").forEach(_0x4d40eb => {
    _0x4d40eb.textContent = a0_0x50c94e + "/" + a0_0x4be070;
  });
}
async function a0_0xd2c601(_0x4ee0c6 = 1) {
  if (agencyAccess) {
    return;
  }
  try {
    const _0x32670c = await a0_0x373894();
    const _0x3bc3c7 = new Date().toISOString().split("T")[0];
    if (_0x32670c.freeLeadsLastDate !== _0x3bc3c7) {
      a0_0x50c94e = _0x4ee0c6;
      const _0x580572 = new Date().toISOString();
      a0_0x5ee791 = _0x580572;
      const _0x6f026f = {
        freeLeadsLastDate: _0x3bc3c7,
        freeLeadsUsed: a0_0x50c94e,
        freeLeadsLastReset: _0x580572
      };
      await a0_0xa7ad8(_0x6f026f);
    } else {
      a0_0x50c94e = parseInt(_0x32670c.freeLeadsUsed || "0", 10) + _0x4ee0c6;
      await a0_0xa7ad8({
        freeLeadsLastDate: _0x3bc3c7,
        freeLeadsUsed: a0_0x50c94e,
        freeLeadsLastReset: _0x32670c.freeLeadsLastReset || new Date().toISOString()
      });
    }
    a0_0x5c8656();
    if (a0_0x50c94e >= a0_0x4be070) {
      a0_0x2aa007();
    }
    return a0_0x50c94e;
  } catch (_0x750cdc) {
    console.error("Data update error:", _0x750cdc);
    return 0;
  }
}
async function a0_0x2aa007() {
  const _0x3869f6 = a0_0x470c3b();
  const _0x544112 = a0_0x44ee37();
  const _0x4a1ea4 = _0x544112?.coupon;
  let _0x364c22 = "";
  if (_0x4a1ea4 && _0x4a1ea4.isActive) {
    let _0xade11e = "\n            <div class=\"coupon-info\">\n                <p><i class=\"fa-solid fa-ticket\"></i> <span class=\"coupon-title\">" + (_0x4a1ea4.title || "Limited Time Offer!") + "</span></p>\n                <p class=\"coupon-code\">Use code <strong>" + _0x4a1ea4.code + "</strong> for " + _0x4a1ea4.discount + "</p>\n        ";
    if (_0x4a1ea4.expiry) {
      _0xade11e += "<p class=\"coupon-expiry\">Valid until " + _0x4a1ea4.expiry + "</p>";
    }
    _0xade11e += "</div>";
    _0x364c22 = _0xade11e;
  }
  let _0x210347 = "Daily Limit Reached!";
  let _0x2720f5 = "<p>You've used your daily free limit of " + a0_0x4be070 + " leads.</p><p>Try our Pro features for just $1!</p>";
  if (agencyAccess && window.licenseStatusResult) {
    const _0xd04ec0 = window.licenseStatusResult.bonusCreditsRemaining || 0;
    if (_0xd04ec0 > 0) {
      _0x210347 = "Bonus Credits Available!";
      _0x2720f5 = "<p>You have " + _0xd04ec0 + " bonus credits remaining. Continuing with scraping...</p>";
    } else if (window.licenseStatusResult.planTier && window.licenseStatusResult.planTier.toLowerCase() === "pro trial") {
      _0x210347 = "Pro Trial Limit Reached!";
      _0x2720f5 = "<p>Stopped - Lead limit reached for 'Pro Trial' plan. <span class=\"purchase-credits-link\" style=\"color: white; text-decoration: underline; cursor: pointer;\">Purchase additional credits</span> to continue.</p>";
    } else if (window.licenseStatusResult.planTier && window.licenseStatusResult.planTier.toLowerCase().includes("lifetime")) {
      _0x210347 = "Monthly Limit Reached!";
      _0x2720f5 = "<p>Lead limit reached for '" + window.licenseStatusResult.planTier + "' plan. Please wait for your monthly credit reset or <span class=\"purchase-credits-link\" style=\"color: white; text-decoration: underline; cursor: pointer;\">Purchase additional credits</span>.</p>";
    } else if (window.licenseStatusResult.subscriptionId || window.licenseStatusResult.planTier && window.licenseStatusResult.planTier.toLowerCase().includes("monthly")) {
      _0x210347 = "Monthly Limit Reached!";
      const _0x5e63b9 = window.licenseStatusResult.cancelAtNextBillingDate === true;
      const _0x5c11a5 = window.licenseStatusResult.cancelledAt !== null;
      const _0x429638 = window.licenseStatusResult.expiry ? a0_0x52bd5f(window.licenseStatusResult.expiry) : "N/A";
      if (_0x5c11a5) {
        _0x2720f5 = "<p>Lead limit reached for '" + (window.licenseStatusResult.planTier || "your") + "' plan. Your subscription is cancelled and will expire on " + _0x429638 + ". <span class=\"purchase-credits-link\" style=\"color: white; text-decoration: underline; cursor: pointer;\">Purchase additional credits</span> to continue.</p>";
      } else if (_0x5e63b9) {
        _0x2720f5 = "<p>Lead limit reached for '" + (window.licenseStatusResult.planTier || "your") + "' plan. Your subscription is set to be cancelled at next renewal (" + _0x429638 + "). <span class=\"purchase-credits-link\" style=\"color: white; text-decoration: underline; cursor: pointer;\">Purchase additional credits</span>, or <span class=\"manage-sub-link\" style=\"color: white; text-decoration: underline; cursor: pointer;\">Resume Subscription</span> to extend your scraping capacity.</p>";
      } else {
        _0x2720f5 = "<p>Lead limit reached for '" + (window.licenseStatusResult.planTier || "your") + "' plan. Please wait for your subscription renewal (" + _0x429638 + "), <span class=\"purchase-credits-link\" style=\"color: white; text-decoration: underline; cursor: pointer;\">Purchase additional credits</span>, or <span class=\"manage-sub-link\" style=\"color: white; text-decoration: underline; cursor: pointer;\">Change Plan</span> to extend your capacity.</p>";
      }
    }
  }
  const _0x1e1ed0 = "\n        <div class=\"pro-trial-message\">\n            <h3>" + _0x210347 + "</h3>\n            " + _0x2720f5 + "\n            <p>Get a monthly/lifetime plan to continue:</p>\n            <ul>\n                <li>Unlimited leads scraping</li>\n                <li>Email & social media extraction</li>\n                <li>Premium data fields</li>\n                <li>Telegram integration</li>\n                <li>Custom export options</li>\n                <li>And much more!</li>\n            </ul>\n            " + _0x364c22 + "\n            <div class=\"pro-trial-buttons\">\n                <button id=\"get-pro-trial-btn\" class=\"pro-trial-btn\"><i class=\"fa-solid fa-bolt\"></i> Try Pro for just $1</button>\n                <button id=\"dismiss-pro-trial-btn\" class=\"dismiss-btn\"><i class=\"fa-solid fa-clock\"></i> Wait " + _0x3869f6 + "</button>\n            </div>\n        </div>\n    ";
  let _0x2fc706 = document.getElementById("pro-trial-modal");
  if (!_0x2fc706) {
    _0x2fc706 = document.createElement("div");
    _0x2fc706.id = "pro-trial-modal";
    _0x2fc706.className = "custom-modal";
    document.body.appendChild(_0x2fc706);
  }
  _0x2fc706.innerHTML = "\n        <div class=\"custom-modal-content\">\n            <div class=\"custom-modal-close\">&times;</div>\n            " + _0x1e1ed0 + "\n        </div>\n    ";
  _0x2fc706.classList.add("show");
  document.querySelector("#get-pro-trial-btn").addEventListener("click", () => {
    window.open("https://boltscraper.com/google-maps-scraper/#trial", "_blank");
  });
  document.querySelector("#dismiss-pro-trial-btn").addEventListener("click", () => {
    _0x2fc706.classList.remove("show");
  });
  document.querySelector(".custom-modal-close").addEventListener("click", () => {
    _0x2fc706.classList.remove("show");
  });
  _0x2fc706.addEventListener("click", _0x49c849 => {
    if (_0x49c849.target === _0x2fc706) {
      _0x2fc706.classList.remove("show");
    }
  });
  if (!document.getElementById("pro-trial-styles")) {
    const _0x2efff3 = document.createElement("style");
    _0x2efff3.id = "pro-trial-styles";
    _0x2efff3.textContent = "\n            .custom-modal {\n                display: none;\n                position: fixed;\n                z-index: 9999;\n                left: 0;\n                top: 0;\n                width: 100%;\n                height: 100%;\n                background-color: rgba(0, 0, 0, 0.8);\n                opacity: 0;\n                transition: opacity 0.3s ease;\n                backdrop-filter: blur(5px);\n                overflow-y: auto;\n            }\n            \n            .custom-modal.show {\n                display: block;\n                opacity: 1;\n            }\n            \n            .custom-modal-content {\n                position: relative;\n                background: var(--card-bg);\n                margin: 50px auto;\n                padding: 30px;\n                width: 80%;\n                max-width: 500px;\n                border-radius: var(--border-radius);\n                border: 2px solid var(--border-color);\n                box-shadow: var(--box-shadow);\n                transform: translateY(-50px);\n                opacity: 0;\n                transition: all 0.3s ease;\n                max-height: 80vh;\n                overflow-y: auto;\n            }\n            \n            .custom-modal.show .custom-modal-content {\n                transform: translateY(0);\n                opacity: 1;\n            }\n            \n            .custom-modal-close {\n                position: absolute;\n                right: 20px;\n                top: 20px;\n                width: 30px;\n                height: 30px;\n                background: var(--primary-color);\n                color: var(--text-color);\n                border-radius: 50%;\n                display: flex;\n                align-items: center;\n                justify-content: center;\n                cursor: pointer;\n                font-size: 20px;\n                transition: all 0.2s ease;\n                border: 2px solid var(--border-color);\n                box-shadow: 2px 2px 0 0 rgba(0, 0, 0, 1);\n            }\n            \n            .custom-modal-close:hover {\n                transform: rotate(90deg);\n                box-shadow: 3px 3px 0 0 rgba(0, 0, 0, 1);\n            }\n            \n            .pro-trial-message {\n                text-align: center;\n                color: var(--text-color);\n                animation: fadeIn 0.5s ease-out;\n            }\n            \n            .pro-trial-message h3 {\n                color: var(--primary-color);\n                font-size: 1.8rem;\n                margin-bottom: 15px;\n                display: flex;\n                align-items: center;\n                justify-content: center;\n                gap: 10px;\n            }\n            \n            .pro-trial-message h3:before {\n                content: \"🔒\";\n                color: var(--primary-color);\n            }\n            \n            .pro-trial-message ul {\n                text-align: left;\n                margin: 20px auto;\n                max-width: 85%;\n                padding-left: 10px;\n                list-style: none;\n            }\n            \n            .pro-trial-message ul li {\n                margin-bottom: 10px;\n                position: relative;\n                padding-left: 28px;\n                color: var(--secondary-text);\n            }\n            \n            .pro-trial-message ul li:before {\n                content: \"✔\";\n                color: var(--primary-color);\n                position: absolute;\n                left: 0;\n                font-weight: bold;\n            }\n            \n            @keyframes fadeIn {\n                from {\n                    opacity: 0;\n                }\n                to {\n                    opacity: 1;\n                }\n            }\n            \n            .pro-trial-buttons {\n                display: flex;\n                justify-content: center;\n                gap: 15px;\n                margin-top: 20px;\n            }\n            \n            .pro-trial-btn {\n                background: var(--primary-color);\n                color: var(--text-color);\n                border: 2px solid var(--border-color);\n                border-radius: var(--border-radius);\n                padding: 12px 24px;\n                font-size: 1rem;\n                font-weight: bold;\n                cursor: pointer;\n                box-shadow: var(--box-shadow);\n                transition: all 0.2s ease;\n                position: relative;\n                overflow: hidden;\n                display: flex;\n                align-items: center;\n                justify-content: center;\n                gap: 8px;\n            }\n            \n            .pro-trial-btn:before {\n                content: '';\n                position: absolute;\n                top: 0;\n                left: -100%;\n                width: 100%;\n                height: 100%;\n                background: linear-gradient(\n                    to right,\n                    transparent 0%,\n                    rgba(255, 255, 255, 0.2) 50%,\n                    transparent 100%\n                );\n                transition: all 0.8s ease;\n                z-index: 1;\n            }\n            \n            .pro-trial-btn:hover:before {\n                left: 100%;\n            }\n            \n            .pro-trial-btn:hover {\n                transform: translateY(-2px);\n                box-shadow: 3px 3px 0 0 var(--primary-color);\n                opacity: 0.9;\n            }\n            \n            .pro-trial-btn > * {\n                position: relative;\n                z-index: 2;\n            }\n            \n            .dismiss-btn {\n                background: var(--dark-grey);\n                color: var(--text-color);\n                border: 2px solid var(--border-color);\n                border-radius: var(--border-radius);\n                padding: 12px 24px;\n                font-size: 1rem;\n                font-weight: bold;\n                cursor: pointer;\n                box-shadow: var(--box-shadow);\n                transition: all 0.2s ease;\n                position: relative;\n                overflow: hidden;\n                display: flex;\n                align-items: center;\n                justify-content: center;\n                gap: 8px;\n            }\n            \n            .dismiss-btn:before {\n                content: '';\n                position: absolute;\n                top: 0;\n                left: -100%;\n                width: 100%;\n                height: 100%;\n                background: linear-gradient(\n                    to right,\n                    transparent 0%,\n                    rgba(255, 255, 255, 0.2) 50%,\n                    transparent 100%\n                );\n                transition: all 0.8s ease;\n                z-index: 1;\n            }\n            \n            .dismiss-btn:hover:before {\n                left: 100%;\n            }\n            \n            .dismiss-btn:hover {\n                transform: translateY(-2px);\n                box-shadow: 3px 3px 0 0 var(--primary-color);\n                opacity: 0.9;\n            }\n            \n            .dismiss-btn > * {\n                position: relative;\n                z-index: 2;\n            }\n            \n            /* Animation for modal */\n            @keyframes modalPop {\n                0% {\n                    transform: scale(0.7);\n                    opacity: 0;\n                }\n                100% {\n                    transform: scale(1);\n                    opacity: 1;\n                }\n            }\n        ";
    document.head.appendChild(_0x2efff3);
  }
}
function a0_0x470c3b() {
  if (!a0_0x5ee791) {
    return "24:00:00";
  }
  const _0x2bf4c6 = new Date(a0_0x5ee791);
  const _0x14e764 = new Date();
  _0x2bf4c6.setHours(_0x2bf4c6.getHours() + 24);
  const _0x2e6ce8 = _0x2bf4c6 - _0x14e764;
  if (_0x2e6ce8 <= 0) {
    return "00:00:00";
  }
  const _0x2f17f6 = Math.floor(_0x2e6ce8 / 3600000);
  const _0x9641fd = Math.floor(_0x2e6ce8 % 3600000 / 60000);
  const _0x201e82 = Math.floor(_0x2e6ce8 % 60000 / 1000);
  return String(_0x2f17f6).padStart(2, "0") + ":" + String(_0x9641fd).padStart(2, "0") + ":" + String(_0x201e82).padStart(2, "0");
}
function exportFields(selected = null, rows = []) {
  if (selected) return selected;
  const columns = new Set(["keyword", "name", "summary", "fullAddress", "streetAddress", "city", "zip", "municipality", "state", "country", "timezone", "phone", "phoneStandardFormat", "website", "cleanWebsiteUrl", "domain", "email1", "email2", "facebook", "instagram", "linkedin", "youtube", "tiktok", "twitter", "yelp", "whatsapp", "telegram", "pinterest", "snapchat", "firstCategory", "secondCategory", "allCategories", "claimedGoogleMyBusiness", "reviewsCount", "averageRating", "businessStatus", "hours", "todaysHours", "is24Hours", "saturday", "sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "favicon_url", "logo_url", "facebook_pixel_id", "gtm_container_id", "latitude", "longitude", "coordinates", "placeId", "googleFeatureId", "menuLink", "gmbUrl", "cid", "googleKnowledgeUrl", "kgmid", "photosPageUrl", "favicon", "reviewUrl", "utmSource", "utmMedium", "utmCampaign", "accessibility", "serviceOptions", "crowd", "amenities", "fromTheBusiness", "payments", "offerings", "parking", "searchRank", "localSeoScore", "profileCompleteness", "reviewScore", "reviewGap", "ratingGap", "searchKeyword", "searchCity", "searchState", "searchCountry", "searchResultType", "phoneUri", "internationalPhone", "streetNumber", "countryCode", "language", "locale", "googleMapsInternalId", "businessTypeId", "hasWebsite", "hasPhone", "hasHours", "hasSummary", "hasReviews", "hasServices"]);
  for (const row of rows || []) for (const key of Object.keys(row)) columns.add(key);
  return Array.from(columns);
}
function a0_0x22ab1d() {
  return {
    keyword: "Keyword",
    name: "Name",
    summary: "Summary",
    fullAddress: "Full Address",
    streetAddress: "Street Address",
    city: "City",
    zip: "Zip",
    municipality: "Municipality",
    state: "State",
    country: "Country",
    timezone: "Timezone",
    phone: "Phone",
    phoneStandardFormat: "Phone (Standard)",
    website: "Website",
    cleanWebsiteUrl: "Clean Website URL",
    domain: "Domain",
    email1: "Email 1",
    email2: "Email 2",
    facebook: "Facebook",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    youtube: "YouTube",
    tiktok: "TikTok",
    twitter: "Twitter",
    yelp: "Yelp",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    pinterest: "Pinterest",
    snapchat: "Snapchat",
    firstCategory: "Category",
    secondCategory: "Second Category",
    allCategories: "All Categories",
    claimedGoogleMyBusiness: "Claimed",
    reviewsCount: "Reviews Count",
    averageRating: "Average Rating",
    businessStatus: "Status",
    hours: "Hours",
    todaysHours: "Today's Hours",
    is24Hours: "24 Hours",
    saturday: "Saturday",
    sunday: "Sunday",
    monday: "Monday",
    tuesday: "Tuesday",
    wednesday: "Wednesday",
    thursday: "Thursday",
    friday: "Friday",
    favicon_url: "Favicon URL",
    logo_url: "Logo URL",
    facebook_pixel_id: "Facebook Pixel ID",
    gtm_container_id: "GTM Container ID",
    latitude: "Latitude",
    longitude: "Longitude",
    coordinates: "Coordinates",
    placeId: "Place ID",
    googleFeatureId: "Feature ID",
    menuLink: "Menu Link",
    gmbUrl: "GMB URL",
    cid: "CID",
    googleKnowledgeUrl: "Knowledge URL",
    kgmid: "KGMID",
    photosPageUrl: "Photos URL",
    favicon: "Favicon",
    reviewUrl: "Review URL",
    utmSource: "UTM Source",
    utmMedium: "UTM Medium",
    utmCampaign: "UTM Campaign",
    accessibility: "Accessibility",
    serviceOptions: "Service Options",
    crowd: "Crowd",
    amenities: "Amenities",
    fromTheBusiness: "From The Business",
    payments: "Payments",
    offerings: "Offerings",
    parking: "Parking",
    searchRank: "Search Rank",
    localSeoScore: "Local SEO Score",
    profileCompleteness: "Profile Completeness %",
    reviewScore: "Review Score",
    reviewGap: "Review Gap",
    ratingGap: "Rating Gap",
    searchKeyword: "Search Keyword",
    searchCity: "Search City",
    searchState: "Search State",
    searchCountry: "Search Country",
    searchResultType: "Result Type",
    phoneUri: "Phone URI",
    internationalPhone: "International Phone",
    streetNumber: "Street Number",
    countryCode: "Country Code",
    language: "Language",
    locale: "Locale",
    googleMapsInternalId: "Google Internal ID",
    businessTypeId: "Business Type ID",
    hasWebsite: "Has Website",
    hasPhone: "Has Phone",
    hasHours: "Has Hours",
    hasSummary: "Has Summary",
    hasReviews: "Has Reviews",
    hasServices: "Has Services"
  };
}
function a0_0x264edd(_0x22b562, _0x5f5595) {
  if (!_0x22b562) {
    return "";
  }
  if (agencyAccess) {
    return _0x22b562;
  }
  let _0x3109a9 = "";
  if (_0x5f5595.startsWith("email")) {
    _0x3109a9 = "Premium";
  } else if (["facebook", "instagram", "linkedin", "youtube", "tiktok", "twitter", "yelp"].includes(_0x5f5595)) {
    _0x3109a9 = "Premium";
  } else if (_0x5f5595 === "kgmid") {
    _0x3109a9 = "Premium";
  } else {
    _0x3109a9 = "Premium";
  }
  return "<span class=\"blurred-content\" data-type=\"" + _0x5f5595 + "\" data-premium=\"true\">" + _0x3109a9 + "</span>";
}
function a0_0xa7f6a(_0x5f09da, _0x18e424, _0x1b5286 = null) {
  if (!_0x5f09da) {
    return "";
  }
  if (agencyAccess) {
    if (_0x1b5286) {
      return "<a href=\"" + _0x5f09da + "\" target=\"_blank\" rel=\"noopener noreferrer\">" + _0x1b5286 + "</a>";
    } else {
      return "<a href=\"" + _0x5f09da + "\" target=\"_blank\" rel=\"noopener noreferrer\">" + _0x5f09da + "</a>";
    }
  }
  let _0x1b0738 = "Premium";
  return "<span class=\"blurred-content\" data-type=\"" + _0x18e424 + "\" data-premium=\"true\">" + _0x1b0738 + "</span>";
}
async function a0_0x3d01d9(_0x3369b7) {
  const _0x162ed1 = _0x3369b7.target.files[0];
  if (!_0x162ed1) {
    return;
  }
  _0x3369b7.target.value = "";
  const _0x4bf797 = _0x162ed1.name.split(".").pop().toLowerCase();
  const _0x5bbcc0 = _0x4bf797 === "csv" ? "CSV" : _0x4bf797 === "txt" ? "TXT" : "file";
  a0_0x3de107("Reading " + _0x5bbcc0 + " file...", "info");
  try {
    const _0x5dbe5d = await a0_0x3cbed8(_0x162ed1);
    const _0x3c1549 = a0_0x3b1d27(_0x5dbe5d);
    if (_0x3c1549.length === 0) {
      a0_0x3de107("No valid keywords found in the " + _0x5bbcc0 + " file.", "error");
      return;
    }
    const _0x33944b = _0x3c1549.join(", ");
    document.getElementById("keywordInput").value = _0x33944b;
    a0_0xf56f44(0, _0x3c1549.length);
    a0_0x3de107("Loaded " + _0x3c1549.length + " keywords from " + _0x5bbcc0 + " file.", "success");
  } catch (_0x1dc9bd) {
    console.error("Error processing " + _0x5bbcc0 + " file:", _0x1dc9bd);
    a0_0x3de107("Error processing " + _0x5bbcc0 + " file. Check format.", "error");
  }
}
function a0_0x3cbed8(_0x55999a) {
  return new Promise((_0xb5f8eb, _0x15bddf) => {
    const _0xefd5f9 = new FileReader();
    _0xefd5f9.onload = _0x49d192 => _0xb5f8eb(_0x49d192.target.result);
    _0xefd5f9.onerror = _0x136e13 => _0x15bddf(_0x136e13);
    _0xefd5f9.readAsText(_0x55999a);
  });
}
function a0_0x3b1d27(_0x815eb7) {
  const _0x198d9d = _0x815eb7.split(/\r?\n/);
  let _0x298b49 = [];
  _0x198d9d.forEach(_0x279042 => {
    _0x279042 = _0x279042.trim();
    if (_0x279042 === "" || _0x279042.startsWith("#")) {
      return;
    }
    if (_0x279042.includes(",")) {
      const _0x399517 = _0x279042.split(",").map(_0x15843d => _0x15843d.trim()).filter(_0x333205 => _0x333205 !== "");
      _0x298b49.push(..._0x399517);
    } else {
      _0x298b49.push(_0x279042);
    }
  });
  return _0x298b49;
}
function a0_0xf56f44(_0x397116 = 0, _0xdbc726 = 0) {
  const _0x180a9e = document.getElementById("keywordCount");
  if (_0x180a9e) {
    if (_0xdbc726 === 0) {
      _0x180a9e.textContent = "0/0";
    } else {
      _0x180a9e.textContent = _0x397116 + "/" + _0xdbc726;
    }
  }
}
async function a0_0x394853() {
  if (a0_0x5b5f77) {
    a0_0x5b5f77.classList.add("show");
    await a0_0x222294();
  }
}
function a0_0x3c2efa() {
  if (a0_0x5b5f77) {
    a0_0x5b5f77.classList.remove("show");
  }
}
async function a0_0x222294() {
  if (!a0_0x271b96 || !a0_0x38ad60 || !a0_0x44d48c) {
    return;
  }
  a0_0x271b96.style.display = "block";
  a0_0x38ad60.style.display = "none";
  a0_0x44d48c.style.display = "none";
  try {
    const _0x5cc18d = await a0_0x1a64d9();
    if (!_0x5cc18d || !_0x5cc18d.licenseKey) {
      throw new Error("No license key found");
    }
    const _0x1c892d = {
      licenseKey: _0x5cc18d.licenseKey,
      deviceId: a0_0x198a52,
      action: "list"
    };
    const _0x56a075 = await fetch("https://boltscraper.com/api/v2/zeta5", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Product-Type": "google-maps"
      },
      body: JSON.stringify(_0x1c892d)
    });
    const _0x3c419b = await _0x56a075.json();
    if (_0x3c419b.success && _0x3c419b.devices && _0x3c419b.devices.length > 0) {
      a0_0x19dba5(_0x3c419b.devices);
    } else {
      a0_0x587257();
    }
  } catch (_0x5b8fd4) {
    console.error("[Device Management] Error loading devices:", _0x5b8fd4);
    a0_0x587257();
  } finally {
    a0_0x271b96.style.display = "none";
  }
}
function a0_0x19dba5(_0x378945) {
  if (!a0_0x38ad60) {
    return;
  }
  a0_0x38ad60.innerHTML = "";
  const _0x1ac754 = _0x378945.filter(_0x201bbd => _0x201bbd.is_active);
  _0x1ac754.forEach(_0x38b984 => {
    const _0x206c34 = document.createElement("div");
    _0x206c34.className = "device-card";
    const _0x40ff6a = _0x38b984.device_id === a0_0x198a52;
    const _0x3aecf1 = _0x38b984.device_name || null;
    let _0x122cf5 = _0x3aecf1;
    if (!_0x122cf5) {
      const _0x398557 = _0x38b984.device_id || "";
      _0x122cf5 = _0x398557.length > 12 ? "Device: " + _0x398557.substring(9, 18) : "Device: " + _0x398557;
    }
    _0x206c34.innerHTML = "\n            <div class=\"device-info\">\n                <div class=\"device-name-section\">\n                    <div class=\"device-display-name\">\n                        <i class=\"fa-solid fa-desktop\"></i>\n                        <span class=\"device-name-text\" data-device-id=\"" + _0x38b984.device_id + "\">" + _0x122cf5 + "</span>\n                        " + (_0x40ff6a ? "<span class=\"current-device-badge\"></span>" : "") + "\n                        <button class=\"edit-device-name-btn\" data-device-id=\"" + _0x38b984.device_id + "\" title=\"Edit device name\">\n                            <i class=\"fa-solid fa-edit\"></i>\n                        </button>\n                    </div>\n                    <div class=\"device-name-edit\" style=\"display: none;\" data-device-id=\"" + _0x38b984.device_id + "\">\n                        <input type=\"text\" class=\"device-name-input\" value=\"" + (_0x3aecf1 || "") + "\" placeholder=\"Enter device name\" maxlength=\"50\">\n                        <div class=\"device-name-actions\">\n                            <button class=\"save-device-name-btn\" data-device-id=\"" + _0x38b984.device_id + "\">\n                                <i class=\"fa-solid fa-check\"></i>\n                            </button>\n                            <button class=\"cancel-device-name-btn\" data-device-id=\"" + _0x38b984.device_id + "\">\n                                <i class=\"fa-solid fa-times\"></i>\n                            </button>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"device-details\">\n                    <span class=\"device-activated\">Activated: " + new Date(_0x38b984.activated_at).toLocaleDateString() + "</span>\n                    <span class=\"device-last-seen\">Last seen: " + new Date(_0x38b984.last_seen_at).toLocaleDateString() + "</span>\n                </div>\n            </div>\n            <div class=\"device-actions\">\n                " + (!_0x40ff6a ? "<button class=\"deactivate-device-btn\" data-device-id=\"" + _0x38b984.device_id + "\">\n                    <i class=\"fa-solid fa-times\"></i> Remove\n                </button>" : "<span class=\"current-device-label\">This Device</span>") + "\n            </div>\n        ";
    a0_0x38ad60.appendChild(_0x206c34);
  });
  const _0x564e6f = a0_0x38ad60.querySelectorAll(".deactivate-device-btn");
  _0x564e6f.forEach(_0xed911 => {
    _0xed911.addEventListener("click", async _0x56e265 => {
      const _0x27806e = _0x56e265.target.closest(".deactivate-device-btn").dataset.deviceId;
      await a0_0x14d926(_0x27806e);
    });
  });
  const _0x2c5218 = a0_0x38ad60.querySelectorAll(".edit-device-name-btn");
  _0x2c5218.forEach(_0x2c2d1c => {
    _0x2c2d1c.addEventListener("click", _0x5861b9 => {
      const _0x4a32b2 = _0x5861b9.target.closest(".edit-device-name-btn").dataset.deviceId;
      a0_0x3d90cd(_0x4a32b2);
    });
  });
  const _0x1947aa = a0_0x38ad60.querySelectorAll(".save-device-name-btn");
  _0x1947aa.forEach(_0x2ce038 => {
    _0x2ce038.addEventListener("click", async _0x33a4f5 => {
      const _0x17f8e3 = _0x33a4f5.target.closest(".save-device-name-btn").dataset.deviceId;
      await a0_0x2ccd1a(_0x17f8e3);
    });
  });
  const _0x42948a = a0_0x38ad60.querySelectorAll(".cancel-device-name-btn");
  _0x42948a.forEach(_0x30cffa => {
    _0x30cffa.addEventListener("click", _0x4acd62 => {
      const _0x1635c2 = _0x4acd62.target.closest(".cancel-device-name-btn").dataset.deviceId;
      a0_0x49986c(_0x1635c2);
    });
  });
  const _0x1a7cea = a0_0x38ad60.querySelectorAll(".device-name-input");
  _0x1a7cea.forEach(_0x23ce84 => {
    _0x23ce84.addEventListener("keypress", async _0x227c64 => {
      if (_0x227c64.key === "Enter") {
        const _0x362bb1 = _0x227c64.target.closest(".device-name-edit").dataset.deviceId;
        await a0_0x2ccd1a(_0x362bb1);
      } else if (_0x227c64.key === "Escape") {
        const _0x5dcde1 = _0x227c64.target.closest(".device-name-edit").dataset.deviceId;
        a0_0x49986c(_0x5dcde1);
      }
    });
  });
  if (_0x1ac754.length > 0) {
    a0_0x38ad60.style.display = "block";
    a0_0x44d48c.style.display = "none";
  } else {
    a0_0x38ad60.style.display = "none";
    a0_0x44d48c.style.display = "block";
  }
}
function a0_0x587257() {
  if (a0_0x38ad60 && a0_0x44d48c) {
    a0_0x38ad60.style.display = "none";
    a0_0x44d48c.style.display = "block";
  }
}
function a0_0x3d90cd(_0x1b0957) {
  if (!a0_0x38ad60) {
    console.error("Device list element not found");
    return;
  }
  const _0x2f7450 = Array.from(a0_0x38ad60.querySelectorAll(".device-card")).find(_0x4b705b => _0x4b705b.querySelector("[data-device-id=\"" + _0x1b0957 + "\"]"));
  if (!_0x2f7450) {
    console.error("Device card not found for device:", _0x1b0957);
    return;
  }
  const _0x2533be = _0x2f7450.querySelector(".device-display-name");
  const _0x5be817 = _0x2f7450.querySelector(".device-name-edit");
  if (!_0x2533be || !_0x5be817) {
    console.error("Device sections not found for device:", _0x1b0957);
    return;
  }
  const _0x500d80 = _0x5be817.querySelector(".device-name-input");
  if (!_0x500d80) {
    console.error("Device name input not found for device:", _0x1b0957);
    return;
  }
  _0x2533be.style.display = "none";
  _0x5be817.style.display = "flex";
  _0x500d80.focus();
  _0x500d80.select();
}
function a0_0x49986c(_0x3862e0) {
  if (!a0_0x38ad60) {
    console.error("Device list element not found");
    return;
  }
  const _0x3a368a = Array.from(a0_0x38ad60.querySelectorAll(".device-card")).find(_0x517395 => _0x517395.querySelector("[data-device-id=\"" + _0x3862e0 + "\"]"));
  if (!_0x3a368a) {
    console.error("Device card not found for device:", _0x3862e0);
    return;
  }
  const _0x9536e4 = _0x3a368a.querySelector(".device-display-name");
  const _0x31520a = _0x3a368a.querySelector(".device-name-edit");
  if (!_0x9536e4 || !_0x31520a) {
    console.error("Device sections not found for device:", _0x3862e0);
    return;
  }
  _0x9536e4.style.display = "flex";
  _0x31520a.style.display = "none";
}
async function a0_0x2ccd1a(_0x3a66be) {
  try {
    if (!a0_0x38ad60) {
      console.error("Device list element not found");
      return;
    }
    const _0x5b1bf5 = Array.from(a0_0x38ad60.querySelectorAll(".device-card")).find(_0x1ef6ca => _0x1ef6ca.querySelector("[data-device-id=\"" + _0x3a66be + "\"]"));
    if (!_0x5b1bf5) {
      console.error("Device card not found for device:", _0x3a66be);
      return;
    }
    const _0x2c4e75 = _0x5b1bf5.querySelector(".device-name-edit");
    if (!_0x2c4e75) {
      console.error("Edit section not found for device:", _0x3a66be);
      return;
    }
    const _0x1cbcc6 = _0x2c4e75.querySelector(".device-name-input");
    if (!_0x1cbcc6) {
      console.error("Input element not found for device:", _0x3a66be);
      return;
    }
    const _0x567597 = _0x1cbcc6.value.trim();
    if (_0x567597.length > 50) {
      a0_0x3de107("Device name must be 50 characters or less", "error");
      return;
    }
    const _0x1ca4cf = await a0_0x1a64d9();
    if (!_0x1ca4cf || !_0x1ca4cf.licenseKey) {
      throw new Error("No license key found");
    }
    const _0x24db6f = _0x2c4e75.querySelector(".save-device-name-btn");
    const _0x10722d = _0x24db6f.innerHTML;
    _0x24db6f.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i>";
    _0x24db6f.disabled = true;
    const _0x540bec = await fetch("https://boltscraper.com/api/v2/iota8", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Product-Type": "google-maps"
      },
      body: JSON.stringify({
        licenseKey: _0x1ca4cf.licenseKey,
        action: "update",
        deviceId: _0x3a66be,
        deviceName: _0x567597 || null
      })
    });
    const _0x3d3413 = await _0x540bec.json();
    if (_0x3d3413.success) {
      const _0x53e8de = a0_0x38ad60.querySelector(".device-card:has([data-device-id=\"" + _0x3a66be + "\"])");
      if (!_0x53e8de) {
        console.error("[Device Management] Device card not found for device:", _0x3a66be);
        return;
      }
      const _0x3e8b3c = _0x53e8de.querySelector(".device-name-text");
      const _0x305ff9 = _0x53e8de.querySelector(".device-id-secondary");
      if (_0x3e8b3c) {
        if (_0x567597) {
          _0x3e8b3c.textContent = _0x567597;
          if (!_0x305ff9) {
            const _0x269df1 = document.createElement("div");
            _0x269df1.className = "device-id-secondary";
            _0x269df1.textContent = "Device ID: " + _0x3a66be;
            _0x3e8b3c.closest(".device-name-section").appendChild(_0x269df1);
          }
        } else {
          _0x3e8b3c.textContent = "Device: " + _0x3a66be;
          if (_0x305ff9) {
            _0x305ff9.remove();
          }
        }
      }
      a0_0x49986c(_0x3a66be);
      a0_0x3de107("Device name updated successfully", "success");
    } else {
      throw new Error(_0x3d3413.error || "Failed to update device name");
    }
  } catch (_0x1a706b) {
    console.error("[Device Management] Error updating device name:", _0x1a706b);
    a0_0x3de107("Failed to update device name: " + _0x1a706b.message, "error");
  } finally {
    const _0x58fbf1 = a0_0x38ad60.querySelector(".device-card:has([data-device-id=\"" + _0x3a66be + "\"])");
    if (_0x58fbf1) {
      const _0x467e8c = _0x58fbf1.querySelector(".device-name-edit");
      if (_0x467e8c) {
        const _0x1086d0 = _0x467e8c.querySelector(".save-device-name-btn");
        if (_0x1086d0) {
          _0x1086d0.innerHTML = "<i class=\"fa-solid fa-check\"></i>";
          _0x1086d0.disabled = false;
        }
      }
    }
  }
}
async function a0_0x14d926(_0x507e85) {
  const _0x3b1c50 = await a0_0x45a1b4("Are you sure you want to remove this device? This will immediately revoke its access to PRO features.");
  if (!_0x3b1c50) {
    return;
  }
  try {
    const _0x391778 = await a0_0x1a64d9();
    if (!_0x391778 || !_0x391778.licenseKey) {
      throw new Error("No license key found");
    }
    const _0x3a913f = await fetch("https://boltscraper.com/api/v2/zeta5", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Product-Type": "google-maps"
      },
      body: JSON.stringify({
        licenseKey: _0x391778.licenseKey,
        deviceId: a0_0x198a52,
        targetDeviceId: _0x507e85,
        action: "deactivate"
      })
    });
    const _0x357a4a = await _0x3a913f.json();
    if (_0x357a4a.success) {
      await a0_0x222294();
      a0_0x3de107("Device removed successfully", "success");
    } else {
      a0_0x3de107(_0x357a4a.message || "Failed to remove device", "error");
    }
  } catch (_0x282643) {
    console.error("[Device Management] Error deactivating device:", _0x282643);
    a0_0x3de107("An error occurred while removing the device", "error");
  }
}
function a0_0x23849c() {
  if (a0_0xdfa367) {
    a0_0xdfa367.classList.add("show");
    if (a0_0x1a02b8) {
      a0_0x504495().then(_0x88c879 => {
        a0_0x1a02b8.style.display = _0x88c879.connected ? "flex" : "none";
      });
    }
    a0_0x44f54c();
  }
}
function a0_0x4bda37() {
  if (a0_0xdfa367) {
    a0_0xdfa367.classList.remove("show");
  }
}
async function a0_0x44f54c(_0x212c91 = null, _0x3963b3 = null, _0x36eeed = false) {
  if (!a0_0x295823 || !a0_0x1342c8 || !a0_0xe2b478) {
    return;
  }
  try {
    a0_0x1342c8.style.display = "block";
    a0_0x295823.style.display = "none";
    a0_0xe2b478.style.display = "none";
    try {
      const _0x43f7da = await chrome.runtime.sendMessage({
        action: "getActiveTasks"
      });
      if (_0x43f7da && _0x43f7da.success && _0x43f7da.tasks) {
        Object.assign(a0_0x2ad107, _0x43f7da.tasks);
      }
    } catch (_0x21958c) {
      console.warn("[History] Could not fetch active tasks from background:", _0x21958c);
    }
    let _0x8f12b2 = await a0_0x2e8e3a(null, _0x212c91);
    if (_0x3963b3 && _0x3963b3.trim()) {
      const _0x4f3b8f = _0x3963b3.toLowerCase().trim();
      _0x8f12b2 = _0x8f12b2.filter(_0x3ff5ca => {
        if (_0x3ff5ca.note && _0x3ff5ca.note.toLowerCase().includes(_0x4f3b8f)) {
          return true;
        }
        const _0xa4bbb8 = new Date(_0x3ff5ca.timestamp).toLocaleDateString().toLowerCase();
        if (_0xa4bbb8.includes(_0x4f3b8f)) {
          return true;
        }
        const _0x48c754 = new Date(_0x3ff5ca.timestamp).toLocaleTimeString().toLowerCase();
        if (_0x48c754.includes(_0x4f3b8f)) {
          return true;
        }
        return false;
      });
    }
    let _0x1145ca = false;
    try {
      const {
        isGoogleConnected: _0x1e5ade
      } = await Promise.resolve().then(() => {
        a0_0x362cce();
        return a0_0x1d59cf;
      });
      const _0x454206 = await _0x1e5ade();
      _0x1145ca = _0x454206.connected;
      if (_0x1145ca && !_0x36eeed) {
        const {
          listCloudSessions: _0xb12bbc
        } = await Promise.resolve().then(() => {
          a0_0x12daea();
          return a0_0x1fe973;
        });
        const _0x1ce89b = await _0xb12bbc();
        const _0x1a6bf8 = new Set(_0x8f12b2.map(_0x514758 => _0x514758.id));
        const _0x162979 = new Set(_0x8f12b2.map(_0x118718 => _0x118718.uuid).filter(Boolean));
        for (const _0x523251 of _0x8f12b2) {
          const _0x1b594a = _0x1ce89b.find(_0xe92f76 => _0xe92f76.id === _0x523251.id || _0x523251.uuid && _0xe92f76.uuid === _0x523251.uuid);
          if (_0x1b594a) {
            _0x523251._syncStatus = "synced";
            _0x523251._driveFileId = _0x1b594a.driveFileId;
            _0x523251._isSpreadsheet = _0x1b594a.isSpreadsheet;
            _0x523251._driveFileSize = _0x1b594a.size || 0;
            if (_0x1b594a.isSpreadsheet) {
              _0x523251.googleSheetId = _0x1b594a.driveFileId;
              _0x523251.googleSheetUrl = _0x523251.googleSheetUrl || "https://docs.google.com/spreadsheets/d/" + _0x1b594a.driveFileId + "/edit";
            }
          } else {
            _0x523251._syncStatus = "local";
          }
          if (_0x1b594a) {
            if (_0x1b594a.note && _0x1b594a.note !== _0x523251.note) {
              console.log("[Cloud Sync] Syncing note for session " + _0x523251.id + " from cloud: \"" + _0x1b594a.note + "\"");
              _0x523251.note = _0x1b594a.note;
              a0_0x3ffb52(_0x523251.id, _0x1b594a.note).catch(_0x161310 => {
                console.warn("[Cloud Sync] Failed to update local note for " + _0x523251.id + ":", _0x161310);
              });
            }
          }
        }
        for (const _0x351809 of _0x1ce89b) {
          if (!_0x1a6bf8.has(_0x351809.id) && (!_0x351809.uuid || !_0x162979.has(_0x351809.uuid))) {
            const _0x236c89 = {
              id: _0x351809.id,
              uuid: _0x351809.uuid || null,
              timestamp: _0x351809.modifiedTime,
              keywordCount: _0x351809.keywordCount,
              leads: [],
              _leadCount: _0x351809.leadsCount,
              _syncStatus: "cloud",
              _driveFileId: _0x351809.driveFileId,
              _driveFileSize: _0x351809.size || 0,
              _isSpreadsheet: _0x351809.isSpreadsheet,
              googleSheetId: _0x351809.isSpreadsheet ? _0x351809.driveFileId : null,
              googleSheetUrl: _0x351809.isSpreadsheet ? "https://docs.google.com/spreadsheets/d/" + _0x351809.driveFileId + "/edit" : null,
              note: _0x351809.note || ""
            };
            _0x8f12b2.push(_0x236c89);
          }
        }
        _0x8f12b2.sort((_0x378796, _0x6b6281) => new Date(_0x6b6281.timestamp) - new Date(_0x378796.timestamp));
      }
    } catch (_0x3f003f) {
      console.warn("[Cloud Sync] Error merging cloud sessions:", _0x3f003f);
      if (_0x3f003f.message && _0x3f003f.message.includes("permission")) {
        a0_0xed087e("Google Drive permission is missing. Reconnect Google in Settings and allow Drive access.", "error", 0);
      }
    }
    a0_0x1342c8.style.display = "none";
    if (_0x8f12b2.length === 0) {
      a0_0xe2b478.style.display = "block";
      a0_0x295823.style.display = "none";
    } else {
      a0_0xe2b478.style.display = "none";
      a0_0x295823.style.display = "block";
      a0_0x295823.innerHTML = "";
      _0x8f12b2.forEach(_0x4f01ca => {
        const _0x2a6644 = a0_0x124550(_0x4f01ca, _0x1145ca);
        a0_0x295823.appendChild(_0x2a6644);
      });
    }
  } catch (_0xee6c03) {
    console.error("Error loading history:", _0xee6c03);
    a0_0x1342c8.style.display = "none";
    a0_0xe2b478.style.display = "block";
    a0_0xe2b478.textContent = "Error loading history. Please try again.";
  }
}
function a0_0x124550(_0x5cc144, _0x7e6c41 = false) {
  const _0xc58dcd = document.createElement("div");
  _0xc58dcd.className = "history-entry";
  const _0x2c08cf = new Date(_0x5cc144.timestamp);
  const _0x2a0fe8 = _0x2c08cf.toLocaleDateString();
  const _0x2103db = _0x2c08cf.toLocaleTimeString();
  const _0x4da5de = !_0x7e6c41 ? "" : _0x5cc144._syncStatus === "cloud" ? "<span title=\"Cloud only (from another device)\" style=\"margin-left: 6px; font-size: 11px; padding: 1px 6px; background: #1e3a5f; color: #60a5fa; border-radius: 4px;\">☁️ Cloud</span>" : _0x5cc144._syncStatus === "synced" ? "<span title=\"Synced to Drive\" style=\"margin-left: 6px; font-size: 11px; padding: 1px 6px; background: #1a3a2a; color: #4ade80; border-radius: 4px;\">✅ Synced</span>" : "";
  const _0x2b2296 = _0x5cc144._leadCount || (_0x5cc144.leads ? _0x5cc144.leads.length : 0);
  const _0x5208a8 = a0_0x1884a8(_0x5cc144);
  const _0x504d31 = a0_0x482be5 && _0x5cc144.id === a0_0x402d06;
  const _0x47b15a = _0x504d31 ? "" : "\n        <button class=\"history-action-btn\" data-id=\"" + _0x5cc144.id + "\" data-action=\"delete\" title=\"Delete\">\n            <i class=\"fa-solid fa-trash\"></i>\n            <span>Delete</span>\n        </button>\n    ";
  _0xc58dcd.innerHTML = "\n        <div class=\"history-entry-main\">\n            <div class=\"history-entry-date\">\n                " + _0x2a0fe8 + " " + _0x2103db + " " + _0x4da5de + "\n            </div>\n            <div class=\"history-entry-inline-sync-slot\"></div>\n            <div class=\"history-entry-note\">\n                <div class=\"note-display " + (_0x5cc144.note ? "" : "empty-note") + "\">\n                    <i class=\"fa-solid fa-note-sticky\"></i>\n                    <span class=\"note-text\">" + (_0x5cc144.note || "Click to add note") + "</span>\n                </div>\n                <div class=\"note-edit\" style=\"display: none;\">\n                    <input type=\"text\" class=\"note-input\" value=\"" + (_0x5cc144.note || "") + "\" placeholder=\"Enter session note/name...\">\n                    <div class=\"note-edit-buttons\">\n                        <button class=\"note-save-btn\" data-id=\"" + _0x5cc144.id + "\">\n                            <i class=\"fa-solid fa-check\"></i>\n                        </button>\n                        <button class=\"note-cancel-btn\">\n                            <i class=\"fa-solid fa-times\"></i>\n                        </button>\n                    </div>\n                </div>\n            </div>\n            <div class=\"history-entry-stats\">\n                <div class=\"history-entry-detail\">\n                    <i class=\"fa-solid fa-users\"></i>\n                    <span>" + _0x2b2296 + " leads</span>\n                </div>\n                <div class=\"history-entry-detail\">\n                    <i class=\"fa-solid fa-key\"></i>\n                    <span>" + (_0x5cc144.keywordCount || 0) + " keywords</span>\n                </div>\n            </div>\n        </div>\n        <div class=\"history-entry-actions\">\n            <button class=\"history-action-btn\" data-id=\"" + _0x5cc144.id + "\" data-action=\"view\" title=\"View Session Data\">\n                <i class=\"fa-solid fa-eye\"></i>\n                <span>View</span>\n            </button>\n            <button class=\"history-action-btn\" data-id=\"" + _0x5cc144.id + "\" data-action=\"csv\" title=\"Export as CSV\">\n                <i class=\"fa-solid fa-file-csv\"></i>\n                <span>CSV</span>\n            </button>\n            <button class=\"history-action-btn\" data-id=\"" + _0x5cc144.id + "\" data-action=\"excel\" title=\"Export as Excel\">\n                <i class=\"fa-solid fa-file-excel\"></i>\n                <span>Excel</span>\n            </button>\n            " + (_0x5208a8 || !_0x7e6c41 || _0x504d31 ? "" : "\n            <button class=\"history-action-btn\" data-id=\"" + _0x5cc144.id + "\" data-action=\"sheets\" title=\"Open in Google\" style=\"background: linear-gradient(135deg, #0f9d58, #0b8043);\">\n                <i class=\"fa-solid fa-table\"></i>\n                <span>Sheets</span>\n            </button>\n            ") + "\n            " + _0x47b15a + "\n        </div>\n    ";
  if (_0x7e6c41 && _0x5cc144._syncStatus === "local" && !_0x504d31) {
    const _0x12ed18 = _0xc58dcd.querySelector(".history-entry-inline-sync-slot");
    const _0x42cf0d = "\n            <button class=\"history-action-btn local-sync-btn history-inline-sync-btn\" data-id=\"" + _0x5cc144.id + "\" title=\"Upload to Google Drive\" style=\"background: linear-gradient(135deg, #1e3a8a, #1d4ed8);\">\n                <i class=\"fa-solid fa-cloud-arrow-up\"></i>\n                <span>Sync</span>\n            </button>\n        ";
    if (_0x12ed18) {
      _0x12ed18.innerHTML = _0x42cf0d;
    }
    const _0x33ae6c = _0xc58dcd.querySelector(".history-inline-sync-btn");
    const _0x304e4a = "sync_" + _0x5cc144.id;
    const _0x4c9351 = "sheets_" + _0x5cc144.id;
    const _0x5cfac8 = a0_0x2ad107[_0x304e4a] || a0_0x2ad107[_0x4c9351];
    if (_0x5cfac8) {
      _0x33ae6c.disabled = true;
      _0x33ae6c.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i><span> " + _0x5cfac8.percent + "%</span>";
    }
    _0x33ae6c.addEventListener("click", () => {
      const _0x4c464e = "sync_" + _0x5cc144.id;
      _0x33ae6c.disabled = true;
      _0x33ae6c.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i><span> 0%</span>";
      const _0x4b50e4 = {
        status: "Saving in Cloud",
        percent: 0,
        taskType: "sync",
        sessionId: _0x5cc144.id
      };
      a0_0x2ad107[_0x4c464e] = _0x4b50e4;
      const _0x243e1d = _0x5cc144.id;
      (async () => {
        try {
          const {
            isGoogleConnected: _0x317252
          } = await Promise.resolve().then(() => {
            a0_0x362cce();
            return a0_0x1d59cf;
          });
          const _0x2e8a36 = await _0x317252();
          if (!_0x2e8a36.connected) {
            a0_0xed087e("Connect Google account first in Settings", "error");
            _0x33ae6c.innerHTML = "<i class=\"fa-solid fa-cloud-arrow-up\"></i><span>Sync</span>";
            _0x33ae6c.disabled = false;
            delete a0_0x2ad107[_0x4c464e];
            return;
          }
          const _0x230f92 = await a0_0x2e8e3a();
          const _0x2c320d = _0x230f92.find(_0x31a3a4 => _0x31a3a4.id === _0x243e1d);
          if (_0x2c320d && _0x2c320d.leads) {
            const _0x1673e7 = {
              action: "triggerCloudSync",
              sessionId: _0x243e1d
            };
            chrome.runtime.sendMessage(_0x1673e7);
            a0_0xed087e("Saving in Cloud...", "info", 0);
          } else {
            throw new Error("Session data not found");
          }
        } catch (_0x41a373) {
          console.warn("[Cloud Sync] Sync error:", _0x41a373);
          const _0x516462 = _0x41a373.message && _0x41a373.message.includes("permission") ? "Google Drive permission is missing. Reconnect Google in Settings and allow Drive access." : "Sync error: " + (_0x41a373.message || "Unknown error");
          a0_0xed087e(_0x516462, "error", 6000);
          _0x33ae6c.innerHTML = "<i class=\"fa-solid fa-cloud-arrow-up\"></i><span>Sync</span>";
          _0x33ae6c.disabled = false;
          delete a0_0x2ad107[_0x4c464e];
        }
      })();
    });
  }
  const _0x1e7fe8 = _0xc58dcd.querySelector("[data-action=\"view\"]");
  const _0x1f0d2f = _0xc58dcd.querySelector("[data-action=\"csv\"]");
  const _0x21befa = _0xc58dcd.querySelector("[data-action=\"excel\"]");
  const _0x2452d2 = _0xc58dcd.querySelector("[data-action=\"sheets\"]");
  const _0x4c4cb2 = _0xc58dcd.querySelector("[data-action=\"delete\"]");
  const _0x2c4756 = _0x5cc144._driveFileId || null;
  _0x1e7fe8.addEventListener("click", async () => {
    const _0x36f82e = _0x1e7fe8.innerHTML;
    _0x1e7fe8.disabled = true;
    _0x1e7fe8.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i><span>Loading...</span>";
    await a0_0x1aa5c8(_0x5cc144.id, _0x2c4756);
    _0x1e7fe8.disabled = false;
    _0x1e7fe8.innerHTML = _0x36f82e;
  });
  _0x1f0d2f.addEventListener("click", async () => {
    const _0xe2d316 = _0x1f0d2f.innerHTML;
    _0x1f0d2f.disabled = true;
    _0x1f0d2f.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i><span>Loading...</span>";
    await a0_0x5c9c32(_0x5cc144.id, "csv", _0x2c4756);
    _0x1f0d2f.disabled = false;
    _0x1f0d2f.innerHTML = _0xe2d316;
  });
  _0x21befa.addEventListener("click", async () => {
    const _0x177698 = _0x21befa.innerHTML;
    _0x21befa.disabled = true;
    _0x21befa.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i><span>Loading...</span>";
    await a0_0x5c9c32(_0x5cc144.id, "excel", _0x2c4756);
    _0x21befa.disabled = false;
    _0x21befa.innerHTML = _0x177698;
  });
  if (!_0x2452d2) {
    return _0xc58dcd;
  }
  const _0x1623f5 = "sheets_" + _0x5cc144.id;
  if (a0_0x2ad107[_0x1623f5]) {
    const _0x5708bb = a0_0x2ad107[_0x1623f5];
    _0x2452d2.disabled = true;
    _0x2452d2.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i><span> " + _0x5708bb.percent + "%</span>";
  }
  _0x2452d2.addEventListener("click", async () => {
    const _0x12bcc3 = "sheets_" + _0x5cc144.id;
    let _0x2c8517 = false;
    const _0x327aee = () => {
      _0x2452d2.disabled = false;
      _0x2452d2.innerHTML = "<i class=\"fa-solid fa-table\"></i><span>Sheets</span>";
    };
    _0x2452d2.disabled = true;
    _0x2452d2.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i>";
    try {
      const _0x2e390a = await a0_0x504495();
      if (!_0x2e390a.connected) {
        a0_0xed087e("Please connect your Google account first (Settings → Google tab)", "error", 5000);
        return;
      }
      const _0x32e40a = _0x5cc144.googleSheetId || (_0x5cc144._isSpreadsheet ? _0x2c4756 : null);
      const _0xc08103 = _0x5cc144.googleSheetUrl || (_0x32e40a ? "https://docs.google.com/spreadsheets/d/" + _0x32e40a + "/edit" : null);
      if (_0xc08103) {
        const _0x3f59e5 = _0x32e40a || a0_0x1f3d1a(_0xc08103);
        const _0x5ba161 = await a0_0x36f8f1(_0x3f59e5);
        if (_0x5ba161) {
          window.open(_0xc08103, "_blank");
          _0x2452d2.disabled = false;
          _0x2452d2.innerHTML = "<i class=\"fa-solid fa-table\"></i><span>Sheets</span>";
          return;
        } else {
          console.warn("[Sheets] Entry has sheet URL but Drive file missing or trashed. Clearing.");
          await a0_0x1e1eaf(_0x5cc144.id, null, null);
          _0x5cc144.googleSheetUrl = null;
          _0x5cc144.googleSheetId = null;
          _0x5cc144._isSpreadsheet = false;
        }
      }
      if (a0_0x482be5 && _0x5cc144.id === a0_0x402d06) {
        a0_0xed087e("Cannot export the currently active session while scraping. Stop scraping first.", "error", 3500);
        _0x327aee();
        return;
      }
      _0x2452d2.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i>";
      const _0x46941a = {
        status: "Saving in Cloud",
        percent: 0,
        taskType: "sheets",
        sessionId: _0x5cc144.id
      };
      a0_0x2ad107[_0x12bcc3] = _0x46941a;
      const _0x354218 = await a0_0x38acd0(_0x5cc144.id, _0x2c4756);
      if (!_0x354218 || !_0x354218.leads || _0x354218.leads.length === 0) {
        a0_0xed087e("No leads in this session.", "error");
        return;
      }
      const _0x332b01 = exportFields(null, _0x354218.leads);
      const _0x3812d5 = a0_0x22ab1d();
      if (a0_0x1884a8(_0x354218)) {
        a0_0xed087e("Session too large for Google Sheets. Please use CSV export instead.", "error", 5000);
        _0x327aee();
        return;
      }
      const _0x45c7a3 = _0x354218.keywordCount || 1;
      const _0x278799 = (_0x5cc144.note || _0x354218.note || "").trim();
      const _0x28edd5 = a0_0x5d676a(_0x5cc144.id, _0x354218.timestamp, _0x45c7a3, _0x354218.leads.length, _0x278799);
      const _0x2c2f12 = _0x354218.googleSheetId || _0x5cc144.googleSheetId || _0x354218._driveFileId || _0x5cc144._driveFileId || (_0x5cc144._isSpreadsheet ? _0x2c4756 : null);
      const _0x15ceb0 = {
        status: "Saving in Cloud",
        percent: 0,
        taskType: "sheets",
        sessionId: _0x5cc144.id
      };
      a0_0x2ad107[_0x12bcc3] = _0x15ceb0;
      _0x2452d2.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i><span> 0%</span>";
      _0x2c8517 = true;
      const _0x478636 = {
        action: "triggerSheetsExport",
        sessionId: _0x5cc144.id,
        fieldOrder: _0x332b01,
        fieldLabels: _0x3812d5,
        title: _0x28edd5,
        existingFileId: _0x2c2f12
      };
      chrome.runtime.sendMessage(_0x478636);
      a0_0xed087e("Saving in Cloud...", "info", 0);
    } catch (_0x35b38c) {
      console.error("[Sheets History] Error:", _0x35b38c);
      const _0x5b2d21 = _0x35b38c.message && _0x35b38c.message.includes("permission") ? "Google Drive permission is missing. Reconnect Google in Settings and allow Drive access." : "Error: " + _0x35b38c.message;
      a0_0xed087e(_0x5b2d21, "error", 6000);
    } finally {
      if (!_0x2c8517) {
        delete a0_0x2ad107[_0x12bcc3];
        _0x327aee();
      }
    }
  });
  if (_0x4c4cb2) {
    _0x4c4cb2.addEventListener("click", () => a0_0x267114(_0x5cc144.id, _0x5cc144._driveFileId, _0x5cc144._syncStatus));
  }
  const _0x260a2e = _0xc58dcd.querySelector(".note-display");
  const _0x38d722 = _0xc58dcd.querySelector(".note-edit");
  const _0x269bad = _0xc58dcd.querySelector(".note-input");
  const _0x983f45 = _0xc58dcd.querySelector(".note-save-btn");
  const _0x331be1 = _0xc58dcd.querySelector(".note-cancel-btn");
  _0x260a2e.addEventListener("click", () => {
    _0x260a2e.style.display = "none";
    _0x38d722.style.display = "flex";
    _0x269bad.focus();
    _0x269bad.select();
  });
  _0x983f45.addEventListener("click", async () => {
    const _0x4066d0 = _0x269bad.value.trim();
    const _0x2e124d = _0x983f45.innerHTML;
    try {
      _0x983f45.disabled = true;
      _0x983f45.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i>";
      let _0x358412;
      if (_0x5cc144._syncStatus === "cloud") {
        _0x358412 = await a0_0x38acd0(_0x5cc144.id, _0x5cc144._driveFileId);
        if (!_0x358412) {
          throw new Error("Could not download cloud session for update");
        }
      } else {
        const _0x289852 = await a0_0x2e8e3a();
        _0x358412 = _0x289852.find(_0x531776 => _0x531776.id === _0x5cc144.id);
      }
      await a0_0x3ffb52(_0x5cc144.id, _0x4066d0);
      _0x5cc144.note = _0x4066d0;
      _0x260a2e.classList.toggle("empty-note", !_0x4066d0);
      _0x260a2e.querySelector(".note-text").textContent = _0x4066d0 || "Click to add note";
      _0x260a2e.style.display = "flex";
      _0x38d722.style.display = "none";
      try {
        const {
          isGoogleConnected: _0x29f492
        } = await Promise.resolve().then(() => {
          a0_0x362cce();
          return a0_0x1d59cf;
        });
        const _0x2f9d57 = await _0x29f492();
        if (_0x2f9d57.connected && (_0x5cc144._syncStatus === "synced" || _0x5cc144._syncStatus === "cloud")) {
          if (_0x358412 && _0x358412.leads) {
            _0x358412.note = _0x4066d0;
            const _0x1a2182 = {
              action: "triggerCloudSync",
              sessionId: _0x5cc144.id
            };
            chrome.runtime.sendMessage(_0x1a2182);
            console.log("[Cloud Sync] Triggered background note update for session " + _0x5cc144.id);
            if (_0x5cc144._syncStatus === "cloud") {
              _0x5cc144._syncStatus = "synced";
              const _0x21dcf9 = _0xc58dcd.querySelector(".source-badge");
              if (_0x21dcf9) {
                _0x21dcf9.className = "source-badge synced";
                _0x21dcf9.innerHTML = "<i class=\"fa-solid fa-circle-check\"></i> Synced";
              }
            }
          }
        }
      } catch (_0x1b51b8) {
        console.warn("[Cloud Sync] Error updating note in Drive:", _0x1b51b8);
      }
      a0_0x3de107("Note saved successfully", "success");
    } catch (_0x806490) {
      console.error("Error saving note:", _0x806490);
      a0_0x3de107("Error saving note: " + (_0x806490.message || "Unknown error"), "error");
    } finally {
      _0x983f45.disabled = false;
      _0x983f45.innerHTML = _0x2e124d;
    }
  });
  _0x331be1.addEventListener("click", () => {
    _0x269bad.value = _0x5cc144.note || "";
    _0x260a2e.style.display = "flex";
    _0x38d722.style.display = "none";
  });
  _0x269bad.addEventListener("keypress", _0x5da51b => {
    if (_0x5da51b.key === "Enter") {
      _0x983f45.click();
    } else if (_0x5da51b.key === "Escape") {
      _0x331be1.click();
    }
  });
  return _0xc58dcd;
}
function a0_0x3bb9ed(_0x5e3cc9) {
  const _0x3c569d = Number(_0x5e3cc9?._driveFileSize || _0x5e3cc9?.size || 0);
  if (_0x3c569d > 0) {
    return _0x3c569d;
  }
  const _0x3f5402 = Number(_0x5e3cc9?._leadCount || (Array.isArray(_0x5e3cc9?.leads) ? _0x5e3cc9.leads.length : 0));
  return _0x3f5402 * 1500;
}
function a0_0x1884a8(_0xcfc3ae) {
  return a0_0x3bb9ed(_0xcfc3ae) > a0_0x39db35;
}
function a0_0x5d676a(_0x175081, _0x8ddcb, _0x3dc94e, _0x2b360c, _0x5b2c56 = "") {
  const _0x58b84c = (_0x5b2c56 || "").replace(/[^a-zA-Z0-9 -]/g, "").trim().substring(0, 50);
  const _0x2e0bbf = _0x58b84c ? _0x58b84c + " (" + _0x175081 + ")" : "Session (" + _0x175081 + ")";
  return _0x2e0bbf + " - " + _0x3dc94e + " keywords - " + _0x2b360c + " leads - " + new Date(_0x8ddcb).toLocaleString();
}
function a0_0x4ba983(_0x30a809) {
  const _0x5dee2d = document.createElement("div");
  _0x5dee2d.textContent = _0x30a809;
  return _0x5dee2d.innerHTML;
}
async function a0_0x38acd0(_0x3c184d, _0x13bc5d = null) {
  const _0x116ec3 = await a0_0x2e8e3a();
  const _0x5c1467 = _0x116ec3.find(_0x5ed1d4 => _0x5ed1d4.id === _0x3c184d);
  if (_0x5c1467 && _0x5c1467.leads && _0x5c1467.leads.length > 0) {
    return _0x5c1467;
  }
  if (_0x13bc5d || _0x5c1467 && _0x5c1467._driveFileId) {
    const _0x521072 = _0x13bc5d || _0x5c1467._driveFileId;
    a0_0xed087e("Downloading from Google Drive...", "info", 0);
    try {
      const {
        downloadSession: _0x332923
      } = await Promise.resolve().then(() => {
        a0_0x12daea();
        return a0_0x1fe973;
      });
      const _0x2fee45 = await _0x332923(_0x521072);
      if (_0x2fee45 && _0x2fee45.leads) {
        try {
          const {
            saveScrapeHistory: _0x59b8aa
          } = await Promise.resolve().then(() => {
            a0_0x1bb0b7();
            return a0_0x1aa669;
          });
          const _0x1668b8 = await new Promise(async (_0x59274e, _0x5b95ea) => {
            const {
              openDb: _0x2e6875
            } = await Promise.resolve().then(() => {
              a0_0x1bb0b7();
              return a0_0x1aa669;
            });
            const _0x1ec34f = await _0x2e6875();
            const _0x45749a = _0x1ec34f.transaction("scrape_history", "readwrite");
            const _0x310df9 = _0x45749a.objectStore("scrape_history");
            const _0x20f1b8 = _0x310df9.put(_0x2fee45);
            _0x20f1b8.onsuccess = () => _0x59274e(true);
            _0x20f1b8.onerror = () => _0x59274e(false);
          });
          if (_0x1668b8) {
            console.log("[Cloud Sync] Saved downloaded session " + _0x2fee45.id + " to local DB");
          }
        } catch (_0x421693) {
          console.warn("[Cloud Sync] Failed to cache downloaded session locally:", _0x421693);
        }
        a0_0xed087e("Download complete", "success", 5000);
        setTimeout(() => a0_0x44f54c(), 100);
        return _0x2fee45;
      }
    } catch (_0x22d396) {
      console.warn("Cloud download failed:", _0x22d396);
      a0_0xed087e("Cloud download failed: " + _0x22d396.message, "error", 5000);
    }
  }
  return _0x5c1467 || null;
}
async function a0_0x5c9c32(_0x3dd885, _0x2de84e, _0xb12e53 = null) {
  try {
    await a0_0x4675e6();
    const _0x2587a4 = await a0_0x38acd0(_0x3dd885, _0xb12e53);
    if (!_0x2587a4 || !_0x2587a4.leads || _0x2587a4.leads.length === 0) {
      a0_0x3de107("No data found for this history entry", "error");
      return;
    }
    const _0x4db928 = new Date(_0x2587a4.timestamp);
    const _0x3c5b65 = "leads_export_" + _0x4db928.getTime();
    if (_0x2de84e === "csv") {
      const _0x527ea3 = buildCsv(_0x2587a4.leads);
      const _0x5af1a9 = new Blob([_0x527ea3], {
        type: "text/csv;charset=utf-8;"
      });
      const _0x515747 = document.createElement("a");
      const _0x31823e = URL.createObjectURL(_0x5af1a9);
      _0x515747.setAttribute("href", _0x31823e);
      _0x515747.setAttribute("download", _0x3c5b65 + ".csv");
      _0x515747.style.visibility = "hidden";
      document.body.appendChild(_0x515747);
      _0x515747.click();
      document.body.removeChild(_0x515747);
      a0_0x3de107("History entry exported as CSV successfully", "success");
    } else if (_0x2de84e === "excel") {
      await downloadExcel(_0x2587a4.leads, null);
      a0_0x3de107("History entry exported as Excel successfully", "success");
    }
  } catch (_0x432d4a) {
    console.error("Error exporting history entry:", _0x432d4a);
    a0_0x3de107("Error exporting history entry", "error");
  }
}
async function a0_0x267114(_0x28c95f, _0x2025f4 = null, _0x4576a8 = null) {
  const _0x3060f5 = _0x4576a8 === "cloud";
  const _0x52de2b = _0x4576a8 === "synced";
  let _0x256b3b;
  if (_0x3060f5) {
    _0x256b3b = "Are you sure you want to delete this session permanently from Google Drive?";
  } else if (_0x52de2b) {
    _0x256b3b = "Are you sure you want to delete this session LOCALLY? It will remain in Google Drive (you can still find it by clicking Refresh).";
  } else {
    _0x256b3b = "Are you sure you want to delete this session?";
  }
  const _0x4b8ea6 = await a0_0x45a1b4(_0x256b3b);
  if (!_0x4b8ea6) {
    return;
  }
  try {
    if (_0x3060f5) {
      const {
        isGoogleConnected: _0x58246b
      } = await Promise.resolve().then(() => {
        a0_0x362cce();
        return a0_0x1d59cf;
      });
      const _0x46d542 = await _0x58246b();
      if (_0x46d542.connected) {
        const {
          deleteCloudSession: _0x456644,
          findCloudSession: _0x1697a1
        } = await Promise.resolve().then(() => {
          a0_0x12daea();
          return a0_0x1fe973;
        });
        let _0x265340 = _0x2025f4;
        if (!_0x265340) {
          _0x265340 = await _0x1697a1(_0x28c95f);
        }
        if (_0x265340) {
          await _0x456644(_0x265340);
          console.log("[Cloud Sync] Deleted session " + _0x28c95f + " from Drive");
          a0_0xed087e("Cloud session deleted successfully", "success");
        } else {
          a0_0xed087e("Cloud file not found", "error");
        }
      } else {
        a0_0xed087e("Connect Google account first in Settings", "error");
      }
    } else {
      if (a0_0x482be5 && _0x28c95f === a0_0x402d06) {
        a0_0xed087e("Cannot delete the active scraping session", "error");
        return;
      }
      await a0_0xccac4e(_0x28c95f);
      a0_0xed087e("Local session removed successfully", "success");
    }
    a0_0x44f54c();
  } catch (_0x1ef03e) {
    console.error("Error deleting history entry:", _0x1ef03e);
    const _0x26a1b2 = _0x1ef03e.message && _0x1ef03e.message.includes("permission") ? "Google Drive permission is missing. Reconnect Google in Settings and allow Drive access." : "Error deleting history entry";
    a0_0xed087e(_0x26a1b2, "error", 6000);
  }
}
async function a0_0x1aa5c8(_0x1116cb, _0x4cfa24 = null) {
  try {
    const _0x145279 = await a0_0x38acd0(_0x1116cb, _0x4cfa24);
    if (!_0x145279 || !_0x145279.leads || _0x145279.leads.length === 0) {
      a0_0x3de107("No data found for this history entry", "error");
      return;
    }
    a0_0x593461 = _0x145279;
    a0_0x402d06 = _0x1116cb;
    a0_0x2a25a8 = 1;
    const _0x2468ac = document.getElementById("history-session-modal");
    if (_0x2468ac) {
      _0x2468ac.classList.add("show");
      const _0x824653 = new Date(_0x145279.timestamp);
      const _0x102136 = _0x824653.toLocaleDateString();
      const _0x365ce8 = _0x824653.toLocaleTimeString();
      document.getElementById("session-date-info").textContent = "Date: " + _0x102136 + " " + _0x365ce8;
      document.getElementById("session-stats-info").textContent = _0x145279.leads.length + " leads, " + (_0x145279.keywordCount || 0) + " keywords";
      const _0x1b10d3 = document.getElementById("export-session-csv-btn");
      const _0x36730d = document.getElementById("export-session-excel-btn");
      if (_0x1b10d3) {
        const _0x6f7269 = _0x1b10d3.cloneNode(true);
        _0x1b10d3.parentNode.replaceChild(_0x6f7269, _0x1b10d3);
        _0x6f7269.addEventListener("click", () => a0_0x5c9c32(_0x1116cb, "csv", _0x4cfa24));
      }
      if (_0x36730d) {
        const _0x3effd0 = _0x36730d.cloneNode(true);
        _0x36730d.parentNode.replaceChild(_0x3effd0, _0x36730d);
        _0x3effd0.addEventListener("click", () => a0_0x5c9c32(_0x1116cb, "excel", _0x4cfa24));
      }
      let _0x54cd2d = document.getElementById("export-session-sheets-btn");
      if (_0x54cd2d) {
        const _0x21b738 = _0x54cd2d.cloneNode(true);
        _0x54cd2d.parentNode.replaceChild(_0x21b738, _0x54cd2d);
        _0x54cd2d = _0x21b738;
        const _0x26bebb = a0_0x1884a8(_0x145279);
        if (_0x26bebb) {
          _0x54cd2d.style.display = "none";
        }
        const _0x87a3a2 = "sheets_" + _0x1116cb;
        if (!_0x26bebb && a0_0x2ad107[_0x87a3a2]) {
          const _0x523c90 = a0_0x2ad107[_0x87a3a2];
          _0x54cd2d.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i><span> " + _0x523c90.percent + "%</span>";
        }
        _0x54cd2d.addEventListener("click", async () => {
          let _0x34809f = false;
          const _0x374501 = () => {
            _0x54cd2d.disabled = false;
            _0x54cd2d.innerHTML = "<i class=\"fa-solid fa-table\"></i> Sheets";
          };
          _0x54cd2d.disabled = true;
          try {
            await a0_0x4675e6();
            const _0x142f74 = await a0_0x504495();
            if (!_0x142f74.connected) {
              a0_0x3de107("Please connect your Google account first (Settings → Google tab)", "error", 5000);
              return;
            }
            if (!a0_0x593461 || !a0_0x593461.leads || a0_0x593461.leads.length === 0) {
              a0_0x3de107("No leads in this history session.", "info");
              return;
            }
            if (a0_0x1884a8(a0_0x593461)) {
              a0_0x3de107("File bigger than 100MB cannot open in Google Sheets.", "error", 5000);
              return;
            }
            if (a0_0x593461.googleSheetUrl) {
              const _0x652bea = a0_0x593461.googleSheetId || a0_0x1f3d1a(a0_0x593461.googleSheetUrl);
              const _0x1daab1 = await a0_0x36f8f1(_0x652bea);
              if (_0x1daab1) {
                window.open(a0_0x593461.googleSheetUrl, "_blank");
                _0x374501();
                return;
              }
            }
            if (a0_0x482be5 && _0x1116cb === a0_0x402d06) {
              a0_0x3de107("Cannot export the currently active session while scraping. Stop scraping first.", "error", 3500);
              _0x374501();
              return;
            }
            _0x54cd2d.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i> Creating...";
            const _0x5395ed = {
              status: "Saving in Cloud",
              percent: 0,
              taskType: "sheets",
              sessionId: _0x1116cb
            };
            a0_0x2ad107[_0x87a3a2] = _0x5395ed;
            const _0x179e16 = exportFields(null, a0_0x593461.leads);
            const _0x261c14 = a0_0x22ab1d();
            const _0x52707b = a0_0x593461.keywordCount || 1;
            const _0x4a7dc7 = (a0_0x593461.note || "").trim();
            const _0x4c0720 = a0_0x5d676a(_0x1116cb, a0_0x593461.timestamp, _0x52707b, a0_0x593461.leads.length, _0x4a7dc7);
            const _0x33bdcf = {
              action: "triggerSheetsExport",
              sessionId: _0x1116cb,
              fieldOrder: _0x179e16,
              fieldLabels: _0x261c14,
              title: _0x4c0720,
              existingFileId: a0_0x593461.googleSheetId || a0_0x593461._driveFileId || null
            };
            chrome.runtime.sendMessage(_0x33bdcf);
            a0_0x3de107("Saving in Cloud...", "info", 0);
            _0x34809f = true;
          } catch (_0x2ecd1f) {
            a0_0x3de107("Error: " + _0x2ecd1f.message, "error");
            console.error("History Sheets export error:", _0x2ecd1f);
          } finally {
            if (!_0x34809f) {
              delete a0_0x2ad107[_0x87a3a2];
              _0x374501();
            }
          }
        });
      }
      a0_0x2724e5();
    }
  } catch (_0x13a733) {
    console.error("Error viewing history session:", _0x13a733);
    a0_0x3de107("Error viewing history session", "error");
  }
}
function a0_0x2724e5() {
  if (!a0_0x593461 || !a0_0x593461.leads) {
    return;
  }
  const _0x3186f0 = a0_0x593461.leads;
  const _0x4b3d03 = _0x3186f0.length;
  const _0xf31b33 = Math.ceil(_0x4b3d03 / a0_0x4628e6);
  const _0x35d13f = (a0_0x2a25a8 - 1) * a0_0x4628e6;
  const _0x29109c = Math.min(_0x35d13f + a0_0x4628e6, _0x4b3d03);
  const _0x507189 = _0x3186f0.slice(_0x35d13f, _0x29109c);
  const _0x21ffa8 = document.getElementById("session-pagination-info-text");
  const _0x4e2723 = document.getElementById("session-page-info");
  if (_0x21ffa8) {
    _0x21ffa8.textContent = "Showing " + (_0x35d13f + 1) + "-" + _0x29109c + " of " + _0x4b3d03 + " leads";
  }
  if (_0x4e2723) {
    _0x4e2723.textContent = "Page " + a0_0x2a25a8 + " of " + _0xf31b33;
  }
  const _0x4b8c54 = document.getElementById("session-prev-page");
  const _0x235c44 = document.getElementById("session-next-page");
  if (_0x4b8c54) {
    _0x4b8c54.disabled = a0_0x2a25a8 <= 1;
  }
  if (_0x235c44) {
    _0x235c44.disabled = a0_0x2a25a8 >= _0xf31b33;
  }
  const _0xf9e196 = document.getElementById("history-session-table-body");
  const _0x247939 = document.getElementById("history-session-empty");
  const _0x522198 = document.getElementById("history-session-table-wrapper");
  const _0x3fac37 = document.getElementById("history-session-pagination");
  if (_0xf9e196) {
    _0xf9e196.innerHTML = "";
    if (_0x507189.length === 0) {
      if (_0x247939) {
        _0x247939.style.display = "block";
      }
      if (_0x522198) {
        _0x522198.style.display = "none";
      }
      if (_0x3fac37) {
        _0x3fac37.style.display = "none";
      }
      return;
    }
    if (_0x247939) {
      _0x247939.style.display = "none";
    }
    if (_0x522198) {
      _0x522198.style.display = "block";
    }
    if (_0x3fac37) {
      _0x3fac37.style.display = "flex";
    }
    _0x507189.forEach(_0x2ff2d5 => {
      const _0x4bc00f = document.createElement("tr");
      _0x4bc00f.innerHTML = "\n                <td>" + a0_0x4ba983(_0x2ff2d5.keyword || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.name || "") + "</td>\n                <td class=\"col-deep-mode\">" + a0_0x4ba983(_0x2ff2d5.summary || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.fullAddress || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.streetAddress || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.city || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.zip || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.municipality || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.state || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.country || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.timezone || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.phone || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.phoneStandardFormat || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.website || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.cleanWebsiteUrl || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.domain || "") + "</td>\n                <!-- Website Scraping Fields -->\n                <td>" + a0_0x4ba983(_0x2ff2d5.email1 || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.email2 || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.facebook || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.instagram || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.linkedin || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.youtube || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.tiktok || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.twitter || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.yelp || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.whatsapp || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.telegram || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.pinterest || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.snapchat || "") + "</td>\n                <!-- Categories & Rating -->\n                <td>" + a0_0x4ba983(_0x2ff2d5.firstCategory || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.secondCategory || "") + "</td>\n                <td class=\"col-deep-mode\">" + a0_0x4ba983(_0x2ff2d5.allCategories || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.claimedGoogleMyBusiness || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.reviewsCount || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.averageRating || "") + "</td>\n                <td class=\"col-business-status\">" + a0_0x4ba983(_0x2ff2d5.businessStatus || "") + "</td>\n                <!-- Hours -->\n                <td>" + a0_0x4ba983(_0x2ff2d5.hours || "") + "</td>\n                <td class=\"col-deep-mode\">" + a0_0x4ba983(_0x2ff2d5.todaysHours || "") + "</td>\n                <td class=\"col-deep-mode\">" + a0_0x4ba983(_0x2ff2d5.is24Hours || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.saturday || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.sunday || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.monday || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.tuesday || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.wednesday || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.thursday || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.friday || "") + "</td>\n                <!-- Website Metadata -->\n                <td>" + a0_0x4ba983(_0x2ff2d5.favicon_url || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.logo_url || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.facebook_pixel_id || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.gtm_container_id || "") + "</td>\n                <!-- Location & IDs -->\n                <td>" + a0_0x4ba983(_0x2ff2d5.latitude || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.longitude || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.coordinates || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.placeId || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.googleFeatureId || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.menuLink || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.gmbUrl || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.cid || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.googleKnowledgeUrl || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.kgmid || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.photosPageUrl || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.favicon || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.reviewUrl || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.utmSource || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.utmMedium || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.utmCampaign || "") + "</td>\n                <!-- Business Features -->\n                <td>" + a0_0x4ba983(_0x2ff2d5.accessibility || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.serviceOptions || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.crowd || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.amenities || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.fromTheBusiness || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.payments || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.offerings || "") + "</td>\n                <td class=\"col-deep-mode\">" + a0_0x4ba983(_0x2ff2d5.parking || "") + "</td>\n                <!-- SEO & Instant Calculated Metrics -->\n                <td>" + a0_0x4ba983(_0x2ff2d5.searchRank ?? "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.localSeoScore != null ? _0x2ff2d5.localSeoScore + "/100" : "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.profileCompleteness != null ? _0x2ff2d5.profileCompleteness + "%" : "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.reviewScore != null ? _0x2ff2d5.reviewScore + "/100" : "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.reviewGap ?? "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.ratingGap ?? "") + "</td>\n                <!-- Search Context & Formatting -->\n                <td>" + a0_0x4ba983(_0x2ff2d5.searchKeyword || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.searchCity || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.searchState || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.searchCountry || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.searchResultType || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.phoneUri || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.internationalPhone || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.streetNumber || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.countryCode || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.language || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.locale || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.googleMapsInternalId || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.businessTypeId || "") + "</td>\n                <!-- Instant Completeness Flags -->\n                <td>" + a0_0x4ba983(_0x2ff2d5.hasWebsite || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.hasPhone || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.hasHours || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.hasSummary || _0x2ff2d5.hasDescription || "") + "</td>\n                <td>" + a0_0x4ba983(_0x2ff2d5.hasReviews || "") + "</td>\n                <td class=\"col-deep-mode\">" + a0_0x4ba983(_0x2ff2d5.hasServices || "") + "</td>\n            ";
      _0xf9e196.appendChild(_0x4bc00f);
    });
  }
}
function a0_0x518173() {
  const _0x2d6e11 = document.getElementById("history-session-modal");
  if (_0x2d6e11) {
    _0x2d6e11.classList.remove("show");
  }
  a0_0x593461 = null;
  a0_0x402d06 = null;
  a0_0x2a25a8 = 1;
}
var a0_0x5c1fa1;
var a0_0xdebbdf;
var a0_0x1ed7ff;
var a0_0x246369;
var a0_0x3c723b;
var a0_0x359a45;
var a0_0x319a05;
var a0_0x478f40;
var a0_0x2751f9;
var a0_0x5103ac;
var a0_0x3b55a6;
var a0_0x1d1e14;
var a0_0x3f04df;
var a0_0x348e96;
var a0_0xe87426;
var a0_0x3d5ed6;
var a0_0x1d0929;
var a0_0x5e3ac2;
var a0_0x138b97;
var a0_0x8f776b;
var a0_0x2c1007;
var a0_0x555557;
var a0_0x1c6b5c;
var a0_0x53348d;
var a0_0x3b20fb;
var a0_0x444d3c;
var a0_0x3d693a;
var a0_0x43ba86;
var a0_0x3f55e1;
var a0_0x3c8944;
var a0_0x3953b2;
var a0_0x3c6a52;
var a0_0xea3b0a;
var a0_0x202d7e;
var a0_0x2626dc;
var a0_0x8fa7cb;
var a0_0x4c1423;
var a0_0x56e1b7;
var a0_0x7404f8;
var a0_0x2b099a;
var a0_0x53c0a2;
var a0_0x2ed700;
var a0_0x24882e;
var a0_0x439f3f;
var a0_0x7232f9;
var a0_0x599b5b;
var a0_0x316ff4;
var a0_0x5cd086;
var a0_0x10a9f7;
var a0_0x4fb4d4;
var a0_0x5c6892;
var a0_0x44f579;
var a0_0x5d2b05;
var a0_0x5ca1fb;
var a0_0x1a941a;
var a0_0x5e2b97;
var a0_0x1bac97;
var a0_0x4d63b4;
var a0_0x1721d9;
var a0_0x465bec;
var a0_0x96dea8;
var a0_0xcc2bcc;
var a0_0x4a789d;
var a0_0x135ff9;
var a0_0x3a52b6;
var a0_0x5b5f77;
var a0_0x271b96;
var a0_0x38ad60;
var a0_0x44d48c;
var a0_0x9075c;
var a0_0x51ddab;
var a0_0x4a9ad2;
var a0_0x37641d;
var a0_0x35cbe5;
var a0_0x2d7b44;
var a0_0x4104a6;
var a0_0x3e070b;
var a0_0x3ca93c;
var a0_0xdfa367;
var a0_0x322f0e;
var a0_0x4ee007;
var a0_0x295823;
var a0_0x1342c8;
var a0_0xe2b478;
var a0_0x5330e2;
var a0_0x2aab97;
var a0_0x296bed;
var a0_0x471382;
var a0_0x2f32e8;
var a0_0x529247;
var a0_0x1a02b8;
var a0_0x1b2331;
var a0_0x482be5;
var a0_0x37cd0e;
var a0_0x3cb78f;
var a0_0x912877;
var a0_0x2056af;
var a0_0x30398f;
var a0_0x3e983e;
var a0_0x34e4bf;
var a0_0x36cb36;
var a0_0x422d8a;
var a0_0x1074e5;
var a0_0x1c7dcd;
var a0_0x134ac6;
var a0_0x512f20;
var a0_0x5716fb;
var a0_0x49e9fa;
var a0_0x2e7017;
var a0_0x526dba;
var a0_0x1e8961;
var a0_0x362a6f;
var a0_0x4663fb;
var a0_0x277ef9;
var a0_0x2ad107;
var a0_0x2d9654;
var a0_0xa43e33;
var a0_0x198a52;

var a0_0x4868dc;
var a0_0x8b746;
var a0_0x51e55f;
var a0_0x32ae94;
var a0_0x44847d;
var a0_0x51ac75;
var a0_0x195e41;
var a0_0x336625;
var a0_0x167cd1;
var a0_0x91c423;
var a0_0xfc0d12;
var a0_0x4bdb7d;
var a0_0x50c94e;
var a0_0x4be070;
var a0_0x5ee791;
var a0_0x483e64;
var a0_0x509e1d;
var a0_0x7500fd;
var a0_0x4fabca;
var a0_0x25aeb4;
var a0_0x91f646;
var a0_0x8494e2;
var a0_0x30f0de;
var a0_0x3512ee;
var a0_0x48156b;
var a0_0x2313e6;
var a0_0xb15559;
var a0_0x239c1f;
var a0_0x59d0bb;
var a0_0x2fe063;
var a0_0x39db35;
var a0_0x593461;
var a0_0x402d06;
var a0_0x2a25a8;
var a0_0x4628e6;
var a0_0x488ebf = a0_0x33161c({
  "Bolt's Google Maps Scraper 2.4.2/js/newtab.js"() {
    a0_0x3f9be0();
    a0_0x36b103();
    a0_0x1bb0b7();
    a0_0x56ed8d();
    a0_0x362cce();
    a0_0x3df6fe();
    a0_0x5f5dff();
    a0_0xbfbb77();
    a0_0xd7d1c2();
    a0_0xcee065();
    a0_0x5c1fa1 = document.createElement("style");
    a0_0x5c1fa1.textContent = a0_0x41d6b5 + "\n    /* Coupon styles */\n    .coupon-info {\n        background: rgba(255, 82, 82, 0.15);\n        border: 2px dashed var(--primary-color);\n        border-radius: 8px;\n        padding: 15px;\n        margin: 20px 0;\n        text-align: center;\n        position: relative;\n        overflow: hidden;\n    }\n    \n    .coupon-info:before {\n        content: '';\n        position: absolute;\n        top: 0;\n        left: -100%;\n        width: 100%;\n        height: 100%;\n        background: linear-gradient(\n            to right,\n            transparent 0%,\n            rgba(255, 255, 255, 0.1) 50%,\n            transparent 100%\n        );\n        animation: shine 2s infinite;\n    }\n    \n    @keyframes shine {\n        to {\n            left: 100%;\n        }\n    \n    .coupon-info p {\n        margin: 5px 0;\n        color: var(--white);\n    }\n    \n    .coupon-info i {\n        color: var(--primary-color);\n        margin-right: 5px;\n        font-size: 1.2em;\n    }\n    \n    .coupon-title {\n        font-weight: 700;\n        font-size: 1.1em;\n        color: var(--white);\n    }\n    \n    .coupon-code {\n        font-size: 1.2em;\n        margin: 10px 0 !important;\n    }\n    \n    .coupon-code strong {\n        color: var(--primary-color);\n        font-weight: 700;\n        letter-spacing: 0.5px;\n        font-size: 1.2em;\n        background: rgba(255, 82, 82, 0.2);\n        padding: 2px 8px;\n        border-radius: 4px;\n    }\n    \n    .coupon-expiry {\n        font-size: 0.9em;\n        opacity: 0.8;\n    }\n";
    a0_0xdebbdf = false;
    document.head.appendChild(a0_0x5c1fa1);
    document.body.innerHTML = a0_0x2fe2c7;
    a0_0x1ed7ff = document.getElementById("keywordInput");
    a0_0x246369 = document.getElementById("scrapeButton");
    a0_0x3c723b = document.getElementById("pauseResumeBtn");
    a0_0x359a45 = document.getElementById("csv-btn");
    a0_0x319a05 = document.getElementById("excel-btn");
    a0_0x478f40 = document.getElementById("sheets-btn");
    a0_0x2751f9 = document.getElementById("clear-btn");
    a0_0x5103ac = document.querySelector("#resultsTable tbody");
    a0_0x3b55a6 = document.getElementById("keywordCount");
    a0_0x1d1e14 = document.getElementById("totalLeadsCount");
    a0_0x3f04df = document.getElementById("phoneCount");
    a0_0x348e96 = document.getElementById("emailCount");
    a0_0xe87426 = document.getElementById("uniqueLeadCount");
    a0_0x3d5ed6 = document.getElementById("scrapingTime");
    a0_0x1d0929 = document.getElementById("scrapingProgress");
    a0_0x5e3ac2 = document.getElementById("alert-box");
    a0_0x138b97 = document.getElementById("tutorial-btn");
    a0_0x8f776b = document.getElementById("info-btn");
    a0_0x2c1007 = document.getElementById("more-scrapers-btn");
    a0_0x555557 = document.getElementById("video-modal");
    a0_0x1c6b5c = document.getElementById("tutorial-video");
    a0_0x53348d = document.getElementById("info-modal");
    a0_0x3b20fb = document.getElementById("scrapers-modal");
    a0_0x444d3c = document.querySelector(".video-close");
    a0_0x3d693a = document.querySelectorAll(".modal-close");
    a0_0x43ba86 = document.getElementById("prevPage");
    a0_0x3f55e1 = document.getElementById("nextPage");
    a0_0x3c8944 = document.getElementById("paginationInfo");
    a0_0x3953b2 = document.getElementById("itemsPerPage");
    a0_0x3c6a52 = document.querySelector(".pagination-controls");
    a0_0xea3b0a = document.getElementById("confirm-modal");
    a0_0x202d7e = document.getElementById("confirm-modal-message");
    a0_0x2626dc = document.getElementById("confirm-modal-confirm-btn");
    a0_0x8fa7cb = document.getElementById("confirm-modal-cancel-btn");
    a0_0x4c1423 = a0_0xea3b0a.querySelector(".confirm-modal-close");
    a0_0x56e1b7 = document.getElementById("status-area");
    a0_0x7404f8 = document.getElementById("resume-session-banner");
    a0_0x2b099a = document.getElementById("resume-keyword-index");
    a0_0x53c0a2 = document.getElementById("resume-keyword-total");
    a0_0x2ed700 = document.getElementById("resume-lead-count");
    a0_0x24882e = document.getElementById("resume-session-btn");
    a0_0x439f3f = document.getElementById("discard-session-btn");
    a0_0x7232f9 = document.getElementById("license-modal");
    a0_0x599b5b = document.getElementById("license-key-input");
    a0_0x316ff4 = document.getElementById("activate-license-btn");
    a0_0x5cd086 = document.getElementById("purchase-license-btn");
    a0_0x10a9f7 = document.getElementById("forgot-license-btn");
    a0_0x4fb4d4 = document.getElementById("cancel-subscription-btn");
    a0_0x5c6892 = document.getElementById("revoke-cancellation-btn");
    a0_0x44f579 = document.getElementById("deactivate-license-btn");
    a0_0x5d2b05 = document.getElementById("license-status-message");
    a0_0x5ca1fb = document.getElementById("license-expiry-info");
    a0_0x1a941a = document.getElementById("license-expiry-date");
    a0_0x5e2b97 = document.getElementById("license-action-status");
    a0_0x1bac97 = document.getElementById("license-plan-info");
    a0_0x4d63b4 = document.getElementById("license-plan-tier");
    a0_0x1721d9 = document.getElementById("license-usage-info");
    a0_0x465bec = document.getElementById("license-usage-count");
    a0_0x96dea8 = document.getElementById("bonus-credit-info");
    a0_0xcc2bcc = document.getElementById("bonus-credit-count");
    a0_0x4a789d = document.getElementById("device-count-display");
    a0_0x135ff9 = document.getElementById("device-usage-value");
    a0_0x3a52b6 = document.getElementById("manage-devices-btn");
    a0_0x5b5f77 = document.getElementById("device-management-modal");
    a0_0x271b96 = document.getElementById("device-loading");
    a0_0x38ad60 = document.getElementById("device-list");
    a0_0x44d48c = document.getElementById("device-list-empty");
    a0_0x9075c = document.getElementById("refresh-devices-btn");
    a0_0x51ddab = document.getElementById("close-device-modal-btn");
    a0_0x4a9ad2 = document.getElementById("buy-credits-btn");
    a0_0x37641d = document.getElementById("credit-purchase-modal");
    a0_0x35cbe5 = a0_0x37641d?.querySelector(".modal-close");
    a0_0x2d7b44 = document.getElementById("buy-device-addon-btn");
    a0_0x4104a6 = document.getElementById("device-addon-purchase-modal");
    a0_0x3e070b = a0_0x4104a6?.querySelector(".modal-close");
    a0_0x3ca93c = document.getElementById("history-btn");
    a0_0xdfa367 = document.getElementById("history-modal");
    a0_0x322f0e = a0_0xdfa367?.querySelector(".modal-close");
    a0_0x4ee007 = document.getElementById("refresh-history-btn");
    a0_0x295823 = document.getElementById("history-list");
    a0_0x1342c8 = document.getElementById("history-loading");
    a0_0xe2b478 = document.getElementById("history-list-empty");
    a0_0x5330e2 = document.getElementById("history-date-from");
    a0_0x2aab97 = document.getElementById("history-date-to");
    a0_0x296bed = document.getElementById("history-search-note");
    a0_0x471382 = document.getElementById("apply-history-filter");
    a0_0x2f32e8 = document.getElementById("clear-history-filter");
    a0_0x529247 = document.getElementById("delete-all-history");
    a0_0x1a02b8 = document.getElementById("clear-cloud-history");
    a0_0x1b2331 = document.getElementById("history-status-area");
    a0_0x482be5 = false;
    a0_0x37cd0e = false;
    a0_0x3cb78f = false;
    a0_0x912877 = false;
    a0_0x2056af = 0;
    a0_0x30398f = [];
    a0_0x3e983e = null;
    a0_0x34e4bf = 0;
    a0_0x36cb36 = null;
    a0_0x422d8a = 0;
    a0_0x1074e5 = [];
    a0_0x1c7dcd = 0;
    a0_0x134ac6 = 1;
    a0_0x512f20 = parseInt(a0_0x3953b2.value);
    a0_0x5716fb = 1;
    a0_0x49e9fa = false;
    a0_0x2e7017 = 100;
    a0_0x526dba = false;
    a0_0x1e8961 = "";
    a0_0x362a6f = 0;
    a0_0x4663fb = null;
    a0_0x277ef9 = null;
    a0_0x2ad107 = {};
    chrome.runtime.sendMessage({
      action: "getActiveTasks"
    }, _0x1f2507 => {
      if (_0x1f2507 && _0x1f2507.success) {
        a0_0x2ad107 = _0x1f2507.tasks || {};
        if (a0_0x402d06) {
          const _0x577b48 = "sheets_" + a0_0x402d06;
          if (a0_0x2ad107[_0x577b48]) {
            const _0x45456c = a0_0x2ad107[_0x577b48];
            if (_0x45456c.percent >= 0 && _0x45456c.percent < 100) {
              const _0x3e05db = document.getElementById("sheets-btn");
              if (_0x3e05db) {
                _0x3e05db.disabled = true;
                _0x3e05db.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i><span> " + _0x45456c.percent + "%</span>";
              }
            }
          }
        }
      }
    });
    a0_0x2d9654 = 0;
    a0_0xa43e33 = 0;
    a0_0x198a52 = null;

    a0_0x4868dc = null;
    a0_0x8b746 = false;
    a0_0x51e55f = false;
    a0_0x32ae94 = false;
    a0_0x44847d = false;
    a0_0x51ac75 = false;
    a0_0x195e41 = 0;
    a0_0x336625 = null;
    a0_0x167cd1 = null;
    a0_0x91c423 = 0;
    a0_0xfc0d12 = 0;
    a0_0x4bdb7d = 5;
    a0_0x50c94e = 0;
    a0_0x4be070 = 500;
    a0_0x5ee791 = null;
    a0_0x483e64 = false;
    a0_0x509e1d = true;
    a0_0x7500fd = 0;
    a0_0x4fabca = 0;
    a0_0x25aeb4 = 1;
    document.addEventListener("click", function (_0x3c0386) {
      if (_0x3c0386.target && _0x3c0386.target.classList.contains("purchase-credits-link")) {
        _0x3c0386.preventDefault();
        if (a0_0x37641d) {
          a0_0x37641d.classList.add("show");
          try {
            a0_0x5a2164().then(_0x3837f9 => {
              if (_0x3837f9.creditPackages) {
                a0_0x516074(_0x3837f9.creditPackages);
              } else {
                a0_0x418e55();
              }
            }).catch(_0x2447ba => {
              console.error("Failed to load credit packages:", _0x2447ba);
              a0_0x418e55();
            });
          } catch (_0x16e980) {
            console.error("Failed to load credit packages:", _0x16e980);
            a0_0x418e55();
          }
        }
      }
      if (_0x3c0386.target && _0x3c0386.target.classList.contains("manage-sub-link")) {
        _0x3c0386.preventDefault();
        const _0x1d2282 = document.getElementById("cancel-subscription-btn");
        if (_0x1d2282) {
          _0x1d2282.click();
        }
      }
      if (_0x3c0386.target && _0x3c0386.target.classList.contains("upgrade-plan-link")) {
        _0x3c0386.preventDefault();
        const _0x241c7c = document.getElementById("plan-upgrade-modal");
        if (_0x241c7c) {
          _0x241c7c.classList.add("show");
          const _0x2f725d = document.getElementById("upgrade-loading");
          const _0x1357ad = document.getElementById("upgrade-options");
          const _0x278641 = document.getElementById("upgrade-error");
          if (_0x2f725d) {
            _0x2f725d.style.display = "block";
          }
          if (_0x1357ad) {
            _0x1357ad.style.display = "none";
          }
          if (_0x278641) {
            _0x278641.style.display = "none";
          }
          a0_0x4410a3();
        }
      }
    });
    a0_0x5946df();
    a0_0x359a45.addEventListener("click", async () => {
      a0_0x359a45.disabled = true;
      try {
        await a0_0x4675e6();
        a0_0x3de107("Preparing CSV download...", "info");
        const _0x1b66bd = await a0_0x34ef6b();
        if (_0x1b66bd.length === 0) {
          a0_0x3de107("No data to download.", "info");
          return;
        }
        const _0xf6b0a3 = buildCsv(_0x1b66bd);
        a0_0x24c19e("bolts_gmap_data.csv", _0xf6b0a3, "text/csv;charset=utf-8;");
        if (!agencyAccess) {
          setTimeout(() => {
            a0_0x3de107("Some fields are restricted in free mode (emails, social media, KGMID)", "info", 5000);
          }, 2000);
        }
      } catch (_0x1fd554) {
        a0_0x3de107("Download failed. Try refreshing and exporting again.", "error");
      } finally {
        a0_0x359a45.disabled = false;
      }
    });
    a0_0x319a05?.addEventListener("click", async () => {
      a0_0x319a05.disabled = true;
      try {
        await a0_0x4675e6();
        a0_0x3de107("Preparing Excel download...", "info");
        const _0x103130 = await a0_0x34ef6b();
        if (_0x103130.length === 0) {
          a0_0x3de107("No data to download.", "info");
          return;
        }
        downloadExcel(_0x103130);
        if (!agencyAccess) {
          setTimeout(() => {
            a0_0x3de107("Some fields are restricted in free mode (emails, social media, KGMID)", "info", 5000);
          }, 2000);
        }
      } catch (_0x28613c) {
        a0_0x3de107("Couldn't prepare Excel file. Try CSV export instead.", "error");
      } finally {
        a0_0x319a05.disabled = false;
      }
    });
    a0_0x478f40?.addEventListener("click", async () => {
      if (a0_0x482be5) {
        a0_0x3de107("Cannot open or export Google Sheets while scraping is active. Stop scraping first.", "error", 3500);
        return;
      }
      a0_0x478f40.disabled = true;
      let _0x5ef9fe = false;
      const _0x593c65 = () => {
        a0_0x478f40.disabled = false;
        a0_0x478f40.innerHTML = "<i class=\"fa-solid fa-table\"></i> Google Sheet";
      };
      try {
        await a0_0x4675e6();
        const _0x4640da = await a0_0x504495();
        if (!_0x4640da.connected) {
          a0_0x3de107("Connect your Google account first — go to Settings → Google Sheets tab.", "warning", 5000);
          return;
        }
        if (!a0_0x402d06) {
          const _0x16636c = await a0_0x34ef6b();
          if (_0x16636c.length === 0) {
            a0_0x3de107("No data to export. Scrape some results first.", "info");
            return;
          }
          a0_0x402d06 = await a0_0x514741({
            leads: _0x16636c,
            keywordCount: a0_0x1ed7ff.value.split("\n").filter(_0x1685cf => _0x1685cf.trim()).length || 1
          });
        }
        const _0x32c0cf = await a0_0x2e8e3a();
        const _0x1dc23c = _0x32c0cf.find(_0x2fbe63 => _0x2fbe63.id === a0_0x402d06);
        const _0x54cd66 = _0x1dc23c || {
          leads: await a0_0x34ef6b()
        };
        if (_0x1dc23c && _0x1dc23c.googleSheetUrl) {
          a0_0x3de107("Verifying Google Sheet...", "info", 2000);
          const _0x1db105 = _0x1dc23c.googleSheetId || a0_0x1f3d1a(_0x1dc23c.googleSheetUrl);
          const _0x2520a2 = await a0_0x36f8f1(_0x1db105);
          if (_0x2520a2) {
            a0_0x3de107("Opening existing Google Sheet...", "info", 3000);
            window.open(_0x1dc23c.googleSheetUrl, "_blank");
            return;
          } else {
            console.warn("[Sheets] Existing sheet found in DB but not in Drive (404). Clearing and re-exporting.");
            await a0_0x1e1eaf(a0_0x402d06, null, null);
          }
        }
        if (a0_0x1884a8(_0x54cd66)) {
          a0_0x3de107("Session too large for Google Sheets. Please use CSV export instead.", "error", 5000);
          _0x593c65();
          return;
        }
        const _0x3e7584 = exportFields(null, _0x1dc23c?.leads || _0x54cd66?.leads);
        const _0x19dd8a = a0_0x22ab1d();
        const _0x597e77 = a0_0x1ed7ff.value.split("\n").filter(_0x46ec04 => _0x46ec04.trim()).length || 1;
        const _0x5aca6a = _0x1dc23c?.leads?.length || _0x54cd66?.leads?.length || 0;
        const _0x33a65b = a0_0x5d676a(a0_0x402d06, _0x1dc23c?.timestamp || Date.now(), _0x597e77, _0x5aca6a, _0x1dc23c?.note || "");
        const _0x6bca37 = "sheets_" + a0_0x402d06;
        const _0x34fbc4 = {
          status: "Saving in Cloud",
          percent: 0,
          taskType: "sheets",
          sessionId: a0_0x402d06
        };
        a0_0x2ad107[_0x6bca37] = _0x34fbc4;
        const _0x1d7c80 = {
          action: "triggerSheetsExport",
          sessionId: a0_0x402d06,
          fieldOrder: _0x3e7584,
          fieldLabels: _0x19dd8a,
          title: _0x33a65b,
          existingFileId: _0x1dc23c?.googleSheetId || _0x1dc23c?._driveFileId || null
        };
        chrome.runtime.sendMessage(_0x1d7c80);
        a0_0x3de107("Saving in Cloud...", "info", 0);
        a0_0x478f40.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i><span> 0%</span>";
        _0x5ef9fe = true;
      } catch (_0x25ff96) {
        console.error("Google Sheets export error:", _0x25ff96);
        const _0x1f3383 = _0x25ff96.message && _0x25ff96.message.includes("permission") ? "Google Drive permission is missing. Reconnect Google in Settings and allow Drive access." : "Error exporting to Google Sheets: " + (_0x25ff96.message || "");
        a0_0x3de107(_0x1f3383, "error", 6000);
      } finally {
        if (!_0x5ef9fe) {
          _0x593c65();
        }
      }
    });
    a0_0x2751f9.addEventListener("click", async () => {
      if (a0_0x482be5) {
        a0_0x3de107("Cannot clear while scraping. Stop scraping first.", "error");
        return;
      }
      let _0x19f503 = "Are you sure you want to clear all keywords and scraped data? Previous results are saved in history.";
      try {
        const _0x3e3547 = await a0_0x1b61ea();
        if (_0x3e3547 && _0x3e3547.status === "active") {
          const _0x5b1dc9 = _0x3e3547.currentIndex + 1 + "/" + _0x3e3547.keywords.length;
          const _0x528ff8 = _0x3e3547.totalLeads || 0;
          _0x19f503 = "You have a previous session (" + _0x5b1dc9 + " keywords, " + _0x528ff8 + " leads) that can be resumed. Clearing will discard it. Continue?";
        }
      } catch (_0x3a08be) {
        console.warn("Error checking session state:", _0x3a08be);
      }
      const _0x10f88b = await a0_0x45a1b4(_0x19f503);
      if (!_0x10f88b) {
        return;
      }
      try {
        await a0_0x3bca45();
        if (a0_0x7404f8) {
          a0_0x7404f8.style.display = "none";
          a0_0x7404f8.classList.remove("show");
        }
      } catch (_0x525582) {
        console.warn("Error clearing session state:", _0x525582);
      }
      try {
        try {
          await a0_0x4920e0();
        } catch (_0x3c9ea2) {
          console.error("Error clearing leads from database:", _0x3c9ea2);
          throw new Error("Failed to clear leads: " + _0x3c9ea2.message);
        }
        a0_0x3e983e = null;
        if (a0_0x36cb36) {
          clearInterval(a0_0x36cb36);
        }
        a0_0x36cb36 = null;
        a0_0x3d5ed6.textContent = "00:00";
        a0_0x1ed7ff.value = "";
        a0_0x134ac6 = 1;
        a0_0x91c423 = 0;
        a0_0xfc0d12 = 0;
        await saveProcessedCount(0);
        a0_0x1d0929.textContent = "0.0%";
        const _0xeeb41b = document.querySelector(".stats-info p:has(> #scrapingProgress)");
        if (_0xeeb41b) {
          _0xeeb41b.style.setProperty("--progress-width", "0%");
        }
        a0_0x2056af = 0;
        a0_0x30398f = [];
        a0_0xa43e33 = 0;
        a0_0x2d9654 = 1;
        try {
          await a0_0x438f67();
        } catch (_0x4580e1) {
          console.warn("Warning: Could not refresh display after clearing:", _0x4580e1);
        }
        a0_0x3de107("Results and keywords cleared.", "success");
      } catch (_0x46a390) {
        console.error("Error during clear process:", _0x46a390);
        a0_0x3de107("Error clearing data: " + _0x46a390.message, "error");
      }
    });
    a0_0x1e07ac();
    if (a0_0x24882e) {
      a0_0x24882e.addEventListener("click", async () => {
        try {
          const _0x3c080d = await a0_0x1b61ea();
          if (!_0x3c080d) {
            a0_0x3de107("No session to resume.", "error");
            return;
          }
          a0_0x30398f = _0x3c080d.keywords || [];
          a0_0x2056af = _0x3c080d.currentIndex;
          a0_0x402d06 = _0x3c080d.historyId;
          a0_0x195e41 = _0x3c080d.leadsScraped || 0;
          a0_0x91c423 = _0x3c080d.uniqueLeads || 0;
          a0_0xfc0d12 = _0x3c080d.totalLeadsProcessed || 0;
          a0_0x34e4bf = _0x3c080d.elapsedTime || 0;
          a0_0x4fabca = _0x3c080d.gridIndex || 0;
          a0_0x25aeb4 = _0x3c080d.totalGrids || 1;
          if (a0_0x7404f8) {
            a0_0x7404f8.style.display = "none";
            a0_0x7404f8.classList.remove("show");
          }
          if (a0_0x1ed7ff && a0_0x30398f.length > 0) {
            a0_0x1ed7ff.value = a0_0x30398f.join(", ");
          }
          a0_0x3de107("Resuming from keyword " + (a0_0x2056af + 1) + " of " + a0_0x30398f.length + "...", "success", 3000);
          setTimeout(() => {
            a0_0x482be5 = true;
            a0_0x37cd0e = false;
            a0_0x3cb78f = false;
            a0_0x912877 = false;
            a0_0x3e983e = Date.now();
            a0_0x34e4bf = _0x3c080d.elapsedTime || 0;
            if (a0_0x36cb36) {
              clearInterval(a0_0x36cb36);
            }
            a0_0x36cb36 = setInterval(a0_0x52acde, 1000);
            a0_0x52acde();
            a0_0x1ea0d1();
            runScraper(true);
          }, 500);
        } catch (_0x25d26a) {
          console.error("[Session Recovery] Error resuming session:", _0x25d26a);
          a0_0x3de107("Error resuming session: " + _0x25d26a.message, "error");
        }
      });
    }
    if (a0_0x439f3f) {
      a0_0x439f3f.addEventListener("click", async () => {
        try {
          await a0_0x3bca45();
          if (a0_0x7404f8) {
            a0_0x7404f8.style.display = "none";
            a0_0x7404f8.classList.remove("show");
          }
          a0_0x3de107("Previous session discarded. You can start fresh.", "info", 3000);
          console.log("[Session Recovery] Session discarded by user");
        } catch (_0x1bd8fd) {
          console.error("[Session Recovery] Error discarding session:", _0x1bd8fd);
          a0_0x3de107("Error discarding session: " + _0x1bd8fd.message, "error");
        }
      });
    }
    window.addEventListener("beforeunload", () => {
      a0_0x22dfa7();
    });
    chrome.runtime.onMessage.addListener((_0x1d99a5, _0x3b9297, _0x54b99e) => {
      if (_0x1d99a5.action !== "system_setting_changed") {
        return;
      }
      const {
        key: _0x275b58,
        newValue: _0x201fa8
      } = _0x1d99a5;
      const _0x5bca92 = {
        newValue: _0x201fa8
      };
      const _0x3dbd6b = {
        [_0x275b58]: _0x5bca92
      };
      const _0x3e74bd = _0x3dbd6b;
      let _0x3eeb42 = false;
      if (_0x275b58 === "isLicensed") {

        if (!agencyAccess && a0_0x482be5) {
          console.warn("[Licensing] License revoked or expired mid-scrape. Stopping...");
          a0_0x37cd0e = true;
          a0_0x3de107("License revoked or expired. Stopping scrape.", "error", 0);
        }
        if (typeof a0_0x1ea0d1 === "function") {
          a0_0x1ea0d1();
        }
        _0x3eeb42 = true;
      }
      if (_0x275b58 === "licenseKey") {
        a0_0x4868dc = null;
      }
      const _0x1ee02f = () => ({
        scrapeBtn: document.getElementById("scrape-website-btn"),
        proBtn: document.getElementById("get-pro-btn"),
        ultraBtn: document.getElementById("ultra-mode-btn"),
        licenseModal: document.getElementById("license-modal")
      });
      (async () => {
        if (_0x275b58 === "isLicensed") {
          const _0x3b4b8f = Boolean(_0x201fa8);
          await a0_0x2bc63b(_0x3b4b8f);
          if (!_0x3b4b8f) {
            await Promise.all([saveSetting("scrapeWebsiteEnabled", false), saveSetting("ultraModeEnabled", false), saveSetting("exactCategoryMatchEnabled", false)]);
          }
        }
        if (_0x275b58 === "scrapeWebsiteEnabled" || _0x275b58 === "isLicensed" && agencyAccess) {
          const _0x53113e = document.getElementById("scrape-website-btn");
          if (_0x53113e && agencyAccess) {
            const _0x5e2188 = _0x275b58 === "scrapeWebsiteEnabled" ? Boolean(_0x201fa8) : await readSetting("scrapeWebsiteEnabled");
            const _0x54bf46 = "<i class=\"fa-solid fa-globe\"></i>";
            _0x53113e.innerHTML = _0x54bf46 + " Scrape Website " + (_0x5e2188 ? "(On)" : "(Off)");
            if (_0x5e2188) {
              _0x53113e.classList.add("danger");
            } else {
              _0x53113e.classList.remove("danger");
            }
          }
        }
        if (_0x275b58 === "ultraModeEnabled" || _0x275b58 === "isLicensed" && agencyAccess) {
          const _0x2abaa8 = document.getElementById("ultra-mode-btn");
          if (_0x2abaa8 && agencyAccess) {
            const _0x5996f0 = _0x275b58 === "ultraModeEnabled" ? Boolean(_0x201fa8) : await readSetting("ultraModeEnabled");
            const _0x1da836 = "<i class=\"fa-solid fa-rocket\"></i>";
            _0x2abaa8.innerHTML = _0x1da836 + " Ultra Mode " + (_0x5996f0 ? "(On)" : "(Off)");
            if (_0x5996f0) {
              _0x2abaa8.classList.add("danger");
            } else {
              _0x2abaa8.classList.remove("danger");
            }
          }
        }
        if (_0x3eeb42) {
          if (agencyAccess) {
            a0_0x15d20e();
          } else {
            const _0x26c5cf = document.getElementById("get-pro-btn");
            if (_0x26c5cf && _0x26c5cf.parentNode) {
              const _0xe26c86 = _0x26c5cf.cloneNode(true);
              _0x26c5cf.parentNode.replaceChild(_0xe26c86, _0x26c5cf);
              _0xe26c86.addEventListener("click", () => {
                window.open("https://boltscraper.com/google-maps-scraper/#trial", "_blank");
              });
            }
          }
        }
        const {
          licenseModal: _0x599a5f
        } = _0x1ee02f();
        if (_0x599a5f && _0x599a5f.classList.contains("show")) {
          const _0x44618e = ["isLicensed", "licenseKey", "usageCount", "leadLimit", "cancelAtNextBillingDate"];
          if (_0x44618e.includes(_0x275b58)) {
            const [_0x587d01, _0x23e64e, _0xa469bf, _0x406111, _0x5122c5, _0x4b2b23, _0x5be302, _0x1d6b26, _0x2d57e1, _0x388772] = await Promise.all([readSetting("isLicensed"), readSetting("licenseExpiry"), readSetting("planTier"), readSetting("leadLimit"), readSetting("usageCount"), readSetting("maxDevices"), readSetting("devicesUsed"), readSetting("cancelAtNextBillingDate"), readSetting("cancelledAt"), readSetting("bonusCreditsRemaining")]);
            a0_0x39c077(_0x587d01 ? "Licensed" : "Unlicensed", _0x23e64e, _0xa469bf, _0x406111, _0x5122c5, _0x4b2b23, _0x5be302, _0x1d6b26 || false, _0x2d57e1 || null, null, null, null, _0x388772 || null);
          }
        }
      })();
    });
    a0_0x246369.addEventListener("click", async () => {
      if (a0_0x482be5) {
        a0_0x37cd0e = true;
        a0_0x3de107("Scraping stopping...", "info");
        a0_0x1ea0d1();
        return;
      }
      a0_0x3de107("Checking for mandatory updates...", "info");
      try {
        const _0x3d2cb8 = await a0_0x3894b4();
        if (_0x3d2cb8) {
          a0_0x3de107("Update required to continue. Please download the latest version.", "error", 0);
          a0_0x1ea0d1();
          return;
        }
      } catch (_0x1d44cb) {}
      if (!navigator.onLine) {
        a0_0x3de107("You are currently offline. Scraping is disabled until connection is restored.", "error", 0);
        return;
      }
      const _0xaaf0cf = await a0_0x377931();
      if (_0xaaf0cf) {
        a0_0x3de107("Extension is already open in another tab. Please close other instances before scraping.", "error", 0);
        return;
      }
      if (!a0_0x8b746) {
        a0_0x3de107("License status check is not yet complete. Please wait.", "error");
        return;
      }
      if (!a0_0x198a52) {
        a0_0x3de107("Cannot scrape: Device ID not available.", "error");
        return;
      }
      let _0x52a8c6;
      try {
        _0x52a8c6 = await agencyPlan(true);

        a0_0x39c077(_0x52a8c6.status, _0x52a8c6.expiry, _0x52a8c6.planTier, _0x52a8c6.leadLimit, _0x52a8c6.usageCount, _0x52a8c6.maxDevices, _0x52a8c6.devicesUsed, _0x52a8c6.cancelAtNextBillingDate || false, _0x52a8c6.cancelledAt || null, _0x52a8c6.dodoPaymentId, _0x52a8c6.dodoCustomerId, _0x52a8c6.customerName, _0x52a8c6.bonusCreditsRemaining);
        if (agencyAccess && _0x52a8c6.usageCount !== null && _0x52a8c6.leadLimit !== null) {
          const _0x57c108 = _0x52a8c6.bonusCreditsRemaining || 0;
          if (_0x52a8c6.usageCount >= _0x52a8c6.leadLimit && _0x57c108 <= 0) {
            if (_0x52a8c6.planTier && _0x52a8c6.planTier.toLowerCase() === "pro trial") {
              a0_0x3de107("Stopped - Lead limit (" + _0x52a8c6.leadLimit.toLocaleString() + ") reached for 'Pro Trial' plan. <a href=\"https://boltscraper.com/google-maps-scraper/#pricing\" target=\"_blank\">Get a monthly/lifetime plan</a> to continue", "error", 0);
            } else if (_0x52a8c6.planTier && _0x52a8c6.planTier.toLowerCase().includes("lifetime")) {
              const _0x4d59d9 = await a0_0x1a64d9();
              const _0x1d13a0 = a0_0x3b869d(_0x4d59d9.periodStart);
              a0_0x3de107("Stopped - Monthly lead limit (" + _0x52a8c6.leadLimit.toLocaleString() + ") reached for '" + _0x52a8c6.planTier + "' plan. Please wait for your lead limit reset (" + _0x1d13a0 + "), <span class=\"purchase-credits-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Purchase additional credits</span>, or <span class=\"upgrade-plan-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Upgrade Plan</span> to extend your scraping capacity.", "error", 0);
            } else if (_0x52a8c6.subscriptionId || _0x52a8c6.planTier && _0x52a8c6.planTier.toLowerCase().includes("monthly")) {
              const _0x13732d = await a0_0x1a64d9();
              const _0x249895 = _0x13732d.cancelAtNextBillingDate === true;
              const _0x52a63e = _0x13732d.cancelledAt !== null;
              const _0xae244a = _0x13732d.expire ? a0_0x52bd5f(_0x13732d.expire) : a0_0x52bd5f(_0x13732d.licenseExpiry);
              if (_0x52a63e) {
                a0_0x3de107("Stopped - Monthly lead limit (" + _0x52a8c6.leadLimit.toLocaleString() + ") reached for '" + (_0x52a8c6.planTier || "your") + "' plan. Your subscription is cancelled and will expire on " + (_0xae244a || "N/A") + ". <span class=\"purchase-credits-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Purchase additional credits</span> to continue.", "error", 0);
              } else if (_0x249895) {
                a0_0x3de107("Stopped - Monthly lead limit (" + _0x52a8c6.leadLimit.toLocaleString() + ") reached for '" + (_0x52a8c6.planTier || "your") + "' plan. Your subscription is set to be cancelled at next renewal (" + (_0xae244a || "N/A") + "). <span class=\"purchase-credits-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Purchase additional credits</span>, or <span class=\"manage-sub-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Resume Subscription</span> to extend your scraping capacity.", "error", 0);
              } else {
                a0_0x3de107("Stopped - Monthly lead limit (" + _0x52a8c6.leadLimit.toLocaleString() + ") reached for '" + (_0x52a8c6.planTier || "your") + "' plan. Please wait for your subscription renewal (" + (_0xae244a || "N/A") + "), <span class=\"purchase-credits-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Purchase additional credits</span>, or <span class=\"manage-sub-link\" style=\"color: white; cursor: pointer; text-decoration: underline;\">Change Plan</span> to extend your scraping capacity.", "error", 0);
              }
            } else {
              a0_0x3de107("Stopped - Lead limit (" + _0x52a8c6.leadLimit.toLocaleString() + ") reached for '" + (_0x52a8c6.planTier || "your") + "' plan.", "error", 0);
            }
            a0_0x212b60("warning");
            return;
          }
        }
        a0_0x3de107("Preparing your scan...", "info");
        const _0x4d0fc5 = await a0_0x58fdc2();
        if (!_0x4d0fc5.allowed) {
          a0_0x3de107("Scraping denied: " + (_0x4d0fc5.error || "Security check failed."), "error", 0);
          a0_0x212b60("error");
          return;
        }
      } catch (_0x2d29e4) {
        a0_0x3de107("Error checking license or authorizing session. Cannot start scraping.", "error");
        return;
      }
      if (!agencyAccess) {
        await a0_0x16b15f();
        if (a0_0x50c94e >= a0_0x4be070) {
          const _0x16fea7 = a0_0x470c3b();
          a0_0x3de107("Free version daily limit reached (" + a0_0x4be070 + " leads). Please try again in " + _0x16fea7 + " or activate a license.", "error", 0);
          a0_0x212b60("error");
          a0_0x2aa007();
          return;
        }
        const _0x5d2582 = a0_0x1ed7ff.value.trim();
        if (_0x5d2582.includes(",")) {
          a0_0x3de107("Free mode does not support bulk scraping with comma-separated keywords. Please enter a single keyword or activate a license.", "error", 0);
          a0_0x212b60("warning");
          return;
        }
      }
      try {
        const _0x239a66 = await a0_0x1b61ea();
        const _0x49fe0d = await a0_0xa7427f();
        if (_0x239a66 && _0x239a66.status === "active") {
          const _0x363631 = _0x239a66.currentIndex + 1 + "/" + _0x239a66.keywords.length;
          const _0x589a08 = _0x239a66.totalLeads || 0;
          const _0x286440 = await a0_0x45a1b4("You have a previous session (" + _0x363631 + " keywords, " + _0x589a08 + " leads) that can be resumed. Starting a new scrape will discard it. Continue with new scrape?");
          if (!_0x286440) {
            return;
          }
          await a0_0x3bca45();
          if (a0_0x7404f8) {
            a0_0x7404f8.style.display = "none";
            a0_0x7404f8.classList.remove("show");
          }
          if (_0x49fe0d > 0) {
            await a0_0x4920e0();
            await a0_0x438f67();
          }
          a0_0x3de107("Previous session discarded. Starting fresh.", "info");
        } else if (_0x49fe0d > 0) {
          const _0x407020 = await a0_0x45a1b4("Starting a new scrape will clear previous results. Previous results are saved in history. Continue?");
          if (!_0x407020) {
            return;
          }
          await a0_0x4920e0();
          await a0_0x438f67();
          a0_0x3de107("Previous results cleared.", "info");
        }
      } catch (_0x33e40e) {
        console.error("Error checking session/lead count:", _0x33e40e);
        a0_0x3de107("Error preparing for scrape. Check console.", "error");
        return;
      }
      a0_0x482be5 = true;
      a0_0x37cd0e = false;
      a0_0x3cb78f = false;
      a0_0x2056af = 0;
      a0_0x1ea0d1();
      a0_0x3de107("Processing keywords...", "info");
      await a0_0x438f67();
      a0_0x30398f = a0_0x1ed7ff.value.split(",").map(_0x48d8cd => _0x48d8cd.trim()).filter(_0x69f0 => _0x69f0 !== "");
      const _0x324870 = [];
      const _0x1983ce = [];
      for (const _0x1ee63e of a0_0x30398f) {
        const _0x3546f9 = a0_0x26b6ef(_0x1ee63e);
        if (_0x3546f9) {
          _0x324870.push(_0x1ee63e);
        } else {
          _0x1983ce.push(_0x1ee63e);
        }
      }
      a0_0x30398f = _0x324870;
      if (a0_0x30398f.length === 0) {
        a0_0x3de107("No valid keywords to scrape. Please enter some keywords.", "error");
        a0_0x482be5 = false;
        a0_0x1ea0d1();
        return;
      }
      if (!agencyAccess) {
        const _0x3fc283 = Math.max(0, a0_0x4be070 - a0_0x50c94e);
        if (_0x3fc283 < a0_0x30398f.length) {
          a0_0x30398f = a0_0x30398f.slice(0, _0x3fc283);
          a0_0x3de107("Free mode: Only the first " + _0x3fc283 + " keyword(s) will be processed. Activate a license for unlimited keywords.", "warning", 5000);
        }
      }
      if (_0x1983ce.length > 0) {
        a0_0x3de107("Starting scrape with " + _0x324870.length + " valid keywords. Skipping " + _0x1983ce.length + " invalid keywords.", "warning", 5000);
      } else {
        a0_0x3de107("Starting scrape with " + _0x324870.length + " keywords...", "info", 3000);
      }
      a0_0x3e983e = Date.now();
      if (a0_0x36cb36) {
        clearInterval(a0_0x36cb36);
      }
      a0_0x36cb36 = setInterval(a0_0x52acde, 1000);
      runScraper();
    });
    a0_0x3c723b.addEventListener("click", async () => {
      if (a0_0x482be5) {
        if (a0_0x3cb78f) {
          if (a0_0x51ac75) {
            a0_0x3de107("Checking credits...", "info", 3000);
            try {
              const _0x53a502 = await agencyPlan(true);
              const _0x511f27 = _0x53a502.bonusCreditsRemaining || 0;
              const _0x4bcd2a = _0x53a502.usageCount ?? 0;
              const _0x41c76b = _0x53a502.leadLimit ?? Infinity;
              const _0x3beac6 = _0x511f27 > 0 || _0x4bcd2a < _0x41c76b;
              if (!_0x3beac6) {
                const _0x12f539 = _0x53a502.planTier || "your";
                a0_0x3de107("Still no credits for '" + _0x12f539 + "' plan. <span class=\"purchase-credits-link\" style=\"color:white;cursor:pointer;text-decoration:underline;\">Purchase credits</span> then click Resume again.", "warning", 0);
                return;
              }
              a0_0x51ac75 = false;
              a0_0x44847d = false;
              if (window.licenseStatusResult) {
                window.licenseStatusResult.usageCount = _0x53a502.usageCount;
                window.licenseStatusResult.bonusCreditsRemaining = _0x53a502.bonusCreditsRemaining;
                window.licenseStatusResult.leadLimit = _0x53a502.leadLimit;
              }
              a0_0x3de107("Credits confirmed (" + (_0x511f27 > 0 ? _0x511f27 + " bonus credits" : "plan reset") + "). Resuming...", "success", 3000);
            } catch (_0x51b3b7) {
              a0_0x3de107("Could not verify credits. Check connection and try again.", "error", 5000);
              return;
            }
          }
          a0_0x3cb78f = false;
          a0_0x3e983e = Date.now();
          a0_0x32ae94 = false;
          a0_0x3de107("Scraping resumed.", "success");
          a0_0x1ea0d1();
        } else {
          a0_0x3cb78f = true;
          if (a0_0x3e983e) {
            a0_0x34e4bf += Date.now() - a0_0x3e983e;
            a0_0x3e983e = null;
          }
          a0_0x912877 = true;
          a0_0x3de107("Scraping paused. Click Resume to continue.", "info");
          a0_0x1ea0d1();
        }
      }
    });
    a0_0x43ba86.addEventListener("click", async () => {
      if (a0_0x134ac6 > 1) {
        a0_0x134ac6--;
        await a0_0x438f67();
      }
    });
    a0_0x3f55e1.addEventListener("click", async () => {
      if (a0_0x134ac6 < a0_0x5716fb) {
        a0_0x134ac6++;
        await a0_0x438f67();
      }
    });
    a0_0x3953b2.addEventListener("change", async () => {
      a0_0x512f20 = parseInt(a0_0x3953b2.value);
      a0_0x134ac6 = 1;
      await a0_0x438f67();
    });
    if (a0_0x316ff4) {
      a0_0x316ff4.addEventListener("click", async () => {
        const _0x210797 = a0_0x599b5b.value.trim();
        if (!_0x210797) {
          a0_0x5e2b97.textContent = "Please enter a license key.";
          a0_0x5e2b97.style.color = "#e74c3c";
          return;
        }
        if (!a0_0x198a52) {
          a0_0x5e2b97.textContent = "Device ID not available. Cannot activate.";
          a0_0x5e2b97.style.color = "#e74c3c";
          return;
        }
        a0_0x316ff4.disabled = true;
        a0_0x316ff4.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i> Activating...";
        a0_0x5e2b97.textContent = "";
        a0_0xdebbdf = true;
        try {
          const _0x3e8bb1 = navigator.userAgent;
          const _0x3e6563 = chrome.runtime.getManifest().version;
          const _0x3eb31d = await a0_0x4cbbb6(_0x210797, a0_0x198a52, _0x3e8bb1, _0x3e6563);
          let _0x308eaf = _0x3eb31d.message || "License activated successfully on this device!";
          if (_0x3eb31d.success) {
            let _0x58fcf4 = _0x3eb31d.customerName ? _0x3eb31d.customerName + ", " : "";
            _0x308eaf = _0x58fcf4 + "License activated successfully on this device! 🎉<br><br>";
            if (window.ConfettiEffect) {
              const _0x39aa8d = new ConfettiEffect({
                particleCount: 150,
                spread: 100,
                origin: {
                  x: 0.5,
                  y: 0.3
                }
              });
              _0x39aa8d.fire();
            }
            _0x308eaf += "<span style=\"font-size: 14px;\">To get started: <a href=\"#\" id=\"how-to-use-link\" style=\"color: #3498db; text-decoration: underline;\">View the user guide</a> or <a href=\"#\" id=\"tutorial-video-link\" style=\"color: #3498db; text-decoration: underline;\">watch the tutorial video</a>.</span>";
          }
          a0_0x5e2b97.innerHTML = _0x308eaf;
          if (_0x3eb31d.success) {
            setTimeout(() => {
              const _0x57b2a4 = document.getElementById("how-to-use-link");
              const _0x451e37 = document.getElementById("tutorial-video-link");
              if (_0x57b2a4) {
                _0x57b2a4.addEventListener("click", _0x1ea094 => {
                  _0x1ea094.preventDefault();
                  const _0x1aa3e2 = document.getElementById("info-modal");
                  if (_0x1aa3e2) {
                    _0x1aa3e2.classList.add("show");
                    const _0xf21d14 = _0x1aa3e2.querySelectorAll(".tab-button");
                    const _0x201e05 = _0x1aa3e2.querySelectorAll(".tab-panel");
                    _0xf21d14.forEach(_0x3ba29f => _0x3ba29f.classList.remove("active"));
                    _0x201e05.forEach(_0x2d7126 => _0x2d7126.classList.remove("active"));
                    _0x1aa3e2.querySelector(".tab-button[data-target=\"usage-panel\"]").classList.add("active");
                    _0x1aa3e2.querySelector("#usage-panel").classList.add("active");
                  }
                });
              }
              if (_0x451e37) {
                _0x451e37.addEventListener("click", async _0x460231 => {
                  _0x460231.preventDefault();
                  const _0x11e2be = document.getElementById("video-modal");
                  const _0x3e84a9 = document.getElementById("tutorial-video");
                  if (_0x11e2be && _0x3e84a9) {
                    const _0x406ac6 = (await readSetting("scraper_tutorial_video")) || "https://www.youtube.com/embed/_dR3g2RIqE4?si=f0wVEmPpuo6jymRZ";
                    _0x3e84a9.src = _0x406ac6;
                    _0x11e2be.classList.add("show");
                  }
                });
              }
            }, 100);
          }
          if (_0x3eb31d.success) {

            a0_0x5e2b97.style.color = "#2ecc71";
            const _0x3a82dc = {
              scrapeWebsiteEnabled: true,
              isLicensed: true,
              licenseKey: _0x3eb31d.key || _0x210797,
              licenseExpiry: _0x3eb31d.expiry,
              planTier: _0x3eb31d.planTier,
              leadLimit: _0x3eb31d.leadLimit,
              usageCount: _0x3eb31d.usageCount,
              maxDevices: _0x3eb31d.maxDevices,
              devicesUsed: _0x3eb31d.devicesUsed,
              customerName: _0x3eb31d.customerName,
              customerEmail: _0x3eb31d.customerEmail,
              subscriptionId: _0x3eb31d.subscriptionId,
              dodoCustomerId: _0x3eb31d.dodoCustomerId,
              dodoPaymentId: _0x3eb31d.dodoPaymentId,
              cancelAtNextBillingDate: _0x3eb31d.cancelAtNextBillingDate || false,
              cancelledAt: _0x3eb31d.cancelledAt || null,
              bonusCreditsRemaining: _0x3eb31d.bonusCreditsRemaining || 0,
              deepModeEnabled: _0x3eb31d.deepModeEnabled || false,
              _st: _0x3eb31d.st || null,
              _ch: _0x3eb31d.ch || null
            };
            const _0x1fa81b = Object.entries(_0x3a82dc).map(([_0x207518, _0x35dd9a]) => saveSetting(_0x207518, _0x35dd9a));
            await Promise.all(_0x1fa81b);
            a0_0x39c077("Licensed", _0x3eb31d.expiry, _0x3eb31d.planTier, _0x3eb31d.leadLimit, _0x3eb31d.usageCount, _0x3eb31d.maxDevices, _0x3eb31d.devicesUsed, _0x3eb31d.cancelAtNextBillingDate || false, _0x3eb31d.cancelledAt || null, _0x3eb31d.dodoPaymentId || null, _0x3eb31d.dodoCustomerId || null, _0x3eb31d.customerName || null, _0x3eb31d.bonusCreditsRemaining || 0);
          } else {

            a0_0x5e2b97.style.color = "#e74c3c";
            if (_0x3eb31d.message && _0x3eb31d.message.includes("Maximum device limit") && _0x3eb31d.message.includes("reached")) {
              a0_0x5e2b97.innerHTML = _0x3eb31d.message + "<br><br>To resolve this, you can <strong>reset your license key</strong> to remove all devices and start fresh.<br><br><a href=\"https://boltscraper.com/my-license\" target=\"_blank\" style=\"color: #3498db; text-decoration: underline;\">Click here to reset your license key</a>";
            } else {
              a0_0x5e2b97.textContent = _0x3eb31d.message || "License activation failed.";
            }
            a0_0x39c077(_0x3eb31d.message.includes("expired") ? "Expired" : _0x3eb31d.message.includes("limit reached") ? "Device Limit Reached" : "Unlicensed", _0x3eb31d.expiry, null, null, null, null, null, false, null, null, null, null, 0);
          }
        } catch (_0x5287cd) {

          a0_0x5e2b97.textContent = "An unexpected error occurred during activation.";
          a0_0x5e2b97.style.color = "#e74c3c";
          a0_0x39c077("Error", null, null, null, null, null, null, false, null, null, null, null, 0);
        } finally {
          a0_0xdebbdf = false;
          a0_0x316ff4.disabled = false;
          a0_0x316ff4.innerHTML = "<i class=\"fa-solid fa-check-circle\"></i> Activate";
        }
      });
    }
    if (a0_0x5c6892) {
      a0_0x5c6892.addEventListener("click", async () => {
        if (!a0_0x198a52) {
          a0_0x5e2b97.textContent = "Device ID not available. Cannot revoke cancellation.";
          a0_0x5e2b97.style.color = "#e74c3c";
          return;
        }
        const _0x2d8754 = await a0_0x45a1b4("Are you sure you want to revoke the cancellation? Your subscription will continue and you will be charged at the next billing cycle.");
        if (!_0x2d8754) {
          return;
        }
        a0_0x5c6892.disabled = true;
        a0_0x5c6892.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i> Revoking...";
        a0_0x5e2b97.textContent = "";
        try {
          const [_0x5635f9, _0x1d1704, _0x5cc065] = await Promise.all([readSetting("subscriptionId"), readSetting("licenseKey"), readSetting("deviceId")]);
          if (!_0x5635f9) {
            throw new Error("Subscription ID not found");
          }
          const _0x1c0a57 = {
            subscriptionId: _0x5635f9,
            licenseKey: _0x1d1704,
            deviceId: _0x5cc065
          };
          const _0x1c45e3 = await fetch("https://boltscraper.com/api/v2/kappa9", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(_0x1c0a57)
          });
          const _0x2578a7 = await _0x1c45e3.json();
          if (_0x2578a7.success) {
            a0_0x5e2b97.textContent = "Cancellation revoked successfully. Your subscription will continue as normal.";
            a0_0x5e2b97.style.color = "#2ecc71";
            a0_0x5c6892.style.display = "none";
            if (a0_0x4fb4d4) {
              a0_0x4fb4d4.style.display = "flex";
            }
            await saveSetting("cancelAtNextBillingDate", false);
            await a0_0x15e1c8();
          } else {
            a0_0x5e2b97.textContent = _0x2578a7.message || "Failed to revoke cancellation.";
            a0_0x5e2b97.style.color = "#e74c3c";
          }
        } catch (_0x35a3e1) {
          console.error("[Revoke Cancellation] Error:", _0x35a3e1);
          a0_0x5e2b97.textContent = "An unexpected error occurred during revocation.";
          a0_0x5e2b97.style.color = "#e74c3c";
        } finally {
          a0_0x5c6892.disabled = false;
          a0_0x5c6892.innerHTML = "<i class=\"fa-solid fa-undo\"></i> Revoke Cancellation";
        }
      });
    }
    if (a0_0x44f579) {
      a0_0x44f579.addEventListener("click", async () => {
        if (!a0_0x198a52) {
          a0_0x5e2b97.textContent = "Device ID not available. Cannot deactivate.";
          a0_0x5e2b97.style.color = "#e74c3c";
          return;
        }
        a0_0x44f579.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i> Waiting for Confirmation...";
        const _0x137d76 = await a0_0x45a1b4("Are you sure you want to deactivate the license on this device?");
        if (!_0x137d76) {
          a0_0x44f579.disabled = false;
          a0_0x44f579.innerHTML = "<i class=\"fa-solid fa-times-circle\"></i> Deactivate This Device";
          return;
        }
        a0_0x44f579.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i> Deactivating...";
        try {
          const _0x44247b = await a0_0x175103(a0_0x198a52);
          a0_0x5e2b97.textContent = _0x44247b.message;
          if (_0x44247b.success) {

            a0_0x5e2b97.style.color = "#2ecc71";
            a0_0x39c077("Unlicensed", null, null, null, null, null, null, false, null, null, null, null, null);
            a0_0x599b5b.value = "";
            await Promise.all([a0_0x356630("cancelAtNextBillingDate"), a0_0x356630("cancelledAt"), a0_0x356630("customerName"), a0_0x356630("dodoCustomerId"), a0_0x356630("dodoPaymentId"), a0_0x356630("dodoSubscriptionStatus"), a0_0x356630("subscriptionId"), a0_0x356630("proTrialLimitReached")]);
          } else {
            a0_0x5e2b97.style.color = "#e74c3c";
          }
        } catch (_0x2e24c6) {
          a0_0x5e2b97.textContent = "An unexpected error occurred during deactivation.";
          a0_0x5e2b97.style.color = "#e74c3c";
        } finally {
          a0_0x44f579.disabled = false;
          a0_0x44f579.innerHTML = "<i class=\"fa-solid fa-times-circle\"></i> Deactivate Device";
        }
      });
    }
    if (a0_0x5cd086) {
      a0_0x5cd086.addEventListener("click", _0x27caa4 => {
        _0x27caa4.preventDefault();
        _0x27caa4.stopPropagation();
        window.open("https://boltscraper.com/google-maps-scraper/", "_blank");
      });
    }
    if (a0_0x4fb4d4) {
      a0_0x4fb4d4.addEventListener("click", async () => {
        if (!a0_0x198a52) {
          a0_0x5e2b97.textContent = "Device ID not available. Cannot manage subscription.";
          a0_0x5e2b97.style.color = "#e74c3c";
          return;
        }
        a0_0x4fb4d4.disabled = true;
        a0_0x4fb4d4.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i> Loading...";
        a0_0x5e2b97.textContent = "";
        try {
          const [_0x474251, _0x4d3790, _0x4677af] = await Promise.all([readSetting("dodoCustomerId"), readSetting("licenseKey"), readSetting("deviceId")]);
          if (!_0x474251) {
            throw new Error("Customer ID not found. Please refresh your license status.");
          }
          const _0x47053a = {
            dodoCustomerId: _0x474251,
            licenseKey: _0x4d3790,
            deviceId: _0x4677af
          };
          const _0x260e84 = await fetch("https://boltscraper.com/api/v2/eta6", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(_0x47053a)
          });
          const _0x319bf7 = await _0x260e84.json();
          if (_0x319bf7.success && _0x319bf7.link) {
            window.open(_0x319bf7.link, "_blank");
            a0_0x5e2b97.textContent = "Redirecting to customer portal...";
            a0_0x5e2b97.style.color = "#2ecc71";
            setTimeout(() => {
              if (a0_0x5e2b97.textContent === "Redirecting to customer portal...") {
                a0_0x5e2b97.textContent = "";
              }
            }, 3000);
          } else {
            a0_0x5e2b97.textContent = _0x319bf7.message || "Failed to generate portal link.";
            a0_0x5e2b97.style.color = "#e74c3c";
          }
        } catch (_0x391d5d) {
          console.error("[Manage Subscription] Error:", _0x391d5d);
          a0_0x5e2b97.textContent = _0x391d5d.message || "An unexpected error occurred.";
          a0_0x5e2b97.style.color = "#e74c3c";
        } finally {
          a0_0x4fb4d4.disabled = false;
          a0_0x4fb4d4.innerHTML = "<i class=\"fa-solid fa-user-gear\"></i> Manage Subscription";
        }
      });
    }
    if (a0_0x3a52b6) {
      a0_0x3a52b6.addEventListener("click", a0_0x394853);
    }
    if (a0_0x9075c) {
      a0_0x9075c.addEventListener("click", a0_0x222294);
    }
    if (a0_0x51ddab) {
      a0_0x51ddab.addEventListener("click", a0_0x3c2efa);
    }
    if (a0_0x5b5f77) {
      a0_0x5b5f77.addEventListener("click", _0x458c5a => {
        if (_0x458c5a.target === a0_0x5b5f77) {
          a0_0x3c2efa();
        }
      });
    }
    if (a0_0x3ca93c) {
      a0_0x3ca93c.addEventListener("click", a0_0x23849c);
    }
    if (a0_0x322f0e) {
      a0_0x322f0e.addEventListener("click", a0_0x4bda37);
    }
    if (a0_0x4ee007) {
      a0_0x4ee007.addEventListener("click", a0_0x44f54c);
    }
    if (a0_0x471382) {
      a0_0x471382.addEventListener("click", () => {
        const _0x3ef5f4 = a0_0x5330e2.value;
        const _0x131bab = a0_0x2aab97.value;
        const _0x2bc253 = a0_0x296bed.value;
        if (_0x3ef5f4 && _0x131bab && new Date(_0x3ef5f4) > new Date(_0x131bab)) {
          a0_0x3de107("From date cannot be after To date", "error");
          return;
        }
        const _0x4c5a5d = {};
        if (_0x3ef5f4) {
          _0x4c5a5d.from = _0x3ef5f4;
        }
        if (_0x131bab) {
          _0x4c5a5d.to = _0x131bab;
        }
        a0_0x44f54c(_0x4c5a5d, _0x2bc253);
      });
    }
    if (a0_0x2f32e8) {
      a0_0x2f32e8.addEventListener("click", () => {
        if (a0_0x5330e2) {
          a0_0x5330e2.value = "";
        }
        if (a0_0x2aab97) {
          a0_0x2aab97.value = "";
        }
        if (a0_0x296bed) {
          a0_0x296bed.value = "";
        }
        a0_0x44f54c();
      });
    }
    if (a0_0x296bed) {
      let _0xd1322b;
      a0_0x296bed.addEventListener("input", () => {
        clearTimeout(_0xd1322b);
        _0xd1322b = setTimeout(() => {
          const _0x76e270 = a0_0x5330e2.value;
          const _0x23a4e6 = a0_0x2aab97.value;
          const _0x25be2e = a0_0x296bed.value;
          const _0x8689b4 = {};
          if (_0x76e270) {
            _0x8689b4.from = _0x76e270;
          }
          if (_0x23a4e6) {
            _0x8689b4.to = _0x23a4e6;
          }
          a0_0x44f54c(_0x8689b4, _0x25be2e);
        }, 300);
      });
    }
    if (a0_0x529247) {
      a0_0x529247.addEventListener("click", async () => {
        const _0x1824b3 = await a0_0x45a1b4("Are you sure you want to delete all local history entries? (Cloud sessions and active scraping sessions will be preserved)");
        if (!_0x1824b3) {
          return;
        }
        try {
          const _0x14f949 = await a0_0x2e8e3a();
          for (const _0x1003b1 of _0x14f949) {
            if (_0x1003b1.id) {
              if (a0_0x482be5 && _0x1003b1.id === a0_0x402d06) {
                continue;
              }
              await a0_0xccac4e(_0x1003b1.id);
            }
          }
          a0_0x3de107("All local history entries deleted successfully", "success");
          a0_0x44f54c();
        } catch (_0x3f564d) {
          console.error("Error deleting all history:", _0x3f564d);
          a0_0x3de107("Error deleting history entries", "error");
        }
      });
    }
    if (a0_0x1a02b8) {
      a0_0x1a02b8.addEventListener("click", async () => {
        const _0xe8dee5 = await a0_0x45a1b4("Are you sure you want to permanently delete ALL history sessions from Google Drive? Local backups will be preserved.");
        if (!_0xe8dee5) {
          return;
        }
        try {
          const {
            isGoogleConnected: _0x5b48d8
          } = await Promise.resolve().then(() => {
            a0_0x362cce();
            return a0_0x1d59cf;
          });
          const _0x2522d4 = await _0x5b48d8();
          if (!_0x2522d4.connected) {
            a0_0xed087e("Connect Google account first in Settings", "error");
            return;
          }
          const {
            listCloudSessions: _0x1526e0,
            deleteCloudSession: _0x32b44c
          } = await Promise.resolve().then(() => {
            a0_0x12daea();
            return a0_0x1fe973;
          });
          const _0x850690 = await _0x1526e0(true);
          if (_0x850690.length === 0) {
            a0_0xed087e("No cloud sessions found to delete", "info");
            return;
          }
          a0_0xed087e("Deleting " + _0x850690.length + " sessions from cloud...", "info", 0);
          let _0x231206 = 0;
          for (const _0x5c6a7d of _0x850690) {
            if (_0x5c6a7d.driveFileId) {
              try {
                await _0x32b44c(_0x5c6a7d.driveFileId);
                _0x231206++;
              } catch (_0xbb9183) {
                console.warn("Failed to delete session " + _0x5c6a7d.driveFileId + ":", _0xbb9183);
              }
            }
          }
          await a0_0x5dfbe6();
          a0_0xed087e("Successfully deleted " + _0x231206 + " cloud sessions", "success");
          a0_0x44f54c(null, null, false);
        } catch (_0x200cfe) {
          console.error("Error clearing cloud history:", _0x200cfe);
          const _0x43f8ea = _0x200cfe.message && _0x200cfe.message.includes("permission") ? "Google Drive permission is missing. Reconnect Google in Settings and allow Drive access." : "Error clearing cloud history";
          a0_0xed087e(_0x43f8ea, "error", 6000);
        }
      });
    }
    if (a0_0xdfa367) {
      a0_0xdfa367.addEventListener("click", _0x23bff8 => {
        if (_0x23bff8.target === a0_0xdfa367) {
          a0_0x4bda37();
        }
      });
    }
    a0_0x91f646 = document.getElementById("history-session-modal");
    a0_0x8494e2 = document.getElementById("close-history-session-btn");
    a0_0x30f0de = document.getElementById("session-prev-page");
    a0_0x3512ee = document.getElementById("session-next-page");
    if (a0_0x8494e2) {
      a0_0x8494e2.addEventListener("click", a0_0x518173);
    }
    if (a0_0x30f0de) {
      a0_0x30f0de.addEventListener("click", () => {
        if (a0_0x2a25a8 > 1) {
          a0_0x2a25a8--;
          a0_0x2724e5();
        }
      });
    }
    if (a0_0x3512ee) {
      a0_0x3512ee.addEventListener("click", () => {
        const _0x1496f9 = Math.ceil((a0_0x593461?.leads?.length || 0) / a0_0x4628e6);
        if (a0_0x2a25a8 < _0x1496f9) {
          a0_0x2a25a8++;
          a0_0x2724e5();
        }
      });
    }
    if (a0_0x91f646) {
      a0_0x91f646.addEventListener("click", _0x1c51a0 => {
        if (_0x1c51a0.target === a0_0x91f646) {
          a0_0x518173();
        }
      });
    }
    a0_0x48156b = a0_0x91f646?.querySelector(".modal-close");
    if (a0_0x48156b) {
      a0_0x48156b.addEventListener("click", a0_0x518173);
    }
    if (a0_0x4a9ad2) {
      a0_0x4a9ad2.addEventListener("click", async () => {
        if (a0_0x37641d) {
          a0_0x37641d.classList.add("show");
          try {
            const _0x298b83 = await a0_0x5a2164();
            if (_0x298b83.creditPackages) {
              a0_0x516074(_0x298b83.creditPackages);
            } else {
              a0_0x418e55();
            }
          } catch (_0x27418d) {
            console.error("Failed to load credit packages:", _0x27418d);
            a0_0x418e55();
          }
        }
      });
    }
    if (a0_0x2d7b44) {
      a0_0x2d7b44.addEventListener("click", async () => {
        if (a0_0x4104a6) {
          a0_0x4104a6.classList.add("show");
          try {
            const _0x4fb530 = await a0_0x5a2164();
            if (_0x4fb530.devicePackages) {
              a0_0x4c1dba(_0x4fb530.devicePackages);
            } else {
              a0_0x5b3121();
            }
          } catch (_0x37be88) {
            console.error("Failed to load device packages:", _0x37be88);
            a0_0x5b3121();
          }
        }
      });
    }
    a0_0x2313e6 = document.getElementById("upgrade-plan-btn");
    a0_0xb15559 = document.getElementById("plan-upgrade-modal");
    a0_0x239c1f = a0_0xb15559?.querySelector(".modal-close");
    if (a0_0x2313e6) {
      a0_0x2313e6.addEventListener("click", async () => {
        if (a0_0xb15559) {
          a0_0xb15559.classList.add("show");
          const _0x466599 = document.getElementById("upgrade-loading");
          const _0x55e43b = document.getElementById("upgrade-options");
          const _0x53ae35 = document.getElementById("upgrade-error");
          if (_0x466599) {
            _0x466599.style.display = "block";
          }
          if (_0x55e43b) {
            _0x55e43b.style.display = "none";
          }
          if (_0x53ae35) {
            _0x53ae35.style.display = "none";
          }
          await a0_0x4410a3();
        }
      });
    }
    if (a0_0x239c1f) {
      a0_0x239c1f.addEventListener("click", () => {
        if (a0_0xb15559) {
          a0_0xb15559.classList.remove("show");
        }
      });
    }
    if (a0_0xb15559) {
      a0_0xb15559.addEventListener("click", _0x5d4ec6 => {
        if (_0x5d4ec6.target === a0_0xb15559) {
          a0_0xb15559.classList.remove("show");
        }
      });
    }
    if (a0_0x35cbe5) {
      a0_0x35cbe5.addEventListener("click", () => {
        if (a0_0x37641d) {
          a0_0x37641d.classList.remove("show");
        }
      });
    }
    if (a0_0x3e070b) {
      a0_0x3e070b.addEventListener("click", () => {
        if (a0_0x4104a6) {
          a0_0x4104a6.classList.remove("show");
        }
      });
    }
    if (a0_0x37641d) {
      a0_0x37641d.addEventListener("click", _0x5225df => {
        if (_0x5225df.target === a0_0x37641d) {
          a0_0x37641d.classList.remove("show");
        }
      });
    }
    if (a0_0x4104a6) {
      a0_0x4104a6.addEventListener("click", _0x74fd72 => {
        if (_0x74fd72.target === a0_0x4104a6) {
          a0_0x4104a6.classList.remove("show");
        }
      });
    }
    if (a0_0x37641d) {
      a0_0x418e55();
    }
    if (a0_0x4104a6) {
      a0_0x5b3121();
    }
    if (a0_0x138b97 && a0_0x555557 && a0_0x1c6b5c) {
      const _0x34090f = "https://www.youtube.com/embed/_dR3g2RIqE4?si=f0wVEmPpuo6jymRZ";
      a0_0x138b97.addEventListener("click", () => {
        a0_0x1c6b5c.src = _0x34090f;
        a0_0x555557.classList.add("show");
      });
    } else {}
    if (a0_0x444d3c && a0_0x555557 && a0_0x1c6b5c) {
      a0_0x444d3c.addEventListener("click", () => {
        a0_0x555557.classList.remove("show");
        a0_0x1c6b5c.src = "";
      });
    }
    document.addEventListener("DOMContentLoaded", function () {
      const _0x1d207d = document.getElementById("activate-license-btn-banner");
      if (_0x1d207d) {
        _0x1d207d.addEventListener("click", function () {
          const _0x2f0892 = document.getElementById("license-modal");
          if (_0x2f0892) {
            _0x2f0892.classList.add("show");
            window.updateModulePanel?.();
          }
        });
      }
    });
    a0_0x59d0bb = null;
    a0_0x2fe063 = new Set();
    if (!window.telegramCommandListenerAdded) {
      chrome.runtime.onMessage.addListener((_0x42cbbb, _0xba1a6b, _0x58f901) => {
        if (_0x42cbbb.action === "syncProgress") {
          const {
            taskId: _0x30e463,
            taskType: _0x3a7dc2,
            sessionId: _0x240448,
            status: _0x4e6bfd,
            percent: _0x59f5f1
          } = _0x42cbbb;
          const _0x22b08c = _0x4e6bfd === "Saving in Cloud..." ? "Saving in Cloud" : _0x4e6bfd.replace(/\.\.\./g, "");
          if (_0x240448 === a0_0x402d06) {
            a0_0x3de107(_0x22b08c + " " + _0x59f5f1 + "%", "info", _0x59f5f1 === 100 || _0x59f5f1 === -1 ? 5000 : 0);
          }
          a0_0xed087e(_0x22b08c + " " + _0x59f5f1 + "%", _0x59f5f1 === 100 ? "success" : _0x59f5f1 === -1 ? "error" : "info", _0x59f5f1 === 100 || _0x59f5f1 === -1 ? 5000 : 0);
          if (_0x59f5f1 >= 0 && _0x59f5f1 < 100) {
            const _0x27e03c = {
              status: _0x22b08c,
              percent: _0x59f5f1,
              taskType: _0x3a7dc2,
              sessionId: _0x240448
            };
            a0_0x2ad107[_0x30e463] = _0x27e03c;
          } else {
            delete a0_0x2ad107[_0x30e463];
          }
          const _0x38eaed = document.querySelector(".history-inline-sync-btn[data-id=\"" + _0x240448 + "\"]");
          const _0x2ca9e0 = document.querySelector(".history-entry [data-id=\"" + _0x240448 + "\"][data-action=\"sheets\"]");
          [_0x38eaed, _0x2ca9e0].forEach(_0x543a92 => {
            if (_0x543a92) {
              if (_0x59f5f1 >= 0 && _0x59f5f1 < 100) {
                _0x543a92.disabled = true;
                _0x543a92.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i><span> " + _0x59f5f1 + "%</span>";
                _0x543a92.title = "Syncing with Google Drive...";
              } else {
                _0x543a92.disabled = false;
                _0x543a92.title = _0x543a92 === _0x38eaed ? "Upload to Google Drive" : "Open in Google Sheets";
                if (_0x543a92 === _0x38eaed) {
                  _0x543a92.innerHTML = "<i class=\"fa-solid fa-cloud-arrow-up\"></i><span>Sync</span>";
                } else {
                  _0x543a92.innerHTML = "<i class=\"fa-solid fa-table\"></i><span>Sheets</span>";
                }
                if (_0x59f5f1 === 100 && _0x543a92 === _0x38eaed) {
                  try {
                    a0_0x44f54c();
                  } catch (_0x3593ff) {}
                }
              }
            }
          });
          if (_0x240448 === a0_0x402d06) {
            const _0x17bcf3 = document.getElementById("sheets-btn");
            if (_0x17bcf3) {
              if (_0x59f5f1 >= 0 && _0x59f5f1 < 100) {
                _0x17bcf3.disabled = true;
                _0x17bcf3.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i><span> " + _0x59f5f1 + "%</span>";
                _0x17bcf3.title = "Exporting to Google Sheets...";
              } else {
                _0x17bcf3.disabled = false;
                _0x17bcf3.innerHTML = "<i class=\"fa-solid fa-table\"></i> Google Sheet";
                _0x17bcf3.title = "Export current leads to Google Sheets";
              }
            }
          }
          return false;
        }
        if (_0x42cbbb.action === "executeTelegramCommand") {
          if (a0_0x2fe063.has(_0x42cbbb.updateId)) {
            _0x58f901({
              success: true,
              ignored: true
            });
            return false;
          }
          a0_0x2fe063.add(_0x42cbbb.updateId);
          if (a0_0x2fe063.size > 100) {
            const _0x3fcc58 = Array.from(a0_0x2fe063)[0];
            a0_0x2fe063.delete(_0x3fcc58);
          }
          const _0x389c1a = 300000;
          const _0x4f4e4a = _0x42cbbb.date * 1000;
          const _0x1c7850 = Date.now() - _0x4f4e4a;
          if (_0x1c7850 > _0x389c1a) {
            _0x58f901({
              success: false,
              error: "Expired command"
            });
            return false;
          }
          if (a0_0x59d0bb) {
            if (_0x42cbbb.command === "/status") {
              const _0x6e8e = {
                success: true
              };
              a0_0x59d0bb("status").then(() => _0x58f901(_0x6e8e)).catch(_0x2fa95a => _0x58f901({
                success: false,
                error: _0x2fa95a.message
              }));
              return true;
            } else if (_0x42cbbb.command === "/save") {
              const _0x4c462e = {
                success: true
              };
              a0_0x59d0bb("save").then(() => _0x58f901(_0x4c462e)).catch(_0xa75cb3 => _0x58f901({
                success: false,
                error: _0xa75cb3.message
              }));
              return true;
            } else if (_0x42cbbb.command === "/scrape") {
              const _0x1e9927 = {
                success: true
              };
              a0_0x59d0bb("scrape", _0x42cbbb.keywords).then(() => _0x58f901(_0x1e9927)).catch(_0x47d7b8 => _0x58f901({
                success: false,
                error: _0x47d7b8.message
              }));
              return true;
            } else if (_0x42cbbb.command === "/stop") {
              const _0x524cc3 = {
                success: true
              };
              a0_0x59d0bb("stop").then(() => _0x58f901(_0x524cc3)).catch(_0x2836fd => _0x58f901({
                success: false,
                error: _0x2836fd.message
              }));
              return true;
            } else if (_0x42cbbb.command === "/clear") {
              const _0x2c5bbe = {
                success: true
              };
              a0_0x59d0bb("clear").then(() => _0x58f901(_0x2c5bbe)).catch(_0x543c0e => _0x58f901({
                success: false,
                error: _0x543c0e.message
              }));
              return true;
            } else if (_0x42cbbb.command === "/bulkscrape") {
              const _0x58372d = {
                success: true
              };
              a0_0x59d0bb("bulkscrape", _0x42cbbb.message).then(() => _0x58f901(_0x58372d)).catch(_0x5a6539 => _0x58f901({
                success: false,
                error: _0x5a6539.message
              }));
              return true;
            } else {
              _0x58f901({
                success: false,
                error: "Unknown command"
              });
              return false;
            }
          } else {
            _0x58f901({
              success: false,
              error: "Command handler not ready"
            });
            return false;
          }
        }
      });
      window.telegramCommandListenerAdded = true;
    }
    window.addEventListener("beforeunload", _0x3f9c38 => {
      if (a0_0x482be5) {
        _0x3f9c38.preventDefault();
        _0x3f9c38.returnValue = "";
        if (a0_0x402d06 && a0_0x30398f.length > 0) {
          (async () => {
            try {
              const _0x32ef61 = await a0_0xa7427f();
              await a0_0x29703a({
                historyId: a0_0x402d06,
                keywords: a0_0x30398f,
                currentIndex: a0_0x2056af,
                totalLeads: _0x32ef61,
                totalLeadsProcessed: a0_0xfc0d12,
                uniqueLeads: a0_0x91c423,
                leadsScraped: a0_0x195e41,
                elapsedTime: (a0_0x3e983e ? Date.now() - a0_0x3e983e : 0) + a0_0x34e4bf,
                status: "active"
              });
              console.log("[Session Recovery] Saved state on tab close");
            } catch (_0x33f948) {
              console.error("[Session Recovery] Failed to save state on tab close:", _0x33f948);
            }
          })();
        }
      }
      (async () => {
        try {
          await a0_0x25b0b0();
        } catch (_0x2305ec) {
          console.error("[newtab.js] Failed to release wake lock on page unload:", _0x2305ec);
        }
      })();
    });
    window.exportDataWithCustomFields = a0_0x5d271a;
    a0_0xf56f44(0, 0);
    a0_0x39db35 = 8388608;
    a0_0x593461 = null;
    a0_0x402d06 = null;
    a0_0x2a25a8 = 1;
    a0_0x4628e6 = 25;
    window.refreshLicenseModalDisplay = a0_0x15e1c8;
    window.verifyExportPermission = a0_0x4675e6;
  }
});
a0_0x488ebf();
a0_0xbfbb77();
a0_0x1bb0b7();
a0_0x56ed8d();
a0_0xd7d1c2();
a0_0x488ebf();
a0_0x160ea8();
a0_0x362cce();
document.addEventListener("DOMContentLoaded", () => {
  const _0x44beb3 = document.getElementById("link1");
  const _0x46f28e = document.getElementById("link2");
  if (_0x44beb3) {
    _0x44beb3.addEventListener("click", () => {
      window.open("https://boltscraper.com/", "_blank");
    });
  }
  if (_0x46f28e) {
    _0x46f28e.addEventListener("click", () => {
      window.open("https://boltscraper.com/contact-us", "_blank");
    });
  }
  readSetting("isLicensed").then(_0x5b5675 => {
    if (_0x5b5675 === true) {
      _0x34e280();
    } else {
      _0xe39fe6();
    }
  });
  chrome.runtime.onMessage.addListener(function (_0x4e12ba, _0x45445f, _0xe4158b) {
    if (_0x4e12ba.action === "system_setting_changed" && _0x4e12ba.key === "isLicensed") {
      const _0x4f8d35 = _0x4e12ba.newValue;
      _0xe39fe6().then(() => {
        if (_0x4f8d35 === true) {
          Promise.resolve().then(() => {
            a0_0x488ebf();
            return a0_0x15e65f;
          }).then(_0x268654 => {
            if (typeof _0x268654.displayCurrentPage === "function") {
              _0x268654.displayCurrentPage();
            }
          }).catch(_0x461c7c => {
            console.error("Error refreshing data display:", _0x461c7c);
          });
        }
      });
    }
  });
  function _0x34e280() {
    document.querySelectorAll(".premium-badge").forEach(_0x193d18 => {
      _0x193d18.remove();
    });
    const _0x33360e = document.querySelectorAll(".disabled-premium, .disabled-switch");
    _0x33360e.forEach(_0x4681cb => {
      if (_0x4681cb.tagName === "INPUT" || _0x4681cb.tagName === "SELECT" || _0x4681cb.tagName === "BUTTON") {
        _0x4681cb.disabled = false;
        _0x4681cb.title = "";
      }
      _0x4681cb.classList.remove("disabled-premium");
      if (_0x4681cb.classList.contains("disabled-switch")) {
        _0x4681cb.classList.remove("disabled-switch");
      }
    });
  }
  const _0x3df000 = document.getElementById("link3");
  if (_0x3df000) {}
  const _0x3bfaf0 = document.getElementById("more-scrapers-btn");
  const _0x3b7d26 = document.createElement("style");
  _0x3b7d26.textContent = "\n        .scraper-image {\n            width: 50px;\n            height: 50px;\n            object-fit: contain;\n            border-radius: 8px;\n            margin-right: 15px;\n            padding: 5px;\n        }\n        \n        .scraper-item {\n            display: flex;\n            align-items: center;\n            border-radius: 8px;\n            padding: 15px;\n            margin-bottom: 15px;\n            border: 1px solid #333;\n            transition: all 0.3s ease;\n        }\n        \n        .scraper-item:hover {\n            transform: translateY(-3px);\n            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);\n            border-color: #ff585a;\n        }\n        \n        .scraper-info {\n            flex: 1;\n        }\n        \n        .scraper-info h3 {\n            margin-top: 0;\n            margin-bottom: 5px;\n            color: #fff;\n        }\n        \n        .scraper-info p {\n            margin-top: 0;\n            margin-bottom: 10px;\n            color: #aaa;\n        }\n        \n        .scraper-link {\n            display: inline-block;\n            padding: 5px 12px;\n            background: linear-gradient(135deg, #ff585a, #e64142);\n            color: white;\n            text-decoration: none;\n            border-radius: 4px;\n            font-weight: 500;\n            transition: all 0.2s ease;\n        }\n        \n        .scraper-link:hover {\n            transform: translateY(-2px);\n            box-shadow: 0 3px 8px rgba(0, 0, 0, 0.3);\n        }\n    ";
  document.head.appendChild(_0x3b7d26);
  const _0x4d9080 = document.createElement("div");
  _0x4d9080.id = "more-scrapers-modal";
  _0x4d9080.className = "custom-modal";
  _0x4d9080.innerHTML = "\n        <div class=\"modal-content\">\n            <span class=\"modal-close\">&times;</span>\n            <h2><i class=\"fa-solid fa-boxes-stacked\"></i> More Bolt Scrapers</h2>\n            <div class=\"modal-body\">\n                <p class=\"pro-intro\">Explore our other powerful web scraping tools:</p>\n                \n                <div class=\"scraper-list\">\n                    <div class=\"scraper-item\">\n                        <img src=\"../assets/facebook.png\" alt=\"Facebook Pages Scraper\" class=\"scraper-image\">\n                        <div class=\"scraper-info\">\n                            <h3>Facebook Pages Scraper</h3>\n                            <p>Extract verified emails, phones, addresses, and more from Facebook Pages.</p>\n                            <a href=\"https://boltscraper.com/facebook-scraper\" target=\"_blank\" class=\"scraper-link\">\n                                Learn More <i class=\"fa-solid fa-arrow-right\"></i>\n                            </a>\n                        </div>\n                    </div>\n                    \n                    <div class=\"scraper-item\">\n                        <img src=\"../assets/website.png\" alt=\"Website Scraper\" class=\"scraper-image\">\n                        <div class=\"scraper-info\">\n                            <h3>Website Scraper</h3>\n                            <p>Scrape emails, phones, social links, and more from any list of websites quickly.</p>\n                             <a href=\"https://boltscraper.com/website-scraper\" target=\"_blank\" class=\"scraper-link\">\n                                Get Started for Free <i class=\"fa-solid fa-arrow-right\"></i>\n                            </a>\n                        </div>\n                    </div>\n\n                    <div class=\"scraper-item\">\n                        <img src=\"../assets/Compass.com.png\" alt=\"Compass.com Agent Scraper\" class=\"scraper-image\">\n                        <div class=\"scraper-info\">\n                            <h3>Compass.com Agent Scraper (Free)</h3>\n                            <p>Extract real estate agent contact details from Compass.com profiles.</p>\n                             <a href=\"https://youtu.be/kqZwLAdXdpE?si=y9AocVTvLCxVuoPZ\" target=\"_blank\" class=\"scraper-link\">\n                                Get Started for Free <i class=\"fa-solid fa-arrow-right\"></i>\n                            </a>\n                        </div>\n                    </div>\n\n                    <div class=\"scraper-item\">\n                        <img src=\"../assets/yellowpages.png\" alt=\"Yellow Pages Scraper\" class=\"scraper-image\">\n                        <div class=\"scraper-info\">\n                            <h3>Yellow Pages Scraper (Free)</h3>\n                            <p>Extract business info from Yellow Pages USA & Canada completely free.</p>\n                             <a href=\"https://boltscraper.com/yellow-pages-scraper\" target=\"_blank\" class=\"scraper-link\">\n                                Get Started for Free <i class=\"fa-solid fa-arrow-right\"></i>\n                            </a>\n                        </div>\n                    </div>\n\n                    <div class=\"scraper-item\">\n                        <img src=\"../assets/Superpages.png\" alt=\"Superpages Scraper\" class=\"scraper-image\">\n                        <div class=\"scraper-info\">\n                            <h3>Superpages Scraper (Coming Soon)</h3>\n                            <p>Our dedicated Superpages scraper is currently under development.</p>\n                             <a href=\"#\" target=\"_blank\" class=\"scraper-link\" style=\"opacity: 0.6; pointer-events: none;\"> \n                                Stay Tuned <i class=\"fa-solid fa-clock\"></i>\n                            </a>\n                        </div>\n                    </div>\n\n                </div>\n            </div>\n        </div>\n    ";
  document.body.appendChild(_0x4d9080);
  const _0x14c22d = _0x4d9080.querySelector(".modal-close");
  if (_0x3bfaf0) {
    _0x3bfaf0.addEventListener("click", () => {
      _0x4d9080.classList.add("show");
    });
  }
  if (_0x14c22d) {
    _0x14c22d.addEventListener("click", () => {
      _0x4d9080.classList.remove("show");
    });
  }
  _0x4d9080.addEventListener("click", _0x4c36f8 => {
    if (_0x4c36f8.target === _0x4d9080) {
      _0x4d9080.classList.remove("show");
    }
  });
  const _0x59cf6f = document.getElementById("tutorial-btn");
  if (_0x59cf6f) {
    _0x59cf6f.addEventListener("click", async () => {
      const _0xc56dbc = document.getElementById("video-modal");
      const _0x421018 = document.getElementById("tutorial-video");
      if (_0xc56dbc && _0x421018) {
        const _0x10aaf6 = (await readSetting("scraper_tutorial_video")) || "https://www.youtube.com/embed/MsuTN7R73BI?si=QZDBSnzim8Gqfowy";
        _0x421018.src = _0x10aaf6;
        _0xc56dbc.classList.add("show");
      }
    });
  }
  const _0x362030 = document.getElementById("feedback-btn");
  const _0xd05828 = document.createElement("div");
  _0xd05828.id = "feedback-modal";
  _0xd05828.className = "custom-modal";
  _0xd05828.innerHTML = "\n        <div class=\"modal-content\">\n            <span class=\"modal-close\">&times;</span>\n            <h2><i class=\"fa-solid fa-comment-dots\"></i> Send Feedback</h2>\n            <div class=\"modal-body\">\n                <p class=\"feedback-intro\">Help us improve the Google Maps Scraper! Your feedback is valuable to us.</p>\n                \n                <form id=\"feedback-form\">\n                    <div class=\"feedback-field\">\n                        <label for=\"feedback-type\">Feedback Type:</label>\n                        <select id=\"feedback-type\" required>\n                            <option value=\"\">Please select...</option>\n                            <option value=\"Bug Report\">Bug Report</option>\n                            <option value=\"Feature Request\">Feature Request</option>\n                            <option value=\"General Feedback\">General Feedback</option>\n                        </select>\n                    </div>\n                    \n                    <div class=\"feedback-field\">\n                        <label for=\"feedback-subject\">Subject:</label>\n                        <input type=\"text\" id=\"feedback-subject\" placeholder=\"Brief description of your feedback\" required>\n                    </div>\n                    \n                    <div class=\"feedback-field\">\n                        <label for=\"feedback-description\">Description:</label>\n                        <textarea id=\"feedback-description\" placeholder=\"Please provide details...\" rows=\"5\" required></textarea>\n                    </div>\n                    \n                    \n                    \n                    <div class=\"feedback-field contact-info\">\n                        <h3>Contact Information (Optional)</h3>\n                        <p class=\"contact-info-note\">Providing your contact details will allow us to reach out to you regarding your feedback if needed.</p>\n                        \n                        <div class=\"contact-field\">\n                            <label for=\"feedback-name\">Name:</label>\n                            <input type=\"text\" id=\"feedback-name\" placeholder=\"Your name\">\n                        </div>\n                        \n                        <div class=\"contact-field\">\n                            <label for=\"feedback-email\">Email:</label>\n                            <input type=\"email\" id=\"feedback-email\" placeholder=\"Your email address\">\n                        </div>\n                        \n                        <div class=\"contact-field\">\n                            <label for=\"feedback-telegram\">Telegram Username:</label>\n                            <input type=\"text\" id=\"feedback-telegram\" placeholder=\"Your Telegram username\">\n                        </div>\n                    </div>\n                    \n                    <div class=\"feedback-actions\">\n                        <button type=\"submit\" id=\"submit-feedback-btn\" class=\"submit-feedback-btn\">\n                            <i class=\"fa-solid fa-paper-plane\"></i> Submit Feedback\n                        </button>\n                        <div id=\"feedback-status\" class=\"feedback-status\"></div>\n                    </div>\n                </form>\n            </div>\n        </div>\n    ";
  document.body.appendChild(_0xd05828);
  const _0x3c8169 = _0xd05828.querySelector(".modal-close");
  const _0x1acbdd = document.getElementById("feedback-form");
  const _0x23d502 = document.getElementById("feedback-status");
  if (_0x362030) {
    _0x362030.addEventListener("click", () => {
      _0xd05828.classList.add("show");
    });
  }
  if (_0x3c8169) {
    _0x3c8169.addEventListener("click", () => {
      _0xd05828.classList.remove("show");
    });
  }
  _0xd05828.addEventListener("click", _0x18ae2a => {
    if (_0x18ae2a.target === _0xd05828) {
      _0xd05828.classList.remove("show");
    }
  });
  if (_0x1acbdd) {
    _0x1acbdd.addEventListener("submit", async _0x27f0a2 => {
      _0x27f0a2.preventDefault();
      const _0xf48cc9 = document.getElementById("submit-feedback-btn");
      const _0x75a481 = _0xf48cc9.innerHTML;
      _0xf48cc9.disabled = true;
      _0xf48cc9.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i> Sending...";
      _0x23d502.textContent = "";
      const _0x306688 = document.getElementById("feedback-type").value;
      const _0x1fac2e = document.getElementById("feedback-subject").value;
      const _0x4d4c3d = document.getElementById("feedback-description").value;
      const _0x132241 = document.getElementById("feedback-name").value || "Not provided";
      const _0x241758 = document.getElementById("feedback-email").value || "Not provided";
      const _0x3e4bd8 = document.getElementById("feedback-telegram").value || "Not provided";
      const _0x57da0b = navigator.userAgent;
      const _0x5c3018 = navigator.platform;
      const _0x4bc05d = new Date().toLocaleString();
      let _0x3c15b6 = "Unknown";
      let _0x597e12 = "Not available";
      let _0x47d29f = "Unknown";
      let _0x593f39 = "Unknown";
      try {
        const [_0x12e1fc, _0x3e3c0d, _0x4b16e1, _0x342762] = await Promise.all([readSetting("isLicensed"), readSetting("licenseKey"), readSetting("licenseExpiry"), readSetting("planTier")]);
        _0x3c15b6 = _0x12e1fc ? "Licensed" : "Free Version";
        _0x597e12 = _0x3e3c0d || "Not activated";
        _0x47d29f = _0x4b16e1 ? new Date(_0x4b16e1).toLocaleDateString() : "N/A";
        _0x593f39 = _0x342762 || "N/A";
      } catch (_0x251e2b) {
        console.error("Error retrieving license data:", _0x251e2b);
      }
      let _0x436a52 = "Unknown";
      try {
        const _0x5afdc9 = await fetch("https://freeipapi.com/api/json");
        if (_0x5afdc9.ok) {
          const _0x5069a3 = await _0x5afdc9.json();
          if (_0x5069a3.cityName && _0x5069a3.countryName) {
            _0x436a52 = _0x5069a3.cityName + ", " + _0x5069a3.countryName;
          } else if (_0x5069a3.countryName) {
            _0x436a52 = _0x5069a3.countryName;
          }
        }
      } catch (_0x40ae9b) {
        console.error("Error retrieving location data:", _0x40ae9b);
      }
      const _0x55f5c6 = "\n                <div style=\"font-family: sans-serif; line-height: 1.5; color: #000;\">\n                    <h2>📢 New Feedback Report</h2>\n                    <hr>\n                    <p><strong>App:</strong> Bolt's Google Maps Scraper<br>\n                    <strong>Type:</strong> " + _0x306688 + "<br>\n                    <strong>Subject:</strong> " + _0x1fac2e + "<br>\n                    <strong>Time:</strong> " + _0x4bc05d + "</p>\n                    \n                    <p><strong>Description:</strong><br>\n                    " + _0x4d4c3d.replace(/\n/g, "<br>") + "</p>\n                    \n                    <h3>System Info</h3>\n                    <p><strong>Browser:</strong> " + _0x57da0b + "<br>\n                    <strong>OS:</strong> " + _0x5c3018 + "<br>\n                    <strong>Location:</strong> " + _0x436a52 + "</p>\n                    \n                    <h3>License Info</h3>\n                    <p><strong>Status:</strong> " + _0x3c15b6 + "<br>\n                    <strong>Plan:</strong> " + _0x593f39 + "<br>\n                    <strong>Expiry:</strong> " + _0x47d29f + "<br>\n                    <strong>Key:</strong> " + _0x597e12 + "</p>\n                    \n                    <h3>Contact Info</h3>\n                    <p><strong>Name:</strong> " + _0x132241 + "<br>\n                    <strong>Email:</strong> " + _0x241758 + "<br>\n                    <strong>Telegram:</strong> " + _0x3e4bd8 + "</p>\n                    <hr>\n                </div>";
      try {
        const {
          sendFeedbackEmail: _0x208cc4
        } = await Promise.resolve().then(() => {
          a0_0xbfbb77();
          return a0_0xe207bb;
        });
        const _0x273dd0 = {
          type: _0x306688,
          subject: _0x1fac2e,
          message: _0x55f5c6
        };
        const _0x4409fb = await _0x208cc4(_0x273dd0);
        if (!_0x4409fb.success) {
          throw new Error(_0x4409fb.error || "Failed to send email");
        }
        _0x1acbdd.style.display = "none";
        const _0x252f8a = document.createElement("div");
        _0x252f8a.className = "thank-you-page";
        _0x252f8a.innerHTML = "\n                    <div class=\"thank-you-icon\">\n                        <i class=\"fa-solid fa-circle-check\"></i>\n                    </div>\n                    <h2>Thank You!</h2>\n                    <p>Your feedback has been successfully submitted.</p>\n                    <p class=\"thank-you-subtext\">We appreciate your input! Your feedback helps us improve the Google Maps Scraper.</p>\n                    " + (_0x132241 !== "Not provided" || _0x241758 !== "Not provided" || _0x3e4bd8 !== "Not provided" ? "<p class=\"contact-notice\">We may reach out to you using the contact information you provided if we need additional details.</p>" : "") + "\n                    <button id=\"thank-you-close-btn\" class=\"thank-you-button\">Close</button>\n                ";
        const _0x1b1589 = document.querySelector("#feedback-modal .modal-body");
        _0x1b1589.appendChild(_0x252f8a);
        document.getElementById("thank-you-close-btn").addEventListener("click", () => {
          _0xd05828.classList.remove("show");
          setTimeout(() => {
            _0x1acbdd.reset();
            _0x1acbdd.style.display = "block";
            _0x252f8a.remove();
          }, 3000);
        });
      } catch (_0x47f77d) {
        _0x23d502.textContent = "Error sending feedback. Please try again.";
        _0x23d502.style.color = "#e74c3c";
      } finally {
        _0xf48cc9.disabled = false;
        _0xf48cc9.innerHTML = _0x75a481;
      }
    });
  }
  const _0x2e7200 = document.getElementById("info-btn");
  const _0x496fa8 = document.createElement("div");
  _0x496fa8.id = "info-modal";
  _0x496fa8.className = "custom-modal";
  _0x496fa8.innerHTML = "\n        <div class=\"modal-content\">\n            <span class=\"modal-close\">&times;</span>\n            <h2><i class=\"fa-solid fa-circle-question\"></i> Bolts' Google Maps Scraper Guide</h2>\n            \n            <!-- Tab Buttons -->\n            <div class=\"modal-tabs\">\n                <button class=\"tab-button active\" data-target=\"usage-panel\">Basic Usage</button>\n                <button class=\"tab-button\" data-target=\"settings-panel\">Settings Explained</button>\n                <button class=\"tab-button\" data-target=\"license-panel\">License Info</button>\n                <button class=\"tab-button\" data-target=\"compatibility-panel\">Compatibility</button>\n            </div>\n            \n            <div class=\"modal-body\">\n                <!-- Usage Panel -->\n                <div id=\"usage-panel\" class=\"tab-panel active\">\n                    <div class=\"instruction-step\">\n                        <div class=\"step-number\">1</div>\n                        <div class=\"step-content\">\n                            <h3>Enter Keywords</h3>\n                            <p>Type your search terms into the input field, separated by commas. You can use flexible formats: <strong>\"Service in Location\"</strong> (e.g., \"plumbers in New York\").</p>\n                            <p><i class=\"fa-solid fa-file-arrow-up\"></i> <strong>CSV Upload:</strong> Alternatively, click the upload button next to the input field to import keywords from a CSV or text file. The following formats are supported:</p>\n                            <p><strong>Format 1: One keyword per line</strong><br>\n                            <code>roofing in Austin<br>\n                            restaurants<br>\n                            plumbing in Seattle<br>\n                            <p><strong>Format 2: Comma-separated on a single line</strong><br>\n                            <code>roofing in Austin, restaurants, plumbing in Seattle.</code></p>\n                            <p><i class=\"fa-solid fa-map-marker-alt\"></i> <strong>Note:</strong> This scraper targets Google Maps/Local search results.</p>\n\n                            \n                        </div>\n                    </div>\n                    <div class=\"instruction-step\">\n                        <div class=\"step-number\">2</div>\n                        <div class=\"step-content\">\n                            <h3>Start Scraping</h3>\n                            <p>Click the <strong>\"Scrape\"</strong> button. The tool will search Google Maps for each keyword and extract business information.</p>\n                            <p><i class=\"fa-solid fa-hourglass-half\"></i> Progress updates appear below the buttons.</p>\n                        </div>\n                    </div>\n                    <div class=\"instruction-step\">\n                        <div class=\"step-number\">3</div>\n                        <div class=\"step-content\">\n                            <h3>Enable Ultra Mode</h3>\n                            <p>For maximum coverage, toggle <strong>\"Ultra Mode\"</strong> ON. This delivers up to 3× more leads.</p>\n                            <p><i class=\"fa-solid fa-circle-info\"></i> <strong>Note:</strong> Ultra Mode is a PRO feature and takes longer than a standard search but ensures much deeper data extraction.</p>\n                        </div>\n                    </div>\n                    <div class=\"instruction-step\">\n                        <div class=\"step-number\">4</div>\n                        <div class=\"step-content\">\n                            <h3>View Results</h3>\n                            <p>Scraped data appears in the table. Use the pagination controls below the table to navigate through results.</p>\n                            <p><i class=\"fa-solid fa-copy\"></i> <strong>Duplicate Prevention:</strong> The scraper automatically prevents adding duplicate leads based on a combination of their Name, Google Knowledge ID (KGMID), and Full Address, ensuring clean data and accurate counts.</p>\n                        </div>\n                    </div>\n                    <div class=\"instruction-step\">\n                        <div class=\"step-number\">5</div>\n                        <div class=\"step-content\">\n                            <h3>Export Data</h3>\n                            <p>Use the <strong>Copy Data</strong>, <strong>Download CSV</strong>, or <strong>Download Excel</strong> buttons to save your results.</p>\n                        </div>\n                    </div>\n                    <div class=\"instruction-step\">\n                        <div class=\"step-number\">6</div>\n                        <div class=\"step-content\">\n                            <h3>Understanding the Status Indicator</h3>\n                            <p>A small colored dot in the bottom-right corner shows the scraper's connection status to Google:</p>\n                            <ul>\n                                <li><span style=\"color: #2ecc71; font-weight: bold;\">Green:</span> Healthy connection.</li>\n                                <li><span style=\"color: #F44336; font-weight: bold;\">Red:</span> Disconnected or unable to reach Google.</li>\n                                <li><span style=\"color: #FF9800; font-weight: bold;\">Orange:</span> Connection warning or error during scraping.</li>\n                                <li><span style=\"color: #9E9E9E; font-weight: bold;\">Gray:</span> Status unknown or checking.</li>\n                            </ul>\n                            <p>Hover over the dot for details like response time and the last check time. The status is checked automatically every <strong>30 seconds</strong>. You can also click the dot to trigger an immediate manual check.</p>\n                        </div>\n                    </div>\n                    <div class=\"instruction-step\">\n                        <div class=\"step-number\">7</div>\n                        <div class=\"step-content\">\n                            <h3>Clear Results</h3>\n                            <p>Click <strong>\"Clear Results\"</strong> (after confirmation) to remove all keywords and scraped data.</p>\n                        </div>\n                    </div>\n                    <div class=\"instruction-step\">\n                        <div class=\"step-number\">8</div>\n                        <div class=\"step-content\">\n                            <h3>Keyboard Shortcut</h3>\n                            <p>Quickly open the extension using the keyboard shortcut:</p>\n                            <ul>\n                                <li><strong>Windows/Linux:</strong> <code>Ctrl+B</code> (Default)</li>\n                                <li><strong>Mac:</strong> <code>Command+B</code> (Default)</li>\n                            </ul>\n                            <p>You can customize this shortcut in your browser's extension settings (<code>chrome://extensions/shortcuts</code>).</p>\n                        </div>\n                    </div>\n                  \n                </div>\n                \n                <!-- Settings Panel -->\n                <div id=\"settings-panel\" class=\"tab-panel\">\n                    <div class=\"settings-intro\">Explore the different settings available to customize your scraping experience.</div>\n                    \n                    <!-- Setting Sub-Tabs -->\n                    <div class=\"settings-subtabs\">\n                        <button class=\"subtab-button active\" data-subtarget=\"autosave-panel\">Auto-Save</button>\n                        <button class=\"subtab-button\" data-subtarget=\"autodownload-panel\">Auto-Download</button>\n                        <button class=\"subtab-button\" data-subtarget=\"email-panel\">Email Notifications</button>\n                        <button class=\"subtab-button\" data-subtarget=\"telegram-panel\">Telegram</button>\n                        <button class=\"subtab-button\" data-subtarget=\"custom-export-panel\">Custom Export</button>\n                        <button class=\"subtab-button\" data-subtarget=\"google-sync-ultra-panel\">Google Sync & Cloud</button>\n                    </div>\n                    \n                    <!-- Setting Sub-Panels -->\n                    <div class=\"setting-subpanels\">\n                        <!-- Auto-Save Panel -->\n                        <div id=\"autosave-panel\" class=\"setting-subpanel active\">\n                            <div class=\"setting-explanation\">\n                                <h3><i class=\"fa-solid fa-floppy-disk\"></i> Auto-Save Leads</h3>\n                                <p>Enable this setting to automatically save the scraped leads as a CSV file periodically during a long scraping job. You can choose how often it saves (e.g., every 100 leads).</p>\n                                <p><strong>Use Case:</strong> Prevents data loss if the browser crashes or the scraping is interrupted unexpectedly.</p>\n                                \n                                <h3 style=\"margin-top: 20px;\"><i class=\"fa-solid fa-file-signature\"></i> Custom Filename</h3>\n                                <p>Set a custom base filename for your exported files. This makes it easier to organize and identify your scraped data.</p>\n                                <p><strong>Naming Patterns:</strong></p>\n                                <ul>\n                                    <li><strong>Auto-saved files:</strong> <code>[base_filename]_autosave_[milestone].csv</code></li>\n                                    <li><strong>Completion files:</strong> <code>[base_filename]_autosave_complete.csv</code></li>\n                                    <li><strong>Manual exports:</strong> <code>bolts_gmap_data.[format]</code></li>\n                                </ul>\n                                <p>If no custom filename is provided, the system will use the first keyword or a timestamp instead.</p>\n                            </div>\n                        </div>\n                        \n                        <!-- Auto-Download Panel -->\n                        <div id=\"autodownload-panel\" class=\"setting-subpanel\">\n                            <div class=\"setting-explanation\">\n                                <h3><i class=\"fa-solid fa-download\"></i> Auto-Download on Completion</h3>\n                                <p>Enable this setting to automatically download the complete set of scraped leads as a CSV file as soon as the entire scraping process finishes successfully.</p>\n                                <p><strong>Use Case:</strong> Conveniently saves the final results without needing to click the download button manually.</p>\n                            </div>\n                        </div>\n                        \n                        <!-- Email Notifications Panel -->\n                        <div id=\"email-panel\" class=\"setting-subpanel\">\n                            <div class=\"setting-explanation\">\n                                <h3><i class=\"fa-solid fa-envelope\"></i> Email Notification Setup</h3>\n                                <p>\n                                    Enable email notifications to receive a summary report when your scraping jobs complete.\n                                </p>\n                                <p>\n                                    <strong>Configuration:</strong>\n                                </p>\n                                <ul>\n                                    <li><strong>Recipient Email:</strong> Where notification emails will be sent</li>\n                                </ul>\n                            </div>\n                        </div>\n                        \n                        <!-- Telegram Panel -->\n                        <div id=\"telegram-panel\" class=\"setting-subpanel\">\n                            <div class=\"setting-explanation\">\n                                <h3><i class=\"fa-brands fa-telegram\"></i> Telegram Integration</h3>\n                                <p>Connect your Telegram account to receive instant notifications and result files when scraping completes. You can also control basic functions remotely.</p>\n                                <p><strong>Features:</strong></p>\n                                <dl class=\"features-list\">\n                                    <dt><i class=\"fa-solid fa-bell\"></i> Scraping Notifications</dt>\n                                    <dd>Get instant notifications when scraping jobs complete.</dd>\n\n                                    <dt><i class=\"fa-solid fa-file-csv\"></i> CSV File Delivery</dt>\n                                    <dd>Automatically receive your results as a CSV file in Telegram (optional - can be disabled in settings).</dd>\n\n                                    <dt><i class=\"fa-solid fa-database\"></i> Large File Handling</dt>\n                                    <dd>Files over 50MB are automatically split into smaller parts.</dd>\n\n                                    <dt><i class=\"fa-solid fa-terminal\"></i> Remote Commands</dt>\n                                    <dd>\n                                        <ul class=\"command-list\">\n                                            <li><code>/status</code> - Get current status.</li>\n                                            <li><code>/save</code> - Export current data.</li>\n                                            <li><code>/scrape keywords</code> - Start scraping keywords.</li>\n                                            <li><code>/stop</code> - Stop the current scrape.</li>\n                                            <li><code>/clear</code> - Clear keywords and results.</li>\n                                            <li><code>/bulkscrape</code> - Upload a CSV/TXT file with keywords.</li>\n                                        </ul>\n                                        <p class=\"command-note\">Note: Add <code>\"Instance Name\"</code> after the command (e.g., <code>/status \"My Laptop\"</code>) only if you have multiple scrapers connected and want to target a specific one.</p>\n                                    </dd>\n\n                                    <dt><i class=\"fa-solid fa-cubes\"></i> Multi-Instance Support</dt>\n                                    <dd>If you connect multiple scrapers to your Telegram, specify an \"Instance Name\" in commands to target a specific one (e.g., <code>/save \"Work Scraper\"</code>). Omit the name to command the most recently active scraper or if only one is connected.</dd>\n\n                                    <dt><i class=\"fa-solid fa-file-csv\"></i> Bulk Scraping with Files</dt>\n                                    <dd>\n                                        Use <code>/bulkscrape</code> command with an attached CSV or TXT file to start bulk scraping. The file should contain keywords in one of these formats:\n                                        <ul style=\"margin-top: 5px; margin-bottom: 5px;\">\n                                            <li><strong>Format 1:</strong> One keyword per line</li>\n                                            <li><strong>Format 2:</strong> Comma-separated keywords on a single line</li>\n                                        </ul>\n                                        Simply attach your file when sending the command or reply to the command with your file. Like other commands, you can target a specific instance with <code>/bulkscrape \"Instance Name\"</code> if you have multiple scrapers connected.\n                                    </dd>\n                                </dl>\n\n                                <div class=\"important-notes\">\n                                    <h4><i class=\"fa-solid fa-triangle-exclamation\"></i> Important Notes:</h4>\n                                    <ul>\n                                        <li>The extension tab <strong>must be open</strong> in your browser for it to respond to commands.</li>\n                                        <li>Using <code>/scrape</code> via Telegram will fail if data already exists; use <code>/clear</code> first in that case.</li>\n                                    </ul>\n                                </div>\n                            </div>\n                        </div>\n                        \n                        <!-- Custom Export Panel -->\n                        <div id=\"custom-export-panel\" class=\"setting-subpanel\">\n                            <div class=\"setting-explanation\">\n                                <h3><i class=\"fa-solid fa-file-export\"></i> Custom Export</h3>\n                                <p>Customize which fields are included in your exported files. This premium feature allows you to tailor your exports to your specific needs.</p>\n                                <p><strong>Features:</strong></p>\n                                <dl class=\"features-list\">\n                                    <dt><i class=\"fa-solid fa-filter\"></i> Field Selection</dt>\n                                    <dd>Choose exactly which fields to include in your exports (e.g., include only business names, phones, and emails).</dd>\n                                    \n                                    <dt><i class=\"fa-solid fa-file-csv\"></i> Multiple Export Formats</dt>\n                                    <dd>Export your customized data as CSV or Excel files.</dd>\n                                    \n                                    <dt><i class=\"fa-solid fa-save\"></i> Export Profiles</dt>\n                                    <dd>Your field selections are saved between sessions for consistent exports.</dd>\n                                    \n                                    <dt><i class=\"fa-solid fa-database\"></i> Data Organization</dt>\n                                    <dd>Reorganize your data exports for direct import into your CRM or marketing tools.</dd>\n                                </dl>\n                                \n                                <p><strong>How to Use:</strong></p>\n                                <ol>\n                                    <li>Go to Settings → Custom Export tab</li>\n                                    <li>Check or uncheck fields you want to include/exclude</li>\n                                    <li>Select your preferred format (CSV or Excel)</li>\n                                    <li>Click \"Export Selected Fields\" to generate your custom file</li>\n                                </ol>\n                                <h3 style=\"margin-top: 20px;\"><i class=\"fa-solid fa-toggle-on\"></i> Filter Toggles in Custom Export</h3>\n                                <ul>\n                                    <li><strong>Only no website:</strong> Exports only leads with empty/no valid website.</li>\n                                    <li><strong>Only not claimed:</strong> Exports only leads where Google Business Profile appears unclaimed.</li>\n                                    <li><strong>Both enabled:</strong> Exports only leads matching both conditions.</li>\n                                </ul>\n                                <p>These filters apply only to the <strong>Custom Export</strong> action and do not change normal CSV/Excel export buttons.</p>\n                            </div>\n                        </div>\n\n                        <div id=\"google-sync-ultra-panel\" class=\"setting-subpanel\">\n                            <div class=\"setting-explanation\">\n                                <h3><i class=\"fa-solid fa-table\"></i> Google Sheets Export</h3>\n                                <p>Use the Sheets buttons to create/open spreadsheets from current or history data.</p>\n                                <ul>\n                                    <li><strong>Live table Sheets button:</strong> Exports current IndexedDB leads to a Google Sheet.</li>\n                                    <li><strong>History row Sheets button:</strong> Opens existing sheet for that session or creates one.</li>\n                                    <li><strong>Session modal Sheets button:</strong> Exports just that selected history session.</li>\n                                </ul>\n                                <p><strong>Important:</strong> Sheets opening/export is disabled while scraping is active to avoid mixed-session actions.</p>\n\n                                <h3 style=\"margin-top: 20px;\"><i class=\"fa-solid fa-rotate\"></i> Auto-Sync to Google Sheets</h3>\n                                <p>When enabled, auto-sync creates a new sheet after scraping <strong>finishes or stops</strong>, then uploads leads in batches with retry/backoff.</p>\n                                <ul>\n                                    <li><strong>Why batches:</strong> Helps avoid quota spikes and timeout errors.</li>\n                                    <li><strong>Session linking:</strong> Created sheet URL is stored in history for that session.</li>\n                                </ul>\n                                <h3 style=\"margin-top: 20px;\"><i class=\"fa-solid fa-cloud-arrow-up\"></i> Cloud Sync (Google Drive)</h3>\n                                <p>Cloud Sync automatically saves your completed scraping sessions securely to your Google Drive.</p>\n                                <ul>\n                                    <li><strong>Seamless Sync:</strong> Your history is securely backed up and accessible across your devices.</li>\n                                    <li><strong>Status Badges:</strong> Easily see what's synced (✅) and what's available only in the cloud (☁️).</li>\n                                    <li><strong>Manual Upload:</strong> Use the blue <strong>Sync</strong> button on any local history item to back it up instantly.</li>\n                                </ul>\n\n                                <h3 style=\"margin-top: 20px;\"><i class=\"fa-solid fa-wand-magic-sparkles\"></i> Ultra Mode (PRO)</h3>\n                                <p>Ultra Mode is our advanced deep scraper designed to find up to <strong>3x more leads</strong> by thoroughly scanning the selected area.</p>\n                                <ul>\n                                    <li><strong>Input format:</strong> Works best with <code>service in location</code> (e.g., <code>roofing in 78701</code> or <code>roofing in Berlin</code>).</li>\n                                    <li><strong>Maximum Coverage:</strong> It takes a bit longer, but digs much deeper to uncover hidden businesses that standard searches miss.</li>\n                                </ul>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n                \n                <!-- License Panel -->\n                <div id=\"license-panel\" class=\"tab-panel\">\n                    <div class=\"setting-explanation\">\n                        <h3><i class=\"fa-solid fa-key\"></i> Free Version</h3>\n                        <p>The free version allows you to test the extension with the following limitations:</p>\n                        <ul>\n                            <li>Limited to 500 leads per day</li>\n                            <li>Premium content (emails, social media links, KGMID, Google Knowledge URL) displays as \"Premium\" placeholders</li>\n                            <li>You will be prompted to activate a license if you attempt to go beyond these limits</li>\n                        </ul>\n                    </div>\n                    <div class=\"setting-explanation\">\n                        <h3><i class=\"fa-solid fa-star\"></i> Licensed Version</h3>\n                        <p>The licensed version unlocks full functionality:</p>\n                        <ul>\n                             <li>Bulk Scraping: Scrape multiple keywords with comma separation</li>\n                             <li>Email & Contact Info: Access to emails and social media profiles</li>\n                             <li>Complete Data: KGMID and Google Knowledge Graph data</li>\n                             <li>Unlimited leads per day</li>\n                             <li>Enhanced website scraping that crawls About/Contact pages for better email detection</li>\n                             <li>Automation: Email notifications and auto-save functionality</li>\n                             <li>Telegram Integration: Notifications and remote control</li>\n                             <li>Custom Export: Select specific fields to include, customize formats, and create export profiles for different use cases</li>\n                        </ul>\n                        <p>\n                            <i class=\"fa fa-info-circle\"></i> You can manage your license through the Account button.\n                        </p>\n                    </div>\n                     <div class=\"setting-explanation\">\n                        <h3><i class=\"fa-solid fa-question-circle\"></i> Activation & Deactivation</h3>\n                        <p><strong>Activation:</strong> Enter the license key received via email into the Account and click \"Activate Key\". The license will be linked to the current browser profile/device.</p>\n                        <p><strong>Deactivation:</strong> Use the \"Deactivate This Device\" button in the Account. This frees up the license to be used on another device. Deactivations may be limited per license period.</p>\n                    </div>\n                </div>\n\n                <!-- Compatibility Panel -->\n                <div id=\"compatibility-panel\" class=\"tab-panel\">\n                    <div class=\"setting-explanation\">\n                        <h3><i class=\"fa-solid fa-check-double\"></i> Browser Compatibility</h3>\n                        <p>This extension is designed for and tested on the following Chromium-based browsers:</p>\n                        <ul style=\"list-style-type: none; padding-left: 0;\">\n                            <li style=\"margin-bottom: 10px;\">\n                                <i class=\"fa-brands fa-chrome\" style=\"width: 20px; text-align: center; vertical-align: middle; margin-right: 8px; color: #4285F4;\"></i>\n                                <strong>Google Chrome</strong> (Recommended)\n                            </li>\n                            <li style=\"margin-bottom: 10px;\">\n                                <i class=\"fa-brands fa-edge\" style=\"width: 20px; text-align: center; vertical-align: middle; margin-right: 8px; color: #0078D7;\"></i>\n                                <strong>Microsoft Edge</strong> (Chromium version)\n                            </li>\n                            <li style=\"margin-bottom: 10px;\">\n                                <i class=\"fa-solid fa-shield-alt\" style=\"width: 20px; text-align: center; vertical-align: middle; margin-right: 8px; color: #FB542B;\"></i>\n                                <strong>Brave Browser</strong>\n                            </li>\n                        </ul>\n                        <p>It may work on other Chromium-based browsers, but compatibility is not guaranteed.</p>\n                        <p><strong>Note:</strong> It will <strong>not</strong> work on browsers like Firefox or Safari as they use different extension architectures.</p>\n                    </div>\n                </div>\n            </div>\n        </div>\n    ";
  document.body.appendChild(_0x496fa8);
  const _0x214dad = _0x496fa8.querySelector(".modal-close");
  const _0x4aff25 = _0x496fa8.querySelectorAll(".tab-button");
  const _0x1a4455 = _0x496fa8.querySelectorAll(".tab-panel");
  if (_0x2e7200) {
    _0x2e7200.addEventListener("click", () => {
      _0x496fa8.classList.add("show");
      _0x4aff25.forEach(_0x3be98c => _0x3be98c.classList.remove("active"));
      _0x1a4455.forEach(_0x5f5bb3 => _0x5f5bb3.classList.remove("active"));
      _0x496fa8.querySelector(".tab-button[data-target=\"usage-panel\"]").classList.add("active");
      _0x496fa8.querySelector("#usage-panel").classList.add("active");
      _0x496fa8.querySelector("#license-panel").classList.remove("active");
    });
  }
  if (_0x214dad) {
    _0x214dad.addEventListener("click", () => {
      _0x496fa8.classList.remove("show");
    });
  }
  _0x4aff25.forEach(_0x1d1345 => {
    _0x1d1345.addEventListener("click", () => {
      const _0x4ca15f = _0x1d1345.getAttribute("data-target");
      _0x4aff25.forEach(_0x298690 => _0x298690.classList.remove("active"));
      _0x1d1345.classList.add("active");
      _0x1a4455.forEach(_0x438ba8 => {
        if (_0x438ba8.id === _0x4ca15f) {
          _0x438ba8.classList.add("active");
        } else {
          _0x438ba8.classList.remove("active");
        }
      });
    });
  });
  _0x496fa8.addEventListener("click", _0x588c41 => {
    if (_0x588c41.target === _0x496fa8) {
      _0x496fa8.classList.remove("show");
    }
  });
  window.addEventListener("keydown", _0x502a29 => {
    if (_0x502a29.key === "Escape") {
      if (_0x4d9080 && _0x4d9080.classList.contains("show")) {
        _0x4d9080.classList.remove("show");
      }
      if (_0x496fa8.classList.contains("show")) {
        _0x496fa8.classList.remove("show");
      }
      if (_0xd05828 && _0xd05828.classList.contains("show")) {
        _0xd05828.classList.remove("show");
      }
      if (_0x2d22c8 && _0x2d22c8.classList.contains("show")) {
        _0x2d22c8.classList.remove("show");
      }
      const _0x3e2a72 = document.getElementById("confirm-modal");
      if (_0x3e2a72 && _0x3e2a72.classList.contains("show")) {
        _0x3e2a72.classList.remove("show");
      }
      const _0x2f5847 = document.getElementById("video-modal");
      if (_0x2f5847 && _0x2f5847.classList.contains("show")) {
        _0x2f5847.classList.remove("show");
        const _0x36b229 = document.getElementById("tutorial-video");
        if (_0x36b229 && _0x36b229.contentWindow) {
          _0x36b229.contentWindow.postMessage("{\"event\":\"command\",\"func\":\"pauseVideo\",\"args\":\"\"}", "*");
        }
      }
      if (_0x2bf3a2 && _0x2bf3a2.classList.contains("show")) {
        _0x2bf3a2.classList.remove("show");
      }
      const _0x1d8e59 = document.getElementById("credit-purchase-modal");
      if (_0x1d8e59 && _0x1d8e59.classList.contains("show")) {
        _0x1d8e59.classList.remove("show");
      }
    }
  });
  const _0xc1a1db = document.getElementById("settings-btn");
  const _0x2d22c8 = document.createElement("div");
  _0x2d22c8.id = "settings-modal";
  _0x2d22c8.className = "custom-modal";
  _0x2d22c8.innerHTML = "\n        <div class=\"modal-content\">\n            <span class=\"modal-close\">&times;</span>\n            <h2><i class=\"fa-solid fa-gear\"></i> Settings</h2>\n            \n            <!-- Tab Buttons -->\n            <div class=\"modal-tabs\">\n                <button class=\"tab-button active\" data-target=\"general-settings-panel\">General</button>\n                <button class=\"tab-button\" data-target=\"auto-actions-panel\">Auto Actions</button>\n                <button class=\"tab-button\" data-target=\"email-notifications-panel\">Email Notifications</button>\n                <button class=\"tab-button\" data-target=\"category-filter-panel\">Category Filter</button>\n                <button class=\"tab-button\" data-target=\"telegram-panel\">Telegram Integration</button>\n                <button class=\"tab-button\" data-target=\"captcha-solver-panel\">Captcha Solver</button>\n                <button class=\"tab-button\" data-target=\"custom-export-panel\">Custom Export</button>\n                <button class=\"tab-button\" data-target=\"google-sheets-panel\">Google Sync</button>\n            </div>\n            \n            <div class=\"modal-body\">\n                <!-- Added General Settings Panel -->\n                <div id=\"general-settings-panel\" class=\"tab-panel active\">\n                    <div class=\"settings-intro\">General extension settings.</div>\n                    \n                    <div class=\"setting-item\">\n                        <h3><i class=\"fa-solid fa-signature\"></i> Scraper Name</h3>\n                        <div class=\"setting-description\">\n                            Give this scraper instance a unique name (optional). This name will be used in email and Telegram notifications, helping you differentiate if you connect multiple scraper instances to one account.\n                        </div>\n                        <div class=\"feedback-field\" style=\"margin-bottom: 0;\">\n                            <label for=\"scraper-name-input\">Scraper Name:</label>\n                            <input type=\"text\" id=\"scraper-name-input\" placeholder=\"e.g., My Main Scraper\">\n                        </div>\n                    </div>\n\n                    <div class=\"setting-item\">\n                        <h3><i class=\"fa-solid fa-keyboard\"></i> Ctrl+B Shortcut</h3>\n                        <div class=\"setting-description\">\n                            When disabled, pressing Ctrl+B / Command+B will not open the extension.\n                        </div>\n                        <div class=\"setting-controls\">\n                            <label class=\"switch\">\n                                <input type=\"checkbox\" id=\"ctrl-b-shortcut-toggle\">\n                                <span class=\"slider round\"></span>\n                            </label>\n                        </div>\n                        <div class=\"setting-help-text\" style=\"margin-top: 8px; font-size: 12px; color: #aaa;\">\n                            You can also customize shortcuts in <code>chrome://extensions/shortcuts</code>.\n                        </div>\n                    </div>\n                </div>\n\n                <!-- Auto Actions Panel -->\n                <div id=\"auto-actions-panel\" class=\"tab-panel\">\n                    <div class=\"settings-intro\">Configure automatic actions for your scraping tasks.</div>\n                    \n                    <div class=\"setting-item\">\n                        <h3>Auto-Save Leads</h3>\n                        <div class=\"setting-description\">\n                            Automatically download the scraped leads as a CSV file periodically.\n                        </div>\n                        <div class=\"setting-controls\">\n                            <label class=\"switch\">\n                                <input type=\"checkbox\" id=\"auto-save-toggle\">\n                                <span class=\"slider round\"></span>\n                            </label>\n                            <div id=\"auto-save-options\" class=\"setting-sub-options\" style=\"display: none;\">\n                                <label for=\"auto-save-interval\">Save every:</label>\n                                <select id=\"auto-save-interval\">\n                                    <option value=\"50\">50 leads</option>\n                                    <option value=\"100\">100 leads</option>\n                                    <option value=\"250\">250 leads</option>\n                                    <option value=\"500\">500 leads</option>\n                                    <option value=\"1000\">1000 leads</option>\n                                    <option value=\"custom\">Custom...</option>\n                                </select>\n                                <!-- Modified Custom Input Field Container -->\n                                <div id=\"custom-interval-input-container\" style=\"display: none; margin-left: 10px; align-items: center;\"> \n                                    <!-- Apply similar structure/styling as other inputs -->\n                                    <div class=\"feedback-field\" style=\"margin: 0; padding: 0;\">\n                                         <!-- Removed inline width style, let CSS handle it -->\n                                         <input type=\"number\" id=\"custom-auto-save-interval\" min=\"10\" placeholder=\"e.g., 150\">\n                                    </div>\n                                    <span style=\"margin-left: 5px;\">leads</span> \n                                </div>\n                            </div>\n                        </div>\n                    </div>\n\n                    <div class=\"setting-item\">\n                        <h3>Custom Filename</h3>\n                        <div class=\"setting-description\">\n                            Set a custom base filename for auto-saved and exported files. If not provided, the first keyword or timestamp will be used.\n                        </div>\n                        <div class=\"feedback-field\" style=\"margin-bottom: 0;\">\n                            <label for=\"custom-filename-input\">Base filename:</label>\n                            <input type=\"text\" id=\"custom-filename-input\" placeholder=\"e.g., my_leads\">\n                        </div>\n                        <div class=\"setting-help-text\" style=\"margin-top: 8px; font-size: 12px; color: #aaa;\">\n                            <p>Auto-saved files: <code>[base_filename]_autosave_[milestone].csv</code></p>\n                            <p>Manual exports: <code>bolts_gmap_data.[format]</code></p>\n                        </div>\n                    </div>\n\n                    <div class=\"setting-item\">\n                        <h3>Auto-Download on Completion</h3>\n                        <div class=\"setting-description\">\n                            Automatically download the complete results as a CSV file when scraping finishes.\n                        </div>\n                        <div class=\"setting-controls\">\n                             <label class=\"switch\">\n                                <input type=\"checkbox\" id=\"auto-download-complete-toggle\">\n                                <span class=\"slider round\"></span>\n                            </label>\n                        </div>\n                    </div>\n                </div>\n                \n                <!-- Email Notifications Panel -->\n                <div id=\"email-notifications-panel\" class=\"tab-panel\">\n                    <div class=\"settings-intro\">Configure email notifications for completed scraping jobs.</div>\n                    \n                    <!-- This container will be filled by createSettingsUI -->\n                    <div id=\"email-settings-container\"></div>\n                </div>\n\n                <!-- Category Filter Panel -->\n                <div id=\"category-filter-panel\" class=\"tab-panel\">\n                    <div class=\"settings-intro\">Configure strict category matching for scraping.</div>\n                    \n                    <div class=\"setting-item\">\n                        <h3>Exact Category Only</h3>\n                        <div class=\"setting-description\">\n                            When enabled, only businesses with the exact specified category will be saved.\n                        </div>\n                        <div class=\"setting-controls\">\n                            <label class=\"switch\">\n                                <input type=\"checkbox\" id=\"exact-category-match-toggle\">\n                                <span class=\"slider round\"></span>\n                            </label>\n                        </div>\n                    </div>\n                    \n                    <div id=\"exact-category-input-container\" class=\"setting-item\" style=\"display: none;\">\n                        <h3>Target Category</h3>\n                        <div class=\"setting-description\">\n                            Enter the exact category name to match (e.g., \"Fence Contractor\").\n                        </div>\n                        <div class=\"feedback-field\" style=\"margin-bottom: 0;\">\n                            <label for=\"exact-category-text-input\">Category Name:</label>\n                            <input type=\"text\" id=\"exact-category-text-input\" placeholder=\"e.g., Fence Contractor\">\n                        </div>\n                    </div>\n                </div>\n\n                <!-- Added Captcha Solver Panel -->\n                <div id=\"captcha-solver-panel\" class=\"tab-panel\">\n                    <div class=\"settings-intro\">Configure how the scraper handles Google CAPTCHAs.</div>\n                    \n                    <div class=\"setting-item\">\n                        <h3><i class=\"fa-solid fa-robot\"></i> Captcha Solver <a href=\"#\" id=\"captcha-help-link\" title=\"How to set up CAPTCHA auto-solve\" style=\"margin-left: 8px; color: var(--primary-color); font-size: 12px; text-decoration: none; font-weight: 400;\"><i class=\"fa-solid fa-circle-question\"></i> How to Setup</a></h3>\n                        <div class=\"setting-description\">\n                            Choose between manual solving (files open in new tab) or automatic solving via 3rd party APIs.\n                        </div>\n                        \n                        <div class=\"feedback-field\">\n                            <label for=\"captcha-provider-select\">Provider:</label>\n                            <select id=\"captcha-provider-select\">\n                                <option value=\"manual\">Manual (Smart Pause)</option>\n                                <option value=\"2captcha\">2Captcha (API)</option>\n                                <option value=\"solvecaptcha\">SolveCaptcha (API)</option>\n                            </select>\n                        </div>\n                        \n                        <div id=\"captcha-api-key-container\" style=\"display: none; margin-top: 15px;\">\n                            <div class=\"feedback-field\">\n                                <label for=\"captcha-api-key-input\">API Key:</label>\n                                <div style=\"display: flex; gap: 10px;\">\n                                    <input type=\"password\" id=\"captcha-api-key-input\" placeholder=\"Enter your API Key\" style=\"flex: 1;\">\n                                    <button id=\"check-captcha-balance-btn\" class=\"settings-button secondary\" style=\"padding: 8px 12px; font-size: 13px;\">\n                                        Check Balance\n                                    </button>\n                                </div>\n                            </div>\n                            <div class=\"setting-help-text\" style=\"display: flex; justify-content: space-between; align-items: center;\">\n                                <span id=\"captcha-balance-display\" style=\"font-weight: bold; color: #4CAF50;\"></span>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n                \n                <!-- CAPTCHA Help Modal -->\n                <div id=\"captcha-help-modal\" class=\"custom-modal\">\n                    <div class=\"modal-content\" style=\"max-width: 850px;\">\n                        <span class=\"modal-close\" id=\"captcha-help-close\">&times;</span>\n                        <h2><i class=\"fa-solid fa-circle-question\"></i> How to Setup Auto-Solve</h2>\n                        <div class=\"modal-body\" style=\"font-size: 13px; line-height: 1.5; padding: 15px 25px;\">\n                            \n                            <div style=\"display: grid; grid-template-columns: 1fr 1fr; gap: 25px;\">\n                                <!-- Left Column -->\n                                <div>\n                                    <div style=\"background: rgba(255,193,7,0.1); border: 1px solid rgba(255,193,7,0.3); border-radius: 8px; padding: 10px; margin-bottom: 12px;\">\n                                        <strong style=\"color: #ffc107; font-size: 14px;\">💡 Why use auto-solve?</strong><br>\n                                        <span style=\"color: var(--secondary-text);\">When scraping, Google may show CAPTCHAs. Auto-solve handles them automatically so you don't have to.</span>\n                                    </div>\n                                    \n                                    <h4 style=\"margin-bottom: 6px; margin-top: 0; color: var(--primary-color); font-size: 15px;\">Step 1: Choose a Provider</h4>\n                                    <p style=\"margin-bottom: 4px; color: var(--secondary-text);\">\n                                        We support 2 services:\n                                    </p>\n                                    <ul style=\"margin-bottom: 12px; padding-left: 18px; color: var(--text-color); margin-top: 0;\">\n                                        <li style=\"margin-bottom: 4px;\"><strong>2Captcha</strong> - <a href=\"https://2captcha.com\" target=\"_blank\" style=\"color: var(--primary-color);\">2captcha.com</a></li>\n                                        <li><strong>SolveCaptcha</strong> - <a href=\"https://solvecaptcha.com\" target=\"_blank\" style=\"color: var(--primary-color);\">solvecaptcha.com</a></li>\n                                    </ul>\n                                    \n                                    <div style=\"background: rgba(46,204,113,0.1); border: 1px solid rgba(46,204,113,0.3); border-radius: 8px; padding: 10px;\">\n                                        <strong style=\"color: #2ecc71; font-size: 14px;\">💰 Super Cheap!</strong><br>\n                                        <span style=\"color: var(--secondary-text);\">\n                                            <strong>SolveCaptcha:</strong> $0.5-$1 / 1000<br>\n                                            <strong>2Captcha:</strong> $2-$3 / 1000<br>\n                                        </span>\n                                    </div>\n                                </div>\n\n                                <!-- Right Column -->\n                                <div>\n                                    <h4 style=\"margin-bottom: 6px; margin-top: 0; color: var(--primary-color); font-size: 15px;\">Step 2: Get Your API Key</h4>\n                                    <ol style=\"margin-bottom: 12px; padding-left: 18px; color: var(--text-color); margin-top: 0;\">\n                                        <li style=\"margin-bottom: 4px;\">Go to your chosen provider's website</li>\n                                        <li style=\"margin-bottom: 4px;\">Create an account (or log in)</li>\n                                        <li style=\"margin-bottom: 4px;\">Add funds ($3 minimum is plenty)</li>\n                                        <li style=\"margin-bottom: 4px;\">Copy your API Key from the dashboard</li>\n                                    </ol>\n                                    \n                                    <h4 style=\"margin-bottom: 6px; color: var(--primary-color); font-size: 15px;\">Step 3: Add to Bolt Scraper</h4>\n                                    <ol style=\"margin-bottom: 0; padding-left: 18px; color: var(--text-color); margin-top: 0;\">\n                                        <li style=\"margin-bottom: 4px;\">Select provider from dropdown</li>\n                                        <li style=\"margin-bottom: 4px;\">Paste API key in the input</li>\n                                        <li style=\"margin-bottom: 4px;\">Click \"Check Balance\" to verify</li>\n                                        <li style=\"margin-bottom: 4px;\">Click \"Save Settings\"</li>\n                                    </ol>\n                                </div>\n                            </div>\n                            \n                            <div style=\"text-align: center; margin-top: 15px; padding-top: 10px; border-top: 1px solid var(--border-color);\">\n                                <button id=\"captcha-help-got-it\" class=\"settings-button\" style=\"padding: 8px 30px;\">Got it!</button>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n                \n                <!-- Updated Telegram Panel -->\n                <div id=\"telegram-panel\" class=\"tab-panel\">\n                     <div class=\"settings-intro\">Connect your Telegram account to receive notifications and your results when scraping jobs complete.</div>\n                     \n                     <div class=\"setting-item\">\n                         <h3>Connect to Telegram Bot</h3>\n                         <div class=\"setting-description\">\n                            Click the button below to open Telegram and start a chat with the BoltScraper bot. This will link your account for real-time notifications.\n                         </div>\n                         <div class=\"setting-controls\" style=\"justify-content: center;\">\n                             <button id=\"connect-telegram-btn\" class=\"settings-button primary\">\n                                 <i class=\"fa-brands fa-telegram\"></i> Connect Telegram\n                             </button>\n                         </div>\n                         <div id=\"telegram-connect-status\" class=\"feedback-status\" style=\"text-align: center; margin-top: 15px;\"></div>\n                         <div id=\"telegram-account-info\" class=\"connected-account-info\" style=\"text-align: center; margin-top: 10px; font-weight: bold; display: none;\">\n                             <i class=\"fa-solid fa-user\"></i> <span id=\"telegram-username-display\"></span>\n                         </div>\n                     </div>\n\n                     <div class=\"setting-item\">\n                         <h3>Telegram Notification Settings</h3>\n                         <div class=\"setting-description\">\n                             Configure what content is sent to your Telegram when scraping completes.\n                         </div>\n                         \n                         <div class=\"setting-option-row\">\n                             <div class=\"setting-option-label\">Send CSV File Automatically:</div>\n                             <div class=\"setting-controls\">\n                                 <label class=\"switch\">\n                                     <input type=\"checkbox\" id=\"telegram-send-csv-toggle\" checked>\n                                     <span class=\"slider round\"></span>\n                                 </label>\n                             </div>\n                         </div>\n                         <div class=\"setting-help-text\">\n                             When enabled, CSV files containing scraped data will be automatically sent to your Telegram when scraping completes. Disable if you only want notification messages without files.\n                         </div>\n                     </div>\n\n                     <div class=\"setting-item telegram-features-section\">\n                        <h3><i class=\"fa-solid fa-star\"></i> Active Features</h3>\n                        <dl class=\"features-list\">\n                            <dt><i class=\"fa-solid fa-bell\"></i> Scraping Notifications</dt>\n                            <dd>Get instant notifications when scraping jobs complete.</dd>\n\n                            <dt><i class=\"fa-solid fa-file-csv\"></i> CSV File Delivery</dt>\n                            <dd>Automatically receive your results as a CSV file in Telegram (optional - can be disabled in settings).</dd>\n\n                            <dt><i class=\"fa-solid fa-database\"></i> Large File Handling</dt>\n                            <dd>Files over 50MB are automatically split into smaller parts.</dd>\n\n                            <dt><i class=\"fa-solid fa-terminal\"></i> Remote Commands</dt>\n                            <dd>\n                                <ul class=\"command-list\">\n                                    <li><code>/status</code> - Get current status.</li>\n                                    <li><code>/save</code> - Export current data.</li>\n                                    <li><code>/scrape keywords</code> - Start scraping keywords.</li>\n                                    <li><code>/stop</code> - Stop the current scrape.</li>\n                                    <li><code>/clear</code> - Clear keywords and results.</li>\n                                    <li><code>/bulkscrape</code> - Upload a CSV/TXT file with keywords.</li>\n                                </ul>\n                                <p class=\"command-note\">Note: Add <code>\"Instance Name\"</code> after the command (e.g., <code>/status \"My Laptop\"</code>) only if you have multiple scrapers connected and want to target a specific one.</p>\n                            </dd>\n\n                            <dt><i class=\"fa-solid fa-cubes\"></i> Multi-Instance Support</dt>\n                            <dd>If you connect multiple scrapers to your Telegram, specify an \"Instance Name\" in commands to target a specific one (e.g., <code>/save \"Work Scraper\"</code>). Omit the name to command the most recently active scraper or if only one is connected.</dd>\n\n                            <dt><i class=\"fa-solid fa-file-csv\"></i> Bulk Scraping with Files</dt>\n                            <dd>\n                                Use <code>/bulkscrape</code> command with an attached CSV or TXT file to start bulk scraping. The file should contain keywords in one of these formats:\n                                <ul style=\"margin-top: 5px; margin-bottom: 5px;\">\n                                    <li><strong>Format 1:</strong> One keyword per line</li>\n                                    <li><strong>Format 2:</strong> Comma-separated keywords on a single line</li>\n                                </ul>\n                                Simply attach your file when sending the command or reply to the command with your file. Like other commands, you can target a specific instance with <code>/bulkscrape \"Instance Name\"</code> if you have multiple scrapers connected.\n                            </dd>\n                        </dl>\n\n                        <div class=\"important-notes\">\n                            <h4><i class=\"fa-solid fa-triangle-exclamation\"></i> Important Notes:</h4>\n                            <ul>\n                                <li>The extension tab <strong>must be open</strong> in your browser for it to respond to commands.</li>\n                                <li>Using <code>/scrape</code> via Telegram will fail if data already exists; use <code>/clear</code> first in that case.</li>\n                            </ul>\n                        </div>\n                     </div>\n                 </div>\n                 \n                 <!-- Custom Export Panel -->\n                 <div id=\"custom-export-panel\" class=\"tab-panel\">\n                     <div class=\"settings-intro\">Select specific fields to include in your exports and generate custom files.</div>\n                     \n                     <!-- REMOVED: Free mode notification -->\n                     <!-- <div id=\"free-mode-export-notice\" class=\"important-notes\" style=\"margin-bottom: 20px; background-color: rgba(255, 152, 0, 0.1); border-left: 3px solid #FF9800;\">\n                         <h4><i class=\"fa-solid fa-triangle-exclamation\"></i> Free Mode Restrictions</h4>\n                         <p>In free mode, the following fields are restricted and will not be included in exports regardless of selection:</p>\n                         <ul style=\"margin-left: 5px;\">\n                             <li>Email addresses (Email 1, Email 2)</li>\n                             <li>Social media links (Facebook, Instagram, LinkedIn, YouTube, TikTok, Twitter, Yelp)</li> \n                             <li>KGMID and Knowledge Graph URL</li>\n                         </ul>\n                         <p>Activate a license to export these fields.</p>\n                     </div> -->\n                     \n                     <div class=\"setting-item\">\n                         <h3><i class=\"fa-solid fa-filter\"></i> Field Selection</h3>\n                         <div class=\"setting-description\">\n                             Choose which fields to include in your custom export files.\n                         </div>\n                         \n                         <div class=\"field-group\">\n                             <div class=\"checkbox-grid\">\n                                 <!-- Basic Info -->\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"keyword\" checked> Keyword\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"name\" checked> Business Name\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"fullAddress\" checked> Full Address\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"streetAddress\" checked> Street Address\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"city\" checked> City\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"zip\" checked> Zip\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"municipality\" checked> Municipality\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"state\" checked> State\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"country\" checked> Country\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"timezone\" checked> Timezone\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"phone\" checked> Phone\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"phoneStandardFormat\" checked> Phone Standard Format\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"website\" checked> Website\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"cleanWebsiteUrl\" checked> Clean Website URL\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"domain\" checked> Domain\n                                 </label>\n                                 \n                                 <!-- Website Scraping Fields (emails & socials) -->\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"email1\" checked> Email 1\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"email2\" checked> Email 2\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"facebook\" checked> Facebook\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"instagram\" checked> Instagram\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"linkedin\" checked> LinkedIn\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"youtube\" checked> YouTube\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"tiktok\" checked> TikTok\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"twitter\" checked> Twitter\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"yelp\" checked> Yelp\n                                 </label>\n                                 \n                                 <!-- Categories & Rating -->\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"firstCategory\" checked> Category\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"secondCategory\" checked> Second Category\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"claimedGoogleMyBusiness\" checked> Claimed\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"reviewsCount\" checked> Reviews Count\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"averageRating\" checked> Average Rating\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"businessStatus\" checked> Status (Open/Closed)\n                                 </label>\n                                 \n                                 <!-- Hours -->\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"hours\" checked> Hours\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"saturday\" checked> Saturday\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"sunday\" checked> Sunday\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"monday\" checked> Monday\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"tuesday\" checked> Tuesday\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"wednesday\" checked> Wednesday\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"thursday\" checked> Thursday\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"friday\" checked> Friday\n                                 </label>\n                                 \n                                 <!-- Website Metadata -->\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"favicon_url\" checked> Favicon URL\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"logo_url\" checked> Logo URL\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"facebook_pixel_id\" checked> Facebook Pixel ID\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"gtm_container_id\" checked> GTM Container ID\n                                 </label>\n                                 \n                                 <!-- Location & IDs -->\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"latitude\" checked> Latitude\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"longitude\" checked> Longitude\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"coordinates\" checked> Coordinates\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"placeId\" checked> Place ID\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"googleFeatureId\" checked> Google Feature ID\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"menuLink\" checked> Menu Link\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"gmbUrl\" checked> GMB URL\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"cid\" checked> CID\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"googleKnowledgeUrl\" checked> Google Knowledge URL\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"kgmid\" checked> KGMID\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"photosPageUrl\" checked> Photos Page URL\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"favicon\" checked> Favicon\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"reviewUrl\" checked> Review URL\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"utmSource\" checked> UTM Source\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"utmMedium\" checked> UTM Medium\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"utmCampaign\" checked> UTM Campaign\n                                 </label>\n                                 \n                                 <!-- Business Features -->\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"accessibility\" checked> Accessibility\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"serviceOptions\" checked> Service Options\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"crowd\" checked> Crowd\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"amenities\" checked> Amenities\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"fromTheBusiness\" checked> From The Business\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"payments\" checked> Payments\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"offerings\" checked> Offerings\n                                 </label>\n                                 \n                                 <!-- SEO & Calculated Metrics -->\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"searchRank\" checked> Search Rank\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"localSeoScore\" checked> Local SEO Score\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"profileCompleteness\" checked> Profile Completeness %\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"reviewScore\" checked> Review Score\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"reviewGap\" checked> Review Gap\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"ratingGap\" checked> Rating Gap\n                                 </label>\n                                 \n                                 <!-- Search Context & Formatting -->\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"searchKeyword\" checked> Search Keyword\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"searchCity\" checked> Search City\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"searchState\" checked> Search State\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"searchCountry\" checked> Search Country\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"searchResultType\" checked> Result Type\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"phoneUri\" checked> Phone URI\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"internationalPhone\" checked> International Phone\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"streetNumber\" checked> Street Number\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"countryCode\" checked> Country Code\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"language\" checked> Language\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"locale\" checked> Locale\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"googleMapsInternalId\" checked> Google Internal ID\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"businessTypeId\" checked> Business Type ID\n                                 </label>\n                                 \n                                 <!-- Instant Completeness Flags -->\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"hasWebsite\" checked> Has Website\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"hasPhone\" checked> Has Phone\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"hasHours\" checked> Has Hours\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"hasSummary\" checked> Has Summary\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"hasReviews\" checked> Has Reviews\n                                 </label>\n\n                                 <!-- Deep Mode Exclusive Fields -->\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"summary\" checked> Summary\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"todaysHours\" checked> Today's Hours\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"is24Hours\" checked> 24 Hours\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"allCategories\" checked> All Categories\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"accessibility\" checked> Accessibility\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"serviceOptions\" checked> Service Options\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"crowd\" checked> Crowd\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"amenities\" checked> Amenities\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"fromTheBusiness\" checked> From The Business\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"payments\" checked> Payments\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"offerings\" checked> Offerings\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"parking\" checked> Parking\n                                 </label>\n                                 <label class=\"checkbox-label\">\n                                     <input type=\"checkbox\" class=\"export-field\" data-field=\"hasServices\" checked> Has Services\n                                 </label>\n                             </div>\n                         </div>\n                         \n                         <div class=\"setting-option-row\" style=\"margin-top: 20px;\">\n                             <button id=\"select-all-fields\" class=\"settings-button\">Select All</button>\n                             <button id=\"deselect-all-fields\" class=\"settings-button\">Deselect All</button>\n                         </div>\n                     </div>\n                     \n                     <div class=\"setting-item\">\n                         <h3><i class=\"fa-solid fa-file-export\"></i> Export Options</h3>\n                         <div class=\"setting-description\">\n                             Export your data with only the selected fields.\n                         </div>\n\n                         <div class=\"setting-option-row\">\n                             <div class=\"setting-option-label\">Only no website:</div>\n                             <div class=\"setting-controls\">\n                                 <label class=\"switch\">\n                                     <input type=\"checkbox\" id=\"custom-export-filter-no-website\">\n                                     <span class=\"slider round\"></span>\n                                 </label>\n                             </div>\n                         </div>\n                         <div class=\"setting-option-row\">\n                             <div class=\"setting-option-label\">Only not claimed:</div>\n                             <div class=\"setting-controls\">\n                                 <label class=\"switch\">\n                                     <input type=\"checkbox\" id=\"custom-export-filter-not-claimed\">\n                                     <span class=\"slider round\"></span>\n                                 </label>\n                             </div>\n                         </div>\n                         <div class=\"setting-help-text\" style=\"margin-top: 8px; font-size: 12px; color: #aaa;\">\n                             Filters apply only to Custom Export.\n                         </div>\n                         \n                         <div class=\"setting-option-row\">\n                             <div class=\"setting-option-label\">File Format:</div>\n                             <div class=\"setting-controls\">\n                                 <select id=\"export-format\">\n                                     <option value=\"csv\">CSV (Comma Separated)</option>\n                                     <option value=\"excel\">Excel (.xlsx)</option>\n                                 </select>\n                             </div>\n                         </div>\n                         \n                         <div class=\"setting-option-row\" style=\"margin-top: 20px;\">\n                             <button id=\"export-selected-fields\" class=\"settings-button\">Export Selected Fields</button>\n                         </div>\n                     </div>\n                 </div>\n                 \n                 <!-- Google Sheets Panel -->\n                 <div id=\"google-sheets-panel\" class=\"tab-panel\">\n                     <div class=\"settings-intro\">Connect your Google account for Cloud Cloud & Sheets export.</div>\n                     \n                     <div class=\"setting-item\">\n                         <h3><i class=\"fa-solid fa-plug\"></i> Google Account</h3>\n                         <p class=\"setting-description\">Connect your Google account to enable Google Sheets export.</p>\n                         \n                         <div id=\"google-account-status\" style=\"margin: 15px 0; padding: 12px; border-radius: 8px; background: #2a2a2a; border: 1px solid #333;\">\n                             <span id=\"google-status-text\" style=\"color: #aaa;\">Not connected</span>\n                         </div>\n                         \n                         <div style=\"display: flex; gap: 10px; margin-top: 10px;\">\n                             <button id=\"google-connect-btn\" class=\"settings-button success\" style=\"color: black;\">\n                                 <i class=\"fa-brands fa-google\"></i> Connect Google Account\n                             </button>\n                             <button id=\"google-disconnect-btn\" class=\"settings-button\" style=\"display: none; background: #c0392b; color: white;\">\n                                 <i class=\"fa-solid fa-plug-circle-xmark\"></i> Disconnect\n                             </button>\n                         </div>\n                     </div>\n                     <div class=\"setting-item\">\n                         <h3><i class=\"fa-solid fa-rotate\"></i> Auto-Sync</h3>\n                         <p class=\"setting-description\">\n                             Saves scraping history to your Google Drive. Access sessions from any device with the same Google account.\n                         </p>\n                         <div class=\"setting-controls\">\n                             <label class=\"switch\">\n                                 <input type=\"checkbox\" id=\"google-auto-sync-toggle\">\n                                 <span class=\"slider round\"></span>\n                             </label>\n                         </div>\n                         <div id=\"google-auto-sync-info\" style=\"display: none; margin-top: 10px; padding: 10px; background: #1a3a2a; border: 1px solid #2d6b4e; border-radius: 6px;\">\n                             <i class=\"fa-solid fa-circle-info\" style=\"color: #4ade80;\"></i>\n                             <span style=\"color: #4ade80;\">Auto-sync is active. History will be saved to Drive.</span>\n                         </div>\n                     </div>\n                 </div>\n\n                 <div class=\"settings-actions\">\n                     <button id=\"save-settings-btn\" class=\"settings-button primary\">\n                          <i class=\"fa-solid fa-save\"></i> Save Settings\n                     </button>\n                      <div id=\"settings-status\" class=\"settings-status\"></div>\n                 </div>\n             </div>\n         </div>\n    ";
  document.body.appendChild(_0x2d22c8);
  setTimeout(() => {
    a0_0xcfed38("email-settings-container");
  }, 100);
  const _0x466ba2 = _0x2d22c8.querySelector(".modal-close");
  const _0x469c23 = document.getElementById("auto-save-toggle");
  const _0x1a6caa = document.getElementById("auto-save-options");
  const _0x18b753 = document.getElementById("auto-save-interval");
  const _0x4bf52c = document.getElementById("custom-interval-input-container");
  const _0x38978c = document.getElementById("custom-auto-save-interval");
  const _0x53ea4d = document.getElementById("auto-download-complete-toggle");
  const _0x4c21ba = document.getElementById("save-settings-btn");
  const _0x2fd097 = document.getElementById("settings-status");
  const _0x214328 = document.getElementById("exact-category-match-toggle");
  const _0x3deaa0 = document.getElementById("exact-category-input-container");
  const _0x4efc53 = document.getElementById("exact-category-text-input");
  const _0x5ad088 = document.getElementById("captcha-provider-select");
  const _0x57684e = document.getElementById("captcha-api-key-container");
  const _0x4d4712 = document.getElementById("captcha-api-key-input");
  const _0x5b0929 = document.getElementById("check-captcha-balance-btn");
  const _0x198a1d = document.getElementById("captcha-balance-display");
  let _0x12cd24 = {
    "2captcha": "",
    solvecaptcha: ""
  };
  const _0x482fd4 = document.getElementById("captcha-help-link");
  const _0x321614 = document.getElementById("captcha-help-modal");
  const _0x47b62d = document.getElementById("captcha-help-close");
  const _0x55eea8 = document.getElementById("captcha-help-got-it");
  if (_0x482fd4 && _0x321614) {
    _0x482fd4.addEventListener("click", _0x31b3a7 => {
      _0x31b3a7.preventDefault();
      _0x321614.classList.add("show");
    });
  }
  if (_0x47b62d) {
    _0x47b62d.addEventListener("click", () => {
      _0x321614.classList.remove("show");
    });
  }
  if (_0x55eea8) {
    _0x55eea8.addEventListener("click", () => {
      _0x321614.classList.remove("show");
    });
  }
  if (_0x321614) {
    _0x321614.addEventListener("click", _0x40e723 => {
      if (_0x40e723.target === _0x321614) {
        _0x321614.classList.remove("show");
      }
    });
  }
  const _0x2a3c90 = _0x2d22c8.querySelectorAll(".tab-button");
  const _0x73474d = _0x2d22c8.querySelectorAll(".tab-panel");
  _0x2a3c90.forEach(_0x57bcac => {
    _0x57bcac.addEventListener("click", () => {
      const _0x1e99b2 = _0x57bcac.getAttribute("data-target");
      _0x2a3c90.forEach(_0x281a1a => _0x281a1a.classList.remove("active"));
      _0x57bcac.classList.add("active");
      _0x73474d.forEach(_0x34f8a1 => {
        if (_0x34f8a1.id === _0x1e99b2) {
          _0x34f8a1.classList.add("active");
        } else {
          _0x34f8a1.classList.remove("active");
        }
      });
    });
  });
  async function _0x58c8bf() {
    const [_0x5469c4, _0x5d429b, _0x3871f6, _0x5568bf, _0x57a7d5, _0x3bc509, _0x1af235, _0x58e0ad, _0x4ef757, _0x5b7817, _0x1aaaef, _0x35c9ee, _0x5f1657, _0x43d343, _0x213642, _0x118ab8] = await Promise.all([readSetting("scraperName"), readSetting("autoSaveEnabled"), readSetting("autoSaveInterval"), readSetting("autoDownloadOnComplete"), readSetting("customFilename"), readSetting("emailNotificationsEnabled"), readSetting("telegramSendCsvEnabled"), readSetting("captchaProvider"), readSetting("captchaApiKey_2captcha"), readSetting("captchaApiKey_solvecaptcha"), readSetting("exactCategoryMatchEnabled"), readSetting("exactCategoryText"), readSetting("ctrlBShortcutEnabled"), readSetting("customExportOnlyNoWebsite"), readSetting("customExportOnlyNotClaimed"), readSetting("customExportOnlyNoWebsiteNotClaimed")]);
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      console.log("[Bolt Settings] Syncing captcha to chrome.storage.local:", _0x58e0ad, !!_0x4ef757);
      chrome.storage.local.set({
        captchaProvider: _0x58e0ad || "manual",
        captchaApiKey_2captcha: _0x4ef757 || "",
        captchaApiKey_solvecaptcha: _0x5b7817 || ""
      });
    }
    const _0x1cd170 = document.getElementById("scraper-name-input");
    if (_0x1cd170) {
      _0x1cd170.value = _0x5469c4 || "";
    }
    if (_0x5d429b) {
      _0x469c23.checked = true;
      _0x1a6caa.style.display = "flex";
      const _0x44e9b1 = ["50", "100", "250", "500", "1000"];
      if (_0x3871f6 && _0x44e9b1.includes(String(_0x3871f6))) {
        _0x18b753.value = _0x3871f6;
        _0x4bf52c.style.display = "none";
      } else if (_0x3871f6) {
        _0x18b753.value = "custom";
        _0x38978c.value = _0x3871f6;
        _0x4bf52c.style.display = "flex";
      } else {
        _0x18b753.value = "100";
        _0x4bf52c.style.display = "none";
      }
    } else {
      _0x469c23.checked = false;
      _0x1a6caa.style.display = "none";
      _0x4bf52c.style.display = "none";
    }
    _0x53ea4d.checked = !!_0x5568bf;
    const _0x52d949 = document.getElementById("custom-filename-input");
    if (_0x52d949) {
      _0x52d949.value = _0x57a7d5 || "";
    }
    const _0x48d726 = document.getElementById("ctrl-b-shortcut-toggle");
    if (_0x48d726) {
      _0x48d726.checked = _0x5f1657 !== false;
    }
    if (_0x118ab8 && _0x43d343 === undefined && _0x213642 === undefined) {
      await saveSetting("customExportOnlyNoWebsite", true);
      await saveSetting("customExportOnlyNotClaimed", true);
      await a0_0x356630("customExportOnlyNoWebsiteNotClaimed");
    }
    const _0x1af327 = document.getElementById("custom-export-filter-no-website");
    if (_0x1af327) {
      _0x1af327.checked = !!(_0x118ab8 ? true : _0x43d343);
    }
    const _0x1f448d = document.getElementById("custom-export-filter-not-claimed");
    if (_0x1f448d) {
      _0x1f448d.checked = !!(_0x118ab8 ? true : _0x213642);
    }
    const _0x42ba04 = async (_0x1a31ae, _0x3094d5) => {
      if (!_0x3094d5) {
        if (_0x198a1d) {
          _0x198a1d.textContent = "";
        }
        return;
      }
      if (_0x198a1d) {
        _0x198a1d.textContent = "Updating...";
        _0x198a1d.style.color = "#aaa";
      }
      try {
        const _0x375105 = await a0_0x4239dc(_0x1a31ae, _0x3094d5);
        if (_0x198a1d) {
          _0x198a1d.textContent = "Balance: $" + _0x375105;
          _0x198a1d.style.color = "#4CAF50";
        }
      } catch (_0x2afbb4) {
        if (_0x198a1d) {
          _0x198a1d.textContent = _0x2afbb4.message || "Balance: N/A";
          _0x198a1d.style.color = "#FF9800";
        }
      }
    };
    _0x12cd24["2captcha"] = _0x4ef757 || "";
    _0x12cd24.solvecaptcha = _0x5b7817 || "";
    if (_0x5ad088) {
      const _0x2ed049 = _0x58e0ad || "manual";
      _0x5ad088.value = _0x2ed049;
      const _0x3b8147 = _0x1e47a2 => {
        if (_0x1e47a2 === "manual") {
          if (_0x57684e) {
            _0x57684e.style.display = "none";
          }
          return;
        }
        if (_0x57684e) {
          _0x57684e.style.display = "block";
        }
        const _0x1d7467 = _0x12cd24[_0x1e47a2] || "";
        if (_0x4d4712) {
          _0x4d4712.value = _0x1d7467;
        }
        _0x42ba04(_0x1e47a2, _0x1d7467);
      };
      _0x3b8147(_0x2ed049);
      _0x5ad088.onchange = () => {
        const _0x119597 = _0x5ad088.value;
        _0x3b8147(_0x119597);
      };
      if (_0x4d4712) {
        _0x4d4712.oninput = () => {
          const _0xf9d79b = _0x5ad088.value;
          if (_0xf9d79b !== "manual") {
            _0x12cd24[_0xf9d79b] = _0x4d4712.value.trim();
          }
        };
        _0x4d4712.onblur = () => {
          const _0x872950 = _0x5ad088.value;
          const _0x5619d5 = _0x4d4712.value.trim();
          if (_0x872950 !== "manual" && _0x5619d5) {
            _0x42ba04(_0x872950, _0x5619d5);
          }
        };
      }
    }
    const _0x5c415f = document.getElementById("email-notifications-toggle");
    if (_0x5c415f) {
      _0x5c415f.checked = !!_0x3bc509;
      const _0x46947c = document.getElementById("email-settings-options");
      if (_0x46947c) {
        _0x46947c.style.display = _0x3bc509 ? "block" : "none";
      }
    }
    const _0x29d088 = document.getElementById("telegram-send-csv-toggle");
    if (_0x29d088) {
      _0x29d088.checked = _0x1af235 !== false;
    }
    if (_0x214328) {
      _0x214328.checked = !!_0x1aaaef;
      if (_0x3deaa0) {
        _0x3deaa0.style.display = _0x1aaaef ? "block" : "none";
      }
    }
    if (_0x4efc53) {
      _0x4efc53.value = _0x35c9ee || "";
    }
  }
  _0x58c8bf();
  if (_0xc1a1db) {
    _0xc1a1db.addEventListener("click", async () => {
      _0x2d22c8.classList.add("show");
      _0x58c8bf();
      _0x2a9c49();
      const _0x3c26ec = document.getElementById("telegram-connect-status");
      if (_0x3c26ec) {
        _0x3c26ec.textContent = "";
      }
      await _0xe39fe6();
    });
  }
  if (_0x466ba2) {
    _0x466ba2.addEventListener("click", () => {
      _0x2d22c8.classList.remove("show");
    });
  }
  async function _0x2a9c49() {
    const _0x3bf058 = document.getElementById("google-status-text");
    const _0x1bd95c = document.getElementById("google-connect-btn");
    const _0x311b89 = document.getElementById("google-disconnect-btn");
    const _0x4cfa00 = document.getElementById("google-auto-sync-toggle");
    const _0x1a4457 = document.getElementById("google-auto-sync-info");
    if (!_0x3bf058) {
      return;
    }
    try {
      const _0xfe58ef = await a0_0x504495();
      if (_0xfe58ef.connected) {
        _0x3bf058.innerHTML = "<i class=\"fa-solid fa-circle-check\" style=\"color: #4ade80;\"></i> Connected as <strong style=\"color: #fff;\">" + _0xfe58ef.email + "</strong>";
        if (_0x1bd95c) {
          _0x1bd95c.style.display = "none";
        }
        if (_0x311b89) {
          _0x311b89.style.display = "inline-flex";
        }
      } else {
        _0x3bf058.innerHTML = "<i class=\"fa-solid fa-circle-xmark\" style=\"color: #aaa;\"></i> Not connected";
        if (_0x1bd95c) {
          _0x1bd95c.style.display = "inline-flex";
        }
        if (_0x311b89) {
          _0x311b89.style.display = "none";
        }
        await Promise.all([saveSetting("googleAutoSyncEnabled", false), saveSetting("googleCloudSyncEnabled", false)]);
      }
    } catch (_0x528201) {
      _0x3bf058.innerHTML = "<i class=\"fa-solid fa-circle-xmark\" style=\"color: #aaa;\"></i> Not connected";
      await Promise.all([saveSetting("googleAutoSyncEnabled", false), saveSetting("googleCloudSyncEnabled", false)]);
    }
    const [_0x4c1206, _0x461c33] = await Promise.all([readSetting("googleAutoSyncEnabled"), readSetting("googleCloudSyncEnabled")]);
    if (_0x4cfa00) {
      _0x4cfa00.checked = !!_0x4c1206;
    }
    if (_0x1a4457) {
      _0x1a4457.style.display = _0x4c1206 ? "block" : "none";
    }
    const _0x5b44c5 = document.getElementById("google-cloud-sync-toggle");
    const _0x295cae = document.getElementById("google-cloud-sync-info");
    if (_0x5b44c5) {
      _0x5b44c5.checked = !!_0x461c33;
    }
    if (_0x295cae) {
      _0x295cae.style.display = _0x461c33 ? "block" : "none";
    }
  }
  const _0x1c2732 = document.getElementById("google-connect-btn");
  if (_0x1c2732) {
    _0x1c2732.addEventListener("click", async () => {
      _0x1c2732.disabled = true;
      _0x1c2732.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i> Connecting...";
      const _0x3ac82e = document.getElementById("google-status-text");
      if (_0x3ac82e) {
        _0x3ac82e.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i> Initializing Google connection...";
      }
      const _0x1d27bb = await a0_0x2a85af();
      if (_0x1d27bb.success) {
        if (_0x3ac82e) {
          _0x3ac82e.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i> Fetching account info...";
        }
        await _0x2a9c49();
      } else if (_0x3ac82e) {
        _0x3ac82e.innerHTML = "<i class=\"fa-solid fa-triangle-exclamation\" style=\"color: #f59e0b;\"></i> <span style=\"color: #f59e0b;\">Error: " + _0x1d27bb.error + "</span>";
      }
      _0x1c2732.disabled = false;
      _0x1c2732.innerHTML = "<i class=\"fa-brands fa-google\"></i> Connect Google Account";
    });
  }
  const _0x32ef9c = document.getElementById("google-disconnect-btn");
  if (_0x32ef9c) {
    _0x32ef9c.addEventListener("click", async () => {
      const _0x315633 = document.getElementById("google-status-text");
      if (_0x315633) {
        _0x315633.innerHTML = "<i class=\"fa-solid fa-spinner fa-spin\"></i> Disconnecting account...";
      }
      _0x32ef9c.disabled = true;
      await a0_0x37271b();
      await _0x2a9c49();
      _0x32ef9c.disabled = false;
    });
  }
  const _0x45180a = document.getElementById("google-auto-sync-toggle");
  if (_0x45180a) {
    _0x45180a.addEventListener("change", async () => {
      const _0x5542d4 = _0x45180a.checked;
      await Promise.all([saveSetting("googleAutoSyncEnabled", _0x5542d4), saveSetting("googleCloudSyncEnabled", _0x5542d4)]);
      const _0x434b2f = document.getElementById("google-auto-sync-info");
      if (_0x434b2f) {
        _0x434b2f.style.display = _0x5542d4 ? "block" : "none";
      }
    });
  }
  if (_0x214328) {
    _0x214328.addEventListener("change", () => {
      const _0x13033a = _0x214328.checked;
      if (_0x3deaa0) {
        _0x3deaa0.style.display = _0x13033a ? "block" : "none";
      }
    });
  }
  if (_0x469c23) {
    _0x469c23.addEventListener("change", () => {
      const _0x586b48 = _0x469c23.checked;
      _0x1a6caa.style.display = _0x586b48 ? "flex" : "none";
      if (_0x586b48 && _0x18b753.value === "custom") {
        _0x4bf52c.style.display = "flex";
      } else {
        _0x4bf52c.style.display = "none";
      }
    });
  }
  if (_0x18b753) {
    _0x18b753.addEventListener("change", () => {
      if (_0x18b753.value === "custom") {
        _0x4bf52c.style.display = "flex";
        _0x38978c.focus();
      } else {
        _0x4bf52c.style.display = "none";
      }
    });
  }
  if (_0x5b0929) {
    _0x5b0929.addEventListener("click", async () => {
      const _0xbfa83f = _0x5ad088.value;
      const _0x324d42 = _0x4d4712.value.trim();
      if (!_0x324d42) {
        return;
      }
      _0x198a1d.textContent = "Checking...";
      _0x5b0929.disabled = true;
      try {
        const _0x3a7729 = await a0_0x4239dc(_0xbfa83f, _0x324d42);
        _0x198a1d.textContent = "Balance: $" + _0x3a7729;
        _0x198a1d.style.color = "#4CAF50";
      } catch (_0x544ded) {
        _0x198a1d.textContent = _0x544ded.message || "Error";
        _0x198a1d.style.color = "#F44336";
      } finally {
        _0x5b0929.disabled = false;
      }
    });
  }
  if (_0x4c21ba) {
    _0x4c21ba.addEventListener("click", async () => {
      const _0x4ecb67 = document.getElementById("email-notifications-toggle");
      const _0x5c7327 = document.getElementById("recipient-email");
      const _0x5e81c0 = document.getElementById("scraper-name-input");
      const _0x36a274 = document.getElementById("custom-filename-input");
      const _0x1d6aff = document.getElementById("telegram-send-csv-toggle");
      const _0xd408fb = document.getElementById("ctrl-b-shortcut-toggle");
      const _0x9cff1b = document.getElementById("custom-export-filter-no-website");
      const _0xe96cfe = document.getElementById("custom-export-filter-not-claimed");
      const _0x5bec91 = document.getElementById("exact-category-match-toggle");
      const _0x2748f3 = document.getElementById("exact-category-text-input");
      const _0x32baef = document.getElementById("captcha-provider-select");
      const _0x4cba0e = document.getElementById("captcha-api-key-input");
      let _0x1efae6 = 100;
      if (_0x18b753.value === "custom") {
        const _0x41b8b2 = parseInt(_0x38978c.value, 10);
        if (!isNaN(_0x41b8b2) && _0x41b8b2 >= 10) {
          _0x1efae6 = _0x41b8b2;
        } else {
          _0x2fd097.textContent = "Invalid custom interval. Using 100.";
          _0x2fd097.style.color = "#e74c3c";
          _0x1efae6 = 100;
          _0x18b753.value = "100";
          _0x4bf52c.style.display = "none";
        }
      } else {
        _0x1efae6 = parseInt(_0x18b753.value, 10);
      }
      const _0x17792d = {
        scraperName: _0x5e81c0?.value || "",
        autoSaveEnabled: _0x469c23.checked,
        autoSaveInterval: _0x1efae6,
        autoDownloadOnComplete: _0x53ea4d.checked,
        customFilename: _0x36a274?.value || "",
        ...(_0xd408fb && {
          ctrlBShortcutEnabled: _0xd408fb.checked
        }),
        ...(_0x9cff1b && {
          customExportOnlyNoWebsite: _0x9cff1b.checked
        }),
        ...(_0xe96cfe && {
          customExportOnlyNotClaimed: _0xe96cfe.checked
        }),
        ...(_0x4ecb67 && {
          emailNotificationsEnabled: _0x4ecb67.checked
        }),
        ...(_0x5c7327 && {
          recipientEmail: _0x5c7327.value
        }),
        ...(_0x1d6aff && {
          telegramSendCsvEnabled: _0x1d6aff.checked
        }),
        ...(_0x5bec91 && {
          exactCategoryMatchEnabled: _0x5bec91.checked
        }),
        ...(_0x2748f3 && {
          exactCategoryText: _0x2748f3.value
        }),
        ...(_0x32baef && {
          captchaProvider: _0x32baef.value
        })
      };
      if (_0x32baef && _0x4cba0e) {
        const _0x30b526 = _0x32baef.value;
        if (_0x30b526 !== "manual") {
          _0x12cd24[_0x30b526] = _0x4cba0e.value.trim();
        }
      }
      _0x17792d.captchaApiKey_2captcha = _0x12cd24["2captcha"] || "";
      _0x17792d.captchaApiKey_solvecaptcha = _0x12cd24.solvecaptcha || "";
      const _0x2e209c = {};
      document.querySelectorAll(".export-field").forEach(_0x2eb6a4 => {
        _0x2e209c[_0x2eb6a4.dataset.field] = _0x2eb6a4.checked;
      });
      try {
        const _0x64888 = Object.entries(_0x17792d).map(([_0x16744b, _0x160f7e]) => saveSetting(_0x16744b, _0x160f7e));
        _0x64888.push(saveSetting("customExportFields", _0x2e209c));
        await Promise.all(_0x64888);
        if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
          console.log("[Bolt Settings] Saving captcha to chrome.storage.local:", _0x17792d.captchaProvider, !!_0x17792d.captchaApiKey_2captcha);
          const _0x744992 = {
            captchaProvider: _0x17792d.captchaProvider || "manual",
            captchaApiKey_2captcha: _0x17792d.captchaApiKey_2captcha || "",
            captchaApiKey_solvecaptcha: _0x17792d.captchaApiKey_solvecaptcha || ""
          };
          chrome.storage.local.set(_0x744992);
        }
        _0x2fd097.textContent = "Settings saved successfully!";
        _0x2fd097.style.color = "#4CAF50";
        const _0x284c62 = _0x17792d.scraperName || "Bolt Scraper";
        chrome.tabs.getCurrent(_0x3d9037 => {
          if (_0x3d9037 && _0x3d9037.id) {
            const _0x41ae69 = {
              action: "registerTab",
              tabId: _0x3d9037.id,
              scraperName: _0x284c62
            };
            chrome.runtime.sendMessage(_0x41ae69);
          }
        });
        setTimeout(() => {
          _0x2fd097.textContent = "";
        }, 3000);
      } catch (_0x55191b) {
        _0x2fd097.textContent = "Error saving settings.";
        _0x2fd097.style.color = "#e74c3c";
      }
    });
  }
  _0x2d22c8.addEventListener("click", _0x329204 => {
    if (_0x329204.target === _0x2d22c8) {
      _0x2d22c8.classList.remove("show");
    }
  });
  window.addEventListener("keydown", _0x22b537 => {
    if (_0x22b537.key === "Escape" && _0x4d9080.classList.contains("show")) {
      _0x4d9080.classList.remove("show");
    }
    if (_0x22b537.key === "Escape" && _0x496fa8.classList.contains("show")) {
      _0x496fa8.classList.remove("show");
    }
    if (_0x22b537.key === "Escape" && _0xd05828.classList.contains("show")) {
      _0xd05828.classList.remove("show");
    }
    if (_0x22b537.key === "Escape" && _0x2d22c8.classList.contains("show")) {
      _0x2d22c8.classList.remove("show");
    }
  });
  const _0x28bbca = document.getElementById("connect-telegram-btn");
  const _0x17fbc3 = document.getElementById("telegram-connect-status");
  if (_0x28bbca && _0x17fbc3) {
    Promise.resolve().then(() => {
      a0_0xd7d1c2();
      return a0_0x2406ee;
    }).then(async ({
      isTelegramConnected: _0x209fed,
      getTelegramUsername: _0x5c6683
    }) => {
      const _0x1d50e1 = await _0x209fed();
      if (_0x1d50e1) {
        const _0xc8050d = await _0x5c6683();
        _0x28bbca.innerHTML = "<i class=\"fa-solid fa-check-circle\"></i> Connected to Telegram";
        _0x28bbca.classList.add("success");
        if (_0xc8050d) {
          _0x17fbc3.textContent = "Connected as @" + _0xc8050d + ". You will receive notifications when scraping jobs complete.";
          const _0x4845dd = document.getElementById("telegram-account-info");
          const _0x5748ee = document.getElementById("telegram-username-display");
          if (_0x4845dd && _0x5748ee) {
            _0x5748ee.textContent = "Connected Account: @" + _0xc8050d;
            _0x4845dd.style.display = "block";
          }
        } else {
          _0x17fbc3.textContent = "Your Telegram account is connected. You will receive notifications when scraping jobs complete.";
        }
        _0x17fbc3.style.color = "#2ecc71";
        _0x28bbca.innerHTML = "<i class=\"fa-solid fa-times-circle\"></i> Disconnect Telegram";
        _0x28bbca.classList.remove("primary");
        _0x28bbca.classList.add("danger");
      } else {
        const _0x18eb70 = document.getElementById("telegram-account-info");
        if (_0x18eb70) {
          _0x18eb70.style.display = "none";
        }
      }
    });
    _0x28bbca.addEventListener("click", async () => {
      const {
        getTelegramConnectUrl: _0x23991d,
        isTelegramConnected: _0x58a0fb,
        disconnectTelegram: _0x563155,
        pollForConnection: _0x3d6ae4,
        getTelegramChatId: _0x4a9058,
        getTelegramUsername: _0x255c28
      } = await Promise.resolve().then(() => {
        a0_0xd7d1c2();
        return a0_0x2406ee;
      });
      const _0xd914e8 = await _0x58a0fb();
      if (_0xd914e8) {
        const _0x346c12 = await _0x4a9058();
        const _0x10654b = await _0x255c28();
        _0x17fbc3.textContent = "Disconnecting...";
        _0x17fbc3.style.color = "var(--secondary-text)";
        await _0x563155();
        _0x28bbca.innerHTML = "<i class=\"fa-brands fa-telegram\"></i> Connect Telegram";
        _0x28bbca.classList.remove("danger");
        _0x28bbca.classList.add("primary");
        _0x17fbc3.textContent = "Disconnected from Telegram. Notifications disabled.";
        _0x17fbc3.style.color = "#e74c3c";
        const _0x48db6e = document.getElementById("telegram-account-info");
        if (_0x48db6e) {
          _0x48db6e.style.display = "none";
        }
        return;
      }
      _0x17fbc3.textContent = "Checking settings...";
      _0x17fbc3.style.color = "var(--secondary-text)";
      _0x28bbca.disabled = true;
      try {
        const _0x1f08de = await readSetting("scraperName");
        const _0x130f17 = _0x1f08de?.trim();
        if (!_0x130f17) {
          _0x17fbc3.textContent = "Please set a unique Scraper Name in the General settings tab first.";
          _0x17fbc3.style.color = "#e74c3c";
          _0x28bbca.disabled = false;
          return;
        }
        _0x17fbc3.textContent = "Getting connection details...";
        const _0x4464af = await a0_0x46f35e();
        if (!_0x4464af) {
          throw new Error("Could not retrieve device ID.");
        }
        const _0x5dd631 = _0x23991d(_0x4464af);
        if (!_0x5dd631) {
          throw new Error("Could not generate Telegram URL.");
        }
        window.open(_0x5dd631, "_blank");
        _0x17fbc3.textContent = "Awaiting connection...";
        _0x17fbc3.style.color = "var(--secondary-text)";
        _0x28bbca.disabled = true;
        _0x3d6ae4(_0x4464af, (_0x248ff9, _0x36f135) => {
          _0x28bbca.innerHTML = "<i class=\"fa-solid fa-check-circle\"></i> Connected to Telegram";
          _0x28bbca.classList.add("success");
          if (_0x36f135) {
            _0x17fbc3.textContent = "Connected as @" + _0x36f135 + "! You will now receive notifications on Telegram.";
            const _0x3e24aa = document.getElementById("telegram-account-info");
            const _0x4cf667 = document.getElementById("telegram-username-display");
            if (_0x3e24aa && _0x4cf667) {
              _0x4cf667.textContent = "Connected Account: @" + _0x36f135;
              _0x3e24aa.style.display = "block";
            }
          } else {
            _0x17fbc3.textContent = "Connected successfully! You will now receive notifications on Telegram.";
          }
          _0x17fbc3.style.color = "#2ecc71";
          _0x28bbca.disabled = false;
          if (a0_0x16bef4) {
            Promise.resolve().then(() => {
              a0_0xd7d1c2();
              return a0_0x2406ee;
            }).then(({
              startCommandPolling: _0x136894
            }) => {
              _0x136894(a0_0x16bef4);
              console.log("[Telegram] Command polling started after connection");
            });
          }
          setTimeout(() => {
            _0x28bbca.innerHTML = "<i class=\"fa-solid fa-times-circle\"></i> Disconnect Telegram";
            _0x28bbca.classList.remove("primary");
            _0x28bbca.classList.add("danger");
          }, 2000);
        }, () => {
          _0x17fbc3.textContent = "Connection timed out. Please try again.";
          _0x17fbc3.style.color = "#e74c3c";
          _0x28bbca.disabled = false;
          const _0x1adaec = document.getElementById("telegram-account-info");
          if (_0x1adaec) {
            _0x1adaec.style.display = "none";
          }
        });
      } catch (_0x5fb7ca) {
        _0x17fbc3.textContent = "Error: " + _0x5fb7ca.message;
        _0x17fbc3.style.color = "#e74c3c";
        _0x28bbca.disabled = false;
        const _0x38ea27 = document.getElementById("telegram-account-info");
        if (_0x38ea27) {
          _0x38ea27.style.display = "none";
        }
      }
    });
  }
  const _0x51452c = document.getElementById("license-btn");
  const _0x2bf3a2 = document.getElementById("license-modal");
  const _0x3e6b21 = _0x2bf3a2?.querySelector(".modal-close");
  if (_0x51452c && _0x2bf3a2) {
    _0x51452c.addEventListener("click", () => {
      _0x2bf3a2.classList.add("show");
      a0_0x15e1c8();
    });
  }
  if (_0x3e6b21 && _0x2bf3a2) {
    _0x3e6b21.addEventListener("click", () => {
      _0x2bf3a2.classList.remove("show");
    });
  }
  if (_0x2bf3a2) {
    _0x2bf3a2.addEventListener("click", _0x57e3b9 => {
      if (_0x57e3b9.target === _0x2bf3a2) {
        _0x2bf3a2.classList.remove("show");
      }
    });
  }
  window.addEventListener("keydown", _0x4568ea => {
    if (_0x4568ea.key === "Escape") {
      if (_0x2d22c8 && _0x2d22c8.classList.contains("show")) {
        _0x2d22c8.classList.remove("show");
      }
      const _0x34be69 = document.getElementById("confirm-modal");
      if (_0x34be69 && _0x34be69.classList.contains("show")) {
        _0x34be69.classList.remove("show");
      }
      const _0x31d80e = document.getElementById("video-modal");
      if (_0x31d80e && _0x31d80e.classList.contains("show")) {
        _0x31d80e.classList.remove("show");
        const _0x1c2876 = document.getElementById("tutorial-video");
        if (_0x1c2876 && _0x1c2876.contentWindow) {
          _0x1c2876.contentWindow.postMessage("{\"event\":\"command\",\"func\":\"pauseVideo\",\"args\":\"\"}", "*");
        }
      }
      if (_0x2bf3a2 && _0x2bf3a2.classList.contains("show")) {
        _0x2bf3a2.classList.remove("show");
      }
    }
  });
  const _0x4077fa = document.createElement("style");
  _0x4077fa.textContent = "\n        .settings-subtabs {\n            display: flex;\n            flex-wrap: wrap;\n            border-bottom: 1px solid #333;\n            margin-bottom: 15px;\n        }\n        \n        .subtab-button {\n            background: transparent;\n            border: none;\n            color: #aaa;\n            padding: 8px 15px;\n            margin: 0 5px;\n            cursor: pointer;\n            font-size: 14px;\n            border-bottom: 2px solid transparent;\n            transition: all 0.2s ease;\n        }\n        \n        .subtab-button:hover {\n            color: #fff;\n        }\n        \n        .subtab-button.active {\n            color: #ff585a;\n            border-bottom: 2px solid #ff585a;\n        }\n        \n        .setting-subpanel {\n            display: none;\n        }\n        \n        .setting-subpanel.active {\n            display: block;\n        }\n        \n        .settings-intro {\n            margin-bottom: 15px;\n            color: #aaa;\n        }\n\n        /* --- Added CSS for Telegram Tab and Features --- */\n        .beta-tag {\n            display: inline-block;\n            background-color: #ffc107; /* Amber color */\n            color: #333;\n            font-size: 10px;\n            font-weight: bold;\n            padding: 2px 6px;\n            border-radius: 8px;\n            margin-left: 5px;\n            vertical-align: middle;\n            line-height: 1;\n        }\n\n        .telegram-features-section {\n            margin-top: 25px;\n            padding-top: 15px;\n            border-top: 1px solid #333;\n        }\n\n        .telegram-features-section h3 {\n             margin-bottom: 15px;\n             color: #eee;\n             font-size: 1.1em;\n        }\n        \n        .features-list {\n            margin-left: 0;\n            padding-left: 0;\n        }\n\n        .features-list dt {\n            font-weight: bold;\n            color: #ddd;\n            margin-top: 12px;\n            margin-bottom: 4px;\n            display: flex;\n            align-items: center;\n        }\n        .features-list dt i {\n            margin-right: 8px;\n            color: #ff585a; /* Theme color */\n            width: 16px; /* Ensure icons align */\n            text-align: center;\n        }\n\n\n        .features-list dd {\n            margin-left: 24px; /* Indent description under icon */\n            color: #bbb;\n            margin-bottom: 10px;\n            line-height: 1.5;\n        }\n\n        .command-list {\n            list-style: none;\n            padding-left: 0;\n            margin-top: 5px;\n        }\n\n        .command-list li {\n            margin-bottom: 5px;\n            color: #bbb;\n        }\n\n        .command-list code {\n            background-color: #3a3a3a;\n            color: #eee;\n            padding: 2px 5px;\n            border-radius: 4px;\n            font-size: 0.9em;\n        }\n        \n        .command-note { /* New style for the note */\n            margin-top: 10px;\n            font-size: 0.9em;\n            color: #aaa;\n            line-height: 1.4;\n        }\n        .command-note code {\n             background-color: #3a3a3a;\n             color: #eee;\n             padding: 1px 4px;\n             border-radius: 3px;\n             font-size: 0.95em;\n        }\n\n        .important-notes {\n            margin-top: 25px; /* Increased top margin */\n            padding: 15px;\n            background-color: rgba(255, 88, 90, 0.1); /* Light red background */\n            border-left: 3px solid #ff585a; /* Theme color border */\n            border-radius: 4px;\n            margin-top: 25px; /* Increased top margin */\n            padding: 12px 15px; /* Adjusted padding */\n            background-color: rgba(255, 152, 0, 0.1); /* Switched to light orange background */\n            border-left: 3px solid #FF9800; /* Orange border */\n            border-radius: 5px; /* Slightly more rounded */\n        }\n\n        .important-notes h4 {\n            margin-top: 0;\n            margin-bottom: 10px;\n            color: #ffcc80; /* Light orange */\n            margin-bottom: 12px; /* Increased bottom margin */\n            color: #FFCC80; /* Light orange */\n            font-size: 1em; /* Adjust size */\n            font-weight: bold;\n            display: flex;\n            align-items: center;\n        }\n        \n        .important-notes h4 i {\n             margin-right: 8px;\n             color: #FF9800; /* Match border color */\n        }\n\n        .important-notes ul {\n            list-style: none;\n            padding-left: 5px;\n            padding-left: 0; /* Removed padding */\n            margin-bottom: 0;\n            margin-left: 5px; /* Slight indent for the list */\n        }\n\n        .important-notes li {\n            margin-bottom: 8px;\n            margin-bottom: 10px; /* Increased spacing between items */\n            color: #ccc;\n            line-height: 1.5; /* Improved readability */\n        }\n        .important-notes li:last-child {\n            margin-bottom: 0;\n        }\n\n        .important-notes code {\n              background-color: rgba(255, 255, 255, 0.15);\n              color: #eee;\n              padding: 2px 5px;\n              border-radius: 4px;\n              font-size: 0.9em;\n             background-color: #3a3a3a;\n             color: #eee;\n             padding: 2px 5px;\n             border-radius: 4px;\n             font-size: 0.9em;\n        }\n        /* --- Settings Option Row Styles --- */\n        .setting-option-row {\n            display: flex;\n            justify-content: space-between;\n            align-items: center;\n            margin-bottom: 10px;\n            padding: 5px 0;\n        }\n        \n        .setting-option-label {\n            font-weight: 500;\n            color: #ddd;\n        }\n        \n        .setting-help-text {\n            font-size: 13px;\n            color: #aaa;\n            margin-bottom: 15px;\n            line-height: 1.4;\n        }\n        /* --- End Added CSS --- */\n    ";
  document.head.appendChild(_0x4077fa);
  _0x496fa8.addEventListener("click", _0x62123e => {
    if (_0x62123e.target.classList.contains("subtab-button")) {
      const _0x1372e5 = _0x62123e.target.getAttribute("data-subtarget");
      const _0x3e7223 = _0x496fa8.querySelectorAll(".subtab-button");
      _0x3e7223.forEach(_0x214325 => _0x214325.classList.remove("active"));
      _0x62123e.target.classList.add("active");
      const _0x3bc4d4 = _0x496fa8.querySelectorAll(".setting-subpanel");
      _0x3bc4d4.forEach(_0x558d2f => {
        if (_0x558d2f.id === _0x1372e5) {
          _0x558d2f.classList.add("active");
        } else {
          _0x558d2f.classList.remove("active");
        }
      });
    }
  });
  const _0x23ca29 = document.getElementById("select-all-fields");
  const _0x4d593c = document.getElementById("deselect-all-fields");
  const _0x5e02d1 = document.getElementById("export-format");
  const _0xa0a62c = document.getElementById("export-selected-fields");
  const _0x3b1237 = document.getElementById("custom-export-filter-no-website");
  const _0x3c2396 = document.getElementById("custom-export-filter-not-claimed");
  if (_0x23ca29) {
    _0x23ca29.addEventListener("click", () => {
      const _0x18350c = document.querySelectorAll(".export-field");
      _0x18350c.forEach(_0x2663bc => {
        _0x2663bc.checked = true;
      });
    });
  }
  if (_0x4d593c) {
    _0x4d593c.addEventListener("click", () => {
      const _0x3b7d6e = document.querySelectorAll(".export-field");
      _0x3b7d6e.forEach(_0x228bd1 => {
        _0x228bd1.checked = false;
      });
    });
  }
  if (_0x3b1237) {
    _0x3b1237.addEventListener("change", async () => {
      await saveSetting("customExportOnlyNoWebsite", _0x3b1237.checked);
    });
  }
  if (_0x3c2396) {
    _0x3c2396.addEventListener("change", async () => {
      await saveSetting("customExportOnlyNotClaimed", _0x3c2396.checked);
    });
  }
  if (_0xa0a62c) {
    _0xa0a62c.addEventListener("click", async () => {
      const _0x9e75f = document.getElementById("settings-status");
      _0x9e75f.textContent = "Preparing custom export...";
      _0x9e75f.style.color = "#3498db";
      const _0x50a5c3 = _0x5e02d1 ? _0x5e02d1.value : "csv";
      try {
        const _0x14a767 = document.querySelectorAll(".export-field:checked");
        const _0x2e5823 = Array.from(_0x14a767).map(_0x207d65 => _0x207d65.dataset.field);
        if (_0x2e5823.length === 0) {
          _0x9e75f.textContent = "Please select at least one field to export.";
          _0x9e75f.style.color = "#e74c3c";
          setTimeout(() => {
            _0x9e75f.textContent = "";
          }, 3000);
          return;
        }
        const {
          getAllLeads: _0x250b6d
        } = await Promise.resolve().then(() => {
          a0_0x1bb0b7();
          return a0_0x1aa669;
        });
        const _0xa03854 = await _0x250b6d();
        const _0x3595cd = await readSetting("customExportOnlyNoWebsite");
        const _0x57e423 = await readSetting("customExportOnlyNotClaimed");
        let _0x35a8c3 = _0xa03854;
        if (_0x3595cd || _0x57e423) {
          const _0xdd9825 = _0x352df6 => {
            const _0x4fc52e = (_0x352df6.website || _0x352df6.cleanWebsiteUrl || "").toString().trim();
            if (!_0x4fc52e) {
              return false;
            }
            const _0x4b1601 = _0x4fc52e.toLowerCase();
            return _0x4b1601 !== "n/a" && _0x4b1601 !== "premium" && _0x4b1601 !== "null" && _0x4b1601 !== "undefined";
          };
          const _0x9b415 = _0x33eb4d => {
            const _0x4ff4fc = _0x33eb4d.claimedGoogleMyBusiness;
            if (_0x4ff4fc === true || _0x4ff4fc === 1) {
              return true;
            }
            if (!_0x4ff4fc && _0x4ff4fc !== 0) {
              return false;
            }
            const _0x5819d4 = String(_0x4ff4fc).trim().toLowerCase();
            if (_0x5819d4 === "no" || _0x5819d4 === "not claimed" || _0x5819d4 === "unclaimed" || _0x5819d4 === "0" || _0x5819d4 === "false") {
              return false;
            }
            return _0x5819d4 === "true" || _0x5819d4 === "yes" || _0x5819d4 === "claimed" || _0x5819d4 === "1";
          };
          _0x35a8c3 = _0xa03854.filter(_0x556074 => {
            if (_0x3595cd && _0xdd9825(_0x556074)) {
              return false;
            }
            if (_0x57e423 && _0x9b415(_0x556074)) {
              return false;
            }
            return true;
          });
        }
        if (_0x35a8c3.length === 0) {
          _0x9e75f.textContent = "No data to export.";
          _0x9e75f.style.color = "#3498db";
          setTimeout(() => {
            _0x9e75f.textContent = "";
          }, 3000);
          return;
        }
        if (_0x50a5c3 === "csv") {
          const {
            formatDataAsCSV: _0x5b76ca,
            downloadFile: _0xb123f1,
            verifyExportPermission: _0x3e5967
          } = await Promise.resolve().then(() => {
            a0_0x488ebf();
            return a0_0x15e65f;
          });
          await _0x3e5967();
          const _0x561202 = _0x5b76ca(_0x35a8c3, _0x2e5823);
          _0xb123f1("bolts_gmap_custom_export.csv", _0x561202, "text/csv;charset=utf-8;");
          _0x9e75f.textContent = "Exported " + _0x35a8c3.length + " leads as CSV!";
          _0x9e75f.style.color = "#2ecc71";
        } else if (_0x50a5c3 === "excel") {
          const {
            downloadExcel: _0x3d1c49,
            verifyExportPermission: _0x323070
          } = await Promise.resolve().then(() => {
            a0_0x488ebf();
            return a0_0x15e65f;
          });
          await _0x323070();
          await _0x3d1c49(_0x35a8c3, _0x2e5823);
          _0x9e75f.textContent = "Exported " + _0x35a8c3.length + " leads as Excel!";
          _0x9e75f.style.color = "#2ecc71";
        }
        setTimeout(() => {
          _0x9e75f.textContent = "";
        }, 3000);
      } catch (_0x10c8e9) {
        console.error("Error during custom export:", _0x10c8e9);
        _0x9e75f.textContent = "Error preparing custom export. See console for details.";
        _0x9e75f.style.color = "#e74c3c";
        setTimeout(() => {
          _0x9e75f.textContent = "";
        }, 5000);
      }
    });
  }
  async function _0x212ef9() {
    try {
      const _0x313688 = await readSetting("customExportFields");
      if (_0x313688) {
        Object.entries(_0x313688).forEach(([_0x58a10d, _0x46082f]) => {
          const _0x59fd06 = document.querySelector(".export-field[data-field=\"" + _0x58a10d + "\"]");
          if (_0x59fd06) {
            _0x59fd06.checked = _0x46082f;
          }
        });
      }
    } catch (_0x2034b5) {
      console.error("Error loading custom export fields:", _0x2034b5);
    }
  }
  const _0x10be10 = _0x58c8bf;
  _0x58c8bf = async function () {
    await _0x10be10();
    await _0x212ef9();
  };
  async function _0xe39fe6() {
    const _0x33fab5 = (await readSetting("isLicensed")) === true;
    if (_0x33fab5) {
      _0x34e280();
      return;
    }
    const _0x36d3fa = [{
      selector: "button[data-target=\"auto-actions-panel\"]",
      text: "PRO"
    }, {
      selector: "button[data-target=\"email-notifications-panel\"]",
      text: "PRO"
    }, {
      selector: "button[data-target=\"telegram-panel\"]",
      text: "PRO"
    }, {
      selector: "button[data-target=\"custom-export-panel\"]",
      text: "PRO"
    }, {
      selector: "button[data-target=\"category-filter-panel\"]",
      text: "PRO"
    }];
    _0x36d3fa.forEach(_0x49a83b => {
      const _0x558874 = document.querySelector(_0x49a83b.selector);
      if (_0x558874 && !_0x558874.querySelector(".premium-badge")) {
        const _0x384d9c = document.createElement("span");
        _0x384d9c.className = "premium-badge";
        _0x384d9c.textContent = _0x49a83b.text;
        _0x558874.appendChild(_0x384d9c);
      }
    });
    const _0xe13dd7 = ["#auto-save-toggle", "#auto-save-interval", "#custom-auto-save-interval", "#auto-download-complete-toggle", "#custom-filename-input", "#email-notifications-toggle", "#recipient-email", "#connect-telegram-btn", "#telegram-send-csv-toggle", ".export-field", "#select-all-fields", "#deselect-all-fields", "#export-format", "#custom-export-filter-no-website", "#custom-export-filter-not-claimed", "#export-selected-fields", "#exact-category-match-toggle", "#exact-category-text-input"];
    _0xe13dd7.forEach(_0x5d2669 => {
      const _0x335aba = document.querySelectorAll(_0x5d2669);
      _0x335aba.forEach(_0x1d660f => {
        _0x1d660f.disabled = true;
        _0x1d660f.title = "This feature requires a license";
        if (!_0x1d660f.classList.contains("disabled-premium")) {
          _0x1d660f.classList.add("disabled-premium");
        }
        if (_0x1d660f.type === "checkbox" && _0x1d660f.parentElement && _0x1d660f.parentElement.classList.contains("switch")) {
          _0x1d660f.parentElement.classList.add("disabled-switch");
        }
      });
    });
    const _0xb8e000 = document.createElement("style");
    _0xb8e000.textContent = "\n                .premium-badge {\n                    background-color: #f1c40f;\n                    color: #333;\n                    font-size: 10px;\n                    font-weight: bold;\n                    padding: 2px 6px;\n                    border-radius: 8px;\n                    margin-left: 5px;\n                    vertical-align: middle;\n                    line-height: 1;\n                }\n                \n                .disabled-premium {\n                    opacity: 0.6;\n                    cursor: not-allowed !important;\n                }\n                \n                .disabled-switch {\n                    opacity: 0.6;\n                    cursor: not-allowed !important;\n                }\n                \n                input.disabled-premium + .slider {\n                    cursor: not-allowed !important;\n                }\n                \n                select.disabled-premium {\n                    pointer-events: none;\n                }\n            ";
    document.head.appendChild(_0xb8e000);
  }
  async function _0x2a7e30() {
    try {
      const _0x40402e = await readSetting("isLicensed");
      if (navigator.onLine) {
        try {
          const _0xd0f5ea = await fetchWithTimeout(API_URL + "/ext-verify-license-new?isPolling=true", {
            method: "GET",
            headers: {
              "Content-Type": "application/json"
            },
            credentials: "include"
          }, 5000);
          if (_0xd0f5ea.ok) {
            const _0x2a6295 = await _0xd0f5ea.json();
            return _0x2a6295 && _0x2a6295.licensed;
          }
        } catch (_0x28fbcf) {}
      }
      return !!_0x40402e;
    } catch (_0x5dbe6e) {
      return false;
    }
  }
  async function _0x1d53d0(_0x4bdc6f, _0x195554, _0x41a6c8) {
    const _0x566076 = await _0x2a7e30();
    if (!_0x566076) {
      console.log("[Email] Feature disabled: No active license");
      return {
        success: false,
        message: "Email feature requires an active license"
      };
    }
  }
  async function _0x58aff3(_0x22d116) {
    const _0x12ad6e = await _0x2a7e30();
    if (!_0x12ad6e) {
      console.log("[Telegram] Feature disabled: No active license");
      return {
        success: false,
        message: "Telegram notifications require an active license"
      };
    }
  }
  const _0x18fe5f = document.createElement("p");
  _0x18fe5f.className = "usage-note";
  _0x18fe5f.innerHTML = "\n        <i class=\"fa-solid fa-gear\"></i> You can configure these options by clicking the <strong>\"Settings\"</strong> button in the main interface.\n    ";
  document.getElementById("usage-panel").appendChild(_0x18fe5f);
});