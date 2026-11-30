window.PORTAL_DATA = window.PORTAL_DATA || {};

window.PORTAL_DATA.sensors = {
  sc233hgs:{ name: "SmartSens SC233HGS (思特威BSI新主角)", w: 1920, h: 1200, px: 3.0,  format: '1/2.6"' },
  ar0234:  { name: "onsemi AR0234CS (你图里淘宝款)", w: 1920, h: 1200, px: 3.0,  format: '1/2.6"' },
  og02b10: { name: "OmniVision OG02B10 (原生1.23:1彩)", w: 1600, h: 1300, px: 3.0,  format: '1/2.9"' },
  sc235:   { name: "SmartSens SC235HGS (4:3大像元)",   w: 1600, h: 1200, px: 3.45, format: '1/2.6"' },
  sc132:   { name: "SmartSens SC132GS (1:1.18近方)",   w: 1080, h: 1280, px: 2.7,  format: '1/4"'   },
  imx296:  { name: "Sony IMX296 (工业Pregius 4:3)",    w: 1440, h: 1080, px: 3.45, format: '1/2.9"' },
  ov9782:  { name: "OmniVision OV9782 (1MP轻量彩)",    w: 1280, h: 800,  px: 3.0,  format: '1/4"'   }
};

window.PORTAL_DATA.tab6 = `
<div class="page-header">
  <div class="kicker">Module 06 · Interactive Fisheye FOV &amp; Sensor ROI Lab</div>
  <h2>交互式光学实验室：实时模拟传感器靶面、鱼眼成像圈黑边、方形裁剪与寄存器生成</h2>
  <p>直观验证视元 EGO <code class="inline">206°×117°</code> 等立体角鱼眼与标配 <code class="inline">110°</code> 镜头的几何成因，并实时生成 <code class="inline">SC233HGS / AR0234</code> 居中方形裁剪 C 寄存器代码。</p>
</div>

<div class="card">
  <h3>一键加载典型光学预设（点击下方按钮自动载入参数对比）</h3>
  <div class="filter-bar">
    <button class="pill-btn active" onclick="applyOptPreset('sc233_sq', this)">⭐ 主推：SC233HGS 裁1200×1200 + f=1.5mm 鱼眼</button>
    <button class="pill-btn" onclick="applyOptPreset('ego206', this)">🔥 视元EGO原装：SC233HGS 全幅 + f=1.84mm (206°×117°)</button>
    <button class="pill-btn" onclick="applyOptPreset('stock110', this)">❌ 德创信图纸 110°标配镜 (f=2.8mm 针孔)</button>
    <button class="pill-btn" onclick="applyOptPreset('ar0234_sq', this)">✅ AR0234 裁1200×1200 + f=1.5mm 鱼眼</button>
    <button class="pill-btn" onclick="applyOptPreset('og02b10', this)">✅ OG02B10 (1600×1300) + f=1.85mm 鱼眼</button>
    <button class="pill-btn" onclick="applyOptPreset('sc132', this)">✅ SC132GS (1080×1280) + f=1.38mm 鱼眼</button>
  </div>

  <div class="grid-2" style="margin-top:16px; margin-bottom:0;">
    <div>
      <div class="ctrl-group">
        <label><span>选择全局快门传感器型号</span></label>
        <select id="optSensor" class="ctrl-select" onchange="onSensorChange()"></select>
      </div>
      <div class="ctrl-group">
        <label><span>镜头光学投影模型</span></label>
        <select id="optModel" class="ctrl-select" onchange="updateOptSim()">
          <option value="equidistant" selected>等距鱼眼镜头 Equidistant (r = f·θ，FAST-LIVO2 推荐)</option>
          <option value="equisolid">等立体角鱼眼 Equisolid (r = 2f·sin(θ/2)，视元EGO原装)</option>
          <option value="rectilinear">无畸变针孔广角 Rectilinear (r = f·tanθ)</option>
        </select>
      </div>
      <div class="ctrl-group">
        <label><span>镜头真实焦距 EFL (mm)</span><strong id="lblFocal">1.50 mm</strong></label>
        <input type="range" id="optFocal" min="1.00" max="4.00" step="0.05" value="1.50" oninput="updateOptSim()" />
      </div>
      <div class="ctrl-group">
        <label><span>镜头成像圈直径 Image Circle (mm)</span><strong id="lblIC">6.20 mm</strong></label>
        <input type="range" id="optIC" min="3.50" max="8.50" step="0.10" value="6.20" oninput="updateOptSim()" />
      </div>
      <div class="ctrl-group">
        <label><span>驱动有效输出宽度 ROI Width (px，偶步进)</span><strong id="lblRoiW">1200 px</strong></label>
        <input type="range" id="optRoiW" min="600" max="1920" step="8" value="1200" oninput="updateOptSim()" />
      </div>
      <div class="ctrl-group">
        <label><span>驱动有效输出高度 ROI Height (px，偶步进)</span><strong id="lblRoiH">1200 px</strong></label>
        <input type="range" id="optRoiH" min="600" max="1200" step="8" value="1200" oninput="updateOptSim()" />
      </div>
    </div>

    <div>
      <canvas id="optCanvas" width="520" height="330" style="width:100%; border-radius:12px; border:1px solid var(--border); background:#070b14;"></canvas>
      <div id="optReadout" style="margin-top:12px;"></div>
    </div>
  </div>
</div>

<div class="card">
  <h3>自动生成的传感器窗口裁剪寄存器配置（当选择 AR0234 时实时计算）</h3>
  <div class="code-box">
    <div class="code-header"><span>自动居中偶对齐窗口寄存器 (保持 GRBG Bayer 相位不变)</span><button class="copy-btn" onclick="copyCode(this)">复制寄存器代码</button></div>
    <pre id="optRegCode"></pre>
  </div>
</div>
`;

