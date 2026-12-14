var a0_0x2f7d96 = Object.defineProperty;
var a0_0x1e4700 = Object.getOwnPropertyNames;
var a0_0x1abc44 = (_0x22b9db, _0x2918bd, _0x2ee358) => function _0x28d4e3() {
  if (_0x2ee358) {
    throw _0x2ee358[0];
  }
  try {
    if (_0x22b9db) {
      _0x2918bd = (0, _0x22b9db[a0_0x1e4700(_0x22b9db)[0]])(_0x22b9db = 0);
    }
    return _0x2918bd;
  } catch (_0x4c0425) {
    _0x2ee358 = [_0x4c0425];
    throw _0x4c0425;
  }
};
var a0_0x57a013 = (_0x34c680, _0xd9bb64) => {
  for (var _0x1d996b in _0xd9bb64) {
    a0_0x2f7d96(_0x34c680, _0x1d996b, {
      get: _0xd9bb64[_0x1d996b],
      enumerable: true
    });
  }
};
function a0_0x5c038c(_0x2bb381) {
  const _0x183406 = JSON.stringify(_0x2bb381);
  return btoa(_0x183406.split("").reverse().join(""));
}
function a0_0x30916e(_0x4fea7a) {
  try {
    const _0x1a677 = atob(_0x4fea7a);
    const _0x2bbb61 = _0x1a677.split("").reverse().join("");
    return JSON.parse(_0x2bbb61);
  } catch (_0xc0896c) {
    console.error("Decryption error:", _0xc0896c);
    return null;
  }
}
function a0_0x56e653() {
  return new Promise((_0x22b46e, _0x2d4803) => {
    if (a0_0x573cfd) {
      _0x22b46e(a0_0x573cfd);
      return;
    }
    const _0x10beab = indexedDB.open(a0_0x3f5e29, a0_0x4c9274);
    _0x10beab.onerror = _0x16727c => {
      _0x2d4803("IndexedDB error: " + _0x16727c.target.error);
    };
    _0x10beab.onsuccess = _0x4bb227 => {
      a0_0x573cfd = _0x4bb227.target.result;
      _0x22b46e(a0_0x573cfd);
    };
    _0x10beab.onupgradeneeded = _0x36a057 => {
      const _0xa76161 = _0x36a057.target.result;
      const _0x56e7d8 = _0x36a057.target.transaction;
      let _0x5125d0;
      if (!_0xa76161.objectStoreNames.contains(a0_0x4453e9)) {
        _0x5125d0 = _0xa76161.createObjectStore(a0_0x4453e9, {
          keyPath: "id",
          autoIncrement: true
        });
      } else {
        _0x5125d0 = _0x56e7d8.objectStore(a0_0x4453e9);
      }
      const _0x38ff86 = {
        unique: false
      };
      function _0x512c15(_0xd343d, _0xa9e9ef, _0x35c260, _0x5f3f0c = _0x38ff86) {
        try {
          if (!_0xd343d.indexNames.contains(_0xa9e9ef)) {
            _0xd343d.createIndex(_0xa9e9ef, _0x35c260, _0x5f3f0c);
          }
        } catch (_0xf744cd) {
          console.warn("Index " + _0xa9e9ef + " might already exist:", _0xf744cd);
        }
      }
      {
        _0x512c15(_0x5125d0, "keyword", "keyword");
        _0x512c15(_0x5125d0, "name", "name");
        _0x512c15(_0x5125d0, "placeId", "placeId");
        _0x512c15(_0x5125d0, "fullAddress", "fullAddress");
        _0x512c15(_0x5125d0, "streetAddress", "streetAddress");
        _0x512c15(_0x5125d0, "city", "city");
        _0x512c15(_0x5125d0, "zip", "zip");
        _0x512c15(_0x5125d0, "municipality", "municipality");
        _0x512c15(_0x5125d0, "state", "state");
        _0x512c15(_0x5125d0, "country", "country");
        _0x512c15(_0x5125d0, "timezone", "timezone");
        _0x512c15(_0x5125d0, "latitude", "latitude");
        _0x512c15(_0x5125d0, "longitude", "longitude");
        _0x512c15(_0x5125d0, "coordinates", "coordinates");
        _0x512c15(_0x5125d0, "phone", "phone");
        _0x512c15(_0x5125d0, "phoneStandardFormat", "phoneStandardFormat");
        _0x512c15(_0x5125d0, "website", "website");
        _0x512c15(_0x5125d0, "cleanWebsiteUrl", "cleanWebsiteUrl");
        _0x512c15(_0x5125d0, "domain", "domain");
        _0x512c15(_0x5125d0, "firstCategory", "firstCategory");
        _0x512c15(_0x5125d0, "secondCategory", "secondCategory");
        _0x512c15(_0x5125d0, "claimedGoogleMyBusiness", "claimedGoogleMyBusiness");
        _0x512c15(_0x5125d0, "reviewsCount", "reviewsCount");
        _0x512c15(_0x5125d0, "averageRating", "averageRating");
        _0x512c15(_0x5125d0, "businessStatus", "businessStatus");
        _0x512c15(_0x5125d0, "kgmid", "kgmid");
        _0x512c15(_0x5125d0, "googleFeatureId", "googleFeatureId");
        _0x512c15(_0x5125d0, "cid", "cid");
        _0x512c15(_0x5125d0, "cid", "cid");
        _0x512c15(_0x5125d0, "utmSource", "utmSource");
        _0x512c15(_0x5125d0, "utmMedium", "utmMedium");
        _0x512c15(_0x5125d0, "utmCampaign", "utmCampaign");
        _0x512c15(_0x5125d0, "email1", "email1");
        _0x512c15(_0x5125d0, "email2", "email2");
        _0x512c15(_0x5125d0, "facebook", "facebook");
        _0x512c15(_0x5125d0, "instagram", "instagram");
        _0x512c15(_0x5125d0, "linkedin", "linkedin");
        _0x512c15(_0x5125d0, "youtube", "youtube");
        _0x512c15(_0x5125d0, "tiktok", "tiktok");
        _0x512c15(_0x5125d0, "twitter", "twitter");
        _0x512c15(_0x5125d0, "yelp", "yelp");
        _0x512c15(_0x5125d0, "favicon_url", "favicon_url");
        _0x512c15(_0x5125d0, "logo_url", "logo_url");
        _0x512c15(_0x5125d0, "facebook_pixel_id", "facebook_pixel_id");
        _0x512c15(_0x5125d0, "gtm_container_id", "gtm_container_id");
      }
      if (!_0xa76161.objectStoreNames.contains(a0_0x2ceaef)) {
        _0xa76161.createObjectStore(a0_0x2ceaef, {
          keyPath: "id"
        });
      }
      if (!_0xa76161.objectStoreNames.contains(a0_0x29611f)) {
        const _0x5832b8 = _0xa76161.createObjectStore(a0_0x29611f, {
          keyPath: "id",
          autoIncrement: true
        });
        _0x5832b8.createIndex("timestamp", "timestamp");
      }
      if (!_0xa76161.objectStoreNames.contains(a0_0x53ec12)) {
        _0xa76161.createObjectStore(a0_0x53ec12, {
          keyPath: "id"
        });
      }
    };
  });
}
function a0_0x580ae7() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (_0x3361ef) {
    var _0x46202f = Math.random() * 16 | 0;
    var _0x33fecf = _0x3361ef == "x" ? _0x46202f : _0x46202f & 3 | 8;
    return _0x33fecf.toString(16);
  });
}
async function a0_0x3c6036() {
  const _0xf83e57 = await a0_0x5e5524("historyUUIDMigrationDone");
  if (_0xf83e57) {
    return;
  }
  const _0x1aad75 = await a0_0x56e653();
  return new Promise((_0x19b4a2, _0x482652) => {
    const _0x41ade7 = _0x1aad75.transaction(a0_0x29611f, "readwrite");
    const _0x11076b = _0x41ade7.objectStore(a0_0x29611f);
    const _0xc3c4ff = _0x11076b.openCursor();
    _0xc3c4ff.onsuccess = _0x9c907b => {
      const _0x1a898b = _0x9c907b.target.result;
      if (_0x1a898b) {
        const _0x201c93 = _0x1a898b.value;
        if (!_0x201c93.uuid) {
          _0x201c93.uuid = a0_0x580ae7();
          _0x1a898b.update(_0x201c93);
        }
        _0x1a898b.continue();
      } else {
        a0_0xa765dd("historyUUIDMigrationDone", true);
        _0x19b4a2();
      }
    };
    _0xc3c4ff.onerror = _0x3f9655 => _0x482652("Error migrating UUIDs: " + _0x3f9655.target.error);
  });
}
async function a0_0x46d6ed(_0x486766) {
  const _0x4b417d = await a0_0x56e653();
  return new Promise((_0x27d6ef, _0x2d2813) => {
    const _0x30d289 = _0x4b417d.transaction(a0_0x29611f, "readonly");
    const _0x3976e0 = _0x30d289.objectStore(a0_0x29611f);
    const _0x40e485 = _0x3976e0.get(_0x486766);
    _0x40e485.onerror = _0xe6a2b9 => {
      _0x2d2813("Error getting history entry: " + _0xe6a2b9.target.error);
    };
    _0x40e485.onsuccess = _0x5dbd69 => {
      _0x27d6ef(_0x5dbd69.target.result || null);
    };
  });
}
async function a0_0x9a3d15(_0x1a564c, _0x260880, _0x36d4e2) {
  const _0x456245 = await a0_0x56e653();
  return new Promise((_0x4a56e9, _0x108de0) => {
    const _0x5b907a = _0x456245.transaction(a0_0x29611f, "readwrite");
    const _0x49b9de = _0x5b907a.objectStore(a0_0x29611f);
    const _0x19bcb5 = _0x49b9de.get(_0x1a564c);
    _0x19bcb5.onerror = _0x14789d => _0x108de0("Error getting history entry: " + _0x14789d.target.error);
    _0x19bcb5.onsuccess = _0x23c282 => {
      const _0x299b45 = _0x23c282.target.result;
      if (!_0x299b45) {
        _0x108de0("History entry not found");
        return;
      }
      _0x299b45.googleSheetId = _0x260880;
      _0x299b45.googleSheetUrl = _0x36d4e2;
      _0x299b45._syncStatus = "synced";
      const _0x13c3ce = _0x49b9de.put(_0x299b45);
      _0x13c3ce.onerror = _0x40e6a8 => _0x108de0("Error updating history: " + _0x40e6a8.target.error);
      _0x13c3ce.onsuccess = () => _0x4a56e9();
    };
  });
}
async function a0_0x5e5524(_0x1a1748) {
  const _0x23dab6 = a0_0x523f07[_0x1a1748] || _0x1a1748;
  const _0x1aee38 = await a0_0x56e653();
  return new Promise(_0x1300ad => {
    const _0x316d53 = _0x1aee38.transaction(a0_0x2ceaef, "readonly");
    const _0x1aea3f = _0x316d53.objectStore(a0_0x2ceaef);
    const _0x44d923 = _0x1aea3f.get(_0x23dab6);
    _0x44d923.onsuccess = () => {
      const _0x15672b = _0x44d923.result;
      if (_0x15672b && _0x15672b.data) {
        const _0x95c525 = a0_0x30916e(_0x15672b.data);
        _0x1300ad(_0x95c525);
      } else {
        _0x1300ad(null);
      }
    };
    _0x44d923.onerror = () => _0x1300ad(null);
  });
}
async function a0_0xa765dd(_0x5da992, _0x422d3a) {
  if (_0x422d3a === undefined) {
    return;
  }
  const _0x1c21e4 = a0_0x523f07[_0x5da992] || _0x5da992;
  const _0x7db998 = await a0_0x56e653();
  const _0x315be2 = a0_0x5c038c(_0x422d3a);
  return new Promise((_0x4e48fc, _0x4d4fde) => {
    const _0x1354da = _0x7db998.transaction(a0_0x2ceaef, "readwrite");
    const _0x1d06e5 = _0x1354da.objectStore(a0_0x2ceaef);
    const _0x315768 = {
      id: _0x1c21e4,
      data: _0x315be2
    };
    const _0x2911b0 = _0x1d06e5.put(_0x315768);
    _0x2911b0.onsuccess = () => {
      a0_0x1737a2(_0x5da992, _0x422d3a);
      _0x4e48fc();
    };
    _0x2911b0.onerror = _0x3f963e => _0x4d4fde("Error saving system setting: " + _0x3f963e.target.error);
  });
}
async function a0_0x1a861c(_0x4e9d2a) {
  const _0x85fec4 = a0_0x523f07[_0x4e9d2a] || _0x4e9d2a;
  const _0x532a6f = await a0_0x56e653();
  return new Promise((_0x1d0ef7, _0x52cc6a) => {
    const _0xb6b371 = _0x532a6f.transaction(a0_0x2ceaef, "readwrite");
    const _0x41927d = _0xb6b371.objectStore(a0_0x2ceaef);
    const _0x615d13 = _0x41927d.delete(_0x85fec4);
    _0x615d13.onsuccess = () => {
      a0_0x1737a2(_0x4e9d2a, null);
      _0x1d0ef7();
    };
    _0x615d13.onerror = _0x5c88c7 => _0x52cc6a("Error removing system setting: " + _0x5c88c7.target.error);
  });
}
function a0_0x1737a2(_0x146893, _0x3e79ed) {
  if (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.sendMessage) {
    try {
      const _0x44f936 = {
        action: "system_setting_changed",
        key: _0x146893,
        newValue: _0x3e79ed
      };
      chrome.runtime.sendMessage(_0x44f936).catch(() => {});
    } catch (_0x43ae74) {}
  }
}
var a0_0x3f5e29;
var a0_0x4453e9;
var a0_0x2ceaef;
var a0_0x29611f;
var a0_0x53ec12;
var a0_0x4c9274;
var a0_0x573cfd;
var a0_0x523f07;
var a0_0x10e236 = a0_0x1abc44({
  "Bolt's Google Maps Scraper 2.4.2/js/db.js"() {
    a0_0x3f5e29 = "GoogleMapsDB";
    a0_0x4453e9 = "leads";
    a0_0x2ceaef = "export";
    a0_0x29611f = "scrape_history";
    a0_0x53ec12 = "scraping_session";
    a0_0x4c9274 = 11;
    a0_0x573cfd = null;
    a0_0x523f07 = {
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
var a0_0x4de86f = {};
const a0_0x34809d = {
  authenticatedFetch: () => a0_0x4ef7b3,
  connectGoogleAccount: () => a0_0x3c448b,
  deleteSpreadsheet: () => a0_0x24e77e,
  extractSheetIdFromUrl: () => a0_0x28bf55,
  getAuthToken: () => a0_0x56e5a6,
  isGoogleConnected: () => a0_0x43b9a5,
  removeCachedToken: () => a0_0x35ec96,
  signOutGoogle: () => a0_0x464ece,
  verifySpreadsheetExists: () => a0_0x4e2320
};
a0_0x57a013(a0_0x4de86f, a0_0x34809d);
async function a0_0x5c7307() {
  return await a0_0x5e5524("googleRefreshToken");
}
async function a0_0x305b70(_0x4c62df) {
  await a0_0xa765dd("googleRefreshToken", _0x4c62df);
}
async function a0_0x16806f() {
  await a0_0x1a861c("googleRefreshToken");
}
async function a0_0x490b63() {
  return await a0_0x5e5524("googleAuthState");
}
async function a0_0x2e65b2(_0x248f5f) {
  await a0_0xa765dd("googleAuthState", _0x248f5f);
}
async function a0_0x1181e0(_0x38c4ec) {
  const _0xd2c51e = (await a0_0x490b63()) || {};
  const _0xdc33c6 = {
    ..._0xd2c51e,
    ..._0x38c4ec
  };
  const _0x110757 = _0xdc33c6;
  await a0_0x2e65b2(_0x110757);
  return _0x110757;
}
async function a0_0xa19b61() {
  await a0_0x1a861c("googleAuthState");
}
function a0_0x5c3ed1() {
  return "https://boltscraper.com/api/v2/oauth/callback";
}
async function a0_0x5c5fb9(_0x4ffb98) {
  const _0x270b40 = {
    refresh_token: _0x4ffb98
  };
  const _0x20c973 = await fetch(a0_0x2ba70a, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(_0x270b40)
  });
  if (!_0x20c973.ok) {
    const _0x5ce11c = await _0x20c973.text();
    if (_0x20c973.status === 400 || _0x20c973.status === 401) {
      await a0_0xa19b61();
      await a0_0x16806f();
    }
    throw new Error("Token refresh failed: " + _0x20c973.status + " - " + _0x5ce11c);
  }
  let _0x191137 = await _0x20c973.json();
  if (_0x191137.success && _0x191137.tokens) {
    _0x191137 = _0x191137.tokens;
  }
  const _0x25d3e1 = _0x191137.expires_in || 3600;
  await a0_0x1181e0({
    accessToken: _0x191137.access_token,
    tokenExpiry: Date.now() + _0x25d3e1 * 1000 - 60000
  });
  return _0x191137.access_token;
}
async function a0_0x56e5a6(_0x328323 = true) {
  const _0x3ac812 = await a0_0x490b63().catch(() => null);
  if (_0x3ac812?.accessToken && _0x3ac812?.tokenExpiry && Date.now() < _0x3ac812.tokenExpiry) {
    return _0x3ac812.accessToken;
  }
  let _0xb9f8f2 = await a0_0x5c7307().catch(() => null);
  if (!_0xb9f8f2) {
    const {
      googleRefreshToken: _0x469931
    } = await chrome.storage.local.get(["googleRefreshToken"]);
    if (_0x469931) {
      try {
        await a0_0x305b70(_0x469931);
        await chrome.storage.local.remove(["googleRefreshToken"]).catch(() => {});
        _0xb9f8f2 = _0x469931;
      } catch (_0x5802e0) {
        _0xb9f8f2 = _0x469931;
      }
    }
  }
  if (_0xb9f8f2) {
    try {
      const _0x505cdc = await a0_0x5c5fb9(_0xb9f8f2);
      return _0x505cdc;
    } catch (_0x28c300) {
      console.warn("[Auth] Refresh token failed, may need re-login:", _0x28c300.message);
    }
  }
  if (!_0x328323) {
    throw new Error("No valid token and interactive mode is off");
  }
  const _0x580651 = Math.random().toString(36).substring(2, 15);
  await a0_0xa765dd("oauthState", _0x580651);
  const _0x5cc48d = a0_0x5c3ed1();
  const _0x51e1ca = "https://accounts.google.com/o/oauth2/v2/auth?client_id=" + encodeURIComponent(a0_0x24b0f7) + "&response_type=code&redirect_uri=" + encodeURIComponent(_0x5cc48d) + "&scope=" + encodeURIComponent(a0_0xbc4974) + "&access_type=offline&state=" + encodeURIComponent(_0x580651) + "&prompt=consent";
  return new Promise((_0x5849b6, _0x350ae7) => {
    const _0x4f0123 = 600;
    const _0x110b08 = 750;
    const _0x316786 = Math.round((screen.width - _0x4f0123) / 2);
    const _0x40c84f = Math.round((screen.height - _0x110b08) / 2);
    const _0x5a3f10 = {
      url: _0x51e1ca,
      type: "popup",
      width: _0x4f0123,
      height: _0x110b08,
      left: _0x316786,
      top: _0x40c84f,
      focused: true
    };
    chrome.windows.create(_0x5a3f10, _0x1dcc31 => {
      const _0x72a502 = _0x1dcc31.id;
      const _0x3d632a = async function (_0x499e52, _0x3a90cf, _0x3aa78d) {
        if (_0x499e52.action === "oauthTokenResult" && _0x499e52.state === _0x580651) {
          chrome.runtime.onMessage.removeListener(_0x3d632a);
          chrome.windows.remove(_0x72a502).catch(() => {});
          if (_0x499e52.error) {
            _0x350ae7(new Error(_0x499e52.error));
            return;
          }
          const _0x9ba9ed = _0x499e52.tokens;
          const _0x25c6b2 = _0x9ba9ed.expires_in || 3600;
          try {
            if (_0x9ba9ed.refresh_token) {
              await a0_0x305b70(_0x9ba9ed.refresh_token);
            }
            await a0_0x1181e0({
              accessToken: _0x9ba9ed.access_token,
              tokenExpiry: Date.now() + _0x25c6b2 * 1000 - 60000
            });
            await a0_0x1a861c("oauthState");
            _0x5849b6(_0x9ba9ed.access_token);
          } catch (_0x404307) {
            _0x350ae7(_0x404307);
          }
        }
      };
      chrome.runtime.onMessage.addListener(_0x3d632a);
      const _0x5a7c33 = function (_0x106154) {
        if (_0x106154 === _0x72a502) {
          chrome.windows.onRemoved.removeListener(_0x5a7c33);
          chrome.runtime.onMessage.removeListener(_0x3d632a);
          _0x350ae7(new Error("Authorization window was closed by user"));
        }
      };
      chrome.windows.onRemoved.addListener(_0x5a7c33);
    });
  });
}
async function a0_0x35ec96(_0x10c067) {
  await a0_0xa19b61();
  await a0_0x16806f();
  await a0_0x229657();
  if (_0x10c067) {
    await fetch("https://accounts.google.com/o/oauth2/revoke?token=" + _0x10c067).catch(() => {});
  }
}
async function a0_0x464ece() {
  try {
    const _0xac3e1d = await a0_0x490b63();
    const _0x5701ab = _0xac3e1d?.accessToken;
    if (_0x5701ab) {
      await a0_0x35ec96(_0x5701ab);
    }
    await chrome.storage.local.remove(["googleUserEmail", "googleUserName", "googleConnected", "googleAccessToken", "googleTokenExpiry", "googleRefreshToken"]);
    return {
      success: true
    };
  } catch (_0x35bbbd) {
    const _0x795511 = {
      success: false,
      error: _0x35bbbd.message
    };
    return _0x795511;
  }
}
async function a0_0x4e2151(_0x45d82e) {
  const _0x1d26df = {
    Authorization: "Bearer " + _0x45d82e
  };
  const _0xdb109a = {
    headers: _0x1d26df
  };
  const _0x325da2 = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", _0xdb109a);
  if (!_0x325da2.ok) {
    throw new Error("Failed to get user profile: " + _0x325da2.status);
  }
  return _0x325da2.json();
}
async function a0_0x3c448b() {
  try {
    const _0x338a10 = await a0_0x56e5a6(true);
    const _0x5c0ad1 = await a0_0x4e2151(_0x338a10);
    const _0x3a63fb = {
      connected: true,
      userEmail: _0x5c0ad1.email,
      userName: _0x5c0ad1.name || _0x5c0ad1.email
    };
    await a0_0x1181e0(_0x3a63fb);
    const _0x302fe4 = {
      success: true,
      email: _0x5c0ad1.email,
      name: _0x5c0ad1.name || _0x5c0ad1.email
    };
    return _0x302fe4;
  } catch (_0x164c6a) {
    const _0xadcf53 = {
      success: false,
      error: _0x164c6a.message
    };
    return _0xadcf53;
  }
}
async function a0_0x4ef7b3(_0x257646, _0x3a5229 = {}) {
  let _0x4f173e = await a0_0x56e5a6(false).catch(() => null);
  if (!_0x4f173e) {
    _0x4f173e = await a0_0x56e5a6(true);
  }
  const _0x391730 = async _0x1f04c0 => {
    const _0x52ff92 = {
      Authorization: "Bearer " + _0x1f04c0,
      "Content-Type": "application/json",
      ...(_0x3a5229.headers || {})
    };
    const _0x1f30a8 = _0x52ff92;
    const _0x65b594 = {
      ..._0x3a5229
    };
    _0x65b594.headers = _0x1f30a8;
    return fetch(_0x257646, _0x65b594);
  };
  let _0x45b84b = await _0x391730(_0x4f173e);
  if (_0x45b84b.status === 401) {
    await a0_0x35ec96(_0x4f173e);
    _0x4f173e = await a0_0x56e5a6(true);
    _0x45b84b = await _0x391730(_0x4f173e);
  }
  return _0x45b84b;
}
async function a0_0x229657() {
  await a0_0x1a861c("googleConnected");
  await a0_0x1a861c("googleUserEmail");
  await a0_0x1a861c("googleUserName");
}
async function a0_0x43b9a5() {
  try {
    const _0x12bfc4 = await a0_0x490b63().catch(() => null);
    if (_0x12bfc4?.connected && _0x12bfc4?.userEmail) {
      return {
        connected: true,
        email: _0x12bfc4.userEmail
      };
    }
    const _0x383d11 = await a0_0x5e5524("googleConnected");
    const _0x397c76 = await a0_0x5e5524("googleUserEmail");
    if (_0x383d11 === "true" && _0x397c76) {
      const _0xc8338b = {
        connected: true,
        email: _0x397c76
      };
      return _0xc8338b;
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
async function a0_0x24e77e(_0x19e7f6) {
  const _0x43fdc1 = await a0_0x4ef7b3(a0_0x463131 + "/" + _0x19e7f6, {
    method: "DELETE"
  });
  return _0x43fdc1.ok || _0x43fdc1.status === 404;
}
async function a0_0x4e2320(_0x16fbfe) {
  if (!_0x16fbfe) {
    return false;
  }
  try {
    const _0x308148 = await a0_0x4ef7b3(a0_0x463131 + "/" + _0x16fbfe + "?fields=id,trashed", {
      method: "GET"
    });
    if (!_0x308148.ok) {
      return false;
    }
    const _0x5ebc6f = await _0x308148.json();
    return !_0x5ebc6f.trashed;
  } catch (_0x215ec9) {
    console.error("[Sheets] Error verifying sheet existence:", _0x215ec9);
    return false;
  }
}
function a0_0x28bf55(_0x9fb46f) {
  if (!_0x9fb46f) {
    return null;
  }
  const _0x3315cb = _0x9fb46f.match(/\/d\/([a-zA-Z0-9-_]+)/);
  if (_0x3315cb) {
    return _0x3315cb[1];
  } else {
    return null;
  }
}
var a0_0x463131;
var a0_0x24b0f7;
var a0_0x2ba70a;
var a0_0xbc4974;
var a0_0x2c50c6 = a0_0x1abc44({
  "Bolt's Google Maps Scraper 2.4.2/core/google-sheets.js"() {
    a0_0x10e236();
    a0_0x463131 = "https://www.googleapis.com/drive/v3/files";
    a0_0x24b0f7 = "783836397027-f1ku243ko1r8drolcmmrlsa02ce0kheh.apps.googleusercontent.com";
    a0_0x2ba70a = "https://boltscraper.com/api/v2/oauth/refresh";
    a0_0xbc4974 = ["https://www.googleapis.com/auth/drive.file", "https://www.googleapis.com/auth/userinfo.email", "https://www.googleapis.com/auth/userinfo.profile"].join(" ");
  }
});
a0_0x10e236();
a0_0x2c50c6();
a0_0x10e236();
var a0_0x561774 = "https://www.googleapis.com/drive/v3/files";
var a0_0x594c9d = "https://www.googleapis.com/upload/drive/v3/files";
var a0_0x2fc6a5 = "BoltScraper";
var a0_0x23b4ee = "google-maps-scraper";
var a0_0x1b9e70 = "history";
async function a0_0x466a85(_0x327434, _0xa331ed = {}, _0x4b1687 = false) {
  let _0x52b40f = await a0_0x56e5a6(false).catch(() => null);
  if (!_0x52b40f) {
    if (!_0x4b1687) {
      throw new Error("No valid token — user needs to re-authenticate in Settings");
    }
    _0x52b40f = await a0_0x56e5a6(true);
  }
  const _0x444b46 = async _0x58631c => {
    const _0x9bd68c = {
      Authorization: "Bearer " + _0x58631c,
      ...(_0xa331ed.headers || {})
    };
    const _0x14bd7b = _0x9bd68c;
    const _0x1ec571 = {
      ..._0xa331ed
    };
    _0x1ec571.headers = _0x14bd7b;
    return fetch(_0x327434, _0x1ec571);
  };
  let _0x44b9ee = await _0x444b46(_0x52b40f);
  if (_0x44b9ee.status === 401) {
    const {
      removeCachedToken: _0x4bdab9
    } = await Promise.resolve().then(() => {
      a0_0x2c50c6();
      return a0_0x4de86f;
    });
    await _0x4bdab9(_0x52b40f);
    _0x52b40f = await a0_0x56e5a6(false).catch(() => null);
    if (_0x52b40f) {
      _0x44b9ee = await _0x444b46(_0x52b40f);
    } else if (_0x4b1687) {
      _0x52b40f = await a0_0x56e5a6(true);
      _0x44b9ee = await _0x444b46(_0x52b40f);
    } else {
      throw new Error("Token expired — user needs to re-authenticate in Settings");
    }
  }
  if (_0x44b9ee.status === 403) {
    const _0x281dac = await _0x44b9ee.clone().text().catch(() => "");
    const _0x4253a8 = /insufficientPermissions|ACCESS_TOKEN_SCOPE_INSUFFICIENT|insufficient authentication scopes/i.test(_0x281dac);
    if (_0x4253a8) {
      if (!_0x4b1687) {
        throw new Error("Google Drive permission is missing. Reconnect Google in Settings and allow Drive access.");
      }
      await a0_0x3c448b();
      const _0x4fc67e = (await a0_0x56e5a6(false).catch(() => null)) || (await a0_0x56e5a6(true));
      _0x44b9ee = await _0x444b46(_0x4fc67e);
      if (_0x44b9ee.status === 403) {
        throw new Error("Google Drive permission is missing. Please reconnect Google in Settings and allow Drive access.");
      }
    }
  }
  return _0x44b9ee;
}
async function a0_0x27dabf(_0x5b26b6, _0x51a892 = null, _0x4e9ac5 = false) {
  let _0x24bfed = "name='" + _0x5b26b6 + "' and mimeType='application/vnd.google-apps.folder' and trashed=false";
  if (_0x51a892) {
    _0x24bfed += " and '" + _0x51a892 + "' in parents";
  } else {
    _0x24bfed += " and 'root' in parents";
  }
  const _0x340c20 = a0_0x561774 + "?q=" + encodeURIComponent(_0x24bfed) + "&fields=files(id,name)&spaces=drive";
  const _0x5eb6ad = await a0_0x466a85(_0x340c20, {}, _0x4e9ac5);
  if (!_0x5eb6ad.ok) {
    return null;
  }
  const _0x47eabb = await _0x5eb6ad.json();
  if (_0x47eabb.files && _0x47eabb.files.length > 0) {
    return _0x47eabb.files[0].id;
  } else {
    return null;
  }
}
async function a0_0x474377(_0x334b68, _0x52817c = null, _0x18a025 = false) {
  const _0x3485ee = {
    name: _0x334b68,
    mimeType: "application/vnd.google-apps.folder"
  };
  const _0x1f7a3c = _0x3485ee;
  if (_0x52817c) {
    _0x1f7a3c.parents = [_0x52817c];
  }
  const _0xe56090 = await a0_0x466a85(a0_0x561774, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(_0x1f7a3c)
  }, _0x18a025);
  if (!_0xe56090.ok) {
    const _0x534118 = await _0xe56090.text();
    throw new Error("Failed to create folder: " + _0xe56090.status + " - " + _0x534118);
  }
  const _0x2f9467 = await _0xe56090.json();
  return _0x2f9467.id;
}
async function a0_0x267c46(_0x2d0b9e = false) {
  const _0x2a544c = await a0_0x5e5524("driveHistoryFolderId");
  if (_0x2a544c) {
    const _0x47003b = a0_0x561774 + "/" + _0x2a544c + "?fields=id,trashed";
    try {
      const _0x53b612 = await a0_0x466a85(_0x47003b, {}, _0x2d0b9e);
      if (_0x53b612.ok) {
        const _0x241b18 = await _0x53b612.json();
        if (!_0x241b18.trashed) {
          return _0x2a544c;
        }
      }
    } catch (_0x9811e5) {}
  }
  let _0x56ba51 = await a0_0x27dabf(a0_0x2fc6a5, null, _0x2d0b9e);
  if (!_0x56ba51) {
    _0x56ba51 = await a0_0x474377(a0_0x2fc6a5, null, _0x2d0b9e);
  }
  let _0x55d324 = await a0_0x27dabf(a0_0x23b4ee, _0x56ba51, _0x2d0b9e);
  if (!_0x55d324) {
    _0x55d324 = await a0_0x474377(a0_0x23b4ee, _0x56ba51, _0x2d0b9e);
  }
  let _0x2d66db = await a0_0x27dabf(a0_0x1b9e70, _0x55d324, _0x2d0b9e);
  if (!_0x2d66db) {
    _0x2d66db = await a0_0x474377(a0_0x1b9e70, _0x55d324, _0x2d0b9e);
  }
  await a0_0xa765dd("driveHistoryFolderId", _0x2d66db);
  return _0x2d66db;
}
function a0_0x115a72(_0x1642df, _0x396c6d, _0x28e121, _0x56f5d0, _0x24f2f8 = "") {
  const _0x26b27a = new Date(_0x396c6d).toLocaleString();
  let _0x297a2c = _0x24f2f8 ? _0x24f2f8.replace(/[^a-zA-Z0-9 -]/g, "").trim().substring(0, 50) : "";
  const _0x5115e7 = _0x297a2c ? _0x297a2c + " (" + _0x1642df + ")" : "Session (" + _0x1642df + ")";
  return _0x5115e7 + " - " + _0x28e121 + " keywords - " + _0x56f5d0 + " leads - " + _0x26b27a;
}
async function a0_0x209615(_0x319935, _0x10c632 = null) {
  try {
    let _0x7c43bc = await a0_0x377667(_0x319935);
    if (!_0x7c43bc) {
      const _0x470245 = _0x319935._driveFileId || _0x319935.googleSheetId || null;
      if (_0x470245) {
        try {
          const _0x19c0ed = await a0_0x466a85(a0_0x561774 + "/" + _0x470245 + "?fields=id,trashed", {}, true);
          if (_0x19c0ed.ok) {
            const _0x37b4bc = await _0x19c0ed.json();
            if (!_0x37b4bc.trashed) {
              _0x7c43bc = _0x470245;
            }
          }
        } catch (_0x4280c7) {}
      }
    }
    if (_0x10c632) {
      _0x10c632({
        status: "Preparing Drive Sync...",
        percent: 10
      });
    }
    const _0x4888ef = {
      sessionUUID: _0x319935.uuid,
      localId: String(_0x319935.id),
      timestamp: typeof _0x319935.timestamp === "number" ? new Date(_0x319935.timestamp).toISOString() : _0x319935.timestamp,
      keywordCount: String(_0x319935.keywordCount || 0),
      leadCount: String((_0x319935.leads || []).length),
      note: _0x319935.note || "",
      scraper: "bolt-google-maps",
      format: "canonical-csv"
    };
    const _0x42a32a = await a0_0x2f5671(_0x319935.leads || [], Object.keys(_0x319935.leads[0] || {}), {}, a0_0x115a72(_0x319935.id, _0x319935.timestamp, _0x319935.keywordCount, (_0x319935.leads || []).length, _0x319935.note), null, _0x10c632, _0x7c43bc, _0x4888ef);
    if (!_0x42a32a.success) {
      throw new Error(_0x42a32a.error);
    }
    const _0x34c2a6 = {
      success: true,
      fileId: _0x42a32a.spreadsheetId,
      url: _0x42a32a.url
    };
    return _0x34c2a6;
  } catch (_0x4e207c) {
    console.error("[Drive Sync] Upload failed:", _0x4e207c);
    const _0x4ce2ea = {
      success: false,
      error: _0x4e207c.message
    };
    return _0x4ce2ea;
  }
}
async function a0_0x377667(_0x3378b6) {
  try {
    const _0x49a256 = await a0_0x267c46();
    let _0x45d954 = null;
    const _0x3ab95a = [];
    if (_0x3378b6.uuid) {
      _0x3ab95a.push("appProperties has { key='sessionUUID' and value='" + _0x3378b6.uuid + "' } and appProperties has { key='scraper' and value='bolt-google-maps' }");
    }
    if (_0x3378b6.id) {
      _0x3ab95a.push("appProperties has { key='localId' and value='" + String(_0x3378b6.id) + "' } and appProperties has { key='scraper' and value='bolt-google-maps' }");
    }
    if (_0x3ab95a.length === 0) {
      return null;
    }
    do {
      const _0x26059d = _0x3ab95a.length === 1 ? _0x3ab95a[0] : "(" + _0x3ab95a.join(" or ") + ")";
      const _0x400360 = _0x26059d + " and '" + _0x49a256 + "' in parents and trashed=false";
      const _0x284c15 = a0_0x561774 + "?q=" + encodeURIComponent(_0x400360) + "&fields=nextPageToken,files(id,name)";
      const _0x4753d6 = await a0_0x466a85(_0x284c15, {}, false);
      if (!_0x4753d6.ok) {
        return null;
      }
      const _0x5278c4 = await _0x4753d6.json();
      if (_0x5278c4.files && _0x5278c4.files.length > 0) {
        return _0x5278c4.files[0].id;
      }
      _0x45d954 = _0x5278c4.nextPageToken;
    } while (_0x45d954);
    return null;
  } catch (_0x5f0aae) {
    return null;
  }
}
function a0_0x4a6f25(_0x5ac0af, _0x1bdb5d, _0x21626e) {
  const _0xc089ea = _0x1bdb5d.map(_0x2d1709 => "\"" + (_0x21626e[_0x2d1709] || _0x2d1709).replace(/"/g, "\"\"") + "\"").join(",");
  const _0x2e6af0 = _0x5ac0af.map(_0x138b5d => _0x1bdb5d.map(_0x574b2d => {
    let _0x55a0ec = _0x138b5d[_0x574b2d];
    if (_0x55a0ec === null || _0x55a0ec === undefined) {
      return "\"\"";
    }
    if (typeof _0x55a0ec === "object") {
      _0x55a0ec = JSON.stringify(_0x55a0ec);
    }
    if (typeof _0x55a0ec === "string") {
      _0x55a0ec = _0x55a0ec.replace(/\r?\n|\r/g, " ");
    }
    return "\"" + String(_0x55a0ec).replace(/"/g, "\"\"") + "\"";
  }).join(","));
  return [_0xc089ea, ..._0x2e6af0].join("\r\n");
}
async function a0_0xf5cee0(_0x255b34, _0x426d4f, _0x5d8cda, _0x15a422 = null, _0x4384fc = null, _0x6aa28f = null, _0x4b58f9 = false) {
  const _0x15b838 = new Blob([_0x255b34]).size;
  const _0x24710c = _0x15b838 > 8388608;
  const _0x4d956a = _0x24710c || _0x4b58f9 ? "text/csv" : "application/vnd.google-apps.spreadsheet";
  const _0x5c2b60 = _0x4d956a === "text/csv" ? _0x426d4f.endsWith(".csv") ? _0x426d4f : _0x426d4f + ".csv" : _0x426d4f.replace(".csv", "");
  const _0x2e1e88 = _0x4384fc ? a0_0x594c9d + "/" + _0x4384fc + "?uploadType=resumable&fields=id,name,webViewLink,mimeType" : a0_0x594c9d + "?uploadType=resumable&fields=id,name,webViewLink,mimeType";
  const _0x12542b = {
    name: _0x5c2b60,
    mimeType: _0x4d956a
  };
  const _0x405dfc = _0x12542b;
  if (_0x6aa28f) {
    _0x405dfc.appProperties = _0x6aa28f;
  }
  const _0x5c3ffa = {
    ..._0x405dfc
  };
  const _0x5e2602 = _0x5c3ffa;
  if (!_0x4384fc) {
    _0x5e2602.parents = [_0x5d8cda];
  }
  let _0x2d5c3f = await a0_0x466a85(_0x2e1e88, {
    method: _0x4384fc ? "PATCH" : "POST",
    headers: {
      "X-Upload-Content-Type": "text/csv",
      "Content-Type": "application/json; charset=UTF-8"
    },
    body: JSON.stringify(_0x5e2602)
  }, true);
  if (!_0x2d5c3f.ok && (_0x2d5c3f.status === 404 || _0x2d5c3f.status === 400) && _0x4384fc) {
    console.warn("[Drive] File " + _0x4384fc + " failed for update (" + _0x2d5c3f.status + "). Falling back to clean upload.");
    const _0x298d01 = _0x5d8cda || (await a0_0x267c46(true));
    _0x5e2602.parents = [_0x298d01];
    _0x2d5c3f = await a0_0x466a85(a0_0x594c9d + "?uploadType=resumable&fields=id,name,webViewLink,mimeType", {
      method: "POST",
      headers: {
        "X-Upload-Content-Type": "text/csv",
        "Content-Type": "application/json; charset=UTF-8"
      },
      body: JSON.stringify(_0x5e2602)
    }, true);
  }
  if (!_0x2d5c3f.ok) {
    throw new Error("Failed to initialize resumable upload: " + _0x2d5c3f.status);
  }
  const _0x57bbb5 = _0x2d5c3f.headers.get("Location");
  if (!_0x57bbb5) {
    throw new Error("No upload URL returned from Google");
  }
  if (_0x15a422) {
    _0x15a422({
      status: "Saving in Cloud...",
      percent: 10
    });
  }
  const _0x169a8c = await a0_0x57eebc(_0x57bbb5, _0x255b34, "text/csv", _0x388973 => {
    if (_0x15a422) {
      _0x15a422({
        status: "Saving in Cloud...",
        percent: 10 + Math.floor(_0x388973 * 0.85)
      });
    }
  });
  if (_0x15a422) {
    _0x15a422({
      status: "Saving in Cloud...",
      percent: 100
    });
  }
  const _0x4082a8 = {
    success: true,
    spreadsheetId: _0x169a8c.id,
    url: _0x169a8c.webViewLink,
    mimeType: _0x169a8c.mimeType
  };
  return _0x4082a8;
}
async function a0_0x57eebc(_0x9207bc, _0x4f8b9a, _0x18b3d5, _0x1b321e = null) {
  const _0x38fa41 = 5242880;
  const _0x5eedde = {
    type: _0x18b3d5
  };
  const _0x2f7137 = new Blob([_0x4f8b9a], _0x5eedde);
  const _0x17c60c = _0x2f7137.size;
  let _0x276f0e = 0;
  while (_0x276f0e < _0x17c60c) {
    const _0x5459c9 = Math.min(_0x276f0e + _0x38fa41, _0x17c60c);
    const _0x4550c5 = _0x2f7137.slice(_0x276f0e, _0x5459c9);
    const _0x26f9c3 = "bytes " + _0x276f0e + "-" + (_0x5459c9 - 1) + "/" + _0x17c60c;
    const _0x4e8de9 = {
      "Content-Range": _0x26f9c3,
      "Content-Type": _0x18b3d5
    };
    const _0x2f37af = await fetch(_0x9207bc, {
      method: "PUT",
      headers: _0x4e8de9,
      body: _0x4550c5
    });
    if (_0x2f37af.status === 308 || _0x2f37af.ok && _0x5459c9 === _0x17c60c) {
      _0x276f0e = _0x5459c9;
      if (_0x1b321e) {
        _0x1b321e(Math.floor(_0x276f0e / _0x17c60c * 100));
      }
      if (_0x2f37af.ok && _0x5459c9 === _0x17c60c) {
        return await _0x2f37af.json();
      }
    } else {
      const _0x1dc27e = await _0x2f37af.text();
      throw new Error("Chunked upload failed at " + _0x276f0e + " bytes: " + _0x2f37af.status + " - " + _0x1dc27e);
    }
  }
}
async function a0_0x2f5671(_0x24827e, _0x414a84, _0x1f12ac, _0x5364b6, _0x31156a = null, _0xe7b7bf = null, _0x422ce3 = null, _0x167577 = null, _0x47dc93 = false) {
  try {
    if (_0xe7b7bf) {
      _0xe7b7bf({
        status: "Preparing data...",
        percent: 10
      });
    }
    const _0x345134 = a0_0x4a6f25(_0x24827e, _0x414a84, _0x1f12ac);
    const _0x457990 = _0x5364b6.endsWith(".csv") ? _0x5364b6.replace(".csv", "") : _0x5364b6;
    if (!_0x31156a && !_0x422ce3) {
      _0x31156a = await a0_0x267c46(true);
    }
    const _0x4372f2 = new Blob([_0x345134]).size;
    if (_0x4372f2 > 8388608 || _0x47dc93) {
      return await a0_0xf5cee0(_0x345134, _0x457990, _0x31156a, _0xe7b7bf, _0x422ce3, _0x167577, _0x47dc93);
    }
    if (_0xe7b7bf) {
      _0xe7b7bf({
        status: "Saving in Cloud...",
        percent: 30
      });
    }
    const _0x370c10 = {
      name: _0x457990,
      mimeType: "application/vnd.google-apps.spreadsheet"
    };
    const _0x1d7747 = _0x370c10;
    if (_0x167577) {
      _0x1d7747.appProperties = _0x167577;
    }
    if (_0x31156a && !_0x422ce3) {
      _0x1d7747.parents = [_0x31156a];
    }
    const _0x2f5732 = "-------BoltScraperConversionBoundary";
    const _0x23f323 = "--" + _0x2f5732 + "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" + JSON.stringify(_0x1d7747) + "\r\n--" + _0x2f5732 + "\r\nContent-Type: text/csv\r\n\r\n" + _0x345134 + "\r\n--" + _0x2f5732 + "--";
    const _0x5f2afc = _0x422ce3 ? a0_0x594c9d + "/" + _0x422ce3 + "?uploadType=multipart&fields=id,name,webViewLink,mimeType" : a0_0x594c9d + "?uploadType=multipart&fields=id,name,webViewLink,mimeType";
    const _0x36466c = {
      "Content-Type": "multipart/related; boundary=" + _0x2f5732
    };
    const _0x954f55 = await a0_0x466a85(_0x5f2afc, {
      method: _0x422ce3 ? "PATCH" : "POST",
      headers: _0x36466c,
      body: _0x23f323
    }, true);
    if (!_0x954f55.ok) {
      if (_0x422ce3 && (_0x954f55.status === 400 || _0x954f55.status === 404)) {
        console.warn("[Drive] PATCH failed (" + _0x954f55.status + ") for " + _0x422ce3 + ". Falling back to clean POST.");
        _0x1d7747.parents = [_0x31156a || (await a0_0x267c46(true))];
        const _0x425a26 = "--" + _0x2f5732 + "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" + JSON.stringify(_0x1d7747) + "\r\n--" + _0x2f5732 + "\r\nContent-Type: text/csv\r\n\r\n" + _0x345134 + "\r\n--" + _0x2f5732 + "--";
        const _0x279f7a = {
          "Content-Type": "multipart/related; boundary=" + _0x2f5732
        };
        const _0x142e45 = await a0_0x466a85(a0_0x594c9d + "?uploadType=multipart&fields=id,name,webViewLink,mimeType", {
          method: "POST",
          headers: _0x279f7a,
          body: _0x425a26
        }, true);
        if (!_0x142e45.ok) {
          const _0x455d08 = await _0x142e45.text();
          throw new Error("Conversion failed: " + _0x142e45.status + " - " + _0x455d08);
        }
        const _0x3ecd1e = await _0x142e45.json();
        if (_0xe7b7bf) {
          _0xe7b7bf({
            status: "Export complete!",
            percent: 100
          });
        }
        const _0xeb9870 = {
          success: true,
          spreadsheetId: _0x3ecd1e.id,
          url: _0x3ecd1e.webViewLink
        };
        return _0xeb9870;
      }
      const _0x3f6817 = await _0x954f55.text();
      throw new Error("Conversion failed: " + _0x954f55.status + " - " + _0x3f6817);
    }
    const _0x401a5f = await _0x954f55.json();
    if (_0xe7b7bf) {
      _0xe7b7bf({
        status: "Export complete!",
        percent: 100
      });
    }
    const _0x278f40 = {
      success: true,
      spreadsheetId: _0x401a5f.id,
      url: _0x401a5f.webViewLink
    };
    return _0x278f40;
  } catch (_0x3a7ed8) {
    console.error("[Drive] Spreadsheet conversion error:", _0x3a7ed8);
    const _0x5921b2 = {
      success: false,
      error: _0x3a7ed8.message
    };
    return _0x5921b2;
  }
}
a0_0x2c50c6();
var a0_0x4882c7 = null;
var a0_0x295f68 = {};
function a0_0x55679e(_0x9b27e8, _0x59d4ab, _0x5de29b, _0x12ac1d, _0x4ea88e) {
  if (_0x4ea88e >= 100 || _0x4ea88e === -1) {
    delete a0_0x295f68[_0x9b27e8];
  } else {
    const _0x344ef7 = {
      type: _0x59d4ab,
      status: _0x12ac1d,
      percent: _0x4ea88e,
      sessionId: _0x5de29b
    };
    a0_0x295f68[_0x9b27e8] = _0x344ef7;
  }
  chrome.tabs.query({
    url: chrome.runtime.getURL("html/newtab.html")
  }, _0x33aa10 => {
    _0x33aa10.forEach(_0x169f76 => {
      const _0x11d55d = {
        action: "syncProgress",
        taskId: _0x9b27e8,
        taskType: _0x59d4ab,
        sessionId: _0x5de29b,
        status: _0x12ac1d,
        percent: _0x4ea88e
      };
      chrome.tabs.sendMessage(_0x169f76.id, _0x11d55d).catch(() => {});
    });
  });
}
var a0_0x268487 = {};
var a0_0x25d0e6 = false;
var a0_0x205f73 = null;
var a0_0x1adef5 = 0;
var a0_0x17aaf1 = 0;
var a0_0x498def = "7876748805:AAGER9Fc8ZLoKrUxEB_PfCLrhOCuV18WUhc";
var a0_0x460809 = "https://api.telegram.org/bot" + a0_0x498def;
var a0_0x20f697 = 7000;
var a0_0xd6aff8 = "https://api.telegram.org/file/bot" + a0_0x498def;
var a0_0x266a5b = {};
chrome.tabs.onRemoved.addListener(_0x1e793b => {
  if (a0_0x266a5b[_0x1e793b]) {
    const _0x1e2c37 = a0_0x266a5b[_0x1e793b];
    const _0x130cdc = {
      action: "captchaTabClosed",
      captchaTabId: _0x1e793b
    };
    chrome.tabs.sendMessage(_0x1e2c37, _0x130cdc).catch(() => {});
    delete a0_0x266a5b[_0x1e793b];
  }
  if (_0x1e793b === a0_0x4882c7) {
    a0_0x4882c7 = null;
    a0_0x585155();
  }
  if (a0_0x268487[_0x1e793b]) {
    delete a0_0x268487[_0x1e793b];
  }
  if (Object.keys(a0_0x268487).length === 0) {
    a0_0x585155();
  }
});
chrome.action.onClicked.addListener(_0x83b5ce => {
  a0_0x3f72de(_0x83b5ce?.windowId);
});
function a0_0x3f72de(_0x3742dc = null) {
  const _0x2aad95 = chrome.runtime.getURL("html/newtab.html");
  const _0x11acd3 = {
    url: _0x2aad95
  };
  chrome.tabs.query(_0x11acd3, _0x3f314a => {
    if (_0x3f314a && _0x3f314a.length > 0) {
      const _0x3cec75 = _0x3f314a[0];
      chrome.tabs.update(_0x3cec75.id, {
        active: true
      });
      if (_0x3742dc && _0x3cec75.windowId !== _0x3742dc) {
        chrome.windows.update(_0x3cec75.windowId, {
          focused: true
        });
      } else if (_0x3cec75.windowId) {
        chrome.windows.update(_0x3cec75.windowId, {
          focused: true
        });
      }
      a0_0x4882c7 = _0x3cec75.id;
      a0_0x268487[_0x3cec75.id] = "Bolt Scraper";
      for (let _0x473e0a = 1; _0x473e0a < _0x3f314a.length; _0x473e0a++) {
        chrome.tabs.remove(_0x3f314a[_0x473e0a].id).catch(() => {});
      }
    } else {
      const _0x1723ad = {
        url: _0x2aad95
      };
      chrome.tabs.create(_0x1723ad, _0x2e5b22 => {
        a0_0x4882c7 = _0x2e5b22.id;
        a0_0x268487[_0x2e5b22.id] = "Bolt Scraper";
      });
    }
  });
}
chrome.commands.onCommand.addListener(async _0x17e90f => {
  if (_0x17e90f !== "open-bolts-scraper") {
    return;
  }
  try {
    const _0x281f49 = await a0_0x5e5524("ctrlBShortcutEnabled");
    if (_0x281f49 === false) {
      return;
    }
  } catch (_0x856569) {}
  a0_0x3f72de(null);
});
chrome.runtime.onInstalled.addListener(() => {
  if (a0_0x3c6036) {
    a0_0x3c6036().catch(console.error);
  }
});
chrome.alarms.create("keepAlive", {
  periodInMinutes: 0.5
});
chrome.alarms.onAlarm.addListener(_0x3ed6cc => {
  if (_0x3ed6cc.name === "keepAlive") {
    a0_0x5e5524("keepAlivePing").then(() => {}).catch(() => {});
  }
});
var a0_0x9374d5;
async function a0_0x78f1ae(_0x3f6a7a) {
  if (await a0_0x568418(_0x3f6a7a)) {
    return;
  }
  if (a0_0x9374d5) {
    await a0_0x9374d5;
  } else {
    const _0x4704b7 = {
      url: _0x3f6a7a,
      reasons: ["DOM_PARSER"],
      justification: "Scrape Google Maps using DOM context"
    };
    a0_0x9374d5 = chrome.offscreen.createDocument(_0x4704b7);
    await a0_0x9374d5;
    a0_0x9374d5 = null;
  }
}
async function a0_0x568418(_0x4efdf8) {
  if ("getContexts" in chrome.runtime) {
    const _0xafd84 = await chrome.runtime.getContexts({
      contextTypes: ["OFFSCREEN_DOCUMENT"],
      documentUrls: [chrome.runtime.getURL(_0x4efdf8)]
    });
    return _0xafd84.length > 0;
  } else {
    const _0x4281ae = await clients.matchAll();
    return _0x4281ae.some(_0x43e37c => _0x43e37c.url === chrome.runtime.getURL(_0x4efdf8));
  }
}
chrome.runtime.onMessage.addListener((_0x4e7d6d, _0x3d60eb, _0x6571be) => {
  if (_0x4e7d6d.action === "ensureOffscreen") {
    const _0x52eac3 = {
      success: true
    };
    a0_0x78f1ae("html/export.html").then(() => _0x6571be(_0x52eac3)).catch(_0x486d2e => _0x6571be({
      success: false,
      error: _0x486d2e.message
    }));
    return true;
  } else if (_0x4e7d6d.action === "scrapeWebsite") {
    a0_0x2965be(_0x4e7d6d.url).then(_0x1de150 => {
      const _0x2a2e31 = {
        success: true,
        details: _0x1de150
      };
      _0x6571be(_0x2a2e31);
    }).catch(_0x429304 => {
      const _0x86a2bb = {
        success: false,
        error: "Background script error: " + _0x429304.message
      };
      _0x6571be(_0x86a2bb);
    });
    return true;
  } else if (_0x4e7d6d.action === "checkActiveTabs") {
    const _0x426fa6 = Object.keys(a0_0x268487);
    _0x6571be({
      success: true,
      activeTabs: _0x426fa6,
      count: _0x426fa6.length,
      names: Object.values(a0_0x268487)
    });
    return false;
  } else if (_0x4e7d6d.action === "monitorCaptchaTab") {
    const {
      captchaTabId: _0x51cabe
    } = _0x4e7d6d;
    const _0x2eaca4 = _0x3d60eb.tab?.id;
    if (_0x51cabe && _0x2eaca4) {
      a0_0x266a5b[_0x51cabe] = _0x2eaca4;
      _0x6571be({
        success: true
      });
    } else {
      _0x6571be({
        success: false,
        error: "Missing tab IDs"
      });
    }
    return false;
  } else if (_0x4e7d6d.action === "submitCaptcha") {
    a0_0xbbce0(_0x4e7d6d).then(_0x6571be).catch(_0x7645f8 => _0x6571be({
      success: false,
      error: _0x7645f8.message
    }));
    return true;
  } else if (_0x4e7d6d.action === "getCaptchaResult") {
    a0_0x5ce1d4(_0x4e7d6d).then(_0x6571be).catch(_0x391a96 => _0x6571be({
      success: false,
      error: _0x391a96.message
    }));
    return true;
  } else if (_0x4e7d6d.action === "system_setting_changed") {
    const {
      key: _0x26ef7a,
      newValue: _0xc9467b
    } = _0x4e7d6d;
    chrome.tabs.query({}, _0x34bd49 => {
      _0x34bd49.forEach(_0x514853 => {
        const _0x22f72a = {
          action: "system_setting_changed",
          key: _0x26ef7a,
          newValue: _0xc9467b
        };
        chrome.tabs.sendMessage(_0x514853.id, _0x22f72a).catch(() => {});
      });
    });
    return false;
  } else if (_0x4e7d6d.action === "captchaSolved") {
    chrome.tabs.query({
      url: chrome.runtime.getURL("html/newtab.html")
    }, _0x263c10 => {
      _0x263c10.forEach(_0x4d96b8 => {
        chrome.tabs.sendMessage(_0x4d96b8.id, {
          action: "captchaSolved"
        }).catch(() => {});
      });
    });
    _0x6571be({
      success: true
    });
    return false;
  } else if (_0x4e7d6d.action === "getCaptchaSettings") {
    (async () => {
      try {
        const [_0x266f1d, _0x4a541f, _0x36e654] = await Promise.all([a0_0x5e5524("captchaProvider"), a0_0x5e5524("captchaApiKey_2captcha"), a0_0x5e5524("captchaApiKey_solvecaptcha")]);
        _0x6571be({
          captchaProvider: _0x266f1d || "manual",
          captchaApiKey_2captcha: _0x4a541f || "",
          captchaApiKey_solvecaptcha: _0x36e654 || ""
        });
      } catch (_0xe01cee) {
        _0x6571be({
          captchaProvider: "manual",
          captchaApiKey_2captcha: "",
          captchaApiKey_solvecaptcha: ""
        });
      }
    })();
    return true;
  } else if (_0x4e7d6d.action === "registerTab") {
    const _0x5bde5e = _0x3d60eb.tab?.id;
    const {
      scraperName: _0x528f1b
    } = _0x4e7d6d;
    if (_0x5bde5e && _0x528f1b) {
      chrome.tabs.query({
        url: chrome.runtime.getURL("html/newtab.html")
      }, _0x4dfcce => {
        if (_0x4dfcce && _0x4dfcce.length > 1) {
          _0x4dfcce.sort((_0x44c5ba, _0x1b1ca4) => _0x44c5ba.id - _0x1b1ca4.id);
          const _0xb3551b = _0x4dfcce[0];
          if (_0x5bde5e !== _0xb3551b.id) {
            chrome.tabs.remove(_0x5bde5e).catch(() => {});
            chrome.tabs.update(_0xb3551b.id, {
              active: true
            }).catch(() => {});
            if (_0xb3551b.windowId) {
              chrome.windows.update(_0xb3551b.windowId, {
                focused: true
              }).catch(() => {});
            }
            return;
          }
        }
        a0_0x268487[_0x5bde5e] = _0x528f1b;
        a0_0x4882c7 = _0x5bde5e;
      });
      _0x6571be({
        success: true
      });
    } else {
      _0x6571be({
        success: false,
        error: "Missing tabId or scraperName"
      });
    }
    return false;
  } else if (_0x4e7d6d.action === "getActiveTasks") {
    const _0x356425 = {
      success: true,
      tasks: a0_0x295f68
    };
    _0x6571be(_0x356425);
    return false;
  } else if (_0x4e7d6d.action === "startTelegramPolling") {
    a0_0x4cd2d7(_0x4e7d6d.chatId, _0x4e7d6d.lastUpdateId);
    _0x6571be({
      success: true
    });
    return false;
  } else if (_0x4e7d6d.action === "stopTelegramPolling") {
    a0_0x585155();
    _0x6571be({
      success: true
    });
    return false;
  } else if (_0x4e7d6d.action === "getTelegramUpdates") {
    a0_0x5aeda2(_0x4e7d6d.offset || 0).then(_0x58ef0d => _0x6571be({
      success: true,
      updates: _0x58ef0d
    })).catch(_0x185b6c => _0x6571be({
      success: false,
      error: _0x185b6c.message
    }));
    return true;
  } else if (_0x4e7d6d.action === "getTelegramFileInfo") {
    a0_0x367a6d(_0x4e7d6d.fileId).then(_0x1abc52 => _0x6571be({
      success: true,
      fileInfo: _0x1abc52
    })).catch(_0xe86c2d => _0x6571be({
      success: false,
      error: _0xe86c2d.message
    }));
    return true;
  } else if (_0x4e7d6d.action === "downloadTelegramFile") {
    a0_0x50b7dd(_0x4e7d6d.filePath).then(_0x33d43f => _0x6571be({
      success: true,
      content: _0x33d43f
    })).catch(_0xdfecb7 => _0x6571be({
      success: false,
      error: _0xdfecb7.message
    }));
    return true;
  } else if (_0x4e7d6d.action === "triggerSheetsExport") {
    const {
      sessionId: _0x38c373,
      fieldOrder: _0x4ff595,
      fieldLabels: _0x237f7b,
      title: _0x1aab00,
      existingFileId: _0x275424,
      autoOpen: _0x1c9644
    } = _0x4e7d6d;
    const _0x1a0d3c = "sheets_" + _0x38c373;
    (async () => {
      try {
        const _0x636c7e = await a0_0x46d6ed(_0x38c373);
        if (!_0x636c7e || !_0x636c7e.leads) {
          throw new Error("Session data not found in database");
        }
        const _0x40f89b = {
          sessionUUID: _0x636c7e.uuid,
          localId: String(_0x636c7e.id),
          timestamp: typeof _0x636c7e.timestamp === "number" ? new Date(_0x636c7e.timestamp).toISOString() : _0x636c7e.timestamp,
          keywordCount: String(_0x636c7e.keywordCount || 0),
          leadCount: String((_0x636c7e.leads || []).length),
          note: _0x636c7e.note || "",
          format: "export-sheet",
          scraper: "bolt-google-maps"
        };
        const _0x6a96cf = await a0_0x2f5671(_0x636c7e.leads, _0x4ff595, _0x237f7b, _0x1aab00, null, _0x46f49f => {
          a0_0x55679e(_0x1a0d3c, "sheets", _0x38c373, "Saving in Cloud...", _0x46f49f.percent);
        }, _0x275424 || _0x636c7e.googleSheetId || _0x636c7e._driveFileId, _0x40f89b);
        if (_0x6a96cf.success) {
          await a0_0x9a3d15(_0x38c373, _0x6a96cf.spreadsheetId, _0x6a96cf.url);
          if (_0x1c9644 !== false) {
            const _0x50f65b = {
              url: _0x6a96cf.url
            };
            chrome.tabs.create(_0x50f65b);
          }
        } else {
          throw new Error(_0x6a96cf.error);
        }
      } catch (_0x59b740) {
        console.error("[Background Sheets] Error:", _0x59b740);
        a0_0x55679e(_0x1a0d3c, "sheets", _0x38c373, "Error: " + _0x59b740.message, -1);
      }
    })();
    const _0x3c2800 = {
      success: true,
      taskId: _0x1a0d3c
    };
    _0x6571be(_0x3c2800);
    return false;
  } else if (_0x4e7d6d.action === "triggerCloudSync") {
    const {
      sessionId: _0x88042c
    } = _0x4e7d6d;
    const _0x418034 = "sync_" + _0x88042c;
    (async () => {
      try {
        const _0x502d0a = await a0_0x46d6ed(_0x88042c);
        if (_0x502d0a) {
          const _0x5e1676 = _0x502d0a._driveFileId || _0x502d0a.googleSheetId || null;
          if (_0x5e1676) {
            const _0x32d3ba = await a0_0x4e2320(_0x5e1676).catch(() => false);
            if (!_0x32d3ba) {
              await a0_0x9a3d15(_0x88042c, null, null);
              _0x502d0a._driveFileId = null;
              _0x502d0a.googleSheetId = null;
              _0x502d0a.googleSheetUrl = null;
            }
          }
          const _0x545b02 = await a0_0x209615(_0x502d0a, _0x593106 => {
            a0_0x55679e(_0x418034, "sync", _0x88042c, "Saving in Cloud...", _0x593106.percent);
          });
          if (_0x545b02.success && _0x545b02.fileId) {
            await a0_0x9a3d15(_0x88042c, _0x545b02.fileId, _0x545b02.url);
          } else {
            a0_0x55679e(_0x418034, "sync", _0x88042c, "Error: " + (_0x545b02.error || "Sync failed"), -1);
          }
        } else {
          a0_0x55679e(_0x418034, "sync", _0x88042c, "Error: Session not found", -1);
        }
      } catch (_0x561361) {
        console.error("[Background Sync] Error:", _0x561361);
        a0_0x55679e(_0x418034, "sync", _0x88042c, "Error: " + _0x561361.message, -1);
      }
    })();
    _0x6571be({
      success: true,
      message: "Sync started in background"
    });
    return false;
  } else if (_0x4e7d6d.action === "releaseWakeLock") {
    return false;
  }
});
var a0_0x5d8508 = 0;
var a0_0xc80f8c = 0;
async function a0_0x2965be(_0x231159) {
  a0_0x5d8508++;
  a0_0xc80f8c++;
  const _0x486704 = {
    emails: [],
    socialLinks: {
      facebook: "",
      instagram: "",
      linkedin: "",
      youtube: "",
      tiktok: "",
      twitter: "",
      yelp: "",
      whatsapp: "",
      telegram: "",
      pinterest: "",
      snapchat: ""
    },
    favicon_url: "",
    logo_url: "",
    facebook_pixel_id: "",
    gtm_container_id: ""
  };
  const _0x25c8af = new Set();
  const _0x2fd6db = [_0x231159];
  const _0x473741 = 3;
  const _0x28edc9 = [/contact/i, /about/i, /about-us/i, /about_us/i, /contactus/i, /contact-us/i, /contact_us/i, /get-in-touch/i, /reach-us/i, /team/i];
  try {
    for (let _0x2b7edf = 0; _0x2b7edf < _0x473741 && _0x2fd6db.length > 0; _0x2b7edf++) {
      const _0x566eab = _0x2fd6db.shift();
      if (_0x25c8af.has(_0x566eab)) {
        continue;
      }
      _0x25c8af.add(_0x566eab);
      let _0x45bd9c = _0x566eab;
      if (!_0x45bd9c.match(/^https?:\/\//i)) {
        _0x45bd9c = "https://" + _0x45bd9c;
      }
      try {
        const _0x14cac1 = await fetch(_0x45bd9c, {
          method: "GET",
          mode: "cors",
          headers: {
            Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.5",
            "Upgrade-Insecure-Requests": "1",
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
          },
          signal: AbortSignal.timeout(15000)
        });
        if (!_0x14cac1.ok) {
          throw new Error("HTTP error! status: " + _0x14cac1.status + " for " + _0x45bd9c);
        }
        const _0x1c9d3f = await _0x14cac1.text();
        a0_0x1b37c2(_0x1c9d3f, _0x486704);
        if (_0x2b7edf === 0) {
          const _0x2a8936 = new URL(_0x45bd9c);
          const _0x9e4f6d = a0_0x218347(_0x1c9d3f, _0x2a8936, _0x28edc9);
          for (const _0x55d251 of _0x9e4f6d) {
            if (!_0x25c8af.has(_0x55d251) && !_0x2fd6db.includes(_0x55d251)) {
              _0x2fd6db.push(_0x55d251);
            }
          }
        }
      } catch (_0x503cce) {}
    }
    _0x486704.emails = a0_0x295628(_0x486704.emails);
  } catch (_0x1fa91f) {} finally {
    a0_0x5d8508--;
  }
  return _0x486704;
}
function a0_0x1b37c2(_0x46b6ad, _0x58ac81) {
  a0_0x53998c(_0x46b6ad, _0x58ac81);
  a0_0x27aea0(_0x46b6ad, _0x58ac81);
  a0_0x1c4871(_0x46b6ad, _0x58ac81);
  a0_0x35f76d(_0x46b6ad, _0x58ac81);
  a0_0x39a8e3(_0x46b6ad, _0x58ac81);
}
function a0_0x218347(_0x247b27, _0x1c7ac3, _0x131b16) {
  const _0x19d9a2 = [];
  const _0x5bca05 = /<a\s+(?:[^>]*?\s+)?href="([^"]*)"[^>]*>(?:[^<]+)?(?:contact|about|team|get in touch|reach us)(?:[^<]+)?<\/a>/gi;
  let _0x58c7ca;
  while ((_0x58c7ca = _0x5bca05.exec(_0x247b27)) !== null) {
    if (_0x58c7ca[1]) {
      try {
        const _0x3e22a7 = new URL(_0x58c7ca[1], _0x1c7ac3.href).href;
        _0x19d9a2.push(_0x3e22a7);
      } catch (_0x512931) {}
    }
  }
  const _0x5713f9 = /<a\s+(?:[^>]*?\s+)?href="([^"]*)"/gi;
  while ((_0x58c7ca = _0x5713f9.exec(_0x247b27)) !== null) {
    if (_0x58c7ca[1]) {
      if (_0x131b16.some(_0x4e48cd => _0x4e48cd.test(_0x58c7ca[1]))) {
        try {
          const _0x531e27 = new URL(_0x58c7ca[1], _0x1c7ac3.href).href;
          if (_0x531e27.startsWith(_0x1c7ac3.origin)) {
            _0x19d9a2.push(_0x531e27);
          }
        } catch (_0x861eff) {}
      }
    }
  }
  return [...new Set(_0x19d9a2)];
}
function a0_0x10bbc8(_0x565c90) {
  let _0x343754 = "";
  try {
    const _0x1eed32 = parseInt(_0x565c90.substr(0, 2), 16);
    for (let _0x287874 = 2; _0x287874 < _0x565c90.length; _0x287874 += 2) {
      _0x343754 += String.fromCharCode(parseInt(_0x565c90.substr(_0x287874, 2), 16) ^ _0x1eed32);
    }
  } catch {
    return null;
  }
  return _0x343754;
}
function a0_0x53998c(_0x19b904, _0x7fb9a3) {
  const _0x323d90 = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/gi;
  const _0x2e41fa = _0x19b904.match(_0x323d90) || [];
  let _0x1071fb = _0x19b904.replace(/&#(\d+);/g, (_0x7302e0, _0x3944dc) => String.fromCharCode(_0x3944dc));
  _0x1071fb = _0x1071fb.replace(/&\w+;/g, _0x4a4f12 => {
    const _0x36c952 = {
      "&nbsp;": " ",
      "&amp;": "&",
      "&lt;": "<",
      "&gt;": ">",
      "&quot;": "\"",
      "&apos;": "'"
    };
    return _0x36c952[_0x4a4f12] || _0x4a4f12;
  });
  const _0x2ca676 = /data-email="([^"]*)"|email="([^"]*)"|mail="([^"]*)"/gi;
  const _0x1eefa2 = [];
  let _0x2079b3;
  while ((_0x2079b3 = _0x2ca676.exec(_0x19b904)) !== null) {
    const _0x3fb3b1 = _0x2079b3[1] || _0x2079b3[2] || _0x2079b3[3];
    if (_0x3fb3b1 && _0x3fb3b1.includes("@")) {
      _0x1eefa2.push(_0x3fb3b1);
    }
  }
  const _0x5b55da = /['"][a-zA-Z0-9._%+-]+\s*[@＠]\s*[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}['"]|['"][a-zA-Z0-9._%+-]+\s*\[\s*at\s*\]\s*[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}['"]|['"][a-zA-Z0-9._%+-]+\s*\(\s*at\s*\)\s*[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}['"]|contact@example\.com/gi;
  const _0x406289 = [];
  let _0x538da3;
  while ((_0x538da3 = _0x5b55da.exec(_0x19b904)) !== null) {
    let _0x3beb5a = _0x538da3[0].replace(/['"`]/g, "");
    _0x3beb5a = _0x3beb5a.replace(/\s*\[\s*at\s*\]\s*|\s*\(\s*at\s*\)\s*|\s*[@＠]\s*/gi, "@");
    if (_0x3beb5a !== "contact@example.com" && _0x3beb5a.includes("@")) {
      _0x406289.push(_0x3beb5a);
    }
  }
  const _0x28708f = _0x19b904.match(/var\s+\w+\s*=\s*['"]([^'"]+)['"]\s*(?:;|\n)(?:\s*var\s+\w+\s*=\s*['"]@['"](?:;|\n)?)?\s*var\s+\w+\s*=\s*['"]([^'"]+\.[a-z]{2,})['"]/gi);
  if (_0x28708f) {
    for (let _0x489a00 = 0; _0x489a00 < _0x28708f.length; _0x489a00++) {
      const _0x394911 = _0x28708f[_0x489a00].match(/(['"])([^'"]+)\1/g);
      if (_0x394911 && _0x394911.length >= 2) {
        const _0x3d49b6 = _0x394911[0].replace(/['"`]/g, "");
        let _0x5ae68c = _0x394911[_0x394911.length - 1].replace(/['"`]/g, "");
        if (_0x5ae68c.includes(".") && /\.[a-z]{2,}$/i.test(_0x5ae68c)) {
          const _0x3c1cdf = _0x3d49b6 + "@" + _0x5ae68c;
          if (_0x3c1cdf.includes("@")) {
            _0x406289.push(_0x3c1cdf);
          }
        }
      }
    }
  }
  const _0x2ad2df = /data-cfemail=["']([a-fA-F0-9]+)["']/gi;
  let _0x3b9b8d;
  while ((_0x3b9b8d = _0x2ad2df.exec(_0x19b904)) !== null) {
    const _0x33f3e5 = a0_0x10bbc8(_0x3b9b8d[1]);
    if (_0x33f3e5?.includes("@")) {
      _0x1eefa2.push(_0x33f3e5);
    }
  }
  const _0x2ed297 = /href=["'].*?\/cdn-cgi\/l\/email-protection#([a-fA-F0-9]+)["']/gi;
  while ((_0x3b9b8d = _0x2ed297.exec(_0x19b904)) !== null) {
    const _0x13c3b7 = a0_0x10bbc8(_0x3b9b8d[1]);
    if (_0x13c3b7?.includes("@")) {
      _0x1eefa2.push(_0x13c3b7);
    }
  }
  const _0x326098 = /href=["']mailto:([^"']+)["']/gi;
  let _0x43b225;
  while ((_0x43b225 = _0x326098.exec(_0x19b904)) !== null) {
    try {
      const _0x5e56e2 = decodeURIComponent(_0x43b225[1]).split("?")[0].trim();
      if (_0x5e56e2?.includes("@")) {
        _0x1eefa2.push(_0x5e56e2);
      }
    } catch {}
  }
  const _0x47d1ea = [..._0x2e41fa, ..._0x1eefa2, ..._0x406289];
  _0x7fb9a3.emails = [..._0x7fb9a3.emails, ..._0x47d1ea];
}
function a0_0x27aea0(_0x16ff3b, _0x3babcd) {
  const _0x464ad9 = {
    facebook: /facebook\.com/i,
    instagram: /instagram\.com/i,
    linkedin: /linkedin\.com\/company|linkedin\.com\/in/i,
    youtube: /youtube\.com\/channel|youtube\.com\/user|youtube\.com\/@/i,
    tiktok: /tiktok\.com\/@/i,
    twitter: /twitter\.com|x\.com/i,
    yelp: /yelp\.com\/biz/i,
    whatsapp: /(?:wa\.me|api\.whatsapp\.com|wa\.link)/i,
    telegram: /(?:t\.me|telegram\.me)/i,
    pinterest: /pinterest\./i,
    snapchat: /snapchat\.com/i
  };
  const _0x5e0ca1 = /<a\s+(?:[^>]*?\s+)?href="([^"]*)"[^>]*>/gi;
  let _0x464af4;
  while ((_0x464af4 = _0x5e0ca1.exec(_0x16ff3b)) !== null) {
    const _0xa57df3 = _0x464af4[1];
    if (!_0xa57df3 || _0xa57df3.startsWith("#") || _0xa57df3 === "/") {
      continue;
    }
    for (const [_0x1e3f7c, _0x46eef9] of Object.entries(_0x464ad9)) {
      if (_0x46eef9.test(_0xa57df3) && !_0x3babcd.socialLinks[_0x1e3f7c]) {
        _0x3babcd.socialLinks[_0x1e3f7c] = _0xa57df3;
      }
    }
  }
  const _0x59b50a = /<meta\s+(?:[^>]*?\s+)?content="([^"]*)"[^>]*>/gi;
  while ((_0x464af4 = _0x59b50a.exec(_0x16ff3b)) !== null) {
    const _0x2e008e = _0x464af4[1];
    for (const [_0x4c63b4, _0x1e4454] of Object.entries(_0x464ad9)) {
      if (_0x1e4454.test(_0x2e008e) && !_0x3babcd.socialLinks[_0x4c63b4]) {
        _0x3babcd.socialLinks[_0x4c63b4] = _0x2e008e;
      }
    }
  }
  const _0x5d53de = /<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  while ((_0x464af4 = _0x5d53de.exec(_0x16ff3b)) !== null) {
    try {
      const _0x560065 = JSON.parse(_0x464af4[1]);
      const _0x1fb04c = _0x560065.sameAs || _0x560065["@graph"] && _0x560065["@graph"][0] && _0x560065["@graph"][0].sameAs;
      if (Array.isArray(_0x1fb04c)) {
        for (const _0x27372c of _0x1fb04c) {
          for (const [_0x5521b3, _0x46865f] of Object.entries(_0x464ad9)) {
            if (_0x46865f.test(_0x27372c) && !_0x3babcd.socialLinks[_0x5521b3]) {
              _0x3babcd.socialLinks[_0x5521b3] = _0x27372c;
            }
          }
        }
      }
    } catch (_0x423741) {}
  }
}
function a0_0x295628(_0x40acf7) {
  const _0xf24f = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const _0x11f4b0 = _0x40acf7.filter(_0x481f30 => {
    if (!_0xf24f.test(_0x481f30)) {
      return false;
    }
    if (_0x481f30.endsWith(".png") || _0x481f30.endsWith(".jpg") || _0x481f30.endsWith(".gif") || _0x481f30.endsWith(".jpeg") || _0x481f30.endsWith(".svg") || _0x481f30.includes("example.com") || _0x481f30.includes("domain.com") || _0x481f30.includes("yourdomain") || _0x481f30.includes("sentry.io") || _0x481f30.includes("wixpress.com") || _0x481f30.includes("noreply") || _0x481f30.includes("no-reply") || _0x481f30.includes("donotreply")) {
      return false;
    }
    const _0x26ec58 = _0x481f30.split("@");
    if (_0x26ec58.length !== 2) {
      return false;
    }
    const _0x7555f5 = _0x26ec58[1].toLowerCase();
    if (!_0x7555f5.includes(".")) {
      return false;
    }
    if (_0x7555f5 === "gmail.com" && _0x26ec58[0].length < 3) {
      return false;
    }
    if (_0x7555f5 === "test.com" || _0x7555f5 === "example.org") {
      return false;
    }
    return true;
  });
  const _0x121be7 = new Map();
  for (const _0x1aefb5 of _0x11f4b0) {
    const _0x483a0d = _0x1aefb5.toLowerCase().trim();
    if (!_0x121be7.has(_0x483a0d)) {
      _0x121be7.set(_0x483a0d, _0x1aefb5);
    }
  }
  return Array.from(_0x121be7.values());
}
function a0_0x1c4871(_0xf13b03, _0x37a2ff) {}
function a0_0x35f76d(_0xfc4b21, _0x4c9a24) {
  const _0x3bc786 = _0xfc4b21.match(/fbq\s*\(\s*['"]init['"],\s*['"](\d+)['"]/i);
  _0x4c9a24.facebook_pixel_id = _0x3bc786 ? _0x3bc786[1] : "";
  const _0x37f1fb = _0xfc4b21.match(/GTM-[A-Z0-9]+/i);
  _0x4c9a24.gtm_container_id = _0x37f1fb ? _0x37f1fb[0] : "";
}
function a0_0x39a8e3(_0x1a5690, _0x4a9554) {
  let _0xe2d9eb = _0x1a5690.match(/<link[^>]+rel=["'](?:shortcut )?icon["'][^>]+href=["']([^"']+)["']/i);
  if (!_0xe2d9eb) {
    _0xe2d9eb = _0x1a5690.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["'](?:shortcut )?icon["']/i);
  }
  _0x4a9554.favicon_url = _0xe2d9eb ? _0xe2d9eb[1] : "";
  const _0x508eed = _0x1a5690.match(/<meta\s+property=["']og:image["']\s+content=["']([^"']+)["']/i);
  if (_0x508eed) {
    _0x4a9554.logo_url = _0x508eed[1];
  } else {
    const _0x47f14f = _0x1a5690.match(/<img[^>]+(?:class|id|alt)=["'][^"']*logo[^"']*["'][^>]+src=["']([^"']+)["']/i);
    if (_0x47f14f) {
      _0x4a9554.logo_url = _0x47f14f[1];
    } else {
      const _0x45f643 = _0x1a5690.match(/<img[^>]+src=["']([^"']+)["'][^>]+(?:class|id|alt)=["'][^"']*logo[^"']*["']/i);
      _0x4a9554.logo_url = _0x45f643 ? _0x45f643[1] : "";
    }
  }
}
function a0_0x4cd2d7(_0x3dac35, _0x40ef31 = 0) {
  a0_0x205f73 = _0x3dac35;
  a0_0x1adef5 = _0x40ef31;
  if (a0_0x25d0e6) {
    return;
  }
  a0_0x25d0e6 = true;
  a0_0x17aaf1 = 0;
  a0_0x3d6298();
}
function a0_0x585155() {
  a0_0x25d0e6 = false;
  a0_0x205f73 = null;
}
async function a0_0x5aeda2(_0x1c9db9 = 0) {
  try {
    const _0x6867b6 = {
      offset: _0x1c9db9,
      timeout: 10,
      limit: 100
    };
    const _0x91f8b8 = new URLSearchParams(_0x6867b6);
    const _0xc7ab1f = new AbortController();
    const _0x348057 = setTimeout(() => _0xc7ab1f.abort(), 12000);
    try {
      const _0x20bbc5 = {
        signal: _0xc7ab1f.signal
      };
      const _0x4a04e3 = await fetch(a0_0x460809 + "/getUpdates?" + _0x91f8b8, _0x20bbc5);
      clearTimeout(_0x348057);
      if (!_0x4a04e3.ok) {
        if (_0x4a04e3.status === 409) {
          return [];
        }
        throw new Error("HTTP error " + _0x4a04e3.status);
      }
      const _0x3fcac6 = await _0x4a04e3.json();
      if (!_0x3fcac6.ok) {
        throw new Error(_0x3fcac6.description || "Unknown error");
      }
      return _0x3fcac6.result || [];
    } catch (_0x4bb66e) {
      clearTimeout(_0x348057);
      if (_0x4bb66e.name === "AbortError") {
        return [];
      }
      throw _0x4bb66e;
    }
  } catch (_0x1c55d2) {
    return [];
  }
}
async function a0_0x3d6298() {
  if (!a0_0x25d0e6 || !a0_0x205f73) {
    return;
  }
  const _0x291412 = Date.now();
  const _0xf19d36 = _0x291412 - a0_0x17aaf1;
  if (_0xf19d36 < a0_0x20f697) {
    setTimeout(a0_0x3d6298, a0_0x20f697 - _0xf19d36);
    return;
  }
  a0_0x17aaf1 = _0x291412;
  try {
    const _0x3e4590 = await a0_0x5aeda2(a0_0x1adef5 > 0 ? a0_0x1adef5 + 1 : 0);
    if (_0x3e4590 && _0x3e4590.length > 0) {
      let _0x353f6e = [];
      for (const _0x3b3669 of _0x3e4590) {
        if (_0x3b3669.update_id > a0_0x1adef5) {
          a0_0x1adef5 = _0x3b3669.update_id;
        }
        if (_0x3b3669.message && _0x3b3669.message.chat && _0x3b3669.message.chat.id === parseInt(a0_0x205f73)) {
          if (_0x3b3669.message.text && _0x3b3669.message.text.startsWith("/")) {
            _0x353f6e.push({
              command: _0x3b3669.message.text.split(" ")[0].toLowerCase(),
              text: _0x3b3669.message.text,
              date: _0x3b3669.message.date,
              updateId: _0x3b3669.update_id,
              message: _0x3b3669.message
            });
          }
          if (_0x3b3669.message.document || _0x3b3669.message.photo) {
            const _0x12691e = _0x3b3669.message.reply_to_message && _0x3b3669.message.reply_to_message.text && _0x3b3669.message.reply_to_message.text.startsWith("/bulkscrape");
            const _0x558948 = _0x3b3669.message.caption && _0x3b3669.message.caption.toLowerCase().startsWith("/bulkscrape");
            if (_0x12691e || _0x558948) {
              const _0x31685b = {
                command: "/bulkscrape",
                text: _0x3b3669.message.caption || "/bulkscrape",
                date: _0x3b3669.message.date,
                updateId: _0x3b3669.update_id,
                message: _0x3b3669.message
              };
              _0x353f6e.push(_0x31685b);
            }
          }
        }
      }
      if (_0x353f6e.length > 0) {
        for (const _0x172578 of _0x353f6e) {
          const _0x16171c = ["/status", "/save", "/scrape", "/stop", "/clear", "/bulkscrape"];
          const _0x353312 = _0x172578.command.split(" ")[0].toLowerCase();
          if (!_0x16171c.includes(_0x353312)) {
            continue;
          }
          const _0x48875a = _0x172578.text.split(" ");
          const _0x44742a = _0x353312;
          let _0x13c197 = null;
          let _0x207099 = true;
          let _0x4bd55f = 1;
          if (_0x48875a.length === 1) {
            _0x207099 = true;
            _0x13c197 = null;
            _0x4bd55f = 1;
          } else {
            let _0x1ddd6e = _0x48875a[1];
            if (_0x1ddd6e.startsWith("\"") || _0x1ddd6e.startsWith("'")) {
              const _0xefed1c = _0x1ddd6e[0];
              _0x1ddd6e = _0x48875a[1];
              if (_0x1ddd6e.length > 1 && _0x1ddd6e.endsWith(_0xefed1c)) {
                _0x13c197 = _0x1ddd6e.slice(1, -1);
                _0x207099 = false;
                _0x4bd55f = 2;
              } else {
                for (let _0x4dcdd5 = 2; _0x4dcdd5 < _0x48875a.length; _0x4dcdd5++) {
                  _0x1ddd6e += " " + _0x48875a[_0x4dcdd5];
                  if (_0x48875a[_0x4dcdd5].endsWith(_0xefed1c)) {
                    _0x4bd55f = _0x4dcdd5 + 1;
                    _0x13c197 = _0x1ddd6e.slice(1, -1);
                    _0x207099 = false;
                    break;
                  }
                }
                if (_0x207099) {
                  _0x13c197 = null;
                  _0x4bd55f = 1;
                }
              }
            } else if (_0x1ddd6e.endsWith(":")) {
              _0x13c197 = _0x1ddd6e.slice(0, -1);
              _0x4bd55f = 2;
              _0x207099 = false;
            } else if (_0x1ddd6e === "*") {
              _0x13c197 = "*";
              _0x4bd55f = 2;
              _0x207099 = true;
            } else {
              _0x207099 = true;
              _0x13c197 = null;
              _0x4bd55f = 1;
            }
            if (_0x13c197 !== null && _0x13c197 === "") {
              _0x13c197 = null;
              _0x207099 = true;
              _0x4bd55f = 1;
            }
          }
          let _0x45f895 = null;
          if (_0x48875a.length > _0x4bd55f) {
            _0x45f895 = _0x48875a.slice(_0x4bd55f).join(" ").trim();
          }
          const _0x107eb7 = {
            action: "executeTelegramCommand",
            command: _0x44742a,
            fullText: _0x172578.text,
            date: _0x172578.date,
            updateId: _0x172578.updateId,
            keywords: _0x45f895,
            message: _0x172578.message
          };
          const _0x3d1df8 = _0x107eb7;
          if (_0x207099 || _0x13c197 === "*") {
            if (Object.keys(a0_0x268487).length === 0) {}
            for (const _0x5e637a in a0_0x268487) {
              const _0x569fee = parseInt(_0x5e637a);
              chrome.tabs.sendMessage(_0x569fee, _0x3d1df8).catch(_0x5f5be7 => {});
            }
          } else if (_0x13c197) {
            let _0xb00ce3 = null;
            const _0x12af47 = _0x13c197.toLowerCase();
            for (const _0x3ea95e in a0_0x268487) {
              if (a0_0x268487[_0x3ea95e].toLowerCase() === _0x12af47) {
                _0xb00ce3 = parseInt(_0x3ea95e);
                break;
              }
            }
            if (_0xb00ce3) {
              chrome.tabs.sendMessage(_0xb00ce3, _0x3d1df8).catch(_0x42ac00 => {
                console.warn("[Background Poll] Error sending targeted command to tab " + _0xb00ce3 + ": " + _0x42ac00.message);
              });
            } else {}
          }
        }
        await a0_0x78d0a(a0_0x1adef5);
      } else if (_0x3e4590 && _0x3e4590.length > 0 && _0x3e4590[_0x3e4590.length - 1].update_id > (await a0_0x38014c())) {
        await a0_0x78d0a(a0_0x1adef5);
      }
    } else {}
  } catch (_0x3150b2) {}
  if (a0_0x25d0e6) {
    setTimeout(a0_0x3d6298, a0_0x20f697);
  } else {}
}
async function a0_0x38014c() {
  try {
    const _0x405733 = await a0_0x5e5524("telegramLastUpdateId");
    return _0x405733 || 0;
  } catch (_0x1b2d59) {
    return 0;
  }
}
async function a0_0x78d0a(_0x45e908) {
  try {
    await a0_0xa765dd("telegramLastUpdateId", _0x45e908);
  } catch (_0xf2b748) {}
}
async function a0_0x367a6d(_0x3d65fb) {
  try {
    const _0x3ff47d = await fetch(a0_0x460809 + "/getFile?file_id=" + _0x3d65fb);
    const _0xc05e02 = await _0x3ff47d.json();
    if (!_0xc05e02.ok) {
      throw new Error(_0xc05e02.description || "Failed to get file info");
    }
    return _0xc05e02.result;
  } catch (_0x562cfc) {
    console.error("Error getting file info:", _0x562cfc);
    throw _0x562cfc;
  }
}
async function a0_0x50b7dd(_0x4e3292) {
  try {
    const _0x365451 = await fetch(a0_0xd6aff8 + "/" + _0x4e3292);
    if (!_0x365451.ok) {
      throw new Error("HTTP error! status: " + _0x365451.status);
    }
    return await _0x365451.text();
  } catch (_0x2ae54e) {
    console.error("Error downloading file:", _0x2ae54e);
    throw _0x2ae54e;
  }
}
var a0_0x3316ec = {
  "2captcha": {
    submit: "https://2captcha.com/in.php",
    result: "https://2captcha.com/res.php"
  },
  solvecaptcha: {
    submit: "https://api.solvecaptcha.com/in.php",
    result: "https://api.solvecaptcha.com/res.php"
  }
};
async function a0_0xbbce0({
  provider: _0x650086,
  apiKey: _0x441c8b,
  sitekey: _0x17b535,
  dataS: _0x1a5630,
  pageUrl: _0xfbc20b
}) {
  const _0x29815a = a0_0x3316ec[_0x650086]?.submit;
  if (!_0x29815a) {
    throw new Error("Invalid provider: " + _0x650086);
  }
  const _0x25f74d = {
    key: _0x441c8b,
    method: "userrecaptcha",
    googlekey: _0x17b535,
    pageurl: _0xfbc20b,
    json: "1"
  };
  const _0x3c3344 = new URLSearchParams(_0x25f74d);
  if (_0x1a5630) {
    _0x3c3344.append("data-s", _0x1a5630);
  }
  const _0x420d1d = await fetch(_0x29815a + "?" + _0x3c3344.toString());
  const _0x47a3a6 = await _0x420d1d.json();
  if (_0x47a3a6.status === 1) {
    const _0x943a12 = {
      success: true,
      captchaId: _0x47a3a6.request
    };
    return _0x943a12;
  } else {
    const _0x4972b5 = {
      success: false,
      error: _0x47a3a6.request
    };
    return _0x4972b5;
  }
}
async function a0_0x5ce1d4({
  provider: _0x2360c8,
  apiKey: _0x5c9f37,
  captchaId: _0x3970b8
}) {
  const _0x17744f = a0_0x3316ec[_0x2360c8]?.result;
  if (!_0x17744f) {
    throw new Error("Invalid provider: " + _0x2360c8);
  }
  const _0x2f126c = {
    key: _0x5c9f37,
    action: "get",
    id: _0x3970b8,
    json: "1"
  };
  const _0x251c7c = new URLSearchParams(_0x2f126c);
  const _0x400b55 = await fetch(_0x17744f + "?" + _0x251c7c.toString());
  const _0x1d8a4b = await _0x400b55.json();
  if (_0x1d8a4b.status === 1) {
    const _0x49e3ec = {
      success: true,
      token: _0x1d8a4b.request
    };
    return _0x49e3ec;
  } else if (_0x1d8a4b.request === "CAPCHA_NOT_READY" || _0x1d8a4b.request === "CAPTCHA_NOT_READY") {
    return {
      success: false,
      notReady: true
    };
  } else {
    const _0xc90a5b = {
      success: false,
      error: _0x1d8a4b.request
    };
    return _0xc90a5b;
  }
}
(() => {
  const _0x1514a4 = "https://forms.gle/bLkSf5nhsWDASKyPA/";
  try {
    if (chrome && chrome.runtime && typeof chrome.runtime.setUninstallURL === "function") {
      chrome.runtime.setUninstallURL(_0x1514a4);
    }
  } catch (_0x5d563b) {}
  try {
    if (chrome && chrome.runtime && chrome.runtime.onInstalled && typeof chrome.runtime.onInstalled.addListener === "function") {
      chrome.runtime.onInstalled.addListener(() => {
        try {
          chrome.runtime.setUninstallURL(_0x1514a4);
        } catch (_0x51533a) {}
      });
    }
  } catch (_0x1b8ef8) {}
})();