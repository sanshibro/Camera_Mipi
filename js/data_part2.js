window.PORTAL_DATA = window.PORTAL_DATA || {};

/* =========================================================================
 * Module 04: Connector Anatomy & Dual-Board Hardware Integration (LubanCat-4 & Radxa 5C)
 * ========================================================================= */
window.PORTAL_DATA.sc233BoardPlans = {
  radxa_22p: {
    title: "方案 R1（免画板首选）：瑞莎 Radxa ROCK 5C / 5B (RK3588S) + 官方 AC020 转接排线 + 德创信 SC233HGS (22Pin-4L)",
    tag: "⚡ 零画 PCB 最快落地 · 现货对插即通",
    summary: "不想画转接板打样？直接用瑞莎官方 31Pin 转 22Pin 转接排线（AC020），把淘宝现成的树莓派标准 22Pin-4L SC233HGS 全局快门模组直插上 RK3588S！",
    hwSteps: `
      <ul>
        <li><strong>现货三件套直连：</strong> 【瑞莎 ROCK 5C (8GB/16GB)】 ➔ 【瑞莎官方 <code class="inline">Camera Adapter AC020</code>（31Pin 0.3mm 转 22Pin 0.5mm 4-Lane 转接排线，约 ¥25）】 ➔ 【德创信 / 奥唯思 <code class="inline">SC233HGS 22PIN-4L</code> 模组 + <code class="inline">f=1.5mm</code> M12 鱼眼镜头】。</li>
        <li><strong>电平安全核对：</strong> RK3588S 的 CSI 控制口 I2C 原生为 <code class="inline">1.8V</code>，下单时让卖家确认 22Pin 小板上的 <code class="inline">SDA/SCL</code> 上拉至 <code class="inline">1.8V</code>（若某家板子默认焊了 3.3V 上拉电阻，让卖家改焊或自己用烙铁挑掉那两颗电阻即可，主板侧已有 1.8V 上拉）。</li>
        <li><strong>板载晶振防打架：</strong> 22Pin 刚性小板自带 <code class="inline">3.3V→2.8V/1.8V/1.2V</code> 三路 LDO 和一颗 <strong><code class="inline">27MHz</code>（或 24MHz）有源晶振</strong>。设备树里务必使用我们写好的 <code class="inline">fixed-clock</code>，不要驱动主控 MCLK 输出以免和板载晶振冲突！</li>
        <li><strong>旋转雷达硬触发引线（无 BMI270）：</strong> 从相机板预留的 <code class="inline">FSYNC / TRG</code> 焊盘（以及可选的 <code class="inline">STROBE</code> 焊盘）引一对双绞线接你的雷达同步板（3.3V 脉冲串 <code class="inline">10kΩ + 15kΩ</code> 分压至 1.8V）。</li>
      </ul>
    `,
    dtsFile: "rk_official_ref/radxa_rock5c_sc233hgs_overlay.dts"
  },
  lubancat_22p: {
    title: "方案 L1（已有鲁班猫首选）：野火鲁班猫 4 V1 (v1r1, RK3588S) + 德创信/奥唯思 SC233HGS (22Pin-4L 模组)",
    tag: "🐱 充分利用手头鲁班猫 4 · 标准 M12 换镜灵活",
    summary: "用嘉立创免费打样一块指甲盖大小（20×18mm）的无源转接小板，把鲁班猫背面抗振极强的 30Pin BTB 母座转成 22Pin FPC + 独立雷达同步插座。",
    hwSteps: `
      <ul>
        <li><strong>为什么不用野火淘宝那块树莓派转接板？</strong> 野火官方那块旧板下口是鲁班猫 1/2 的 <code class="inline">24Pin FPC</code>（根本扣不上鲁班猫 4 的 30Pin BTB），上口是老树莓派 <code class="inline">15Pin</code>（仅 2-Lane 且无外触发脚）。</li>
        <li><strong>20 分钟极简转接板设计：</strong> 板底焊一颗松下 <strong><code class="inline">AXE630124</code>（30Pin 0.4mm 公头，淘宝 ¥2/颗）</strong> 对扣鲁班猫背面 <strong><code class="inline">CAM0</code></strong>；板面焊一颗 <code class="inline">22Pin 0.5mm 下接翻盖 FPC 座</code> + 一颗 <code class="inline">GH1.25-3P</code> 雷达同步插座（引出分压后的 <code class="inline">FSYNC</code>、<code class="inline">STROBE</code>、<code class="inline">GND</code>）。因为 22Pin 相机板自带 LDO 和晶振，<strong>转接板上连电源芯片和晶振都不用画，纯连铜线即可！</strong></li>
        <li><strong>鲁班猫 v1r1 硬件铁律：</strong> 统一插在主板背面的 <strong><code class="inline">CAM0</code></strong>（挂载于 <code class="inline">I2C1</code>，复位 <code class="inline">GPIO1_A4</code>，连接 4-Lane <code class="inline">csi2_dcphy0</code>），避开 v1r1 把复位/掉电脚互换了的 <code class="inline">CAM2</code>！同时可利用 v1r1 40Pin 新增的两路 CAN 总线与雷达控制板高速通信。</li>
      </ul>
    `,
    dtsFile: "rk_official_ref/lubancat4_cam0_sc233hgs_overlay.dts"
  },
  shiyuan_coax: {
    title: "方案 L2/R2（极细同轴穿线）：鲁班猫 4 或 瑞莎 5C + 合众恒跃 20Pin I-PEX / 视元智能 拆机 SC233HGS 极细同轴子模组",
    tag: "🧵 极细圆线耐三维旋转穿孔 · 合众恒跃 20P 引脚全公开",
    summary: "针对机械空间极度局促、扁平 FPC 排线不好穿孔的结构：优先向【合众恒跃】单买 HZ-RK3576 配套的 20Pin I-PEX SC233HGS 极细同轴子模组（引脚 100% 公开且自带 3.3V LDO），或向【视元智能】单买拆机圆头（不买其 RK3576 主板）。",
    hwSteps: `
      <ul>
        <li><strong>首选合众恒跃 20Pin I-PEX 子模组（零盲猜）：</strong> 规格书第 7 页完整公开 <code class="inline">J1 (20Pin I-PEX)</code> 引脚序：<code class="inline">Pin1/2=D1P/N</code>、<code class="inline">Pin4/5=D0P/N</code>、<code class="inline">Pin7/8=CLKP/N</code>、<code class="inline">Pin10=MCLK</code>、<code class="inline">Pin12/13=1.8V I2C</code>、<code class="inline">Pin14=RST</code>、<strong><code class="inline">Pin16=MIPI_FSYNC</code>（原生引出硬触发！）</strong>、<strong><code class="inline">Pin18~20=+3.3V_CAM</code>（子板内置 2.8V/1.8V/1.2V LDO，与鲁班猫 4 3.3V 供电天然匹配！）</strong>。</li>
        <li><strong>合众恒跃镜头必改项：</strong> 其原装 <code class="inline">f=2.2mm</code> 鱼眼裁方 <code class="inline">1200×1200</code> 后视场角仅 <code class="inline">96.6°×96.6°</code>；下单嘱咐厂家<strong>不要点死镜头胶</strong>，到手拧下换装 <code class="inline">f=1.5mm (1/2.5" IR650)</code> M12 鱼眼，视场角立变黄金 <strong><code class="inline">137.5°×137.5°</code></strong>！</li>
        <li><strong>备选视元智能圆头：</strong> 原装 <code class="inline">f≈1.84mm</code> 镜头裁方后即 <code class="inline">117°×117°</code>，但无公开引脚表——下单前必须向客服索取末端 BTB 完整引脚图及 RK3588 <code class="inline">ISP30 .json</code>。</li>
      </ul>
    `,
    dtsFile: "rk_official_ref/lubancat4_cam0_sc233hgs_overlay.dts"
  }
};

