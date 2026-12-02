window.PORTAL_DATA = window.PORTAL_DATA || {};

/* =========================================================================
 * Module 04: Step-by-Step Ultra-Small SoM+Carrier Wiring, Multimeter Check & Custom Micro-PCB Guide
 * ========================================================================= */
window.PORTAL_DATA.sc233BoardPlans = {
  som_nano: {
    title: "方案 A（免画大底板工业强振王 · 85 × 56 mm）：野火 鲁班猫 4-V1 + 20×18mm 30P转22P被动片 + 德创信 DECXIN-3535V1",
    tag: "🛡️ 焊死eMMC + mSATA录包 + 双CAN + 实焊RTC (附原NO.1排雷)",
    summary: "比 ROCK 5C 还短 1mm (85×56mm)！主板焊死 eMMC、背面可插 mSATA 固态盘录百GB点云包、自带双路 CAN 与实焊 RTC；仅需嘉立创 ¥0 打样一块指甲盖大小 (20×18mm) 的 2 层纯连线相机转接片！（注：原微雪 CM4-NANO-B 因原厂原理图实查为 15Pin 2-Lane + 3.3V上拉 + 5V灌4V 已淘汰排雷）",
    hwSteps: `
      <ol style="padding-left:18px;font-size:13.5px;margin:0;">
        <li><strong>为什么替换掉微雪 CM4-NANO-B？</strong> 实查 <a href="docs/datasheets/Waveshare_CM4_NANO_B_Schematic.pdf" target="_blank" style="color:var(--primary);">CM4-NANO-B 原理图</a> 发现其 <code class="inline">CSI0</code> 为 <code class="inline">15Pin 1.0mm</code> 2-Lane 且 <code class="inline">CM-R1/R2</code> 强拉 <code class="inline">3.3V</code> 倒灌 1.8V 芯片，同时把 5V 直灌进 <code class="inline">Radxa CM5</code> 的 4.0V <code class="inline">VCC_SYSIN</code>，因此不画底板时改用同为银行卡级的 <strong>野火 鲁班猫 4-V1 (<code class="inline">85×56mm</code>)</strong> 或 <strong>瑞莎 ROCK 5C (<code class="inline">86×56mm</code>)</strong>。</li>
        <li><strong>嘉立创 ¥0 打样 20×18mm 相机小转接片（0芯片纯连线）：</strong> 正面放一颗松下 <code class="inline">AXE630124</code>（30Pin 0.4mm 公头）扣入鲁班猫背面 <strong><code class="inline">CAM0</code> 母座</strong>（⚠️严禁插 <code class="inline">CAM2</code>！）；背面放一颗 <code class="inline">22Pin 0.5mm 翻盖下接座</code>（<code class="inline">Pin1=3.3V</code>, <code class="inline">Pin2/3=I2C1_SDA/SCL 1.8V</code>, <code class="inline">Pin5=NC悬空</code>, <code class="inline">Pin6=GPIO1_A4</code>, <code class="inline">Pin8~21=DCPHY0 4-Lane</code>）+ 一颗 <code class="inline">4Pin 1.25mm 同步座</code>（板上顺手放好 <code class="inline">10kΩ+15kΩ</code> 0402 分压电阻接雷达 3.3V 脉冲！）。</li>
        <li><strong>mSATA 高速录包与双 CAN 接线：</strong> 在鲁班猫 4-V1 背面 <code class="inline">Mini PCIe</code> 槽装入一块半高/全高 <code class="inline">mSATA SSD</code>（5Gbps 高速录制未压缩点云+图像包）；40Pin 的 <code class="inline">Pin7/11 (CAN0)</code> 或 <code class="inline">Pin38/40 (CAN2)</code> 外接 3.3V CAN 收发器连飞控/底盘；独立 3Pin Debug 排针插串口调试器。</li>
        <li><strong>加载现成设备树：</strong> 直接编译加载本库预置的 <a href="rk_official_ref/lubancat4_cam0_sc233hgs_overlay.dts" target="_blank" style="color:var(--primary);">lubancat4_cam0_sc233hgs_overlay.dts</a>，配合 <code class="inline">sc233hgs_default_default.json</code> 一步出真彩画面！</li>
      </ol>
    `,
    dtsFile: "rk_official_ref/lubancat4_cam0_sc233hgs_overlay.dts"
  },
  opi_cm5: {
    title: "方案 B（原厂最小套装 + NVMe · 90 × 66 mm）：香橙派 OrangePi CM5 + 官方底板 + 德创信 DECXIN-3535V1",
    tag: "⭐ 100% 同品牌零兼容踩坑 · 原生支持 NVMe 录包",
    summary: "核心板与底板均出自香橙派原厂，90×66mm 内自带千兆+双2.5G网口、4路 CSI 与背面 M.2 NVMe 固态硬盘位，最适合高速录几百 GB 原始数据集。",
    hwSteps: `
      <ol style="padding-left:18px;font-size:13.5px;margin:0;">
        <li><strong>核心板与 NVMe 组装：</strong> 将 <code class="inline">OrangePi CM5</code> 扣入 <code class="inline">90×66mm</code> 官方底板正面 3 颗 100Pin BTB 座；底板背面装入一条 <code class="inline">M.2 2230/2242 NVMe SSD</code>（如 512GB，格式化为 ext4 专门挂载到 <code class="inline">/data/rosbags</code>）。</li>
        <li><strong>CSI 接口转接核对：</strong> 查看香橙派 CM5 底板原理图的 <code class="inline">CAM1~CAM4</code> 引脚定义表，若底板采用树莓派标准 22Pin 则直连，若为香橙派定制 24P/31P 定义，使用配套转接排线或 ¥0 嘉立创打样一块 <code class="inline">15×15mm</code> 纯铜线转接片对接德创信 <code class="inline">DECXIN-3535V1</code>。</li>
        <li><strong>网口分配超爽体验：</strong> 把旋转激光雷达静态 IP（如 <code class="inline">192.168.1.100</code>）插在原生千兆网口上，还能留出一个 2.5G 网口插笔记本电脑千兆 SSH 实时看 RViz2 三维点云！</li>
        <li><strong>硬同步接线：</strong> 同样使用德创信顶部 <code class="inline">4Pin 1.25mm</code> 座引出 <code class="inline">TRG</code>（严守 ≤1.8V 分压）与 <code class="inline">STRB</code> 接入底板扩展排针。</li>
      </ol>
    `,
    dtsFile: "rk_official_ref/rk3588s_som_sc233hgs_overlay.dts"
  },
  custom_blade: {
    title: "🥇 TOP 1（面积/体积双料极限王 · 46×51×9 mm, 21.1 cm³）：ArmSoM-LM7 或 Radxa CM5 + 零外扩 SLAM 专用微底板",
    tag: "🔪 体积比 ROCK 5C 省 79% · 零相机转接板 · 总重 ~28g",
    summary: "采用“顶面扣核心板、背面贴已知线序相机座+超薄千兆网变+电池降压”的 1:1 零外扩双面布局，彻底省掉立式 RJ45 与独立相机转接板！",
    hwSteps: `
      <ol style="padding-left:18px;font-size:13.5px;margin:0;">
        <li><strong>核心板选型：</strong> 追求圆形舱内径最小选 <code class="inline">ArmSoM-LM7 (45×50×4.5mm LGA, 5.0V供电)</code>；追求可插拔且<strong>核心板自带千兆 PHY (<code class="inline">RTL8211FS</code>)</strong> 选 <code class="inline">Radxa CM5 (55×40mm BTB, 4.0V供电)</code>。</li>
        <li><strong>零外扩双面布局（Bottom 面一板搞定）：</strong> 底板长宽做成 <code class="inline">46×51mm</code> 或 <code class="inline">55×42mm</code>！背面直接放置：① <strong>已知线序的相机同款母座</strong>（德创信 <code class="inline">22Pin 0.5mm</code> 或视元/合众同轴 <code class="inline">20Pin I-PEX</code>）+ <code class="inline">10kΩ+15kΩ</code> 0402 硬同步分压电阻（<strong>连独立相机转接片都省了！</strong>）；② <code class="inline">1.8mm 超薄网络变压器 (SG24001G) + GH1.25-8Pin 锁扣航插</code>（取代 14mm 高立式 RJ45）；③ <code class="inline">MP8759 12V~26V 电池宽压降压电路</code>！</li>
        <li><strong>调试接口引出：</strong> 边缘放一个 <code class="inline">GH1.25-6Pin</code> 调试口（合并引出 <code class="inline">USB2.0_OTG</code> 刷机线 + <code class="inline">UART2</code> 串口 + <code class="inline">MaskRom 短接点</code> + <code class="inline">GND</code>），飞行作业时拔掉调试线零赘肉！</li>
      </ol>
    `,
    dtsFile: "rk_official_ref/rk3588s_som_sc233hgs_overlay.dts"
  },
  khadas_edge2: {
    title: "🥈 TOP 2（免画主控底板超薄王 · 82.0×57.5×5.7 mm, 26.9 cm³）：Khadas Edge2 刀片一体单板",
    tag: "⚡ 现货唯一比 5C 体积小 73% · 5.7mm 极薄 · 板载 Wi-Fi 6E",
    summary: "坚决不画 RK 主控底板、且安装空间为厚度 <10mm 极扁夹层时的全网唯一成品单板！砍掉立式 RJ45 换来 5.7mm 超薄机身，自带焊死 32/64GB eMMC 与 3 路 4-Lane CSI。",
    hwSteps: `
      <ol style="padding-left:18px;font-size:13.5px;margin:0;">
        <li><strong>千兆激光雷达接入方式：</strong> 利用板边原生 <code class="inline">USB 3.1 Gen1 (5Gbps)</code> 口外挂一块微型 <code class="inline">RTL8153B USB3.0 转千兆网模块</code>（可拆壳走 GH1.25 细线）直连旋转激光雷达静态 IP，实测点云 UDP 吞吐稳如泰山。</li>
        <li><strong>相机与硬同步微转接片（嘉立创 ¥0 打样）：</strong> 对照 Edge2 官方原理图的 <code class="inline">CAM1~CAM3 (30Pin 0.5mm FPC, 原生 1.8V I2C/GPIO)</code> 与 <code class="inline">FPC IO 座 (PWM + 中断 GPIO)</code>，打一块 <code class="inline">20×18mm</code> 纯连线相机转接片（板上顺手放好 <code class="inline">10kΩ+15kΩ</code> TRG 分压电阻）。</li>
        <li><strong>供电与散热：</strong> 通过供电专用 <code class="inline">Type-C PD 口</code> 输入 5V~12V，板载自带 <code class="inline">4Pin PWM 风扇座</code> 与 <code class="inline">2Pin RTC 电池座</code>。</li>
      </ol>
    `,
    dtsFile: "rk_official_ref/rk3588s_som_sc233hgs_overlay.dts"
  },
  rock5c_sbc: {
    title: "方案 3/4（紧凑一体小单板 · 86×56mm / 89×56mm）：瑞莎 ROCK 5C (+ AC020) 或 香橙派 OrangePi 5 Pro",
    tag: "⚡ 原厂一体免底板 · 银行卡级高性价比",
    summary: "若安装仓放得下一张身份证大小（86×56×21mm）且后期无需自绘超薄底板，ROCK 5C 配官方 AC020 转接排线是最省钱省心的现货单板方案；需 M.2 NVMe 录包则选 89×56mm 的 OrangePi 5 Pro。",
    hwSteps: `
      <ol style="padding-left:18px;font-size:13.5px;margin:0;">
        <li><strong>必装扣式 eMMC 模块（防振动掉盘）：</strong> 无论买 <code class="inline">ROCK 5C</code> 还是 <code class="inline">OrangePi 5 Pro</code>，务必把 <code class="inline">64GB 扣式 eMMC 模块</code> 按紧在主板背面的 eMMC BTB 座上刷系统，不要只插弹簧 TF 卡上无人机/旋转云台！</li>
        <li><strong>ROCK 5C 免画板直插德创信 22Pin：</strong> 将瑞莎官方 <strong><code class="inline">AC020</code>（31Pin 0.3mm 转 22Pin 0.5mm 同面排线，¥20）</strong> 小头插进 <code class="inline">ROCK 5C</code> 的 CAM 座，大头直插德创信 <code class="inline">DECXIN-3535V1</code> 底部 22Pin 座，直接加载本库现成的 <code class="inline">radxa_rock5c_sc233hgs_overlay.dts</code> 即可出图！</li>
        <li><strong>OrangePi 5 Pro 扩展 NVMe 与转接 CSI：</strong> 在主板背面装入 <code class="inline">M.2 2280 NVMe SSD</code> 挂载为高速录包盘；对照香橙派原理图将板载 4-Lane CSI 转接至标准 22Pin 对接相机。</li>
        <li><strong>硬同步接线：</strong> 德创信顶部 <code class="inline">4Pin 1.25mm</code> 座的 <code class="inline">Pin1 (TRG)</code> 经 <code class="inline">10kΩ+15kΩ</code> 分压后接主板 40Pin 硬件 PWM/脉冲源，<code class="inline">Pin3 (STRB)</code> 接 40Pin 中断 GPIO，<code class="inline">Pin4</code> 共地。</li>
      </ol>
    `,
    dtsFile: "rk_official_ref/radxa_rock5c_sc233hgs_overlay.dts"
  }
};

