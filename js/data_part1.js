window.PORTAL_DATA = window.PORTAL_DATA || {};

/* =========================================================================
 * Module 01: Final Architecture Lock — SC233HGS × Ultra-Compact RK3588S SoM + Micro Carrier
 * ========================================================================= */
window.PORTAL_DATA.tab1 = `
<div class="page-header">
  <div class="kicker">Module 01 · Final Architecture Lock &amp; Ultra-Compact SoM + Carrier Selection</div>
  <h2>全局定型：锁定思特威 <code class="inline">SC233HGS</code> × 超小尺寸 <code class="inline">RK3588S</code> 核心板 + 微型扩展底板全案</h2>
  <p>面向<strong>旋转激光雷达运行 FAST-LIVO / FAST-LIVO2</strong>：相机端 100% 锁定 <strong><code class="inline">SmartSens SC233HGS</code>（主力德创信 <code class="inline">DECXIN-3535V1</code> 模组）</strong>；算力端彻底告别笨重单板机，升级为<strong>火柴盒/信用卡级 <code class="inline">核心板 (SoM) + 微型扩展底板</code></strong> 架构。</p>
</div>

<div class="grid-4">
  <div class="stat-card">
    <div class="stat-label">最终锁定全局快门 CMOS</div>
    <div class="stat-val">SC233HGS</div>
    <div class="stat-sub">1/2.6" BSI · 3.0μm · 裁 1200×1200 方形</div>
  </div>
  <div class="stat-card">
    <div class="stat-label">主力现货相机模组</div>
    <div class="stat-val">25 × 24 mm</div>
    <div class="stat-sub">德创信 3535V1 (22P-4L + 4P硬同步座)</div>
  </div>
  <div class="stat-card">
    <div class="stat-label">核心板+底板极限体积</div>
    <div class="stat-val">56×41 / 46×51mm</div>
    <div class="stat-sub">现货 Nano 底板 / 自绘 9mm 刀片底板</div>
  </div>
  <div class="stat-card">
    <div class="stat-label">硬同步与 ISP30 就绪度</div>
    <div class="stat-val">&lt; 0.5 ms 误差</div>
    <div class="stat-sub">预置 RK3588 ISP30 JSON + TRG/STRB 闭环</div>
  </div>
</div>

<div class="alert alert-success">
  <div class="alert-title">🎯 最新定型里程碑：为什么这套【SC233HGS + RK3588S 超小核心板×微型扩展板】是机载/手持旋转雷达的最优解？</div>
  <div>
    <strong>1. 相机端已彻底拍板（思特威 <code class="inline">SC233HGS</code>）：</strong> 背照式全局快门灵敏度高达 <code class="inline">8004~9650 mV/lux·s</code>（暗光信噪比翻倍，锁死 <code class="inline">≤3ms</code> 超短快门也不黑），功耗仅 <code class="inline">146~165mW</code>；且本仓库已为你备妥专用 <strong><a href="rk_official_ref/sc233hgs_default_default.json" target="_blank" style="color:var(--primary);">sc233hgs_default_default.json (755KB)</a></strong>，彻底扫清 <code class="inline">ISP30</code> 真彩图像障碍！<br/>
    <strong>2. 算力端告别大尺寸开发板，切入超小 <code class="inline">SoM 核心板 + 扩展底板</code>：</strong> 传统开发板（如 85×56mm ~ 100×72mm 单板机）四周焊满了双层 USB3 座、大号双 HDMI 座、音频口与厚重立式网口，装进旋转激光雷达机身或小型无人机吊舱极占空间。换成 <strong><code class="inline">55×40mm</code> 核心板 + 超小扩展底板</strong>，体积直降 <strong>50%~65%</strong>，重量直降到 <strong>35g~55g</strong>！<br/>
    <strong>3. 硬件链路极度纯净：</strong> 剥离多余的外部 <code class="inline">BMI270</code> 相机 IMU，直接复用旋转雷达系统高精度 IMU 与统一时基，只接 <strong>1 路千兆网（收激光点云）+ 1 路 4-Lane MIPI CSI（收 <code class="inline">SC233HGS</code> 图像）+ 2 根硬同步线（<code class="inline">TRG</code> 触发 + <code class="inline">STRB</code> 曝光中点）+ 1 路串口/CAN</strong>！
  </div>
</div>

<div class="card">
  <h3>一、换核心板+扩展板前必核：跑满旋转雷达 + <code class="inline">FAST-LIVO2</code> + <code class="inline">SC233HGS</code> 的 6 项硬性资源清单</h3>
  <p style="font-size:13.5px;">选超小板子<strong>绝不能为了省几毫米把核心外设阉割掉</strong>。无论你买现货微型底板还是后续自绘扩展板，必须逐条核对满足以下 6 项硬指标：</p>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>资源维度</th>
          <th>最低硬性指标</th>
          <th>推荐黄金配置</th>
          <th>在系统中的具体用途 &amp; 踩坑预警</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>1. CPU 与大内存</strong></td>
          <td>4×A76 大核 + <code class="inline">8GB LPDDR4X</code></td>
          <td><strong>RK3588S / S2 (<code class="inline">16GB LPDDR4X/5</code>)</strong></td>
          <td><code class="inline">FAST-LIVO2</code> 实时维护三维 VoxelMap/ikd-Tree + 旋转点云去畸变 + 多层图像金字塔常驻占用 <code class="inline">3.5~5.5GB</code>；切勿选 2GB/4GB 小内存或 4×A55 弱核芯片！</td>
        </tr>
        <tr>
          <td><strong>2. 硬件 ISP 与 RGA</strong></td>
          <td>内置 <code class="inline">RKISP v3.0 (ISP30)</code> + <code class="inline">RGA</code></td>
          <td><strong>RK3588S 原生 <code class="inline">48MP ISP30</code> + 双核 RGA</strong></td>
          <td>0% CPU 占用完成 <code class="inline">SC233HGS</code> 彩色去马赛克与 3A，直接加载本仓库 <code class="inline">sc233hgs_default_default.json</code>；RGA 硬件 0.8ms 完成 <code class="inline">NV12→BGR8</code> 转换。</td>
        </tr>
        <tr>
          <td><strong>3. MIPI 相机通道</strong></td>
          <td>≥ 1 路 2/4-Lane MIPI D-PHY + 1.8V I2C</td>
          <td><strong>原生 4-Lane <code class="inline">CSI D-PHY</code> (22Pin 0.5mm 座)</strong></td>
          <td>直连德创信 <code class="inline">DECXIN-3535V1</code> 模组（跑满 <code class="inline">1200×1200 @ 30/60/120fps</code> RAW10）；需配 1 路独立 <code class="inline">1.8V I2C</code> 与 <code class="inline">RST/PWDN GPIO</code>。</td>
        </tr>
        <tr>
          <td><strong>4. 激光雷达网口</strong></td>
          <td>原生 <code class="inline">1000Mbps</code> 千兆以太网</td>
          <td><strong>核心板内置或底板载 <code class="inline">RTL8211F</code> 千兆 PHY</strong></td>
          <td>旋转激光雷达每秒突发数万~数十万三维点 UDP 包；百兆网口或劣质 USB2.0 转网口在高动态下必丢包卡顿！</td>
        </tr>
        <tr>
          <td><strong>5. 硬同步与控制口</strong></td>
          <td>≥ 2 个中断 GPIO + 1 路 UART</td>
          <td><strong>硬件 <code class="inline">PWM/GPIO (1.8V域)</code> + <code class="inline">UART + CAN-FD</code></strong></td>
          <td>连接 <code class="inline">DECXIN-3535V1</code> 顶部 4Pin 座的 <code class="inline">TRG</code>（发同步脉冲，严守 ≤1.8V！）与 <code class="inline">STRB</code>（双边沿中断抓真实曝光中点），UART/CAN 接雷达同步控制板。</td>
        </tr>
        <tr>
          <td><strong>6. 高速存储与供电</strong></td>
          <td>核心板板载 <code class="inline">32GB eMMC</code></td>
          <td><strong><code class="inline">64GB eMMC</code> + 可选 <code class="inline">M.2 2230/2242 NVMe</code></strong></td>
          <td>板载 eMMC 抗强振（严禁只插 TF 卡飞无人机，微振必掉盘只读！）；若需长时间录制未压缩原始图像+点云 <code class="inline">rosbag2</code>，优先带 M.2 NVMe 底板。</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="card">
  <h3>二、核心板+扩展板怎么做到“尺寸最小”？看清市场真相与三大黄金选型方案</h3>
  <div class="alert alert-warn" style="margin-bottom:16px;">
    <strong>💡 选型第一避坑认知（为什么很多“核心板套件”到手巨大无比？）：</strong><br/>
    市面上各家的 <strong>RK3588S 核心板本体都很小（仅 <code class="inline">55×40mm</code> ~ <code class="inline">52×72mm</code>）</strong>，但野火、飞凌、正点原子、瑞莎等卖的<strong>“官方全功能评估底板”为了把几十个接口全引出来，普遍高达 <code class="inline">160×90mm</code> ~ <code class="inline">173×96mm</code>（比巴掌还大两圈！）</strong>。因此想要<strong>整套尺寸真正极小</strong>，请直接从下面 <strong>A / B / C 三条黄金路线</strong>中三选一：
  </div>

  <div class="grid-3" style="margin-bottom:14px;">
    <div class="stat-card" style="border-top:3px solid var(--success);">
      <span class="badge badge-ok">方案 A · 现货最小三明治（火柴盒级！）</span>
      <h4 style="margin:10px 0 6px;">瑞莎 <code class="inline">Radxa CM5</code> + 微雪 <code class="inline">CM4-NANO-B</code></h4>
      <div style="font-size:18px;font-weight:800;color:var(--success);margin-bottom:6px;">整套仅 56 × 41 × 18 mm · 约 ¥525~¥695</div>
      <ul style="padding-left:18px;font-size:13px;margin:0;">
        <li><strong>核心板：</strong> 瑞莎 <code class="inline">Radxa CM5</code>（<code class="inline">55×40mm</code>，RK3588S2，8GB/16GB + 64GB eMMC，3×100Pin BTB）。</li>
        <li><strong>超微底板：</strong> 微雪 <code class="inline">CM4-NANO-B</code>（<code class="inline">56×41mm</code>，仅比核心板大 1mm！约 ¥95），麻雀虽小却塞齐了 <strong>1×千兆 RJ45 + 1×标准 22Pin 4-Lane CSI（直插德创信 <code class="inline">SC233HGS</code> 免转接！）+ 40Pin GPIO + Type-C 供电 + USB2.0</strong>！</li>
        <li><strong>⚠️ 跨品牌实操必读：</strong> CM5 与树莓派 CM4 物理插座兼容，但跨生态扣合需按【模块 04】核对供电与 OTG 刷机脚，并适配 CM5 专用 DTS；<strong>强烈建议多拍一块官方 <code class="inline">Radxa CM5 IO</code> 底板放桌面专门用于安全刷机与排错对照</strong>。</li>
      </ul>
    </div>

    <div class="stat-card" style="border-top:3px solid var(--primary);">
      <span class="badge">方案 B · 原厂同门最稳 + 带 NVMe 录包</span>
      <h4 style="margin:10px 0 6px;">香橙派 <code class="inline">OrangePi CM5</code> + 官方微底板</h4>
      <div style="font-size:18px;font-weight:800;color:var(--primary);margin-bottom:6px;">整套仅 90 × 66 mm · 约 ¥599~¥769</div>
      <ul style="padding-left:18px;font-size:13px;margin:0;">
        <li><strong>核心板：</strong> <code class="inline">OrangePi CM5</code>（<code class="inline">55×40mm</code>，RK3588S，8GB/16GB + 32/64GB eMMC）。</li>
        <li><strong>原厂最小底板：</strong> 香橙派官方配套底板仅 <strong><code class="inline">90 × 66 mm</code></strong>（仅比银行卡略宽一点），是<strong>同门原厂底板里体积最小的一款</strong>！</li>
        <li><strong>资源极其豪华：</strong> 100% 原厂内核镜像开箱即通（零跨品牌硬件兼容风险），且在 <code class="inline">90×66mm</code> 内塞进了 <strong>1×千兆网 + 2×2.5G 网口 + 4 路 MIPI CSI + M.2 NVMe SSD 插槽</strong>——高速录几百 GB 原始图像+点云包毫无压力！</li>
      </ul>
    </div>

    <div class="stat-card" style="border-top:3px solid var(--warn);">
      <span class="badge badge-warn">方案 C · 物理极限刀片级自绘微底板</span>
      <h4 style="margin:10px 0 6px;"><code class="inline">ArmSoM-LM7 (45×50)</code> / <code class="inline">CM5 (55×40)</code> + 零边框底板</h4>
      <div style="font-size:18px;font-weight:800;color:var(--warn);margin-bottom:6px;">极限 46×51×9 mm (或 55×42×10 mm) · ~28g</div>
      <ul style="padding-left:18px;font-size:13px;margin:0;">
        <li><strong>打破物理面积与厚度极限：</strong> 若圆筒内径限死 <code class="inline">&lt;52mm</code>，选 <code class="inline">ArmSoM-LM7 (45×50×4.5mm LGA)</code>；若追求最小面积 <code class="inline">2200mm²</code> 且可插拔，选 <code class="inline">Radxa CM5 (55×40mm)</code>（新手想抄全中文底板原理图可选野火 <code class="inline">LubanCat-4-BTB</code>）。</li>
        <li><strong>砍掉三大“增高元凶”：</strong> 彻底扔掉 14mm 高的立式 RJ45 座、HDMI 座和双层 USB 座！底板背面只贴 1.8mm 超薄网络变压器 + <code class="inline">GH1.25</code> 卧贴航插 + <code class="inline">22Pin CSI</code> + 内置分压的 <code class="inline">4Pin 同步座</code>，<strong>整机厚度压进 9~10mm 刀片级！</strong></li>
      </ul>
    </div>
  </div>

  <div class="alert" style="margin-bottom:16px;">
    <div class="alert-title">📏 极致缩体“抠毫米”3 大工程奇招（针对“尽可能小”严苛舱体）：</div>
    <div style="font-size:13.2px;">
      <strong>① 面积物理天花板：</strong> <code class="inline">RK3588S</code> 裸片(<code class="inline">17×17mm</code>) + 64bit 内存 + eMMC + PMIC 决定了量产核心板最小物理极限就是 <strong><code class="inline">55×40mm (2200mm²)</code></strong> 或 <strong><code class="inline">45×50mm (2250mm²)</code></strong>（市面上标 38×38mm 的多为弱算力 RV1126/RK3566，跑不动 FAST-LIVO2）。<br/>
      <strong>② 现货 <code class="inline">CM4-NANO-B (56×41mm)</code> 还能再削薄 7mm：</strong> 买微雪 Nano-B 选<strong>不焊 40Pin 排针版</strong>；若嫌立式 RJ45 网口座太高（13.5mm），可直接用热风枪吹掉 RJ45 外壳、在焊盘飞焊 4 对超软硅胶双绞线（前提：若拆的是带内置网变的 RJ45，串 0.1μF 电容近距离直连雷达或外串一颗微型网变），厚度立降到 <code class="inline">11mm</code>！<br/>
      <strong>③ 自绘底板“双面叠罗汉”零外扩法则：</strong> 核心板扣在底板<strong>顶面（TOP）</strong>，把 <code class="inline">22Pin 相机座</code>、<code class="inline">4Pin 同步座</code>、<code class="inline">1.8mm 超薄网变</code>、<code class="inline">GH1.25 电源/网口航插</code> 全部藏在底板<strong>背面（BOTTOM）投影区内</strong>——底板长宽做到与核心板 <strong>1:1 齐平（<code class="inline">55×41mm</code> 或 <code class="inline">46×51mm</code>，零外扩！）</strong>！
    </div>
  </div>

  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>对比维度</th>
          <th>🟢 方案 A：Radxa CM5 + CM4-NANO-B</th>
          <th>🔵 方案 B：OrangePi CM5 + 官方底板</th>
          <th>🟡 方案 C：核心板 + 自绘 SLAM 专用微底板</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>核心板尺寸</strong></td>
          <td><code class="inline">55 × 40 mm</code></td>
          <td><code class="inline">55 × 40 mm</code></td>
          <td><code class="inline">55 × 40 mm</code> (或野火 <code class="inline">52 × 72 mm</code>)</td>
        </tr>
        <tr>
          <td><strong>底板尺寸与总厚</strong></td>
          <td><strong><code class="inline">56 × 41 mm</code></strong>（总高约 18~20mm）</td>
          <td><strong><code class="inline">90 × 66 mm</code></strong>（总高约 20mm）</td>
          <td><strong><code class="inline">55 × 45 mm</code></strong>（无立式 RJ45，总高仅 <strong>~12mm</strong>！）</td>
        </tr>
        <tr>
          <td><strong>对接德创信 SC233HGS</strong></td>
          <td><strong>22Pin FPC 软排线直插底板！</strong> + 4Pin 同步杜邦线接 40Pin</td>
          <td>底板 15P/22P 或小转接线接相机 + 4Pin 同步线接 GPIO</td>
          <td><strong>22Pin FPC + 4Pin 1.25mm 同步座直接焊在底板上，零转接零飞线！</strong></td>
        </tr>
        <tr>
          <td><strong>M.2 NVMe 固态录包</strong></td>
          <td>无（使用核心板板载 64GB/128GB eMMC）</td>
          <td><strong>原生支持 M.2 NVMe SSD 高速录包</strong></td>
          <td>可按需在底板背面放一个 M.2 2230 NVMe 座</td>
        </tr>
        <tr>
          <td><strong>硬件开发周期</strong></td>
          <td><strong>现货当天拼装</strong>（花半天配好 CM5 Overlay）</td>
          <td><strong>现货最快落地</strong>（原厂镜像最省心）</td>
          <td>画板 + 嘉立创打样 SMT 约 5~7 天（定型量产终极形态）</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="card">
  <h3>三、已锁定的相机端黄金标准件：德创信 <code class="inline">DECXIN-3535V1 (SC233HGS)</code> 物理档案</h3>
  <div class="grid-2" style="margin-bottom:0;">
    <div>
      <ul style="margin-top:0;font-size:13.8px;">
        <li><strong>精确外形尺寸：</strong> <code class="inline">25mm × 24mm</code> 方形刚性小板（标准 M12 镜头座，四角定位安装孔，板载 <code class="inline">3.3V→2.8V/1.8V/1.2V</code> 三路超低噪声 LDO 与 <code class="inline">27MHz/24MHz</code> 有源晶振）。</li>
        <li><strong>底部高速图像口：</strong> <code class="inline">CON_22PIN_0.5 翻盖下接</code>——<strong>100% 树莓派 Pi5 / CM4-NANO-B 标准 22Pin 4-Lane 线序</strong>（<code class="inline">Pin1=VCC3.3V</code>、<code class="inline">Pin2/3=SDA/SCL</code>、<code class="inline">Pin6=RST</code>、<code class="inline">Pin8~21=4-Lane MIPI</code>）。</li>
        <li><strong>顶部独立硬同步神仙座：</strong> <code class="inline">CON_4PIN_1.25 卧式贴片座</code>，原厂已将 <code class="inline">SC233HGS</code> 芯片焊球单独引出：
          <br/>• <strong><code class="inline">Pin 1 = TRG (FSYNC)</code></strong>：外触发脉冲输入（<code class="inline">1.8V</code> 电平域，3.3V 信号必串 <code class="inline">10kΩ+15kΩ</code> 分压！）
          <br/>• <strong><code class="inline">Pin 2 = VSYNC</code></strong>：帧同步信号
          <br/>• <strong><code class="inline">Pin 3 = STRB (LED_STROBE)</code></strong>：真实曝光积分高电平窗口输出（测微秒级曝光中点！）
          <br/>• <strong><code class="inline">Pin 4 = GND</code></strong>：同步信号参考地</li>
        <li><strong>淘宝现货直达：</strong> <a href="https://item.taobao.com/item.htm?id=1068630474712" target="_blank" style="color:var(--primary);font-weight:700;">👉 点击打开德创信 DECXIN-3535V1 (SC233HGS 22PIN-4L) 淘宝商品页 ↗</a>（¥262~¥302，可选 166° / 200° M12 鱼眼镜头）。</li>
      </ul>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:center;">
      <a href="docs/images/decxin_3535v1_sc233hgs_cad.jpg" target="_blank" style="display:block;text-decoration:none;">
        <img src="docs/images/decxin_3535v1_sc233hgs_cad.jpg" alt="DECXIN-3535V1 CAD" style="width:100%;border-radius:10px;border:1px solid var(--border);" />
        <div style="font-size:12px;color:var(--primary);text-align:center;margin-top:4px;">🔍 点击放大 CAD 尺寸与 4Pin 同步图</div>
      </a>
      <a href="docs/images/decxin_sc233hgs_22p_pinout.jpg" target="_blank" style="display:block;text-decoration:none;">
        <img src="docs/images/decxin_sc233hgs_22p_pinout.jpg" alt="DECXIN 22Pin Pinout" style="width:100%;border-radius:10px;border:1px solid var(--border);" />
        <div style="font-size:12px;color:var(--primary);text-align:center;margin-top:4px;">🔍 点击放大 22Pin 完整线序定义图</div>
      </a>
    </div>
  </div>
</div>
`;

