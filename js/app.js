(function () {
  var D = window.PORTAL_DATA;

  // 1. Inject initial HTML for Tabs 1..10
  for (var i = 1; i <= 10; i++) {
    var el = document.getElementById("tab" + i);
    if (el && D["tab" + i]) el.innerHTML = D["tab" + i];
  }

  // 2. Sidebar Tab Navigation
  var navBtns = document.querySelectorAll(".nav-btn");
  navBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = btn.getAttribute("data-tab");
      navBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      document.querySelectorAll(".tab-panel").forEach(function (p) {
        p.classList.toggle("active", p.id === target);
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (target === "tab8") updateOptSim();
    });
  });

  // 3. Theme Toggle
  var savedTheme = localStorage.getItem("rk_portal_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  document.getElementById("themeToggleBtn").addEventListener("click", function () {
    var cur = document.documentElement.setAttribute ? document.documentElement.getAttribute("data-theme") : "dark";
    var next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("rk_portal_theme", next);
    updateOptSim();
  });

  // 4. Copy Code Helper
  window.copyCode = function (btn) {
    var pre = btn.closest(".code-box").querySelector("pre");
    if (!pre) return;
    var txt = pre.innerText;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt);
    } else {
      var ta = document.createElement("textarea");
      ta.value = txt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    var old = btn.innerText;
    btn.innerText = "已复制 ✓";
    setTimeout(function () { btn.innerText = old; }, 1600);
  };

  // 5. Module 02: Interactive Pipeline Explorer
  var flowBar = document.getElementById("pipelineFlowBar");
  var detailBox = document.getElementById("pipelineDetailBox");
  window.selectPipeNode = function (idx) {
    var nodes = D.pipelineNodes;
    var n = nodes[idx];
    document.querySelectorAll(".pipe-node").forEach(function (b, i) {
      b.classList.toggle("active", i === idx);
    });
    detailBox.innerHTML =
      '<div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px; align-items:center; margin-bottom:10px;">' +
        '<h3 style="margin:0;">' + n.short + '</h3>' +
        '<span class="badge">' + n.layer + '</span>' +
      '</div>' +
      '<div class="alert" style="margin:8px 0 14px;"><strong>🎯 一句话通俗比喻：</strong> ' + n.analogy + '</div>' +
      n.detail +
      '<div class="code-box"><div class="code-header"><span>对应实战检查 / 排错要点</span><button class="copy-btn" onclick="copyCode(this)">复制</button></div><pre>' + n.cmd + '</pre></div>';
  };
  if (flowBar && D.pipelineNodes) {
    var html = "";
    D.pipelineNodes.forEach(function (n, idx) {
      if (idx > 0) html += '<span class="pipe-arrow">→</span>';
      html += '<button class="pipe-node" onclick="selectPipeNode(' + idx + ')">' + n.short + '</button>';
    });
    flowBar.innerHTML = html;
    selectPipeNode(0);
  }

  // 6. Module 03: Interactive CMOS Encyclopedia & Timing Calculator
  var topicBar = document.getElementById("cmosTopicBar");
  var topicDetail = document.getElementById("cmosTopicDetail");
  window.selectCmosTopic = function (idx) {
    if (!D.cmosTopics || !topicDetail) return;
    var t = D.cmosTopics[idx];
    topicBar.querySelectorAll(".pill-btn").forEach(function (b, i) {
      b.classList.toggle("active", i === idx);
    });
    topicDetail.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">' +
        '<h4 style="margin:0;font-size:16px;">' + t.short + '</h4>' +
        '<span class="badge badge-ok">' + t.badge + '</span>' +
      '</div>' +
      '<div class="alert" style="margin:0 0 12px;"><strong>💡 通俗生活化比喻：</strong> ' + t.analogy + '</div>' +
      t.detail +
      '<div style="margin-top:10px;padding:10px 12px;border-radius:8px;background:var(--code-bg);font-size:12.5px;color:var(--primary);font-family:monospace;">📌 ' + t.regNote + '</div>';
  };
  if (topicBar && D.cmosTopics) {
    var btns = "";
    D.cmosTopics.forEach(function (t, i) {
      btns += '<button class="pill-btn ' + (i === 0 ? "active" : "") + '" onclick="selectCmosTopic(' + i + ')">' + t.short + '</button>';
    });
    topicBar.innerHTML = btns;
    window.selectCmosTopic(0);
  }

  window.updateCmosCalc = function () {
    var pclkEl = document.getElementById("cmosPclk");
    if (!pclkEl) return;
    var pclkMhz = parseFloat(pclkEl.value);
    var hts = parseInt(document.getElementById("cmosHts").value, 10);
    var vts = parseInt(document.getElementById("cmosVts").value, 10);
    var expMs = parseFloat(document.getElementById("cmosExp").value);
    var omega = parseFloat(document.getElementById("cmosOmega").value);

    document.getElementById("lblCmosPclk").innerText = pclkMhz + " MHz";
    document.getElementById("lblCmosHts").innerText = hts + " clk (0x" + hts.toString(16).toUpperCase() + ")";
    document.getElementById("lblCmosVts").innerText = vts + " rows (0x" + vts.toString(16).toUpperCase() + ")";
    document.getElementById("lblCmosExp").innerText = expMs.toFixed(1) + " ms";
    document.getElementById("lblCmosOmega").innerText = omega + " °/s";

    var lineTimeUs = hts / pclkMhz;
    var frameTimeMs = (hts * vts) / (pclkMhz * 1000.0);
    var maxFps = 1000.0 / frameTimeMs;
    var expRows = Math.round((expMs * 1000.0) / lineTimeUs);
    var degMoved = omega * (expMs / 1000.0);
    var pxBlur = degMoved / (137.5 / 1200.0);
    var expFits = expRows < (vts - 16);
    var blurOk = pxBlur <= 2.5;

    var statusCls = (expFits && blurOk) ? "alert-success" : "alert-danger";
    var statusMsg = !expFits
      ? "⚠️ 当前曝光行数 (" + expRows + " 行) 超过了帧长 VTS (" + vts + " 行)，硬件会被迫拉长帧周期导致掉帧！请增大 VTS 或缩短曝光时间。"
      : (blurOk
          ? "✅ 时序与防抖健康！单行耗时 " + lineTimeUs.toFixed(2) + " μs，旋转运动拖影仅 " + pxBlur.toFixed(2) + " 像素，适合 FAST-LIVO2 跟踪。"
          : "⚠️ 运动模糊偏大（拖影 " + pxBlur.toFixed(1) + " 像素 > 2.5px）！建议将曝光时间锁死在 ≤ 3ms 并提高模拟增益。");

    document.getElementById("cmosCalcResult").innerHTML =
      '<div class="grid-3" style="margin-bottom:10px;">' +
        '<div class="stat-card" style="padding:10px;"><div class="stat-label">输出帧率上限 FPS</div><div class="stat-val" style="font-size:18px;">' + maxFps.toFixed(1) + ' Hz</div></div>' +
        '<div class="stat-card" style="padding:10px;"><div class="stat-label">对应曝光行数 EXP</div><div class="stat-val" style="font-size:18px;">' + expRows + ' 行</div></div>' +
        '<div class="stat-card" style="padding:10px;"><div class="stat-label">旋转拖影估计</div><div class="stat-val" style="font-size:18px;">' + pxBlur.toFixed(2) + ' px</div></div>' +
      '</div>' +
      '<div class="alert ' + statusCls + '" style="margin:0;font-size:13px;">' + statusMsg + '</div>';
  };
  window.updateCmosCalc();

  // 7. Module 04: 4-Bundle Schematic Highlighter, Dual-Board Plan Switcher & Pinout Filter
  var schemPins = [
    {n:"D1",s:"XCLKI",g:"ctrl"},{n:"A6",s:"DOGND",g:"pwr"},{n:"A5",s:"XSHUTDN",g:"ctrl"},{n:"A3",s:"SCL",g:"ctrl"},{n:"B3",s:"SDA",g:"ctrl"},
    {n:"C4",s:"SID(0x30)",g:"ctrl"},{n:"F6",s:"MD0P",g:"mipi"},{n:"E6",s:"MD0N",g:"mipi"},{n:"F4",s:"MD1P",g:"mipi"},{n:"E4",s:"MD1N",g:"mipi"},
    {n:"F5",s:"MCP(CLK+)",g:"mipi"},{n:"E5",s:"MCN(CLK-)",g:"mipi"},{n:"F7",s:"MD2P",g:"mipi"},{n:"E7",s:"MD2N",g:"mipi"},{n:"F3",s:"MD3P",g:"mipi"},
    {n:"E3",s:"MD3N",g:"mipi"},{n:"B1",s:"AVDD 2.8V",g:"pwr"},{n:"C5",s:"DOVDD 1.8V",g:"pwr"},{n:"B6",s:"DVDD 1.2V",g:"pwr"},{n:"A8",s:"AGND",g:"pwr"},
    {n:"D3",s:"FSYNC(入)",g:"sync"},{n:"B5",s:"EFSYNC(入)",g:"sync"},{n:"A7",s:"STROBE(出)",g:"sync"},{n:"E2",s:"DOGND",g:"pwr"},{n:"C3",s:"INTR",g:"nc"},
    {n:"E1",s:"GPIO1",g:"nc"},{n:"F2",s:"GPIO0",g:"nc"},{n:"A4",s:"SCL_EEP",g:"nc"},{n:"B4",s:"SDA_EEP",g:"nc"},{n:"F8",s:"DOGND",g:"pwr"}
  ];
  var explain = {
    all: "这是《SC233HGS 数据手册 P8~P9》核心引脚浓缩视图。无论外面套的是 22Pin FPC 还是视元同轴线，内部永远是这 4 捆电线！点击上方按钮逐一高亮：",
    pwr: "【① 三路供电与屏蔽地】AVDD(2.8V 模拟抽水工，最怕纹波)、DOVDD(1.8V 接口电，决定信号耐压上限 2.1V！)、DVDD(1.2V 数字核电)；22Pin 刚性板已内置 LDO 只需外部喂一路 3.3V。",
    ctrl: "【② 1.8V 慢速控制面】SCL/SDA 走 I2C 协议（SID 默认下拉对应地址 0x30）下发初始化表、窗口裁剪与曝光增益；XSHUTDN 低电平复位；XCLKI 输入 24MHz/27MHz 参考时钟。",
    mipi: "【③ MIPI 高速差分通道】1 对时钟线 MCP/MCN + 4 对数据线 MD0~MD3（2-Lane 同轴款只用 MD0/MD1），单向把 10-bit RAW 原始图像高速送入 RK3588S D-PHY。",
    sync: "【④ 旋转雷达硬同步灵魂线（无 BMI270）】D3(FSYNC) 或 B5(EFSYNC) 接收雷达同步脉冲（3.3V 需分压至 1.8V！）触发全局同时曝光；A7(LED STROBE) 输出真实曝光窗口高电平测算微秒级中点！"
  };
  var borderColor = { pwr: "var(--danger)", ctrl: "var(--warn)", mipi: "var(--primary)", sync: "var(--success)", nc: "var(--border)" };

  window.hlSchemGroup = function (g, btn) {
    if (btn) {
      btn.parentElement.querySelectorAll(".pill-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
    }
    var grid = document.getElementById("schemPinGrid");
    var exp = document.getElementById("schemGroupExplain");
    if (!grid || !exp) return;
    var html = "";
    schemPins.forEach(function (p) {
      var op = (g !== "all" && p.g !== g) ? "0.22" : (p.g === "nc" ? "0.45" : "1");
      html += '<div style="padding:8px 4px;border-radius:8px;border:1.5px solid ' + borderColor[p.g] + ';background:var(--bg-elev);text-align:center;opacity:' + op + ';font-family:monospace;">' +
        '<div style="font-size:11px;color:var(--text-muted);">Ball ' + p.n + '</div>' +
        '<div style="font-size:12.5px;font-weight:700;color:' + borderColor[p.g] + ';">' + p.s + '</div>' +
      '</div>';
    });
    grid.innerHTML = html;
    exp.innerHTML = '<strong>📌 SC233HGS 信号组解读：</strong> ' + explain[g];
  };
  window.hlSchemGroup("all");

  window.selectSc233Plan = function (key, btn) {
    if (btn) {
      btn.parentElement.querySelectorAll(".pill-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
    }
    var box = document.getElementById("sc233PlanBox");
    if (!box || !D.sc233BoardPlans || !D.sc233BoardPlans[key]) return;
    var p = D.sc233BoardPlans[key];
    box.innerHTML =
      '<div style="padding:16px;border-radius:12px;border:1px solid var(--primary);background:var(--bg-elev);">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">' +
          '<h4 style="margin:0;color:var(--primary);">' + p.title + '</h4>' +
          '<span class="badge badge-ok">' + p.tag + '</span>' +
        '</div>' +
        '<p style="margin:0 0 10px;font-size:13.5px;color:var(--text-muted);">' + p.summary + '</p>' +
        p.hwSteps +
        '<div style="margin-top:10px;font-size:12.5px;">📄 <strong>配套本地设备树源码：</strong> <a href="' + p.dtsFile + '" target="_blank" style="color:var(--primary);">' + p.dtsFile + '</a></div>' +
      '</div>';
  };
  window.selectSc233Plan("radxa_22p");

  window.filterPins = function (mode, btn) {
    if (btn) {
      btn.parentElement.querySelectorAll(".pill-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
    }
    var tbody = document.getElementById("pinoutTableBody");
    if (!tbody || !D.pinout30) return;
    var rows = "";
    D.pinout30.forEach(function (p) {
      if (mode === "warn" && !p.warn) return;
      var badgeCls = p.warn ? "badge-warn" : "";
      rows += '<tr>' +
        '<td><strong>#' + p.pin + '</strong></td>' +
        '<td><code class="inline">' + p.name + '</code></td>' +
        '<td><span class="badge ' + badgeCls + '">' + p.type + '</span></td>' +
        '<td><strong>' + p.volt + '</strong></td>' +
        '<td>' + p.dest + '</td>' +
      '</tr>';
    });
    tbody.innerHTML = rows;
  };
  filterPins("all");

  // 8. Module 08: Interactive Optical Simulator (Defaulted to SC233HGS 1200x1200 + f=1.50mm)
  var selSensor = document.getElementById("optSensor");
  if (selSensor && D.sensors) {
    var opts = "";
    Object.keys(D.sensors).forEach(function (k) {
      var s = D.sensors[k];
      opts += '<option value="' + k + '">' + s.name + ' [' + s.w + '×' + s.h + ', ' + s.px + 'μm, ' + s.format + ']</option>';
    });
    selSensor.innerHTML = opts;
  }

  window.onSensorChange = function () {
    var s = D.sensors[document.getElementById("optSensor").value];
    var rw = document.getElementById("optRoiW");
    var rh = document.getElementById("optRoiH");
    rw.max = s.w;
    rh.max = s.h;
    rw.value = Math.min(parseInt(rw.value, 10), s.w);
    rh.value = Math.min(parseInt(rh.value, 10), s.h);
    updateOptSim();
  };

  window.applyOptPreset = function (name, btn) {
    var btns = document.querySelectorAll("#tab8 .pill-btn");
    btns.forEach(function (b) { b.classList.remove("active"); });
    if (btn) btn.classList.add("active");

    var sEl = document.getElementById("optSensor");
    var mEl = document.getElementById("optModel");
    var fEl = document.getElementById("optFocal");
    var icEl = document.getElementById("optIC");
    var rwEl = document.getElementById("optRoiW");
    var rhEl = document.getElementById("optRoiH");

    if (name === "sc233_sq") {
      sEl.value = "sc233hgs"; onSensorChange();
      mEl.value = "equidistant"; fEl.value = 1.50; icEl.value = 6.2; rwEl.value = 1200; rhEl.value = 1200;
    } else if (name === "ego_crop") {
      sEl.value = "sc233hgs"; onSensorChange();
      mEl.value = "equisolid"; fEl.value = 1.84; icEl.value = 6.0; rwEl.value = 1200; rhEl.value = 1200;
    } else if (name === "ego206") {
      sEl.value = "sc233hgs"; onSensorChange();
      mEl.value = "equisolid"; fEl.value = 1.84; icEl.value = 6.0; rwEl.value = 1920; rhEl.value = 1200;
    } else if (name === "bad_pinhole") {
      sEl.value = "sc233hgs"; onSensorChange();
      mEl.value = "rectilinear"; fEl.value = 2.80; icEl.value = 7.0; rwEl.value = 1920; rhEl.value = 1200;
    }
    updateOptSim();
  };

  function calcFovDeg(sizeMm, fMm, model) {
    var r = sizeMm / 2.0;
    if (model === "equidistant") {
      return Math.min(235, (2.0 * (r / fMm)) * (180.0 / Math.PI));
    } else if (model === "equisolid") {
      var ratio = Math.min(0.9999, r / (2.0 * fMm));
      return Math.min(235, 4.0 * Math.asin(ratio) * (180.0 / Math.PI));
    } else {
      return 2.0 * Math.atan(r / fMm) * (180.0 / Math.PI);
    }
  }

  window.updateOptSim = function () {
    var sEl = document.getElementById("optSensor");
    if (!sEl) return;
    var sKey = sEl.value;
    var s = D.sensors[sKey];
    var model = document.getElementById("optModel").value;
    var f = parseFloat(document.getElementById("optFocal").value);
    var ic = parseFloat(document.getElementById("optIC").value);
    var roiW = Math.min(s.w, parseInt(document.getElementById("optRoiW").value, 10));
    var roiH = Math.min(s.h, parseInt(document.getElementById("optRoiH").value, 10));
    roiW = roiW - (roiW % 2);
    roiH = roiH - (roiH % 2);

    document.getElementById("lblFocal").innerText = f.toFixed(2) + " mm";
    document.getElementById("lblIC").innerText = ic.toFixed(2) + " mm";
    document.getElementById("lblRoiW").innerText = roiW + " px";
    document.getElementById("lblRoiH").innerText = roiH + " px";

    var fullWMm = (s.w * s.px) / 1000.0;
    var fullHMm = (s.h * s.px) / 1000.0;
    var roiWMm = (roiW * s.px) / 1000.0;
    var roiHMm = (roiH * s.px) / 1000.0;
    var roiDiagMm = Math.sqrt(roiWMm * roiWMm + roiHMm * roiHMm);

    var hfov = calcFovDeg(roiWMm, f, model);
    var vfov = calcFovDeg(roiHMm, f, model);
    var dfov = calcFovDeg(roiDiagMm, f, model);
    var ratio = (roiW / roiH).toFixed(2);

    var fovOk = hfov >= 116.5 && hfov <= 150.5 && vfov >= 116.5 && vfov <= 150.5;
    var icOk = ic >= roiDiagMm;
    var sqOk = (roiW / roiH >= 0.80) && (roiW / roiH <= 1.28);

    var cv = document.getElementById("optCanvas");
    if (cv && cv.getContext) {
      var ctx = cv.getContext("2d");
      var cw = cv.width, ch = cv.height;
      ctx.clearRect(0, 0, cw, ch);
      ctx.fillStyle = "#080e1a";
      ctx.fillRect(0, 0, cw, ch);

      var scale = 34.0;
      var cx = cw / 2.0, cy = ch / 2.0;

      ctx.beginPath();
      ctx.arc(cx, cy, (ic / 2.0) * scale, 0, Math.PI * 2);
      ctx.fillStyle = icOk ? "rgba(52, 211, 153, 0.10)" : "rgba(248, 113, 113, 0.12)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = icOk ? "#34d399" : "#f87171";
      ctx.stroke();
      ctx.setLineDash([]);

      var fw = fullWMm * scale, fh = fullHMm * scale;
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(cx - fw / 2, cy - fh / 2, fw, fh);

      var rw = roiWMm * scale, rh = roiHMm * scale;
      ctx.fillStyle = fovOk && icOk ? "rgba(56, 189, 248, 0.24)" : "rgba(251, 191, 36, 0.22)";
      ctx.fillRect(cx - rw / 2, cy - rh / 2, rw, rh);
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(cx - rw / 2, cy - rh / 2, rw, rh);

      ctx.fillStyle = "#cbd5e1";
      ctx.font = "12px sans-serif";
      ctx.fillText("虚线圆: 镜头成像圈 Φ=" + ic.toFixed(1) + "mm (" + (icOk ? "覆盖无黑边 ✓" : "四角有黑圈暗角 ✗") + ")", 14, 22);
      ctx.fillStyle = "#94a3b8";
      ctx.fillText("灰框: 原生全靶面 " + fullWMm.toFixed(2) + "×" + fullHMm.toFixed(2) + "mm", 14, 42);
      ctx.fillStyle = "#38bdf8";
      ctx.fillText("蓝框: 裁剪有效区 " + roiWMm.toFixed(2) + "×" + roiHMm.toFixed(2) + "mm (对角 " + roiDiagMm.toFixed(2) + "mm)", 14, 62);
    }

    var verdictCls = (fovOk && icOk && sqOk) ? "alert-success" : "alert-danger";
    var verdictTxt = (fovOk && icOk && sqOk)
      ? "✅ 满足旋转雷达 + FAST-LIVO2 视场指标！近似正方形、无暗角黑边且覆盖充分！"
      : "⚠️ 参数提醒：" +
        (!fovOk ? "【水平或垂直视场角偏离 117°~150° 目标范围】 " : "") +
        (!icOk ? "【镜头成像圈小于 ROI 对角线 " + roiDiagMm.toFixed(2) + "mm，画面四角有黑圈！】 " : "") +
        (!sqOk ? "【长宽比 " + ratio + ":1 偏宽，建议把 ROI 宽度拉到 1200px 居中裁方】" : "");

    document.getElementById("optReadout").innerHTML =
      '<div class="grid-3" style="margin-bottom:10px;">' +
        '<div class="stat-card" style="padding:10px 14px;"><div class="stat-label">水平视场角 HFOV</div><div class="stat-val" style="font-size:18px;">' + hfov.toFixed(1) + '°</div></div>' +
        '<div class="stat-card" style="padding:10px 14px;"><div class="stat-label">垂直视场角 VFOV</div><div class="stat-val" style="font-size:18px;">' + vfov.toFixed(1) + '°</div></div>' +
        '<div class="stat-card" style="padding:10px 14px;"><div class="stat-label">对角 DFOV / 比例</div><div class="stat-val" style="font-size:18px;">' + dfov.toFixed(1) + '° (' + ratio + ':1)</div></div>' +
      '</div>' +
      '<div class="alert ' + verdictCls + '" style="margin:0;">' + verdictTxt + '</div>';

    var leftOff = Math.floor((s.w - roiW) / 2);
    leftOff = leftOff - (leftOff % 2);
    var topOff = Math.floor((s.h - roiH) / 2);
    topOff = topOff - (topOff % 2);

    var regPre = document.getElementById("optRegCode");
    if (sKey === "sc233hgs") {
      var colS = 8 + leftOff;
      var rowS = 8 + topOff;
      var h2 = function (n) { return "0x" + ("00" + (n & 0xff).toString(16).toUpperCase()).slice(-2); };
      regPre.innerText =
        "/* SC233HGS 居中偶对齐窗口寄存器 (" + roiW + "x" + roiH + ", 左偏移=" + leftOff + "px, 上偏移=" + topOff + "px, SBGGR10 相位不变) */\n" +
        "static const struct regval sc233hgs_" + roiW + "x" + roiH + "_roi[] = {\n" +
        "    {0x3208, " + h2(roiW >> 8) + "}, {0x3209, " + h2(roiW) + "}, /* WIN_WIDTH  = " + roiW + " */\n" +
        "    {0x320a, " + h2(roiH >> 8) + "}, {0x320b, " + h2(roiH) + "}, /* WIN_HEIGHT = " + roiH + " */\n" +
        "    {0x3210, " + h2(colS >> 8) + "}, {0x3211, " + h2(colS) + "}, /* COL_START  = " + colS + " (8 + " + leftOff + ") */\n" +
        "    {0x3212, " + h2(rowS >> 8) + "}, {0x3213, " + h2(rowS) + "}, /* ROW_START  = " + rowS + " (8 + " + topOff + ") */\n" +
        "};";
    } else {
      regPre.innerText =
        "/* 当前对比传感器: " + s.name + " */\n" +
        "/* 居中偶对齐裁剪参数: left = " + leftOff + ", top = " + topOff + ", width = " + roiW + ", height = " + roiH + " */\n" +
        "/* (切换回 SmartSens SC233HGS 即可实时生成 0x3208~0x3213 精确寄存器数组) */";
    }
  };
  updateOptSim();

  // 9. Module 09: Camera & Shop Filter Table
  window.filterCams = function (mode, btn) {
    if (btn) {
      btn.parentElement.querySelectorAll(".pill-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
    }
    var tbody = document.getElementById("camTableBody");
    if (!tbody || !D.cameras) return;
    var html = "";
    D.cameras.forEach(function (c) {
      if (mode === "color" && c.color !== "color") return;
      if (mode === "mono" && c.color !== "mono") return;
      if (mode === "easy" && c.rk_diff !== "easy") return;

      var cBadge = c.color === "color" ? '<span class="badge badge-ok">彩色 -CS</span>' : '<span class="badge">黑白 -MS</span>';
      html += '<tr>' +
        '<td><strong>' + c.rank + '</strong><div style="margin-top:4px;">' + cBadge + '</div></td>' +
        '<td><strong>' + c.brand + ' · ' + c.model + '</strong><div style="font-size:12px;color:var(--primary);margin-top:3px;">' + c.shop + '</div></td>' +
        '<td><strong>' + c.sensor + '</strong><div style="font-size:12.5px;color:var(--text-muted);">' + c.res + '</div></td>' +
        '<td>' + c.size + '<div style="font-size:12px;color:var(--success);margin-top:3px;">' + c.trig + '</div></td>' +
        '<td>' + c.lens_match + '</td>' +
        '<td><strong>' + c.price + '</strong></td>' +
        '<td style="font-size:13px;">' + c.note + '</td>' +
      '</tr>';
    });
    tbody.innerHTML = html;
  };
  filterCams("all");

  // 10. Module 10: Persistent Checklist (v3 key for SC233HGS dual-board roadmap)
  var checkKey = "rk3588s_sc233hgs_fastlivo_checks_v3";
  function getChecks() {
    try { return JSON.parse(localStorage.getItem(checkKey) || "{}"); } catch (e) { return {}; }
  }
  function renderChecklist() {
    var box = document.getElementById("checklistContainer");
    if (!box || !D.checklist) return;
    var state = getChecks();
    var total = 0, done = 0, html = "";
    D.checklist.forEach(function (group) {
      html += '<h4 style="margin:18px 0 10px; color:var(--primary);">' + group.phase + '</h4>';
      group.items.forEach(function (it) {
        total++;
        var isDone = !!state[it.id];
        if (isDone) done++;
        html += '<label class="check-item ' + (isDone ? "done" : "") + '">' +
          '<input type="checkbox" ' + (isDone ? "checked" : "") + ' onchange="toggleCheck(\'' + it.id + '\', this.checked)" />' +
          '<span class="check-title">' + it.title + '</span>' +
        '</label>';
      });
    });
    box.innerHTML = html;
    var pct = total ? Math.round((done / total) * 100) : 0;
    document.getElementById("progressText").innerText = done + "/" + total + " (" + pct + "%)";
    document.getElementById("progressBar").style.width = pct + "%";
  }
  window.toggleCheck = function (id, checked) {
    var state = getChecks();
    state[id] = checked;
    localStorage.setItem(checkKey, JSON.stringify(state));
    renderChecklist();
  };
  window.resetChecklist = function () {
    localStorage.removeItem(checkKey);
    renderChecklist();
  };
  renderChecklist();
})();