window.PORTAL_DATA.pinout30 = [
  { pin: "22P-1",  name: "VCC3.3V",   type: "模组主供电",      volt: "3.3V",  dest: "接扩展底板 3.3V 电源轨（≥300mA）；相机板内自带 LDO 自动转出 2.8V/1.8V/1.2V！", warn: true },
  { pin: "22P-2",  name: "SDA",       type: "I2C 数据线",      volt: "1.8V",  dest: "接核心板对应 I2C_SDA；确认上拉在 1.8V 域（默认 7位从机地址 0x30）", warn: true },
  { pin: "22P-3",  name: "SCL",       type: "I2C 时钟线",      volt: "1.8V",  dest: "接核心板对应 I2C_SCL（400kHz 快速模式）", warn: true },
  { pin: "22P-4",  name: "GND",       type: "电源/信号地",     volt: "0V",    dest: "接底板完整参考地平面", warn: false },
  { pin: "22P-5",  name: "NC (CAM_CLK)",type: "悬空防打架!",   volt: "NC",    dest: "⚠️ 德创信 3535V1 板载有源晶振，Pin5 内部悬空；若自绘底板请勿灌入强时钟冲突！", warn: true },
  { pin: "22P-6",  name: "RST / NC",  type: "硬件复位使能",    volt: "1.8V",  dest: "接核心板 1.8V GPIO（对应设备树 reset-gpios，低电平复位、高电平工作）", warn: true },
  { pin: "22P-7",  name: "GND",       type: "差分屏蔽地",      volt: "0V",    dest: "包夹高速 MIPI 差分对的伴随回流地", warn: false },
  { pin: "22P-8",  name: "MDP3",      type: "MIPI Lane3+",     volt: "D-PHY", dest: "接核心板 MIPI_CSI_D3P（100Ω 差分阻抗，组内等长误差 ≤ 5mil）", warn: false },
  { pin: "22P-9",  name: "MDN3",      type: "MIPI Lane3-",     volt: "D-PHY", dest: "接核心板 MIPI_CSI_D3N", warn: false },
  { pin: "22P-10", name: "GND",       type: "差分屏蔽地",      volt: "0V",    dest: "伴随回流地", warn: false },
  { pin: "22P-11", name: "MDP2",      type: "MIPI Lane2+",     volt: "D-PHY", dest: "接核心板 MIPI_CSI_D2P", warn: false },
  { pin: "22P-12", name: "MDN2",      type: "MIPI Lane2-",     volt: "D-PHY", dest: "接核心板 MIPI_CSI_D2N", warn: false },
  { pin: "22P-13", name: "GND",       type: "差分屏蔽地",      volt: "0V",    dest: "伴随回流地", warn: false },
  { pin: "22P-14", name: "MCP",       type: "MIPI 时钟+",      volt: "D-PHY", dest: "接核心板 MIPI_CSI_CLKP（核心基准时钟对，两侧必须有完整 GND 包地）", warn: true },
  { pin: "22P-15", name: "MCN",       type: "MIPI 时钟-",      volt: "D-PHY", dest: "接核心板 MIPI_CSI_CLKN", warn: true },
  { pin: "22P-16", name: "GND",       type: "差分屏蔽地",      volt: "0V",    dest: "伴随回流地", warn: false },
  { pin: "22P-17", name: "MDP1",      type: "MIPI Lane1+",     volt: "D-PHY", dest: "接核心板 MIPI_CSI_D1P", warn: false },
  { pin: "22P-18", name: "MDN1",      type: "MIPI Lane1-",     volt: "D-PHY", dest: "接核心板 MIPI_CSI_D1N", warn: false },
  { pin: "22P-19", name: "GND",       type: "差分屏蔽地",      volt: "0V",    dest: "伴随回流地", warn: false },
  { pin: "22P-20", name: "MDP0",      type: "MIPI Lane0+",     volt: "D-PHY", dest: "接核心板 MIPI_CSI_D0P（主数据通道 0 正极）", warn: true },
  { pin: "22P-21", name: "MDN0",      type: "MIPI Lane0-",     volt: "D-PHY", dest: "接核心板 MIPI_CSI_D0N（主数据通道 0 负极）", warn: true },
  { pin: "22P-22", name: "GND",       type: "电源/屏蔽地",     volt: "0V",    dest: "⚠️ 上电前必测 Pin1 与 Pin22 无反接！（防同向/反向 FPC 排线插反把 3.3V 短到地）", warn: true },
  { pin: "4P-1",   name: "TRG (FSYNC)",type: "顶部座·外触发入", volt: "1.8V!", dest: "🚨 接雷达同步触发脉冲！若脉冲源为 3.3V，必须经 10kΩ(串)+15kΩ(对地) 分压至 ≤1.98V！", warn: true },
  { pin: "4P-2",   name: "VSYNC",     type: "顶部座·帧同步",   volt: "1.8V",  dest: "帧场同步信号（单目被动硬触发模式下可悬空不接）", warn: false },
  { pin: "4P-3",   name: "STRB",      type: "顶部座·曝光窗出", volt: "1.8V",  dest: "输出像素真实曝光高电平！接核心板 1.8V GPIO 双边沿中断（若接 3.3V MCU 可加电平转换）", warn: true },
  { pin: "4P-4",   name: "GND",       type: "顶部座·同步共地", volt: "0V",    dest: "必须与旋转雷达同步控制板及核心板底板可靠共地！", warn: true }
];

