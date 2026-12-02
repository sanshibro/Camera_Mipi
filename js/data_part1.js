window.PORTAL_DATA = window.PORTAL_DATA || {};

/* =========================================================================
 * Module 01: Final Architecture Lock & Top-3 Compact RK3588S Recommendations + Multi-Board Overview
 * ========================================================================= */
window.PORTAL_DATA.tab1 = `
<div class="page-header">
  <div class="kicker">Module 01 · SC233HGS Final Lock &amp; Top-3 Ultra-Compact RK3588S Solutions</div>
  <h2>全局定型：已知相机线序 × 最推荐 3 款小型化 <code class="inline">RK3588S / RK3588</code> 终极方案与多款总览</h2>
  <p>彻底剔除存在底层电气冲突的第三方混插方案（原 <code class="inline">CM5 + 微雪 Nano-B</code>），按<strong>装机三维体积极限、免画底板超薄度与原生千兆可靠性</strong>给出最推荐 3 款方案，并保留完整多款横向对比。</p>
</div>

<div class="grid-4">
  <div class="stat-card">
    <div class="stat-label">🥇 TOP 1 自绘微底板极限</div>
    <div class="stat-val">21.1 cm³</div>
    <div class="stat-sub">LM7/CM5 + 1:1 微底板 (46×51×9mm)</div>
  </div>
  <div class="stat-card">
    <div class="stat-label">🥈 TOP 2 免画板超薄现货</div>
    <div class="stat-val">26.9 cm³</div>
    <div class="stat-sub">Khadas Edge2 (82×57.5×5.7mm 刀片机)</div>
  </div>
  <div class="stat-card">
    <div class="stat-label">🥉 TOP 3 原生RJ45现货王</div>
    <div class="stat-val">95.2 cm³</div>
    <div class="stat-sub">鲁班猫 4-V1 (85×56×20) / ROCK 5C</div>
  </div>
  <div class="stat-card">
    <div class="stat-label">ISP30 与硬同步就绪度</div>
    <div class="stat-val">100% 现成</div>
    <div class="stat-sub">全系直通本库预置 JSON + TRG/STRB</div>
  </div>
</div>

<div class="alert alert-danger" style="margin-bottom:18px;font-size:13.5px;line-height:1.65;">
  <strong>🚫 正式排除定论（完整原理图证据见 <a href="compare.html#sec-top3" target="_blank" style="color:var(--primary);font-weight:800;">对比专页置顶模块 ↗</a>）：原 <code class="inline">NO.1 (Radxa CM5 + 微雪 CM4-NANO-B / CM5-NANO-B)</code> 已 100% 排除！</strong><br/>
  经核查 <a href="docs/datasheets/Waveshare_CM4_NANO_B_Schematic.pdf" target="_blank" style="color:var(--primary);">CM4-NANO-B</a>、<a href="docs/datasheets/Waveshare_CM5_NANO_B_Schematic.pdf" target="_blank" style="color:var(--primary);">CM5-NANO-B</a> 与 <a href="docs/datasheets/Radxa_CM5_V2.21_Schematic.pdf" target="_blank" style="color:var(--primary);">Radxa CM5 V2.21</a> 官方原理图：微雪两代底板均将 <code class="inline">5.0V</code> 硬灌进瑞莎 CM5 要求 <code class="inline">4.0V</code> 的 <code class="inline">VCC_SYSIN</code>，且 <code class="inline">CM4-NANO-B</code> 为 15Pin 2-Lane + 3.3V 上拉倒灌、<code class="inline">CM5-NANO-B</code> 的 USB3 与瑞莎 <code class="inline">CAM0</code> 引脚撞车！但<strong>瑞莎 <code class="inline">Radxa CM5 (55×40mm)</code> 核心板本身极其优秀</strong>，配嘉立创 6 层自绘微底板直接跃升为下方 <strong>🥇 TOP 1</strong>！
</div>

<div class="card">
  <h3>一、【核心选型表】最推荐 3 款小型化方案 + 多款备选主控速览表（按三维体积排序）</h3>
  <p style="font-size:13.5px;margin-top:0;">查看 <strong>最推荐 3 款 16 项深度对比表 + 6 款 24 项全外设矩阵</strong>，请点击左侧【<strong>02 主控选型对比表</strong>】或打开 <a href="compare.html#sec-top3" target="_blank" style="color:var(--primary);font-weight:700;">compare.html 独立对比专页 ↗</a>：</p>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>推荐顺位</th>
          <th>候选型号与架构形态</th>
          <th>装机长×宽×高 &amp; 三维体积</th>
          <th>存储 (eMMC / 固态录包)</th>
          <th>千兆雷达网口 &amp; 已知线序接相机方式</th>
          <th>16G 整套到手价</th>
          <th>一句话选型拍板准则</th>
        </tr>
      </thead>
      <tbody>
        <tr style="background:rgba(56,189,248,0.09);">
          <td><strong>🥇 TOP 1</strong><br/><span class="badge">自绘体积王</span></td>
          <td><strong>ArmSoM-LM7 (45×50) 或 Radxa CM5 (55×40) + 1:1 零外扩微底板</strong></td>
          <td><strong style="color:var(--primary);font-size:15px;">46 × 51 × 9 mm</strong><br/><code class="inline">21.1 cm³</code> (<strong>体积省 79%!</strong> · ~28g)</td>
          <td>核心板焊死 64/128G eMMC<br/><span style="color:var(--text-muted);font-size:12px;">(LM7背面可选画 2230 NVMe)</span></td>
          <td><strong>原生千兆 (<code class="inline">1.8mm</code>薄变+<code class="inline">GH1.25</code>)</strong><br/><strong style="color:var(--primary);">底板直焊相机母座+分压，零转接板！</strong></td>
          <td><strong>¥520 ~ ¥680</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(嘉立创6层打样¥0)</span></td>
          <td><strong>真正比 ROCK 5C 面积小一半、体积小 4/5 的终极形态！</strong>连电池降压与相机座一板搞定。</td>
        </tr>
        <tr style="background:rgba(52,211,153,0.08);">
          <td><strong>🥈 TOP 2</strong><br/><span class="badge badge-ok">免画板最薄</span></td>
          <td><strong>Khadas Edge2 (Pro 16G+64G / 8G+32G)</strong><br/><span style="font-size:12px;color:var(--text-muted);">市售唯一超薄高密一体单板 SBC</span></td>
          <td><strong style="color:var(--success);font-size:15px;">82.0 × 57.5 × 5.7 mm</strong><br/><code class="inline">26.9 cm³</code> (<strong>体积省 73%!</strong> · ~27g)</td>
          <td>主板 BGA 焊死 32/64G eMMC<br/><span style="color:var(--text-muted);font-size:12px;">+ SPI Flash (无NVMe槽)</span></td>
          <td>无立式RJ45 (走<strong>USB3.1转千兆模块</strong>)<br/>3×4L <code class="inline">30P FPC</code> + Wi-Fi 6E (<code class="inline">AP6275P</code>)</td>
          <td><strong>¥1,499 ~ ¥1,899</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(8G版 ¥1,199)</span></td>
          <td><strong>坚决不画主控底板且限厚 &lt;10mm 的唯一现货单板！</strong>仅需打一块 30P FPC 相机微转接片。</td>
        </tr>
        <tr style="background:rgba(251,191,36,0.08);">
          <td><strong>🥉 TOP 3A</strong><br/><span class="badge badge-warn">原生RJ45全能</span></td>
          <td><strong>野火 鲁班猫 4-V1 (LubanCat-4 V1)</strong><br/><span style="font-size:12px;color:var(--text-muted);">原厂工业单板 (带RJ45全球最短!)</span></td>
          <td><strong>85.0 × 56.0 × 20 mm</strong><br/><code class="inline">95.2 cm³</code> (~50g · 比5C短1mm)</td>
          <td><strong>主板焊死 64/128G eMMC</strong> +<br/><strong style="color:var(--success);">背面 MiniPCIe (mSATA固态/4G)!</strong></td>
          <td><strong>原生千兆 RJ45</strong> + <strong>2×CAN + 实焊RTC</strong><br/>3×松下30P锁扣BTB (打微转接片)</td>
          <td><strong>¥639 ~ ¥729</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(自带焊死eMMC)</span></td>
          <td><strong>放得下身份证大小时的工业可靠性冠军！</strong>焊死eMMC+mSATA录包+双CAN全齐。</td>
        </tr>
        <tr>
          <td><strong>🥉 TOP 3B</strong><br/><span class="badge">22P零制板</span></td>
          <td><strong>瑞莎 Radxa ROCK 5C</strong><br/><span style="font-size:12px;color:var(--text-muted);">原厂紧凑单板 SBC (TOP 3 姊妹款)</span></td>
          <td><strong>86.0 × 56.0 × 21 mm</strong><br/><code class="inline">101.1 cm³</code> (~48g)</td>
          <td>板底扣式 64G eMMC<br/><span style="color:var(--text-muted);font-size:12px;">(另购扣紧 · 无固态槽)</span></td>
          <td><strong>原生千兆 RJ45 + Wi-Fi 6</strong><br/>买 22P 相机配 <code class="inline">¥20 AC020</code> 零制板直插</td>
          <td><strong>¥565 ~ ¥615</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(含eMMC+AC020线)</span></td>
          <td><strong>搭配德创信 22Pin 相机时 100% 连小转接片都免画的省心王！</strong></td>
        </tr>
        <tr>
          <td><strong>5️⃣ 备选四</strong><br/><span class="badge">原生NVMe</span></td>
          <td><strong>香橙派 OrangePi 5 Pro</strong><br/><span style="font-size:12px;color:var(--text-muted);">原厂单板 SBC (LPDDR5)</span></td>
          <td><strong>89.0 × 56.0 × 20 mm</strong><br/><code class="inline">99.7 cm³</code> (~62g)</td>
          <td>扣式 eMMC 座 +<br/><strong style="color:var(--primary);">背面原生 M.2 2280 NVMe!</strong></td>
          <td>原生千兆 RJ45 + Wi-Fi 5/BT5<br/>2×4L CSI (按香橙派线序打转接片)</td>
          <td><strong>¥650 ~ ¥750</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(不含SSD盘体)</span></td>
          <td>需要单板直接插 M.2 2280 NVMe 固态录包时的紧凑备选。</td>
        </tr>
        <tr>
          <td><strong>6️⃣ 备选五</strong><br/><span class="badge">原厂三网口</span></td>
          <td><strong>香橙派 OrangePi CM5 + 官方 90×66 底板</strong><br/><span style="font-size:12px;color:var(--text-muted);">核心板(55×40) + 原厂标准底板</span></td>
          <td><strong>90.0 × 66.0 × 20 mm</strong><br/><code class="inline">118.8 cm³</code> (~68g)</td>
          <td>焊死 64G eMMC +<br/><strong style="color:var(--primary);">底板自带 M.2 NVMe 插槽!</strong></td>
          <td><strong style="color:var(--success);">1×千兆 + 2×2.5G 三网口!</strong><br/><span style="color:var(--warn);">⚠️ 4×2-Lane CSI + 12P FPC</span></td>
          <td><strong>¥650 ~ ¥769</strong></td>
          <td>前期用三网口+NVMe调算法，二期拔下 55×40 核心板自绘微底板。</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="grid-2">
  <div class="card">
    <h3>二、已锁定的相机端标准件：思特威 <code class="inline">SC233HGS</code>（主力：德创信 <code class="inline">DECXIN-3535V1</code> 或已知线序同轴圆头）</h3>
    <div class="table-wrap" style="margin:0;">
      <table>
        <tbody>
          <tr><td style="width:130px;"><strong>传感器与快门</strong></td><td>思特威 <code class="inline">SmartSens SC233HGS</code> · <code class="inline">1/2.6"</code> BSI 全局快门 · <code class="inline">3.0μm</code> · 灵敏度 <code class="inline">8004 mV/lux·s</code></td></tr>
          <tr><td><strong>模组物理尺寸</strong></td><td>德创信方板 <strong><code class="inline">25 × 24 mm</code></strong>（板载 LDO + 晶振）；或视元/合众恒跃 <code class="inline">Ø14~18mm</code> 极细同轴圆头</td></tr>
          <tr><td><strong>底部图像接口</strong></td><td>德创信为 <code class="inline">0.5mm 22Pin 4-Lane</code>（地址 <code class="inline">0x30</code>）；已知线序圆头可直焊在 TOP 1 微底板或做指甲盖转接片</td></tr>
          <tr><td><strong>顶部硬同步座</strong></td><td>独立 <code class="inline">1.25mm 4Pin 卧贴座</code>：<strong><code class="inline">1:TRG</code> (1.8V触发入) · <code class="inline">2:VSYNC</code> · <code class="inline">3:STRB</code> (曝光中点出) · <code class="inline">4:GND</code></strong></td></tr>
          <tr><td><strong>ISP30 调优文件</strong></td><td>已备妥 <a href="rk_official_ref/sc233hgs_default_default.json" target="_blank" style="color:var(--primary);font-weight:700;">sc233hgs_default_default.json (755KB) ↗</a>，上述全部 RK3588S 主控 100% 通用！</td></tr>
          <tr><td><strong>淘宝现货直达</strong></td><td><a href="https://item.taobao.com/item.htm?id=1068630474712" target="_blank" style="color:var(--primary);font-weight:700;">🛒 打开德创信 DECXIN-3535V1 淘宝商品页 (¥262~¥302) ↗</a></td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="card">
    <h3>三、德创信 <code class="inline">DECXIN-3535V1</code> 实测 CAD 尺寸图与 22Pin 线序原图</h3>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:center;">
      <a href="docs/images/decxin_3535v1_sc233hgs_cad.jpg" target="_blank" style="display:block;text-decoration:none;">
        <img src="docs/images/decxin_3535v1_sc233hgs_cad.jpg" alt="DECXIN-3535V1 CAD" style="width:100%;border-radius:10px;border:1px solid var(--border);" />
        <div style="font-size:12px;color:var(--primary);text-align:center;margin-top:6px;">🔍 点击放大 CAD 尺寸与顶部 4Pin 同步图</div>
      </a>
      <a href="docs/images/decxin_sc233hgs_22p_pinout.jpg" target="_blank" style="display:block;text-decoration:none;">
        <img src="docs/images/decxin_sc233hgs_22p_pinout.jpg" alt="DECXIN 22Pin Pinout" style="width:100%;border-radius:10px;border:1px solid var(--border);" />
        <div style="font-size:12px;color:var(--primary);text-align:center;margin-top:6px;">🔍 点击放大底部 22Pin-4L 完整引脚定义</div>
      </a>
    </div>
  </div>
</div>
`;