window.PORTAL_DATA.pinout30 = [
  { pin: 1,  name: "CAM0_MCLK",   type: "时钟输出",      volt: "1.8V",  dest: "裸模组/无晶振头直连供 24MHz；⚠️ 若接自带 27MHz 晶振的 22Pin SC233HGS 模组，此处悬空不连防打架！", warn: true },
  { pin: 2,  name: "GND",         type: "屏蔽地",        volt: "0V",    dest: "转接板整面铺铜共地", warn: false },
  { pin: 3,  name: "CAM0_RST",    type: "复位 GPIO1_A4", volt: "1.8V",  dest: "直连 SC233HGS 的 XSHUTDN（A5 脚，1.8V 低电平有效复位）", warn: true },
  { pin: 4,  name: "I2C1_SCL_M2", type: "I2C 时钟",      volt: "1.8V",  dest: "直连 SC233HGS 的 SCL（A3 脚，主板已带 1.8V 上拉，确认相机端无 3.3V 上拉！）", warn: true },
  { pin: 5,  name: "I2C1_SDA_M2", type: "I2C 数据",      volt: "1.8V",  dest: "直连 SC233HGS 的 SDA（B3 脚，默认 7-bit 地址 0x30）", warn: true },
  { pin: 6,  name: "CAM0_PWDN",   type: "使能 GPIO1_A3", volt: "1.8V",  dest: "接 22Pin 模组的 CAM_GPIO 电源使能脚（高电平开启模组板载 LDO 与晶振）", warn: true },
  { pin: 7,  name: "MIPI_D2P",    type: "MIPI Lane2+",   volt: "D-PHY", dest: "接 SC233HGS MD2P（F7 脚；若为 2-Lane 同轴模组则悬空）", warn: false },
  { pin: 8,  name: "MIPI_D2N",    type: "MIPI Lane2-",   volt: "D-PHY", dest: "接 SC233HGS MD2N（E7 脚，100Ω 差分等长布线）", warn: false },
  { pin: 9,  name: "GND",         type: "差分伴随地",    volt: "0V",    dest: "接 GND 屏蔽隔离", warn: false },
  { pin: 10, name: "MIPI_D0P",    type: "MIPI Lane0+",   volt: "D-PHY", dest: "接 SC233HGS MD0P（F6 脚，主数据通道 0 正极）", warn: true },
  { pin: 11, name: "MIPI_D0N",    type: "MIPI Lane0-",   volt: "D-PHY", dest: "接 SC233HGS MD0N（E6 脚，主数据通道 0 负极）", warn: true },
  { pin: 12, name: "GND",         type: "差分伴随地",    volt: "0V",    dest: "接 GND 屏蔽隔离", warn: false },
  { pin: 13, name: "MIPI_CLKP",   type: "MIPI 时钟+",    volt: "D-PHY", dest: "接 SC233HGS MCP（F5 脚，核心高速差分时钟正极，等长误差 < 5mil）", warn: false },
  { pin: 14, name: "MIPI_CLKN",   type: "MIPI 时钟-",    volt: "D-PHY", dest: "接 SC233HGS MCN（E5 脚，核心高速差分时钟负极）", warn: false },
  { pin: 15, name: "GND",         type: "差分伴随地",    volt: "0V",    dest: "接 GND 屏蔽隔离", warn: false },
  { pin: 16, name: "MIPI_D1P",    type: "MIPI Lane1+",   volt: "D-PHY", dest: "接 SC233HGS MD1P（F4 脚，数据通道 1 正极）", warn: false },
  { pin: 17, name: "MIPI_D1N",    type: "MIPI Lane1-",   volt: "D-PHY", dest: "接 SC233HGS MD1N（E4 脚，数据通道 1 负极）", warn: false },
  { pin: 18, name: "GND",         type: "差分伴随地",    volt: "0V",    dest: "接 GND 屏蔽隔离", warn: false },
  { pin: 19, name: "MIPI_D3P",    type: "MIPI Lane3+",   volt: "D-PHY", dest: "接 SC233HGS MD3P（F3 脚；若为 2-Lane 同轴模组则悬空）", warn: false },
  { pin: 20, name: "MIPI_D3N",    type: "MIPI Lane3-",   volt: "D-PHY", dest: "接 SC233HGS MD3N（E3 脚）", warn: false },
  { pin: 21, name: "VCC3V3_CAM",  type: "主板 3.3V 供电",volt: "3.3V",  dest: "直供 22Pin 刚性模组的 3.3V 电源脚；若接裸头则喂给转接板上的 2.8V/1.8V/1.2V LDO！", warn: true },
  { pin: 22, name: "EXT_FSYNC",   type: "转接板独立引出",volt: "1.8V",  dest: "【转接板独立 GH1.25 座】接旋转雷达触发脉冲 → 经 10k+15k 分压成 1.8V → 进 SC233HGS FSYNC (D3)！", warn: true },
  { pin: 23, name: "EXT_STROBE",  type: "转接板独立引出",volt: "1.8V",  dest: "【转接板独立 GH1.25 座】从 SC233HGS LED STROBE (A7) 引出曝光窗口高电平 → 接同步板测曝光中点！", warn: true }
];

