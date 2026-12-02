window.PORTAL_DATA = window.PORTAL_DATA || {};

/* =========================================================================
 * Module 01: Final Architecture Lock & Size-First Top-5 RK3588S Overview Table
 * ========================================================================= */
window.PORTAL_DATA.tab1 = `
<div class="page-header">
  <div class="kicker">Module 01 · SC233HGS Final Lock &amp; Top-5 Ultra-Compact RK3588S Summary Table</div>
  <h2>全局定型：锁定 <code class="inline">SC233HGS</code> 模组 × 尺寸优先精选 5 款 <code class="inline">RK3588S</code> 主控总览对比表</h2>
  <p>剔除一切笨重工控评估板（160~180mm）与弱算力芯片，只保留<strong>装机体积最小、SLAM 资源全齐的 5 款王牌方案（涵盖超小核心板+微底板 与 银行卡级紧凑单板机）</strong>直接同表横评。</p>
</div>

<div class="grid-4">
  <div class="stat-card">
    <div class="stat-label">已锁定相机模组</div>
    <div class="stat-val">SC233HGS</div>
    <div class="stat-sub">德创信 3535V1 (25×24mm · 22P+4P)</div>
  </div>
  <div class="stat-card">
    <div class="stat-label">核心板自绘底板极限</div>
    <div class="stat-val">46 × 51 mm</div>
    <div class="stat-sub">LM7/CM5 + 自绘4V刀片板 (仅9mm厚)</div>
  </div>
  <div class="stat-card">
    <div class="stat-label">免画底板双王牌体积</div>
    <div class="stat-val">85 × 56 mm</div>
    <div class="stat-sub">野火鲁班猫 4-V1 (85×56) / ROCK 5C (86×56)</div>
  </div>
  <div class="stat-card">
    <div class="stat-label">ISP30 与硬同步就绪度</div>
    <div class="stat-val">100% 现成</div>
    <div class="stat-sub">5款全通本库预置 JSON + TRG/STRB</div>
  </div>
</div>

<div class="alert alert-warn" style="margin-bottom:18px;font-size:13.5px;line-height:1.65;">
  <strong>⚡ 原厂原理图实查置顶排雷（不画底板用户必看！完整逐针线序对比见 <a href="compare.html#sec-showdown3" target="_blank" style="color:var(--primary);font-weight:800;">对比专页置顶专章 ↗</a>）：</strong><br/>
  经逐页核查 <a href="docs/datasheets/Waveshare_CM4_NANO_B_Schematic.pdf" target="_blank" style="color:var(--primary);">微雪 CM4-NANO-B 原理图</a> 与 <a href="docs/datasheets/Radxa_CM5_V2.21_Schematic.pdf" target="_blank" style="color:var(--primary);">Radxa CM5 V2.21 原理图</a>：<strong>原 NO.1 (<code class="inline">Radxa CM5 + 微雪 CM4-NANO-B</code>) 绝不能免转接线直插！</strong>（微雪底板实为 <code class="inline">15Pin 1.0mm</code> 2-Lane、I2C 强上拉至 <code class="inline">3.3V</code> 倒灌 1.8V 芯片，且把 5V 直灌进 CM5 要求 4.0V 的 <code class="inline">VCC_SYSIN</code>）。<strong>如果不画 RK 核心板底板，真正的终极二选一是：<code class="inline">瑞莎 ROCK 5C (86×56mm, 配¥20 AC020线100%零制板+Wi-Fi6)</code> vs <code class="inline">野火 鲁班猫 4-V1 (85×56mm, 焊死eMMC+mSATA固态录包+双路CAN+硬件RTC，配嘉立创¥0 20×18mm纯连线转接片)</code>！</strong>
</div>

<div class="card">
  <h3>一、【核心选型表】精选 5 款 <code class="inline">RK3588S / RK3588</code> 小尺寸主控拍板速览表（含鲁班猫 4-V1 同级参照）</h3>
  <p style="font-size:13.5px;margin-top:0;">需要 <strong>NO.1 vs ROCK 5C vs 野火鲁班猫 4-V1</strong> 的 21 项重点深扒表与原厂原理图 22Pin 逐针线序表，请点击左侧【<strong>02 主控选型对比表</strong>】或打开 <a href="compare.html#sec-showdown3" target="_blank" style="color:var(--primary);font-weight:700;">compare.html 置顶对比专页 ↗</a>：</p>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>尺寸排名</th>
          <th>候选型号与架构形态</th>
          <th>装机长×宽×高 (mm) &amp; 投影面积</th>
          <th>存储 (eMMC / NVMe / mSATA)</th>
          <th>网口 &amp; 接德创信 SC233HGS 方式</th>
          <th>16G 整套到手价</th>
          <th>一句话选型拍板准则</th>
        </tr>
      </thead>
      <tbody>
        <tr style="background:rgba(248,113,113,0.06);">
          <td><strong>⚠️ NO.1</strong><br/><span class="badge badge-warn">原理图已排雷</span></td>
          <td><strong>瑞莎 Radxa CM5 + 微雪 CM4-NANO-B</strong><br/><span style="font-size:12px;color:var(--text-muted);">核心板(55×40) + 第三方树莓派微底板</span></td>
          <td><strong>56 × 41 × 18 mm</strong><br/><code class="inline">2,296 mm²</code> (<strong>1.00×</strong> · ~42g)</td>
          <td>核心板焊死 64G eMMC<br/><span style="color:var(--text-muted);font-size:12px;">(无固态硬盘槽)</span></td>
          <td>1×千兆 RJ45 (无Wi-Fi)<br/><strong style="color:var(--danger);">❌ 15P 2-Lane + 3.3V上拉 + 5V灌4V!</strong></td>
          <td><strong>¥555 ~ ¥695</strong></td>
          <td><strong>免改板严禁混搭！</strong> <code class="inline">Radxa CM5</code> 仅推荐二期单买核心板配合<strong>自绘 4.0V 底板</strong>使用。</td>
        </tr>
        <tr style="background:rgba(56,189,248,0.07);">
          <td><strong>🥈 NO.2</strong><br/><span class="badge">超薄极限王</span></td>
          <td><strong>ArmSoM-LM7 (或 CM5) + 自绘零外扩底板</strong><br/><span style="font-size:12px;color:var(--text-muted);">LGA/BTB核心板 + 定制 4V/5V 微底板</span></td>
          <td><strong style="color:var(--primary);font-size:15px;">46 × 51 × 9 mm</strong><br/><code class="inline">2,346 mm²</code> (<strong>1.02×</strong> · 仅 <strong>~28g</strong>!)</td>
          <td>核心板焊死 64G eMMC<br/><span style="color:var(--text-muted);font-size:12px;">(背面可按需画 2230 NVMe)</span></td>
          <td>1×千兆 (<code class="inline">GH1.25</code> 航插无RJ45)<br/><strong style="color:var(--primary);">底板直焊 22P+4P 分压座零飞线！</strong></td>
          <td><strong>¥480 ~ ¥650</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(嘉立创打样¥0)</span></td>
          <td><strong>圆筒内径 &lt;52mm 或限厚 &lt;10mm 终极形态！</strong>连 14mm 网口座与相机转接板全部省掉。</td>
        </tr>
        <tr style="background:rgba(52,211,153,0.08);">
          <td><strong>🥇 NO.3A</strong><br/><span class="badge badge-ok">零制板即插王</span></td>
          <td><strong>瑞莎 Radxa ROCK 5C</strong><br/><span style="font-size:12px;color:var(--text-muted);">原厂一体式单板机 SBC</span></td>
          <td><strong style="color:var(--success);font-size:15px;">86 × 56 × 21 mm</strong><br/><code class="inline">4,816 mm²</code> (~48g)</td>
          <td>板底扣式 64G eMMC<br/><span style="color:var(--text-muted);font-size:12px;">(另购扣紧 · 无固态槽)</span></td>
          <td>1×千兆 RJ45 + <strong>Wi-Fi 6</strong><br/><strong style="color:var(--success);">加 ¥20 官方 <code class="inline">AC020</code> 排线直插!</strong></td>
          <td><strong>¥565 ~ ¥615</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(含eMMC+AC020线)</span></td>
          <td><strong>100% 连相机小转接片都不画的唯一首选！</strong>原生 1.8V I2C3/RST + Wi-Fi 6 到手即亮。</td>
        </tr>
        <tr style="background:rgba(56,189,248,0.06);">
          <td><strong>🛡️ NO.3B</strong><br/><span class="badge">强振录包双CAN</span></td>
          <td><strong>野火 鲁班猫 4-V1 (LubanCat-4 V1)</strong><br/><span style="font-size:12px;color:var(--text-muted);">原厂一体工业单板 (比5C短1mm!)</span></td>
          <td><strong style="color:var(--primary);font-size:15px;">85 × 56 × 20 mm</strong><br/><code class="inline">4,760 mm²</code> (~50g)</td>
          <td><strong>主板焊死 64/128G eMMC</strong> +<br/><strong style="color:var(--success);">背面 MiniPCIe (mSATA固态/4G)!</strong></td>
          <td>1×千兆 + <strong>2×原生CAN + 实焊RTC</strong><br/>3×30P BTB (配¥0 20×18mm转接片)</td>
          <td><strong>¥580 ~ ¥655</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(自带焊死eMMC)</span></td>
          <td><strong>强振无人机/旋转云台 + 百GB mSATA录包 + 双CAN接飞控全能王！</strong>仅需打样指甲盖转接片。</td>
        </tr>
        <tr>
          <td><strong>4️⃣ NO.4</strong><br/><span class="badge">NVMe单板</span></td>
          <td><strong>香橙派 OrangePi 5 Pro</strong><br/><span style="font-size:12px;color:var(--text-muted);">原厂一体式单板机 SBC (LPDDR5)</span></td>
          <td><strong>89 × 56 × 20 mm</strong><br/><code class="inline">4,984 mm²</code> (~62g)</td>
          <td>扣式 eMMC 座 +<br/><strong style="color:var(--primary);">背面原生 M.2 2280 NVMe!</strong></td>
          <td>1×千兆 + <strong>Wi-Fi 5/BT5</strong><br/>2×4L CSI (香橙派线序需转接)</td>
          <td><strong>¥650 ~ ¥750</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(不含SSD盘体)</span></td>
          <td><strong>需要 M.2 2280 NVMe + Wi-Fi 5 的紧凑单板</strong>；CSI 同样需转接至标准 22Pin。</td>
        </tr>
        <tr>
          <td><strong>5️⃣ NO.5</strong><br/><span class="badge">原厂CM5三网口</span></td>
          <td><strong>香橙派 OrangePi CM5 + 官方标准底板</strong><br/><span style="font-size:12px;color:var(--text-muted);">核心板(55×40) + 原厂三网口底板</span></td>
          <td><strong>90 × 66 × 20 mm</strong><br/><code class="inline">5,940 mm²</code> (核心板 55×40)</td>
          <td>焊死 64G eMMC +<br/><strong style="color:var(--primary);">底板自带 M.2 NVMe 插槽!</strong></td>
          <td><strong style="color:var(--success);">1×千兆 + 2×2.5G 三网口!</strong><br/><span style="color:var(--warn);">⚠️ 4×2-Lane CSI + 12P FPC</span></td>
          <td><strong>¥650 ~ ¥769</strong></td>
          <td><strong>三有线网口 + NVMe + 核心板二期可拔下缩体</strong>；注意标准底板无 Wi-Fi 且 CSI 仅 2-Lane。</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="grid-2">
  <div class="card">
    <h3>二、已锁定的相机端标准件：德创信 <code class="inline">DECXIN-3535V1 (SC233HGS)</code> 关键参数表</h3>
    <div class="table-wrap" style="margin:0;">
      <table>
        <tbody>
          <tr><td style="width:130px;"><strong>传感器与快门</strong></td><td>思特威 <code class="inline">SmartSens SC233HGS</code> · <code class="inline">1/2.6"</code> BSI 全局快门 · <code class="inline">3.0μm</code> · 灵敏度 <code class="inline">8004 mV/lux·s</code></td></tr>
          <tr><td><strong>模组物理尺寸</strong></td><td><strong><code class="inline">25 × 24 mm</code></strong> 刚性方板（M12 镜头座，板载 <code class="inline">3.3V→2.8/1.8/1.2V</code> LDO + 有源晶振）</td></tr>
          <tr><td><strong>底部图像接口</strong></td><td><code class="inline">0.5mm 22Pin 翻盖下接</code>（树莓派 5 / Nano-B / AC020 标准 4-Lane 定义，<code class="inline">SID=0</code> 地址 <code class="inline">0x30</code>）</td></tr>
          <tr><td><strong>顶部硬同步座</strong></td><td>独立 <code class="inline">1.25mm 4Pin 卧贴座</code>：<strong><code class="inline">1:TRG</code> (1.8V触发入) · <code class="inline">2:VSYNC</code> · <code class="inline">3:STRB</code> (曝光中点出) · <code class="inline">4:GND</code></strong></td></tr>
          <tr><td><strong>ISP30 调优文件</strong></td><td>已备妥 <a href="rk_official_ref/sc233hgs_default_default.json" target="_blank" style="color:var(--primary);font-weight:700;">sc233hgs_default_default.json (755KB) ↗</a>，上述 5 款主控 100% 通用！</td></tr>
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
 * Module 02: Focused Top-5 RK3588S Boards Direct Comparison Matrix & Taobao/Docs Table
 * ========================================================================= */
window.PORTAL_DATA.somCatalog = [
  {
    cat: "ultra som",
    rank: "⚠️ 原 NO.1 (混搭排雷) · 仅限单买核心板自绘底板",
    vendor: "瑞莎 + 微雪 (排雷)",
    model: "Radxa CM5 (55×40) [⚠️禁配微雪 CM4-NANO-B 免改直插]",
    soc: "RK3588S2 · 8/16GB LPDDR4X + 焊死 64GB eMMC",
    somSize: "55 × 40 mm (核心板)",
    baseSize: "微雪底板 56 × 41 × 18 mm (⚠️原理图实查3处冲突!)",
    conn: "CM5 要求 Pin77~87 输入 4.0V · 微雪底板直灌 5V + 15Pin 2-Lane CSI + I2C强拉3.3V",
    res: "❌ 原厂原理图实锤不可免转接线直插！仅建议单买 Radxa CM5 配自绘 4.0V 底板或官方 IO 板",
    price: "核心板单买 ¥430~¥560",
    tbLinks: [
      { label: "🛒 Radxa CM5 核心板淘宝页", url: "https://www.taobao.com/list/item/aERULzhYb1g1ay9tZjRRY00vSnhmQT09.htm" }
    ],
    docLinks: [
      { label: "📄 本地已存：Radxa CM5 V2.21 原理图PDF", url: "docs/datasheets/Radxa_CM5_V2.21_Schematic.pdf" },
      { label: "📄 本地已存：微雪 Nano-B 原理图PDF(排雷)", url: "docs/datasheets/Waveshare_CM4_NANO_B_Schematic.pdf" }
    ],
    note: "重要订正：微雪 CM4-NANO-B 实为 15Pin 1.0mm 2-Lane 且 3.3V I2C 倒灌 1.8V、5V 直灌 4V SYSIN，不画底板请直接选下方 ROCK 5C 或 鲁班猫 4-V1！"
  },
  {
    cat: "ultra som",
    rank: "🥈 厚度 NO.1 · 9mm 超薄刀片定制",
    vendor: "ArmSoM / 瑞莎 / 野火",
    model: "ArmSoM-LM7 (45×50) 或 CM5 + 自绘零外扩微底板",
    soc: "RK3588 / RK3588S2 · 8/16GB + 焊死 64GB eMMC",
    somSize: "45 × 50 × 4.5 mm (LM7 LGA) / 55 × 40 mm",
    baseSize: "装机 46 × 51 × 9 mm (2,346 mm² · 仅 ~28g!)",
    conn: "顶面贴核心板 · 背面藏 22P CSI + 4P分压同步座 + 1.8mm超薄网变 + GH1.25航插 + 24V降压",
    res: "砍掉 14mm 高立式 RJ45 与双层 USB 座！相机 22P+4P 直插底板零转接零飞线！",
    price: "¥480 ~ ¥650 (嘉立创打样¥0)",
    tbLinks: [
      { label: "🛒 淘宝搜 ArmSoM LM7 / RK3588 核心板", url: "https://s.taobao.com/search?q=ArmSoM+RK3588+%E6%A0%B8%E5%BF%83%E6%9D%BF" },
      { label: "🛒 野火 BTB 核心板 (开源底板参考)", url: "https://www.taobao.com/list/item/N0RuR2YrYjJCam8xN0xTQWt3ZjVlUT09.htm" }
    ],
    docLinks: [
      { label: "📘 ArmSoM-LM7 (45×50) 规格与DXF", url: "https://docs.armsom.org/zh/armsom-lm7" },
      { label: "📄 本地已存：野火64页底板设计规范PDF", url: "docs/datasheets/EmbedFire_LubanCat5_BTB_Hardware_Spec_V1.1.2.pdf" }
    ],
    note: "圆筒内径 <52mm 或限厚 <10mm 唯一解；需花 5~7 天画一块 6 层微底板免费打样。"
  },
  {
    cat: "ready sbc",
    rank: "🥇 免画板即插 NO.1 · 100% 零制板",
    vendor: "瑞莎 Radxa",
    model: "ROCK 5C (+ 扣式64G eMMC + 官方AC020排线)",
    soc: "RK3588S2 · 8/16/32GB LPDDR4X + 扣式 eMMC",
    somSize: "一体式单板机 (无独立核心板)",
    baseSize: "装机 86 × 56 × 21 mm (4,816 mm² · ~48g)",
    conn: "1×千兆RJ45 · 1×31P 4L CSI(配AC020转22P) · 原生1.8V I2C3/RST · Wi-Fi 6 · 4×USB-A",
    res: "连相机小转接板都不用画！官方 AC020 排线(¥20)直插德创信 22Pin，本库现成提供专属 DTS！",
    price: "¥565 ~ ¥615 (含16G+eMMC+排线)",
    tbLinks: [
      { label: "🛒 淘宝搜 瑞莎 ROCK 5C 主板", url: "https://s.taobao.com/search?q=%E7%91%9E%E8%8E%8E+ROCK+5C" },
      { label: "🛒 淘宝搜 瑞莎 AC020 31P转22P排线", url: "https://s.taobao.com/search?q=Radxa+AC020" }
    ],
    docLinks: [
      { label: "📄 本地已存：ROCK 5C V1.1 完整原理图PDF", url: "docs/datasheets/Radxa_ROCK_5C_Schematic_V1.1.pdf" },
      { label: "📄 本库现成：ROCK 5C 专用设备树 DTS", url: "rk_official_ref/radxa_rock5c_sc233hgs_overlay.dts" }
    ],
    note: "坚决不画任何 PCB 的最省心首选！注意原理图 P18 显示 RTC 芯片默认空贴，且务必另购扣式 eMMC 模块防振动掉盘。"
  },
  {
    cat: "ready nvme sbc",
    rank: "🛡️ 同体积强振/录包/双CAN王 · 比5C还短1mm!",
    vendor: "野火 EmbedFire",
    model: "鲁班猫 4-V1 (LubanCat-4 V1, 丝印 EBF410116V1R0)",
    soc: "RK3588S · 8/16GB LPDDR4X + 主板焊死 64/128GB eMMC!",
    somSize: "一体式工业单板机 (焊死BGA eMMC抗强振)",
    baseSize: "装机 85 × 56 × 20 mm (4,760 mm² · 比 ROCK 5C 短 1mm!)",
    conn: "1×千兆RJ45 · 3×松下30P锁扣BTB相机座(CAM0满血4L) · 背面MiniPCIe(mSATA固态/4G) · 2×CAN · 实焊RTC",
    res: "强振焊死 eMMC + mSATA 高速录包 + 双路 CAN + 独立 3P 调试串口 + 实体 MaskRom 键！仅需嘉立创 ¥0 打样 20×18mm 2层纯连线相机转接片！",
    price: "¥580 ~ ¥655 (含16G+焊死64G eMMC)",
    tbLinks: [
      { label: "🛒 淘宝搜 野火 鲁班猫4 V1", url: "https://s.taobao.com/search?q=%E9%87%8E%E7%81%AB+%E9%B2%81%E7%8F%AD%E7%8C%AB4+RK3588S" }
    ],
    docLinks: [
      { label: "📄 本地已存：鲁班猫 4 / 4-V1 硬件规格书PDF", url: "docs/datasheets/EmbedFire_LubanCat4_Hardware_Spec_V1.2.1.pdf" },
      { label: "📄 本库现成：鲁班猫 4 CAM0 专用 DTS", url: "rk_official_ref/lubancat4_cam0_sc233hgs_overlay.dts" }
    ],
    note: "上无人机/旋转雷达强振环境、需要 mSATA SSD 录百GB数据包或双 CAN 接飞控时的同尺寸最强王者！"
  },
  {
    cat: "ready nvme sbc",
    rank: "4️⃣ 最小 NVMe 单板 · 高速录包王",
    vendor: "香橙派 OrangePi",
    model: "OrangePi 5 Pro (LPDDR5 + 原生 M.2 NVMe)",
    soc: "RK3588S · 8/16GB LPDDR5 + eMMC座 + NVMe",
    somSize: "一体式单板机 (无独立核心板)",
    baseSize: "装机 89 × 56 × 20 mm (4,984 mm² · ~62g)",
    conn: "1×千兆RJ45 · 2×4L MIPI CSI · 背面 M.2 2280 NVMe SSD · Wi-Fi 5 · 40P GPIO",
    res: "仅比 ROCK 5C 长 3mm 却塞入完整 M.2 NVMe 固态槽，录几百 GB 未压缩原始点云+图像包神器！",
    price: "¥650 ~ ¥750 (16G+eMMC，SSD另配)",
    tbLinks: [
      { label: "🛒 淘宝搜 香橙派 OrangePi 5 Pro", url: "https://s.taobao.com/search?q=OrangePi+5+Pro+RK3588S" }
    ],
    docLinks: [
      { label: "📘 OrangePi 5 Pro 官网手册/原理图", url: "http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-5-Pro.html" }
    ],
    note: "需要单板一体 + M.2 NVMe 大容量高速录包时的最小体积选择；注意其 CSI 接口线序需加小转接线对接 22Pin。"
  },
  {
    cat: "ready nvme som",
    rank: "5️⃣ 原厂核心板+NVMe+三网口套装",
    vendor: "香橙派 OrangePi",
    model: "OrangePi CM5 (55×40) + 原厂配套微底板 (90×66)",
    soc: "RK3588S · 8/16GB + 核心板焊死 64GB eMMC",
    somSize: "55 × 40 mm (核心板可拔下复用!)",
    baseSize: "装机 90 × 66 × 20 mm (5,940 mm² · ~68g)",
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
    note: "进可攻退可守：前期直接用 90×66mm 原厂全能底板调算法+NVMe录包，后期缩体直接拔下 55×40mm 核心板换自绘底板！"
  }
];

window.PORTAL_DATA.tab2 = `
<div class="page-header">
  <div class="kicker">Module 02 · Zero-Custom-Baseboard Top-3 Showdown + Top-5 RK3588S Selection Matrix</div>
  <h2>主控选型总决选：置顶「免画底板三强重点对比 &amp; 原厂原理图线序核查」+ 精选 5 款全资源矩阵</h2>
  <p>先解决<strong>「不自己画 RK 底板到底怎么选、为什么第 1 款不能免转接线直插」</strong>的底层原理图真相（<strong>NO.1 CM5+Nano排雷 vs NO.3 ROCK 5C vs 野火鲁班猫 4-V1</strong>），再看下方 5 款代表方案 24 项全外设总表。</p>