window.PORTAL_DATA.cameras = [
  {
    rank: "🥇 主推A (极薄一体软排)",
    brand: "德创信 (DECXIN)",
    model: "DC-AR0234-65MM-2950V1 (30Pin 软排款)",
    shop: "淘宝：深圳市德创信影像科技企业店",
    sensor: "onsemi AR0234CS",
    color: "color",
    isp: "raw",
    res: "1920×1200 (驱动裁 1200×1200 得 1:1)",
    size: "20×20mm 头部 (0.3mm钢片补强，无板载LDO/晶振)",
    trig: "已引出 Pin29 TRG + Pin28 STRB (1.8V)",
    price: "¥267",
    rk_diff: "easy",
    lens_match: "换配 f=1.5mm (1/2.5\" 带IR-Cut) 鱼眼 → 137°×137°",
    note: "极致轻薄，但转接板上需自己画 2.8V/1.8V/1.2V 三路 LDO 和 12MHz 晶振，适合高度极度受限结构。"
  },
  {
    rank: "🥇 主推B (可换排线省心板)",
    brand: "德创信 (DECXIN)",
    model: "AR0234 MIPI-CSI 4L 22P (树莓派排线款)",
    shop: "淘宝：深圳市德创信影像科技企业店",
    sensor: "onsemi AR0234CS",
    color: "color",
    isp: "raw",
    res: "1920×1200 @ 120fps (驱动裁 1200×1200 得 1:1)",
    size: "25×25mm / 32×32mm 刚性板 (自带3.3V LDO+板载晶振)",
    trig: "支持外触发 (需核对 STRB 与 3.3V/1.8V I2C 电平)",
    price: "约 ¥260~¥290",
    rk_diff: "easy",
    lens_match: "同配 f=1.5mm (1/2.5\" 带IR-Cut) 鱼眼 → 137°×137°",
    note: "同款 AR0234 芯片（完全共用驱动与 JSON）！自带 LDO 与晶振，只需喂 3.3V，用 2 元通用树莓派 22P 软排线随时更换长短，转接板省去电源与晶振设计！"
  },
  {
    rank: "🥈 原生近方彩色",
    brand: "Arducam (阿杜卡姆)",
    model: "Arducam B0348 (UC-788 / UC-621)",
    shop: "淘宝搜：芯宝贝 Arducam B0348",
    sensor: "OmniVision OG02B10",
    color: "color",
    isp: "raw",
    res: "1600×1300 (原生 1.23:1 近似方形！)",
    size: "24×25mm 单板 M12",
    trig: "板载引出 XVS/FSIN 外触发焊盘",
    price: "¥280 ~ ¥350",
    rk_diff: "med",
    lens_match: "配 f=1.85mm 鱼眼无需裁切即得 149°×121°",
    note: "彩色全局快门里长宽比最接近正方形的芯片！下单前需向卖家或模组厂确认获取 RK3588 ISP30 的 OG02B10 JSON 调色文件。"
  },
  {
    rank: "🥈 国产 4:3 大像元",
    brand: "德创信 / 1688源头厂",
    model: "DC-SC235HGS 全局曝光 MIPI 模组",
    shop: "淘宝/1688搜：德创信 SC235HGS MIPI",
    sensor: "思特威 SC235HGS",
    color: "color",
    isp: "raw",
    res: "1600×1200 (原生标准 4:3！)",
    size: "25×24mm / 32×32mm 22Pin",
    trig: "原生支持外触发与闪光同步",
    price: "¥170 ~ ¥240",
    rk_diff: "med",
    lens_match: "配 f=1.95mm 鱼眼 (微裁 1360×1200) → 138°×122°",
    note: "3.45μm 超大像元 + BSI 背照式，峰值量子效率 ~90%，暗光/室内性能极强；拍前务必先让客服发 RK3588 驱动与 JSON。"
  },
  {
    rank: "🥉 黑白免调ISP神卡",
    brand: "德创信 (DECXIN)",
    model: "DC132-25MM-22P-3464V1 (SC132GS)",
    shop: "淘宝搜：德创信 SC132GS MIPI",
    sensor: "思特威 SC132GS (黑白主流)",
    color: "mono",
    isp: "raw",
    res: "1080×1280 (原生 1:1.18 近似方形！)",
    size: "25×25mm (板载 3.3V LDO + 24MHz 晶振)",
    trig: "已引出 Pin5 EFSYNC + Pin7 STROBE",
    price: "¥90 ~ ¥150",
    rk_diff: "easy",
    lens_match: "换配 f=1.38mm 鱼眼 → 121°×144°",
    note: "鲁班猫内核原生自带 sc132gs.c (Y10 黑白模式)！若不需要彩色点云染色只跑定位，直走 VICAP 免 RKISP/免 JSON，性价比无敌！"
  },
  {
    rank: "🏆 免调ISP直出YUV",
    brand: "维也纳光电 (VEYE)",
    model: "CS-MIPI-SC132 / RAW-MIPI-SC132M",
    shop: "淘宝搜：维也纳光电 SC132",
    sensor: "思特威 SC132GS (黑白)",
    color: "mono",
    isp: "onboard",
    res: "1080×1280 @ 120fps",
    size: "38×38mm (内圈可掰断缩至 29×29mm)",
    trig: "独立硬件触发端子 + Strobe 输出",
    price: "¥170 ~ ¥260",
    rk_diff: "easy",
    lens_match: "选配 M12 1.35mm~1.4mm 鱼眼镜头",
    note: "官方 GitHub 直接开源 RK3588 驱动、设备树和硬触发控制脚本！CS 款自带板载 ISP 直出 UYVY，零 ISP 开发量。"
  },
  {
    rank: "🏆 工业级黑白标杆",
    brand: "维也纳光电 (VEYE)",
    model: "MV-MIPI-IMX296M",
    shop: "淘宝搜：维也纳光电 MV-MIPI-IMX296M",
    sensor: "Sony IMX296LLR (黑白)",
    color: "mono",
    isp: "onboard",
    res: "1456×1088 (4:3) @ 60fps",
    size: "38×38mm 工业级板卡",
    trig: "工业级硬触发 + 可编程触发延迟/滤波",
    price: "¥390 ~ ¥520",
    rk_diff: "easy",
    lens_match: "配 f=1.8mm 1/2.5\" 鱼眼",
    note: "索尼 Pregius 工业相机芯片 + 板载 FPGA/ISP 预处理，官方原生适配 RK3588，适合不差空间且追求极致稳定性的工业样机。"
  },
  {
    rank: "工业彩色 Pregius",
    brand: "Arducam (阿杜卡姆)",
    model: "Arducam B0445 (彩) / B0619 (黑白)",
    shop: "淘宝搜：芯宝贝 Arducam B0445",
    sensor: "Sony IMX296LQR-C (彩色)",
    color: "color",
    isp: "raw",
    res: "1440×1080 (4:3)",
    size: "38×38mm (另有 B0456 紧凑子卡)",
    trig: "支持 XVS 外部硬件同步触发",
    price: "¥330 ~ ¥450",
    rk_diff: "med",
    lens_match: "配 f=1.8mm 带 IR-Cut 鱼眼",
    note: "索尼彩色全局快门标杆，低暗噪、高线性度；在 RK3588 上需移植 imx296 驱动并匹配 ISP30 IQ 文件。"
  },
  {
    rank: "Arducam AR0234 子卡",
    brand: "Arducam (阿杜卡姆)",
    model: "Arducam B0368 / B0353 / B0579 (UC-846)",
    shop: "淘宝搜：Arducam AR0234 MIPI",
    sensor: "onsemi AR0234CS (彩色)",
    color: "color",
    isp: "raw",
    res: "1920×1200 (可裁 1200×1200)",
    size: "24×25mm 刚性小板 M12",
    trig: "支持 XVS 外触发输入",
    price: "¥280 ~ ¥380",
    rk_diff: "easy",
    lens_match: "配 f=1.5mm M12 鱼眼",
    note: "与 Radxa 社区生态同源，如果更喜欢 24×25mm 刚性螺丝固定小板而非软排线头部，可选 UC-846 子卡并复用同一份 JSON！"
  },
  {
    rank: "SLAM 专用微型子卡",
    brand: "Luxonis OAK / 欧克视觉",
    model: "OAK-FFC-AR0234-M12",
    shop: "淘宝搜：OAK中国 OAK-FFC-AR0234",
    sensor: "onsemi AR0234CS (彩色)",
    color: "color",
    isp: "raw",
    res: "1920×1200 (可裁 1200×1200)",
    size: "25×25mm 极精致小板 (26Pin FFC)",
    trig: "原生引出 FSIN / STROBE 同步线",
    price: "¥320 ~ ¥420",
    rk_diff: "easy",
    lens_match: "自带标准 M12 金属座，换拧 1.5mm 鱼眼",
    note: "专门为机器人空间 AI 设计的模块化镜头小板，硬件用料扎实，复用 Radxa AR0234 驱动与 JSON，转接 26Pin FFC 即可。"
  },
  {
    rank: "轻量 VIO 经典款",
    brand: "Arducam / OAK 生态",
    model: "Arducam B0352 / OAK-FFC-OV9782-M12",
    shop: "淘宝搜：OV9782 MIPI 全局快门",
    sensor: "OmniVision OV9782 (彩色)",
    color: "color",
    isp: "raw",
    res: "1280×800 (可裁 800×800)",
    size: "24×25mm 超小单板",
    trig: "支持 FSIN 硬件触发",
    price: "¥190 ~ ¥280",
    rk_diff: "med",
    lens_match: "裁 800×800 配 f=1.05mm~1.15mm 鱼眼",
    note: "无人机经典 VIO 彩色全局快门芯片，数据量极小，但分辨率略低（裁方后仅 64 万像素），对远距离点云着色细腻度不如 AR0234。"
  },
  {
    rank: "国产BSI新主力 (22Pin)",
    brand: "德创信 (DECXIN)",
    model: "DC-SC233HGS 全局曝光 22PIN-4L 模组",
    shop: "淘宝：深圳市德创信影像科技企业店",
    sensor: "思特威 SC233HGS (彩色 -CS / 黑白 -MS)",
    color: "color",
    isp: "raw",
    res: "1920×1200 (阵列1928×1208，裁1200×1200)",
    size: "25×24mm 22Pin 4-Lane",
    trig: "原生支持 FSYNC/EFSYNC 硬触发 + STROBE",
    price: "¥160 ~ ¥230",
    rk_diff: "med",
    lens_match: "配 f=1.5mm M12 鱼眼 (137.5°×137.5°)",
    note: "可直插瑞莎 ROCK 5C + AC020 免画板！BSI 背照式暗光灵敏度高达 9650 mV/lux·s，本仓库已配齐开源初始化表与 DTS。"
  },
  {
    rank: "极细同轴圆头 (可拆卖)",
    brand: "视元智能 (ShiYuan)",
    model: "EGO 四目拆机单颗 SC233HGS 极细同轴子模组",
    shop: "淘宝搜：视元智能 / Seeker OMNI",
    sensor: "思特威 SC233HGS (客服已实锤认证)",
    color: "color",
    isp: "raw",
    res: "1920×1200 (原装 206°×117°，裁方 117°×117°)",
    size: "Φ18mm 级双耳圆头 + AWG40 极细屏蔽同轴线",
    trig: "BTB 线束集成 FSYNC 硬件同步",
    price: "客服询价单拆 (约 ¥200~¥350)",
    rk_diff: "med",
    lens_match: "出厂自带点胶 f≈1.84mm 等立体角鱼眼",
    note: "细圆同轴线可三维扭转穿过旋转雷达狭小轴承孔，无需买其 BMI270 小板；下单前务必让客服附赠 BTB 引脚图与 RK3588 ISP30 JSON。"
  },
  {
    rank: "黑白免调色高敏款",
    brand: "奥唯思 (OVS) / 创腾兴",
    model: "VS-SC233HGS-Mono 120FPS 机器视觉模组",
    shop: "淘宝搜：奥唯思 VS-SC233HGS",
    sensor: "思特威 SC233HGS-MS1NN00 (黑白 Mono)",
    color: "mono",
    isp: "raw",
    res: "1920×1200 (可裁 1200×1200)",
    size: "24×25mm / 38×38mm MIPI",
    trig: "引出 FSYNC + LED STROBE",
    price: "¥180 ~ ¥260",
    rk_diff: "easy",
    lens_match: "配 f=1.5mm M12 鱼眼 (无需调白平衡)",
    note: "若不需要真彩点云，黑白版进光量高 3 倍且彻底免去彩色 ISP JSON 调优，资料开放齐全，最快跑通 FAST-LIVO2！"
  },
  {
    rank: "具身机器人带ISP金属壳",
    brand: "森云智能 (SENSING)",
    model: "SHF3L / SG2-AR0234C-MIPI 系列",
    shop: "淘宝搜：森云智能 全局快门",
    sensor: "2MP~3MP 全局快门 + 内置独立 ISP",
    color: "color",
    isp: "onboard",
    res: "1920×1200 / 1920×1536 (近4:3)",
    size: "约 20×20mm 级车规密封金属壳",
    trig: "工业级外部帧同步 FSIN",
    price: "¥650 ~ ¥1200+",
    rk_diff: "easy",
    lens_match: "原厂直接封装标定好超广角鱼眼镜头（防尘抗振点胶）",
    note: "人形机器人/自动驾驶大厂供应商，模组内自带专业调校 ISP 直出 YUV，免去一切光学锁焦和 RKISP 烦恼，适合预算充足场景。"
  }
];