window.PORTAL_DATA.tab4 = `
<div class="page-header">
  <div class="kicker">Module 04 · Step-by-Step Hardware Wiring, Multimeter Pre-Flight &amp; Custom Ultra-Mini Carrier Tutorial</div>
  <h2>手把手硬件与微底板实战：德创信 <code class="inline">SC233HGS</code> 逐针接线、万用表防烧体检与零外扩底板画法</h2>
  <p>从认清物理连接器、核对 <code class="inline">22Pin + 4Pin</code> 每一根针，到上电前 5 分钟万用表实测，再到手把手教你画出火柴盒级 <code class="inline">46×51mm / 55×42mm</code> 专用底板。</p>
</div>

<div class="card">
  <h3>一、3 秒钟认清核心板与相机之间的 3 种物理连接器形态</h3>
  <div class="grid-3" style="margin-bottom:0;">
    <div class="stat-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong style="color:var(--primary);">① 核心板↔底板：0.4mm 高密 BTB / LGA</strong>
        <span class="badge">DF40C-100 / LGA506</span>
      </div>
      <svg viewBox="0 0 320 90" style="width:100%;height:80px;background:var(--code-bg);border-radius:8px;padding:4px;">
        <rect x="45" y="14" width="230" height="62" rx="5" fill="none" stroke="#64748b" stroke-width="2"/>
        <rect x="58" y="24" width="204" height="42" rx="3" fill="#1e293b" stroke="#38bdf8"/>
        <g fill="#fbbf24">
          <rect x="70" y="16" width="4" height="10"/><rect x="84" y="16" width="4" height="10"/><rect x="98" y="16" width="4" height="10"/><rect x="112" y="16" width="4" height="10"/><rect x="126" y="16" width="4" height="10"/><rect x="140" y="16" width="4" height="10"/><rect x="154" y="16" width="4" height="10"/><rect x="168" y="16" width="4" height="10"/><rect x="182" y="16" width="4" height="10"/><rect x="196" y="16" width="4" height="10"/><rect x="210" y="16" width="4" height="10"/><rect x="224" y="16" width="4" height="10"/><rect x="238" y="16" width="4" height="10"/>
          <rect x="70" y="64" width="4" height="10"/><rect x="84" y="64" width="4" height="10"/><rect x="98" y="64" width="4" height="10"/><rect x="112" y="64" width="4" height="10"/><rect x="126" y="64" width="4" height="10"/><rect x="140" y="64" width="4" height="10"/><rect x="154" y="64" width="4" height="10"/><rect x="168" y="64" width="4" height="10"/><rect x="182" y="64" width="4" height="10"/><rect x="196" y="64" width="4" height="10"/><rect x="210" y="64" width="4" height="10"/><rect x="224" y="64" width="4" height="10"/><rect x="238" y="64" width="4" height="10"/>
        </g>
        <text x="160" y="49" text-anchor="middle" font-size="11" fill="#e2e8f0">CM5 采用 3×100P BTB (合高仅 1.5~3.0mm)</text>
      </svg>
      <p style="font-size:12.5px;color:var(--text-muted);margin:8px 0 0;">核心板靠 3~4 颗百脚 BTB 垂直扣在扩展底板上，或通过 LGA 焊盘直接贴片在底板上。</p>
    </div>

    <div class="stat-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong style="color:var(--success);">② 底板↔德创信相机：22Pin 0.5mm FPC</strong>
        <span class="badge badge-ok">树莓派5/Nano标准4L</span>
      </div>
      <svg viewBox="0 0 320 90" style="width:100%;height:80px;background:var(--code-bg);border-radius:8px;padding:4px;">
        <text x="12" y="32" font-size="11" fill="#38bdf8">底部 22Pin (传4L图像+供电)</text>
        <rect x="165" y="18" width="138" height="20" rx="2" fill="#1e293b" stroke="#38bdf8"/>
        <line x1="171" y1="28" x2="297" y2="28" stroke="#38bdf8" stroke-width="10" stroke-dasharray="3,2.6"/>
        <text x="12" y="68" font-size="11" fill="#34d399">顶部 4Pin 1.25mm (硬触发!)</text>
        <rect x="165" y="54" width="76" height="20" rx="3" fill="#1e293b" stroke="#34d399"/>
        <circle cx="177" cy="64" r="3.5" fill="#fbbf24"/><circle cx="194" cy="64" r="3.5" fill="#fbbf24"/><circle cx="211" cy="64" r="3.5" fill="#fbbf24"/><circle cx="228" cy="64" r="3.5" fill="#fbbf24"/>
      </svg>
      <p style="font-size:12.5px;color:var(--text-muted);margin:8px 0 0;">德创信 <code class="inline">DECXIN-3535V1</code> 把高速 MIPI 与硬同步物理分离，免转接、零干扰！</p>
    </div>

    <div class="stat-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong style="color:var(--warn);">③ 备选穿轴方案：20Pin I-PEX 极细同轴</strong>
        <span class="badge badge-warn">合众恒跃/视元细圆线</span>
      </div>
      <svg viewBox="0 0 320 90" style="width:100%;height:80px;background:var(--code-bg);border-radius:8px;padding:4px;">
        <rect x="20" y="25" width="48" height="40" rx="4" fill="#1e293b" stroke="#fbbf24" stroke-width="1.8"/>
        <text x="44" y="49" text-anchor="middle" font-size="10" fill="#fbbf24">20P座</text>
        <path d="M68,45 C120,10 190,80 250,45" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
        <path d="M68,45 C120,10 190,80 250,45" fill="none" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="4,4"/>
        <circle cx="275" cy="45" r="22" fill="#1e293b" stroke="#34d399" stroke-width="2"/>
        <circle cx="275" cy="45" r="10" fill="#0f172a" stroke="#38bdf8"/>
        <text x="160" y="82" text-anchor="middle" font-size="11" fill="#cbd5e1">仅当相机需穿过 &lt;4mm 细圆孔时备选</text>
      </svg>
      <p style="font-size:12.5px;color:var(--text-muted);margin:8px 0 0;">若扁平 FPC 不便过孔，可在自绘底板上放一颗 <code class="inline">20Pin I-PEX (20525-020E)</code> 接同轴头。</p>
    </div>
  </div>
</div>

<div class="card">
  <h3>二、交互式芯片解剖：任何 <code class="inline">SC233HGS</code> 模组内部永远只有这“4 捆核心信号线”（点击按钮高亮）</h3>
  <div class="filter-bar">
    <button class="pill-btn active" onclick="hlSchemGroup('all', this)">显示全部芯片焊球</button>
    <button class="pill-btn" onclick="hlSchemGroup('pwr', this)">① 供电与屏蔽地 (3.3V进→板载转2.8/1.8/1.2V)</button>
    <button class="pill-btn" onclick="hlSchemGroup('ctrl', this)">② I2C+时钟+XSHUTDN (1.8V慢速控制对讲机)</button>
    <button class="pill-btn" onclick="hlSchemGroup('mipi', this)">③ MIPI 4-Lane 差分对 (单向传 RAW10 图像)</button>
    <button class="pill-btn" onclick="hlSchemGroup('sync', this)">④ 顶部 4Pin 硬同步 TRG / STRB (灵魂线！)</button>
  </div>
  <div id="schemPinGrid" style="display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:8px;margin-bottom:14px;"></div>
  <div id="schemGroupExplain" class="alert" style="margin:0;"></div>
</div>

<div class="card">
  <h3>三、重点主控接线实操一键切换指南（点击对应方案查看逐条接线动作）</h3>
  <div class="filter-bar">
    <button class="pill-btn" onclick="selectSc233Plan('custom_blade', this)">🥇 TOP 1: LM7/CM5 + 自绘微底板 (46×51×9mm 省79%)</button>
    <button class="pill-btn" onclick="selectSc233Plan('khadas_edge2', this)">🥈 TOP 2: Khadas Edge2 (5.7mm 超薄现货单板)</button>
    <button class="pill-btn" onclick="selectSc233Plan('som_nano', this)">🥉 TOP 3A: 野火鲁班猫 4-V1 (85×56mm 工业全能)</button>
    <button class="pill-btn active" onclick="selectSc233Plan('rock5c_sbc', this)">🥉 TOP 3B: 瑞莎 ROCK 5C + AC020 (22P零画板)</button>
    <button class="pill-btn" onclick="selectSc233Plan('opi_cm5', this)">6️⃣ 备选: 香橙派 CM5 + 原厂底板 (三网口+NVMe)</button>
  </div>
  <div id="sc233PlanBox" style="margin-top:14px;"></div>
</div>

<div class="card">
  <h3>四、德创信 <code class="inline">DECXIN-3535V1 (SC233HGS)</code> 底部 <code class="inline">22Pin</code> + 顶部 <code class="inline">4Pin</code> 逐针全表（画板/接线直接照抄！）</h3>
  <div class="filter-bar">
    <button class="pill-btn active" onclick="filterPins('all', this)">显示全部 26 根引脚 (22Pin FPC + 4Pin 同步座)</button>
    <button class="pill-btn" onclick="filterPins('warn', this)">⚡ 只看防烧片必核项 (电源方向 / 1.8V电平 / TRG分压)</button>
  </div>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>座号-针脚</th>
          <th>德创信图纸信号名</th>
          <th>信号属性</th>
          <th>电平域</th>
          <th>接核心板扩展底板位置 &amp; 防踩坑铁律</th>
        </tr>
      </thead>
      <tbody id="pinoutTableBody"></tbody>
    </table>
  </div>
</div>

<div class="grid-2">
  <div class="card">
    <h3>五、手把手保姆课 ①：通电前 5 分钟万用表“防烧板四步体检法”</h3>
    <p style="font-size:13.5px;">硬件装好后<strong>千万别急着插电</strong>！拿出一块数字万用表，按下面 4 步逐一打勾，可 100% 杜绝冒烟烧相机或烧核心板：</p>
    <div class="step-item">
      <div class="step-dot"></div>
      <strong>第 1 步（断电蜂鸣档）：核对 22Pin 软排线“同向/反向”没插反！</strong>
      <p style="margin:4px 0 0;font-size:13px;color:var(--text-muted);">表笔一头点相机小板电容或 <code class="inline">Pin1 (VCC3.3V)</code> 焊盘，另一头点底板 <code class="inline">3.3V</code> 测试点，<strong>必须蜂鸣导通</strong>！再测相机 <code class="inline">Pin1</code> 对 <code class="inline">Pin22 (GND)</code> 阻值，正常应在 <code class="inline">2kΩ</code> 以上（若为 0Ω 短路，立刻拔出检查是不是同向/异向排线用反了！）。</p>
    </div>
    <div class="step-item">
      <div class="step-dot"></div>
      <strong>第 2 步（不插相机先给底板上电）：实测 22Pin 座供电极性</strong>
      <p style="margin:4px 0 0;font-size:13px;color:var(--text-muted);">先拔掉相机，单独给底板上电，万用表直流电压档黑表笔接地，红表笔点底板 CSI 座给相机供电的那根针，读数必须稳定在 <strong><code class="inline">3.25V ~ 3.36V</code></strong>。</p>
    </div>
    <div class="step-item">
      <div class="step-dot"></div>
      <strong>第 3 步（直流电压档）：实测 <code class="inline">SDA / SCL</code> 静态上拉电压</strong>
      <p style="margin:4px 0 0;font-size:13px;color:var(--text-muted);">红表笔点底板 CSI 座的 <code class="inline">SDA</code> 和 <code class="inline">SCL</code>，静态电压应为 <strong><code class="inline">1.78V ~ 1.85V</code></strong>！若测出 <code class="inline">3.3V</code>，说明底板某处误接了 3.3V 上拉，必须摘除该上拉电阻，防止倒灌进 RK3588S 1.8V IO 域和相机 <code class="inline">DOVDD</code>！</p>
    </div>
    <div class="step-item">
      <div class="step-dot"></div>
      <strong>第 4 步（直流电压档）：实测顶部 4Pin <code class="inline">TRG</code> 分压输出</strong>
      <p style="margin:4px 0 0;font-size:13px;color:var(--text-muted);">让雷达同步板输出高电平（<code class="inline">3.3V</code>），测量经过 <code class="inline">10kΩ(串) + 15kΩ(对地)</code> 分压电阻后的中点电压，确认严格落在 <strong><code class="inline">1.80V ~ 1.98V</code></strong>（低于 <code class="inline">2.1V</code> 绝对上限）后，再插进相机顶部 4Pin 座！</p>
    </div>
  </div>

  <div class="card">
    <h3>六、手把手保姆课 ②：自绘“零外扩刀片级扩展底板”嘉立创 EDA 六步秘籍</h3>
    <p style="font-size:13.5px;">若你想做方案 C（把整机压到 <code class="inline">46×51×9mm</code> 或 <code class="inline">55×42×10mm</code>），打开嘉立创 EDA 专业版照着这 6 条画即可一次打样成功：</p>
    <ol style="padding-left:18px;font-size:13px;margin:0;">
      <li><strong>直接导入官方开源封装免手画：</strong> 选 <code class="inline">Radxa CM5 / ArmSoM</code> 直接下载官网 DXF 与立创/AD 库；选 <code class="inline">野火 BTB</code> 直接打开野火开源底板工程删掉 HDMI/声卡/屏幕电路（仅留核心板 4 颗 <code class="inline">DF40C-100DS</code> 母座，立创商城编号搜 <code class="inline">DF40C-100DS-0.4V</code>，选 <strong>1.5mm 或 3.0mm 低合高款</strong>）。</li>
      <li><strong>电源树极简且千万看准核心板电压：</strong> 香橙派 <code class="inline">OrangePi CM5</code> 吃 <strong><code class="inline">5.0V</code></strong>，而<strong>瑞莎 <code class="inline">Radxa CM5</code>（原理图 P3/P4 <code class="inline">Pin77~87</code>）与野火鲁班猫 4/5-BTB 核心板均要求吃 <code class="inline">4.0V (VCC_SYSIN / VCC4V0_SYS)</code></strong>！用一颗 <code class="inline">MP8759GD</code>（支持 12V~26V 电池直入，输出 8A 调至 4.0V/5.0V）出主电源，再加一颗超小 SOT23-5 的 <code class="inline">RT9013-33GB</code> 专供相机 <code class="inline">3.3V</code>。</li>
      <li><strong>砍掉 14mm 高 RJ45，改用超薄网变 + 航插：</strong> 若核心板内置千兆 PHY（如 Radxa/OrangePi CM5），底板背面只贴一颗 <code class="inline">1.8mm</code> 厚的微型千兆网络变压器（如 <code class="inline">SG24001G / HX5008NL</code>），次级 4 对差分线 <code class="inline">MDI0~3±</code> 直接连到边缘 <code class="inline">GH1.25-8Pin 卧贴锁扣座</code>，高度瞬间省掉 11mm！</li>
      <li><strong>选择嘉立创免费 6 层沉金板（盘中孔）：</strong> 板厚选 <code class="inline">1.0mm</code> 或 <code class="inline">1.2mm</code>，使用嘉立创 <code class="inline">3313</code> 标准叠层，第 2 层和第 5 层铺完整 GND 平面。</li>
      <li><strong>MIPI 4-Lane 100Ω 差分阻抗与等长规则：</strong> 在嘉立创阻抗神器算好线宽/间距（通常外层约 <code class="inline">4.2mil / 5.0mil</code>），<code class="inline">MCP/MCN</code> 与 <code class="inline">MD0~MD3</code> 共 5 对差分线尽量少打过孔，对内 P/N 等长误差控制在 <strong><code class="inline">≤ 5mil (0.127mm)</code></strong>，对间误差 <code class="inline">≤ 50mil</code>。</li>
      <li><strong>底板直焊 <code class="inline">4Pin</code> 同步保护电路：</strong> 在底板的 <code class="inline">4Pin 1.25mm</code> 同步座旁顺手放好 <code class="inline">10kΩ + 15kΩ</code> 0402 电阻和一颗 <code class="inline">PESD5V0</code> 防静电管，从此外部任何 3.3V 雷达线插上来都稳如泰山！</li>
    </ol>
  </div>
</div>
`;