/* =========================================================================
 * Module 02: General Rockchip SoC Comparison & 8-Vendor Ultra-Compact SoM + Carrier Directory
 * ========================================================================= */
window.PORTAL_DATA.somCatalog = [
  {
    cat: "mini ready",
    rank: "🏆 极限最小三明治首选",
    vendor: "瑞莎 Radxa",
    model: "Radxa CM5 (RK3588S2) + 微雪 CM4-NANO-B / 官方 IO",
    soc: "RK3588S2 (8/16GB + 64GB eMMC)",
    somSize: "55 × 40 mm",
    baseSize: "56 × 41 mm (微雪 Nano-B) / 160 × 90 mm (官方 IO)",
    conn: "3 × 100Pin 0.4mm BTB (DF40C，物理兼容 CM4 部分底板)",
    res: "Nano底板含：1×千兆RJ45 + 1×22Pin 4-Lane CSI(直插德创信!) + 40P GPIO + Type-C + USB2",
    price: "核心板 ¥430~¥599 + Nano底板 ¥95",
    tbLinks: [
      { label: "🛒 Radxa CM5 淘宝搜索/商品页", url: "https://www.taobao.com/list/item/aERULzhYb1g1ay9tZjRRY00vSnhmQT09.htm" },
      { label: "🛒 微雪 CM4-NANO-B 千兆微底板", url: "https://www.taobao.com/list/product/cm4%E5%8D%83%E5%85%86.htm" }
    ],
    docLinks: [
      { label: "📘 Radxa CM5 官方文档与原理图", url: "https://docs.radxa.com/som/cm/cm5" },
      { label: "📘 微雪 CM4-NANO-B 官方 Wiki 原理图", url: "https://www.waveshare.com/wiki/CM4-NANO-B" }
    ],
    note: "成品免画板体积全网最小（56×41mm）！注意跨生态扣合需核对供电脚并编写 CM5 Overlay，建议同单买一块官方 CM5 IO 底板用于安全刷机。"
  },
  {
    cat: "mini ready",
    rank: "⭐ 原厂最小底板 + NVMe 首选",
    vendor: "香橙派 OrangePi",
    model: "OrangePi CM5 (RK3588S) + 原厂配套微型底板",
    soc: "RK3588S (8/16GB + 32/64GB eMMC)",
    somSize: "55 × 40 mm",
    baseSize: "90 × 66 mm (原厂配套底板！)",
    conn: "3 × 100Pin 0.4mm BTB 高密连接器",
    res: "1×千兆网 + 2×2.5G网口 + 4×MIPI CSI + M.2 NVMe SSD + HDMI + USB + 26/40Pin GPIO",
    price: "核心板 ¥439~¥589 + 原厂底板 ¥160~¥200",
    tbLinks: [
      { label: "🛒 香橙派 OrangePi CM5 核心板+底板淘宝页", url: "https://goods.taobao.com/t/yongmao_3325/746c92ed80909f43a1b4ffb754ce08bf.html" },
      { label: "🛒 淘宝全网搜 OrangePi CM5 现货", url: "https://s.taobao.com/search?q=OrangePi+CM5+RK3588S" }
    ],
    docLinks: [
      { label: "📘 香橙派 CM5 官网手册/原理图/镜像下载", url: "http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-CM5.html" }
    ],
    note: "同品牌原厂底板里尺寸最小（90×66mm 仅信用卡级），零跨品牌兼容踩坑，且自带 M.2 NVMe 固态槽，录未压缩点云+图像包神器！"
  },
  {
    cat: "mini ind custom",
    rank: "🔪 45×50×4.5mm 超薄刀片冠军",
    vendor: "ArmSoM (计讯/瑞莎生态)",
    model: "ArmSoM-LM7 (LGA 超薄贴片) / CM5 (55×40 BTB)",
    soc: "满血 RK3588 (LM7 45×50mm) / RK3588S (55×40mm)",
    somSize: "45 × 50 × 4.5 mm (LM7) / 55 × 40 mm (CM5)",
    baseSize: "支持 1:1 零外扩自绘 46 × 51 × 9 mm 刀片微底板！",
    conn: "LGA 506Pin 超薄贴片焊盘 (高仅4.5mm!) 或 3×100Pin BTB",
    res: "全引出 4-Lane MIPI CSI、原生千兆 RGMII、PCIe 3.0、3×CAN、多路 I2C/UART/PWM",
    price: "核心板约 ¥430 ~ ¥590",
    tbLinks: [
      { label: "🛒 淘宝搜 ArmSoM LM7 / RK3588 核心板", url: "https://s.taobao.com/search?q=ArmSoM+RK3588+%E6%A0%B8%E5%BF%83%E6%9D%BF" }
    ],
    docLinks: [
      { label: "📘 ArmSoM-LM7 (45×50mm) 官方硬件规格与DXF", url: "https://docs.armsom.org/zh/armsom-lm7" },
      { label: "📘 ArmSoM 中文 Wiki 总站", url: "https://docs.armsom.org/zh/" }
    ],
    note: "长边仅 50mm（塞进内径 52mm 圆筒吊舱毫无压力！），核心板连焊盘总厚仅 4.5mm，配零外扩背面元件底板可造出全网最薄 <9.5mm 整机！"
  },
  {
    cat: "mini ind custom",
    rank: "📐 50×60mm 紧凑工业 BTB 款",
    vendor: "触觉智能 Industio",
    model: "IDO-SOM3588-V1 超小工业核心板",
    soc: "满血 RK3588 / RK3588J (8/16GB + eMMC)",
    somSize: "50 × 60 mm (3000 mm²)",
    baseSize: "官方底板约 145 × 100 mm（适合自绘 52×62mm 微底板）",
    conn: "4 × 高速 BTB 板对板连接器",
    res: "6×MIPI CSI、双千兆网 RGMII、PCIe 3.0、CAN-FD，提供完整底板参考原理图",
    price: "核心板约 ¥499 ~ ¥680",
    tbLinks: [
      { label: "🛒 淘宝搜 触觉智能 IDO-SOM3588 核心板", url: "https://s.taobao.com/search?q=%E8%A7%A6%E8%A7%89%E6%99%BA%E8%83%BD+IDO-SOM3588" }
    ],
    docLinks: [
      { label: "📘 触觉智能 IDO-SOM3588 官方技术文档", url: "https://www.industio.cn/" }
    ],
    note: "比传统 68×54mm / 72×52mm 核心板明显小一圈，同时保留了可拆卸 BTB 结构与满血 RK3588 全部高速通道。"
  },
  {
    cat: "custom",
    rank: "🐱 中文开源底板原理图最全",
    vendor: "野火 EmbedFire",
    model: "鲁班猫 LubanCat-4-BTB (RK3588S) / LubanCat-5-BTB (RK3588)",
    soc: "RK3588S (猫4-BTB) / 满血 RK3588 (猫5-BTB，支持 PCIe3.0)",
    somSize: "52 × 72 mm",
    baseSize: "官方评估底板 173 × 96 mm（仅桌面调试用，装机必自绘微底板）",
    conn: "4 × 100Pin 0.4mm Hirose DF40C-100DS BTB (共 400Pin！)",
    res: "核心板采用 4V (VCC4V0_SYS) 单电源输入！全引出多路 4L CSI、双千兆 RGMII、CAN-FD、PCIe",
    price: "核心板约 ¥468~¥628 / 含大底板套装 ¥658+",
    tbLinks: [
      { label: "🛒 野火鲁班猫 RK3588 BTB 核心板淘宝页", url: "https://www.taobao.com/list/item/N0RuR2YrYjJCam8xN0xTQWt3ZjVlUT09.htm" },
      { label: "🛒 淘宝搜 野火 鲁班猫 核心板 BTB", url: "https://s.taobao.com/search?q=%E9%87%8E%E7%81%AB+%E9%B2%81%E7%8F%AD%E7%8C%AB+RK3588+BTB+%E6%A0%B8%E5%BF%83%E6%9D%BF" }
    ],
    docLinks: [
      { label: "📄 本地已存：鲁班猫5-BTB 64页硬件规格书 PDF", url: "docs/datasheets/EmbedFire_LubanCat5_BTB_Hardware_Spec_V1.1.2.pdf" },
      { label: "📘 野火在线文档中心 (含开源底板原理图/PCB)", url: "https://doc.embedfire.com/linux/rk3588/quick_start/zh/latest/index.html" }
    ],
    note: "如果你打算自己画扩展底板，野火把底板原理图和封装库公开得最透彻！注意看我们下载好的 64 页 PDF：核心板主供电为 4.0V 而非 5.0V！"
  },
  {
    cat: "mini ind custom",
    rank: "🛡️ 邮票孔焊接极致抗强振",
    vendor: "米尔电子 MYIR",
    model: "MYC-YR3588 / MYC-LR3576 工业核心板",
    soc: "满血 RK3588 (工业级可选 -40°C~+85°C)",
    somSize: "50 × 52 mm (近正方形超紧凑！)",
    baseSize: "官方评估板约 165 × 115 mm（适合自绘 54×54mm 贴片母板）",
    conn: "LCC + LGA 381Pin 邮票孔/盘中孔直接贴片回流焊",
    res: "满血 6×4-Lane MIPI CSI 组合、双千兆网、PCIe 3.0 4-Lane、3×CAN-FD",
    price: "核心板约 ¥599 ~ ¥850",
    tbLinks: [
      { label: "🛒 淘宝搜 米尔 MYC-YR3588 核心板", url: "https://s.taobao.com/search?q=%E7%B1%B3%E5%B0%94+RK3588+%E6%A0%B8%E5%BF%83%E6%9D%BF" }
    ],
    docLinks: [
      { label: "📘 米尔电子 RK3588 核心板官方资料页", url: "https://www.myir-tech.com/product/myc-yr3588.htm" }
    ],
    note: "直接焊接在扩展板上无接插件松脱风险，专门应对大机动穿越机、足式机器狗或高频机械旋转冲击环境。"
  },
  {
    cat: "ind custom",
    rank: "🏭 车规/工业级严苛认证",
    vendor: "飞凌嵌入式 Forlinx",
    model: "FET3588S-C / FET3588-C 核心板",
    soc: "RK3588S / RK3588 (工业宽温/商业级可选)",
    somSize: "50 × 68 mm",
    baseSize: "OK3588-C 评估底板约 180 × 130 mm",
    conn: "4 × 100Pin 0.4mm 高速 BTB 连接器",
    res: "全功能引出 MIPI DC-PHY/D-PHY、双千兆 RGMII、3×CAN-FD、PCIe 3.0/2.1",
    price: "核心板约 ¥650 ~ ¥920",
    tbLinks: [
      { label: "🛒 淘宝搜 飞凌 FET3588S-C / FET3588-C", url: "https://s.taobao.com/search?q=%E9%A3%9E%E5%87%8C+FET3588+%E6%A0%B8%E5%BF%83%E6%9D%BF" }
    ],
    docLinks: [
      { label: "📘 飞凌嵌入式 RK3588 硬件手册与技术支持", url: "https://www.forlinx.com/product/147.html" }
    ],
    note: "EMC 电磁兼容和浪涌防护设计规范极完善，适合电力巡检机器人、矿下防爆测绘设备等重工业交付项目。"
  },
  {
    cat: "custom",
    rank: "🎓 视频教程与驱动例程丰富",
    vendor: "正点原子 Alientek",
    model: "ATK-CLRK3588B / ATK-DLRK3588B 核心板",
    soc: "满血 RK3588 (8GB/16GB + 64GB/128GB eMMC)",
    somSize: "68 × 54 mm",
    baseSize: "配套开发底板约 165 × 115 mm",
    conn: "4 × 100Pin 0.4mm BTB 板对板连接器",
    res: "双千兆网、多路 4-Lane MIPI CSI、CAN、RS485、M.2 NVMe",
    price: "核心板约 ¥549 ~ ¥699",
    tbLinks: [
      { label: "🛒 正点原子 RK3588 核心板淘宝页", url: "https://www.taobao.com/list/item/cUhnbnZKS0NwK3Bab2pNem1CNDRUUT09.htm" },
      { label: "🛒 淘宝搜 正点原子 ATK-CLRK3588B", url: "https://s.taobao.com/search?q=%E6%AD%A3%E7%82%B9%E5%8E%9F%E5%AD%90+RK3588+%E6%A0%B8%E5%BF%83%E6%9D%BF" }
    ],
    docLinks: [
      { label: "📘 正点原子 OpenEDV 开源电子网资料下载中心", url: "http://www.openedv.com/docs/boards/arm-linux/rk3588.html" }
    ],
    note: "配套手把手中文 Linux 驱动开发手册超千页，团队里有学弟学妹一起调板子时上手门槛低。"
  },
  {
    cat: "ready",
    rank: "💾 4槽 NVMe 海量存储怪兽",
    vendor: "友善电子 FriendlyELEC",
    model: "CM3588 核心板 + NAS/Mini 底板",
    soc: "满血 RK3588 (支持高达 32GB LPDDR5！)",
    somSize: "65 × 55 mm",
    baseSize: "配套底板 100 × 75 mm ~ 160 × 116 mm",
    conn: "4 × 100Pin BTB 连接器 (附原厂全铝 CNC 散热装甲)",
    res: "原生 2.5GbE 高速网口 + 多达 4 路 M.2 PCIe3.0 NVMe + 4-Lane MIPI CSI + Ubuntu 22.04/24.04 官方固件极稳",
    price: "核心板 ¥560~¥899 / 套件 ¥699+",
    tbLinks: [
      { label: "🛒 友善电子 CM3588 核心板淘宝页", url: "https://www.taobao.com/list/item/WEJUNXJUR2VoNzh2WTh2QTViT2pqZz09.htm" }
    ],
    docLinks: [
      { label: "📘 友善电子 CM3588 官方中文 Wiki 与原理图", url: "https://wiki.friendlyelec.com/wiki/index.php/CM3588/zh" }
    ],
    note: "友善电子的 Ubuntu 镜像与内核维护质量在 RK 圈口碑极佳，最高可选 32GB 超大内存版本跑超大规模全局建图。"
  }
];