window.PORTAL_DATA.tab4 = `
<div class="page-header">
  <div class="kicker">Module 04 · Connector Anatomy &amp; Dual-Board Hardware Solutions</div>
  <h2>物理接口扫盲与双主板硬件方案：BTB / FPC / 极细同轴图解 + 鲁班猫 4 与瑞莎 5C 接线全案</h2>
  <p>先彻底认清板上的插座和原理图里的“4 捆电线”，再一键切换查看<strong>瑞莎免画板直插方案</strong>与<strong>鲁班猫 4 转接方案</strong>。</p>
</div>

<div class="card">
  <h3>一、3 秒钟认清三种相机物理接口：BTB 板对板扣座 vs FPC 翻盖扁座 vs 极细同轴圆线</h3>
  <div class="grid-3" style="margin-bottom:0;">
    <div class="stat-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong style="color:var(--primary);">A 类：BTB 双排扣座（鲁班猫 4 CAM0）</strong>
        <span class="badge">AXE530127D · 30P</span>
      </div>
      <svg viewBox="0 0 320 90" style="width:100%;height:80px;background:var(--code-bg);border-radius:8px;padding:4px;">
        <rect x="55" y="14" width="210" height="62" rx="5" fill="none" stroke="#64748b" stroke-width="2"/>
        <rect x="68" y="24" width="184" height="42" rx="3" fill="#1e293b" stroke="#475569"/>
        <g fill="#fbbf24">
          <rect x="78" y="16" width="5" height="11"/><rect x="92" y="16" width="5" height="11"/><rect x="106" y="16" width="5" height="11"/><rect x="120" y="16" width="5" height="11"/><rect x="134" y="16" width="5" height="11"/><rect x="148" y="16" width="5" height="11"/><rect x="162" y="16" width="5" height="11"/><rect x="176" y="16" width="5" height="11"/><rect x="190" y="16" width="5" height="11"/><rect x="204" y="16" width="5" height="11"/><rect x="218" y="16" width="5" height="11"/><rect x="232" y="16" width="5" height="11"/>
          <rect x="78" y="63" width="5" height="11"/><rect x="92" y="63" width="5" height="11"/><rect x="106" y="63" width="5" height="11"/><rect x="120" y="63" width="5" height="11"/><rect x="134" y="63" width="5" height="11"/><rect x="148" y="63" width="5" height="11"/><rect x="162" y="63" width="5" height="11"/><rect x="176" y="63" width="5" height="11"/><rect x="190" y="63" width="5" height="11"/><rect x="204" y="63" width="5" height="11"/><rect x="218" y="63" width="5" height="11"/><rect x="232" y="63" width="5" height="11"/>
        </g>
        <text x="160" y="49" text-anchor="middle" font-size="11" fill="#e2e8f0">像手机排线按扣：上下双排垂直扣合</text>
      </svg>
      <p style="font-size:12.5px;color:var(--text-muted);margin:8px 0 0;">极其抗震，但不能直接插软排线，需用 <code class="inline">AXE630124</code> 公头转接。</p>
    </div>

    <div class="stat-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong style="color:var(--success);">B 类：FPC 翻盖扁座（瑞莎 / 德创信 22P）</strong>
        <span class="badge badge-ok">单排扁平抽屉扣</span>
      </div>
      <svg viewBox="0 0 320 90" style="width:100%;height:80px;background:var(--code-bg);border-radius:8px;padding:4px;">
        <text x="10" y="24" font-size="11" fill="#cbd5e1">旧树莓派 15P (1.0mm)</text>
        <rect x="155" y="12" width="150" height="15" rx="2" fill="#1e293b" stroke="#94a3b8"/>
        <line x1="161" y1="19.5" x2="299" y2="19.5" stroke="#fbbf24" stroke-width="9" stroke-dasharray="4.5,4.8"/>
        <text x="10" y="52" font-size="11" fill="#38bdf8">标准 4L 22P (0.5mm)</text>
        <rect x="155" y="40" width="108" height="15" rx="2" fill="#1e293b" stroke="#38bdf8"/>
        <line x1="159" y1="47.5" x2="259" y2="47.5" stroke="#38bdf8" stroke-width="9" stroke-dasharray="2.2,2.2"/>
        <text x="10" y="78" font-size="11" fill="#a78bfa">瑞莎主板 31P (0.3mm)</text>
        <rect x="155" y="66" width="92" height="15" rx="2" fill="#1e293b" stroke="#a78bfa"/>
        <line x1="159" y1="73.5" x2="243" y2="73.5" stroke="#a78bfa" stroke-width="9" stroke-dasharray="1.3,1.3"/>
      </svg>
      <p style="font-size:12.5px;color:var(--text-muted);margin:8px 0 0;">瑞莎官方 <code class="inline">AC020</code> 就是把紫色 31P 直接转成蓝色 22P！</p>
    </div>

    <div class="stat-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong style="color:var(--warn);">C 类：极细同轴线束（视元拆机圆头）</strong>
        <span class="badge badge-warn">AWG40 屏蔽细圆线</span>
      </div>
      <svg viewBox="0 0 320 90" style="width:100%;height:80px;background:var(--code-bg);border-radius:8px;padding:4px;">
        <rect x="20" y="25" width="46" height="40" rx="4" fill="#1e293b" stroke="#fbbf24" stroke-width="1.8"/>
        <text x="43" y="49" text-anchor="middle" font-size="10" fill="#fbbf24">BTB头</text>
        <path d="M66,45 C120,10 190,80 250,45" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
        <path d="M66,45 C120,10 190,80 250,45" fill="none" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="4,4"/>
        <circle cx="275" cy="45" r="22" fill="#1e293b" stroke="#34d399" stroke-width="2"/>
        <circle cx="275" cy="45" r="10" fill="#0f172a" stroke="#38bdf8"/>
        <text x="160" y="82" text-anchor="middle" font-size="11" fill="#cbd5e1">可三维扭转穿过狭小旋转结构圆孔</text>
      </svg>
      <p style="font-size:12.5px;color:var(--text-muted);margin:8px 0 0;">无人机云台/VR 头显同款工艺，抗弯折与抗干扰远胜扁平排线。</p>
    </div>
  </div>
</div>

<div class="card">
  <h3>二、剥开原理图外皮：任何 SC233HGS 模组内部其实都只是这“4 捆核心信号线”（点击高亮）</h3>
  <div class="filter-bar">
    <button class="pill-btn active" onclick="hlSchemGroup('all', this)">显示全部引脚</button>
    <button class="pill-btn" onclick="hlSchemGroup('pwr', this)">① 供电与屏蔽地 (2.8V/1.8V/1.2V)</button>
    <button class="pill-btn" onclick="hlSchemGroup('ctrl', this)">② I2C+时钟+XSHUTDN (1.8V控制对讲机)</button>
    <button class="pill-btn" onclick="hlSchemGroup('mipi', this)">③ MIPI 4-Lane 差分线 (单向传 RAW10)</button>
    <button class="pill-btn" onclick="hlSchemGroup('sync', this)">④ 雷达硬同步 FSYNC / STROBE (灵魂线！)</button>
  </div>
  <div id="schemPinGrid" style="display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:8px;margin-bottom:14px;"></div>
  <div id="schemGroupExplain" class="alert" style="margin:0;"></div>
</div>

<div class="card">
  <h3>三、三大硬件落地组合一键切换详解（瑞莎 ROCK 5C 免画板 vs 鲁班猫 4 V1 两种接法）</h3>
  <div class="filter-bar">
    <button class="pill-btn active" onclick="selectSc233Plan('radxa_22p', this)">⚡ 方案 R1：瑞莎 ROCK 5C + AC020 免画板直插</button>
    <button class="pill-btn" onclick="selectSc233Plan('lubancat_22p', this)">🐱 方案 L1：鲁班猫 4 V1 + 22Pin-4L 标准模组</button>
    <button class="pill-btn" onclick="selectSc233Plan('shiyuan_coax', this)">🧵 方案 L2/R2：鲁班猫/瑞莎 + 视元拆机同轴圆头</button>
  </div>
  <div id="sc233PlanBox" style="margin-top:14px;"></div>
</div>

<div class="card">
  <h3>四、若选择【鲁班猫 4 V1 (<code class="inline">CAM0</code>) 转接小板】：关键信号映射速查表</h3>
  <div class="filter-bar">
    <button class="pill-btn active" onclick="filterPins('all', this)">显示全部关键信号映射</button>
    <button class="pill-btn" onclick="filterPins('warn', this)">只看防呆必查项 (晶振/电平/触发分压)</button>
  </div>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>序号</th>
          <th>鲁班猫 CAM0 / 转接信号</th>
          <th>功能类型</th>
          <th>电平域</th>
          <th>对接 SC233HGS 模组引脚与硬件设计要点</th>
        </tr>
      </thead>
      <tbody id="pinoutTableBody"></tbody>
    </table>
  </div>
</div>
`;