/* =========================================================================
 * Module 05: Step-by-Step Flashing, Schematic Pin Lookup, Kernel Module & DTS Overlay Tutorial
 * ========================================================================= */
window.PORTAL_DATA.tab5 = `
<div class="page-header">
  <div class="kicker">Module 05 · Step-by-Step Kernel Driver &amp; Universal SoM Device Tree Tutorial</div>
  <h2>手把手驱动与设备树保姆教程：3 分钟查原理图、免重编内核极速编 <code class="inline">.ko</code> 与加载通用 DTS</h2>
  <p>换了任何一家超小 <code class="inline">RK3588S / RK3588</code> 核心板+扩展底板都完全通用！一步步教你从空板刷机、查原理图改 3 行参数，到 <code class="inline">v4l2-ctl</code> 成功抓出第一张 <code class="inline">1200×1200</code> 高清图。</p>
</div>

<div class="alert alert-success">
  <div class="alert-title">🎁 本仓库已为你备齐全套开箱即用源码（位于 <code class="inline">rk_official_ref/</code> 目录）：</div>
  <div>
    • <strong>通用核心板+底板设备树模板：</strong> <a href="rk_official_ref/rk3588s_som_sc233hgs_overlay.dts" target="_blank" style="color:var(--primary);font-weight:700;">rk3588s_som_sc233hgs_overlay.dts</a>（全文仅标星号的 <strong>3 行</strong> 需按你的底板原理图填写！）<br/>
    • <strong>真机实测 200 行初始化寄存器表：</strong> <a href="rk_official_ref/camemake_sc233hgs_regs.inc" target="_blank" style="color:var(--primary);">camemake_sc233hgs_regs.inc</a> + <a href="rk_official_ref/rk3588_sc233hgs_fastlivo_patches.h" target="_blank" style="color:var(--primary);">rk3588_sc233hgs_fastlivo_patches.h</a>（含 <code class="inline">1200×1200</code> 方形裁剪与 <code class="inline">TRG/STRB</code> 寄存器组）<br/>
    • <strong>瑞芯微 Linux 6.1 标准 V4L2 驱动壳模板：</strong> <a href="rk_official_ref/sc132gs_rk6.1.c" target="_blank" style="color:var(--primary);">sc132gs_rk6.1.c</a>（带完整 <code class="inline">RKMODULE_GET_MODULE_INFO</code> 接口）
  </div>
</div>

<div class="card">
  <h3>第 1 步：新核心板到手——进入 MaskRom 烧录 Ubuntu 22.04 (Linux 6.1 BSP 内核)</h3>
  <p style="font-size:13.5px;">切记：一定要刷各核心板厂家基于 <strong>Rockchip 官方 Linux 5.10 或 Linux 6.1 BSP 内核</strong> 打包的 <code class="inline">Ubuntu 22.04 Server/Desktop</code> 镜像（<strong>不要刷主线 Mainline Linux 6.8+</strong>，主线内核尚无完整 <code class="inline">rkisp v3.0 + rkaiq_3A_server + librga</code> 硬件加速支持！）：</p>
  <div class="code-box">
    <div class="code-header"><span>PC 端通过 rkdeveloptool 一键烧写镜像到核心板 eMMC（Windows 可用 RKDevTool 图形工具）</span><button class="copy-btn" onclick="copyCode(this)">复制命令</button></div>
    <pre># 1. 按住底板上的 MaskRom 按键不放，插上 Type-C OTG 数据线到电脑并给底板上电，松开按键
# 2. 查看是否识别出 Maskrom 设备：
rkdeveloptool ld
# 期望输出：DevNo=1	Vid=0x2207,Pid=0x350b,LocationID=xxx	Maskrom

# 3. 先灌入厂家提供的引导 Loader，再把解压后的 Ubuntu 22.04 .img 写入板载 64GB eMMC：
rkdeveloptool db rk3588_spl_loader_v1.15.113.bin
rkdeveloptool wl 0x0 ubuntu-22.04-rockchip-6.1-arm64.img
rkdeveloptool rd   # 自动重启进入新系统！（串口调试器设 1500000 波特率 8N1 即可看到开机日志）</pre>
  </div>
</div>

<div class="card">
  <h3>第 2 步：3 分钟核心技能——从任意核心板/底板原理图 PDF 抠出“3 个必填 DTS 参数”</h3>
  <p style="font-size:13.5px;">不同厂家的核心板（瑞莎 CM5、香橙派 CM5、野火 BTB、ArmSoM）只是把 RK3588S 的引脚引到了底板不同座子上。打开你所选底板的原理图 PDF，<kbd>Ctrl</kbd>+<kbd>F</kbd> 搜索摄像头座位号（如 <code class="inline">CAM0 / J_CSI / FPC1</code>），只需抄下以下 <strong>3 个名字</strong>：</p>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>待查参数</th>
          <th>原理图网络标号长什么样？（真实例子）</th>
          <th>怎么翻译成设备树（DTS）语法？（手把手公式）</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>★1 I2C 总线号</strong></td>
          <td>例：<code class="inline">I2C3_SCL_M0</code> / <code class="inline">I2C3_SDA_M0</code><br/>或 <code class="inline">CAM0_I2C1_SCL</code></td>
          <td>看 <code class="inline">I2C</code> 后面的数字是几，设备树里就填 <code class="inline">&amp;i2c3</code>（或 <code class="inline">&amp;i2c1</code>）；同时还要确认 <code class="inline">pinctrl-0 = &lt;&amp;i2c3m0_xfer&gt;</code> 后缀（<code class="inline">_M0</code> 对应 <code class="inline">m0</code>，<code class="inline">_M2</code> 对应 <code class="inline">m2</code>）。</td>
        </tr>
        <tr>
          <td><strong>★2 复位 GPIO 号</strong></td>
          <td>例：<code class="inline">GPIO1_B3_d</code>（接相机 22Pin 的 Pin6 RST）</td>
          <td><strong>万能拆字公式：</strong> <code class="inline">GPIO&lt;组号&gt;_&lt;A/B/C/D&gt;&lt;0~7&gt;</code> ➔ 直接写成 <strong><code class="inline">&lt;&amp;gpio1 RK_PB3 GPIO_ACTIVE_LOW&gt;</code></strong>！<br/>（如需在命令行换算 Linux 编号：<code class="inline">组×32 + 端口(A=0,B=1,C=2,D=3)×8 + 序号</code>，如 <code class="inline">GPIO1_B3 = 32 + 8 + 3 = 43</code>）。</td>
        </tr>
        <tr>
          <td><strong>★3 MIPI PHY 节点</strong></td>
          <td>情况 A：<code class="inline">MIPI_DPHY0_RX_D0P..D3P</code><br/>情况 B：<code class="inline">MIPI_CSI0_RX_D0P..D3P</code> (DC-PHY)</td>
          <td>RK3588S 共有 2 组 <code class="inline">DC-PHY</code> 和 2 组纯 <code class="inline">D-PHY</code>：<br/>• 标 <code class="inline">DPHY0_RX</code> ➔ 链路填 <code class="inline">csi2_dphy0 → mipi2_csi2 → rkcif_mipi_lvds2</code><br/>• 标 <code class="inline">CSI0 / DCPHY0</code> ➔ 链路填 <code class="inline">csi2_dcphy0 → mipi0_csi2 → rkcif_mipi_lvds</code></td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="card">
  <h3>第 3 步：在核心板上直接编译 <code class="inline">sc233hgs.ko</code>（免搭建交叉编译环境，30 秒出模块！）</h3>
  <div class="alert alert-warn" style="margin-bottom:12px;">
    <strong>⚡ 驱动移植必守 3 条铁律：</strong> ① 开流/待机寄存器是 <strong><code class="inline">0x2100</code></strong>（<code class="inline">0x01</code> 开流 / <code class="inline">0x00</code> 睡眠，绝不是旧芯片的 <code class="inline">0x0100</code>！）；② 初始化表内必须含 <strong><code class="inline">{0x3e03, 0x0b}</code></strong> 关掉芯片内置自动曝光；③ 裁剪起点列偏移必须是<strong>偶数</strong>（<code class="inline">COL_START = 368 = 0x0170</code>），确保 <code class="inline">SBGGR10</code> 拜耳颜色顺序不乱！
  </div>

  <p style="font-size:13.5px;">RK3588S 本身就是强劲的 8 核 ARM64 电脑！你根本不需要在 x86 虚拟机里折腾交叉编译，直接把代码拷进核心板，装上 <code class="inline">linux-headers</code> 即可原地编译出 <code class="inline">sc233hgs.ko</code> 并装入系统自动加载：</p>
  <div class="code-box">
    <div class="code-header"><span>核心板终端：准备驱动目录 + 外部模块 Makefile + 一键编译安装</span><button class="copy-btn" onclick="copyCode(this)">复制完整编译步骤</button></div>
    <pre># 1. 安装当前运行内核对应的头文件与设备树编译器
sudo apt update &amp;&amp; sudo apt install -y build-essential device-tree-compiler i2c-tools v4l-utils media-ctl
sudo apt install -y linux-headers-$(uname -r)

# 2. 创建驱动工作目录，放入由本库 sc132gs_rk6.1.c + camemake_sc233hgs_regs.inc + 裁剪补丁合入的 sc233hgs.c
mkdir -p ~/sc233hgs_drv &amp;&amp; cd ~/sc233hgs_drv

# 3. 写入极简外部内核模块 Makefile（注意缩进必须是 TAB 键！）
cat &lt;&lt; 'EOF' &gt; Makefile
obj-m += sc233hgs.o
KDIR := /lib/modules/$(shell uname -r)/build
PWD  := $(shell pwd)

all:
	$(MAKE) -C $(KDIR) M=$(PWD) modules

install:
	sudo cp sc233hgs.ko /lib/modules/$(shell uname -r)/kernel/drivers/media/i2c/
	sudo depmod -a
EOF

# 4. 执行 6 线程极速编译并注册进系统内核模块树（开机将随设备树自动加载！）
make -j6
make install</pre>
  </div>

  <div class="code-box">
    <div class="code-header"><span>sc233hgs.c 核心寄存器与 1200×1200 裁剪 + 正比例线性增益回调精华代码</span><button class="copy-btn" onclick="copyCode(this)">复制驱动关键代码</button></div>
    <pre>#define SC233HGS_CHIP_ID            0xCB61   /* 读 0x3107=0xCB, 0x3108=0x61 */
#define SC233HGS_REG_CTRL_MODE      0x2100   /* 0x01: 唤醒出流, 0x00: 待机睡眠 */
#define SC233HGS_NAME               "sc233hgs"
#define SC233HGS_MBUS_FMT           MEDIA_BUS_FMT_SBGGR10_1X10 /* 黑白版改 MEDIA_BUS_FMT_Y10_1X10 */
#define SC233HGS_LINK_FREQ_270M     270000000ULL

/* 追加在 camemake_sc233hgs_regs.inc 末尾：居中裁取 1200×1200 正方形 */
static const struct regval sc233hgs_1200x1200_crop[] = {
    {0x3208, 0x04}, {0x3209, 0xB0}, /* WIN_WIDTH  = 1200 */
    {0x320a, 0x04}, {0x320b, 0xB0}, /* WIN_HEIGHT = 1200 */
    {0x3210, 0x01}, {0x3211, 0x70}, /* COL_START  = 368 (8 + 360 偶数偏移) */
    {0x3212, 0x00}, {0x3213, 0x08}, /* ROW_START  = 8    */
};

/* Group Hold (0x3800) 原子更新曝光（1/16行步进）与线性总增益（64 = 1.0x，匹配本库 JSON） */
static int sc233hgs_set_exp_and_gain(struct sc233hgs *s, u32 exp_lines, u32 gain_reg64) {
    u32 v = exp_lines &lt;&lt; 4;
    u8 coarse = 0x03, fine = 0x40;
    /* 将 RKAIQ 传入的线性 gain_reg64 (64~1016) 拆分为思特威 2x 阶梯粗调 0x3e08 + 细调 0x3e09 */
    if (gain_reg64 &lt; 128)      { coarse = 0x03; fine = gain_reg64; }        /* 1x ~ 2x   */
    else if (gain_reg64 &lt; 256) { coarse = 0x07; fine = gain_reg64 &gt;&gt; 1; }   /* 2x ~ 4x   */
    else if (gain_reg64 &lt; 512) { coarse = 0x0f; fine = gain_reg64 &gt;&gt; 2; }   /* 4x ~ 8x   */
    else                       { coarse = 0x1f; fine = gain_reg64 &gt;&gt; 3; }   /* 8x ~ 15.875x */

    sc233hgs_write_reg(s, 0x3800, 0x00); /* 开始原子打包 */
    sc233hgs_write_reg(s, 0x3e00, (v &gt;&gt; 16) &amp; 0x0f);
    sc233hgs_write_reg(s, 0x3e01, (v &gt;&gt; 8)  &amp; 0xff);
    sc233hgs_write_reg(s, 0x3e02,  v        &amp; 0xf0);
    sc233hgs_write_reg(s, 0x3e08, coarse);
    sc233hgs_write_reg(s, 0x3e09, fine);
    sc233hgs_write_reg(s, 0x3800, 0x10);
    return sc233hgs_write_reg(s, 0x3800, 0x60); /* 下一帧消隐期同步生效 */
}</pre>
  </div>
</div>

<div class="card">
  <h3>第 4 步：修改 3 行参数，编译并挂载通用核心板设备树 <code class="inline">rk3588s_som_sc233hgs_overlay.dts</code></h3>
  <p style="font-size:13.5px;">打开本地 <a href="rk_official_ref/rk3588s_som_sc233hgs_overlay.dts" target="_blank" style="color:var(--primary);">rk3588s_som_sc233hgs_overlay.dts</a>，把第 2 步查到的 <code class="inline">★1 I2C号</code>、<code class="inline">★2 复位GPIO</code>、<code class="inline">★3 DPHY节点</code> 填进去，用 <code class="inline">dtc</code> 编译为 <code class="inline">.dtbo</code> 并挂载：</p>
  <div class="code-box">
    <div class="code-header"><span>编译通用 Overlay 并在瑞莎 / 香橙派 / 野火核心板上启用</span><button class="copy-btn" onclick="copyCode(this)">复制编译挂载命令</button></div>
    <pre># 1. 将通用 DTS 编译为二进制设备树插件 .dtbo（忽略 unit_address 警告）
dtc -@ -I dts -O dtb -o rk3588s-som-sc233hgs.dtbo rk3588s_som_sc233hgs_overlay.dts

# 2. 按核心板发行版放入对应 overlay 目录并开启，然后 sudo reboot 重启：
# ▶ 情况 A（瑞莎 Radxa CM5 Ubuntu / Debian）：
sudo cp rk3588s-som-sc233hgs.dtbo /boot/dtbo/
sudo u-boot-update   # 或运行 sudo rsetup -> Overlays -> Manage 勾选启用

# ▶ 情况 B（香橙派 OrangePi CM5 Ubuntu / Armbian）：
sudo cp rk3588s-som-sc233hgs.dtbo /boot/dtb/rockchip/overlay/
# 编辑 /boot/orangepiEnv.txt 加入一行：overlays=som-sc233hgs （注意去掉 rk3588s- 前缀）

# ▶ 情况 C（野火 / 友善 / 通用 extlinux 引导）：
sudo cp rk3588s-som-sc233hgs.dtbo /boot/overlays/
# 编辑 /boot/uEnv.txt 或 /boot/extlinux/extlinux.conf 的 fdtoverlays 行追加该 .dtbo，重启生效！</pre>
  </div>
</div>

<div class="card">
  <h3>第 5 步：开机验收“五关通关指令”与常见报错秒查字典</h3>
  <div class="code-box">
    <div class="code-header"><span>重启后依次跑这 4 条命令，全绿即代表底层驱动 100% 调通！</span><button class="copy-btn" onclick="copyCode(this)">复制验收命令</button></div>
    <pre># 关口 1：确认 I2C 已绑定驱动（地址 0x30 处显示 UU 代表已被 sc233hgs 驱动成功接管！）
sudo i2cdetect -y -r 3   # 把 3 换成你底板实际的 I2C 总线号

# 关口 2：确认内核成功读回思特威芯片身份证 0xCB61
dmesg | grep -i sc233hgs
# ✅ 正确输出：sc233hgs 3-0030: Detected SmartSens SC233HGS chip id 0xcb61

# 关口 3：核查 Media 硬件拓扑已打通到 rkisp0
media-ctl -p -d /dev/media0 | grep -E "entity|fmt"

# 关口 4：定位 rkisp_mainpath 节点并试抓 50 帧 1200x1200 图像看帧率！
MAIN_VID=$(grep -l "rkisp_mainpath" /sys/class/video4linux/video*/name | head -n1 | sed 's#/sys/class/video4linux/##;s#/name##')
v4l2-ctl -d /dev/$MAIN_VID --set-fmt-video=width=1200,height=1200,pixelformat=NV12 --stream-mmap=4 --stream-count=50</pre>
  </div>

  <div class="table-wrap" style="margin-top:14px;">
    <table>
      <thead>
        <tr>
          <th>终端报错现象</th>
          <th>99% 真实物理/配置原因</th>
          <th>1 分钟精准修复动作</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code class="inline">chip id mismatch</code> 或 <code class="inline">i2c read err -6 / -121</code></td>
          <td>相机没吃到 3.3V 电、22Pin 排线插反、I2C 号填错，或 <code class="inline">RST</code> 脚被拉低锁死在复位态</td>
          <td>先用 <code class="inline">i2cdetect -l</code> 遍历所有总线看哪路有 <code class="inline">30</code>；量相机小板 LDO 输出是否有 <code class="inline">2.8V/1.8V/1.2V</code>；检查 <code class="inline">reset-gpios</code> 极性。</td>
        </tr>
        <tr>
          <td>识别出 <code class="inline">0xcb61</code>，但 <code class="inline">v4l2-ctl</code> 卡住超时无帧返回</td>
          <td>① 误把开流寄存器写成 <code class="inline">0x0100</code>；② 误提前开了外触发 <code class="inline">0x3222=0x01</code> 却没给 <code class="inline">TRG</code> 喂脉冲；③ D-PHY 节点连错</td>
          <td>确认开流写 <code class="inline">0x2100=0x01</code>；首次调试务必设 <code class="inline">0x3222=0x00</code> 自发流模式；运行 <code class="inline">cat /proc/rkcif-mipi-lvds*</code> 看有无中断计数增长。</td>
        </tr>
        <tr>
          <td><code class="inline">dmesg</code> 狂刷 <code class="inline">err_sot_hs</code> / <code class="inline">crc error</code></td>
          <td>MIPI 高速差分线 P/N 画反、排线过长接触不良，或驱动 <code class="inline">link-frequencies</code> 与 PLL 速率不符</td>
          <td>缩短 22Pin FPC 排线至 <code class="inline">≤15cm</code> 并压紧翻盖扣；确认 DTS 与驱动均为 <code class="inline">270000000</code> (270MHz) 及 4-Lane (<code class="inline">0x3018=0x7a</code>)。</td>
        </tr>
        <tr>
          <td>能抓出图，但画面<strong>全紫红</strong>或<strong>死黑/惨绿</strong></td>
          <td>全紫红 = 镜头没带 IR650 或裁剪列偏移填了奇数；死黑/惨绿 = <code class="inline">rkaiq_3A_server</code> 没加载到对应 JSON！</td>
          <td>确认 <code class="inline">COL_START=368</code> 为偶数；进入【模块 06】复制本库 <code class="inline">sc233hgs_default_default.json</code> 到 <code class="inline">/etc/iqfiles/</code> 立马恢复真彩！</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
`;