window.PORTAL_DATA.tab7 = `
<div class="page-header">
  <div class="kicker">Module 07 · Camera &amp; Fisheye Lens Selection Database</div>
  <h2>同类型相机选型库：淘宝 / 1688 真实型号筛选对比 + 鱼眼镜头配对表 + 客服询盘模板</h2>
  <p>支持按色彩、板载 ISP 与适配难度实时过滤，帮你一眼挑出最适合当前团队开发周期的硬件组合。</p>
</div>

<div class="card">
  <h3>一、全局快门 MIPI 相机具体型号实时筛选器</h3>
  <div class="filter-bar">
    <button class="pill-btn active" onclick="filterCams('all', this)">全部推荐型号 (12款精选)</button>
    <button class="pill-btn" onclick="filterCams('color', this)">🌈 仅看彩色版 (支持点云真彩上色)</button>
    <button class="pill-btn" onclick="filterCams('mono', this)">⬛ 仅看黑白版 (高信噪比免调色)</button>
    <button class="pill-btn" onclick="filterCams('onboard', this)">⚡ 自带板载 ISP (直出 YUV 免折腾 RKAIQ)</button>
    <button class="pill-btn" onclick="filterCams('easy', this)">🟢 RK3588 低门槛 (有现成驱动/JSON)</button>
  </div>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>梯队定位</th>
          <th>品牌 / 具体型号与淘宝搜索词</th>
          <th>传感器 &amp; 靶面分辨率</th>
          <th>物理尺寸 &amp; 触发脚</th>
          <th>120°~150° 鱼眼配镜方案</th>
          <th>参考价</th>
          <th>RK3588S 工程评价</th>
        </tr>
      </thead>
      <tbody id="camTableBody"></tbody>
    </table>
  </div>
</div>

<div class="grid-2">
  <div class="card">
    <h3>二、M12 等距鱼眼镜头淘宝单独选配速查表</h3>
    <p>淘宝搜关键词：<strong><code class="inline">M12 鱼眼镜头 1.5mm 1/2.5 500万 IR650</code></strong>（常见专业光学店：杰瑞通光学、景明光学、微视光学，或直接让德创信配好），认准以下 4 条硬指标：</p>
    <ul>
      <li><strong>焦距（EFL）：</strong> 配 AR0234（裁 1200×1200）选 <strong><code class="inline">1.45mm ~ 1.60mm</code></strong>（对应 130°~142° 正方形 FOV）；配 OG02B10 / IMX296 选 <strong><code class="inline">1.80mm ~ 1.85mm</code></strong>；配 SC132GS 选 <strong><code class="inline">1.35mm ~ 1.40mm</code></strong>。</li>
      <li><strong>靶面与成像圈（生死线！）：</strong> 买给 AR0234 时必须确认<strong>成像圈直径 ≥ 5.2mm（1/2.7" 或 1/2.5" 镜头）</strong>！千万别买成 1/4" 的小成像圈圆周鱼眼，否则画面四角全是死黑圆圈！</li>
      <li><strong>红外截止滤光片（彩色必带！）：</strong> 彩色相机必须选<strong>镜头尾部带 650nm IR-Cut 镀膜玻璃</strong>的版本（黑白相机做近红外补光才选无滤光片版）。</li>
      <li><strong>机械螺纹点胶：</strong> 旋转雷达存在高频微振动，调清焦距后务必在 M12 螺纹缝隙点 <strong>UV 紫外固化胶或乐泰螺纹胶</strong> 彻底锁死内参！</li>
    </ul>
  </div>

  <div class="card">
    <h3>三、一键复制：发给德创信淘宝客服的“精准下单确认话术”</h3>
    <p>打开你发的淘宝链接联系德创信客服，直接复制下方文字发送，5 分钟问清全部工程底牌：</p>
    <div class="code-box">
      <div class="code-header"><span>淘宝旺旺技术确认模板</span><button class="copy-btn" onclick="copyCode(this)">一键复制发给客服</button></div>
      <pre>你好，我们要在 RK3588S 上用这款 DC-AR0234-65MM-2950V1 彩色全局快门 MIPI 模组做激光雷达项目，拍之前请技术帮忙确认 4 个细节：
1. 镜头选配：选项里的“200度镜头 / 200度全景镜头 / 175度镜头”各自的真实焦距(EFL)和成像圈直径是多少毫米？带 650nm IR-Cut 滤光片吗？我们需要在中心 3.6mm×3.6mm 区域实现 130°~145° 无黑边鱼眼视场角（焦距约 1.5mm、成像圈≥5.2mm）。
2. 引脚核对：请发一下这款小板的原理图（重点确认 30Pin 上的 MDP1~MDP4 分别对应 AR0234 芯片的 DATA0~DATA3 哪几路，以及 I2C 默认地址是 0x10 还是 0x18）。
3. 排线与补强：确认现货是彩色版 AR0234CS，且 Pin28(STRB) 和 Pin29(TRG) 都已正常连通到传感器对应引脚对吧？
4. 后续定制：样品调通后，支持按我们的转接座修改 FPC 长度或线序吗？</pre>
    </div>
  </div>
</div>
`;

