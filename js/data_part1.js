window.PORTAL_DATA = window.PORTAL_DATA || {};

/* =========================================================================
 * Module 01: Project Architecture Lock — RK3588S (LubanCat-4 & Radxa 5C) × SC233HGS
 * ========================================================================= */
window.PORTAL_DATA.tab1 = `
<div class="page-header">
  <div class="kicker">Module 01 · Dual-Board Architecture &amp; SC233HGS Hardware Audit</div>
  <h2>全局定型：RK3588S 双主板（鲁班猫 4 V1 / 瑞莎 ROCK 5C）× 思特威 SC233HGS 纯净视觉架构</h2>
  <p>面向<strong>旋转激光雷达运行 FAST-LIVO / FAST-LIVO2</strong>：剥离多余外部 <code class="inline">BMI270</code> IMU，以大内存 <code class="inline">RK3588S</code> 为算力底座，全面锁定国产背照式全局快门主力 <strong><code class="inline">SmartSens SC233HGS</code></strong>。</p>
</div>

<div class="grid-4">
  <div class="stat-card">
    <div class="stat-label">双可选主控底座</div>
    <div class="stat-val">RK3588S</div>
    <div class="stat-sub">鲁班猫 4 V1 或 瑞莎 ROCK 5C (8/16GB)</div>
  </div>
  <div class="stat-card">
    <div class="stat-label">核心锁定传感器</div>
    <div class="stat-val">SC233HGS</div>
    <div class="stat-sub">1/2.6" BSI全局快门 · 裁 1200×1200 方形</div>
  </div>
  <div class="stat-card">
    <div class="stat-label">目标有效视场角</div>
    <div class="stat-val">137.5° × 137.5°</div>
    <div class="stat-sub">f=1.5mm 等距鱼眼 (或视元原装 117°×117°)</div>
  </div>
  <div class="stat-card">
    <div class="stat-label">雷达硬同步与防糊指标</div>
    <div class="stat-val">&lt; 0.5 ms 误差</div>
    <div class="stat-sub">无外部BMI270 · FSYNC触发 + STROBE中点</div>
  </div>
</div>

<div class="alert alert-danger">
  <div class="alert-title">🚨 开工三大定型铁律：为什么锁定【8GB+ RK3588S + 单颗 SC233HGS】，放弃 RK3568 与视元 RK3576 整机？</div>
  <div>
    <strong>1. 放弃 RK3568 与 2GB 小内存板（如视元 RK3576 EGO 整机）：</strong> FAST-LIVO2 需在内存中实时维护三维体素地图（VoxelMap / ikd-Tree）+ 旋转雷达高频点云去畸变缓存 + 直接法多尺度图像金字塔，实测内存常驻 <code class="inline">3GB ~ 5GB+</code>。视元 EGO 原装板仅有 <code class="inline">2GB LPDDR4X</code> 会直接内存溢出（OOM）崩掉，且 RK3568 仅 4×A55 算力不足；而 <strong>8GB/16GB 的 RK3588S（4×A76 大核 + 双核 RGA + ISP30）</strong> 是跑满 FAST-LIVO2 的黄金底座。<br/>
    <strong>2. 砍掉多余的外部 BMI270：</strong> 你的旋转激光雷达硬件系统本身已有核心惯导与时间同步控制板，再挂一颗外部相机 IMU 只会增加多余标定与时钟域混乱。相机只需做好一件事——<strong>听从旋转雷达发来的 <code class="inline">FSYNC</code> 硬件脉冲精准曝光，并通过 <code class="inline">LED STROBE</code> 回传真实曝光中点</strong>！<br/>
    <strong>3. 跨代 ISP 预警（ISP30 vs ISP39）：</strong> RK3588S 内置 <strong>ISP30 (rkisp v3.0)</strong>，而 RK3576 内置 <strong>ISP39 (rkisp v3.9)</strong>，两代 <code class="inline">.json</code> 调优文件格式不互通！我们在【模块 06】为你准备好了针对 RK3588S <code class="inline">ISP30</code> 的全套破局方案。
  </div>
</div>

<div class="card">
  <h3>一、从算法物理本质理解：旋转雷达 + FAST-LIVO 究竟需要什么样的相机？</h3>
  <p>服务于<strong>旋转激光雷达 + FAST-LIVO2</strong>，相机不是用来拍风景大片，而是一台<strong>“空间高精度线性光度计”</strong>，必须满足以下 5 条硬性物理约束：</p>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>物理维度</th>
          <th>普通消费级/安防相机表现</th>
          <th>旋转雷达 + SC233HGS 方案设计标准</th>
          <th>违反后果</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>1. 快门曝光机制</strong></td>
          <td>卷帘快门（Rolling Shutter）：首尾行曝光相差 15~30ms</td>
          <td><strong>SC233HGS 全局快门（SmartGS-2 Plus）</strong>：全靶面 230 万像素同一微秒起止曝光</td>
          <td>旋转或机动时产生“果冻斜切畸变”，激光点云投影到边缘永远对不齐，VIO 发散。</td>
        </tr>
        <tr>
          <td><strong>2. 视场角与长宽比</strong></td>
          <td>16:9 宽屏针孔镜头（对角 110°，垂直仅 60°~75°）</td>
          <td><strong>寄存器居中裁取 <code class="inline">1200×1200</code> 正方形 + <code class="inline">f=1.5mm</code> 等距鱼眼（137.5°×137.5°）</strong></td>
          <td>垂直视场太窄导致上下大量激光点落入盲区；宽屏两侧超广角还会拍进雷达自身支架遮挡。</td>
        </tr>
        <tr>
          <td><strong>3. 硬件时间同步</strong></td>
          <td>软件自由出流，靠 ROS <code class="inline">Time::now()</code> 打接收戳（抖动 15~30ms）</td>
          <td><strong>雷达同步脉冲入 <code class="inline">FSYNC (D3)</code> + 捕获 <code class="inline">LED STROBE (A7)</code> 曝光中点</strong></td>
          <td>360°/s 旋转下仅 10ms 偏差就会造成 3.6° 空间错位（10 米外激光点错位 63 厘米，点云重影）。</td>
        </tr>
        <tr>
          <td><strong>4. 单帧曝光与线性度</strong></td>
          <td>暗处自动拉长快门至 20~33ms，或开启折线宽动态 HDR</td>
          <td><strong>严格锁死曝光上限 ≤ 3~4ms + 保持 61.5dB 纯线性模式（禁开 Knee HDR！）</strong></td>
          <td>长曝光造成旋转运动拖影；折线 HDR 扭曲灰度斜率，直接破坏直接法光度不变性假设。</td>
        </tr>
        <tr>
          <td><strong>5. 暗光信噪比</strong></td>
          <td>前照式小底芯片短曝光下漆黑一片、噪点爆炸</td>
          <td><strong>BSI 背照式 3.0μm 大像元（灵敏度高达 <code class="inline">9650 mV/lux·s</code>）</strong></td>
          <td>即使把曝光锁死在 3ms 以内，室内走廊与地下车库依然能拍出清晰梯度角点。</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="grid-2">
  <div class="card">
    <h3>二、两大 RK3588S 主控底座方案对比（鲁班猫 4 V1 vs 瑞莎 ROCK 5C/5B）</h3>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>评估维度</th>
            <th>🐱 野火 鲁班猫 4 V1 (v1r1, RK3588S)</th>
            <th>⚡ 瑞莎 Radxa ROCK 5C / 5B (RK3588S/88)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>适用前提</strong></td>
            <td>你手头已有鲁班猫底座，或需要极其抗振的工业扣合连接</td>
            <td><strong>追求最快零画板落地</strong>，买现货配件当天拼装通电</td>
          </tr>
          <tr>
            <td><strong>板载 CSI 物理插座</strong></td>
            <td>3 路松下 <code class="inline">AXE530127D</code>（30Pin 0.4mm 双排 BTB 母座）</td>
            <td><code class="inline">31Pin 0.3mm FPC</code> 翻盖座（配官方 <strong><code class="inline">AC020</code> 转接排线</strong> 秒变树莓派 22Pin 4-Lane 座！）</td>
          </tr>
          <tr>
            <td><strong>对接 SC233HGS 方式</strong></td>
            <td>嘉立创免费打样一块 20×18mm 小转接板：<code class="inline">30P BTB 公头</code> ↔ <code class="inline">22P FPC</code>（或视元同轴 BTB）+ <code class="inline">2P</code> 雷达同步座</td>
            <td><strong>完全免画 PCB！</strong> 瑞莎主板 ➔ 官方 <code class="inline">AC020</code> ➔ 德创信 <code class="inline">SC233HGS 22PIN-4L</code> 模组直插，仅飞一根 <code class="inline">FSYNC</code> 同步线</td>
          </tr>
          <tr>
            <td><strong>硬件避坑红线</strong></td>
            <td><strong>必须插背面 <code class="inline">CAM0</code>（<code class="inline">I2C1 + csi2_dcphy0</code>）！</strong> 严禁插 v1r1 调换了复位脚的 <code class="inline">CAM2</code>；40Pin 原生带 2 路 CAN 可接雷达控制板</td>
            <td>22Pin 模组板载 <code class="inline">27MHz/24MHz</code> 有源晶振，设备树中<strong>勿开主控 MCLK 输出</strong>；确认模组 I2C 上拉为 1.8V</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="card">
    <h3>三、思特威 <code class="inline">SC233HGS</code> 模组三大采购形态体检</h3>
    <ul>
      <li><strong>形态 1：标准 22Pin-4L 刚性小板（如德创信 / 奥唯思，25×24mm M12 座）</strong>
        <br/>板上<strong>已自带 3 路 LDO（只需喂一路 3.3V）+ 板载晶振</strong>，标准 M12 螺纹可自由拧换 <code class="inline">f=1.5mm</code> 等距鱼眼镜头，且与瑞莎 <code class="inline">AC020</code> 转接排线天然契合！</li>
      <li><strong>形态 2：视元智能 EGO 拆机单颗极细同轴圆头子模组（Φ18mm 级 + 细圆线）</strong>
        <br/>淘宝客服已确认可单拆售卖（不买其 BMI270 和 RK3576 板）。<strong>AWG40 极细屏蔽同轴圆线</strong>可三维任意弯折穿过旋转雷达狭小轴承过线孔！原装 <code class="inline">206°×117°</code> 镜头在驱动裁切 <code class="inline">1200×1200</code> 后正好获得 <strong><code class="inline">117°×117°</code> 正方形无暗角画面</strong>（买前务必向客服要齐 BTB 引脚图与 RK3588 <code class="inline">ISP30 .json</code>）。</li>
      <li><strong>形态 3：黑白版（<code class="inline">-MS1NN00</code>）vs 彩色版（<code class="inline">-CS1NN00</code>）战略抉择</strong>
        <br/>两者引脚、寄存器、ID（<code class="inline">0xCB61</code>）100% 相同。<strong>若无需真彩渲染点云，强烈推荐黑白版（进光量高 3 倍 + 零 ISP 调色工作量）；若需真彩点云，选彩色版 + <code class="inline">IR650</code> 镜头！</strong></li>
    </ul>
  </div>
</div>
`;