window.PORTAL_DATA.tab2 = `
<div class="page-header">
  <div class="kicker">Module 02 · General Rockchip SoC Guide &amp; Ultra-Compact SoM + Carrier Directory</div>
  <h2>瑞芯微（RK）全系芯片横评 + 8 大超小核心板×扩展板选型、淘宝直达与官方资料总库</h2>
  <p>先搞清为什么一般 RK 家族（<code class="inline">RK3588 / RK3588S / RK3576 / RK3568 / RV1126B</code>）里唯独 <strong><code class="inline">RK3588S / RK3588</code></strong> 适合跑 <code class="inline">FAST-LIVO2</code>，再从 8 款主流核心板中按尺寸、现货底板、淘宝链接与原理图资料一键拍板。</p>
</div>

<div class="card">
  <h3>一、一般瑞芯微（Rockchip）主流芯片全系选型横评：为什么锁定 <code class="inline">RK3588S</code> 而淘汰其余芯片？</h3>
  <p style="font-size:13.5px;">很多同学看到 <code class="inline">RK3576</code>、<code class="inline">RK3568</code> 或 <code class="inline">RV1126B</code> 核心板也很小巧便宜，容易误踩算力或 ISP 代际大坑。请直接对照下表：</p>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>瑞芯微 SoC 型号</th>
          <th>芯片本体尺寸</th>
          <th>CPU 架构与单核/多核性能</th>
          <th>内置硬件 ISP 代际</th>
          <th>MIPI CSI &amp; 千兆网</th>
          <th>跑旋转雷达 + FAST-LIVO2 选型裁定</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>🏆 RK3588S / RK3588S2</strong><br/><span class="badge badge-ok">小体积绝对王者</span></td>
          <td><strong><code class="inline">17 × 17 mm</code></strong><br/>(FCCSP 超小封装)</td>
          <td><strong>4×Cortex-A76 (2.4GHz)</strong> + 4×A55<br/>8nm 制程 · 6 TOPS NPU</td>
          <td><strong><code class="inline">ISP30 (rkisp v3.0)</code></strong><br/>直接用本库预置 JSON！</td>
          <td>2×DC-PHY + 2×D-PHY (最高 4-Lane) + 1×千兆 RGMII + PCIe2.1</td>
          <td><strong>✅ 强烈首选！</strong> 相比标准 RK3588 封装面积缩小 <strong>45%</strong>（才能做出 <code class="inline">55×40mm</code> 超小核心板），却 100% 保留满血 4×A76 算力与 ISP30！</td>
        </tr>
        <tr>
          <td><strong>⚡ RK3588 (标准满血版)</strong><br/><span class="badge">多传感器扩展王</span></td>
          <td><code class="inline">23 × 23 mm</code><br/>(FCBGA 封装)</td>
          <td><strong>4×Cortex-A76 (2.4GHz)</strong> + 4×A55<br/>与 3588S CPU/ISP 完全同性能</td>
          <td><strong><code class="inline">ISP30 (rkisp v3.0)</code></strong><br/>100% 兼容同一份 JSON</td>
          <td>比 S 版多 PCIe 3.0 (4-Lane)、第 2 路千兆网与额外 2 路 D-PHY</td>
          <td><strong>✅ 推荐（若核心板接受 50×52mm ~ 52×72mm）！</strong> 适合同时挂高速 PCIe 3.0 固态、双千兆雷达或 4~6 路环视相机的重度方案。</td>
        </tr>
        <tr>
          <td><strong>⚠️ RK3576</strong><br/><span class="badge badge-warn">次旗舰但有2个坑</span></td>
          <td><code class="inline">16.1 × 15.2 mm</code></td>
          <td>4×Cortex-A72 (2.2GHz) + 4×A53<br/><strong>CPU 浮点与访存比 3588S 弱约 30%~35%</strong></td>
          <td><strong><code class="inline">ISP39 (rkisp v3.9)</code></strong><br/>⚠️ 与 3588 ISP30 JSON 不互通！</td>
          <td>1×DC-PHY + 4×D-PHY + 双千兆 RGMII</td>
          <td><strong>❌ 不建议做主选。</strong> ① A72 老架构在高密度激光点云 ikd-Tree 增量更新时余量吃紧；② 内置 <code class="inline">ISP39</code> 无法复用开源 <code class="inline">ISP30</code> 生态，需重做 IQ 标定。</td>
        </tr>
        <tr>
          <td><strong>❌ RK3568 / RK3566</strong><br/><span class="badge badge-err">工控入门级</span></td>
          <td><code class="inline">19×19</code> / <code class="inline">14×14 mm</code></td>
          <td>仅 4×Cortex-A55 小核 (1.8~2.0GHz)<br/><strong>算力不到 RK3588S 的 1/4！</strong></td>
          <td><code class="inline">ISP21 (rkisp v2.1)</code></td>
          <td>仅 1 路 CSI，内存带宽窄</td>
          <td><strong>❌ 严禁选用！</strong> 纯 A55 小核完全跑不动实时 <code class="inline">FAST-LIVO2</code> 紧耦合优化，帧率会直接卡崩掉队。</td>
        </tr>
        <tr>
          <td><strong>❌ RV1126B / RV1106</strong><br/><span class="badge badge-err">安防 IPC 专用</span></td>
          <td><code class="inline">12×12</code> / <code class="inline">9×9 mm</code></td>
          <td>单核/四核 A7 或 A53 + 小内存 (128MB~2GB)</td>
          <td><code class="inline">ISP32 / ISP20</code></td>
          <td>多为百兆网口，无大内存</td>
          <td><strong>❌ 严禁跑 SLAM 主算法！</strong> 它只适合做网络摄像头编码推流芯片，内存连三维点云地图都装不下。</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="card">
  <h3>二、9 大主流 <code class="inline">RK3588S / RK3588</code> 超小核心板 + 扩展底板全景选型库（按尺寸从极小到标准排序）</h3>
  <p style="font-size:13.5px;">点击下方筛选标签，快速锁定<strong>核心板仅 <code class="inline">45×50mm / 55×40mm</code> 的物理极限微型款</strong>、<strong>免画板现货微底板款</strong>或<strong>开源原理图最好画板款</strong>：</p>
  <div class="filter-bar">
    <button class="pill-btn active" onclick="filterSoms('all', this)">显示全部 9 款核心板生态</button>
    <button class="pill-btn" onclick="filterSoms('mini', this)">📏 物理极限超小款 (45×50 / 55×40 / 50×52mm)</button>
    <button class="pill-btn" onclick="filterSoms('ready', this)">⚡ 有现货超小底板 (免画PCB直接用)</button>
    <button class="pill-btn" onclick="filterSoms('custom', this)">📐 开源底板好抄作业 (适合自绘55×45底板)</button>
    <button class="pill-btn" onclick="filterSoms('ind', this)">🛡️ 邮票孔/工业级抗强振款</button>
  </div>

  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>推荐定位 &amp; 品牌型号</th>
          <th>核心板尺寸 &amp; 底板尺寸</th>
          <th>连接器 &amp; 核心 SLAM 资源</th>
          <th>参考价格</th>
          <th>🛒 淘宝购买直达链接</th>
          <th>📘 官方原理图 / Wiki 资料链接</th>
        </tr>
      </thead>
      <tbody id="somTableBody"></tbody>
    </table>
  </div>
</div>

<div class="grid-2">
  <div class="card">
    <h3>三、其他一般瑞芯微通用资料与官方开源仓库直达汇总</h3>
    <ul style="margin:0;font-size:13.5px;">
      <li><strong>瑞芯微官方 GitHub 主页（Linux 6.1 内核 / RKAIQ / RGA 库）：</strong>
        <br/><a href="https://github.com/rockchip-linux" target="_blank" style="color:var(--primary);">https://github.com/rockchip-linux ↗</a>（含 <code class="inline">kernel</code>、<code class="inline">rkbin</code>、<code class="inline">linux-rga</code> 高速 2D 硬件转换库）。</li>
      <li><strong>瑞莎 Radxa 全系 RK3588/3576/3566 文档与硬件下载中心：</strong>
        <br/><a href="https://docs.radxa.com/" target="_blank" style="color:var(--primary);">https://docs.radxa.com/ ↗</a>（每个型号底部 Download 页均可直接下载原厂 PDF 原理图、DXF 结构图与位号图）。</li>
      <li><strong>野火 LubanCat 瑞芯微全系列（RK3588/3576/3568/3562）开源教程：</strong>
        <br/><a href="https://doc.embedfire.com/products/link/zh/latest/linux/ebf_lubancat.html" target="_blank" style="color:var(--primary);">https://doc.embedfire.com/.../ebf_lubancat.html ↗</a>（含完整 Linux 镜像构建、设备树插件与外设章节）。</li>
      <li><strong>微雪电子 Waveshare CM4/CM5 微型扩展底板全家族对比页：</strong>
        <br/><a href="https://www.waveshare.net/wiki/CM4-NANO-B" target="_blank" style="color:var(--primary);">https://www.waveshare.net/wiki/CM4-NANO-B ↗</a>（含 <code class="inline">CM4-NANO-A/B/C</code>、<code class="inline">CM4-IO-BASE-A/B</code> 尺寸 DXF 与原理图 PDF）。</li>
      <li><strong>本仓库本地已打包下载的 64 页《野火鲁班猫 5-BTB 核心板硬件规格书 V1.1.2》：</strong>
        <br/><a href="docs/datasheets/EmbedFire_LubanCat5_BTB_Hardware_Spec_V1.1.2.pdf" target="_blank" style="color:var(--primary);font-weight:700;">📄 点击直接阅读 EmbedFire_LubanCat5_BTB_Hardware_Spec_V1.1.2.pdf (7.12 MB) ↗</a></li>
    </ul>
  </div>

  <div class="card">
    <h3>四、核心板采购下单前“3 必选 2 不买”黄金口诀</h3>
    <ul style="margin:0;font-size:13.5px;">
      <li><strong>✅ 必选 1：内存直接拍 <code class="inline">16GB</code>（最低 <code class="inline">8GB</code>）：</strong> 差价仅 ¥90~¥130，但跑 <code class="inline">FAST-LIVO2</code> + 室内外大场景回环 + 在板编译 C++ 代码（<code class="inline">colcon build -j6</code>）时，16GB 永远不会因为 OOM 内存耗尽死机！</li>
      <li><strong>✅ 必选 2：必须选带核心板板载 <code class="inline">64GB eMMC</code> 的版本（不要买 0GB Lite 无 eMMC 版）：</strong> 无 eMMC 版强制占用底板 TF 卡槽，不仅增加底板面积，而且旋转雷达高频微振会导致弹簧 TF 卡接触不良掉盘！</li>
      <li><strong>✅ 必选 3：顺手买配套 5mm~8mm 超薄铝散热片 + 导热硅胶垫：</strong> <code class="inline">RK3588S</code> 跑满 SLAM 整板功耗约 <code class="inline">5W~7.5W</code>，核心板正面贴一片薄鳍片即可压在 62°C 以下不降频。</li>
      <li><strong>❌ 不买 1：不要为了省体积买不带 Wi-Fi/千兆 PHY 却又不想画 PHY 的空壳板：</strong> 选核心板时确认核心板<strong>自带千兆以太网 PHY（如 Radxa CM5 / OrangePi CM5）</strong>，这样底板上只需放一颗超薄网络变压器即可出千兆网！</li>
      <li><strong>❌ 不买 2：调试期不要只买孤零零 1 套核心板而省掉 Type-C 刷机/UART 串口小工具：</strong> 备一个 ¥12 的 <code class="inline">CH343 / CP2102 1.5Mbps</code> USB 转 TTL 串口模块（RK 默认波特率是 <strong><code class="inline">1500000</code></strong>，普通老旧 CH340 跑 1.5M 会乱码！）。</li>
    </ul>
  </div>
</div>
`;