window.PORTAL_DATA.checklist = [
  { phase: "Phase 1 · 硬件采购与转接板打样 (Day 1 ~ Day 4)", items: [
    { id: "c1", title: "向德创信客服确认 AR0234 模组原理图（核实 I2C 地址 0x10/0x18 及 MDP1~4 对应通道）并拍下彩色款 + f≈1.5mm IR650 鱼眼镜头" },
    { id: "c2", title: "下载野火官方《LubanCat-4 V1 底板原理图》，核对 CAM0 座子 (松下 AXE530127D 30Pin BTB) 的 MIPI_DC0 与 I2C1、GPIO1_A4 引脚号" },
    { id: "c3", title: "绘制 20×18mm 四层转接小板：AXE530127D 公头 → 30Pin 0.5mm FPC 座 + 三路 LDO (2.8V高PSRR / 1.8V / 1.2V) + 12.000MHz 1.8V 晶振 + 1.8V↔3.3V 触发电平转换芯片 (TXU0202/SN74AVC2T245)" },
    { id: "c4", title: "升级鲁班猫 4 V1 系统至 20240312 之后的新版固件（或同步 LubanCat/kernel lbc-develop-5.10 / 6.1 源码编译环境）" }
  ]},
  { phase: "Phase 2 · 内核驱动与设备树点亮 (Day 5 ~ Day 7)", items: [
    { id: "c5", title: "将本地 rk_official_ref/ar0234_radxa_linux-6.1-stan-rkr4.1.c 放入内核 drivers/media/i2c/ar0234.c，并打上本手册模块04的 1200×1200 方形窗口补丁" },
    { id: "c6", title: "在内核 defconfig 中配置 CONFIG_VIDEO_AR0234=y（务必内置编入内核而非 .ko 模块），编译替换内核镜像" },
    { id: "c7", title: "编译模块04提供的 rk3588s-lubancat-4-cam0-ar0234-overlay.dts 为 .dtbo，放入 /boot/dtb/overlay/ 并在 /boot/uEnv/uEnv.txt 中启用" },
    { id: "c8", title: "上电用万用表先测转接板 2.8V/1.8V/1.2V 无短路再插相机，执行 i2cdetect -y -r 1 与 dmesg | grep ar0234 确认读出 Chip ID 0x0a56" }
  ]},
  { phase: "Phase 3 · RKISP 跑通与 SLAM 减法调优 (Day 8 ~ Day 9)", items: [
    { id: "c9", title: "按本手册模块03修改 ar0234_default_default.json 四处参数（锁 TimeDot 最大曝光 ≤ 0.004s、关 lsc_v2、关 bayertnr_v2、降 sharp_ratio）放入 /etc/iqfiles/" },
    { id: "c10", title: "启动 rkaiq_3A_server，在 trigger_mode=0 自发流模式下用 v4l2-ctl 从 /dev/video11 抓取 1200×1200 NV12 图像，确认画面色彩正常、鱼眼无黑圈、快速晃动无残影糊片" },
    { id: "c11", title: "对焦清晰后用 UV 胶/螺纹胶彻底锁死 M12 鱼眼镜头螺纹，防止旋转雷达离心振动跑焦" }
  ]},
  { phase: "Phase 4 · 硬同步联调与 FAST-LIVO2 标定实跑 (Day 10 ~ Day 14)", items: [
    { id: "c12", title: "执行 echo 1 > /sys/module/ar0234/parameters/trigger_mode（或在 DTS 设 trigger-mode=<1>），验证外部同步板每发一个 20Hz 脉冲相机精准出一帧" },
    { id: "c13", title: "用示波器与同步板定时器验证 Pin28 STRB 曝光高电平脉冲输出，算准曝光中心时间戳 t_mid = (t_rise + t_fall)/2 并通过串口/CAN 送入鲁班猫 4 V1" },
    { id: "c14", title: "编译运行模块05提供的 V4L2 DMABUF + RGA 零拷贝 ROS 节点，验证 CPU 占用 < 5% 且图像 msg.header.stamp 与 IMU/雷达时间轴严格对齐" },
    { id: "c15", title: "采集棋盘格完成 Kannala-Brandt 等距鱼眼内参标定，并用 FAST-Calib 完成旋转雷达-IMU-相机时空外参标定，正式跑通 FAST-LIVO2 真彩建图！" }
  ]}
];