/* =========================================================================
 * Module 02: Zero-to-One MIPI / ISP / V4L2 / RKAIQ Pipeline (Updated for SC233HGS)
 * ========================================================================= */
window.PORTAL_DATA.pipelineNodes = [
  {
    id: "p1",
    short: "① 鱼眼镜头与 SC233HGS 阵列",
    layer: "物理光学与硅片感光层",
    analogy: "230 万口同时开盖接雨水的背照式水井（带地下避光储水罐）",
    detail: `
      <p>光线穿过 <strong>M12 等距鱼眼镜头（彩色版必带 650nm IR-Cut 红外截止片）</strong> 聚焦在 <code class="inline">SC233HGS</code> 的 <code class="inline">1/2.6"</code> 硅片上。彩色版表面覆盖着 <strong><code class="inline">SBGGR10</code>（第一行 B G B G，第二行 G R G R）拜耳滤光片</strong>；黑白版则无滤光片直接接收全光谱光子。</p>
      <p><strong>全局快门硬同步瞬间：</strong> 当你的旋转雷达同步板往芯片 <strong>Pin D3 (<code class="inline">FSYNC</code>)</strong> 打入一个 1.8V 上升沿脉冲时，全图像素在同一微秒开始曝光积分（同时 Pin A7 <code class="inline">LED STROBE</code> 拉高）；几毫秒曝光结束瞬间，所有像素电荷同步转移进遮光存储节点锁死，再逐行经 10-bit ADC 数字化。</p>
    `,
    cmd: "硬件铁律：彩色相机镜头尾部必须带粉红色镀膜的 650nm IR-Cut 滤片，否则室外阳光下红外线穿透滤色片会导致全图发紫！"
  },
  {
    id: "p2",
    short: "② I2C 控制面 (0x30 / 0xCB61)",
    layer: "慢速寄存器配置总线 (400kHz)",
    analogy: "给传感器下发参数与开流口令的“1.8V 对讲机”",
    detail: `
      <p>传感器刚通电时默认躺在睡眠模式（<code class="inline">0x2100 = 0x00</code>），不会吐任何图像。RK3588S（鲁班猫 <code class="inline">CAM0</code> 为 <code class="inline">/dev/i2c-1</code>，瑞莎 <code class="inline">CAM1</code> 为 <code class="inline">/dev/i2c-3</code>）通过 <code class="inline">SCL / SDA</code> 读写 <code class="inline">SC233HGS</code> 的 16-bit 寄存器（默认 7位地址为 <strong><code class="inline">0x30</code></strong>，若 SID 脚拉高则为 <code class="inline">0x32</code>）。</p>
      <p><strong>I2C 干哪 5 件事？</strong> ① 读 <code class="inline">0x3107~0x3108</code> 验明正身（必须返回 <strong><code class="inline">0xCB61</code></strong>）；② 刷入 200 行初始化表配置 PLL 与 MIPI 车道数（<code class="inline">0x3018=0x7a</code> 为 4-Lane，<code class="inline">0x3a</code> 为 2-Lane）；③ 设窗口 <code class="inline">0x3208~0x3213</code> 裁出中心 <code class="inline">1200×1200</code>；④ 写 <code class="inline">0x3e03=0x0b</code> 关掉芯片内置自动曝光，改由主控通过 Group Hold（<code class="inline">0x3800</code>）每帧平滑调节曝光（<code class="inline">0x3e00~02</code>）与增益（<code class="inline">0x3e08~09</code>）；⑤ 写 <strong><code class="inline">0x2100=0x01</code></strong> 正式开流！<strong>切记：图像数据绝不走 I2C！</strong></p>
    `,
    cmd: "sudo i2cdetect -y -r 1   # 鲁班猫扫 i2c-1（瑞莎扫 i2c-3），看到 30 即代表供电+晶振+复位+I2C 四要素全通！"
  },
  {
    id: "p3",
    short: "③ MIPI CSI-2 与 D-PHY",
    layer: "高速差分物理层 & 协议层",
    analogy: "单向狂飙的 2/4 车道屏蔽运钞高速路",
    detail: `
      <p><code class="inline">SC233HGS</code> 把 10-bit RAW 原始像素打包成 MIPI CSI-2 长包（Data Type = <code class="inline">0x2B</code>），通过 1 对差分时钟线（<code class="inline">MCP/MCN</code>）+ 2 对或 4 对差分数据线（<code class="inline">MD0~MD3</code>）高速发往 RK3588S（单 Lane 最高支持 1.1Gbps，实测 4-Lane 跑 <code class="inline">270MHz DDR = 540Mbps/lane</code> 即可轻松跑满高帧率）。</p>
      <p><strong>排错关键：</strong> 每行开始前信号线会做 <code class="inline">LP-11 (1.2V) → LP-01 → LP-00 → HS (200mV差分)</code> 握手。如果驱动上报的 <code class="inline">V4L2_CID_LINK_FREQ</code>（如 270MHz）与芯片 PLL 实际输出速率不符，RK3588S 的 D-PHY 采样窗口对不准，就会在 <code class="inline">dmesg</code> 报 <code class="inline">err_sot_hs</code> 或卡死不出流！</p>
    `,
    cmd: "dmesg | grep -iE 'sc233|dphy|csi'   # 检查 Chip ID 0xcb61 识别日志与 D-PHY 高速同步状态"
  },
  {
    id: "p4",
    short: "④ VICAP (rkcif 采集器)",
    layer: "SoC 视频捕获接口层",
    analogy: "高速下口收费站（黑白相机可直接在此取图收工！）",
    detail: `
      <p><strong>VICAP（内核驱动名 <code class="inline">rkcif</code>）</strong> 是像素进入 RK3588S 后的第一站。它提供两条黄金路径：</p>
      <ol>
        <li><strong>路径 A（RAW / 黑白直通内存）：</strong> 直接把无损 <code class="inline">RAW10 / Y8</code> 写入 DDR（生成 <code class="inline">/dev/video0</code>）。<strong>如果你买的是黑白版 <code class="inline">SC233HGS-MS</code></strong>，根本不需要后面的彩色去马赛克，直接从这里就能拿到延迟最低、边缘最锐利的原生灰度图喂给 FAST-LIVO2！调试彩色版时也先从这里抓一帧验证硬件链路！</li>
        <li><strong>路径 B（<code class="inline">sditf</code> 内部总线直喂 ISP）：</strong> 彩色版通过芯片内部硬件直连通道零拷贝送入 <code class="inline">rkisp0_vir0</code>。</li>
      </ol>
    `,
    cmd: "media-ctl -p -d /dev/media0   # 检查 sc233hgs -> csi2_dcphy0/dphy0 -> mipi_csi2 -> rkcif 链路格式是否一致"
  },
  {
    id: "p5",
    short: "⑤ 硬件 RKISP v3.0 (ISP30)",
    layer: "SoC 专用硬件图像流水线",
    analogy: "0% CPU 占用的全自动洗印修图车间",
    detail: `
      <p>对于彩色版 <code class="inline">SC233HGS-CS</code>，RK3588S 内置的纯硬件 <strong>ISP30</strong> 流水线在零 CPU 消耗下依次执行：</p>
      <p><code class="inline">BLC 扣黑电平</code> → <code class="inline">DPCC 去坏点</code> → <code class="inline">BayerNR 空域降噪</code> → <code class="inline">AWB 白平衡增益</code> → <code class="inline">Demosaic 去马赛克</code>（按 <strong><code class="inline">SBGGR10</code></strong> 规则还原全彩 RGB）→ <code class="inline">CCM 3×3 色彩矩阵</code> → <code class="inline">Gamma</code> → 从 <strong><code class="inline">rkisp_mainpath</code>（单摄通常为 <code class="inline">/dev/video11</code>）</strong> 输出标准 <code class="inline">NV12</code> 图像。</p>
    `,
    cmd: "media-ctl -p -d /dev/media1   # 确认 rkisp0-subdev 输入 pad 为 SBGGR10_1X10 1200x1200"
  },
  {
    id: "p6",
    short: "⑥ rkaiq_3A_server 与 JSON",
    layer: "Linux 用户态 3A 守护进程",
    analogy: "看统计报表实时调快门与白平衡的“车间总工”",
    detail: `
      <p>硬件 <code class="inline">rkisp</code> 只管算像素，自己不会算“下一帧该用几毫秒曝光”。用户态后台服务 <strong><code class="inline">rkaiq_3A_server</code></strong> 读取 <code class="inline">/etc/iqfiles/sc233hgs_default_default.json</code> 配方表，每帧根据画面亮度直方图算出目标曝光（锁在 ≤4ms 内）与增益，通过 V4L2 控件回调 <code class="inline">sc233hgs.c</code> 写入芯片寄存器。</p>
    `,
    cmd: "ps -ef | grep rkaiq_3A_server   # 检查 3A 守护进程是否正常加载 /etc/iqfiles/sc233hgs_default_default.json"
  },
  {
    id: "p7",
    short: "⑦ V4L2 取流与 RGA 零拷贝",
    layer: "应用层接口与 2D 硬件引擎",
    analogy: "0.8ms 秒转 BGR8 并贴上雷达微秒戳的出货口",
    detail: `
      <p>ROS 采集节点从 <code class="inline">rkisp_mainpath</code>（彩色 NV12）或 <code class="inline">rkcif</code>（黑白灰度）通过 <code class="inline">DMABUF</code> 零拷贝拿到物理内存句柄，调用 RK3588S 内置 <strong>RGA 硬件加速核</strong> 在 0.8ms 内转为 <code class="inline">BGR8 / MONO8</code>，贴上由 <code class="inline">STROBE</code> 捕获到的真实曝光中点时间戳直接发布给 FAST-LIVO2！</p>
    `,
    cmd: "grep -l 'rkisp_mainpath' /sys/class/video4linux/video*/name   # 自动找出正确的 /dev/videoX 主输出节点"
  }
];