/* =========================================================================
 * Module 03: Zero-to-One 7-Stage Pipeline + Deep CMOS Encyclopedia & Timing Lab
 * ========================================================================= */
window.PORTAL_DATA.pipelineNodes = [
  {
    id: "p1",
    short: "① 鱼眼镜头与 SC233HGS 硅片",
    layer: "物理光学与背照式感光层",
    analogy: "230 万口同时开盖接雨水的背照式水井（每口井旁带避光储水罐）",
    detail: `
      <p>光线穿过 <strong>M12 大广角鱼眼镜头（彩色版必带 650nm IR-Cut 红外截止片）</strong> 聚焦在 <code class="inline">SC233HGS</code> 的 <code class="inline">1/2.6"</code> 硅片上。彩色版表面覆盖着 <strong><code class="inline">SBGGR10</code>（第一行 B G B G，第二行 G R G R）拜耳滤光片</strong>；黑白版无滤光片直接接收全光谱光子。</p>
      <p><strong>全局快门硬同步瞬间：</strong> 当旋转雷达同步控制板（或核心板 PWM）往德创信模组顶部 4Pin 座的 <strong>Pin 1 (<code class="inline">TRG / FSYNC</code>)</strong> 打入一个 1.8V 上升沿脉冲时，全图像素在同一微秒开始积分（同时 <strong>Pin 3 <code class="inline">STRB</code></strong> 拉高）；曝光结束瞬间，所有像素电荷同步锁入遮光存储电容，再逐行经 10-bit ADC 数字化输出。</p>
    `,
    cmd: "硬件铁律：彩色相机镜头尾部必须带粉红色镀膜的 650nm IR-Cut 滤片，否则室外阳光下红外线穿透滤色片会导致树叶和黑衣服全图发紫！"
  },
  {
    id: "p2",
    short: "② 扩展底板与 BTB 连接器",
    layer: "核心板 ↔ 扩展底板硬件桥接层",
    analogy: "把纤细相机排线精准翻译到核心板高密引脚上的“立交桥”",
    detail: `
      <p>德创信 <code class="inline">DECXIN-3535V1</code> 模组底部 22Pin FPC 软排线插在扩展底板上：底板提供一路干净的 <strong><code class="inline">3.3V</code></strong> 给相机小板（相机小板背面内置 LDO 自动转出 <code class="inline">2.8V/1.8V/1.2V</code> 并启动板载 <code class="inline">27MHz</code> 晶振），再通过高密 BTB 连接器（如 <code class="inline">DF40C-100</code>）把 <code class="inline">1.8V I2C</code>、<code class="inline">RST GPIO</code> 和 <code class="inline">4-Lane MIPI 100Ω 差分线</code> 送入 <code class="inline">RK3588S</code> 核心板。</p>
    `,
    cmd: "万用表必查：上电前确认底板 22Pin 的 Pin1 为 3.3V，Pin2/3 (SDA/SCL) 上拉在 1.8V，且 4Pin 同步座的 Pin1 (TRG) 已串 10kΩ+15kΩ 分压至 ≤1.98V！"
  },
  {
    id: "p3",
    short: "③ I2C 控制面 (0x30 / 0xCB61)",
    layer: "慢速寄存器配置总线 (400kHz)",
    analogy: "给传感器下发参数与开流口令的“1.8V 对讲机”",
    detail: `
      <p>传感器刚通电时躺在睡眠模式（<code class="inline">0x2100 = 0x00</code>），不会发出一丁点图像。核心板通过扩展底板连过来的某路 <code class="inline">/dev/i2c-X</code> 读写 <code class="inline">SC233HGS</code> 的 16-bit 寄存器（德创信模组 <code class="inline">SID</code> 接地，7位地址固定为 <strong><code class="inline">0x30</code></strong>）。</p>
      <p><strong>驱动通过 I2C 自动完成 5 件事：</strong> ① 读 <code class="inline">0x3107~0x3108</code> 验明正身（返回 <strong><code class="inline">0xCB61</code></strong>）；② 刷入 200 行初始化表配置 PLL 与 4-Lane MIPI（<code class="inline">0x3018=0x7a</code>）；③ 设窗口 <code class="inline">0x3208~0x3213</code> 居中裁出 <code class="inline">1200×1200</code> 正方形；④ 写 <code class="inline">0x3e03=0x0b</code> 关掉片上 AEC，交由 RKAIQ 通过 Group Hold（<code class="inline">0x3800</code>）平滑控制曝光与增益；⑤ 写 <strong><code class="inline">0x2100=0x01</code></strong> 开流！</p>
    `,
    cmd: "sudo i2cdetect -y -r <总线号>   # 扫出 30（或驱动绑定后的 UU）即代表供电+晶振+复位+I2C 四大物理要素 100% 打通！"
  },
  {
    id: "p4",
    short: "④ MIPI CSI-2 与 D-PHY",
    layer: "高速差分物理层 & 协议层",
    analogy: "单向狂飙的 4 车道屏蔽运钞高速路",
    detail: `
      <p><code class="inline">SC233HGS</code> 把 10-bit RAW 原始像素打包成 MIPI CSI-2 长包（Data Type = <code class="inline">0x2B</code>），通过 1 对差分时钟线（<code class="inline">MCP/MCN</code>）+ 4 对差分数据线（<code class="inline">MD0~MD3</code>）单向送入核心板 <code class="inline">csi2_dphy0 / csi2_dcphy0</code>（4-Lane 跑 <code class="inline">270MHz DDR = 540Mbps/lane</code> 即可轻松跑满高帧率，信号余量极大）。</p>
    `,
    cmd: "dmesg | grep -iE 'sc233|dphy|csi'   # 核查 Chip ID 0xcb61 握手与 D-PHY 高速同步无 err_sot_hs 报错"
  },
  {
    id: "p5",
    short: "⑤ VICAP (rkcif) 与 RKISP (ISP30)",
    layer: "SoC 硬件视频捕获与图像信号处理器",
    analogy: "0% CPU 占用的全自动洗印去马赛克车间",
    detail: `
      <p>像素先进入 <strong>VICAP (<code class="inline">rkcif</code>)</strong>（黑白版 <code class="inline">SC233HGS-MS</code> 可直接在此从 <code class="inline">/dev/video0</code> 零延迟拿无损灰度图！），彩色版则经片内 <code class="inline">sditf</code> 直连总线零拷贝喂入 <strong>硬件 <code class="inline">RKISP v3.0 (ISP30)</code></strong>，依次完成：<code class="inline">扣黑电平 BLC</code> → <code class="inline">去坏点 DPCC</code> → <code class="inline">空域降噪</code> → <code class="inline">AWB 白平衡</code> → <code class="inline">SBGGR10 去马赛克</code> → <code class="inline">CCM 色彩矩阵</code> → 从 <code class="inline">rkisp_mainpath</code> 输出 <code class="inline">1200×1200 NV12</code> 全彩图像。</p>
    `,
    cmd: "media-ctl -p -d /dev/media0 && media-ctl -p -d /dev/media1   # 检查全链路子设备 pad 分辨率均为 1200x1200"
  },
  {
    id: "p6",
    short: "⑥ rkaiq_3A_server 与预置 JSON",
    layer: "Linux 用户态 3A 控制守护进程",
    analogy: "按配方表实时调节快门与线性增益的“车间总工”",
    detail: `
      <p>后台服务 <strong><code class="inline">rkaiq_3A_server</code></strong> 自动加载本仓库为你准备好的 <code class="inline">/etc/iqfiles/sc233hgs_default_default.json</code>（已针对 <code class="inline">SC233HGS</code> 修正正比例线性增益 <code class="inline">GainRange</code>、锁死曝光上限 <code class="inline">≤3ms</code> 并关掉 <code class="inline">TNR/LSC/HDR</code>），每帧读取硬件亮度统计并平滑回调驱动更新寄存器。</p>
    `,
    cmd: "systemctl status rkaiq_3A.service   # 确认 3A 服务处于 active (running) 且无 JSON 解析报错"
  },
  {
    id: "p7",
    short: "⑦ V4L2 DMABUF + RGA + ROS2",
    layer: "硬件零拷贝转换与微秒时间戳对齐层",
    analogy: "0.8ms 秒转 BGR8 并贴上曝光中点戳发往 FAST-LIVO2",
    detail: `
      <p>ROS2 采集节点通过 <code class="inline">V4L2 DMABUF</code> 拿到图像物理内存句柄，调用 <code class="inline">RK3588S</code> 内置 <strong>RGA 硬件核</strong> 在 0.8ms 内转为 <code class="inline">BGR8</code>，精确绑定由 <code class="inline">STRB</code> 引脚测算出的曝光中点 <code class="inline">t_mid = (t_rise + t_fall)/2</code>，与千兆网口进来的旋转激光雷达点云一同喂给 <code class="inline">FAST-LIVO2</code>！</p>
    `,
    cmd: "ros2 topic hz /camera/image_color   # 验证帧率严格跟随外部触发频率（如 20.00 Hz ± 0.01 Hz）"
  }
];