/* =========================================================================
 * Module 02: Top-3 Compact Recommendations + 6-Board 24-Item Matrix & Taobao/Docs Table
 * ========================================================================= */
window.PORTAL_DATA.somCatalog = [
  {
    cat: "ultra som",
    rank: "🥇 推荐 TOP 1 · 面积/体积双料极限王 (省79%!)",
    vendor: "ArmSoM / 瑞莎 Radxa",
    model: "ArmSoM-LM7 (45×50) 或 Radxa CM5 (55×40) + 自绘 1:1 零外扩微底板",
    soc: "满血 RK3588 (LM7) / RK3588S2 (CM5) · 8/16/32GB + BGA 焊死 64/128GB eMMC",
    somSize: "45 × 50 × 4.5 mm (LM7 LGA) / 55 × 40 mm (CM5 BTB)",
    baseSize: "装机 46 × 51 × 9 mm (21.1 cm³ · 仅 ~28g!)",
    conn: "顶面贴核心板 · 背面直焊已知线序相机座 + 10k/15k硬同步分压 + 1.8mm超薄千兆网变(CM5自带RTL8211FS PHY!) + GH1.25航插 + 12~26V电池降压",
    res: "彻底省掉独立相机转接板与 14mm 立式 RJ45！真正比 ROCK 5C 面积小 52%、三维体积小 79%！",
    price: "¥520 ~ ¥680 (嘉立创6层打样¥0)",
    tbLinks: [
      { label: "🛒 Radxa CM5 核心板淘宝页", url: "https://www.taobao.com/list/item/aERULzhYb1g1ay9tZjRRY00vSnhmQT09.htm" },
      { label: "🛒 淘宝搜 ArmSoM LM7 核心板", url: "https://s.taobao.com/search?q=ArmSoM+LM7+RK3588" }
    ],
    docLinks: [
      { label: "📄 本地已存：Radxa CM5 V2.21 原理图PDF", url: "docs/datasheets/Radxa_CM5_V2.21_Schematic.pdf" },
      { label: "📄 本地已存：Radxa CM5 IO 官方底板原理图", url: "docs/datasheets/Radxa_CM5_IO_V2.2_Schematic.pdf" },
      { label: "📘 ArmSoM-LM7 (45×50) 规格与DXF", url: "https://docs.armsom.org/zh/armsom-lm7" }
    ],
    note: "可先买一块官方 IO 底板当天调通软件，同步花 5~7 天嘉立创免费打样 6 层微底板（注意 CM5 吃 4.0V、LM7 吃 5.0V）。"
  },
  {
    cat: "ultra ready sbc",
    rank: "🥈 推荐 TOP 2 · 免画底板现货超薄刀片王 (省73%!)",
    vendor: "Khadas",
    model: "Khadas Edge2 (Pro 16G+64G / Basic 8G+32G 超薄一体单板)",
    soc: "RK3588S2 · 8/16GB 6400MHz LPDDR4X + BGA 焊死 32/64GB eMMC",
    somSize: "高密 HDI 一体刀片单板 (无独立核心板)",
    baseSize: "装机 82.0 × 57.5 × 5.7 mm (26.9 cm³ · 仅 ~27g!)",
    conn: "砍掉14mm立式RJ45压至5.7mm极薄 · 3×4-Lane MIPI CSI(30P 0.5mm FPC) · 顶级AP6275P Wi-Fi 6E · USB3.1 Gen1 · 2×30P FPC IO + RTC + PWM风扇座",
    res: "市售唯一免画主控底板且三维体积比 ROCK 5C 小 73% 的成品单板！千兆雷达走 USB3.1 转 RTL8153B 微模块接入。",
    price: "¥1,499 ~ ¥1,899 (8G版 ¥1,199)",
    tbLinks: [
      { label: "🛒 淘宝搜 Khadas Edge2 RK3588S", url: "https://s.taobao.com/search?q=Khadas+Edge2+RK3588S" }
    ],
    docLinks: [
      { label: "📘 Khadas Edge2 官方原理图与 2D DXF", url: "https://docs.khadas.com/products/sbc/edge2/hardware/start" }
    ],
    note: "适合坚决不画 RK 主控底板、预算充足且安装舱厚度 <10mm 的夹层空间；相机与硬同步通过一块 30P FPC 微转接片引出。"
  },
  {
    cat: "ready nvme sbc",
    rank: "🥉 推荐 TOP 3A · 原生RJ45现货最短工业王",
    vendor: "野火 EmbedFire",
    model: "鲁班猫 4-V1 (LubanCat-4 V1, 丝印 EBF410116V1R0)",
    soc: "RK3588S · 8/16GB LPDDR4X + 主板焊死 64/128GB eMMC!",
    somSize: "一体式工业单板机 (焊死BGA eMMC抗强振)",
    baseSize: "装机 85.0 × 56.0 × 20 mm (95.2 cm³ · 比 ROCK 5C 短 1mm!)",
    conn: "原生千兆RJ45 · 3×松下30P锁扣BTB相机座(CAM0满血4L) · 背面MiniPCIe(mSATA固态/4G) · 2×原生CAN · 实焊HYM8563S RTC",
    res: "保留原生立式 RJ45 的全球最小现货尺寸！焊死 eMMC + mSATA 高速录包 + 双 CAN 接飞控全齐，配嘉立创 ¥0 指甲盖相机转接片！",
    price: "¥639 ~ ¥729 (含16G+焊死64G eMMC)",
    tbLinks: [
      { label: "🛒 淘宝搜 野火 鲁班猫4 V1", url: "https://s.taobao.com/search?q=%E9%87%8E%E7%81%AB+%E9%B2%81%E7%8F%AD%E7%8C%AB4+V1" }
    ],
    docLinks: [
      { label: "📄 本地已存：鲁班猫 4 / 4-V1 硬件规格书PDF", url: "docs/datasheets/EmbedFire_LubanCat4_Hardware_Spec_V1.2.1.pdf" },
      { label: "📄 本库现成：鲁班猫 4 CAM0 专用 DTS", url: "rk_official_ref/lubancat4_cam0_sc233hgs_overlay.dts" }
    ],
    note: "放得下身份证大小 (85×56×20mm) 且需要原生 RJ45 直插雷达、强振录包与双 CAN 时的性价比与可靠性首选！"
  },
  {
    cat: "ready sbc",
    rank: "🥉 推荐 TOP 3B · 22Pin 相机 100% 零制板王",
    vendor: "瑞莎 Radxa",
    model: "ROCK 5C (+ 扣式64G eMMC + 官方AC020排线)",
    soc: "RK3588S2 · 8/16/32GB LPDDR4X + 扣式 eMMC",
    somSize: "一体式单板机 (无独立核心板)",
    baseSize: "装机 86.0 × 56.0 × 21 mm (101.1 cm³ · ~48g)",
    conn: "1×千兆RJ45 · 1×31P 4L CSI(配AC020转22P) · 原生1.8V I2C3/RST · 板载Wi-Fi 6 · 4×USB-A",
    res: "搭配德创信 22Pin 相机时连小转接片都不用画！官方 AC020 排线(¥20)直插即用，本库现成提供专属 DTS！",
    price: "¥565 ~ ¥615 (含16G+eMMC+排线)",
    tbLinks: [
      { label: "🛒 淘宝搜 瑞莎 ROCK 5C 主板", url: "https://s.taobao.com/search?q=%E7%91%9E%E8%8E%8E+ROCK+5C" },
      { label: "🛒 淘宝搜 瑞莎 AC020 31P转22P排线", url: "https://s.taobao.com/search?q=Radxa+AC020" }
    ],
    docLinks: [
      { label: "📄 本地已存：ROCK 5C V1.1 完整原理图PDF", url: "docs/datasheets/Radxa_ROCK_5C_Schematic_V1.1.pdf" },
      { label: "📄 本库现成：ROCK 5C 专用设备树 DTS", url: "rk_official_ref/radxa_rock5c_sc233hgs_overlay.dts" }
    ],
    note: "注意原理图 P18 显示 RTC 芯片 U17 默认空贴，且务必另购扣式 eMMC 模块防振动掉盘。"
  },
  {
    cat: "ready nvme sbc",
    rank: "5️⃣ 备选四 · 原生 M.2 2280 NVMe 紧凑单板",
    vendor: "香橙派 OrangePi",
    model: "OrangePi 5 Pro (LPDDR5 + 原生 M.2 NVMe)",
    soc: "RK3588S · 8/16GB LPDDR5 + eMMC座 + NVMe",
    somSize: "一体式单板机 (无独立核心板)",
    baseSize: "装机 89.0 × 56.0 × 20 mm (99.7 cm³ · ~62g)",
    conn: "1×千兆RJ45 · 2×4L MIPI CSI · 背面 M.2 2280 NVMe SSD · Wi-Fi 5 · 40P GPIO",
    res: "仅比 ROCK 5C 长 3mm 却塞入完整 M.2 NVMe 固态槽，录几百 GB 未压缩原始点云+图像包利器！",
    price: "¥650 ~ ¥750 (16G+eMMC，SSD另配)",
    tbLinks: [
      { label: "🛒 淘宝搜 香橙派 OrangePi 5 Pro", url: "https://s.taobao.com/search?q=OrangePi+5+Pro+RK3588S" }
    ],
    docLinks: [
      { label: "📘 OrangePi 5 Pro 官网手册/原理图", url: "http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-5-Pro.html" }
    ],
    note: "需要单板一体 + M.2 2280 NVMe 大容量高速录包时的紧凑选择；CSI 按香橙派原理图做转接片。"
  },
  {
    cat: "ready nvme som",
    rank: "6️⃣ 备选五 · 原厂核心板+NVMe+三网口套装",
    vendor: "香橙派 OrangePi",
    model: "OrangePi CM5 (55×40) + 原厂配套微底板 (90×66)",
    soc: "RK3588S · 8/16GB + 核心板焊死 64GB eMMC",
    somSize: "55 × 40 mm (核心板可拔下复用!)",
    baseSize: "装机 90.0 × 66.0 × 20 mm (118.8 cm³ · ~68g)",
    conn: "3×100P BTB · 1×千兆 + 2×2.5G 三网口! · 4×2L MIPI CSI · M.2 NVMe · 12P FPC GPIO",
    res: "三有线网口（雷达直连+电脑2.5G直连免交换机）+ NVMe！⚠️注意90×66标准底板无板载Wi-Fi且每口CSI仅2-Lane。",
    price: "¥650 ~ ¥769 (16G核心板+原厂底板)",
    tbLinks: [
      { label: "🛒 香橙派 CM5 套件淘宝页", url: "https://goods.taobao.com/t/yongmao_3325/746c92ed80909f43a1b4ffb754ce08bf.html" },
      { label: "🛒 全网搜 OrangePi CM5 现货", url: "https://s.taobao.com/search?q=OrangePi+CM5+RK3588S" }
    ],
    docLinks: [
      { label: "📘 OrangePi CM5 官方原理图与镜像", url: "http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-CM5.html" }
    ],
    note: "前期直接用 90×66mm 原厂底板调算法+NVMe录包，二期缩体拔下 55×40mm 核心板换自绘底板！"
  }
];