window.PORTAL_DATA.tab2 = `
<div class="page-header">
  <div class="kicker">Module 02 · Zero-to-One Pipeline Tutorial &amp; Engineering Scope</div>
  <h2>零基础必修课：一张交互拓扑图打通 MIPI / VICAP / RKISP / V4L2 / RKAIQ 全数据流</h2>
  <p>点击下方 7 个硬件/软件环节切换详解，建立从光线进鱼眼镜头到 ROS 发出 FAST-LIVO 话题的完整全景地图。</p>
</div>

<div class="card">
  <h3>一、交互式全链路数据流探索器（已全面按 RK3588S + SC233HGS 定制，点击节点查看）</h3>
  <div class="pipeline-flow" id="pipelineFlowBar"></div>
  <div id="pipelineDetailBox" class="card" style="margin-bottom:0; background:var(--bg-elev);"></div>
</div>

<div class="card">
  <h3>二、明确你的工程能力边界：做旋转雷达 FAST-LIVO，我到底“应该做到什么程度”？</h3>
  <div class="grid-3" style="margin-top:14px; margin-bottom:0;">
    <div class="stat-card" style="border-top: 3px solid var(--success);">
      <span class="badge badge-ok">Level 1 · 必须 100% 死磕到底</span>
      <h4 style="margin-top:10px;">物理链路稳定 + 雷达微秒级同步</h4>
      <ul style="padding-left:18px; font-size:13.5px; margin-bottom:0;">
        <li>选定瑞莎 <code class="inline">ROCK 5C + AC020</code> 免画板方案，或打样鲁班猫 4 V1 <code class="inline">CAM0</code> 小转接板。</li>
        <li>跑通 <code class="inline">sc233hgs.c</code>（验证 Chip ID <code class="inline">0xCB61</code>），实现 <strong><code class="inline">1200×1200</code> 居中方形裁剪</strong>，连续拷机 2 小时零丢帧。</li>
        <li>打通旋转雷达脉冲进 <strong><code class="inline">FSYNC</code>（严守 1.8V 分压！）+ <code class="inline">LED STROBE</code> 曝光中点计时</strong>，时间对齐误差 &lt; 0.5ms。</li>
      </ul>
    </div>
    <div class="stat-card" style="border-top: 3px solid var(--warn);">
      <span class="badge badge-warn">Level 2 · 聪明选路与“减法调优”</span>
      <h4 style="margin-top:10px;">ISP 只求光度干净线性、绝不炫技</h4>
      <ul style="padding-left:18px; font-size:13.5px; margin-bottom:0;">
        <li>若算法无需彩色点云，直接选 <strong><code class="inline">SC233HGS</code> 黑白版</strong> 跳过全部色彩标定！</li>
        <li>若用彩色版，拿到卖家或改制的 <code class="inline">ISP30 .json</code> 后只改 4 处：<strong>锁曝光上限 ≤ 4ms、关 3D 时域降噪 TNR、关旧镜头 LSC、降过度锐化</strong>。</li>
      </ul>
    </div>
    <div class="stat-card" style="border-top: 3px solid var(--danger);">
      <span class="badge badge-err">Level 3 · 坚决不碰的无底洞</span>
      <h4 style="margin-top:10px;">省下 2 个月无用功</h4>
      <ul style="padding-left:18px; font-size:13.5px; margin-bottom:0;">
        <li><strong>不需要</strong>接任何外部 <code class="inline">BMI270</code> 相机 IMU（直接用激光雷达侧高精 IMU）。</li>
        <li><strong>不需要</strong>开启芯片片上 <code class="inline">Knee Point HDR</code> 或多帧合成 HDR（破坏光度线性度）。</li>
        <li><strong>不需要</strong>搭光学暗室从零跑瑞芯微 <code class="inline">RKISP Tuner</code> 标定全套色卡。</li>
      </ul>
    </div>
  </div>
</div>
`;