</div>

<div class="card" style="border-top:4px solid var(--warn);">
  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
    <h3 style="margin:0;">⚡ 置顶表零：不画底板三强决选（<code class="inline">NO.1 CM5+Nano排雷</code> vs <code class="inline">瑞莎 ROCK 5C</code> vs <code class="inline">野火 鲁班猫 4-V1</code>）</h3>
    <a class="btn-link" href="compare.html#sec-showdown3" target="_blank">🔍 打开对比专页查看完整 22Pin 逐针线序对照大表 ↗</a>
  </div>
  <div class="alert alert-warn" style="margin-bottom:14px;font-size:13px;line-height:1.65;">
    <strong>📄 原厂原理图实锤订正：</strong> 经核查 <a href="docs/datasheets/Waveshare_CM4_NANO_B_Schematic.pdf" target="_blank" style="color:var(--primary);">微雪 CM4-NANO-B 原理图 (P1)</a> 与 <a href="docs/datasheets/Radxa_CM5_V2.21_Schematic.pdf" target="_blank" style="color:var(--primary);">Radxa CM5 原理图 (P3/P4/P17)</a>，微雪底板相机口实为 <strong><code class="inline">15Pin 1.0mm</code> 2-Lane</strong>（非 22Pin 4-Lane，CM5 的 4-Lane <code class="inline">CAM1</code> 未引出），且 <code class="inline">CM-R1/R2</code> 将 I2C 强拉至 <strong><code class="inline">3.3V</code></strong>（超压倒灌 1.8V SoC 与传感器），同时 B2B <code class="inline">Pin77~87</code> 把 <strong><code class="inline">5V</code></strong> 硬灌进 CM5 要求的 <strong><code class="inline">4.0V</code></strong>！因此<strong>不画底板严禁选 NO.1 混搭，真正决胜局在 <code class="inline">ROCK 5C (86×56mm)</code> 与 <code class="inline">鲁班猫 4-V1 (85×56mm)</code> 之间</strong>：
  </div>
  <div class="table-wrap" style="margin-bottom:0;">
    <table>
      <thead>
        <tr>
          <th style="min-width:135px;">核心决策项</th>
          <th style="border-top:3px solid var(--danger);">⚠️ 原 NO.1：Radxa CM5 + 微雪 Nano-B</th>
          <th style="border-top:3px solid var(--success);">🏆 瑞莎 Radxa ROCK 5C (原 NO.3)</th>
          <th style="border-top:3px solid var(--primary);">🛡️ 野火 鲁班猫 4-V1 (LubanCat-4 V1)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>物理尺寸 &amp; 面积</strong></td>
          <td><code class="inline">56 × 41 × 18 mm</code> (<code class="inline">2,296 mm²</code>)</td>
          <td><code class="inline">86 × 56 × 21 mm</code> (<code class="inline">4,816 mm²</code>)</td>
          <td><strong style="color:var(--primary);"><code class="inline">85 × 56 × 20 mm</code> (<code class="inline">4,760 mm²</code> · 比5C还短1mm!)</strong></td>
        </tr>
        <tr>
          <td><strong>相机接口 &amp; 接法</strong></td>
          <td>❌ <code class="inline">15P 1.0mm</code> 仅2-Lane + <code class="inline">3.3V</code> I2C冲突，<strong>不能直插！</strong></td>
          <td>✅ <code class="inline">31P 0.3mm (J12)</code> 原生 <strong>1.8V I2C3/RST + 4-Lane</strong>，买 <strong><code class="inline">¥20 AC020</code> 软排线 100% 零画板直插！</strong></td>
          <td>✅ 3×松下 <code class="inline">AXE530127D</code> 锁扣 30P BTB (<code class="inline">CAM0</code> 满血 4-Lane + 原生 1.8V)，配嘉立创 <strong><code class="inline">¥0</code> 打样 <code class="inline">20×18mm</code> 2层纯连线转接片</strong>！</td>
        </tr>
        <tr>
          <td><strong>eMMC &amp; 固态录包</strong></td>
          <td>核心板焊死 64G · ❌ 无固态槽</td>
          <td>⚠️ 底部<strong>扣式 eMMC</strong> (另购) · ❌ 无板载固态槽</td>
          <td>🏆 <strong>主板 BGA 焊死 64/128G eMMC</strong> + <strong>背面 MiniPCIe 直插 <code class="inline">mSATA SSD (5Gbps)</code> 高速录包或 4G 卡！</strong></td>
        </tr>
        <tr>
          <td><strong>Wi-Fi / CAN / RTC / 按键</strong></td>
          <td>❌ 无Wi-Fi · ❌ 无CAN · ❌ 无RTC</td>
          <td>✅ <strong>板载 Wi-Fi 6 + BT5.4</strong> · 1×CAN · ⚠️ 原理图P18 RTC默认空贴 · MaskRom为空焊盘</td>
          <td>⭕ MiniPCIe/USB Wi-Fi · 🏆 <strong>2×原生CAN + 独立3P调试串口 + 实焊硬件RTC + 实体MaskRom按键！</strong></td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="card">
  <h3>表一：精选 5 款 <code class="inline">RK3588S / RK3588</code> 主控 <strong>24 项全维度外设与资源</strong>并排对比总表（尺寸优先 · 已订正原理图排雷项）</h3>
  <p style="font-size:13px;color:var(--text-muted);margin-top:0;">已补齐 <strong>无线 Wi-Fi/蓝牙、USB 3.0/2.0 明细、PCIe 通道代数、CSI 真实 Lane 数、HDMI/DSI 显示、飞控 UART/CAN/PWM/ADC 总线、RTC 断电守时电池座、温控风扇座与 VPU 硬编解码</strong> 等全部工程细节，点击分类标签可快速聚焦：</p>
  <div class="filter-bar" id="rkMatrixFilterBar">
    <button class="pill-btn active" onclick="filterRkMatrix('all', this)">显示全部 24 项硬核指标</button>
    <button class="pill-btn" onclick="filterRkMatrix('dim', this)">📏 尺寸/重量/结构演进 (4项)</button>
    <button class="pill-btn" onclick="filterRkMatrix('core', this)">🧠 算力/编解码/内存/NVMe (6项)</button>
    <button class="pill-btn" onclick="filterRkMatrix('media', this)">📷 相机CSI/显示/网口/Wi-Fi (5项)</button>
    <button class="pill-btn" onclick="filterRkMatrix('io', this)">🔌 USB/飞控UART/CAN/PWM/RTC (6项)</button>
    <button class="pill-btn" onclick="filterRkMatrix('verdict', this)">⚠️ 价格与外设短板排雷 (3项)</button>
  </div>
  <div class="table-wrap">
    <table id="rkFullMatrixTable">
      <thead>
        <tr>
          <th style="min-width:145px;">外设 / 资源维度</th>
          <th style="min-width:205px;border-top:3px solid var(--success);">🥇 1. Radxa CM5 +<br/>微雪 CM4-NANO-B</th>
          <th style="min-width:205px;border-top:3px solid var(--primary);">🥈 2. ArmSoM-LM7/CM5<br/>+ 自绘刀片微底板</th>
          <th style="min-width:205px;border-top:3px solid var(--warn);">🥉 3. 瑞莎 Radxa<br/>ROCK 5C (单板机)</th>
          <th style="min-width:205px;border-top:3px solid var(--accent);">4️⃣ 4. 香橙派<br/>OrangePi 5 Pro</th>
          <th style="min-width:205px;border-top:3px solid var(--primary);">5️⃣ 5. 香橙派 CM5<br/>+ 90×66 标准底板</th>
        </tr>
      </thead>
      <tbody>
        <!-- 维度组 1：物理尺寸与结构演进 -->
        <tr data-mcat="dim">
          <td><strong>1. 架构与核心定位</strong></td>
          <td><span class="badge badge-ok">现货免画板最小体积</span><br/>核心板 + 第三方微底板</td>
          <td><span class="badge">9mm超薄物理极限</span><br/>LGA/BTB核心板 + <strong>自绘底板</strong></td>
          <td><span class="badge badge-warn">原厂一体性价比王</span><br/><strong>一体式单板机 (SBC)</strong></td>
          <td><span class="badge">全外设均衡NVMe单板</span><br/><strong>一体式单板机 (SBC)</strong></td>
          <td><span class="badge">三网口+NVMe核心板套</span><br/>核心板 + <strong>原厂标准底板</strong></td>
        </tr>
        <tr data-mcat="dim" style="background:rgba(56,189,248,0.06);">
          <td><strong>2. 装机长×宽×高</strong></td>
          <td><strong style="color:var(--success);font-size:14.5px;">56 × 41 × 18 mm</strong><br/><span style="font-size:12px;color:var(--text-muted);">(拆RJ45飞线可减至11mm高)</span></td>
          <td><strong style="color:var(--primary);font-size:14.5px;">46 × 51 × 9 mm</strong><br/><span style="font-size:12px;color:var(--text-muted);">(或 55×42×10mm 刀片级!)</span></td>
          <td><strong>86 × 56 × 21 mm</strong><br/><span style="font-size:12px;color:var(--text-muted);">(双层USB座锁死高21mm)</span></td>
          <td><strong>89 × 56 × 20 mm</strong><br/><span style="font-size:12px;color:var(--text-muted);">(仅比 ROCK 5C 长 3mm)</span></td>
          <td><strong>90 × 66 × 20 mm</strong><br/><span style="font-size:12px;color:var(--text-muted);">(原厂底板里体积最小款)</span></td>
        </tr>
        <tr data-mcat="dim">
          <td><strong>3. 投影面积 &amp; 裸重</strong></td>
          <td><strong style="color:var(--success);">2,296 mm² (1.00×)</strong> · ~42g</td>
          <td><strong style="color:var(--primary);">2,346 mm² (1.02×)</strong> · <strong>~28g</strong></td>
          <td>4,816 mm² (2.10×) · ~48g</td>
          <td>4,984 mm² (2.17×) · ~62g</td>
          <td>5,940 mm² (2.59×) · ~68g</td>
        </tr>
        <tr data-mcat="dim">
          <td><strong>4. 核心板尺寸 / 演进</strong></td>
          <td><code class="inline">55 × 40 mm</code> (3×100P BTB)<br/>✅ 二期可拔下换自绘底板</td>
          <td><code class="inline">45 × 50 × 4.5 mm</code> (LGA506)<br/>✅ 一步到位圆筒/吊舱极限</td>
          <td>无独立核心板 (焊死)<br/>❌ 后期无法缩体减薄</td>
          <td>无独立核心板 (焊死)<br/>❌ 后期无法缩体减薄</td>
          <td><code class="inline">55 × 40 mm</code> (3×100P BTB)<br/>✅ 二期可拔下换自绘底板</td>
        </tr>

        <!-- 维度组 2：核心算力、编解码与存储总线 -->
        <tr data-mcat="core">
          <td><strong>5. SoC 与 CPU 规格</strong></td>
          <td><strong>RK3588S2</strong> (8nm)<br/>4×A76(2.4G) + 4×A55(1.8G)</td>
          <td><strong>满血 RK3588</strong> (LM7) / S2<br/>4×A76(2.4G) + 4×A55(1.8G)</td>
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
        </tr>
        <tr data-mcat="core">
          <td><strong>7. VPU 视频硬编解码</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(无线图传RTSP推流)</span></td>
          <td>8K@60fps H.265/VP9 硬解<br/><strong>8K@30fps H.265/H.264 硬编</strong></td>
          <td>8K@60fps 硬解 +<br/><strong>8K@30fps H.265/H.264 硬编</strong></td>
          <td>8K@60fps 硬解 +<br/><strong>8K@30fps H.265/H.264 硬编</strong></td>
          <td>8K@60fps 硬解 +<br/><strong>8K@30fps H.265/H.264 硬编</strong></td>
          <td>8K@60fps 硬解 +<br/><strong>8K@30fps H.265/H.264 硬编</strong></td>
        </tr>
        <tr data-mcat="core">
          <td><strong>8. 运行内存 (RAM)</strong></td>
          <td>64-bit <strong>LPDDR4X</strong><br/>可选 4 / 8 / <strong>16GB</strong></td>
          <td>64-bit <strong>LPDDR4X / LPDDR5</strong><br/>可选 8 / <strong>16 / 32GB</strong></td>
          <td>64-bit <strong>LPDDR4X</strong><br/>可选 4 / 8 / <strong>16 / 32GB</strong></td>
          <td>64-bit <strong style="color:var(--success);">高速 LPDDR5!</strong><br/>可选 4 / 8 / <strong>16GB</strong></td>
          <td>64-bit <strong>LPDDR4X</strong><br/>可选 8 / <strong>16GB</strong></td>
        </tr>
        <tr data-mcat="core">
          <td><strong>9. 板载存储 (eMMC/TF)</strong></td>
          <td>✅ <strong>核心板焊死 64GB eMMC</strong><br/>(底板TF槽仅Lite无eMMC版可用)</td>
          <td>✅ <strong>核心板焊死 64/128G eMMC</strong><br/>(抗强振零松脱，可省掉TF槽)</td>
          <td>⚠️ 板底 <strong>扣式 eMMC 座</strong> (另购)<br/>+ MicroSD 卡槽 + SPI Flash选配</td>
          <td>⚠️ 板底 <strong>扣式 eMMC 座</strong> (另购)<br/>+ MicroSD 卡槽 (与SPI二选一)</td>
          <td>✅ <strong>核心板焊死 64GB eMMC</strong><br/>+ 底板 MicroSD (TF) 卡槽</td>
        </tr>
        <tr data-mcat="core">
          <td><strong>10. PCIe &amp; NVMe 固态</strong></td>
          <td>❌ <strong>Nano-B 底板无 NVMe 槽</strong><br/><span style="font-size:12px;color:var(--text-muted);">(核心板含2×PCIe2.1未引出M.2)</span></td>
          <td>✅ LM7 含 <strong style="color:var(--primary);">PCIe 3.0 x4 (32Gbps!)</strong><br/>底板背面可按需画 2230 NVMe</td>
          <td>⚠️ 无直接 M.2 槽<br/><span style="font-size:12px;color:var(--text-muted);">(仅FPC引出PCIe2.1 x1需扩展板)</span></td>
          <td>✅ <strong style="color:var(--success);">背面原生 M.2 2280 槽!</strong><br/>PCIe 2.1 x1 (实测写~420MB/s)</td>
          <td>✅ <strong style="color:var(--success);">背面原生 M.2 2280 槽!</strong><br/>PCIe 2.1 x1 (支持高速录包)</td>
        </tr>

        <!-- 维度组 3：视觉相机、显示与有线/无线网络 -->
        <tr data-mcat="media">
          <td><strong>11. MIPI CSI 相机总资源</strong></td>
          <td>⚠️ <strong style="color:var(--danger);">仅 1 路 2-Lane CSI!</strong><br/>(<code class="inline">15Pin 1.0mm</code> 座；4L CAM1悬空)</td>
          <td><strong style="color:var(--primary);">高达 6 路 CSI!</strong> (2×4L DCPHY<br/>+ 4×2L/2×4L DPHY，支持多目)</td>
          <td><strong>1 路 4-Lane CSI</strong> (可拆2×2L)<br/>(<code class="inline">31Pin 0.3mm</code> 瑞莎座 <code class="inline">J12</code>)</td>
          <td><strong>2 路 4-Lane CSI</strong><br/>(1路CSI + 1路D/C-PHY)</td>
          <td>⚠️ <strong style="color:var(--warn);">4 路 2-Lane CSI!</strong><br/><span style="font-size:12px;color:var(--text-muted);">(标准底板每口仅引出2-Lane!)</span></td>
        </tr>
        <tr data-mcat="media" style="background:rgba(52,211,153,0.06);">
          <td><strong>12. 接德创信 <code class="inline">SC233HGS</code></strong></td>
          <td>❌ <strong style="color:var(--danger);">不可免改直插！</strong><br/>15P插不进22P，且I2C强拉3.3V</td>
          <td><strong style="color:var(--primary);">⭐ 底板直焊 22P+4P分压座！</strong><br/>免转接板、免外部飞线</td>
          <td><strong style="color:var(--success);">⭐ 加官方 AC020 排线(¥20)直插</strong><br/>原生 1.8V I2C3/RST · 现成 DTS</td>
          <td>需配香橙派转 22Pin 转接线/小板<br/>支持 4-Lane 满血接入</td>
          <td>需转接线，且驱动需加一行<br/><code class="inline">{0x3018, 0x3A}</code> 切为 2-Lane</td>
        </tr>
        <tr data-mcat="media">
          <td><strong>13. 视频显示输出 (接屏)</strong></td>
          <td>1 × Mini HDMI (4K@60)<br/>+ 1 × MIPI DSI 屏幕口</td>
          <td>核心板含 2×HDMI2.1 + DP1.4<br/>(自绘超薄底板可不焊座减厚)</td>
          <td>1 × 标准大口 HDMI 2.1 (8K@60)<br/>+ 1 × 4-Lane MIPI DSI</td>
          <td><strong style="color:var(--success);">2 × HDMI (8K@60 + 4K@60)</strong><br/>+ 1 × MIPI DSI 屏幕口</td>
          <td>1 × 标准 HDMI 2.1 (8K@60)</td>
        </tr>
        <tr data-mcat="media">
          <td><strong>14. 有线网口 &amp; PoE</strong></td>
          <td><strong>1 × 千兆 RJ45</strong> (1000Mbps)<br/>❌ 不支持 PoE</td>
          <td><strong>1~2 × 千兆网</strong> (超薄网变转<br/><code class="inline">GH1.25-8P</code> 锁扣航插)</td>
          <td><strong>1 × 千兆 RJ45</strong> (RTL8211F)<br/>✅ 支持加装官方 PoE HAT</td>
          <td><strong>1 × 千兆 RJ45</strong><br/>✅ 支持加装 PoE+ 供电模块</td>
          <td><strong style="color:var(--success);">1×千兆 + 2×2.5G (三网口!)</strong><br/>(YT8531C + 双 RTL8125BG)</td>
        </tr>
        <tr data-mcat="media">
          <td><strong>15. 无线 Wi-Fi / 蓝牙</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(无线SSH/RViz调试)</span></td>
          <td>❌ <strong style="color:var(--danger);">无板载 Wi-Fi / 蓝牙！</strong><br/><span style="font-size:12px;color:var(--text-muted);">(无线调试需插USB免驱小网卡)</span></td>
          <td>⭕ 核心板无，底板可贴片<br/><code class="inline">AP6275S</code> Wi-Fi6 或省掉减重</td>
          <td>✅ <strong style="color:var(--success);">板载 Wi-Fi 6 + BT 5.4!</strong><br/>带板载天线 + IPEX 外接天线座</td>
          <td>✅ <strong style="color:var(--success);">板载 Wi-Fi 5 + BT 5.0!</strong><br/>(AP6256 · 带 IPEX 外接天线座)</td>
          <td>❌ <strong style="color:var(--danger);">90×66标准底板无 Wi-Fi!</strong><br/><span style="font-size:12px;color:var(--text-muted);">(仅更大尺寸的平板底板带Wi-Fi5)</span></td>
        </tr>

        <!-- 维度组 4：USB、飞控串口、CAN、硬同步与板级保障 -->
        <tr data-mcat="io">
          <td><strong>16. USB 接口全明细</strong></td>
          <td>⚠️ <strong style="color:var(--warn);">仅 1×USB 2.0 Type-A (无USB3!)</strong><br/>+ 1×Type-C (5V供电/OTG刷机)</td>
          <td>✅ 核心板含 <strong>2×USB3.0 + 3×USB2.0</strong><br/>+ 1×Type-C OTG (按需引航插)</td>
          <td>✅ <strong style="color:var(--success);">2×USB 3.0 + 2×USB 2.0 (4个A口!)</strong><br/>+ 1×Type-C (供电/刷机)</td>
          <td>✅ <strong>1×USB 3.0 + 1×USB 2.0 (A口)</strong><br/>+ <strong>板内2路USB2.0排针</strong> + Type-C</td>
          <td>✅ <strong>1×USB 3.0 + 1×USB 2.0 (A口)</strong><br/>+ 1×Type-C</td>
        </tr>
        <tr data-mcat="io">
          <td><strong>17. GPIO 扩展物理座</strong></td>
          <td>标准 <strong>40Pin 2.54mm 排针</strong><br/>(可买不焊排针版自行飞线减高)</td>
          <td>定制 <strong>GH1.25 锁扣防振航插</strong><br/>(飞无人机/强振绝不脱落！)</td>
          <td>标准 <strong>40Pin 2.54mm 排针</strong><br/>(3.3V IO + 1路 1.8V ADC)</td>
          <td>标准 <strong>40Pin 2.54mm 排针</strong><br/>(3.3V IO + 5V/3.3V供电脚)</td>
          <td>⚠️ <strong style="color:var(--warn);">12Pin 0.5mm FPC 软排线座!</strong><br/><span style="font-size:12px;color:var(--text-muted);">(无2.54mm排针，飞杜邦线不便)</span></td>
        </tr>
        <tr data-mcat="io">
          <td><strong>18. 飞控 UART / CAN / SPI / I2C</strong></td>
          <td>40Pin 复用多路 UART/I2C/SPI<br/>⚠️ 底板无 CAN 收发器</td>
          <td><strong style="color:var(--primary);">最高 10×UART · 3×原生CAN-FD!</strong><br/>9×I2C · 5×SPI · 多路 SARADC</td>
          <td><strong style="color:var(--success);">5×UART (含2路硬件流控接飞控!)</strong><br/><strong>1×CAN</strong> · 6×I2C · 3×SPI · 1×ADC</td>
          <td><strong>5×UART</strong> · <strong>1×CAN</strong><br/>多路 I2C / SPI (40Pin复用)</td>
          <td>12Pin FPC 引出少量复用<br/>UART / CAN / I2C / SPI</td>
        </tr>
        <tr data-mcat="io">
          <td><strong>19. 硬件 PWM &amp; 硬同步</strong></td>
          <td>40Pin 引出多路 PWM + 中断GPIO<br/>(3.3V 需外串 10k+15k 分压进TRG)</td>
          <td><strong>16×PWM</strong> + 原生 1.8V GPIO!<br/>(分压电阻直焊底板，插上即用)</td>
          <td><strong>7×硬件 PWM</strong> + 中断 GPIO<br/>(外串 10k+15k 分压进 TRG)</td>
          <td>多路硬件 PWM + 中断 GPIO<br/>(外串 10k+15k 分压进 TRG)</td>
          <td>需从 12Pin FPC 转接引出<br/>PWM 与中断 GPIO</td>
        </tr>
        <tr data-mcat="io">
          <td><strong>20. RTC电池 / 风扇座 / 音频</strong></td>
          <td>❌ <strong style="color:var(--warn);">无 RTC 守时电池座 · 无风扇座</strong><br/>✅ 有 3.5mm 耳机口 + BOOT拨码</td>
          <td>⭕ 底板可贴超小 RTC 法拉电容<br/>+ 5V PWM 风扇座 + MaskRom点</td>
          <td>✅ <strong>2Pin RTC 电池座 (断网保时!)</strong><br/>✅ <strong>2Pin 5V PWM 调速风扇座</strong></td>
          <td>✅ <strong>2Pin RTC 电池座 (断网保时!)</strong><br/>✅ <strong>2Pin 5V 风扇座</strong> + 3.5mm音频</td>
          <td>✅ <strong>2Pin RTC 电池座</strong><br/>✅ <strong>2Pin 5V 风扇座</strong> + MaskRom键</td>
        </tr>
        <tr data-mcat="io">
          <td><strong>21. 供电规格 &amp; 典型功耗</strong></td>
          <td>Type-C / GPIO 5V@3A<br/>SLAM 典型功耗 <strong>5W ~ 7.5W</strong></td>
          <td><strong style="color:var(--success);">12V~26V (3S~6S航模电池直入!)</strong><br/>SLAM 典型功耗 <strong>5W ~ 7.5W</strong></td>
          <td>Type-C / GPIO 5V@3A~5A<br/>SLAM 典型功耗 <strong>5.5W ~ 8W</strong></td>
          <td>Type-C 5V@5A<br/>SLAM 典型功耗 <strong>6W ~ 9W</strong> (含SSD)</td>
          <td>Type-C 5V@4A~5A<br/>SLAM 典型功耗 <strong>6.5W ~ 9.5W</strong></td>
        </tr>

        <!-- 维度组 5：价格与外设短板排雷 -->
        <tr data-mcat="verdict">
          <td><strong>22. 16G 整套配齐参考价</strong></td>
          <td><strong>¥555 ~ ¥695</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(16G+64G CM5 + Nano-B底板)</span></td>
          <td><strong>¥480 ~ ¥650</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(核心板 + 嘉立创6层免费打样)</span></td>
          <td><strong style="color:var(--success);">¥565 ~ ¥615 (性价比冠军)</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(16G板 + 64G扣式eMMC + AC020)</span></td>
          <td><strong>¥650 ~ ¥750</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(16G板 + 64G eMMC，NVMe另配)</span></td>
          <td><strong>¥650 ~ ¥769</strong><br/><span style="font-size:11.5px;color:var(--text-muted);">(16G+64G核心板 + 原厂底板)</span></td>
        </tr>
        <tr data-mcat="verdict" style="background:rgba(251,191,36,0.07);">
          <td><strong>23. ⚠️ 拍板前必看短板排雷</strong></td>
          <td>🚨 <strong>实查原理图：15P 2-Lane非22P、3.3V上拉倒灌1.8V、5V直灌4V SYSIN、无Wi-Fi/USB3</strong>！免改板请直接淘汰此组合。</td>
          <td>🚨 唯一门槛是需花 <strong>5~7 天画一块微底板</strong>打样焊接（不适合明天就要上电看图）。</td>
          <td>🚨 面积 86×56mm、高 21mm，无板载固态槽、原理图P18 RTC默认空贴（需焊死eMMC+mSATA+双CAN选<strong>野火鲁班猫4-V1</strong>）。</td>
          <td>🚨 面积同样约 2.17 倍、高 20mm；<strong>CSI 非树莓派标准 22P 线序</strong>，需做转接线。</td>
          <td>🚨 90×66 标准底板 <strong>无板载Wi-Fi、CSI每口仅 2-Lane、GPIO为12P软排线座</strong>（飞线稍麻烦）。</td>
        </tr>
        <tr data-mcat="verdict">
          <td><strong>24. 🛒 淘宝 &amp; 📘 资料直达</strong></td>
          <td>
            <a href="https://www.taobao.com/list/item/aERULzhYb1g1ay9tZjRRY00vSnhmQT09.htm" target="_blank" style="color:var(--primary);font-weight:700;">🛒 Radxa CM5 ↗</a> ·
            <a href="https://www.taobao.com/list/product/cm4%E5%8D%83%E5%85%86.htm" target="_blank" style="color:var(--primary);font-weight:700;">🛒 Nano-B ↗</a><br/>
            <a href="https://docs.radxa.com/som/cm/cm5" target="_blank" style="color:var(--success);font-size:12px;">📘 CM5手册</a> ·
            <a href="https://www.waveshare.net/wiki/CM4-NANO-B" target="_blank" style="color:var(--success);font-size:12px;">📘 Nano原理图</a>
          </td>
          <td>
            <a href="https://s.taobao.com/search?q=ArmSoM+RK3588+%E6%A0%B8%E5%BF%83%E6%9D%BF" target="_blank" style="color:var(--primary);font-weight:700;">🛒 ArmSoM核心板 ↗</a><br/>
            <a href="https://docs.armsom.org/zh/armsom-lm7" target="_blank" style="color:var(--success);font-size:12px;">📘 LM7 DXF</a> ·
            <a href="docs/datasheets/EmbedFire_LubanCat5_BTB_Hardware_Spec_V1.1.2.pdf" target="_blank" style="color:var(--success);font-size:12px;">📄 底板参考PDF</a>
          </td>
          <td>
            <a href="https://s.taobao.com/search?q=%E7%91%9E%E8%8E%8E+ROCK+5C" target="_blank" style="color:var(--primary);font-weight:700;">🛒 ROCK 5C ↗</a> ·
            <a href="https://s.taobao.com/search?q=Radxa+AC020" target="_blank" style="color:var(--primary);font-weight:700;">🛒 AC020线 ↗</a><br/>
            <a href="https://docs.radxa.com/rock5/rock5c" target="_blank" style="color:var(--success);font-size:12px;">📘 官方原理图</a> ·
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
  <h3>表二：精选 5 款方案淘宝购买直达链接 &amp; 官方原理图资料总表（支持一键筛选）</h3>
  <div class="filter-bar">
    <button class="pill-btn active" onclick="filterSoms('all', this)">显示全部精选 5 款</button>
    <button class="pill-btn" onclick="filterSoms('ultra', this)">📏 极限火柴盒尺寸 (&lt;2400 mm²)</button>
    <button class="pill-btn" onclick="filterSoms('ready', this)">⚡ 免画 PCB 现货到手即用 (4款)</button>
    <button class="pill-btn" onclick="filterSoms('nvme', this)">💾 原生带 M.2 NVMe 固态录包 (2款)</button>
    <button class="pill-btn" onclick="filterSoms('som', this)">🧩 核心板+底板可演进架构 (3款)</button>
  </div>

  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>尺寸排名 &amp; 型号</th>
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
  <h3>表三：排雷附表——为什么淘汰其他常见瑞芯微芯片与网红超薄板？</h3>
  <div class="table-wrap" style="margin-bottom:0;">
    <table>
      <thead>
        <tr>
          <th>被淘汰型号 / 芯片</th>
          <th>表面诱人点</th>
          <th>一票否决硬伤（对照旋转雷达 + FAST-LIVO2 + SC233HGS 需求）</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Khadas Edge2 (RK3588S)</strong></td>
          <td>82×57.5×5.7mm 超薄卡片机</td>
          <td><strong>❌ 无板载有线千兆网口</strong>（接激光雷达还得拖个 USB 网卡累赘），且 16G 版售价高达 <strong>¥2000+</strong>，性价比极低。</td>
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
    short: "② 22Pin FPC 与主控板接口",
    layer: "相机模组 ↔ RK3588S 物理连接层",
    analogy: "把纤细相机排线精准送进 RK3588S 引脚的“高速立交桥”",
    detail: `
      <p>德创信 <code class="inline">DECXIN-3535V1</code> 底部 22Pin FPC 排线接入你选定的主控方案（<code class="inline">CM4-NANO-B</code> / 自绘刀片底板直接插 22Pin；<code class="inline">ROCK 5C</code> 通过官方 <code class="inline">AC020</code> 31P转22P排线直插）：主控提供一路干净的 <strong><code class="inline">3.3V</code></strong> 给相机板（相机板内置 LDO 自动转出 <code class="inline">2.8V/1.8V/1.2V</code> 并启动板载晶振），同时连通 <code class="inline">1.8V I2C</code>、<code class="inline">RST GPIO</code> 与 <code class="inline">4-Lane MIPI</code> 差分线。</p>
    `,
    cmd: "万用表必查：上电前确认 22Pin 的 Pin1 为 3.3V，Pin2/3 (SDA/SCL) 上拉在 1.8V，且 4Pin 同步座的 Pin1 (TRG) 已串 10kΩ+15kΩ 分压至 ≤1.98V！"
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