window.PORTAL_DATA.tab8 = `
<div class="page-header">
  <div class="kicker">Module 08 · End-to-End Execution Roadmap</div>
  <h2>全流程作战路线图：两周从零点亮到跑通旋转雷达 FAST-LIVO2（带本地进度保存）</h2>
  <p>点击每项任务即可打钩记录进度（自动保存在你的浏览器本地），一步一个脚印稳扎稳打推进项目。</p>
</div>

<div class="card">
  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
    <h3 style="margin:0;">工程执行 Checklist（共 15 个关键里程碑节点）</h3>
    <button class="copy-btn" onclick="resetChecklist()">重置全部勾选</button>
  </div>
  <div id="checklistContainer"></div>
</div>
`;


window.PORTAL_DATA.tab9 = `
<div class="page-header">
  <div class="kicker">Module 09 · Connector Anatomy &amp; Zero-PCB Plug-and-Play Plan</div>
  <h2>接口彻底扫盲与免画板直连方案：BTB / FPC 外观比例、原理图 4 捆电线解剖与瑞莎 AC020 全现货方案</h2>
  <p>从零看懂 15Pin / 22Pin / 24Pin / 30Pin / 31Pin、BTB 与 FPC、上下接触、1.8V/3.3V 电平，以及完全不用画 PCB 的现货组合。</p>
</div>

<div class="card">
  <h3>一、视觉比例图解：什么是 BTB 按扣座？什么是 FPC 翻盖扁座？为什么针数不同插不进？</h3>
  <div class="grid-2" style="margin-bottom:12px;">
    <div class="stat-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong style="color:var(--primary);">A 类：BTB 板对板扣座（鲁班猫 4 V1 板载 CAM0/1/2）</strong>
        <span class="badge">松下 AXE530127D · 0.4mm 双排30脚</span>
      </div>
      <svg viewBox="0 0 320 90" style="width:100%;height:84px;background:var(--code-bg);border-radius:8px;padding:4px;">
        <rect x="55" y="14" width="210" height="62" rx="5" fill="none" stroke="#64748b" stroke-width="2"/>
        <rect x="68" y="24" width="184" height="42" rx="3" fill="#1e293b" stroke="#475569"/>
        <g fill="#fbbf24">
          <rect x="78" y="16" width="5" height="11"/><rect x="90" y="16" width="5" height="11"/><rect x="102" y="16" width="5" height="11"/><rect x="114" y="16" width="5" height="11"/><rect x="126" y="16" width="5" height="11"/><rect x="138" y="16" width="5" height="11"/><rect x="150" y="16" width="5" height="11"/><rect x="162" y="16" width="5" height="11"/><rect x="174" y="16" width="5" height="11"/><rect x="186" y="16" width="5" height="11"/><rect x="198" y="16" width="5" height="11"/><rect x="210" y="16" width="5" height="11"/><rect x="222" y="16" width="5" height="11"/><rect x="234" y="16" width="5" height="11"/>
          <rect x="78" y="63" width="5" height="11"/><rect x="90" y="63" width="5" height="11"/><rect x="102" y="63" width="5" height="11"/><rect x="114" y="63" width="5" height="11"/><rect x="126" y="63" width="5" height="11"/><rect x="138" y="63" width="5" height="11"/><rect x="150" y="63" width="5" height="11"/><rect x="162" y="63" width="5" height="11"/><rect x="174" y="63" width="5" height="11"/><rect x="186" y="63" width="5" height="11"/><rect x="198" y="63" width="5" height="11"/><rect x="210" y="63" width="5" height="11"/><rect x="222" y="63" width="5" height="11"/><rect x="234" y="63" width="5" height="11"/>
        </g>
        <text x="160" y="49" text-anchor="middle" font-size="11" fill="#e2e8f0">像手机摄像头排线扣：上下两排各15脚垂直按压</text>
      </svg>
      <p style="font-size:13px;color:var(--text-muted);margin:8px 0 0;">抗振动能力极强，但<strong>无法直接塞入扁平软排线</strong>，必须用配套 BTB 公头扣合。</p>
    </div>

    <div class="stat-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong style="color:var(--success);">B 类：FPC 翻盖扁插座（树莓派 / 瑞莎 / 德创信模组）</strong>
        <span class="badge badge-ok">单排扁平金手指抽屉锁扣</span>
      </div>
      <svg viewBox="0 0 320 90" style="width:100%;height:84px;background:var(--code-bg);border-radius:8px;padding:4px;">
        <text x="10" y="23" font-size="11" fill="#cbd5e1">老树莓派 15P (1.0mm宽距)</text>
        <rect x="162" y="11" width="145" height="15" rx="2" fill="#1e293b" stroke="#94a3b8"/>
        <line x1="168" y1="18.5" x2="301" y2="18.5" stroke="#fbbf24" stroke-width="9" stroke-dasharray="4.5,4.8"/>

        <text x="10" y="50" font-size="11" fill="#38bdf8">新树莓派5 22P (0.5mm窄距)</text>
        <rect x="162" y="38" width="104" height="15" rx="2" fill="#1e293b" stroke="#38bdf8"/>
        <line x1="166" y1="45.5" x2="262" y2="45.5" stroke="#38bdf8" stroke-width="9" stroke-dasharray="2.2,2.2"/>

        <text x="10" y="77" font-size="11" fill="#a78bfa">瑞莎主板 31P (0.3mm超密)</text>
        <rect x="162" y="65" width="90" height="15" rx="2" fill="#1e293b" stroke="#a78bfa"/>
        <line x1="166" y1="72.5" x2="248" y2="72.5" stroke="#a78bfa" stroke-width="9" stroke-dasharray="1.3,1.3"/>
      </svg>
      <p style="font-size:13px;color:var(--text-muted);margin:8px 0 0;">注意<strong>“上接触 / 下接触”</strong>：软排线只有一面露铜条，下接触座必须铜面朝下贴 PCB 插入才能导通！</p>
    </div>
  </div>
</div>

<div class="card">
  <h3>二、剥开原理图外皮：点击下方分类按钮，高亮查看 30Pin 图纸里的“4 捆电线”</h3>
  <div class="filter-bar">
    <button class="pill-btn active" onclick="hlSchemGroup('all', this)">显示全部 30 脚</button>
    <button class="pill-btn" onclick="hlSchemGroup('pwr', this)">① 供电与地线 (吃饭的电)</button>
    <button class="pill-btn" onclick="hlSchemGroup('ctrl', this)">② I2C+时钟+复位 (对讲机指令)</button>
    <button class="pill-btn" onclick="hlSchemGroup('mipi', this)">③ MIPI 差分高速路 (传图像像素)</button>
    <button class="pill-btn" onclick="hlSchemGroup('sync', this)">④ 硬同步 TRG/STRB (配旋转雷达灵魂)</button>
  </div>
  <div id="schemPinGrid" style="display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:8px;margin-bottom:14px;"></div>
  <div id="schemGroupExplain" class="alert" style="margin:0;"></div>
</div>

<div class="grid-2">
  <div class="card">
    <h3>三、两款德创信 AR0234（30P 一体软排 vs 22P 可换排线刚性板）本质区别</h3>
    <ul>
      <li><strong>芯片与软件 100% 相同：</strong> 两款都是 <code class="inline">onsemi AR0234CS</code>，驱动 <code class="inline">ar0234.c</code> 与 <code class="inline">ar0234_default_default.json</code> 完全通用。</li>
      <li><strong>为什么 22P 刚性板只需喂一路 3.3V 且没有 MCLK 脚？</strong> 因为 25×25mm 刚性板背面<strong>已经焊好了 3 颗微型稳压芯片（LDO：自动把 3.3V 转为 2.8V/1.8V/1.2V）和 1 颗板载有源晶振</strong>；而且排线可插拔，用 2 元一根的标准树莓派 22Pin 软排线随时换长度！</li>
      <li><strong>为什么野火淘宝那块《树莓派转鲁班猫转接板》不能用？</strong> 那块旧板下口是鲁班猫 1/2 的 <code class="inline">24Pin FPC</code>（插不上鲁班猫 4 的 30Pin BTB，野火详情页已标红“不支持 RK3588”），上口是老树莓派 <code class="inline">15Pin 1.0mm</code>（仅 2-Lane，插不上 22Pin 4-Lane 高速全局快门相机）。</li>
    </ul>
  </div>

  <div class="card">
    <h3>四、🏆 完全免画 PCB + 免编内核的现货直连方案（瑞莎 ROCK 5C/5B 组合）</h3>
    <ol>
      <li><strong>淘宝买齐 4 件现货：</strong> ① <code class="inline">Radxa ROCK 5C</code> (RK3588S2) 或 <code class="inline">ROCK 5B</code> 主板 + ② 瑞莎官方 <code class="inline">AC020</code> 转接软排线（31P 0.3mm 转 22P 0.5mm 4-Lane）+ ③ 瑞莎原厂 <code class="inline">Radxa Camera 2M AR0234</code> 或德创信 <code class="inline">AR0234 4L 22P</code> + ④ M12 <code class="inline">f=1.5mm</code> (1/2.5" 带 650nm IR-Cut) 等距鱼眼镜头。</li>
      <li><strong>软件开箱即亮：</strong> 瑞莎系统终端敲 <code class="inline">sudo rsetup</code> 直接勾选官方预置的 <code class="inline">Enable Radxa Camera 2M AR0234 with RAW10 format</code>，装上 <code class="inline">rockchip-iqfiles-rk3588</code> 并修改模块 03 的 4 处 JSON 参数，再用 RGA 硬件直接裁出中心 <code class="inline">1200×1200</code> 正方形——<strong>全程 0 画板、0 编内核、0 写设备树！</strong></li>
      <li><strong>⚠️ 唯一必查安全项：</strong> 瑞莎 <code class="inline">AC020</code> 是无源直通排线（主板 I2C 为 <code class="inline">1.8V</code>），若配第三方 22P 相机，下单前务必让卖家核对 22Pin 线序一致，并将相机板载 <code class="inline">SDA/SCL</code> 电平设为 <strong>1.8V</strong>（勿上拉至 3.3V）！</li>
    </ol>
  </div>
</div>
`;
