(() => {
  const _0x2aede2 = "https://hrms1.mydecibel.com/TMS/AVCD_BulkLeaves.aspx",
    _0x11e5eb = "https://mydecibel.com/Tms/Tm_CplEntitlementAdd.aspx",
    _0x24c1bd = () =>
      (location.origin + location.pathname).toLowerCase() ===
      _0x11e5eb.toLowerCase(),
    _0x2c9c6e = (_0x59867e, _0x1eb8b3, _0x4ef42d) => {
      let _0x2d51db = document.createElement("div");
      ((_0x2d51db.textContent = _0x59867e),
        (_0x2d51db.style =
          "position:fixed;top:20px;left:50%;transform:translateX(-50%);background:" +
          _0x1eb8b3 +
          ";color:#fff;padding:12px 25px;border-radius:8px;font-family:sans-serif;font-size:16px;z-index:999999;"),
        document.body.appendChild(_0x2d51db),
        setTimeout(() => _0x2d51db.remove(), _0x4ef42d));
    },
    _0x2409df = {
      jan: 0x1,
      feb: 0x2,
      mar: 0x3,
      apr: 0x4,
      may: 0x5,
      jun: 0x6,
      jul: 0x7,
      aug: 0x8,
      sep: 0x9,
      oct: 0xa,
      nov: 0xb,
      dec: 0xc,
    },
    _0x38b59d = (_0x5af0d1) =>
      _0x5af0d1 < 0x64 ? _0x5af0d1 + 0x7d0 : _0x5af0d1,
    _0x4888d0 = (_0x47d995) => {
      _0x47d995 = String(_0x47d995 || "");
      let _0x363693;
      if (
        (_0x363693 = _0x47d995.match(/(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/))
      )
        return { y: +_0x363693[0x1], m: +_0x363693[0x2], d: +_0x363693[0x3] };
      if (
        (_0x363693 = _0x47d995.match(
          /(\d{1,2})[-\/. ]([A-Za-z]{3,9})[-\/. ,]*(\d{2,4})/,
        )) &&
        _0x2409df[_0x363693[0x2].slice(0x0, 0x3).toLowerCase()]
      )
        return {
          y: _0x38b59d(+_0x363693[0x3]),
          m: _0x2409df[_0x363693[0x2].slice(0x0, 0x3).toLowerCase()],
          d: +_0x363693[0x1],
        };
      if (
        (_0x363693 = _0x47d995.match(
          /([A-Za-z]{3,9})[ .-]+(\d{1,2}),?[ .-]+(\d{4})/,
        )) &&
        _0x2409df[_0x363693[0x1].slice(0x0, 0x3).toLowerCase()]
      )
        return {
          y: +_0x363693[0x3],
          m: _0x2409df[_0x363693[0x1].slice(0x0, 0x3).toLowerCase()],
          d: +_0x363693[0x2],
        };
      if (
        (_0x363693 = _0x47d995.match(/(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2,4})/))
      ) {
        let _0x79061a = +_0x363693[0x1],
          _0x1ddbdc = +_0x363693[0x2];
        if (_0x79061a > 0xc && _0x1ddbdc <= 0xc) {
          let _0x49c6b2 = _0x1ddbdc;
          ((_0x1ddbdc = _0x79061a), (_0x79061a = _0x49c6b2));
        }
        return { y: _0x38b59d(+_0x363693[0x3]), m: _0x79061a, d: _0x1ddbdc };
      }
      return null;
    },
    _0x110531 = (_0xfc9e) =>
      _0xfc9e["y"] + "-" + _0xfc9e["m"] + "-" + _0xfc9e["d"],
    _0x596323 = (_0x29c690) =>
      Date.UTC(_0x29c690["y"], _0x29c690["m"] - 0x1, _0x29c690["d"]),
    _0x2ff2a0 = (_0x5cbd4e) => String(_0x5cbd4e).padStart(0x2, "0"),
    _0x187556 = (_0x1d915e) =>
      _0x2ff2a0(_0x1d915e["m"]) +
      "/" +
      _0x2ff2a0(_0x1d915e["d"]) +
      "/" +
      _0x1d915e["y"];
  ["avcLaunchWrap", "avcPanel", "cpPanel"].forEach((_0x468b7b) =>
    document.getElementById(_0x468b7b)?.remove(),
  );
  const _0x3a7027 = (_0x1c2f28) =>
      String(_0x1c2f28)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;"),
    _0x2ceabb = (_0x3b3eae) => {
      const _0x52ac05 = _0x34b9b8,
        _0x4b75a6 = (_0x31f063, _0x1bfc7b, _0x4e6d5e) => {
          let _0x180787 = _0x4e6d5e
            ? { bg: "#e9f6ef", bd: "#b7dfc6", fg: "#1f7a46" }
            : { bg: "#fdecec", bd: "#f0bcbc", fg: "#a61e1e" };
          return (
            '<div style="flex:1;background:' +
            _0x180787["bg"] +
            ";border:1px solid " +
            _0x180787["bd"] +
            ';border-radius:10px;padding:10px 6px;text-align:center;"><div style="font-size:28px;font-weight:700;line-height:1.1;color:' +
            _0x180787["fg"] +
            ';">' +
            _0x31f063 +
            '</div><div style="font-size:12px;font-weight:600;color:' +
            _0x180787["fg"] +
            ';margin-top:3px;">' +
            _0x1bfc7b +
            "</div></div>"
          );
        };
      return (
        '<div style="font-size:13px;color:#444;margin-bottom:8px;"><b>' +
        _0x3b3eae.totalLabel +
        ":</b> " +
        _0x3b3eae.total +
        '</div><div style="display:flex;gap:10px;">' +
        _0x4b75a6(_0x3b3eae["ok"], "✔ Successfully Selected", !![]) +
        _0x4b75a6(_0x3b3eae.rej, "✖ Rejected", _0x3b3eae.rej === 0x0) +
        "</div>" +
        (_0x3b3eae.details
          ? '<div style="margin-top:10px;font-size:13px;line-height:1.7;color:#333;">' +
            _0x3b3eae.details +
            "</div>"
          : "")
      );
    },
    _0x564a8f =
      "display:none;margin-top:15px;padding:12px 14px;border-radius:12px;background:#f7f9fc;border:1px solid #d5deec;text-align:left;font-family:sans-serif;";
  let _0x584328 = document.createElement("div");
  ((_0x584328["id"] = "avcLaunchWrap"),
    (_0x584328.style =
      "position:fixed;top:15px;right:15px;display:flex;flex-direction:column;gap:10px;z-index:999999;font-family:'Segoe UI',Roboto,Arial,sans-serif;"));
  const _0x2bc1a0 = {
      cp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/><path d="M7 15h4"/></svg>',
      avc: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5"/><path d="M12 3v12"/></svg>',
    },
    _0x12655d = (_0x24b2b6, _0x31803c, _0x50b2aa, _0x10c77c, _0x3d5117) => {
      let _0x9ed85 = document.createElement("button");
      _0x9ed85.innerHTML =
        '<span style="display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:9px;background:rgba(255,255,255,0.18);flex:none;">' +
        _0x2bc1a0[_0x50b2aa] +
        '</span><span style="display:flex;flex-direction:column;align-items:flex-start;line-height:1.2;text-align:left;"><span style="font-size:15px;font-weight:600;letter-spacing:0.2px;">' +
        _0x24b2b6 +
        '</span><span style="font-size:11px;font-weight:400;opacity:0.8;">' +
        _0x31803c +
        "</span></span>";
      const _0x209c6e =
          "display:flex;align-items:center;gap:11px;width:190px;padding:9px 14px;border:1px solid rgba(255,255,255,0.18);border-radius:12px;color:#fff;cursor:pointer;font-family:inherit;transition:transform .15s ease, box-shadow .15s ease, filter .15s ease;background:linear-gradient(135deg," +
          _0x10c77c +
          "," +
          _0x3d5117 +
          ");",
        _0x35d4b4 =
          _0x209c6e +
          "box-shadow:0 4px 12px rgba(0,0,0,0.28);transform:none;filter:none;",
        _0x58bbde =
          _0x209c6e +
          "box-shadow:0 8px 18px rgba(0,0,0,0.35);transform:translateY(-2px);filter:brightness(1.08);";
      return (
        (_0x9ed85.style = _0x35d4b4),
        (_0x9ed85.onmouseenter = () => {
          _0x9ed85.style = _0x58bbde;
        }),
        (_0x9ed85.onmouseleave = () => {
          _0x9ed85.style = _0x35d4b4;
        }),
        _0x584328.appendChild(_0x9ed85),
        _0x9ed85
      );
    };
  let _0x9b8dbe = _0x12655d(
      "CP Balance",
      "Select & export CP rows",
      "cp",
      "#2a74d6",
      "#0f4c9e",
    ),
    _0x5dfbcb = _0x12655d(
      "AVC",
      "Bulk leave uploader",
      "avc",
      "#9b2226",
      "#5e0f12",
    );
  (document.body.appendChild(_0x584328),
    (_0x5dfbcb.onclick = () => {
      _0x584328.remove();
      if (location.href !== _0x2aede2)
        return _0x2c9c6e("Not Allowed", "red", 0x7d0);
      _0x194324();
    }),
    (_0x9b8dbe.onclick = () => {
      _0x584328.remove();
      if (!_0x24c1bd())
        return (
          window.open(_0x11e5eb + "#cpauto", "_blank"),
          _0x2c9c6e(
            "Opening the CP Balance page - the panel will open automatically (if it doesn't, click the extension icon once there)",
            "#217346",
            0x1388,
          )
        );
      _0x1cfd47();
    }));
  const _0x1cfd47 = () => {
      let _0x3003dc = document.createElement("div");
      ((_0x3003dc["id"] = "cpPanel"),
        (_0x3003dc.style =
          "position:fixed;top:5%;left:50%;transform:translateX(-50%);background:#fff;padding:40px 30px 30px 30px;z-index:999999;box-shadow:0 0 40px 10px rgba(0,0,0,0.8);border-radius:20px;text-align:center;font-family:sans-serif;min-width:500px;"),
        (_0x3003dc.innerHTML =
          '<div style="margin-bottom:15px;"><span style="font-weight:bold;font-size:26px;color:#1565c0;">CP Balance</span></div><button id="cpDl" style="background:#000;color:#fff;padding:10px 14px;border:none;border-radius:8px;margin:8px 0;cursor:pointer;font-size:14px;">Download Template</button><input type="file" id="cpUp" accept=".csv" style="margin:8px;"><button id="cpEx" style="background:#217346;color:#fff;padding:10px 14px;border:none;border-radius:8px;margin:8px;cursor:pointer;font-size:14px;">Export to Excel</button><div style="margin-top:15px;"><div id="cpProgressText" style="font-size:14px;margin-bottom:5px;">Progress: 0%</div><div style="width:100%;height:10px;background:#eee;border-radius:10px;overflow:hidden;"><div id="cpProgressBar" style="height:100%;width:0%;background:#1565c0;"></div></div></div><div id="cpStatus" style="' +
          _0x564a8f +
          '"></div><div style="text-align:left;position:relative;margin-top:20px;height:32px;"><button id="cpClose" style="background:maroon;color:#fff;padding:7px 14px;border:none;border-radius:8px;cursor:pointer;position:absolute;top:0;left:0;">Close</button></div>'),
        document.body.appendChild(_0x3003dc));
      const _0xb4877f = (_0x4ef8ff) => document.getElementById(_0x4ef8ff),
        _0x5e7c4e = "ctl00_ContentPlaceHolder1_",
        _0xe46275 = _0x5e7c4e + "gv_GetEmployees",
        _0x4d92f0 = (_0x2afc0b, _0x16711a) => {
          ((_0xb4877f("cpProgressText").innerText = _0x16711a),
            (_0xb4877f("cpProgressBar").style.width = _0x2afc0b + "%"));
        },
        _0x5899bb = () =>
          new Promise((_0x4ae92c) => setTimeout(_0x4ae92c, 0x0)),
        _0x126b95 = (_0x5261f5) =>
          new Promise((_0x177e9e) => setTimeout(_0x177e9e, _0x5261f5));
      _0xb4877f("cpClose").onclick = () => _0x3003dc.remove();
      const _0x59d751 = (_0x22ff9c) => {
          let _0xf63c81 = _0xb4877f("cpStatus");
          ((_0xf63c81.innerHTML = _0x22ff9c),
            (_0xf63c81.style.display = _0x22ff9c ? "block" : "none"));
        },
        _0x131846 = async (_0x25e577, _0x2c534f) => {
          let _0x15816f = document.getElementById("aspnetForm"),
            _0x4b1dd3 = new URLSearchParams(new FormData(_0x15816f));
          _0x2c534f && _0x4b1dd3.set("ctl00$ContentPlaceHolder1$pb_Get", "GET");
          (_0x4b1dd3.set("__EVENTTARGET", _0x25e577 || ""),
            _0x4b1dd3.set("__EVENTARGUMENT", ""));
          let _0x2a6399 = await fetch(_0x15816f.action, {
            method: "POST",
            body: _0x4b1dd3,
            credentials: "same-origin",
          });
          if (!_0x2a6399["ok"])
            throw new Error("Request failed (HTTP " + _0x2a6399.status + ")");
          let _0x3c83a5 = new DOMParser().parseFromString(
              await _0x2a6399.text(),
              "text/html",
            ),
            _0x27df20 = _0x3c83a5.getElementById(_0x5e7c4e + "dv_Input"),
            _0x461f62 = _0xb4877f(_0x5e7c4e + "dv_Input"),
            _0x52fddb = _0x3c83a5.getElementById(_0xe46275),
            _0x180059 = _0x3c83a5.getElementById("aspnetForm"),
            _0xb22299 = _0x3c83a5.getElementById(_0x5e7c4e + "ErrMsg"),
            _0x5bd256 = {
              gotTable: !!_0x52fddb,
              err: _0xb22299 ? _0xb22299.innerText.trim() : "",
            };
          if (!_0x180059)
            throw new Error(
              "The server did not return the expected page (session expired?). Please refresh the page and try again",
            );
          if (
            _0x27df20 &&
            _0x461f62 &&
            (!_0x52fddb || _0x27df20.contains(_0x52fddb))
          ) {
            [
              "__VIEWSTATE",
              "__VIEWSTATEGENERATOR",
              "__EVENTVALIDATION",
              "__PREVIOUSPAGE",
              "__VIEWSTATEENCRYPTED",
              "__LASTFOCUS",
            ].forEach((_0x3ed221) => {
              let _0x3dd80b = _0x3c83a5.getElementById(_0x3ed221),
                _0x283e38 = document.getElementById(_0x3ed221);
              _0x3dd80b && _0x283e38 && (_0x283e38.value = _0x3dd80b.value);
            });
            let _0x1a1cfd = _0xb4877f(_0x5e7c4e + "ErrMsg");
            (_0xb22299 &&
              _0x1a1cfd &&
              (_0x1a1cfd.innerHTML = _0xb22299.innerHTML),
              _0x461f62.replaceWith(document.importNode(_0x27df20, !![])));
          } else {
            if (_0x52fddb)
              _0x15816f.replaceChildren(
                ...[..._0x180059.childNodes].map((_0x4582b9) =>
                  document.importNode(_0x4582b9, !![]),
                ),
              );
            else
              throw new Error(
                "The form section was not found in the server response",
              );
          }
          return _0x5bd256;
        },
        _0x19238c = async () => {
          let _0x92335b = _0xb4877f(_0x5e7c4e + "ddl_Client");
          if (!_0x92335b) throw new Error("Client dropdown not found");
          let _0x350657 = [..._0x92335b.options].find((_0x51c321) =>
            /service\s*tyres/i.test(_0x51c321.text),
          );
          if (!_0x350657)
            throw new Error(
              "Client 'Service Tyres Private Limited' not found in the list",
            );
          if (_0x92335b.value === _0x350657.value) return;
          ((_0x92335b.value = _0x350657.value),
            await _0x131846(_0x92335b.name, ![]));
        };
      _0x4d92f0(0x0, "Selecting client...");
      let _0x2ecc87 = _0x19238c()
        .then(() =>
          _0x4d92f0(
            0x0,
            "Client: Service Tyres Private Limited ✔ - now upload the template",
          ),
        )
        .catch((_0x7620e0) =>
          _0x4d92f0(0x0, "Client auto-select fail: " + _0x7620e0.message),
        );
      const _0x54eed7 = (_0x6ff317) =>
          /^(9|cpl?|compensatory(\s+leave)?)$/i.test(String(_0x6ff317).trim()),
        _0x5c2a2d = (_0x1de39c, _0x58ef89) => {
          let _0xc08ca8 = [],
            _0x4b5cc1 = "",
            _0x4de0cd = ![];
          for (let _0x384c44 = 0x0; _0x384c44 < _0x1de39c.length; _0x384c44++) {
            let _0x36e27f = _0x1de39c[_0x384c44];
            if (_0x4de0cd) {
              if (_0x36e27f === "\x22" && _0x1de39c[_0x384c44 + 0x1] === "\x22")
                ((_0x4b5cc1 += "\x22"), _0x384c44++);
              else
                _0x36e27f === "\x22"
                  ? (_0x4de0cd = ![])
                  : (_0x4b5cc1 += _0x36e27f);
            } else {
              if (_0x36e27f === "\x22") _0x4de0cd = !![];
              else
                _0x36e27f === _0x58ef89
                  ? (_0xc08ca8.push(_0x4b5cc1.trim()), (_0x4b5cc1 = ""))
                  : (_0x4b5cc1 += _0x36e27f);
            }
          }
          return (_0xc08ca8.push(_0x4b5cc1.trim()), _0xc08ca8);
        },
        _0x93a94e = (_0x2ec732, _0x43482b) => {
          let _0x7b70e1 = _0xb4877f(_0x5e7c4e + _0x2ec732);
          if (!_0x7b70e1) return ![];
          const _0x12646f = [
              "jan",
              "feb",
              "mar",
              "apr",
              "may",
              "jun",
              "jul",
              "aug",
              "sep",
              "oct",
              "nov",
              "dec",
            ],
            _0x412c18 = () =>
              [..._0x7b70e1.options].find(
                (_0x59d8c2) => _0x59d8c2.value === String(_0x43482b),
              ) ||
              [..._0x7b70e1.options].find(
                (_0x4fa46e) =>
                  /^\d+$/.test(_0x4fa46e.value.trim()) &&
                  +_0x4fa46e.value === +_0x43482b,
              ),
            _0x5ebe93 = () =>
              [..._0x7b70e1.options].find((_0x2fd77b) => {
                let _0x579b17 = _0x2fd77b.text.trim().toLowerCase();
                return (
                  _0x579b17 === _0x12646f[_0x43482b - 0x1] ||
                  (/^\d+$/.test(_0x579b17) && +_0x579b17 === +_0x43482b)
                );
              });
          let _0x563ab3 = /Month/i.test(_0x2ec732)
            ? _0x5ebe93() || _0x412c18()
            : _0x412c18() || _0x5ebe93();
          if (!_0x563ab3) return ![];
          return ((_0x7b70e1.value = _0x563ab3.value), !![]);
        };
      ((_0xb4877f("cpDl").onclick = () => {
        let _0x4e2e49 = document.createElement("a");
        ((_0x4e2e49.href =
          "data:text/csv," +
          encodeURIComponent("Emp ID,Leave Type,Leave Date,OT Date/Remarks")),
          (_0x4e2e49.download = "CP_Balance_Template.csv"),
          _0x4e2e49.click());
      }),
        (_0xb4877f("cpEx").onclick = () => {
          let _0xb48d4d = _0xb4877f(_0xe46275);
          if (!_0xb48d4d)
            return alert(
              "❌ Table not found - please upload the template first (the table appears after GET)",
            );
          const _0x363180 = (_0x54806a) =>
            String(_0x54806a)
              .replace(/&/g, "&amp;")
              .replace(/</g, "&lt;")
              .replace(/>/g, "&gt;");
          let _0x544e00 = [..._0xb48d4d.rows]
              .map(
                (_0x12c551) =>
                  "<tr>" +
                  [..._0x12c551.cells]
                    .map((_0x300de2) => {
                      let _0x133aae = _0x300de2.tagName === "TH",
                        _0x3d31fc =
                          _0x300de2.querySelector("input[type='text']"),
                        _0x5c7af7 = _0x3d31fc
                          ? _0x3d31fc.value
                          : _0x300de2.querySelector("input[type='checkbox']")
                            ? ""
                            : _0x300de2.innerText.trim();
                      return (
                        (_0x133aae
                          ? "<th>"
                          : "<td style=\"mso-number-format:'\\@'\">") +
                        _0x363180(_0x5c7af7) +
                        (_0x133aae ? "</th>" : "</td>")
                      );
                    })
                    .join("") +
                  "</tr>",
              )
              .join(""),
            _0x3a1ce1 =
              '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8"></head><body><table border="1">' +
              _0x544e00 +
              "</table></body></html>",
            _0x3b6a73 = document.createElement("a");
          ((_0x3b6a73.href = URL.createObjectURL(
            new Blob(["\ufeff" + _0x3a1ce1], {
              type: "application/vnd.ms-excel",
            }),
          )),
            (_0x3b6a73.download = "CP_Balance_Table.xls"),
            _0x3b6a73.click());
        }));
      const _0x5786ff = (_0x189c2b, _0x8f01bc, _0x68a96a) => {
        let _0x4b8122 = _0x68a96a
            .map((_0x558775) =>
              _0x558775
                .map((_0x3315d7) =>
                  "\x22".concat(
                    String(_0x3315d7).replace(/"/g, "\x22\x22"),
                    "\x22",
                  ),
                )
                .join(","),
            )
            .join("\x0a"),
          _0x2f9999 = document.createElement("a");
        ((_0x2f9999.href = URL.createObjectURL(
          new Blob(["\ufeff" + _0x8f01bc + "\x0a" + _0x4b8122], {
            type: "text/csv",
          }),
        )),
          (_0x2f9999.download = _0x189c2b),
          document.body.appendChild(_0x2f9999),
          _0x2f9999.click(),
          _0x2f9999.remove());
      };
      _0xb4877f("cpUp").onchange = async (_0x365d70) => {
        let _0x5e4725 = _0x365d70.target,
          _0x75728f = _0x5e4725.files[0x0];
        if (!_0x75728f) return;
        const _0x495966 = (_0x5dac9b) => {
          (alert("❌\x20" + _0x5dac9b),
            _0x4d92f0(0x0, "Progress: 0%"),
            _0x59d751(""),
            (_0x5e4725.value = ""));
        };
        try {
          (_0x59d751(""),
            _0x4d92f0(0x5, "Reading file..."),
            _0x4d92f0(0x3, "Selecting client..."),
            await _0x2ecc87,
            await _0x19238c());
          let _0x317a83 = (await _0x75728f.text()).replace(/^\uFEFF/, ""),
            _0x1bfdbd = _0x317a83
              .split(/\r?\n/)
              .filter((_0x43dd05) => _0x43dd05.trim()),
            _0x199b04 =
              _0x1bfdbd[0x0] &&
              _0x1bfdbd[0x0].indexOf(",") < 0x0 &&
              _0x1bfdbd[0x0].indexOf(";") >= 0x0
                ? ";"
                : ",",
            _0x1d73c7 = _0x1bfdbd
              .slice(0x1)
              .map((_0x22cd95) => _0x5c2a2d(_0x22cd95, _0x199b04))
              .filter((_0x5869b3) => _0x5869b3[0x0] && _0x5869b3[0x1])
              .map((_0x43dcf5) => ({
                id: _0x43dcf5[0x0].trim(),
                type: _0x43dcf5[0x1].trim(),
                leave: _0x43dcf5[0x2] || "",
                ot: _0x43dcf5[0x3] || "",
                otDate: _0x4888d0(_0x43dcf5[0x3] || ""),
              })),
            _0x1b11af = _0x1d73c7.filter(
              (_0x371293) => _0x54eed7(_0x371293.type) && _0x371293.otDate,
            );
          if (!_0x1b11af.length)
            return _0x495966(
              "No valid CP (9 / CP) row or OT Date found in the template",
            );
          let _0x2dae2c = _0x1b11af.reduce(
              (_0x3a7779, _0x59ada2) =>
                _0x596323(_0x59ada2.otDate) < _0x596323(_0x3a7779)
                  ? _0x59ada2.otDate
                  : _0x3a7779,
              _0x1b11af[0x0].otDate,
            ),
            _0x57279a = new Date(),
            _0x29ce07 = {
              y: _0x57279a.getFullYear(),
              m: _0x57279a.getMonth() + 0x1,
              d: _0x57279a.getDate(),
            };
          _0x596323(_0x29ce07) < _0x596323(_0x2dae2c) &&
            (_0x29ce07 = _0x2dae2c);
          _0x4d92f0(0xa, "Setting From / To date...");
          let _0x4a2009 =
            _0x93a94e("ddl_FDay", _0x2dae2c["d"]) &&
            _0x93a94e("ddl_FMonth", _0x2dae2c["m"]) &&
            _0x93a94e("ddl_FYear", _0x2dae2c["y"]) &&
            _0x93a94e("ddl_TDay", _0x29ce07["d"]) &&
            _0x93a94e("ddl_TMonth", _0x29ce07["m"]) &&
            _0x93a94e("ddl_TYear", _0x29ce07["y"]);
          if (!_0x4a2009)
            return _0x495966(
              "Could not set the From/To date in the dropdown (" +
                _0x110531(_0x2dae2c) +
                " -> " +
                _0x110531(_0x29ce07) +
                ")",
            );
          let _0x1b2789 = _0xb4877f(_0x5e7c4e + "tb_SearchUser");
          _0x1b2789 && (_0x1b2789.value = "");
          _0x4d92f0(0x19, "Running GET...");
          let _0x2f0ea6 = await _0x131846("", !![]);
          _0x4d92f0(0x28, "Waiting for the list...");
          let _0x33398f = Date.now();
          while (
            (!_0xb4877f(_0xe46275) ||
              !(_0xb4877f(_0xe46275).rows.length > 0x1)) &&
            Date.now() - _0x33398f < 0x7530
          ) {
            await _0x126b95(0x12c);
          }
          if (
            !_0xb4877f(_0xe46275) ||
            !(_0xb4877f(_0xe46275).rows.length > 0x1)
          )
            return _0x495966(
              "The list did not load after GET. Server response: " +
                (_0x2f0ea6.gotTable
                  ? "table found but empty"
                  : "table not found") +
                (_0x2f0ea6.err ? " | Message: " + _0x2f0ea6.err : "") +
                " | Date range: " +
                _0x110531(_0x2dae2c) +
                " -> " +
                _0x110531(_0x29ce07),
            );
          (await _0x126b95(0x1f4),
            _0x4d92f0(0x32, "List loaded - starting to tick..."));
          let _0x107da8 = _0xb4877f(_0xe46275),
            _0x45b805 = {},
            _0xd195f6 = {};
          const _0x3797e0 = (_0x13f99c) => _0x13f99c.offsetParent !== null;
          _0x107da8 &&
            [..._0x107da8.rows].forEach((_0x5c1dd1) => {
              if (_0x5c1dd1.querySelector("th") || _0x5c1dd1.cells.length < 0x9)
                return;
              let _0x6bd4af = _0x5c1dd1.cells[0x1].innerText.trim(),
                _0x281ec1 = _0x5c1dd1.querySelector(
                  "span[id$='gv_lbl_ATDate']",
                ),
                _0x416709 = _0x4888d0(
                  _0x281ec1
                    ? _0x281ec1.innerText
                    : _0x5c1dd1.cells[0x8].innerText,
                );
              if (!_0x6bd4af || !_0x416709) return;
              let _0x19e528 = _0x6bd4af + "|" + _0x110531(_0x416709),
                _0x180372 =
                  /delete/i.test(_0x5c1dd1.innerText) ||
                  [
                    ..._0x5c1dd1.querySelectorAll(
                      "a,button,input[type='button'],input[type='submit'],input[type='image'],img",
                    ),
                  ].some(
                    (_0x10a1af) =>
                      _0x3797e0(_0x10a1af) &&
                      /delete/i.test(
                        (_0x10a1af.value || "") +
                          "\x20" +
                          (_0x10a1af.title || "") +
                          "\x20" +
                          (_0x10a1af.alt || "") +
                          "\x20" +
                          (_0x10a1af.innerText || ""),
                      ),
                  ),
                _0x39e4cb = _0x5c1dd1.querySelector("input[type='checkbox']");
              if (_0x180372) _0xd195f6[_0x19e528] = !![];
              else
                _0x39e4cb &&
                  !_0x45b805[_0x19e528] &&
                  (_0x45b805[_0x19e528] = _0x39e4cb);
            });
          // ===== NEW: Actual Hours >= 06:00 aur CPL balance < 1 ho to balance = 1 set karo =====
          let _cplUpdated = 0;
          const _cplHoursCol = [
            ...((_0x107da8 && _0x107da8.querySelector("tr")
              ? _0x107da8.querySelector("tr").children
              : [])),
          ].findIndex((h) => /^actual\s*hours$/i.test(h.innerText.trim()));
          const _cplFix = (cb) => {
            try {
              if (_cplHoursCol < 0) return;
              const row = cb.closest("tr");
              const inp = row && row.querySelector("input[id$='gv_tb_CPLBalance']");
              const cell = row && row.cells[_cplHoursCol];
              const m = cell && cell.innerText.trim().match(/^(\d{1,3}):(\d{2})/);
              if (!inp || !m) return;
              const bal = parseFloat(inp.value);
              if (+m[1] * 60 + +m[2] >= 360 && !isNaN(bal) && bal < 1) {
                inp.value = "1";
                inp.dispatchEvent(new Event("input", { bubbles: true }));
                inp.dispatchEvent(new Event("change", { bubbles: true }));
                _cplUpdated++;
              }
            } catch (e) {}
          };
          let _0xd522c8 = [],
            _0x21d58a = [],
            _0x4140a6 = 0x0;
          const _0x3d3193 = (_0xec6d32) => {
              let _0x380f8d = _0x4888d0(_0xec6d32);
              return _0x380f8d ? _0x187556(_0x380f8d) : _0xec6d32;
            },
            _0x50e8ff = (_0x14569e) =>
              _0x14569e["id"] + "|" + _0x110531(_0x14569e.otDate);
          for (let _0x4730ae = 0x0; _0x4730ae < _0x1d73c7.length; _0x4730ae++) {
            let _0x3aee45 = _0x1d73c7[_0x4730ae];
            if (!_0x54eed7(_0x3aee45.type))
              _0xd522c8.push([
                _0x3aee45["id"],
                _0x3d3193(_0x3aee45.leave),
                _0x3aee45.type,
                _0x3aee45["ot"],
              ]);
            else {
              if (!_0x3aee45.otDate)
                _0x21d58a.push([
                  _0x3aee45["id"],
                  _0x3aee45.type,
                  _0x3aee45.leave,
                  _0x3aee45["ot"],
                  "OT Date missing / invalid",
                ]);
              else {
                let _0x36c174 =
                  _0x45b805[
                    _0x3aee45["id"] + "|" + _0x110531(_0x3aee45.otDate)
                  ];
                !_0x36c174
                  ? _0x21d58a.push([
                      _0x3aee45["id"],
                      _0x3aee45.type,
                      _0x3aee45.leave,
                      _0x3aee45["ot"],
                      _0xd195f6[_0x50e8ff(_0x3aee45)]
                        ? "Already posted (shows Delete) - not selected"
                        : "Not Found in table (ID + OT Date)",
                    ])
                  : (_cplFix(_0x36c174),
                    !_0x36c174.checked && _0x36c174.click(),
                    _0x36c174.checked
                      ? (_0x4140a6++,
                        _0xd522c8.push([
                          _0x3aee45["id"],
                          _0x3d3193(_0x3aee45.leave),
                          "9",
                          _0x3aee45["ot"],
                        ]))
                      : _0x21d58a.push([
                          _0x3aee45["id"],
                          _0x3aee45.type,
                          _0x3aee45.leave,
                          _0x3aee45["ot"],
                          "Could not tick",
                        ]));
              }
            }
            _0x4730ae % 0x19 === 0x0 &&
              (_0x4d92f0(
                0x32 + Math.floor((_0x4730ae / _0x1d73c7.length) * 0x32),
                "Ticking " + (_0x4730ae + 0x1) + " / " + _0x1d73c7.length,
              ),
              await _0x5899bb());
          }
          let _0x7095d7 = _0x1d73c7.filter((_0x3d198d) =>
              _0x54eed7(_0x3d198d.type),
            ).length,
            _0x542d82 = _0x1d73c7.length - _0x7095d7,
            _0x58e65f = {};
          _0x21d58a.forEach((_0x3f84c6) => {
            _0x58e65f[_0x3f84c6[0x4]] =
              (_0x58e65f[_0x3f84c6[0x4]] || 0x0) + 0x1;
          });
          let _0x2630bf = Object.keys(_0x58e65f)
            .map(
              (_0x47f668) =>
                "•\x20" +
                _0x3a7027(_0x47f668) +
                ": <b>" +
                _0x58e65f[_0x47f668] +
                "</b>",
            )
            .join("<br>");
          (_0x4d92f0(0x64, "Completed ✔"),
            _0x59d751(
              _0x2ceabb({
                totalLabel: "Total CP rows",
                total: _0x7095d7,
                ok: _0x4140a6,
                rej: _0x21d58a.length,
                details:
                  (_0x2630bf
                    ? '<span style="color:#a61e1e;">' +
                      _0x2630bf +
                      "</span><br>"
                    : "") +
                  (_0x542d82
                    ? "Other leave types (no tick needed): <b>" +
                      _0x542d82 +
                      "</b><br>"
                    : "") +
                  (_cplUpdated
                    ? "CPL balance set to 1: <b>" + _cplUpdated + "</b><br>"
                    : "") +
                  '<hr style="margin:8px 0;border:0;border-top:1px solid #d5deec;">' +
                  (_0xd522c8.length
                    ? "📄 AVC_Upload.csv downloaded (" +
                      _0xd522c8.length +
                      " rows)"
                    : "AVC_Upload.csv was not created (no rows)") +
                  "<br>" +
                  (_0x21d58a.length
                    ? "📄 CP_Balance_Rejection.csv downloaded (" +
                      _0x21d58a.length +
                      " rows)"
                    : "✅ No rejections - rejection file was not downloaded"),
              }),
            ),
            _0xd522c8.length &&
              _0x5786ff(
                "AVC_Upload.csv",
                "Emp ID,Attendance Date,Leave Type,Remarks",
                _0xd522c8,
              ),
            _0xd522c8.length && _0x21d58a.length && (await _0x126b95(0x320)),
            _0x21d58a.length &&
              _0x5786ff(
                "CP_Balance_Rejection.csv",
                "Emp ID,Leave Type,Leave Date,OT Date/Remarks,Rejection Reason",
                _0x21d58a,
              ));
        } catch (_0x30e862) {
          _0x495966(
            "Error: " +
              (_0x30e862 && _0x30e862.message ? _0x30e862.message : _0x30e862),
          );
        }
      };
    },
    _0x194324 = () => {
      let _0xf55485 = document.createElement("div");
      ((_0xf55485.style =
        "position:fixed;top:5%;left:50%;transform:translateX(-50%);background:#fff;padding:40px 30px 30px 30px;z-index:999999;box-shadow:0 0 40px 10px rgba(0,0,0,0.8);border-radius:20px;text-align:center;font-family:sans-serif;min-width:500px;"),
        (_0xf55485.innerHTML =
          '<div style="margin-bottom:15px;"><span style="font-weight:bold;font-size:26px;color:maroon;">AVC Leave Uploader</span></div><button id="dl" style="background:#000;color:#fff;padding:10px 14px;border:none;border-radius:8px;margin:8px 0;cursor:pointer;font-size:14px;">Download Template</button><input type="file" id="up" accept=".csv" style="margin:8px;"><button id="ex" style="background:#217346;color:#fff;padding:10px 14px;border:none;border-radius:8px;margin:8px;cursor:pointer;font-size:14px;">Export to Excel</button><div style="margin-top:15px;"><div id="progressText" style="font-size:14px;margin-bottom:5px;">Progress: 0%</div><div style="width:100%;height:10px;background:#eee;border-radius:10px;overflow:hidden;"><div id="progressBar" style="height:100%;width:0%;background:#217346;"></div></div></div><div id="avcStatus" style="' +
          _0x564a8f +
          '"></div><div style="text-align:left;position:relative;margin-top:20px;"><button id="closeBtn" style="background:maroon;color:#fff;padding:7px 14px;border:none;border-radius:8px;cursor:pointer;position:absolute;top:0;left:0;">Close</button></div><div id="footerText" style="visibility:hidden;margin-top:20px;font-size:13px;color:#000;text-align:center;height:16px;">Prepared by Abdullah Shah and Mirza Laiq Ahmed</div>'),
        (_0xf55485["id"] = "avcPanel"),
        document.body.appendChild(_0xf55485));
      let _0x15851f = document.getElementById("footerText"),
        _0x2579a5 = null,
        _0x5a3252 = document.createElement("div");
      ((_0x5a3252.style =
        "position:absolute;bottom:10px;right:10px;width:30px;height:30px;z-index:1;background:transparent;"),
        _0xf55485.appendChild(_0x5a3252),
        (_0x5a3252.onmouseenter = () => {
          _0x2579a5 = setTimeout(() => {
            ((_0x15851f.style.visibility = "visible"),
              (_0x15851f.style.opacity = "1"),
              (_0x15851f.style.transition = "opacity 0.3s"));
          }, 0xbb8);
        }),
        (_0x5a3252.onmouseleave = () => {
          (clearTimeout(_0x2579a5),
            (_0x15851f.style.opacity = "0"),
            (_0x15851f.style.visibility = "hidden"));
        }),
        (closeBtn.onclick = () => _0xf55485.remove()),
        (dl.onclick = () => {
          let _0x5dac9a = document.createElement("a");
          ((_0x5dac9a.href =
            "data:text/csv," +
            encodeURIComponent("Emp ID,Attendance Date,Leave Type,Remarks")),
            (_0x5dac9a.download = "Leave_Template.csv"),
            _0x5dac9a.click());
        }),
        (ex.onclick = () => {
          let _0x3e76db = document.querySelector("table");
          if (!_0x3e76db) return alert("❌ Table not found");
          let _0x11b94f = [..._0x3e76db.rows]
              .map((_0x5942c4) =>
                [..._0x5942c4.cells]
                  .map((_0x5ba056) =>
                    "\x22".concat(
                      _0x5ba056.innerText.trim().replace(/"/g, "\x22\x22"),
                      "\x22",
                    ),
                  )
                  .join("\x09"),
              )
              .join("\x0a"),
            _0x4ab8b0 = document.createElement("a");
          ((_0x4ab8b0.href =
            "data:application/vnd.ms-excel," + encodeURIComponent(_0x11b94f)),
            (_0x4ab8b0.download = "Crystal_Report_Export.xls"),
            _0x4ab8b0.click());
        }));
      const _0x4651dc = {
          1: "casual",
          2: "sick",
          3: "annual",
          casual: "casual",
          sick: "sick",
          annual: "annual",
        },
        _0x5bd9c4 = { casual: "Casual", sick: "Sick", annual: "Annual" },
        _0x2cfd9e = {
          5: "Leave Without Pay",
          21: "Social Security Leave",
          9: "Compensatory Leave",
          84: "Lay Off Leave",
          20: "Official Visit",
          10: "Paternity Leave",
        },
        _0x3cecf2 = (_0x5391eb, _0x1c4918) => {
          let _0x347480 = _0x2cfd9e[_0x1c4918].toLowerCase();
          return (
            [..._0x5391eb.options].find(
              (_0x51bf17) => _0x51bf17.value.trim() === _0x1c4918,
            ) ||
            [..._0x5391eb.options].find((_0x3af046) =>
              _0x3af046.text.trim().toLowerCase().includes(_0x347480),
            )
          );
        },
        _0x4fe352 = (_0x4d52dc) => {
          let _0x4202ed = [],
            _0x110cdd = "",
            _0x48baa8 = ![];
          for (let _0x13659a = 0x0; _0x13659a < _0x4d52dc.length; _0x13659a++) {
            let _0x4f303d = _0x4d52dc[_0x13659a];
            if (_0x48baa8) {
              if (_0x4f303d === "\x22" && _0x4d52dc[_0x13659a + 0x1] === "\x22")
                ((_0x110cdd += "\x22"), _0x13659a++);
              else
                _0x4f303d === "\x22"
                  ? (_0x48baa8 = ![])
                  : (_0x110cdd += _0x4f303d);
            } else {
              if (_0x4f303d === "\x22") _0x48baa8 = !![];
              else
                _0x4f303d === ","
                  ? (_0x4202ed.push(_0x110cdd.trim()), (_0x110cdd = ""))
                  : (_0x110cdd += _0x4f303d);
            }
          }
          return (_0x4202ed.push(_0x110cdd.trim()), _0x4202ed);
        },
        _0x4f006b = () => {
          let _0x469287 = null,
            _0x4b098b = 0x0;
          return (
            document.querySelectorAll("table").forEach((_0x6acb7e) => {
              let _0x34a3ec = [..._0x6acb7e.querySelectorAll("th")].map(
                  (_0x16216d) => _0x16216d.innerText.trim().toLowerCase(),
                ),
                _0x59e660 = {};
              _0x34a3ec.forEach((_0xf79914, _0xb2ec34) => {
                ["casual", "sick", "annual"].forEach((_0x56b2ef) => {
                  _0xf79914.includes(_0x56b2ef) &&
                    !(_0x56b2ef in _0x59e660) &&
                    (_0x59e660[_0x56b2ef] = _0xb2ec34);
                });
              });
              let _0x332199 = Object.keys(_0x59e660).length;
              _0x332199 > _0x4b098b &&
                ((_0x469287 = _0x59e660), (_0x4b098b = _0x332199));
            }),
            _0x469287 || {}
          );
        },
        _0x6630f0 = (_0x205f0f) => {
          if (!_0x205f0f) return null;
          let _0x4473b3 = _0x205f0f.querySelector("input,select"),
            _0x123ab8 = (
              _0x4473b3 ? _0x4473b3.value : _0x205f0f.innerText
            ).trim(),
            _0x4dab5f = _0x123ab8.match(/-?\d+(?:\.\d+)?/);
          return _0x4dab5f ? parseFloat(_0x4dab5f[0x0]) : null;
        },
        _0x24c899 = (_0x2943a5, _0x4f8c19) => {
          let _0x3b3e41 = {};
          return (
            ["casual", "sick", "annual"].forEach((_0x1bbc93) => {
              _0x3b3e41[_0x1bbc93] =
                _0x1bbc93 in _0x4f8c19
                  ? _0x6630f0(_0x2943a5.cells[_0x4f8c19[_0x1bbc93]])
                  : null;
            }),
            _0x3b3e41
          );
        },
        _0x3588cc = (_0x1d3456, _0x2220e8, _0x2e420f) => {
          let _0x2c38f0 = Object.keys(_0x4651dc).find(
            (_0x2e4f37) =>
              _0x4651dc[_0x2e4f37] === _0x2220e8 && /^\d$/.test(_0x2e4f37),
          );
          return [..._0x1d3456.options].find((_0x336572) => {
            let _0x5c7ca7 = _0x336572.value.trim().toLowerCase(),
              _0x4f17eb = _0x336572.text.trim().toLowerCase();
            return (
              _0x5c7ca7 === _0x2c38f0 ||
              _0x5c7ca7 === String(_0x2e420f).toLowerCase() ||
              _0x4f17eb.includes(_0x2220e8)
            );
          });
        },
        _0x2f4e5e = (_0x365eef) => {
          let _0x57853e = _0x4888d0(_0x365eef);
          return _0x57853e
            ? Math.round(_0x596323(_0x57853e) / 0x5265c00)
            : null;
        },
        _0x155ab2 = (_0x18968f, _0x308970) => {
          _0x18968f = _0x18968f.trim();
          let _0x3695a6 = _0x4888d0(_0x308970),
            _0xc77f34 = [...document.querySelectorAll("table tbody tr")];
          const _0x30f921 = (_0x72940e) =>
              [..._0x72940e.cells].map((_0x21fc11) =>
                _0x21fc11.innerText.replace(/\s+/g, "\x20").trim(),
              ),
            _0x124352 = (_0x43c283, _0x200325) => {
              if (!_0x3695a6)
                return _0x200325.join("\x20").includes(_0x308970.trim());
              return _0x200325.some((_0x39a181, _0x5aa648) => {
                if (
                  !_0x39a181 ||
                  _0x39a181.length > 0x28 ||
                  _0x43c283.cells[_0x5aa648].querySelector("select,input")
                )
                  return ![];
                let _0x15cc73 = _0x4888d0(_0x39a181);
                return (
                  _0x15cc73 && _0x110531(_0x15cc73) === _0x110531(_0x3695a6)
                );
              });
            };
          let _0x4965e5 = _0xc77f34.find((_0x31d1cb) => {
            let _0x4d5dae = _0x30f921(_0x31d1cb);
            return (
              _0x4d5dae.some((_0x5e9bc3) => _0x5e9bc3 === _0x18968f) &&
              _0x124352(_0x31d1cb, _0x4d5dae)
            );
          });
          if (_0x4965e5) return _0x4965e5;
          return _0xc77f34.find((_0x504d63) => {
            let _0x14e1d3 = _0x30f921(_0x504d63);
            return (
              _0x14e1d3.join("\x20").includes(_0x18968f) &&
              _0x124352(_0x504d63, _0x14e1d3)
            );
          });
        },
        _0xaef20f = 0x2,
        _0x516c24 = (_0x396b4f) =>
          _0x396b4f === null || _0x396b4f === undefined ? "N/A" : _0x396b4f,
        _0x393acf = (_0x4fe0bb) => {
          let _0x127c72 =
              "Emp ID,Attendance Date,Leave Type,Remarks,Status,Casual Balance,Sick Balance,Annual Balance\n",
            _0x8d4334 = _0x4fe0bb
              .map((_0x180607) =>
                _0x180607
                  .map((_0x157938) =>
                    "\x22".concat(
                      String(_0x157938).replace(/"/g, "\x22\x22"),
                      "\x22",
                    ),
                  )
                  .join(","),
              )
              .join("\x0a"),
            _0x3268d9 = document.createElement("a");
          ((_0x3268d9.href = URL.createObjectURL(
            new Blob(["\ufeff" + _0x127c72 + _0x8d4334], { type: "text/csv" }),
          )),
            (_0x3268d9.download = "Leave_Progress_Report.csv"),
            _0x3268d9.click());
        };
      up.onchange = (_0x508a5f) => {
        let _0x56f271 = _0x508a5f.target.files[0x0];
        if (!_0x56f271) return;
        let _0x1279c6 = new FileReader();
        ((_0x1279c6.onload = () => {
          let _0x3ffe59 = _0x1279c6.result
            .split(/\r?\n/)
            .slice(0x1)
            .filter((_0x1e5172) => _0x1e5172.trim())
            .map(_0x4fe352)
            .filter(
              (_0x193625) => _0x193625[0x0] && _0x193625[0x1] && _0x193625[0x2],
            );
          _0x3ffe59 = _0x3ffe59
            .map((_0xfcd704, _0x14283a) => ({ x: _0xfcd704, idx: _0x14283a }))
            .sort((_0x476cff, _0x22740d) => {
              if (_0x476cff["x"][0x0] !== _0x22740d["x"][0x0])
                return _0x476cff.idx - _0x22740d.idx;
              let _0x5938dd = _0x2f4e5e(_0x476cff["x"][0x1]),
                _0x497067 = _0x2f4e5e(_0x22740d["x"][0x1]);
              return _0x5938dd !== null &&
                _0x497067 !== null &&
                _0x5938dd !== _0x497067
                ? _0x5938dd - _0x497067
                : _0x476cff.idx - _0x22740d.idx;
            })
            .map((_0x45d99b) => _0x45d99b["x"]);
          if (!_0x3ffe59.length)
            return alert(
              "❌ No valid rows found in the file (Emp ID, Attendance Date and Leave Type are required)",
            );
          let _0x42aa99 = document.getElementById("avcStatus");
          ((_0x42aa99.style.display = "none"), (_0x42aa99.innerHTML = ""));
          let _0x2cd789 = _0x3ffe59.length,
            _0x1c644f = 0x0,
            _0x366458 = [],
            _0x184e19 = {},
            _0x4bd4f2 = {},
            _0x21f2d0 = document.querySelector(
              "input.form-control.form-control-sm[type='search']",
            ),
            _0x36092a = document.getElementById("progressText"),
            _0x29ec73 = document.getElementById("progressBar");
          if (!_0x21f2d0) return alert("❌ Search box not found");
          let _0x58b710 = window.alert,
            _0x5ad1ec = "";
          ((window.alert = (_0x2a44fa) => {
            _0x5ad1ec = String(_0x2a44fa || "");
          }),
            (function _0x798c3d() {
              if (_0x1c644f >= _0x2cd789) {
                window.alert = _0x58b710;
                let _0x1e0ffa = _0x366458.filter(
                  (_0x1b345c) => _0x1b345c[0x4] === "Ready to Post",
                ).length;
                ((_0x36092a.innerText =
                  "Completed ✔ - Ready to Post: " +
                  _0x1e0ffa +
                  " | Not posted / Not found: " +
                  (_0x366458.length - _0x1e0ffa)),
                  (_0x29ec73.style.width = "100%"),
                  (_0x21f2d0.value = ""),
                  _0x21f2d0.dispatchEvent(
                    new Event("input", { bubbles: !![] }),
                  ),
                  _0x21f2d0.dispatchEvent(
                    new Event("keyup", { bubbles: !![] }),
                  ));
                let _0x4321d3 = _0x366458.filter(
                    (_0x4b4e34) => _0x4b4e34[0x4] !== "Ready to Post",
                  ),
                  _0x37cd92 = {};
                _0x4321d3.forEach((_0x4a8a55) => {
                  _0x37cd92[_0x4a8a55[0x4]] =
                    (_0x37cd92[_0x4a8a55[0x4]] || 0x0) + 0x1;
                });
                let _0x58839f = Object.keys(_0x37cd92)
                  .map(
                    (_0x56cf46) =>
                      "•\x20" +
                      _0x3a7027(_0x56cf46) +
                      ": <b>" +
                      _0x37cd92[_0x56cf46] +
                      "</b>",
                  )
                  .join("<br>");
                ((_0x42aa99.innerHTML = _0x2ceabb({
                  totalLabel: "Total rows in file",
                  total: _0x366458.length,
                  ok: _0x1e0ffa,
                  rej: _0x4321d3.length,
                  details:
                    (_0x58839f
                      ? '<span style="color:#a61e1e;">' +
                        _0x58839f +
                        "</span><br>"
                      : "") +
                    '<hr style="margin:8px 0;border:0;border-top:1px solid #d5deec;">📄 Leave_Progress_Report.csv downloaded',
                })),
                  (_0x42aa99.style.display = "block"),
                  _0x393acf(_0x366458));
                return;
              }
              let [_0x27be29, _0x4c71c0, _0x667652, _0x2dea5e = ""] =
                  _0x3ffe59[_0x1c644f],
                _0x23fa54 = _0x667652.trim(),
                _0x3f4225 = Object.prototype.hasOwnProperty.call(
                  _0x2cfd9e,
                  _0x23fa54,
                ),
                _0x37ad2f = _0x3f4225
                  ? undefined
                  : _0x4651dc[_0x23fa54.toLowerCase()],
                _0x17952b = Math.floor((_0x1c644f / _0x2cd789) * 0x64);
              ((_0x36092a.innerText = "Processing "
                .concat(_0x1c644f + 0x1, " / ")
                .concat(_0x2cd789, "\x20(")
                .concat(_0x17952b, "%)")),
                (_0x29ec73.style.width = _0x17952b + "%"),
                _0x1c644f++);
              if (!_0x37ad2f && !_0x3f4225)
                return (
                  _0x366458.push([
                    _0x27be29,
                    _0x4c71c0,
                    _0x667652,
                    _0x2dea5e,
                    "Invalid leave type (use 1/2/3 or 5/9/10/20/21/84)",
                    "-",
                    "-",
                    "-",
                  ]),
                  _0x798c3d()
                );
              ((_0x5ad1ec = ""),
                (_0x21f2d0.value = _0x27be29.trim()),
                _0x21f2d0.dispatchEvent(new Event("input")),
                setTimeout(() => {
                  let _0x424f8a = _0x155ab2(_0x27be29, _0x4c71c0),
                    _0x5839a6 = _0x3f4225
                      ? _0x2cfd9e[_0x23fa54]
                      : _0x5bd9c4[_0x37ad2f];
                  if (!_0x424f8a)
                    return (
                      _0x366458.push([
                        _0x27be29,
                        _0x4c71c0,
                        _0x5839a6,
                        _0x2dea5e,
                        "Not Found",
                        "-",
                        "-",
                        "-",
                      ]),
                      _0x798c3d()
                    );
                  if (_0x3f4225) {
                    let _0x408f34 = _0x4f006b(),
                      _0x1f25a7 = _0x24c899(_0x424f8a, _0x408f34),
                      _0x56018d = _0x424f8a.querySelector(
                        "input[type='checkbox']",
                      ),
                      _0x316eab = _0x424f8a.querySelector("select"),
                      _0x3fe1e3 = _0x316eab
                        ? _0x3cecf2(_0x316eab, _0x23fa54)
                        : null;
                    const _0x5614f3 = (_0x562118) =>
                      _0x366458.push([
                        _0x27be29,
                        _0x4c71c0,
                        _0x5839a6,
                        _0x2dea5e,
                        _0x562118,
                        _0x516c24(_0x1f25a7.casual),
                        _0x516c24(_0x1f25a7.sick),
                        _0x516c24(_0x1f25a7.annual),
                      ]);
                    if (!_0x316eab || !_0x3fe1e3)
                      return (
                        _0x5614f3(
                          "Leave type '" +
                            _0x5839a6 +
                            "' (" +
                            _0x23fa54 +
                            ") not found in dropdown",
                        ),
                        _0x798c3d()
                      );
                    _0x56018d && !_0x56018d.checked && _0x56018d.click();
                    ((_0x316eab.value = _0x3fe1e3.value),
                      _0x316eab.dispatchEvent(
                        new Event("change", { bubbles: !![] }),
                      ));
                    let _0x29c93c =
                      _0x424f8a.querySelectorAll("input[type='text']");
                    if (_0x29c93c.length) {
                      let _0x46e139 = _0x29c93c[_0x29c93c.length - 0x1];
                      ((_0x46e139.value = _0x2dea5e),
                        _0x46e139.dispatchEvent(
                          new Event("input", { bubbles: !![] }),
                        ));
                    }
                    setTimeout(() => {
                      (_0x316eab.value !== _0x3fe1e3.value
                        ? (_0x56018d && _0x56018d.checked && _0x56018d.click(),
                          _0x5614f3(
                            "Could not select leave type '" +
                              _0x5839a6 +
                              "\x27",
                          ))
                        : _0x5614f3("Ready to Post"),
                        _0x798c3d());
                    }, 0x12c);
                    return;
                  }
                  let _0x1fafa5 = _0x2f4e5e(_0x4c71c0);
                  if (_0x37ad2f === "casual" && _0x1fafa5 !== null) {
                    let _0x11dd74 = (_0x184e19[_0x27be29.trim()] ||= new Set()),
                      _0x27b646 = 0x0,
                      _0x387b21 = 0x0;
                    while (_0x11dd74.has(_0x1fafa5 - 0x1 - _0x27b646)) {
                      _0x27b646++;
                    }
                    while (_0x11dd74.has(_0x1fafa5 + 0x1 + _0x387b21)) {
                      _0x387b21++;
                    }
                    if (_0x27b646 + _0x387b21 + 0x1 > _0xaef20f) {
                      let _0x4ec238 = _0x4f006b(),
                        _0x650b72 = _0x24c899(_0x424f8a, _0x4ec238);
                      return (
                        _0x366458.push([
                          _0x27be29,
                          _0x4c71c0,
                          _0x5839a6,
                          _0x2dea5e,
                          "Not Posted - As per policy, 3rd consecutive Casual leave cannot be posted",
                          _0x516c24(_0x650b72.casual),
                          _0x516c24(_0x650b72.sick),
                          _0x516c24(_0x650b72.annual),
                        ]),
                        _0x798c3d()
                      );
                    }
                  }
                  let _0x25375b = _0x4f006b(),
                    _0x553770 = _0x24c899(_0x424f8a, _0x25375b),
                    _0x1e94f3 = _0x27be29.trim() + "|" + _0x37ad2f,
                    _0x16b37a = _0x4bd4f2[_0x1e94f3] || 0x0,
                    _0x170f45 =
                      _0x553770[_0x37ad2f] === null
                        ? null
                        : _0x553770[_0x37ad2f] - _0x16b37a,
                    _0x2e91fb = _0x424f8a.querySelector(
                      "input[type='checkbox']",
                    ),
                    _0x3e4af7 = _0x424f8a.querySelector("select"),
                    _0x4fd767 = _0x3e4af7
                      ? _0x3588cc(_0x3e4af7, _0x37ad2f, _0x667652)
                      : null;
                  const _0x5ad576 = (_0x51a8d8) =>
                    _0x366458.push([
                      _0x27be29,
                      _0x4c71c0,
                      _0x5839a6,
                      _0x2dea5e,
                      _0x51a8d8,
                      _0x516c24(_0x553770.casual),
                      _0x516c24(_0x553770.sick),
                      _0x516c24(_0x553770.annual),
                    ]);
                  if (_0x170f45 !== null && _0x170f45 <= 0x0)
                    return (_0x5ad576("Zero leave balance"), _0x798c3d());
                  if (!_0x3e4af7 || !_0x4fd767)
                    return (_0x5ad576("Zero leave balance"), _0x798c3d());
                  _0x2e91fb && !_0x2e91fb.checked && _0x2e91fb.click();
                  ((_0x3e4af7.value = _0x4fd767.value),
                    _0x3e4af7.dispatchEvent(
                      new Event("change", { bubbles: !![] }),
                    ));
                  let _0x1b3413 =
                    _0x424f8a.querySelectorAll("input[type='text']");
                  if (_0x1b3413.length) {
                    let _0x37c096 = _0x1b3413[_0x1b3413.length - 0x1];
                    ((_0x37c096.value = _0x2dea5e),
                      _0x37c096.dispatchEvent(
                        new Event("input", { bubbles: !![] }),
                      ));
                  }
                  setTimeout(() => {
                    let _0x33c219 =
                      /balance|insufficient|not available|exceed/i.test(
                        _0x5ad1ec,
                      ) || _0x3e4af7.value !== _0x4fd767.value;
                    (_0x33c219
                      ? (_0x2e91fb && _0x2e91fb.checked && _0x2e91fb.click(),
                        _0x5ad576("Zero leave balance"))
                      : ((_0x4bd4f2[_0x1e94f3] = _0x16b37a + 0x1),
                        _0x37ad2f === "casual" &&
                          _0x1fafa5 !== null &&
                          _0x184e19[_0x27be29.trim()].add(_0x1fafa5),
                        _0x5ad576("Ready to Post")),
                      _0x798c3d());
                  }, 0x12c);
                }, 0x12c));
            })());
        }),
          _0x1279c6.readAsText(_0x56f271));
      };
    };
  _0x24c1bd() &&
    location.hash === "#cpauto" &&
    (history.replaceState(null, "", location.pathname + location.search),
    _0x584328.remove(),
    _0x1cfd47());
})();