/* =========================================================================
 * Module 05: Kernel Driver sc233hgs.c, 1200x1200 ROI & Dual-Board DTS Overlays
 * ========================================================================= */
window.PORTAL_DATA.tab5 = `
<div class="page-header">
  <div class="kicker">Module 05 · Kernel V4L2 Driver &amp; Dual-Board Device Tree Overlays</div>
  <h2>内核驱动与设备树实战：合入开源 <code class="inline">SC233HGS</code> 初始化表、<code class="inline">1200×1200</code> 裁剪与双板完整 DTS</h2>
  <p>思特威手册第 26 页写着“初始化寄存器由 FAE 提供”，我们已经为你从开源真机工程中完整提取并归档在本地 <code class="inline">rk_official_ref/camemake_sc233hgs_regs.inc</code>！</p>
</div>

<div class="alert alert-warn">
  <div class="alert-title">⚡ 移植 SC233HGS 驱动必防的 3 个源码级暗坑（对照本地已归档源码）：</div>
  <div>
    <strong>1. 开流/待机寄存器地址是 <code class="inline">0x2100</code> 而非 <code class="inline">0x0100</code>：</strong> 思特威旧款 <code class="inline">sc132gs.c</code> 用的是 <code class="inline">0x0100</code>，但 <code class="inline">SC233HGS</code> 手册 P11 明确规定软睡眠控制寄存器是 <strong><code class="inline">0x2100</code>（写 <code class="inline">0x01</code> 唤醒开流，写 <code class="inline">0x00</code> 待机）</strong>！写错地址将永远黑屏不出流！<br/>
    <strong>2. 必须写 <code class="inline">{0x3e03, 0x0b}</code> 关掉片上 AEC/AGC：</strong> <code class="inline">SC233HGS</code> 默认会自己乱调曝光增益，若不关闭会跟瑞芯微 <code class="inline">rkaiq</code> 抢夺控制权导致画面忽明忽暗抽搐（<code class="inline">camemake_sc233hgs_regs.inc</code> 第 130 行已包含该配置）。<br/>
    <strong>3. 驱动务必内置编译（<code class="inline">=y</code>）而非模块（<code class="inline">=m</code>）：</strong> 在 RK3588S 内核 <code class="inline">Kconfig / defconfig</code> 中设为 <code class="inline">CONFIG_VIDEO_SC233HGS=y</code>，确保与 <code class="inline">rkcif / rkisp0</code> 在开机阶段同步完成异步子设备绑定。
  </div>
</div>

<div class="card">
  <h3>一、最快合出瑞芯微标准 <code class="inline">sc233hgs.c</code> 的“借壳换芯”法 + <code class="inline">1200×1200</code> 方形裁剪补丁</h3>
  <p>直接复制本地仓库的瑞芯微官方驱动 <a href="rk_official_ref/sc132gs_rk6.1.c" target="_blank" style="color:var(--primary);"><code class="inline">rk_official_ref/sc132gs_rk6.1.c</code></a> 重命名为 <code class="inline">sc233hgs.c</code>（保留它完整的瑞芯微 <code class="inline">RKMODULE_GET_MODULE_INFO</code> ioctl 框架），放入 <a href="rk_official_ref/camemake_sc233hgs_regs.inc" target="_blank" style="color:var(--primary);"><code class="inline">camemake_sc233hgs_regs.inc</code></a> 初始化表，并打上以下核心补丁（完整头文件见 <a href="rk_official_ref/rk3588_sc233hgs_fastlivo_patches.h" target="_blank" style="color:var(--primary);"><code class="inline">rk3588_sc233hgs_fastlivo_patches.h</code></a>）：</p>

  <div class="code-box">
    <div class="code-header"><span>drivers/media/i2c/sc233hgs.c · 核心特征宏 + 1200×1200 偶对齐裁剪 + Group Hold 原子曝光</span><button class="copy-btn" onclick="copyCode(this)">复制核心驱动代码</button></div>
    <pre>#define SC233HGS_REG_CHIP_ID        0x3107
#define SC233HGS_CHIP_ID            0xCB61   /* 0x3107=0xCB, 0x3108=0x61 */
#define SC233HGS_REG_CTRL_MODE      0x2100   /* ⚠️ 0x01=Streaming, 0x00=Sleep */
#define SC233HGS_NAME               "sc233hgs"

/* 彩色版用 MEDIA_BUS_FMT_SBGGR10_1X10；黑白版(-MS)改用 MEDIA_BUS_FMT_Y10_1X10 */
#define SC233HGS_MBUS_FMT           MEDIA_BUS_FMT_SBGGR10_1X10
#define SC233HGS_LINK_FREQ_270M     270000000ULL
#define SC233HGS_PIXEL_RATE         (SC233HGS_LINK_FREQ_270M * 2 * 4 / 10) /* 4-Lane RAW10 = 216M px/s */

/* 在 camemake_sc233hgs_regs.inc 末尾追加：居中裁剪 1200x1200 正方形窗口
 * 左偏移 = (1920 - 1200) / 2 = 360 (偶数！严格保护 SBGGR10 拜耳相位不偏色)
 * COL_START = 8 + 360 = 368 (0x0170), ROW_START = 8 (0x0008)
 */
static const struct regval sc233hgs_1200x1200_roi_patch[] = {
    {0x3208, 0x04}, {0x3209, 0xB0}, /* WIN_WIDTH  = 1200 */
    {0x320a, 0x04}, {0x320b, 0xB0}, /* WIN_HEIGHT = 1200 */
    {0x3210, 0x01}, {0x3211, 0x70}, /* COL_START  = 368  */
    {0x3212, 0x00}, {0x3213, 0x08}, /* ROW_START  = 8    */
    /* 注：若为 2-Lane 同轴模组，额外加一行 {0x3018, 0x3A} 切为 2-Lane！ */
};

/* V4L2_CID_EXPOSURE 回调：1/16 行精度 + Group Hold (0x3800) 原子防闪烁写入 */
static int sc233hgs_set_exposure(struct sc233hgs *s, u32 exp_lines) {
    u32 v = exp_lines &lt;&lt; 4;
    sc233hgs_write_reg(s, 0x3800, 0x00); /* Group 0 开始打包 */
    sc233hgs_write_reg(s, 0x3e00, (v &gt;&gt; 16) &amp; 0x0f);
    sc233hgs_write_reg(s, 0x3e01, (v &gt;&gt; 8)  &amp; 0xff);
    sc233hgs_write_reg(s, 0x3e02,  v        &amp; 0xf0);
    sc233hgs_write_reg(s, 0x3800, 0x10); /* 结束打包 */
    return sc233hgs_write_reg(s, 0x3800, 0x60); /* 帧边界瞬间生效 */
}</pre>
  </div>
</div>

<div class="grid-2">
  <div class="card">
    <h3>二、【野火 鲁班猫 4 V1 (<code class="inline">CAM0</code>)】完整设备树 Overlay</h3>
    <p style="font-size:13px;color:var(--text-muted);">严格对齐野火 <code class="inline">lubancat4_csi.dtsi</code>（<code class="inline">i2c1 → csi2_dcphy0 → mipi0_csi2 → rkcif_mipi_lvds → rkisp0_vir0</code>），文件位于 <a href="rk_official_ref/lubancat4_cam0_sc233hgs_overlay.dts" target="_blank" style="color:var(--primary);">lubancat4_cam0_sc233hgs_overlay.dts</a>：</p>
    <div class="code-box">
      <div class="code-header"><span>lubancat4_cam0_sc233hgs_overlay.dts</span><button class="copy-btn" onclick="copyCode(this)">复制鲁班猫 DTS</button></div>
      <pre>/dts-v1/;
/plugin/;
#include &lt;dt-bindings/gpio/gpio.h&gt;
#include &lt;dt-bindings/pinctrl/rockchip.h&gt;

/ {
    fragment@0 {
        target-path = "/";
        __overlay__ {
            sc233_27m_clk: sc233hgs-external-27m-clock {
                compatible = "fixed-clock";
                #clock-cells = &lt;0&gt;;
                clock-frequency = &lt;27000000&gt;;
            };
        };
    };

    fragment@1 {
        target = &lt;&amp;i2c1&gt;; /* 鲁班猫4 CAM0 对应 I2C1 */
        __overlay__ {
            status = "okay";
            #address-cells = &lt;1&gt;;
            #size-cells = &lt;0&gt;;

            dcphy0_sc233hgs: sc233hgs@30 {
                compatible = "smartsens,sc233hgs";
                status = "okay";
                reg = &lt;0x30&gt;;
                /* 22Pin有源晶振款用 &amp;sc233_27m_clk；无晶振裸头用 &amp;ext_cam_24m_clk */
                clocks = &lt;&amp;sc233_27m_clk&gt;;
                clock-names = "xvclk";
                pwdn-gpios  = &lt;&amp;gpio1 RK_PA3 GPIO_ACTIVE_HIGH&gt;;
                reset-gpios = &lt;&amp;gpio1 RK_PA4 GPIO_ACTIVE_LOW&gt;;

                rockchip,camera-module-index = &lt;0&gt;;
                rockchip,camera-module-facing = "back";
                rockchip,camera-module-name = "default";
                rockchip,camera-module-lens-name = "default";

                port {
                    sc233hgs_dcphy0_out: endpoint {
                        remote-endpoint = &lt;&amp;dcphy0_in_sc233hgs&gt;;
                        data-lanes = &lt;1 2 3 4&gt;; /* 2-Lane 同轴改为 &lt;1 2&gt; */
                        link-frequencies = /bits/ 64 &lt;270000000&gt;;
                    };
                };
            };
        };
    };

    fragment@2 {
        target = &lt;&amp;csi2_dcphy0&gt;;
        __overlay__ {
            status = "okay";
            ports {
                port@0 {
                    dcphy0_in_sc233hgs: endpoint@8 {
                        reg = &lt;8&gt;;
                        remote-endpoint = &lt;&amp;sc233hgs_dcphy0_out&gt;;
                        data-lanes = &lt;1 2 3 4&gt;;
                    };
                };
            };
        };
    };

    fragment@3  { target = &lt;&amp;mipi_dcphy0&gt;;           __overlay__ { status = "okay"; }; };
    fragment@4  { target = &lt;&amp;mipi0_csi2&gt;;            __overlay__ { status = "okay"; }; };
    fragment@5  { target = &lt;&amp;rkcif&gt;;                 __overlay__ { status = "okay"; }; };
    fragment@6  { target = &lt;&amp;rkcif_mmu&gt;;             __overlay__ { status = "okay"; }; };
    fragment@7  { target = &lt;&amp;rkcif_mipi_lvds&gt;;       __overlay__ { status = "okay"; }; };
    fragment@8  { target = &lt;&amp;rkcif_mipi_lvds_sditf&gt;; __overlay__ { status = "okay"; }; };
    fragment@9  { target = &lt;&amp;rkisp0&gt;;                __overlay__ { status = "okay"; }; };
    fragment@10 { target = &lt;&amp;isp0_mmu&gt;;              __overlay__ { status = "okay"; }; };
    fragment@11 { target = &lt;&amp;rkisp0_vir0&gt;;           __overlay__ { status = "okay"; }; };
};</pre>
    </div>
  </div>

  <div class="card">
    <h3>三、【瑞莎 Radxa ROCK 5C / 5B + AC020】完整设备树 Overlay</h3>
    <p style="font-size:13px;color:var(--text-muted);">适配瑞莎 31P 转 22P <code class="inline">AC020</code> 接口（<code class="inline">i2c3 → csi2_dphy0 → mipi2_csi2 → rkcif_mipi_lvds2 → rkisp0_vir0</code>），文件位于 <a href="rk_official_ref/radxa_rock5c_sc233hgs_overlay.dts" target="_blank" style="color:var(--primary);">radxa_rock5c_sc233hgs_overlay.dts</a>：</p>
    <div class="code-box">
      <div class="code-header"><span>radxa_rock5c_sc233hgs_overlay.dts</span><button class="copy-btn" onclick="copyCode(this)">复制瑞莎 DTS</button></div>
      <pre>/dts-v1/;
/plugin/;

&amp;{/} {
    sc233hgs_27m_clk: sc233hgs-external-clk {
        compatible = "fixed-clock";
        #clock-cells = &lt;0&gt;;
        clock-frequency = &lt;27000000&gt;; /* 对应 22Pin 板载 27MHz 有源晶振 */
    };
};

&amp;i2c3 {
    status = "okay";
    #address-cells = &lt;1&gt;;
    #size-cells = &lt;0&gt;;

    sc233hgs_rock5: sc233hgs@30 {
        compatible = "smartsens,sc233hgs";
        status = "okay";
        reg = &lt;0x30&gt;;
        clocks = &lt;&amp;sc233hgs_27m_clk&gt;;
        clock-names = "xvclk";
        reset-gpios = &lt;&amp;gpio1 11 GPIO_ACTIVE_LOW&gt;;

        rockchip,camera-module-index = &lt;0&gt;;
        rockchip,camera-module-facing = "back";
        rockchip,camera-module-name = "default";
        rockchip,camera-module-lens-name = "default";

        port {
            sc233hgs_rock5_out: endpoint {
                remote-endpoint = &lt;&amp;rock5_dphy0_in&gt;;
                data-lanes = &lt;1 2 3 4&gt;;
                link-frequencies = /bits/ 64 &lt;270000000&gt;;
            };
        };
    };
};

&amp;csi2_dphy0_hw { status = "okay"; };
&amp;csi2_dphy0 {
    status = "okay";
    ports {
        port@0 {
            rock5_dphy0_in: endpoint@1 {
                reg = &lt;1&gt;;
                remote-endpoint = &lt;&amp;sc233hgs_rock5_out&gt;;
                data-lanes = &lt;1 2 3 4&gt;;
            };
        };
        port@1 {
            rock5_dphy0_out: endpoint@0 {
                reg = &lt;0&gt;;
                remote-endpoint = &lt;&amp;rock5_mipi2_in&gt;;
            };
        };
    };
};
/* 后续串联 mipi2_csi2 -> rkcif_mipi_lvds2 -> rkcif_mipi_lvds2_sditf -> rkisp0_vir0 详见本地完整文件 */</pre>
    </div>
  </div>
</div>
`;