/* =========================================================================
 * Module 03: Deep CMOS Sensor Encyclopedia (SC233HGS Datasheet + Analogies + Calc)
 * ========================================================================= */
window.PORTAL_DATA.cmosTopics = [
  {
    short: "① BSI 背照式 & 全局快门暗仓",
    badge: "SC233HGS 手册 P2 / P32",
    analogy: "把每个像素想象成一口接雨水的【水井】，芯片里的金属电线就像井口上方的【铁栅栏】；全局快门则是在每口井旁边多挖了一个避光的【地下储水罐】。",
    detail: `
      <div class="grid-2" style="margin-bottom:12px;">
        <div style="padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-elev);">
          <h4 style="margin:0 0 8px;color:var(--primary);">为什么 BSI（背照式）暗光强得多？</h4>
          <p style="margin:0;font-size:13.5px;">老式 <strong>FSI（前照式）</strong> 把金属走线架在感光硅片正上方，光子还没进井就被电线弹走 25%~35%；而 <code class="inline">SC233HGS</code> 采用 <strong>SmartGS®-2 Plus 背照式（BSI）</strong>，把晶圆翻面磨薄到几微米，所有电线藏在井底背面，光子无遮挡直灌井底！因此灵敏度高达 <strong><code class="inline">9650 mV/lux·s</code></strong>，绿光峰值量子效率（QE，光子变电子的概率）超过 <strong>90%</strong>。</p>
        </div>
        <div style="padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-elev);">
          <h4 style="margin:0 0 8px;color:var(--success);">全局快门（Global Shutter）的微观原理</h4>
          <p style="margin:0;font-size:13.5px;">卷帘快门没有储水罐，只能拿勺子从第 1 行舀到第 1200 行（耗时 15~30ms，旋转时垂直柱子全歪成斜线）；全局快门在每个 <code class="inline">3.0μm×3.0μm</code> 像素内塞进一个避光电容（Storage Node）：<strong>230 万口井同一微秒开盖接光 2ms → 同一微秒关盖把电荷倒进暗仓锁死</strong> → MIPI 再慢慢排队读出，彻底消灭运动果冻效应！</p>
        </div>
      </div>
    `,
    regNote: "关键概念：GSE（全局快门效率）代表暗仓防漏光能力，SC233HGS 在室外强光高速旋转下也不会在暗仓产生寄生拖尾。"
  },
  {
    short: "② 1/2.6\" 靶面冷知识 & 边界像素",
    badge: "SC233HGS 手册 P2 / P22 / P23 / P33",
    analogy: "“1/2.6 英寸”不是拿尺子量出来的，而是上世纪玻璃电视摄像管留下的“16mm 行话”；而 1928×1208 多出来的 8 行 8 列，就像铺马赛克瓷砖留的【收边保护砖】。",
    detail: `
      <ul>
        <li><strong>破解传感器靶面“16mm 法则”：</strong> 千万别按 <code class="inline">25.4mm ÷ 2.6 = 9.77mm</code> 算靶面！光学界沿用真空管外径标准，<strong>1 英寸光学靶面对角线约等于 16mm</strong>。实算 <code class="inline">SC233HGS</code>：宽 <code class="inline">1920 × 3.0μm = 5.76mm</code>，高 <code class="inline">1200 × 3.0μm = 3.60mm</code>，对角线 <code class="inline">√(5.76² + 3.60²) = 6.79mm</code>（若裁成 <code class="inline">1200×1200</code> 正方形，感光区为 <code class="inline">3.60×3.60mm</code>，对角线 <code class="inline">5.09mm</code>）！</li>
        <li><strong>为什么手册写 <code class="inline">1928H × 1208V</code>，默认输出却是 <code class="inline">1920 × 1200</code>？</strong> 看手册第 22 页图 1-15：四周各围了 <strong>4 行 / 4 列 Active Border（边界保护像素）</strong>。因为彩色去马赛克需要参考周围 3×3 邻居像素，最外圈若无邻居就会算错发紫，所以默认寄存器从 <code class="inline">(8, 8)</code> 起读，输出干净的 <code class="inline">1920 × 1200</code>。</li>
        <li><strong>手册第 33 页小字里的标定秘密：</strong> CSP 封装物理中心与感光阵列中心天生偏移 <code class="inline">(4.8μm, -50.2μm)</code>（约 17 像素），所以你用 Kalibr 标定出的光心 <code class="inline">(cx, cy)</code> 不等于 <code class="inline">(600, 600)</code> 是完全正常的物理现象！</li>
      </ul>
    `,
    regNote: "窗口寄存器：宽度 {0x3208,0x3209}=0x0780(1920)，高度 {0x320a,0x320b}=0x04b0(1200)，默认起点 {0x3210~13}=(8, 8)。"
  },
  {
    short: "③ 彩色 Bayer (BGGR) vs 黑白 Mono",
    badge: "SC233HGS 手册 P21 / P34",
    analogy: "彩色传感器像给每个像素戴上了只透红、绿或蓝光的【单色墨镜】（挡掉 2/3 进光量）；黑白传感器则是【摘掉所有墨镜】，所有光子照单全收！",
    detail: `
      <div class="grid-2" style="margin-bottom:10px;">
        <div style="padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-elev);">
          <h4 style="margin:0 0 8px;color:var(--warn);">彩色版 <code class="inline">SC233HGS-CS1NN00</code>（Bayer SBGGR10）</h4>
          <p style="margin:0;font-size:13.5px;">顶层铺设 2×2 红绿蓝滤光片（排列为 <strong><code class="inline">BGGR</code></strong>）。经 RKISP 插值后可给激光雷达三维点云染上真彩色；缺点是必须配 RK3588 <code class="inline">ISP30 .json</code> 且镜头必带 <code class="inline">IR650</code> 滤光片。<strong>裁剪铁律：</strong> 窗口起点偏移量必须是<strong>偶数</strong>（如 <code class="inline">+360</code>），若偏移奇数像素会导致红蓝反色！</p>
        </div>
        <div style="padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-elev);">
          <h4 style="margin:0 0 8px;color:var(--primary);">黑白版 <code class="inline">SC233HGS-MS1NN00</code>（原生 Mono）</h4>
          <p style="margin:0;font-size:13.5px;">无滤色片损耗，<strong>暗光进光量是彩色版的 2.5~3 倍</strong>，每个像素都是真实物理边缘（无去马赛克涂抹），对 FAST-LIVO2 直接法图像梯度跟踪极其友好，而且<strong>彻底省掉白平衡（AWB）与色彩矩阵调试</strong>！</p>
        </div>
      </div>
    `,
    regNote: "为什么 V0.2 手册 P34 只写了 MS1NN00？因为思特威先流片黑白版(-MS)建档，再同晶圆加滤色片出彩色版(-CS)，两者硬件引脚寄存器 100% 一致。"
  },
  {
    short: "④ CRA 主光线角 15° 与鱼眼配镜",
    badge: "SC233HGS 手册 P2 / P32",
    analogy: "鱼眼镜头就像一个【大口漏斗】：漏斗上口敞开到 140°~206° 接四面八方的雨水（FOV），但漏斗下嘴收缩变直，水滴进井口时几乎是垂直落下的（CRA ≤ 15°）！",
    detail: `
      <ul>
        <li><strong>彻底分清物方 FOV 与像方 CRA：</strong> 手册写的 <code class="inline">CRA = 15°</code> 不是限制你只能买 15° 窄角镜头！<strong>FOV</strong> 是镜头前组镜片往外看世界的张角；而 <strong>CRA（主光线入射角）</strong> 是光线穿过镜头最后一片镜片、射向硅片表面微透镜（Microlens）的夹角。</li>
        <li><strong>失配后果：</strong> 如果把超薄手机镜头（CRA 高达 30°+）拧到工业芯片上，斜射光线会串入隔壁像素，造成画面四周死黑暗角与左红右绿偏色（Color Shading）。而标准工业 <code class="inline">1/2.5"</code> M12 鱼眼镜头后组属于准远心设计，边缘 CRA 普遍在 <code class="inline">7°~14°</code>，与 <code class="inline">SC233HGS</code> 的 <code class="inline">15°</code> 完美契合！</li>
      </ul>
    `,
    regNote: "手册 P32 图 4-2：靶面中心 0mm 处 CRA=0°，到最外角 3.396mm 处 CRA 线性增至 15.0°。"
  },
  {
    short: "⑤ 线性动态范围 vs 折线 HDR 禁忌",
    badge: "SC233HGS 手册 P2 / P27 / P28",
    analogy: "普通线性模式像【刻度均匀的直筒量杯】；折线宽动态（Knee Point HDR）则像【上半截突然变成大敞口盆的怪量杯】——水不会溢出，但刻度比例彻底乱了！",
    detail: `
      <ul>
        <li><strong>动态范围对比：</strong> <code class="inline">SC233HGS</code> 默认线性模式动态范围为 <code class="inline">61.5 dB</code>；开启片上 <strong>Knee Point HDR（多斜率折线曝光）</strong> 后可达 <code class="inline">91.5 dB</code>（注：视元 EGO 宣传页写的 120dB 是指主控 ISP 支持上限，而非传感器自身）。</li>
        <li><strong>⚠️ FAST-LIVO2 黄金禁令：严禁开启 Knee Point HDR！</strong> 直接法视觉里程计依赖严苛的线性光度模型，一旦开启折线压缩，同一特征点随旋转进入亮区时灰度梯度发生非线性突变，直接干扰雅可比求导！保持默认<strong>线性模式 + 最大曝光锁在 ≤ 4ms</strong> 才是正道。</li>
      </ul>
    `,
    regNote: "手册勘误：手册 P2 写的“内置 ISP”仅指片上基础 AEC/坏点校正（无彩色去马赛克），P18 出现的 YUV422 字样系初稿笔误，P21 证实仅输出纯 RAW。"
  },
  {
    short: "⑥ 三路电源 (2.8/1.8/1.2V) & 1.8V烧片红线",
    badge: "SC233HGS 手册 P8 / P10 / P30",
    analogy: "芯片里住着三个工种：【2.8V 模拟抽水工】（最怕电源脏产生水波纹）、【1.8V 门卫接线员】（最怕 3.3V 高压烧坏嗓子）、【1.2V 数字会计】（低压高速打包）。",
    detail: `
      <ul>
        <li><strong><code class="inline">AVDD = 2.8V</code>（模拟电，28.5mA）：</strong> 给感光阵列和模拟放大器供电，必须用高纹波抑制比（PSRR）LDO，否则图像会出现水平滚动横纹。</li>
        <li><strong><code class="inline">DOVDD = 1.8V</code>（I/O 接口电，0.7mA）：</strong> 决定 <code class="inline">SCL/SDA/XSHUTDN/FSYNC</code> 电平。<strong>🚨 烧片红线（手册 P30 表 3-1）：引脚最高耐压仅为 <code class="inline">DOVDD + 0.3V = 2.1V</code>！</strong> 你的旋转雷达同步板若输出 3.3V 脉冲，必须串 <code class="inline">10kΩ</code> + 对地 <code class="inline">15kΩ</code> 电阻分压至 <code class="inline">1.98V</code>（或 <code class="inline">10kΩ+12kΩ</code> 得 <code class="inline">1.8V</code>）才能进 <code class="inline">FSYNC</code>！</li>
        <li><strong><code class="inline">DVDD = 1.2V</code>（数字核电，70.4mA）：</strong> 给数字逻辑与 MIPI 发送器供电，满载总功耗仅 <strong><code class="inline">165.5 mW</code></strong>。</li>
      </ul>
    `,
    regNote: "如果是 22Pin 刚性板模组，板背已自带 3 颗 LDO，只需外部喂一路 3.3V；如果是裸排线/同轴头，需确认是否要在转接板上放这 3 颗 LDO。"
  },
  {
    short: "⑦ FSYNC 硬触发 & Group Hold 原子打包",
    badge: "SC233HGS 手册 P25 ~ P28",
    analogy: "外触发就像田径场上的【发令枪】（枪响全员起跑曝光）；Group Hold 就像【购物车合并结账】——防止改一半曝光寄存器导致画面突然爆闪！",
    detail: `
      <ul>
        <li><strong>外触发引脚对号入座（手册 P8 + P27）：</strong> 手册 P25 正文写的 <code class="inline">TRIGGER</code> 在 48-pin 封装上实际对应 <strong><code class="inline">FSYNC</code>（Pin 27 / D3）</strong> 或 <strong><code class="inline">EFSYNC</code>（Pin 13 / B5）</strong>，通过 <code class="inline">0x3224[4]</code> 选择，上升沿脉宽只需 ≥ 4 个时钟周期（~200ns），同步抖动容限精细到 <strong><code class="inline">40ns</code></strong>！同时 <strong><code class="inline">LED STROBE</code>（Pin 7 / A7）</strong> 原生输出曝光高电平窗口。</li>
        <li><strong><code class="inline">Group Hold (0x3800)</code> 原子生效：</strong> 曝光时间横跨 3 个寄存器（<code class="inline">0x3e00~02</code>），增益横跨 2 个寄存器（<code class="inline">0x3e08~09</code>）。用 <code class="inline">0x3800=0x00</code> 开始打包 → 写完 5 个寄存器 → <code class="inline">0x10</code> 封包 → <code class="inline">0x60</code> 在下一帧消隐期同一瞬间生效，彻底杜绝跨帧亮度撕裂！</li>
      </ul>
    `,
    regNote: "睡眠/开流寄存器特别提醒：SC233HGS 的开流寄存器是 0x2100（0x01 开流 / 0x00 睡眠），千万别照抄旧芯片写成 0x0100！"
  }
];

