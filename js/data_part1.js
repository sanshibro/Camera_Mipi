window.PORTAL_DATA = window.PORTAL_DATA || {};

window.PORTAL_DATA.tab1 = `
<div class="page-header">
  <div class="kicker">Module 01 · Architecture &amp; Hardware Audit</div>
  <h2>全局定型：为什么锁死 RK3588S？鲁班猫 4 V1 (v1r1) 与德创信 AR0234 源码级体检</h2>
  <p>从你的最终目标（旋转激光雷达运行 FAST-LIVO / FAST-LIVO2）倒推嵌入式硬件、光学与驱动架构，彻底排除方向性试错。</p>
</div>

<div class="grid-4">
  <div class="stat-card">
    <div class="stat-label">推荐主控平台</div>
    <div class="stat-val">RK3588S</div>
    <div class="stat-sub">LubanCat-4 V1 (4×A76 + ISP30)</div>
  </div>
  <div class="stat-card">
    <div class="stat-label">首选传感器方案</div>
    <div class="stat-val">AR0234CS</div>
    <div class="stat-sub">全局快门 · 硬件裁 1200×1200 方形</div>
  </div>
  <div class="stat-card">
    <div class="stat-label">目标有效视场角</div>
    <div class="stat-val">137° × 137°</div>
    <div class="stat-sub">f=1.5mm 等距鱼眼 + 1:1 窗口裁剪</div>
  </div>
  <div class="stat-card">
    <div class="stat-label">时间同步与曝光指标</div>
    <div class="stat-val">&lt; 0.5 ms 误差</div>
    <div class="stat-sub">TRG/STRB 硬同步 · 曝光上限 ≤ 4ms</div>
  </div>
</div>

<div class="alert alert-danger">
  <div class="alert-title">🚨 开工第一铁律：主控直接定死【鲁班猫 4 V1 (RK3588S)】，彻底放弃 RK3568！</div>
  <div>
    <strong>原因 1（CPU 算力鸿沟）：</strong> FAST-LIVO / FAST-LIVO2 需要实时并发处理高频旋转雷达点云去畸变、体素地图（VoxelMap / ikd-Tree）更新以及<strong>直接法稀疏视觉光度误差最小化（Direct Photometric Alignment）</strong>。RK3568 仅有 4 颗顺序执行小核 Cortex-A55，单核浮点与内存带宽连点云预处理都会积压掉帧；而 <strong>RK3588S 拥有 4× Cortex-A76 乱序大核 + 4× Cortex-A55</strong>，单核性能是 A55 的 3~4 倍，港大 MARS 实验室原版代码已在 RK3588 系列上验证可实时流畅运行。<br/>
    <strong>原因 2（ISP 代际硬隔离）：</strong> RK3568 内置的是 <strong>ISP21 (rkisp v2.1)</strong>，而 RK3588S 内置的是 <strong>ISP30 (rkisp v3.0)</strong>。两代硬件 ISP 寄存器算子与标定结构完全不同！卖家发给你的 <code class="inline">rockchip-iqfiles-rk3588/ar0234_default_default.json</code> 内部节点明确写死为 <code class="inline">scene_isp30</code>，<strong>只能在 RK3588 / RK3588S 上加载，放到 RK3568 上会直接报错失效！</strong>
  </div>
</div>

<div class="card">
  <h3>一、从算法物理本质理解：旋转雷达 + FAST-LIVO 究竟需要什么样的相机？</h3>
  <p>很多新手做嵌入式相机开发时，容易把精力浪费在“怎么把画面调得像手机自拍一样漂亮”。但服务于<strong>旋转雷达 + FAST-LIVO2</strong>，相机本质上是一台<strong>“高精度空间光度测量仪”</strong>，必须满足以下 5 条物理约束：</p>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>物理维度</th>
          <th>普通消费级/安防相机表现</th>
          <th>旋转雷达 + FAST-LIVO 硬性要求</th>
          <th>违反后果</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>1. 快门曝光机制</strong></td>
          <td>卷帘快门（Rolling Shutter）：第 1 行与第 1200 行曝光时间相差 15~30ms</td>
          <td><strong>全局快门（Global Shutter）</strong>：全靶面百万像素在同一微秒瞬间起止曝光</td>
          <td>旋转或载体机动时产生“果冻斜切畸变”，激光点云投影到图像上永远对不齐边缘，VIO 直接发散。</td>
        </tr>
        <tr>
          <td><strong>2. 视场角与长宽比</strong></td>
          <td>16:9 宽屏针孔镜头（如对角 110°，实际垂直仅 60°~75°）</td>
          <td><strong>120°~150°(H) × 120°~150°(V) 近似方形 + 等距鱼眼投影</strong></td>
          <td>垂直 FOV 太窄会导致上下大量激光点落入视觉盲区无法着色与跟踪；而普通针孔镜头超过 110° 四角会极度拉伸糊化，必须用等距鱼眼（Equidistant Fisheye）。</td>
        </tr>
        <tr>
          <td><strong>3. 硬件时间同步</strong></td>
          <td>USB / CSI 自由出流，靠 ROS <code class="inline">Time::now()</code> 打接收时间戳（含 15~35ms 随机抖动）</td>
          <td><strong>硬件引脚外触发（TRG）+ 曝光中心反馈（STRB）</strong>，时间戳精度 &lt; 0.5ms</td>
          <td>旋转机构角速度极高（例如 360°/s 时 10ms 误差 = 3.6° 空间错位），点云颜色会严重重影错位（墙上的字贴到地上）。</td>
        </tr>
        <tr>
          <td><strong>4. 单帧曝光时长</strong></td>
          <td>进阴影/室内时自动曝光（AE）把快门拉长到 20ms~33ms 提亮画面</td>
          <td><strong>严格锁死最大曝光上限 ≤ 3ms ~ 5ms</strong>（暗处宁可提模拟增益 Gain）</td>
          <td>曝光 20ms 期间相机发生旋转位移，画面边缘全部运动模糊（Motion Blur），丢失所有高频图像梯度。</td>
        </tr>
        <tr>
          <td><strong>5. ISP 时域滤波</strong></td>
          <td>默认强开 3D 时域降噪（3DNR / TNR）和边缘强锐化</td>
          <td><strong>关闭 3DNR（防跨帧残影）、关闭旧镜头 LSC、减弱过度锐化</strong></td>
          <td>3DNR 会把上一帧图像残影叠加进当前帧，违反直接法 SLAM 的光度不变性假设（Photometric Invariance）。</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="grid-2">
  <div class="card">
    <h3>二、你手头的【德创信 DC-AR0234-65MM-2950V1】图纸深度体检</h3>
    <p>根据你提供的淘宝链接（¥267）及最新高清 CAD 规格图，拆解全部关键工程细节：</p>
    <ul>
      <li><strong>机械结构（完全满足“单层小板”要求）：</strong> 头部主体仅 <strong>20mm × 20mm</strong>（镜头座外框 17×17mm，两侧带安装耳总宽 29.5mm、孔心距 24.25mm），背面采用 <strong>0.3mm 钢片补强</strong>（非厚重双面 PCB），中间 65mm 长双面电磁屏蔽膜 FPC 软排线（可定制长度），尾部 <strong>30-Pin 0.5mm 间距金手指</strong>（宽 15.5mm，0.3mm PI 补强）。</li>
      <li><strong>核心优势（SLAM 救命引脚齐全）：</strong> 30-Pin 定义中原生引出了 <strong>Pin 28 <code class="inline">STRB</code>（闪光/曝光同步输出）</strong> 和 <strong>Pin 29 <code class="inline">TRG</code>（硬件外触发输入）</strong>，支持 4-Lane MIPI（Pin 7~20，也可在驱动中降为 2-Lane 运行）。</li>
      <li><strong>必须注意的硬件特征（无板载电源与晶振）：</strong> 这是一块<strong>纯裸 Sensor 软硬结合板</strong>——板上<strong>没有 LDO 稳压芯片，也没有有源晶振</strong>！必须在你的转接板上提供三路干净电源（<code class="inline">AVDD 2.8V</code>、<code class="inline">DOVDD 1.8V</code>、<code class="inline">DVDD 1.2V</code>）以及 <code class="inline">Pin 1 MCLK</code> 时钟！</li>
      <li><strong>长宽比与淘宝 5 款镜头的口径陷阱：</strong>
        <ul>
          <li>AR0234 原生分辨率为 <code class="inline">1920×1200</code>（16:10 宽屏），但<strong>支持片内寄存器窗口裁剪（ROI Windowing）</strong>！只需改 4 个寄存器裁取中心 <strong><code class="inline">1200×1200</code>（1:1 纯正方形，3.6×3.6mm）</strong> 或 <code class="inline">1400×1200</code>，完全不损失中心画质且帧率更高！</li>
          <li>淘宝页面里的 <strong>92度</strong>（81.6°×56.8°）、<strong>110度</strong>（即你新上传 PDF 图纸标注的 <code class="inline">6G1R EFL=2.8mm</code>，实测 <code class="inline">D:112° H:100° V:80°</code>）、<strong>123度</strong>（约 106°×72°）全是低畸变广角，<strong>垂直视场角只有 56°~80°，全部不达标！</strong></li>
          <li><strong>正确选配法：</strong> 询问客服淘宝选项中的 <strong>“200度镜头 / 200度全景镜头 / 175度镜头”</strong> 的具体焦距（EFL）与成像圈直径——只要其焦距在 <strong>1.4mm ~ 1.65mm</strong> 且成像圈 ≥ 5.2mm（带 650nm IR-Cut 滤光片），配合 <code class="inline">1200×1200</code> 裁剪即可直接获得 <strong>125°~147° × 125°~147° 正方形视场角</strong>！若店里鱼眼成像圈偏小，直接在淘宝单买一颗 M12 接口 <code class="inline">f=1.5mm</code> 1/2.5" 鱼眼镜头拧上即可（M12 标准螺纹通用）。</li>
        </ul>
      </li>
    </ul>
  </div>

  <div class="card">
    <h3>三、你使用的【野火 LubanCat-4 V1 (v1r1)】底座深度核查</h3>
    <p>对照你发的野火官方文档《2.2 LubanCat-4-V1》及我们拉取的野火官方 <code class="inline">LubanCat/kernel</code> 设备树源码：</p>
    <ul>
      <li><strong>板载 MIPI-CSI 物理座子：</strong> 共有 <code class="inline">CAM0</code>、<code class="inline">CAM1</code>、<code class="inline">CAM2</code> 三个摄像头接口，全部采用 <strong>松下 <code class="inline">AXE530127D</code>（2×15Pin = 30Pin，0.4mm 间距 BTB 板对板母座）</strong>，并非 30Pin 0.5mm FPC 座——因此<strong>物理上必须画一块指甲盖大小的 BTB 转 30Pin FPC 转接板</strong>！</li>
      <li><strong>🔥 v1r1 (LubanCat-4-V1) 硬件改动重大预警：</strong>
        <ul>
          <li><strong>改动 1（切勿踩坑 CAM2）：</strong> V1 版为了在 40Pin 排针上引出两路 CAN，把 <strong><code class="inline">CAM2</code> 接口的 <code class="inline">CAM3_PWDN</code> 和 <code class="inline">CAM3_RSTn</code> 调换到了 <code class="inline">GPIO3_A6</code> 和 <code class="inline">GPIO4_A0</code></strong>！而 <strong><code class="inline">CAM0</code>（挂载于 <code class="inline">I2C1</code>，复位 <code class="inline">GPIO1_A4</code>，连接 <code class="inline">csi2_dcphy0</code> 4-Lane）与 <code class="inline">CAM1</code>（挂载于 <code class="inline">I2C5</code>，复位 <code class="inline">GPIO4_A6</code>）完全没变！</strong> 所以我们<strong>统一优先插在 <code class="inline">CAM0</code> 接口开发</strong>，避开 V1/初版引脚差异！</li>
          <li><strong>改动 2（对你的旋转雷达大有裨益！）：</strong> V1 版的 <strong>40Pin 排针新增支持 5V 供电，并原生引出了 <code class="inline">CAN0_M0</code> 与 <code class="inline">CAN2_M0</code> 两路 CAN 总线</strong>！你的旋转雷达电机控制器或 STM32 硬同步板可以直接通过 40Pin 的 CAN / UART 与 RK3588S 通信取电！</li>
          <li><strong>改动 3（系统镜像要求）：</strong> 必须刷写野火 <strong>20240312 之后的新镜像</strong>（或执行 <code class="inline">sudo apt install linux-image-5.10.160 linux-headers-5.10.160</code> 升级内核，或使用 Kernel 6.1 SDK）。</li>
        </ul>
      </li>
      <li><strong>官方相机驱动现状：</strong> 鲁班猫官方只适配了 <code class="inline">ov8858 / imx415 / gc08a8 / gc2053 / gc4653</code> 五款卷帘快门相机，<strong>没有任何现成全局快门插件</strong>。我们需要把 Radxa 适配好瑞芯微框架的 <code class="inline">ar0234.c</code> 编译进鲁班猫内核，并编写 <code class="inline">CAM0</code> 设备树 Overlay。</li>
    </ul>
  </div>
</div>

<div class="card">
  <h3>四、RK3588S vs RK3568 全方位技术参数对决表</h3>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>对比项</th>
          <th>RK3588S（鲁班猫 4 V1 采用）</th>
          <th>RK3568</th>
          <th>对本项目的影响结论</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>CPU 架构与算力</strong></td>
          <td>4× Cortex-A76 (2.2~2.4GHz) + 4× Cortex-A55</td>
          <td>4× Cortex-A55 (2.0GHz)</td>
          <td><span class="badge badge-ok">RK3588S 完胜</span> FAST-LIVO2 刚需 A76 大核</td>
        </tr>
        <tr>
          <td><strong>硬件 ISP 版本</strong></td>
          <td><strong>RKISP v3.0 (ISP30)</strong>，双核总吞吐 48MP</td>
          <td>RKISP v2.1 (ISP21)，单核 8MP</td>
          <td><span class="badge badge-ok">RK3588S 完胜</span> 直接兼容 <code class="inline">ar0234_default_default.json</code></td>
        </tr>
        <tr>
          <td><strong>MIPI CSI 接口</strong></td>
          <td>2× DCPHY (4-Lane) + 1× DPHY (4-Lane/2×2-Lane)</td>
          <td>1× CSI 4-Lane (或拆 2×2-Lane)</td>
          <td>鲁班猫 4 V1 三路独立接口，后续还能扩双目/环视</td>
        </tr>
        <tr>
          <td><strong>2D 图像硬件加速</strong></td>
          <td>双核 RGA3 + RGA2（硬件秒转 NV12→BGR8 / 裁剪缩放）</td>
          <td>单核 RGA2</td>
          <td>零 CPU 占用完成 ROS 图像色彩空间转换</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
`;