window.PORTAL_DATA.cmosTopics = [
  {
    short: "① BSI 背照式 & 全局快门暗仓",
    badge: "SC233HGS 手册 V1.4 / V0.2",
    analogy: "把每个像素想象成一口接雨水的【水井】，芯片金属走线像井口上方的【铁栅栏】；全局快门则是在每口井旁多挖了一个避光的【地下储水罐】。",
    detail: `
      <div class="grid-2" style="margin-bottom:12px;">
        <div style="padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-elev);">
          <h4 style="margin:0 0 8px;color:var(--primary);">为什么 BSI（背照式）短曝光下依然明亮？</h4>
          <p style="margin:0;font-size:13.5px;">传统前照式（FSI）把金属布线架在光电二极管正上方，挡掉近 30% 光子；<code class="inline">SC233HGS</code> 采用 <strong>SmartGS®-2 Plus 背照式（BSI）</strong>，把晶圆翻转磨薄，所有走线藏在井底背面，光子无遮挡直达感光层！灵敏度高达 <strong><code class="inline">8004~9650 mV/lux·s</code></strong>，峰值量子效率超 <strong>90%</strong>——即使把曝光锁在 <code class="inline">2~3ms</code> 防旋转模糊，地下车库与昏暗走廊依然清晰！</p>
        </div>
        <div style="padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-elev);">
          <h4 style="margin:0 0 8px;color:var(--success);">全局快门（Global Shutter）如何根除果冻畸变？</h4>
          <p style="margin:0;font-size:13.5px;">卷帘快门从第 1 行扫到第 1200 行相差 15~30ms，高速旋转时笔直门框全歪成斜线，激光点云永远投不准；全局快门在每个 <code class="inline">3.0μm</code> 像素旁内置遮光存储节点：<strong>230 万像素同一微秒开盖接光 → 同一微秒关盖锁入暗仓</strong> → MIPI 再排队读出，空间几何零畸变！</p>
        </div>
      </div>
    `,
    regNote: "关键指标：PLS/GSE（寄生光灵敏度/快门效率）优异，室外正午强光照射下暗仓也不会漏光产生鬼影拖尾。"
  },
  {
    short: "② 1/2.6\" 靶面计算 & 偶对齐裁剪",
    badge: "SC233HGS 窗口寄存器 0x3208~13",
    analogy: "“1/2.6 英寸”沿用老摄像管 1 英寸≈16mm 行规；居中裁 1200×1200 就像把宽银幕电影左右黑边切掉留正中心精华方块！",
    detail: `
      <ul>
        <li><strong>精确物理靶面尺寸：</strong> 原生有效阵列 <code class="inline">1920 × 1200</code>，像元 <code class="inline">3.0μm × 3.0μm</code> ➔ 全靶面为 <strong><code class="inline">5.76mm × 3.60mm</code>（对角线 <code class="inline">6.79mm</code>）</strong>；居中裁剪为 <strong><code class="inline">1200 × 1200</code> 正方形</strong>后，有效感光区为 <strong><code class="inline">3.60mm × 3.60mm</code>（对角线 <code class="inline">5.09mm</code>）</strong>。</li>
        <li><strong>边界保护像素（1928×1208 vs 1920×1200）：</strong> 硅片四周各留了 4 行/列 Active Border 供彩色去马赛克边缘插值使用，因此默认起点为 <code class="inline">(8, 8)</code>；居中裁 <code class="inline">1200×1200</code> 时，左偏移 <code class="inline">(1920-1200)/2 = 360</code>（<strong>必须是偶数以保护 BGGR 拜耳相位不反色！</strong>），对应列起点寄存器 <code class="inline">COL_START = 8 + 360 = 368 (0x0170)</code>。</li>
      </ul>
    `,
    regNote: "裁剪寄存器速记：{0x3208,0x04},{0x3209,0xB0} (宽1200)；{0x320a,0x04},{0x320b,0xB0} (高1200)；{0x3210,0x01},{0x3211,0x70} (列起368)。"
  },
  {
    short: "③ 彩色 BGGR vs 黑白 Mono 路线",
    badge: "-CS1NN00 vs -MS1NN00",
    analogy: "彩色芯片给每个像素戴了红/绿/蓝【三色滤光镜】（能拍真彩点云）；黑白芯片【摘掉所有墨镜】（进光量翻近 3 倍且免 ISP 调色）！",
    detail: `
      <div class="grid-2" style="margin-bottom:10px;">
        <div style="padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-elev);">
          <h4 style="margin:0 0 8px;color:var(--warn);">彩色版 <code class="inline">SC233HGS-CS</code>（德创信默认现货）</h4>
          <p style="margin:0;font-size:13.5px;">拜耳排列为 <strong><code class="inline">SBGGR10</code></strong>，经 RK3588S <code class="inline">ISP30</code> 硬件还原全彩画面，可给激光雷达三维点云赋上逼真 RGB 纹理；直接配合本仓库预置的 <code class="inline">sc233hgs_default_default.json</code> + <code class="inline">IR650</code> 镜头即可稳定工作。</p>
        </div>
        <div style="padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-elev);">
          <h4 style="margin:0 0 8px;color:var(--primary);">黑白版 <code class="inline">SC233HGS-MS</code>（纯建图极限暗光版）</h4>
          <p style="margin:0;font-size:13.5px;">引脚与寄存器 ID（<code class="inline">0xCB61</code>）与彩色版 100% 相同，无拜耳滤光损耗，可直接从 <code class="inline">rkcif (/dev/video0)</code> 读取原生无损灰度图，连 <code class="inline">rkaiq_3A_server</code> 色彩管线都可完全绕过。</p>
        </div>
      </div>
    `,
    regNote: "两款芯片共用同一份 sc233hgs.c 驱动，仅需切换 MEDIA_BUS_FMT_SBGGR10_1X10（彩色）与 MEDIA_BUS_FMT_Y10_1X10（黑白）。"
  },
  {
    short: "④ 正比例线性增益 (Gain2Reg) 秘籍",
    badge: "SC233HGS 增益寄存器 0x3e08~09",
    analogy: "安森美老芯片调音量拧的是“倒数怪旋钮”，而思特威 SC233HGS 用的是最直观的“1倍=64、2倍=128”正比例直尺！",
    detail: `
      <ul>
        <li><strong>魔改 JSON 最关键的一处差异：</strong> <code class="inline">SC233HGS</code> 的总增益寄存器（或细调增益）遵循干净的正比例线性映射：<code class="inline">Reg = 64 × Gain</code>（1.0x 对应 <code class="inline">64 (0x40)</code>，最高模拟增益 <code class="inline">15.875x</code> 对应 <code class="inline">1016</code>）。</li>
        <li>如果照搬 <code class="inline">ar0234</code> 的负数双曲线 <code class="inline">GainRange</code> 而不改，RKAIQ 算出的增益寄存器会彻底错乱导致画面死黑或过曝闪烁！本仓库预置的 <code class="inline">sc233hgs_default_default.json</code> 已为你精准修正为 <code class="inline">[1, 15.875, 64, 0, 1, 64, 1016]</code>。</li>
      </ul>
    `,
    regNote: "驱动侧配合：在 sc233hgs_set_gain() 中接收 RKAIQ 传入的 reg_val (64~1016)，按思特威阶梯表拆分粗调 0x3e08 与细调 0x3e09 即可。"
  },
  {
    short: "⑤ CRA 主光线角 15° 与鱼眼镜头",
    badge: "SC233HGS 手册 CRA 曲线",
    analogy: "鱼眼镜头像一个【大口漏斗】：上口敞开 166°~200° 接四面八方的光（FOV），下口把光线收直，垂直落入微透镜（CRA ≤ 15°）！",
    detail: `
      <ul>
        <li><strong>别把 CRA=15° 当成视场角限制：</strong> <strong>FOV</strong> 是镜头前片往外看世界的张角（137.5°~200°）；<strong>CRA</strong> 是光线从镜头尾片射向硅片微透镜的入射角。工业 M12 <code class="inline">1/2.5"</code> 鱼眼镜头后组天然准远心（CRA 约 <code class="inline">7°~13°</code>），与 <code class="inline">SC233HGS</code> 的 <code class="inline">15°</code> 完美匹配，四角绝无偏红绿暗角！</li>
      </ul>
    `,
    regNote: "德创信商品页内的 M12-166° 与 M12-200° 全景鱼眼镜头均已实测匹配该靶面与 CRA。"
  },
  {
    short: "⑥ 1.8V 绝对耐压红线与三路供电",
    badge: "DOVDD + 0.3V = 2.1V 上限！",
    analogy: "相机数字接口是【1.8V 细嗓门接线员】，直接拿 3.3V 单片机高电平往 TRG 里怼，会直接击穿芯片输入保护管！",
    detail: `
      <ul>
        <li><strong>供电结构：</strong> 德创信 <code class="inline">DECXIN-3535V1</code> 小板外部只需从 22Pin 的 Pin1 喂入 <strong><code class="inline">3.3V</code></strong>，板上自带 LDO 产生 <code class="inline">AVDD 2.8V</code>、<code class="inline">DOVDD 1.8V</code>、<code class="inline">DVDD 1.2V</code>。</li>
        <li><strong>🚨 烧片第一红线：</strong> 顶部 4Pin 同步座的 <code class="inline">Pin 1 (TRG)</code> 直通芯片焊球，处于 <code class="inline">1.8V DOVDD</code> 域（极限耐压 <code class="inline">2.1V</code>）！若外部同步源是 <code class="inline">3.3V</code>，<strong>必须串联一颗 <code class="inline">10kΩ</code> 电阻、并在 <code class="inline">TRG</code> 到 <code class="inline">GND</code> 之间并一颗 <code class="inline">15kΩ</code>（或 <code class="inline">12kΩ</code>）电阻分压到 <code class="inline">1.8V~1.98V</code></strong>！</li>
      </ul>
    `,
    regNote: "同理：若直接用 RK3588S 核心板的 1.8V GPIO/PWM 发触发脉冲，则电平天然为 1.8V，串一颗 100Ω 限流保护电阻即可直连！"
  },
  {
    short: "⑦ TRG 外触发 + STRB 中点 + Group Hold",
    badge: "0x3222 / 0x34f0 / 0x3800",
    analogy: "TRG 是起跑发令枪，STRB 是记录快门真实开合的秒表，Group Hold 是防止曝光改一半画面闪烁的原子锁！",
    detail: `
      <ul>
        <li><strong>硬件触发三剑客：</strong> ① 外部脉冲打入 <code class="inline">TRG (FSYNC, Pin D3)</code> 触发全图同步积分（抖动 &lt; 40ns）；② <code class="inline">STRB (LED_STROBE, Pin A7)</code> 在真实曝光期间输出高电平，核心板 GPIO 双边沿中断测出 <code class="inline">t_mid = (t_rise + t_fall)/2</code>；③ <code class="inline">Group Hold (0x3800)</code> 把跨字节曝光/增益打包在帧消隐期同一瞬间生效。</li>
      </ul>
    `,
    regNote: "切记开流寄存器地址：SC233HGS 是 0x2100（写 0x01 开流，0x00 睡眠），不是老芯片的 0x0100！"
  }
];