window.PORTAL_DATA.tab3 = `
<div class="page-header">
  <div class="kicker">Module 03 · Illustrated CMOS Encyclopedia &amp; Datasheet Decoder</div>
  <h2>CMOS 传感器深度百科：结合生活化比喻 +《SC233HGS 手册 V0.2》逐页破译与时序计算器</h2>
  <p>专门为你补齐相机光学与 CMOS 芯片底层功底——把数据手册里所有难懂术语、初版手册“前后矛盾处”以及帧率曝光公式一次讲透。</p>
</div>

<div class="card">
  <h3>一、点击切换：7 大 CMOS 核心概念生活化图解课堂（严格对应《SC233HGS 手册》页码）</h3>
  <div class="filter-bar" id="cmosTopicBar"></div>
  <div id="cmosTopicDetail" style="margin-top:14px;"></div>
</div>

<div class="grid-2">
  <div class="card">
    <h3>二、交互式 CMOS 时序实验室：<code class="inline">PIXCLK / HTS / VTS</code> 帧率与旋转模糊计算器</h3>
    <p style="font-size:13.5px;">CMOS 输出像素就像老式打字机：每敲完一行耗费 <strong>HTS</strong> 个像素时钟（含有效像素 + 行消隐），敲满 <strong>VTS</strong> 行（含 1200 有效行 + 帧消隐 VBLANK）就是一帧！拖动滑块直观感受寄存器如何决定帧率与旋转防抖：</p>

    <div class="ctrl-group">
      <label><span>像素时钟 PIXCLK (MHz，晶振经芯片 PLL 倍频产生)</span><strong id="lblCmosPclk">216 MHz</strong></label>
      <input type="range" id="cmosPclk" min="72" max="240" step="6" value="216" oninput="updateCmosCalc()" />
    </div>
    <div class="ctrl-group">
      <label><span>每行总时钟数 HTS (<code class="inline">0x320c~0d</code>，真机默认 0x0465=1125)</span><strong id="lblCmosHts">1125 clk</strong></label>
      <input type="range" id="cmosHts" min="1050" max="2400" step="25" value="1125" oninput="updateCmosCalc()" />
    </div>
    <div class="ctrl-group">
      <label><span>每帧总行数 VTS (<code class="inline">0x320e~0f</code>，1600行=120Hz，3200行=60Hz)</span><strong id="lblCmosVts">3200 rows</strong></label>
      <input type="range" id="cmosVts" min="1300" max="6500" step="50" value="3200" oninput="updateCmosCalc()" />
    </div>
    <div class="ctrl-group">
      <label><span>全局曝光时间 EXP (<code class="inline">0x3e00~02</code>，单位：毫秒)</span><strong id="lblCmosExp">2.0 ms</strong></label>
      <input type="range" id="cmosExp" min="0.2" max="15.0" step="0.2" value="2.0" oninput="updateCmosCalc()" />
    </div>
    <div class="ctrl-group">
      <label><span>旋转雷达/载体角速度 (deg/s，实时计算边缘拖影像素)</span><strong id="lblCmosOmega">120 °/s</strong></label>
      <input type="range" id="cmosOmega" min="10" max="600" step="10" value="120" oninput="updateCmosCalc()" />
    </div>

    <div id="cmosCalcResult" style="margin-top:12px;"></div>
  </div>

  <div class="card">
    <h3>三、《SC233HGS 数据手册 V0.2》5 处“看起来和宣传页不一样”的真相速查表</h3>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>手册页码与现象</th>
            <th>为什么看起来矛盾 / 对不上？</th>
            <th>真实工程结论</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>P32 / P34</strong><br/>只写了 <code class="inline">Mono</code> 黑白料号</td>
            <td>这份是 2023.02 早期预览手册，当时先录入了黑白版 <code class="inline">-MS1NN00</code></td>
            <td>同晶圆还有彩色版 <strong><code class="inline">-CS1NN00</code></strong>，引脚与寄存器完全一致，买前向客服指明黑白或彩色即可</td>
          </tr>
          <tr>
            <td><strong>P2 / P18 vs P21</strong><br/>写内置 ISP 与 <code class="inline">YUV422</code></td>
            <td>V0.2 套用自家安防芯片模板留下的<strong>文字笔误</strong></td>
            <td>看 P21 硬件寄存器表：物理上<strong>仅输出纯 <code class="inline">RAW8/10/12</code></strong>，彩色必须走 RK3588S 的硬件 RKISP</td>
          </tr>
          <tr>
            <td><strong>P2 / P22 / P23</strong><br/><code class="inline">1928×1208 @ 120fps</code></td>
            <td>四周各含 4 行/列插值保护边；120fps 为 4-Lane 极限帧率</td>
            <td>默认窗口 <code class="inline">0x0780×0x04b0</code> 出来就是标准 <strong><code class="inline">1920×1200</code></strong>；视元四目为控 4W 功耗主动降到了 30fps</td>
          </tr>
          <tr>
            <td><strong>P8 vs P25 / P27</strong><br/>引脚表找不到 <code class="inline">TRIGGER</code></td>
            <td>P25 正文用了通用逻辑名，物理焊球名字叫 <code class="inline">FSYNC / EFSYNC</code></td>
            <td>用寄存器 <code class="inline">0x3224[4]</code> 选择 <strong>Pin D3 (<code class="inline">FSYNC</code>)</strong> 或 <strong>Pin B5 (<code class="inline">EFSYNC</code>)</strong> 接雷达脉冲即可</td>
          </tr>
          <tr>
            <td><strong>P2 / P32</strong><br/><code class="inline">CRA = 15°</code> 怎么配 206° 镜</td>
            <td>混淆了镜头外侧视场角（FOV）与镜头后片射向硅片的夹角（CRA）</td>
            <td>鱼眼镜头前组把 200° 光线折弯准直后，射入硅片边缘恰好在 <code class="inline">10°~15°</code> 内，完美兼容</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>
`;
