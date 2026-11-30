(function () {
  var D = window.PORTAL_DATA;

  // 1. Inject initial HTML for each tab
  for (var i = 1; i <= 12; i++) {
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
      if (target === "tab6") updateOptSim();
    });
  });

  // 3. Theme Toggle
  var savedTheme = localStorage.getItem("rk_portal_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  document.getElementById("themeToggleBtn").addEventListener("click", function () {
    var cur = document.documentElement.getAttribute("data-theme");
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
      '<div class="code-box"><div class="code-header"><span>对应实战检查 / 排错命令</span><button class="copy-btn" onclick="copyCode(this)">复制</button></div><pre>' + n.cmd + '</pre></div>';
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

  // 6. Module 04: 30-Pin Pinout Filter
  window.filterPins = function (mode, btn) {
    if (btn) {
      btn.parentElement.querySelectorAll(".pill-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
    }
    var tbody = document.getElementById("pinoutTableBody");
    if (!tbody) return;
    var rows = "";
    D.pinout30.forEach(function (p) {
      if (mode === "warn" && !p.warn) return;
      var badgeCls = p.warn ? "badge-warn" : "";
      rows += '<tr>' +
        '<td><strong>Pin ' + p.pin + '</strong></td>' +
        '<td><code class="inline">' + p.name + '</code></td>' +
        '<td><span class="badge ' + badgeCls + '">' + p.type + '</span></td>' +
        '<td><strong>' + p.volt + '</strong></td>' +
        '<td>' + p.dest + '</td>' +
      '</tr>';
    });
    tbody.innerHTML = rows;
  };
  filterPins("all");

  // 7. Module 06: Interactive Optical Simulator
  var selSensor = document.getElementById("optSensor");
  if (selSensor) {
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
    var btns = document.querySelectorAll("#tab6 .pill-btn");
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
    } else if (name === "ego206") {
      sEl.value = "sc233hgs"; onSensorChange();
      mEl.value = "equisolid"; fEl.value = 1.84; icEl.value = 6.0; rwEl.value = 1920; rhEl.value = 1200;
    } else if (name === "stock110") {
      sEl.value = "ar0234"; onSensorChange();
      mEl.value = "rectilinear"; fEl.value = 2.80; icEl.value = 7.0; rwEl.value = 1920; rhEl.value = 1200;
    } else if (name === "ar0234_sq") {
      sEl.value = "ar0234"; onSensorChange();
      mEl.value = "equidistant"; fEl.value = 1.50; icEl.value = 6.2; rwEl.value = 1200; rhEl.value = 1200;
    } else if (name === "ar0234_rect") {
      sEl.value = "ar0234"; onSensorChange();
      mEl.value = "equidistant"; fEl.value = 1.55; icEl.value = 6.2; rwEl.value = 1360; rhEl.value = 1200;
    } else if (name === "og02b10") {
      sEl.value = "og02b10"; onSensorChange();
      mEl.value = "equidistant"; fEl.value = 1.85; icEl.value = 6.5; rwEl.value = 1600; rhEl.value = 1300;
    } else if (name === "sc132") {
      sEl.value = "sc132"; onSensorChange();
      mEl.value = "equidistant"; fEl.value = 1.38; icEl.value = 4.8; rwEl.value = 1080; rhEl.value = 1280;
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
    var sKey = document.getElementById("optSensor").value;
    var s = D.sensors[sKey];
    var model = document.getElementById("optModel").value;
    var f = parseFloat(document.getElementById("optFocal").value);
    var ic = parseFloat(document.getElementById("optIC").value);
    var roiW = Math.min(s.w, parseInt(document.getElementById("optRoiW").value, 10));
    var roiH = Math.min(s.h, parseInt(document.getElementById("optRoiH").value, 10));
    // Ensure even dimensions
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

    var fovOk = hfov >= 119.5 && hfov <= 150.5 && vfov >= 119.5 && vfov <= 150.5;
    var icOk = ic >= roiDiagMm;
    var sqOk = (roiW / roiH >= 0.80) && (roiW / roiH <= 1.28);

    // Draw Canvas
    var cv = document.getElementById("optCanvas");
    if (cv && cv.getContext) {
      var ctx = cv.getContext("2d");
      var cw = cv.width, ch = cv.height;
      ctx.clearRect(0, 0, cw, ch);
      ctx.fillStyle = "#080e1a";
      ctx.fillRect(0, 0, cw, ch);

      var scale = 34.0; // px per mm
      var cx = cw / 2.0, cy = ch / 2.0;

      // Draw Image Circle
      ctx.beginPath();
      ctx.arc(cx, cy, (ic / 2.0) * scale, 0, Math.PI * 2);
      ctx.fillStyle = icOk ? "rgba(52, 211, 153, 0.10)" : "rgba(248, 113, 113, 0.12)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = icOk ? "#34d399" : "#f87171";
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw Full Sensor
      var fw = fullWMm * scale, fh = fullHMm * scale;
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(cx - fw / 2, cy - fh / 2, fw, fh);

      // Draw Active ROI
      var rw = roiWMm * scale, rh = roiHMm * scale;
      ctx.fillStyle = fovOk && icOk ? "rgba(56, 189, 248, 0.24)" : "rgba(251, 191, 36, 0.22)";
      ctx.fillRect(cx - rw / 2, cy - rh / 2, rw, rh);
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(cx - rw / 2, cy - rh / 2, rw, rh);

      // Labels
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "12px sans-serif";
      ctx.fillText("虚线圆: 镜头成像圈 Φ=" + ic.toFixed(1) + "mm (" + (icOk ? "无暗角黑边 ✓" : "四角有黑圈暗角 ✗") + ")", 14, 22);
      ctx.fillStyle = "#94a3b8";
      ctx.fillText("灰框: 原生全靶面 " + fullWMm.toFixed(2) + "×" + fullHMm.toFixed(2) + "mm", 14, 42);
      ctx.fillStyle = "#38bdf8";
      ctx.fillText("蓝框: 有效窗口 " + roiWMm.toFixed(2) + "×" + roiHMm.toFixed(2) + "mm (对角 " + roiDiagMm.toFixed(2) + "mm)", 14, 62);
    }

    // Readout summary
    var verdictCls = (fovOk && icOk && sqOk) ? "alert-success" : "alert-danger";
    var verdictTxt = (fovOk && icOk && sqOk)
      ? "✅ 完美达标！H 与 V 均落在 [120°, 150°] 区间、近似方形且成像圈无黑边！"
      : "⚠️ 未完全满足要求：" +
        (!fovOk ? "【水平或垂直视场角未落在 120°~150° 内】 " : "") +
        (!icOk ? "【镜头成像圈小于 ROI 对角线 " + roiDiagMm.toFixed(2) + "mm，画面四角会出现黑边！】 " : "") +
        (!sqOk ? "【长宽比 " + ratio + ":1 偏宽，建议缩小 ROI 宽度裁剪为方形】" : "");

    document.getElementById("optReadout").innerHTML =
      '<div class="grid-3" style="margin-bottom:10px;">' +
        '<div class="stat-card" style="padding:10px 14px;"><div class="stat-label">水平视场角 HFOV</div><div class="stat-val" style="font-size:18px;">' + hfov.toFixed(1) + '°</div></div>' +
        '<div class="stat-card" style="padding:10px 14px;"><div class="stat-label">垂直视场角 VFOV</div><div class="stat-val" style="font-size:18px;">' + vfov.toFixed(1) + '°</div></div>' +
        '<div class="stat-card" style="padding:10px 14px;"><div class="stat-label">对角 DFOV / 比例</div><div class="stat-val" style="font-size:18px;">' + dfov.toFixed(1) + '° (' + ratio + ':1)</div></div>' +
      '</div>' +
      '<div class="alert ' + verdictCls + '" style="margin:0;">' + verdictTxt + '</div>';

    // Register Code Generator
    var leftOff = Math.floor((s.w - roiW) / 2);
    leftOff = leftOff - (leftOff % 2); // Even align for Bayer GRBG!
    var topOff = Math.floor((s.h - roiH) / 2);
    topOff = topOff - (topOff % 2);

    var regPre = document.getElementById("optRegCode");
    if (sKey === "sc233hgs") {
      var colS = 8 + leftOff;
      var rowS = 8 + topOff;
      var h2 = function (n) { return "0x" + ("00" + (n & 0xff).toString(16)).slice(-2); };
      regPre.innerText =
        "/* SC233HGS 居中偶对齐窗口寄存器 (" + roiW + "x" + roiH + ", 左偏移=" + leftOff + "px, 上偏移=" + topOff + "px, SBGGR10 相位不变) */\n" +
        "static const struct sc233hgs_reg sc233hgs_" + roiW + "x" + roiH + "_roi[] = {\n" +
        "    {0x3208, " + h2(roiW >> 8) + "}, {0x3209, " + h2(roiW) + "}, /* WIN_WIDTH  = " + roiW + " */\n" +
        "    {0x320a, " + h2(roiH >> 8) + "}, {0x320b, " + h2(roiH) + "}, /* WIN_HEIGHT = " + roiH + " */\n" +
        "    {0x3210, " + h2(colS >> 8) + "}, {0x3211, " + h2(colS) + "}, /* COL_START  = " + colS + " (8 + " + leftOff + ") */\n" +
        "    {0x3212, " + h2(rowS >> 8) + "}, {0x3213, " + h2(rowS) + "}, /* ROW_START  = " + rowS + " (8 + " + topOff + ") */\n" +
        "};";
    } else if (sKey === "ar0234") {
      var xs = 8 + leftOff, xe = xs + roiW - 1;
      var ys = 8 + topOff,  ye = ys + roiH - 1;
      var hex = function (n) { return "0x" + ("0000" + n.toString(16).toUpperCase()).slice(-4); };
      regPre.innerText =
        "/* AR0234 居中偶对齐窗口寄存器 (" + roiW + "x" + roiH + ", 左偏移=" + leftOff + "px, 上偏移=" + topOff + "px, GRBG 相位不变) */\n" +
        "static const struct regval ar0234_" + roiW + "x" + roiH + "_regs[] = {\n" +
        "    {0x3002, " + hex(ys) + "}, /* Y_ADDR_START = " + ys + " */\n" +
        "    {0x3004, " + hex(xs) + "}, /* X_ADDR_START = " + xs + " */\n" +
        "    {0x3006, " + hex(ye) + "}, /* Y_ADDR_END   = " + ye + " */\n" +
        "    {0x3008, " + hex(xe) + "}, /* X_ADDR_END   = " + xe + " */\n" +
        "    {0x30A2, 0x0001}, {0x30A6, 0x0001},\n" +
        "    {REG_NULL, 0x0000},\n" +
        "};";
    } else {
      regPre.innerText =
        "/* 当前选中传感器: " + s.name + " */\n" +
        "/* 居中偶对齐裁剪参数: left = " + leftOff + ", top = " + topOff + ", width = " + roiW + ", height = " + roiH + " */\n" +
        "/* (切换为 SC233HGS 或 AR0234CS 可实时生成精确到寄存器地址的 C 数组代码) */";
    }
  };
  updateOptSim();

  // 8. Module 07: Camera Filter Table
  window.filterCams = function (mode, btn) {
    if (btn) {
      btn.parentElement.querySelectorAll(".pill-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
    }
    var tbody = document.getElementById("camTableBody");
    if (!tbody) return;
    var html = "";
    D.cameras.forEach(function (c) {
      if (mode === "color" && c.color !== "color") return;
      if (mode === "mono" && c.color !== "mono") return;
      if (mode === "onboard" && c.isp !== "onboard") return;
      if (mode === "easy" && c.rk_diff !== "easy") return;

      var cBadge = c.color === "color" ? '<span class="badge badge-ok">彩色 RGB</span>' : '<span class="badge">黑白 Mono</span>';
      var iBadge = c.isp === "onboard" ? ' <span class="badge badge-warn">内置ISP</span>' : '';
      html += '<tr>' +
        '<td><strong>' + c.rank + '</strong><div style="margin-top:4px;">' + cBadge + iBadge + '</div></td>' +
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

  // 9. Module 08: Persistent Checklist
  var checkKey = "rk_ar0234_fastlivo_checks_v1";
  function getChecks() {
    try { return JSON.parse(localStorage.getItem(checkKey) || "{}"); } catch (e) { return {}; }
  }
  function renderChecklist() {
    var box = document.getElementById("checklistContainer");
    if (!box) return;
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


// Module 09: Interactive 30-Pin 4-Bundle Schematic Highlighter
(function () {
  var schemPins = [
    {n:1,s:"MCLK",g:"ctrl"},{n:2,s:"GND",g:"pwr"},{n:3,s:"RST",g:"ctrl"},{n:4,s:"SCL",g:"ctrl"},{n:5,s:"SDA",g:"ctrl"},
    {n:6,s:"GND",g:"pwr"},{n:7,s:"MDP3",g:"mipi"},{n:8,s:"MDN3",g:"mipi"},{n:9,s:"GND",g:"pwr"},{n:10,s:"MDP1",g:"mipi"},
    {n:11,s:"MDN1",g:"mipi"},{n:12,s:"GND",g:"pwr"},{n:13,s:"MCP",g:"mipi"},{n:14,s:"MCN",g:"mipi"},{n:15,s:"GND",g:"pwr"},
    {n:16,s:"MDP2",g:"mipi"},{n:17,s:"MDN2",g:"mipi"},{n:18,s:"GND",g:"pwr"},{n:19,s:"MDP4",g:"mipi"},{n:20,s:"MDN4",g:"mipi"},
    {n:21,s:"GND",g:"pwr"},{n:22,s:"NC",g:"nc"},{n:23,s:"1.2V",g:"pwr"},{n:24,s:"NC",g:"nc"},{n:25,s:"1.8V",g:"pwr"},
    {n:26,s:"NC",g:"nc"},{n:27,s:"2.8V",g:"pwr"},{n:28,s:"STRB",g:"sync"},{n:29,s:"TRG",g:"sync"},{n:30,s:"GND",g:"pwr"}
  ];
  var explain = {
    all: "这是【德创信 DC-AR0234 30Pin 原理图】全部引脚分布。点击上方 4 个分类按钮，即可看清任何 MIPI 相机内部通用的 4 捆核心信号线！",
    pwr: "【① 供电与地线】Pin23(1.2V核电) + Pin25(1.8V接口电) + Pin27(2.8V模拟电) 给芯片供电（22Pin刚性板因自带稳压LDO合并为单路3.3V）；8根 GND 均匀穿插在差分线两侧充当电磁屏蔽墙。",
    ctrl: "【② 慢速控制面】Pin4/5 (SCL/SDA) 是 I2C 控制对讲机，负责下发分辨率、曝光时间、增益与开流命令（注意 RK3588 要求 1.8V 电平！）；Pin1 MCLK 提供参考时钟；Pin3 RST 负责硬件复位。",
    mipi: "【③ MIPI 高速图像通道】Pin13/14 (MCP/MCN) 为 1对差分时钟线；MDP1~4/MDN1~4 为 4对差分数据线（即 4-Lane 四车道），单向把 RAW10 原始像素高速送入主控 D-PHY。",
    sync: "【④ 旋转雷达硬同步灵魂线】Pin29 TRG 接收雷达/STM32 同步脉冲触发同一微秒全局曝光；Pin28 STRB 在快门积分期间输出高电平，供同步板测量精确到微秒的曝光中点时刻！"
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
        '<div style="font-size:11px;color:var(--text-muted);">Pin ' + p.n + '</div>' +
        '<div style="font-size:13px;font-weight:700;color:' + borderColor[p.g] + ';">' + p.s + '</div>' +
      '</div>';
    });
    grid.innerHTML = html;
    exp.innerHTML = '<strong>📌 原理图信号解读：</strong> ' + explain[g];
  };
  window.hlSchemGroup("all");
})();

// Module 10 & Module 11 Interactive Controllers (CMOS Encyclopedia + Dual-Board SC233HGS Plans)
(function () {
  var D = window.PORTAL_DATA || {};

  // 1. Module 10: CMOS Topic Explorer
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

  // 2. Module 10: Live CMOS Timing / FPS / Motion Blur Calculator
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

    var lineTimeUs = hts / pclkMhz; // us per row
    var frameTimeMs = (hts * vts) / (pclkMhz * 1000.0);
    var maxFps = 1000.0 / frameTimeMs;
    var expRows = Math.round((expMs * 1000.0) / lineTimeUs);
    // Pixel blur for ~137.5 deg across 1200 px => ~0.1146 deg/px
    var degMoved = omega * (expMs / 1000.0);
    var pxBlur = degMoved / (137.5 / 1200.0);
    var expFits = expRows < (vts - 16);
    var blurOk = pxBlur <= 2.5;

    var statusCls = (expFits && blurOk) ? "alert-success" : "alert-danger";
    var statusMsg = !expFits
      ? "⚠️ 当前曝光行数 (" + expRows + " 行) 超过了帧长 VTS (" + vts + " 行)，硬件会自动拉长帧周期导致掉帧！请增大 VTS 或缩短曝光时间。"
      : (blurOk
          ? "✅ 时序与防抖健康！单行耗时 " + lineTimeUs.toFixed(2) + " μs，旋转运动拖影仅 " + pxBlur.toFixed(2) + " 像素，适合 FAST-LIVO2 跟踪。"
          : "⚠️ 运动模糊偏大（拖影 " + pxBlur.toFixed(1) + " 像素 > 2.5px）！建议在驱动/JSON 中将曝光时间压低到 ≤ 3ms 并调大增益。");

    document.getElementById("cmosCalcResult").innerHTML =
      '<div class="grid-3" style="margin-bottom:10px;">' +
        '<div class="stat-card" style="padding:10px;"><div class="stat-label">输出帧率上限 FPS</div><div class="stat-val" style="font-size:18px;">' + maxFps.toFixed(1) + ' Hz</div></div>' +
        '<div class="stat-card" style="padding:10px;"><div class="stat-label">对应曝光行数 EXP</div><div class="stat-val" style="font-size:18px;">' + expRows + ' 行</div></div>' +
        '<div class="stat-card" style="padding:10px;"><div class="stat-label">旋转拖影估计</div><div class="stat-val" style="font-size:18px;">' + pxBlur.toFixed(2) + ' px</div></div>' +
      '</div>' +
      '<div class="alert ' + statusCls + '" style="margin:0;font-size:13px;">' + statusMsg + '</div>';
  };
  window.updateCmosCalc();

  // 3. Module 11: Dual-Board SC233HGS Plan Switcher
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
        '<div style="margin-top:10px;font-size:12.5px;">📄 <strong>对应本地设备树文件：</strong> <a href="' + p.dtsFile + '" target="_blank" style="color:var(--primary);">' + p.dtsFile + '</a></div>' +
      '</div>';
  };
  window.selectSc233Plan("lubancat_22p");
})();