window.PORTAL_DATA.tab3 = `
<div class="page-header">
  <div class="kicker">Module 03 · Zero-to-One Image Pipeline &amp; SC233HGS CMOS Encyclopedia</div>
  <h2>零基础必修课：7 站全链路硬件数据流探针 + <code class="inline">SC233HGS</code> 深度百科与实时时序计算器</h2>
  <p>哪怕你是第一次接触嵌入式 MIPI 相机，先点一遍下方 7 个节点建立全局视野，再用交互式滑块亲手验证帧率、曝光行数与旋转运动拖影。</p>
</div>

<div class="card">
  <h3>一、交互式 7 站图像数据流探索器（从鱼眼镜头 ➔ 扩展底板 BTB ➔ RK3588S ISP30 ➔ ROS2 话题）</h3>
  <div class="pipeline-flow" id="pipelineFlowBar"></div>
  <div id="pipelineDetailBox" class="card" style="margin-bottom:0; background:var(--bg-elev);"></div>
</div>

<div class="card">
  <h3>二、点击切换：7 大 <code class="inline">SC233HGS</code> 核心概念生活化课堂（结合官方手册与工程避坑）</h3>
  <div class="filter-bar" id="cmosTopicBar"></div>
  <div id="cmosTopicDetail" style="margin-top:14px;"></div>
</div>

<div class="grid-2">
  <div class="card">
    <h3>三、交互式 CMOS 时序实验室：<code class="inline">PIXCLK / HTS / VTS</code> 帧率与旋转模糊计算器</h3>
    <p style="font-size:13.5px;">拖动滑块实时验算 <code class="inline">SC233HGS</code> 寄存器时序是否健康，以及在给定载体/雷达旋转角速度下边缘像素会不会糊：</p>

    <div class="ctrl-group">
      <label><span>像素时钟 PIXCLK (MHz，4-Lane 270MHz DDR 对应 216MHz)</span><strong id="lblCmosPclk">216 MHz</strong></label>
      <input type="range" id="cmosPclk" min="72" max="240" step="6" value="216" oninput="updateCmosCalc()" />
    </div>
    <div class="ctrl-group">
      <label><span>每行总时钟数 HTS (<code class="inline">0x320c~0d</code>，默认 0x0465=1125)</span><strong id="lblCmosHts">1125 clk</strong></label>
      <input type="range" id="cmosHts" min="1050" max="2400" step="25" value="1125" oninput="updateCmosCalc()" />
    </div>
    <div class="ctrl-group">
      <label><span>每帧总行数 VTS (<code class="inline">0x320e~0f</code>，1600行=120Hz，3200行=60Hz)</span><strong id="lblCmosVts">3200 rows</strong></label>
      <input type="range" id="cmosVts" min="1300" max="6500" step="50" value="3200" oninput="updateCmosCalc()" />
    </div>
    <div class="ctrl-group">
      <label><span>全局曝光时间 EXP (<code class="inline">0x3e00~02</code>，SLAM 推荐 ≤3.0ms)</span><strong id="lblCmosExp">2.0 ms</strong></label>
      <input type="range" id="cmosExp" min="0.2" max="15.0" step="0.2" value="2.0" oninput="updateCmosCalc()" />
    </div>
    <div class="ctrl-group">
      <label><span>载体/旋转机构角速度 (deg/s，估算边缘像素拖影)</span><strong id="lblCmosOmega">120 °/s</strong></label>
      <input type="range" id="cmosOmega" min="10" max="600" step="10" value="120" oninput="updateCmosCalc()" />
    </div>

    <div id="cmosCalcResult" style="margin-top:12px;"></div>
  </div>

  <div class="card">
    <h3>四、明确工程边界：做旋转雷达 <code class="inline">FAST-LIVO2</code>，哪三件事死磕、哪三件事绝不碰？</h3>
    <div style="display:flex;flex-direction:column;gap:12px;">
      <div style="padding:12px 14px;border-radius:10px;border-left:4px solid var(--success);background:var(--success-dim);">
        <strong>🟢 Level 1 · 必须 100% 死磕到底（决定建图成败）：</strong><br/>
        <span style="font-size:13px;">① 核心板+微底板供电纹波干净、MIPI 连续拷机 2 小时零丢帧；② 驱动实现 <code class="inline">1200×1200</code> 偶对齐居中裁剪；③ <code class="inline">TRG</code> 触发 + <code class="inline">STRB</code> 曝光中点时间戳误差压到 <strong><code class="inline">&lt; 0.5ms</code></strong>。</span>
      </div>
      <div style="padding:12px 14px;border-radius:10px;border-left:4px solid var(--primary);background:var(--primary-dim);">
        <strong>🔵 Level 2 · 直接套用本库预置成果（省下两周调试）：</strong><br/>
        <span style="font-size:13px;">直接部署本库改好的 <code class="inline">sc233hgs_default_default.json</code>（已修好线性增益、锁死 <code class="inline">≤3ms</code> 曝光上限、关闭 <code class="inline">TNR/LSC/HDR</code>），花 5 分钟跑 Python 脚本核对一眼暗场黑电平即可收工！</span>
      </div>
      <div style="padding:12px 14px;border-radius:10px;border-left:4px solid var(--danger);background:var(--danger-dim);">
        <strong>🔴 Level 3 · 坚决不碰的无底洞（保护光度线性度）：</strong><br/>
        <span style="font-size:13px;">① 绝不外挂多余的相机侧 <code class="inline">BMI270</code>；② 绝不开启片上 <code class="inline">Knee Point HDR</code> 折线宽动态或 ISP 动态 <code class="inline">ADRC</code>（会毁掉直接法灰度梯度！）；③ 绝不浪费时间搭 24 色卡暗箱做消费级网红调色。</span>
      </div>
    </div>
  </div>
</div>
`;