window.PORTAL_DATA.pipelineNodes = [
  {
    id: "p1",
    short: "① 镜头与全局快门阵列",
    layer: "物理光学与硅片层",
    analogy: "同步开合的百万个微型水桶（接光子）",
    detail: `
      <p>光线穿过 <strong>M12 等距鱼眼镜头（+ 650nm 红外截止滤光片 IR-Cut）</strong> 聚焦在 AR0234 硅片上。彩色版 AR0234 每个 3.0μm 像素上方覆盖着 <strong>GRBG 拜耳（Bayer）彩色滤光片</strong>——即每个像素只能测量红、绿、蓝其中一种颜色的亮度。</p>
      <p><strong>全局快门（Global Shutter）核心原理：</strong> 不同于卷帘快门逐行曝光读取，AR0234 在每个像素旁边都做了一个遮光的<strong>模拟电荷存储节点（Storage Node）</strong>。当外部 <code class="inline">TRG</code> 引脚脉冲到来时，全图 230 万像素同时开始积分蓄水，曝光结束瞬间（比如 3ms 后），所有像素电荷在同一微秒内转移到遮光存储区，随后再慢慢逐行通过 ADC 读出——因此哪怕雷达高速旋转，拍出来的几何形状也绝对没有果冻扭曲！</p>
      <p><strong>为什么彩色相机必须带 650nm IR-Cut？</strong> CMOS 硅片对 700~950nm 近红外光极其敏感，如果不加红外截止片，太阳光/灯光里的红外线会同时穿透 R/G/B 滤光片，导致拍出来的树叶和黑衣服全部变成诡异的紫红色，神仙 ISP 也救不回来！</p>
    `,
    cmd: "硬件检查项：确认镜头带 650nm IR-Cut 滤光片；调好焦距后务必用 UV 胶/螺丝胶锁死 M12 螺纹防旋转振动跑焦！"
  },
  {
    id: "p2",
    short: "② I2C 控制面 & 寄存器",
    layer: "慢速控制总线 (400kHz)",
    analogy: "给相机下达工作指令的“对讲机”",
    detail: `
      <p>传感器刚上电时处于休眠待机态，不会自己吐出任何图像。RK3588S（鲁班猫 4 V1 的 <code class="inline">CAM0</code> 对应 <code class="inline">/dev/i2c-1</code>）通过 <strong>SCL / SDA 两根 1.8V 信号线</strong> 读写 AR0234 内部的 16-bit 寄存器（从机地址通常为 <code class="inline">0x10</code> 或 <code class="inline">0x18</code>，取决于模组地址脚接法）。</p>
      <p><strong>I2C 负责干什么？</strong> ① 上电时读 <code class="inline">0x3000</code> 校验芯片身份证（彩色版返回 <code class="inline">0x0A56</code>，黑白版返回 <code class="inline">0x1A56</code>）；② 配置 PLL 锁相环与 MIPI Lane 数；③ 设置采集窗口 <code class="inline">0x3002~0x3008</code>（如裁剪成 <code class="inline">1200×1200</code>）；④ 运行期间由 <code class="inline">rkaiq</code> 每帧动态改写曝光行数（<code class="inline">0x3012</code>）与模拟增益（<code class="inline">0x3060</code>）；⑤ 切换开流或外触发模式（<code class="inline">0x301A</code>）。<strong>注意：图像像素绝对不走 I2C！</strong></p>
    `,
    cmd: "sudo i2cdetect -y -r 1   # 扫描 CAM0 所在的 I2C1 总线，能扫出 0x10 或 0x18 说明供电+MCLK+复位全通！"
  },
  {
    id: "p3",
    short: "③ MIPI CSI-2 与 D-PHY",
    layer: "高速差分物理层 & 协议层",
    analogy: "单向狂飙的 4 车道运钞高速路",
    detail: `
      <p>ADC 转换出的 <strong>10-bit RAW（RAW10）</strong> 原始像素流数据量极大（<code class="inline">1920×1200×10bit×120fps ≈ 2.76 Gbps</code>），通过 <strong>MIPI CSI-2</strong> 高速差分线单向发往 RK3588S：</p>
      <ul>
        <li><strong>D-PHY（物理层）：</strong> 包含 1 对时钟差分线（<code class="inline">MCP/MCN</code>）和 2 对或 4 对数据差分线（<code class="inline">MDP/MDN</code>）。平时空闲时处于 1.2V 低功耗态 <strong>LP-11</strong>；每发送一行像素前，先执行 <code class="inline">LP-11 → LP-01 → LP-00</code> 握手序列切入 200mV 低摆幅高速差分态（<strong>HS Mode</strong>）。<strong>如果设备树里的 <code class="inline">link-frequencies</code>（如 450MHz）与驱动 PLL 不一致，RK3588S 的 D-PHY 时序锁不上，就会报 <code class="inline">err_sot_hs</code> 或一直黑屏超时！</strong></li>
        <li><strong>CSI-2 Host（协议层）：</strong> 内核里的 <code class="inline">mipi0_csi2</code> 硬件模块，负责把高速字节流按包头拆解还原成帧开始（FS）、帧结束（FE）和有效像素行。</li>
      </ul>
    `,
    cmd: "dmesg | grep -E 'csi|dphy|mipi'   # 查看 D-PHY 是否成功锁定时钟、有无 SOT/CRC 信号完整性报错"
  },
  {
    id: "p4",
    short: "④ VICAP (rkcif 采集器)",
    layer: "Linux 内核采集驱动层",
    analogy: "高速收费站与原始仓库",
    detail: `
      <p><strong>VICAP（Video Capture，内核驱动名叫 <code class="inline">rkcif</code>）</strong> 是瑞芯微芯片内部承接 CSI-2 数据的第一站（对应设备树节点 <code class="inline">rkcif_mipi_lvds</code>）。它有两条去向：</p>
      <ol>
        <li><strong>直写内存路径（Dump RAW / 黑白相机直通）：</strong> 通过 DMA 直接把未处理的 RAW10 / Y8 灰度图写进 DDR 内存（生成 <code class="inline">/dev/video0</code> 等节点）。如果是<strong>黑白相机</strong>，到这里就已经拿到完美灰度图了；调试彩色相机时，我们也常先从这里抓一帧 RAW 图验证 MIPI 硬件没问题！</li>
        <li><strong>直通 ISP 路径（<code class="inline">sditf</code> 硬件内部连线）：</strong> 通过芯片内部总线 <code class="inline">rkcif_mipi_lvds_sditf</code> 直接把 RAW 流喂给后面的 <code class="inline">rkisp0_vir0</code>，零内存拷贝进入 ISP！</li>
      </ol>
    `,
    cmd: "media-ctl -p -d /dev/media0   # 查看 Sensor -> csi2_dcphy0 -> mipi0_csi2 -> rkcif 链路拓扑"
  },
  {
    id: "p5",
    short: "⑤ 硬件 RKISP v3.0",
    layer: "SoC 专用图像硬件流水线",
    analogy: "全自动修图流水线车间（不占 CPU）",
    detail: `
      <p>RK3588S 内置强大的纯硬件 <strong>ISP30</strong> 电路，在不消耗一丁点 ARM CPU 算力的情况下，按像素流水线依次完成：</p>
      <p><code class="inline">BLC 扣黑电平</code>（消除暗电流底灰）→ <code class="inline">DPCC 去坏点</code> → <code class="inline">LSC 镜头暗角校正</code> → <code class="inline">BayerNR 拜耳域降噪</code> → <code class="inline">AWB Gain 白平衡增益</code> → <code class="inline">Debayer/Demosaic 去马赛克</code>（把单色马赛克插值还原为全彩 RGB！）→ <code class="inline">CCM 3×3 色彩校正矩阵</code>（把传感器偏绿的原色矫正为人眼标准色）→ <code class="inline">GOC 伽马校正</code> → <code class="inline">CSM 转 YUV</code> → <code class="inline">YNR/CNR/TNR 亮度彩度时域降噪</code> → <code class="inline">Sharp 锐化</code> → 从 <strong><code class="inline">rkisp_mainpath</code>（单摄默认 <code class="inline">/dev/video11</code>）</strong> 输出干净的 <code class="inline">NV12</code> 或 <code class="inline">UYVY</code> 图像！</p>
    `,
    cmd: "media-ctl -p -d /dev/media1   # 查看 rkisp0-subdev 输入输出格式（如 SGRBG10 1200x1200 -> YUYV8_2X8）"
  },
  {
    id: "p6",
    short: "⑥ rkaiq_3A_server 与 JSON",
    layer: "Linux 用户态守护进程",
    analogy: "盯着监控屏幕实时拧旋钮的“车间总工”",
    detail: `
      <p><strong>这是瑞芯微架构里新手最容易卡壳的地方！</strong> 为什么内核里已经有了 <code class="inline">rkisp</code> 驱动，直接用 <code class="inline">v4l2-ctl</code> 抓 <code class="inline">/dev/video11</code> 还是全黑或全绿？</p>
      <p>因为芯片法规与专利保护，瑞芯微把<strong>核心 3A 算法大脑（AE 自动曝光、AWB 自动白平衡、AF 自动对焦）做成了用户态闭源库 <code class="inline">librkaiq.so</code> 和后台服务 <code class="inline">rkaiq_3A_server</code></strong>！</p>
      <p>工作闭环：① 每拍完一帧，硬件 ISP 把画面亮度直方图、色块统计传给用户态 <code class="inline">rkaiq_3A_server</code>；② <code class="inline">rkaiq</code> 查阅 <code class="inline">/etc/iqfiles/ar0234_default_default.json</code> 配方表，算出下一帧该用多少白平衡增益和降噪系数下发给 <code class="inline">rkisp</code>，同时算出下一帧该用几毫秒曝光、几倍增益，通过 V4L2 接口调用 <code class="inline">ar0234.c</code> 写 I2C 寄存器！</p>
    `,
    cmd: "ps -ef | grep rkaiq_3A_server   # 确认 3A 服务正在后台运行，且加载了正确的 /etc/iqfiles/*.json"
  },
  {
    id: "p7",
    short: "⑦ V4L2 节点与 RGA 加速",
    layer: "标准视频 API 与 2D 硬件引擎",
    analogy: "标准取货窗口与零耗时打包机",
    detail: `
      <p><strong>V4L2 (Video for Linux 2)：</strong> Linux 统一的视频编程接口。鲁班猫单摄默认主输出口是 <strong><code class="inline">/dev/video11</code></strong>（注意：RKISP 会一口气生成十几个 video 节点用于统计、参数下发和副通道，真正给应用程序取高清图的是 <code class="inline">rkisp_mainpath</code> 对应的 <code class="inline">/dev/video11</code>，或缩略通道 <code class="inline">rkisp_selfpath</code> <code class="inline">/dev/video12</code>！）。</p>
      <p><strong>RGA 硬件加速（<code class="inline">librga</code>）：</strong> <code class="inline">rkisp_mainpath</code> 原生最高效的输出格式是 <code class="inline">NV12</code>（YUV420SP），而 OpenCV / FAST-LIVO 需要 <code class="inline">BGR8</code>。千万别在 CPU 里调 <code class="inline">cv::cvtColor</code>！调用 RK3588S 内置的 <strong>RGA 硬件引擎</strong>，通过 <code class="inline">DMABUF fd</code> 可以在 <strong>0.8ms 内、0% CPU 占用</strong> 完成 <code class="inline">NV12 → BGR8</code> 转换！</p>
    `,
    cmd: "v4l2-ctl -d /dev/video11 --set-fmt-video=width=1200,height=1200,pixelformat=NV12 --stream-mmap=4 --stream-count=30"
  }
];