window.PORTAL_DATA.tab2 = `
<div class="page-header">
  <div class="kicker">Module 02 · Top-3 Compact RK3588S Solutions (Known Pinout) + 6-Board 24-Item Peripheral Matrix</div>
  <h2>主控小型化终极决选：置顶「最推荐 3 款小型化方案」+ 下方 6 款 24 项全外设矩阵</h2>
  <p>在<strong>已知相机线序</strong>且<strong>正式排除 <code class="inline">CM5 + 微雪 Nano-B</code> 混插</strong>的前提下，解答「比瑞莎 <code class="inline">ROCK 5C (86×56×21mm)</code> 更小型化的 RK3588S 方案到底有哪些」，并完整保留下方多款全资源对比总表。</p>
</div>

<div class="card" style="border-top:4px solid var(--primary);">
  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
    <h3 style="margin:0;">🏆 置顶表零：最推荐的 3 款小型化 <code class="inline">RK3588S / RK3588</code> 终极方案（替代原顶置内容）</h3>
    <a class="btn-link" href="compare.html#sec-top3" target="_blank">🔍 打开独立对比专页查看 16 项深度对比大表 ↗</a>
  </div>
  <div class="alert alert-danger" style="margin-bottom:14px;font-size:13px;line-height:1.65;">
    <strong>🚫 原 <code class="inline">NO.1 (Radxa CM5 + 微雪 CM4/CM5-NANO-B)</code> 已 100% 排除：</strong> 实查 <a href="docs/datasheets/Waveshare_CM4_NANO_B_Schematic.pdf" target="_blank" style="color:var(--primary);">CM4-NANO-B</a> 与 <a href="docs/datasheets/Waveshare_CM5_NANO_B_Schematic.pdf" target="_blank" style="color:var(--primary);">CM5-NANO-B</a> 原理图，两块底板均把 <code class="inline">5.0V</code> 硬灌入瑞莎 CM5 的 <code class="inline">4.0V VCC_SYSIN</code>，且存在 15P 2-Lane / 3.3V 上拉倒灌 / USB3 与 CAM0 撞针硬伤。<strong>要做到比 <code class="inline">ROCK 5C (101.1 cm³)</code> 更小，全行业唯二真解是 TOP 1（省 79% 体积）与 TOP 2（省 73% 体积）</strong>：
  </div>
  <div class="table-wrap" style="margin-bottom:0;">
    <table>
      <thead>
        <tr>
          <th style="min-width:135px;">核心决策维度</th>
          <th style="border-top:3px solid var(--primary);">🥇 TOP 1：ArmSoM-LM7 或 Radxa CM5 + 1:1 零外扩微底板</th>
          <th style="border-top:3px solid var(--success);">🥈 TOP 2：Khadas Edge2 超薄刀片一体单板 (现货免画底板)</th>
          <th style="border-top:3px solid var(--warn);">🥉 TOP 3：野火 鲁班猫 4-V1 (姊妹款：瑞莎 ROCK 5C)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>三维尺寸 &amp; 体积对比</strong></td>
          <td><strong style="color:var(--primary);"><code class="inline">46×51×9 mm</code> (<code class="inline">21.1 cm³</code> · ~28g)</strong><br/>🔥 面积省 <strong>52%</strong> · 体积省 <strong>79%</strong>！</td>
          <td><strong style="color:var(--success);"><code class="inline">82.0×57.5×5.7 mm</code> (<code class="inline">26.9 cm³</code> · ~27g)</strong><br/>🔥 厚度仅 1/4 · 体积省 <strong>73%</strong>！</td>
          <td><code class="inline">85.0×56.0×20 mm</code> (<code class="inline">95.2 cm³</code> · 比5C短1mm)<br/>原生立式 RJ45 成品单板物理极限</td>
        </tr>
        <tr>
          <td><strong>已知线序接相机方式</strong></td>
          <td>⭐ <strong>最干净！底板直接焊同款相机母座 + 10k/15k 分压电阻，彻底省掉独立相机转接板！</strong></td>
          <td>3×4-Lane <code class="inline">30Pin 0.5mm FPC</code> (原生 1.8V IO)，仅打一块指甲盖 <code class="inline">30P FPC</code> 转接片</td>
          <td>鲁班猫打 <code class="inline">AXE530127D</code> 防振转接片；买 22P 相机选 <code class="inline">ROCK 5C + AC020(¥20)</code> 零制板</td>
        </tr>
        <tr>
          <td><strong>千兆雷达网口 &amp; 存储</strong></td>
          <td>✅ <strong>原生 RGMII 真千兆</strong> (<code class="inline">1.8mm</code>薄变+<code class="inline">GH1.25</code>；CM5含PHY) + <strong>焊死 64/128G eMMC</strong></td>
          <td>⚠️ 砍掉立式 RJ45 换 5.7mm 超薄，走 <strong>USB3.1 → RTL8153B 千兆模块</strong> + <strong>焊死 32/64G eMMC</strong></td>
          <td>✅ <strong>原生千兆 RJ45</strong> + <strong>鲁班猫焊死 64/128G eMMC + 背面 mSATA SSD (5Gbps) 录包！</strong></td>
        </tr>
        <tr>
          <td><strong>飞控接口 &amp; 16G总价</strong></td>
          <td><strong>10×UART + 3×CAN-FD + 12~26V 电池直入</strong> · <strong>¥520 ~ ¥680</strong> (嘉立创6层免费打样)</td>
          <td><strong>AP6275P Wi-Fi 6E</strong> + 2×30P FPC IO + RTC + 风扇座 · <strong>¥1,499 ~ ¥1,899</strong> (8G版¥1,199)</td>
          <td>鲁班猫 <strong>2×CAN + 实焊RTC + 独立串口 (¥639~¥729)</strong>；ROCK 5C <strong>板载Wi-Fi6 (¥565~¥615)</strong></td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="card">
  <h3>表一：多款小尺寸 <code class="inline">RK3588S / RK3588</code> 主控 <strong>24 项全维度外设与资源</strong>并排对比总表（6 款全可用阵营）</h3>
  <p style="font-size:13px;color:var(--text-muted);margin-top:0;">完整保留多款横向全外设盘点（按三维体积从小到大排序，已剔除不兼容混插），点击分类标签可快速聚焦：</p>
  <div class="filter-bar" id="rkMatrixFilterBar">
    <button class="pill-btn active" onclick="filterRkMatrix('all', this)">显示全部 24 项硬核指标</button>
    <button class="pill-btn" onclick="filterRkMatrix('dim', this)">📏 尺寸/体积/重量/演进 (4项)</button>
    <button class="pill-btn" onclick="filterRkMatrix('core', this)">🧠 算力/编解码/内存/NVMe (6项)</button>
    <button class="pill-btn" onclick="filterRkMatrix('media', this)">📷 相机CSI/显示/网口/Wi-Fi (5项)</button>
    <button class="pill-btn" onclick="filterRkMatrix('io', this)">🔌 USB/飞控UART/CAN/PWM/RTC (6项)</button>
    <button class="pill-btn" onclick="filterRkMatrix('verdict', this)">⚠️ 价格与外设短板排雷 (3项)</button>
  </div>
  <div class="table-wrap">
    <table id="rkFullMatrixTable">
      <thead>
        <tr>
          <th style="min-width:142px;">外设 / 资源维度</th>
          <th style="min-width:195px;border-top:3px solid var(--primary);">🥇 1. LM7 或 Radxa CM5<br/>+ 1:1 零外扩微底板</th>
          <th style="min-width:195px;border-top:3px solid var(--success);">🥈 2. Khadas Edge2<br/>(5.7mm 超薄刀片单板)</th>
          <th style="min-width:195px;border-top:3px solid var(--warn);">🥉 3A. 野火 鲁班猫 4-V1<br/>(工业全能现货单板)</th>
          <th style="min-width:195px;border-top:3px solid var(--warn);">🥉 3B. 瑞莎 ROCK 5C<br/>(22P零制板单板)</th>
          <th style="min-width:195px;border-top:3px solid var(--accent);">5️⃣ 4. 香橙派<br/>OrangePi 5 Pro</th>
          <th style="min-width:195px;border-top:3px solid var(--primary);">6️⃣ 5. 香橙派 CM5<br/>+ 90×66 标准底板</th>
        </tr>
      </thead>
      <tbody>
        <tr data-mcat="dim">
          <td><strong>1. 架构与核心定位</strong></td>
          <td><span class="badge">自绘最小极限</span><br/>核心板 + <strong>零外扩微底板</strong></td>
          <td><span class="badge badge-ok">免画板最小体积</span><br/><strong>超薄高密刀片单板</strong></td>
          <td><span class="badge badge-warn">焊死eMMC+mSATA</span><br/><strong>工业一体单板机</strong></td>
          <td><span class="badge">22P免转接性价比</span><br/><strong>紧凑一体单板机</strong></td>
          <td><span class="badge">原生2280固态</span><br/><strong>一体式单板机</strong></td>
          <td><span class="badge">三网口+NVMe套</span><br/>核心板 + <strong>原厂底板</strong></td>
        </tr>
        <tr data-mcat="dim" style="background:rgba(56,189,248,0.06);">
          <td><strong>2. 装机长×宽×高</strong></td>
          <td><strong style="color:var(--primary);font-size:14.5px;">46 × 51 × 9 mm</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(或 CM5 版 55×42×10mm)</span></td>
          <td><strong style="color:var(--success);font-size:14.5px;">82.0 × 57.5 × 5.7 mm</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(无立式RJ45压至5.7mm!)</span></td>
          <td><strong>85.0 × 56.0 × 20 mm</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(带原生RJ45全球最短)</span></td>
          <td><strong>86.0 × 56.0 × 21 mm</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(双层USB座高21mm)</span></td>
          <td><strong>89.0 × 56.0 × 20 mm</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(仅比 ROCK 5C 长 3mm)</span></td>
          <td><strong>90.0 × 66.0 × 20 mm</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(原厂成品底板最小款)</span></td>
        </tr>
        <tr data-mcat="dim">
          <td><strong>3. 面积 · 体积 · 裸重</strong></td>
          <td><strong style="color:var(--primary);">2,346 mm² · 21.1 cm³</strong><br/><strong>~28g</strong> (体积省 79%!)</td>
          <td><strong>4,715 mm² · <span style="color:var(--success);">26.9 cm³</span></strong><br/><strong>~27g</strong> (体积省 73%!)</td>
          <td>4,760 mm² · 95.2 cm³<br/>~50g</td>
          <td>4,816 mm² · 101.1 cm³<br/>~48g</td>
          <td>4,984 mm² · 99.7 cm³<br/>~62g</td>
          <td>5,940 mm² · 118.8 cm³<br/>~68g</td>
        </tr>
        <tr data-mcat="dim">
          <td><strong>4. 核心板尺寸 / 演进</strong></td>
          <td><code class="inline">45×50</code> (LM7) / <code class="inline">55×40</code> (CM5)<br/>✅ 一步到位圆筒/吊舱极限</td>
          <td>无独立核心板 (HDI焊死)<br/>✅ 本身已是 5.7mm 刀片级</td>
          <td>无独立核心板 (焊死)<br/>❌ 后期无法缩体减薄</td>
          <td>无独立核心板 (焊死)<br/>❌ 后期无法缩体减薄</td>
          <td>无独立核心板 (焊死)<br/>❌ 后期无法缩体减薄</td>
          <td><code class="inline">55 × 40 mm</code> (3×100P BTB)<br/>✅ 二期可拔下换自绘底板</td>
        </tr>

        <tr data-mcat="core">
          <td><strong>5. SoC 与 CPU 规格</strong></td>
          <td><strong>满血 RK3588</strong> (LM7) / S2<br/>4×A76(2.4G) + 4×A55(1.8G)</td>
          <td><strong>RK3588S2</strong> (8nm)<br/>4×A76(2.25/2.4G)+4×A55(1.8G)</td>
          <td><strong>RK3588S</strong> (8nm)<br/>4×A76(2.4G) + 4×A55(1.8G)</td>
          <td><strong>RK3588S2</strong> (8nm)<br/>4×A76(2.4G) + 4×A55(1.8G)</td>
          <td><strong>RK3588S</strong> (8nm)<br/>4×A76(2.4G) + 4×A55(1.8G)</td>
          <td><strong>RK3588S</strong> (8nm)<br/>4×A76(2.4G) + 4×A55(1.8G)</td>
        </tr>
        <tr data-mcat="core">
          <td><strong>6. GPU / NPU / ISP</strong></td>
          <td>Mali-G610 MP4 · <strong>6 TOPS NPU</strong><br/><strong>48MP <code class="inline">ISP30</code></strong> + 双核 RGA</td>
          <td>Mali-G610 MP4 · <strong>6 TOPS NPU</strong><br/><strong>48MP <code class="inline">ISP30</code></strong> + 双核 RGA</td>
          <td>Mali-G610 MP4 · <strong>6 TOPS NPU</strong><br/><strong>48MP <code class="inline">ISP30</code></strong> + 双核 RGA</td>
          <td>Mali-G610 MP4 · <strong>6 TOPS NPU</strong><br/><strong>48MP <code class="inline">ISP30</code></strong> + 双核 RGA</td>
          <td>Mali-G610 MP4 · <strong>6 TOPS NPU</strong><br/><strong>48MP <code class="inline">ISP30</code></strong> + 双核 RGA</td>
          <td>Mali-G610 MP4 · <strong>6 TOPS NPU</strong><br/><strong>48MP <code class="inline">ISP30</code></strong> + 双核 RGA</td>
        </tr>
        <tr data-mcat="core">
          <td><strong>7. VPU 视频硬编解码</strong></td>
          <td>8K@60 硬解 + <strong>8K@30 硬编</strong><br/>(H.265/H.264 零CPU图传)</td>
          <td>8K@60 硬解 + <strong>8K@30 硬编</strong><br/>(H.265/H.264 零CPU图传)</td>
          <td>8K@60 硬解 + <strong>8K@30 硬编</strong><br/>(H.265/H.264 零CPU图传)</td>
          <td>8K@60 硬解 + <strong>8K@30 硬编</strong><br/>(H.265/H.264 零CPU图传)</td>
          <td>8K@60 硬解 + <strong>8K@30 硬编</strong><br/>(H.265/H.264 零CPU图传)</td>
          <td>8K@60 硬解 + <strong>8K@30 硬编</strong><br/>(H.265/H.264 零CPU图传)</td>
        </tr>
        <tr data-mcat="core">
          <td><strong>8. 运行内存 (RAM)</strong></td>
          <td>64-bit <strong>LPDDR4X / LPDDR5</strong><br/>可选 8 / <strong>16 / 32GB</strong></td>
          <td>64-bit <strong style="color:var(--success);">6400MHz LPDDR4X</strong><br/>8GB (Basic) / <strong>16GB (Pro)</strong></td>
          <td>64-bit <strong>LPDDR4X</strong><br/>可选 4 / 8 / <strong>16GB</strong></td>
          <td>64-bit <strong>LPDDR4X</strong><br/>可选 4 / 8 / <strong>16 / 32GB</strong></td>
          <td>64-bit <strong style="color:var(--success);">高速 LPDDR5!</strong><br/>可选 4 / 8 / <strong>16GB</strong></td>
          <td>64-bit <strong>LPDDR4X</strong><br/>可选 8 / <strong>16GB</strong></td>
        </tr>
        <tr data-mcat="core">
          <td><strong>9. 板载存储 (eMMC/TF)</strong></td>
          <td>✅ <strong>BGA 焊死 64/128G eMMC</strong><br/>(抗强振零松脱)</td>
          <td>✅ <strong>BGA 焊死 32/64G eMMC</strong><br/>+ 板载 SPI Flash</td>
          <td>✅ <strong style="color:var(--success);">BGA 焊死 64/128G eMMC</strong><br/>+ MicroSD 卡槽</td>
          <td>⚠️ 板底 <strong>扣式 eMMC 座</strong> (另购)<br/>+ MicroSD 卡槽</td>
          <td>⚠️ 板底 <strong>扣式 eMMC 座</strong> (另购)<br/>+ MicroSD 卡槽</td>
          <td>✅ <strong>BGA 焊死 64GB eMMC</strong><br/>+ 底板 MicroSD 槽</td>
        </tr>
        <tr data-mcat="core">
          <td><strong>10. PCIe &amp; 固态录包</strong></td>
          <td>✅ LM7 含 <strong style="color:var(--primary);">PCIe 3.0 x4 (32Gbps!)</strong><br/>背面可选画 2230 NVMe</td>
          <td>⚠️ PCIe 2.1 已供 Wi-Fi 6E<br/>(无NVMe槽，靠eMMC/USB3)</td>
          <td>✅ <strong style="color:var(--success);">背面 Mini-PCIe 槽!</strong><br/>直插 <strong>mSATA SSD (5Gbps)</strong> 或 4G</td>
          <td>⚠️ 无直接固态槽<br/><span style="font-size:11.5px;color:var(--text-muted);">(仅FPC引出PCIe2.1 x1)</span></td>
          <td>✅ <strong style="color:var(--success);">背面原生 M.2 2280 槽!</strong><br/>PCIe 2.1 x1 (写~420MB/s)</td>
          <td>✅ <strong style="color:var(--success);">背面原生 M.2 2280 槽!</strong><br/>PCIe 2.1 x1 (高速录包)</td>
        </tr>

        <tr data-mcat="media">
          <td><strong>11. MIPI CSI 相机总资源</strong></td>
          <td><strong style="color:var(--primary);">高达 6 路 CSI!</strong> (LM7)<br/>(CM5 为 2×4L + 2×2L CSI)</td>
          <td><strong style="color:var(--success);">3 路 4-Lane MIPI CSI!</strong><br/>(3 × <code class="inline">30Pin 0.5mm</code> FPC)</td>
          <td><strong style="color:var(--success);">3 路独立 CSI 座!</strong> (1×4L+2×2L)<br/>(松下 <code class="inline">AXE530127D</code> 锁扣BTB)</td>
          <td><strong>1 路 4-Lane CSI</strong> (可拆2×2L)<br/>(<code class="inline">31Pin 0.3mm</code> 瑞莎座 <code class="inline">J12</code>)</td>
          <td><strong>2 路 4-Lane CSI</strong><br/>(1路CSI + 1路D/C-PHY)</td>
          <td>⚠️ <strong style="color:var(--warn);">4 路 2-Lane CSI!</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(标准底板每口仅2-Lane!)</span></td>
        </tr>
        <tr data-mcat="media" style="background:rgba(52,211,153,0.06);">
          <td><strong>12. 已知线序接 <code class="inline">SC233HGS</code></strong></td>
          <td><strong style="color:var(--primary);">⭐ 底板直焊同款母座+分压！</strong><br/>彻底省掉独立相机转接板</td>
          <td>打一块指甲盖 <code class="inline">30P FPC</code> 转已知线序微转接片 (原生1.8V IO)</td>
          <td>打一块 <code class="inline">AXE530127D</code> 转已知线序防振转接片 (<code class="inline">CAM0</code> 满血4L)</td>
          <td>22P相机配 <code class="inline">AC020(¥20)</code> 免画板；圆线异形座同样打转接片</td>
          <td>配香橙派转已知线序转接片<br/>支持 4-Lane 满血接入</td>
          <td>需转接线，且驱动需加一行<br/><code class="inline">{0x3018, 0x3A}</code> 切为 2-Lane</td>
        </tr>
        <tr data-mcat="media">
          <td><strong>13. 视频显示输出 (接屏)</strong></td>
          <td>核心板含 2×HDMI2.1 + DP1.4<br/>(超薄底板通常不焊座减厚)</td>
          <td><strong>1×HDMI 2.1 (8K)</strong> + Type-C DP1.4 + 2×DSI (最高四屏)</td>
          <td>1×Mini-HDMI 2.1 (8K)<br/>+ Type-C DP1.4 + 1×DSI</td>
          <td>1×标准 HDMI 2.1 (8K@60)<br/>+ 1×4-Lane MIPI DSI</td>
          <td><strong style="color:var(--success);">2×HDMI (8K@60 + 4K@60)</strong><br/>+ 1×MIPI DSI</td>
          <td>1×标准 HDMI 2.1 (8K@60)</td>
        </tr>
        <tr data-mcat="media">
          <td><strong>14. 千兆网口 (接激光雷达)</strong></td>
          <td><strong style="color:var(--primary);">原生 RGMII 真千兆!</strong><br/>(<code class="inline">1.8mm</code>薄变+<code class="inline">GH1.25</code>；CM5含PHY)</td>
          <td>⚠️ <strong>无板载 RJ45</strong> (为5.7mm减薄)<br/>走 <strong>USB3.1 → RTL8153B 千兆模块</strong></td>
          <td>✅ <strong>原生千兆 RJ45</strong> (RTL8211F)<br/>直插旋转激光雷达</td>
          <td>✅ <strong>原生千兆 RJ45</strong> (RTL8211F)<br/>支持加装官方 PoE HAT</td>
          <td>✅ <strong>原生千兆 RJ45</strong><br/>支持加装 PoE+ 模块</td>
          <td>✅ <strong style="color:var(--success);">1×千兆 + 2×2.5G (三网口!)</strong><br/>(YT8531C + 双 RTL8125BG)</td>
        </tr>
        <tr data-mcat="media">
          <td><strong>15. 无线 Wi-Fi / 蓝牙</strong></td>
          <td>⭕ 底板可贴 <code class="inline">AP6275S</code> Wi-Fi6<br/>或插微型 USB 网卡</td>
          <td>✅ <strong style="color:var(--success);">顶级 AP6275P (PCIe Wi-Fi 6E)!</strong><br/>2×2 MIMO + BT 5.3</td>
          <td>⚠️ 板载无 (可插 <strong>Mini-PCIe Wi-Fi/4G</strong> 或 USB 网卡)</td>
          <td>✅ <strong style="color:var(--success);">板载 Wi-Fi 6 + BT 5.4!</strong><br/>带板载天线 + IPEX 座</td>
          <td>✅ <strong style="color:var(--success);">板载 Wi-Fi 5 + BT 5.0!</strong><br/>(AP6256 · 带 IPEX 座)</td>
          <td>❌ <strong style="color:var(--danger);">90×66标准底板无 Wi-Fi!</strong><br/>(需插 USB 网卡)</td>
        </tr>

        <tr data-mcat="io">
          <td><strong>16. USB 接口全明细</strong></td>
          <td>✅ 核心板含 <strong>2×USB3 + 3×USB2</strong><br/>+ Type-C OTG (按需引航插)</td>
          <td>✅ <strong>1×USB 3.1 + 1×USB 2.0</strong><br/>+ <strong>2×Type-C</strong> (PD供电+DP数据)</td>
          <td>✅ <strong>1×USB 3.0 + 2×USB 2.0</strong><br/>+ <strong>全功能 Type-C 3.0 OTG</strong></td>
          <td>✅ <strong style="color:var(--success);">2×USB 3.0 + 2×USB 2.0 (4口!)</strong><br/>+ 1×Type-C</td>
          <td>✅ <strong>1×USB 3.0 + 1×USB 2.0</strong><br/>+ 板内2路USB2排针 + Type-C</td>
          <td>✅ <strong>1×USB 3.0 + 1×USB 2.0</strong><br/>+ 1×Type-C</td>
        </tr>
        <tr data-mcat="io">
          <td><strong>17. GPIO 扩展物理座</strong></td>
          <td>定制 <strong>GH1.25 锁扣防振航插</strong><br/>(强振绝不脱落)</td>
          <td><strong>2 × 30Pin 0.5mm FPC IO 座</strong><br/>+ 7Pin Pogo 触点 (零排针凸起)</td>
          <td>标准 <strong>40Pin 2.54mm 排针</strong><br/>+ 独立 3Pin 调试串口座</td>
          <td>标准 <strong>40Pin 2.54mm 排针</strong><br/>(调试串口占用 Pin 8/10)</td>
          <td>标准 <strong>40Pin 2.54mm 排针</strong><br/>+ 独立 3Pin 调试串口针</td>
          <td>⚠️ <strong style="color:var(--warn);">12Pin 0.5mm FPC 软排线座!</strong><br/>(无2.54mm排针)</td>
        </tr>
        <tr data-mcat="io">
          <td><strong>18. 飞控 UART / CAN / SPI / I2C</strong></td>
          <td><strong style="color:var(--primary);">10×UART · 3×原生CAN-FD!</strong><br/>底板直贴双 CAN 收发器</td>
          <td>FPC 引出 <strong>2×UART + 2×I2C</strong><br/>+ SPI + PWM + ADC</td>
          <td><strong style="color:var(--success);">5×UART + 2×原生 CAN!</strong><br/>4×I2C · 2×SPI · 2×ADC</td>
          <td><strong>5×UART (含流控) + 1×CAN</strong><br/>6×I2C · 3×SPI · 1×ADC</td>
          <td><strong>5×UART + 1×CAN</strong><br/>多路 I2C / SPI (40Pin复用)</td>
          <td>12Pin FPC 引出少量复用<br/>UART / CAN / I2C / SPI</td>
        </tr>
        <tr data-mcat="io">
          <td><strong>19. 硬件 PWM &amp; 硬同步</strong></td>
          <td><strong>16×PWM</strong> + 原生 1.8V GPIO!<br/>(分压电阻直焊底板)</td>
          <td>FPC 引出 <strong>硬件 PWM + GPIO</strong><br/>(微转接片上做 10k+15k 分压)</td>
          <td><strong>7×硬件 PWM</strong> + 中断 GPIO<br/>(转接片上做 10k+15k 分压)</td>
          <td><strong>7×硬件 PWM</strong> + 中断 GPIO<br/>(外串 10k+15k 分压进 TRG)</td>
          <td>多路硬件 PWM + 中断 GPIO<br/>(外串 10k+15k 分压进 TRG)</td>
          <td>需从 12Pin FPC 转接引出<br/>PWM 与中断 GPIO</td>
        </tr>
        <tr data-mcat="io">
          <td><strong>20. RTC电池 / 风扇座 / 传感器</strong></td>
          <td>⭕ 底板可贴 RTC 芯片+电池座<br/>+ 5V PWM 风扇座</td>
          <td>✅ <strong>2Pin RTC 座 + 4Pin PWM 风扇座!</strong><br/>+ 板载三轴加速度计</td>
          <td>✅ <strong style="color:var(--success);">实贴 HYM8563S RTC + 电池座!</strong><br/>+ PWM风扇座 + 红外</td>
          <td>⚠️ <strong>原理图P18 RTC芯片U17默认空贴!</strong><br/>✅ 2Pin 5V 风扇座</td>
          <td>✅ <strong>2Pin RTC 电池座</strong><br/>✅ 2Pin 5V 风扇座 + 音频</td>
          <td>✅ <strong>2Pin RTC 电池座</strong><br/>✅ 2Pin 5V 风扇座 + MaskRom键</td>
        </tr>
        <tr data-mcat="io">
          <td><strong>21. 供电规格 &amp; 典型功耗</strong></td>
          <td><strong style="color:var(--primary);">12V~26V (3S~6S电池直入!)</strong><br/>板载降压出 4.0V / 5.0V</td>
          <td>Type-C PD <strong>5V~20V 宽压</strong><br/>典型功耗 <strong>5W ~ 7.5W</strong></td>
          <td>Type-C / GPIO 5V@4A<br/>典型功耗 <strong>5.5W ~ 8W</strong></td>
          <td>Type-C / GPIO 5V@3A~5A<br/>典型功耗 <strong>5.5W ~ 8W</strong></td>
          <td>Type-C 5V@5A<br/>典型功耗 <strong>6W ~ 9W</strong> (含SSD)</td>
          <td>Type-C 5V@4A~5A<br/>典型功耗 <strong>6.5W ~ 9.5W</strong></td>
        </tr>

        <tr data-mcat="verdict">
          <td><strong>22. 16G 整套配齐参考价</strong></td>
          <td><strong style="color:var(--primary);">¥520 ~ ¥680</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(核心板 + 嘉立创6层免费打样)</span></td>
          <td><strong>¥1,499 ~ ¥1,899</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(8G Basic 版 ¥1,199)</span></td>
          <td><strong style="color:var(--success);">¥639 ~ ¥729</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(自带焊死 64G eMMC)</span></td>
          <td><strong style="color:var(--success);">¥565 ~ ¥615</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(16G板 + 64G扣式eMMC + AC020)</span></td>
          <td><strong>¥650 ~ ¥750</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(16G板 + 64G eMMC，NVMe另配)</span></td>
          <td><strong>¥650 ~ ¥769</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(16G+64G核心板 + 原厂底板)</span></td>
        </tr>
        <tr data-mcat="verdict" style="background:rgba(251,191,36,0.07);">
          <td><strong>23. ⚠️ 拍板前必看短板排雷</strong></td>
          <td>🚨 需花 <strong>5~7 天画一块 6 层微底板</strong>打样焊接（换来省79%体积+零转接板！）。</td>
          <td>🚨 <strong>价格偏贵(¥1.5k+)</strong>；无原生RJ45需配微型 <strong>USB3转千兆模块</strong>；IO与CSI均为30P FPC。</td>
          <td>🚨 高度 20mm、面积 85×56mm；无板载Wi-Fi（可插Mini-PCIe或USB）；CSI为松下30P BTB座。</td>
          <td>🚨 高度 21mm、面积 86×56mm；无固态槽、扣式eMMC另购、原理图P18 RTC默认空贴。</td>
          <td>🚨 长度 89mm 略大；<strong>CSI 非标准 22P 线序</strong>，需做转接片。</td>
          <td>🚨 90×66 面积最大；标准底板 <strong>无板载Wi-Fi、CSI每口仅 2-Lane、GPIO为12P FPC</strong>。</td>
        </tr>
        <tr data-mcat="verdict">
          <td><strong>24. 🛒 淘宝 &amp; 📘 资料直达</strong></td>
          <td>
            <a href="https://www.taobao.com/list/item/aERULzhYb1g1ay9tZjRRY00vSnhmQT09.htm" target="_blank" style="color:var(--primary);font-weight:700;">🛒 Radxa CM5 ↗</a> ·
            <a href="https://s.taobao.com/search?q=ArmSoM+LM7+RK3588" target="_blank" style="color:var(--primary);font-weight:700;">🛒 LM7 ↗</a><br/>
            <a href="docs/datasheets/Radxa_CM5_V2.21_Schematic.pdf" target="_blank" style="color:var(--success);font-size:12px;">📄 CM5原理图</a> ·
            <a href="docs/datasheets/Radxa_CM5_IO_V2.2_Schematic.pdf" target="_blank" style="color:var(--success);font-size:12px;">📄 IO板参考</a>
          </td>
          <td>
            <a href="https://s.taobao.com/search?q=Khadas+Edge2+RK3588S" target="_blank" style="color:var(--primary);font-weight:700;">🛒 Khadas Edge2 ↗</a><br/>
            <a href="https://docs.khadas.com/products/sbc/edge2/hardware/start" target="_blank" style="color:var(--success);font-size:12px;">📘 官方原理图与DXF</a>
          </td>
          <td>
            <a href="https://s.taobao.com/search?q=%E9%87%8E%E7%81%AB+%E9%B2%81%E7%8F%AD%E7%8C%AB4+V1" target="_blank" style="color:var(--primary);font-weight:700;">🛒 鲁班猫 4-V1 ↗</a><br/>
            <a href="docs/datasheets/EmbedFire_LubanCat4_Hardware_Spec_V1.2.1.pdf" target="_blank" style="color:var(--success);font-size:12px;">📄 硬件规格书</a> ·
            <a href="rk_official_ref/lubancat4_cam0_sc233hgs_overlay.dts" target="_blank" style="color:var(--success);font-size:12px;">📄 现成DTS</a>
          </td>
          <td>
            <a href="https://s.taobao.com/search?q=%E7%91%9E%E8%8E%8E+ROCK+5C" target="_blank" style="color:var(--primary);font-weight:700;">🛒 ROCK 5C ↗</a> ·
            <a href="https://s.taobao.com/search?q=Radxa+AC020" target="_blank" style="color:var(--primary);font-weight:700;">🛒 AC020线 ↗</a><br/>
            <a href="docs/datasheets/Radxa_ROCK_5C_Schematic_V1.1.pdf" target="_blank" style="color:var(--success);font-size:12px;">📄 5C原理图</a> ·
            <a href="rk_official_ref/radxa_rock5c_sc233hgs_overlay.dts" target="_blank" style="color:var(--success);font-size:12px;">📄 现成DTS</a>
          </td>
          <td>
            <a href="https://s.taobao.com/search?q=OrangePi+5+Pro+RK3588S" target="_blank" style="color:var(--primary);font-weight:700;">🛒 OrangePi 5 Pro ↗</a><br/>
            <a href="http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-5-Pro.html" target="_blank" style="color:var(--success);font-size:12px;">📘 官网手册与原理图</a>
          </td>
          <td>
            <a href="https://goods.taobao.com/t/yongmao_3325/746c92ed80909f43a1b4ffb754ce08bf.html" target="_blank" style="color:var(--primary);font-weight:700;">🛒 香橙派 CM5套 ↗</a><br/>
            <a href="http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-CM5.html" target="_blank" style="color:var(--success);font-size:12px;">📘 CM5底板手册与镜像</a>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="card">
  <h3>表二：6 款方案淘宝购买直达链接 &amp; 官方原理图资料总表（支持一键筛选）</h3>
  <div class="filter-bar">
    <button class="pill-btn active" onclick="filterSoms('all', this)">显示全部 6 款可用方案</button>
    <button class="pill-btn" onclick="filterSoms('ultra', this)">📏 超小体积 &lt;30 cm³ (TOP 1 &amp; TOP 2)</button>
    <button class="pill-btn" onclick="filterSoms('ready', this)">⚡ 免画主控底板现货到手即用 (5款)</button>
    <button class="pill-btn" onclick="filterSoms('nvme', this)">💾 原生带 mSATA / NVMe 固态录包 (3款)</button>
    <button class="pill-btn" onclick="filterSoms('som', this)">🧩 核心板+底板可演进架构 (2款)</button>
  </div>

  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>推荐顺位 &amp; 型号</th>
          <th>核心板 / 装机实测尺寸</th>
          <th>核心 SLAM 资源与适配简评</th>
          <th>16G全套参考价</th>
          <th>🛒 淘宝购买直达链接</th>
          <th>📘 官方原理图 / 设备树链接</th>
        </tr>
      </thead>
      <tbody id="somTableBody"></tbody>
    </table>
  </div>
</div>

<div class="card">
  <h3>表三：排雷附表——为什么正式排除微雪 Nano-B 混插与其他常见瑞芯微板卡？</h3>
  <div class="table-wrap" style="margin-bottom:0;">
    <table>
      <thead>
        <tr>
          <th>被排除方案 / 芯片</th>
          <th>表面诱人点</th>
          <th>一票否决硬伤（对照官方原理图 &amp; 旋转雷达 + FAST-LIVO2 + SC233HGS 需求）</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Radxa CM5 + 微雪 CM4-NANO-B / CM5-NANO-B (原NO.1)</strong></td>
          <td>56×41×18mm 看似现货最小</td>
          <td><strong>❌ 原厂原理图实锤 4 大硬伤：</strong> ① B2B <code class="inline">Pin77~87</code> 将 <code class="inline">5.0V</code> 硬灌进瑞莎 CM5 要求的 <code class="inline">4.0V VCC_SYSIN</code>；② <code class="inline">CM4-NANO-B</code> 仅 15Pin 2-Lane；③ <code class="inline">CM5-NANO-B</code> 的 USB3 占用 <code class="inline">Pin128~142</code> 与瑞莎 <code class="inline">CAM0</code> 直接撞针；④ 相机 I2C 上拉至 <code class="inline">3.3V</code> 倒灌 1.8V 芯片！</td>
        </tr>
        <tr>
          <td><strong>野火 / 飞凌 / 正点原子官方评估套装</strong></td>
          <td>核心板小 (50×68 ~ 52×72mm)，中文教程多</td>
          <td><strong>❌ 配套官方底板高达 <code class="inline">165×115mm ~ 180×130mm</code></strong>（比巴掌大两圈，根本装不进小型设备；仅适合买纯核心板自己画微底板时参考其开源原理图）。</td>
        </tr>
        <tr>
          <td><strong>RK3576 系列板卡</strong></td>
          <td>新款次旗舰，功耗略低</td>
          <td><strong>❌ 双重踩坑：</strong> ① 4×A72 算力比 RK3588S (4×A76) 弱约 30%~35%；② 内置 <strong><code class="inline">ISP39</code> 与 RK3588 的 <code class="inline">ISP30</code> JSON 不互通</strong>，无法直接套用本库预置调优文件。</td>
        </tr>
        <tr>
          <td><strong>RK3568 / RK3566 / RV1126B (38×38mm板)</strong></td>
          <td>淘宝很多 38×38mm 安防机芯板</td>
          <td><strong>❌ 算力与内存严重不足：</strong> 仅 A55/A7 小核 + 1~2GB 小内存 + 多为百兆网口，完全跑不动实时 <code class="inline">FAST-LIVO2</code> 三维体素地图优化。</td>
        </tr>
      </tbody>
    </table>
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
      <p><strong>全局快门硬同步瞬间：</strong> 当旋转雷达同步控制板（或 RK3588S 硬件 PWM）往德创信模组顶部 4Pin 座的 <strong>Pin 1 (<code class="inline">TRG / FSYNC</code>)</strong> 打入一个 1.8V 上升沿脉冲时，全图像素在同一微秒开始积分（同时 <strong>Pin 3 <code class="inline">STRB</code></strong> 拉高）；曝光结束瞬间，所有像素电荷同步锁入遮光存储电容，再逐行经 10-bit ADC 数字化输出。</p>
    `,
    cmd: "硬件铁律：彩色相机镜头尾部必须带粉红色镀膜的 650nm IR-Cut 滤片，否则室外阳光下红外线穿透滤色片会导致树叶和黑衣服全图发紫！"
  },
  {
    id: "p2",
    short: "② 相机线束与主控板接口",
    layer: "相机模组 ↔ RK3588S 物理连接层",
    analogy: "把纤细相机排线精准送进 RK3588S 引脚的“高速立交桥”",
    detail: `
      <p>将已知线序的 <code class="inline">SC233HGS</code> 模组接入你选定的小型化主控（<strong>TOP 1 自绘微底板</strong>直接焊同款相机座零转接；<strong>TOP 2 Khadas Edge2</strong> 或 <strong>TOP 3 鲁班猫 4-V1</strong> 通过指甲盖转接片接入；<strong>ROCK 5C</strong> 接德创信 22Pin 通过官方 <code class="inline">AC020</code> 排线直插）：主控提供干净的 <strong><code class="inline">3.3V</code></strong> 给相机板（或三路电源），同时连通 <code class="inline">1.8V I2C</code>、<code class="inline">RST GPIO</code> 与 <code class="inline">MIPI CSI</code> 差分线。</p>
    `,
    cmd: "万用表必查：上电前确认供电脚为 3.3V，SDA/SCL 上拉在 1.8V，且硬同步触发脚 TRG 已串 10kΩ+15kΩ 分压至 ≤1.98V！"
  },
  {
    id: "p3",
    short: "③ I2C 控制面 (0x30 / 0xCB61)",
    layer: "慢速寄存器配置总线 (400kHz)",
    analogy: "给传感器下发参数与开流口令的“1.8V 对讲机”",
    detail: `
      <p>传感器刚通电时躺在睡眠模式（<code class="inline">0x2100 = 0x00</code>）。RK3588S 通过对应 <code class="inline">/dev/i2c-X</code> 读写 <code class="inline">SC233HGS</code> 的 16-bit 寄存器（德创信模组 <code class="inline">SID</code> 接地，7位地址固定为 <strong><code class="inline">0x30</code></strong>）。</p>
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
      <p><code class="inline">SC233HGS</code> 把 10-bit RAW 原始像素打包成 MIPI CSI-2 长包（Data Type = <code class="inline">0x2B</code>），通过 1 对差分时钟线（<code class="inline">MCP/MCN</code>）+ 4 对差分数据线（<code class="inline">MD0~MD3</code>）单向送入 RK3588S <code class="inline">csi2_dphy0 / csi2_dcphy0</code>（4-Lane 跑 <code class="inline">270MHz DDR = 540Mbps/lane</code> 即可轻松跑满高帧率，信号余量极大）。</p>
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
      <p>后台服务 <strong><code class="inline">rkaiq_3A_server</code></strong> 自动加载本仓库为你准备好的 <code class="inline">/etc/iqfiles/sc233hgs_default_default.json</code>（5 款精选 RK3588S 主控 100% 通用！已修正正比例线性增益 <code class="inline">GainRange</code>、锁死曝光上限 <code class="inline">≤3ms</code> 并关掉 <code class="inline">TNR/LSC/HDR</code>），每帧读取硬件亮度统计并平滑回调驱动更新寄存器。</p>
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
        <li><strong>魔改 JSON 最关键的一处差异：</strong> <code class="inline">SC233HGS</code> 的总增益寄存器遵循干净的正比例线性映射：<code class="inline">Reg = 64 × Gain</code>（1.0x 对应 <code class="inline">64 (0x40)</code>，最高模拟增益 <code class="inline">15.875x</code> 对应 <code class="inline">1016</code>）。</li>
        <li>本仓库预置的 <code class="inline">sc233hgs_default_default.json</code> 已精准修正为 <code class="inline">[1, 15.875, 64, 0, 1, 64, 1016]</code>，彻底避开负数双曲线陷阱。</li>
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
        <li><strong>别把 CRA=15° 当成视场角限制：</strong> <strong>FOV</strong> 是镜头前片往外看世界的张角（137.5°~200°）；<strong>CRA</strong> 是光线从镜头尾片射向硅片微透镜的入射角。工业 M12 <code class="inline">1/2.5"</code> 鱼眼镜头后组天然准远心（CRA 约 <code class="inline">7°~13°</code>），与 <code class="inline">SC233HGS</code> 的 <code class="inline">15°</code> 完美匹配！</li>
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
        <li><strong>🚨 烧片第一红线：</strong> 顶部 4Pin 同步座的 <code class="inline">Pin 1 (TRG)</code> 直通芯片焊球，处于 <code class="inline">1.8V DOVDD</code> 域（极限耐压 <code class="inline">2.1V</code>）！若外部同步源是 <code class="inline">3.3V</code>，<strong>必须串联一颗 <code class="inline">10kΩ</code> 电阻、并在 <code class="inline">TRG</code> 到 <code class="inline">GND</code> 之间并一颗 <code class="inline">15kΩ</code> 电阻分压到 <code class="inline">1.98V</code></strong>！</li>
      </ul>
    `,
    regNote: "若直接用 RK3588S 的 1.8V GPIO/PWM 发触发脉冲，则电平天然为 1.8V，串一颗 100Ω 限流电阻即可直连！"
  },
  {
    short: "⑦ TRG 外触发 + STRB 中点 + Group Hold",
    badge: "0x3222 / 0x34f0 / 0x3800",
    analogy: "TRG 是起跑发令枪，STRB 是记录快门真实开合的秒表，Group Hold 是防止曝光改一半画面闪烁的原子锁！",
    detail: `
      <ul>
        <li><strong>硬件触发三剑客：</strong> ① 外部脉冲打入 <code class="inline">TRG (FSYNC, Pin D3)</code> 触发全图同步积分（抖动 &lt; 40ns）；② <code class="inline">STRB (LED_STROBE, Pin A7)</code> 在真实曝光期间输出高电平，主控 GPIO 双边沿中断测出 <code class="inline">t_mid = (t_rise + t_fall)/2</code>；③ <code class="inline">Group Hold (0x3800)</code> 把跨字节曝光/增益打包在帧消隐期同一瞬间生效。</li>
      </ul>
    `,
    regNote: "切记开流寄存器地址：SC233HGS 是 0x2100（写 0x01 开流，0x00 睡眠），不是老芯片的 0x0100！"
  }
];

window.PORTAL_DATA.tab3 = `
<div class="page-header">
  <div class="kicker">Module 03 · Zero-to-One Image Pipeline &amp; SC233HGS CMOS Encyclopedia</div>
  <h2>零基础必修课：7 站全链路硬件数据流探针 + <code class="inline">SC233HGS</code> 深度百科与实时时序计算器</h2>
  <p>先点一遍下方 7 个节点建立全局视野，再用交互式滑块亲手验证帧率、曝光行数与旋转运动拖影。</p>
</div>

<div class="card">
  <h3>一、交互式 7 站图像数据流探索器（从鱼眼镜头 ➔ 22Pin 接口 ➔ RK3588S ISP30 ➔ ROS2 话题）</h3>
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
        <span style="font-size:13px;">① 供电纹波干净、MIPI 连续拷机 2 小时零丢帧；② 驱动实现 <code class="inline">1200×1200</code> 偶对齐居中裁剪；③ <code class="inline">TRG</code> 触发 + <code class="inline">STRB</code> 曝光中点时间戳误差压到 <strong><code class="inline">&lt; 0.5ms</code></strong>。</span>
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