window.PORTAL_DATA.tab2 = `
<div class="page-header">
  <div class="kicker">Module 02 · Zero-to-One Tutorial &amp; Engineering Scope</div>
  <h2>零基础必修课：一张交互拓扑图彻底搞懂 MIPI / ISP / V4L2 / RKAIQ，以及“我该做到什么程度”</h2>
  <p>点击下方数据流中的任意一个模块，查看它的通俗比喻、底层工作机制以及对应的板端实战排错命令。</p>
</div>

<div class="card">
  <h3>一、交互式全链路数据流课堂（请点击下方节点切换详解）</h3>
  <div class="pipeline-flow" id="pipelineFlowBar"></div>
  <div id="pipelineDetailBox" class="card" style="margin-bottom:0; background:var(--bg-elev);"></div>
</div>

<div class="grid-2">
  <div class="card">
    <h3>二、补充硬核底层知识：新手最容易踩坑的 4 个核心概念</h3>
    <h4>1. 为什么驱动裁剪窗口（ROI）的起始坐标必须是“偶数”？</h4>
    <p>彩色传感器表面的滤光片是 2×2 周期性排列的（比如 AR0234 默认第一行是 <code class="inline">G R G R...</code>，第二行是 <code class="inline">B G B G...</code>，合称 <code class="inline">SGRBG10</code>）。如果你在驱动里把水平起始坐标偏移了奇数个像素（比如偏了 361 像素），第一行开头就变成了 <code class="inline">R G R G</code>（即 <code class="inline">SRGGB10</code>）！ISP 按原来的 <code class="inline">GRBG</code> 去解马赛克，整幅画面红蓝通道就会全部错乱！<strong>只要保证 X 偏移量（如 360）和 Y 偏移量都是 2 的整数倍，Bayer 相位就 100% 不变！</strong></p>

    <h4>2. 什么是曝光行数（Integration Lines）与真实毫秒数的换算？</h4>
    <p>你在 V4L2 和传感器寄存器里看到的曝光控制值（<code class="inline">V4L2_CID_EXPOSURE</code>）单位<strong>不是毫秒，而是“行数（Lines）”</strong>！计算公式为：</p>
    <p><code class="inline">一行时间 T_line = HTS（行总像素周期） / Pixel_Clock（像素时钟）</code></p>
    <p>以 AR0234 4-Lane 模式为例：<code class="inline">HTS = 2448 pixels</code>，<code class="inline">Pixel_Clock = 90 MHz</code>，则每行时间 <code class="inline">T_line = 2448 / 90,000,000 ≈ 27.2 μs</code>。如果你要把最大曝光时间限制在 <strong>4 ms（4000 μs）</strong>，换算成寄存器行数就是 <code class="inline">4000 / 27.2 ≈ 147 行 (0x0093)</code>！理解了这个公式，你就彻底掌握了曝光时间的精确物理控制权！</p>
  </div>

  <div class="card">
    <h3>&nbsp;</h3>
    <h4>3. 为什么鲁班猫里 <code class="inline">/dev/video*</code> 多达 20 多个？到底打开哪一个？</h4>
    <p>瑞芯微在 Linux 下采用高度模块化的 Media Controller 架构，开启一路摄像头后，<code class="inline">rkcif</code> 会注册 <code class="inline">video0~video10</code>（用于多虚拟通道抓原始 RAW），<code class="inline">rkisp0</code> 会注册 <code class="inline">video11~video19</code>（包含 <code class="inline">mainpath</code> 主高清口、<code class="inline">selfpath</code> 副缩放口、<code class="inline">isp-stats</code> 3A 统计上传口、<code class="inline">isp-params</code> 参数下发口）。<br/>
    <strong>永远不要写死编号去猜！</strong> 在鲁班猫单摄模式下默认主输出口是 <strong><code class="inline">/dev/video11</code></strong>，双摄是 <code class="inline">/dev/video22</code> 和 <code class="inline">/dev/video31</code>；在代码或脚本里用 <code class="inline">grep -l "rkisp_mainpath" /sys/class/video4linux/video*/name</code> 可以百分百自动定位正确节点！</p>

    <h4>4. 全局快门的“快门效率（Shutter Efficiency / PLS）”是什么？</h4>
    <p>全局快门像素在曝光结束后，电荷暂存在硅片存储区等待逐行读出。如果强阳光照射下仍有极微量光子漏进存储区，叫做寄生光灵敏度（PLS）。安森美 AR0234 的快门效率高达 <strong>&gt;99.99%（PLS &lt; -85dB）</strong>，意味着室外正午阳光下旋转雷达高速扫描也不会出现亮斑拖尾。</p>
  </div>
</div>

<div class="card">
  <h3>三、明确你的工程边界：对 FAST-LIVO 项目，我到底“应该做到什么程度”？</h3>
  <p>嵌入式视觉水很深，但你的目标是<strong>让旋转雷达稳定跑起高精度的 FAST-LIVO2</strong>，请严格按以下三级边界分配你的开发精力，切勿陷入无意义的画质调优泥潭：</p>
  <div class="grid-3" style="margin-top:14px; margin-bottom:0;">
    <div class="stat-card" style="border-top: 3px solid var(--success);">
      <span class="badge badge-ok">Level 1 · 必须 100% 死磕到底</span>
      <h4 style="margin-top:10px;">底层稳定链路 + 硬件时间同步</h4>
      <ul style="padding-left:18px; font-size:13.5px; margin-bottom:0;">
        <li>画好鲁班猫 4 V1 <code class="inline">CAM0</code> 转接小板（三路低纹波 LDO + 12MHz 晶振 + 1.8V 触发电平转换）。</li>
        <li>打通 <code class="inline">ar0234.c</code> 内核驱动，实现 <strong><code class="inline">1200×1200</code> 中心方形窗口裁剪</strong>，20Hz/30Hz 连续拷机 2 小时零丢帧、零 CRC 报错。</li>
        <li>打通 <strong><code class="inline">TRG</code> 外触发 + <code class="inline">STRB</code> 曝光中点时间戳回传</strong>，使每帧 ROS 图像时间戳与雷达/IMU 时钟误差 &lt; 0.5ms。</li>
      </ul>
    </div>
    <div class="stat-card" style="border-top: 3px solid var(--warn);">
      <span class="badge badge-warn">Level 2 · 做精准“减法调优”</span>
      <h4 style="margin-top:10px;">复用现成 JSON 并修改 4 处参数</h4>
      <ul style="padding-left:18px; font-size:13.5px; margin-bottom:0;">
        <li><strong>直接复用</strong> <code class="inline">ar0234_default_default.json</code> 的黑电平（BLC）、白平衡（AWB）和色彩矩阵（CCM），颜色正常不偏绿即达标！</li>
        <li><strong>修改 AE 曝光路由表：</strong> 锁死最大曝光时间 ≤ 4ms 防旋转运动糊片。</li>
        <li><strong>关闭 <code class="inline">bayertnr_v2</code>（3D 时域降噪）</strong>防拖影，<strong>关闭 <code class="inline">lsc_v2</code></strong> 防换鱼眼镜头后四周红圈，适当调低锐化。</li>
      </ul>
    </div>
    <div class="stat-card" style="border-top: 3px solid var(--danger);">
      <span class="badge badge-err">Level 3 · 坚决不碰的无底洞</span>
      <h4 style="margin-top:10px;">省下 2 个月无用功</h4>
      <ul style="padding-left:18px; font-size:13.5px; margin-bottom:0;">
        <li><strong>不需要</strong>申请瑞芯微 <code class="inline">RKISP Tuner</code> 去暗室拍 24 色卡、灰阶卡重头标定 IQ。</li>
        <li><strong>不需要</strong>开启多帧合成 HDR（多帧曝光存在帧间运动鬼影，对高速旋转 SLAM 有害无益）。</li>
        <li><strong>不需要</strong>调自动对焦 AF（定焦 M12 鱼眼镜头对焦无穷远/超焦距后直接点胶死锁）。</li>
      </ul>
    </div>
  </div>
</div>
`;
