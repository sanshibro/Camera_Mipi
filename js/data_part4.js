window.PORTAL_DATA = window.PORTAL_DATA || {};

/* =========================================================================
 * Module 10 Data: Interactive CMOS Encyclopedia with Real-World Analogies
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
          <p style="margin:0;font-size:13.5px;">老式 <strong>FSI（前照式）</strong> 把金属走线架在感光硅片正上方，光子还没进井就被电线弹走 25%~35%；而 <code class="inline">SC233HGS</code> 采用 <strong>SmartGS®-2 Plus 背照式（BSI）</strong>，把晶圆翻面磨薄到几微米，所有电线藏在井底背面，光子无遮挡直灌井底！因此灵敏度高达 <strong><code class="inline">9650 mV/lux·s</code></strong>，520nm 绿光峰值量子效率（QE）超过 <strong>90%</strong>。</p>
        </div>
        <div style="padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-elev);">
          <h4 style="margin:0 0 8px;color:var(--success);">全局快门（Global Shutter）的微观原理</h4>
          <p style="margin:0;font-size:13.5px;">卷帘快门没有储水罐，只能拿勺子从第 1 行舀到第 1200 行（耗时 15~30ms，转头时直线全歪成平行四边形）；全局快门在每个 <code class="inline">3.0μm×3.0μm</code> 像素内塞进一个避光电容（Storage Node）：<strong>230 万口井同一微秒开盖接光 2ms → 同一微秒关盖把电荷倒进暗仓锁死</strong> → MIPI 再慢慢排队读出，彻底消灭运动果冻效应！</p>
        </div>
      </div>
    `,
    regNote: "关键指标对照：GSE（全局快门寄生光抑制比）越高，强光下排队读出时漏进暗仓的杂光越少，高速旋转不拖影。"
  },
  {
    short: "② 1/2.6\" 靶面冷知识 & 边界像素",
    badge: "SC233HGS 手册 P2 / P22 / P23",
    analogy: "“1/2.6 英寸”不是拿尺子量出来的，而是上世纪电视玻璃摄像管留下的“黑话”（1 英寸管子只算 16mm）；而 1928×1208 多出来的 8 行 8 列，就像贴马赛克瓷砖留的【收边保护砖】。",
    detail: `
      <ul>
        <li><strong>破解传感器靶面“16mm 法则”：</strong> 很多新手按 <code class="inline">25.4mm ÷ 2.6 = 9.77mm</code> 算靶面直接踩坑！光学界沿用真空管外径标准，<strong>1 英寸光学靶面对角线约等于 16mm</strong>。实算 <code class="inline">SC233HGS</code>（与 <code class="inline">AR0234</code> 完全一致）：宽 <code class="inline">1920 × 3.0μm = 5.76mm</code>，高 <code class="inline">1200 × 3.0μm = 3.60mm</code>，对角线 <code class="inline">√(5.76² + 3.60²) = 6.79mm</code>！</li>
        <li><strong>为什么手册写 <code class="inline">1928H × 1208V</code>，输出却是 <code class="inline">1920 × 1200</code>？</strong> 看手册第 22 页图 1-15：有效区四周各围了 <strong>4 行 / 4 列 Active Border（边界像素）</strong>。因为彩色去马赛克需要参考每个像素周围 3×3 邻居的颜色，最边上一圈如果没有真实感光邻居就会出现紫边/绿边，所以默认窗口起点设为 <code class="inline">(8, 8)</code>，只吐出正中间 <code class="inline">1920 × 1200</code>。</li>
        <li><strong>手册第 33 页小字里的标定秘密：</strong> CSP 封装芯片中心与感光阵列光心天生偏移 <code class="inline">(4.8μm, -50.2μm)</code>（约 17 个像素），所以你用 Kalibr 标定出的主点 <code class="inline">(cx, cy)</code> 偏离图像几何中心几十个像素完全属于正常物理现象！</li>
      </ul>
    `,
    regNote: "窗口寄存器：宽度 {0x3208,0x3209}=0x0780(1920)，高度 {0x320a,0x320b}=0x04b0(1200)，列起点 {0x3210,0x3211}=0x0008。"
  },
  {
    short: "③ 彩色 Bayer (BGGR) vs 黑白 Mono",
    badge: "SC233HGS 手册 P21 / P34",
    analogy: "彩色传感器就像给每个像素戴上了只透红、绿或蓝光的【单色墨镜】（直接挡掉 2/3 进光量）；黑白传感器则是【摘掉所有墨镜】，所有光线照单全收！",
    detail: `
      <div class="grid-2" style="margin-bottom:10px;">
        <div style="padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-elev);">
          <h4 style="margin:0 0 8px;color:var(--warn);">彩色版 <code class="inline">SC233HGS-CS1NN00</code>（Bayer BGGR）</h4>
          <p style="margin:0;font-size:13.5px;">顶层铺设 2×2 红绿蓝滤光阵列（<strong>注意：<code class="inline">SC233HGS</code> 是 <code class="inline">SBGGR10</code> 排列，而 <code class="inline">AR0234</code> 是 <code class="inline">SGRBG10</code> 排列！驱动写反会导致红蓝颠倒</strong>）。优点是经 RKISP 去马赛克后能给激光雷达三维点云染上真彩色；缺点是必须配 RK3588 <code class="inline">ISP30</code> 的 <code class="inline">.json</code> 调优文件且镜头必带 <code class="inline">IR650</code> 滤光片。</p>
        </div>
        <div style="padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-elev);">
          <h4 style="margin:0 0 8px;color:var(--primary);">黑白版 <code class="inline">SC233HGS-MS1NN00</code>（原生 Mono）</h4>
          <p style="margin:0;font-size:13.5px;">无滤色片损耗，<strong>暗光进光量是彩色版的 2.5~3 倍</strong>，每个像素都是真实物理边缘（无插值涂抹），对 FAST-LIVO 直接法光度梯度跟踪极其锐利！<strong>最大工程红利：完全不需要调白平衡（AWB）和色彩矩阵（CCM）</strong>，直接抓 <code class="inline">Y10/Y8</code> 灰度图就能喂给算法！</p>
        </div>
      </div>
    `,
    regNote: "裁剪铁律：彩色版做窗口裁剪（如裁 1200×1200）时，起点偏移量必须是【偶数】（如 +360），否则 BGGR 相位错乱全图变紫！"
  },
  {
    short: "④ CRA 主光线角 15° 与鱼眼配镜",
    badge: "SC233HGS 手册 P2 / P32",
    analogy: "鱼眼镜头就像一个【大口漏斗】：漏斗上口敞开到 206° 接四面八方的雨水（FOV），但漏斗下嘴收缩变直，水滴落进井口时几乎是垂直往下滴的（CRA ≤ 15°）！",
    detail: `
      <ul>
        <li><strong>彻底区分物方 FOV 与像方 CRA：</strong> 很多人看到手册写 <code class="inline">CRA = 15°</code> 就担心能不能配 140°/200° 鱼眼镜头。其实 <strong>FOV（视场角）</strong> 是镜头最前面镜片往外看的角度；而 <strong>CRA（Chief Ray Angle，主光线入射角）</strong> 是光线穿过最后一片镜片、射向硅片边缘像素微透镜的夹角！</li>
        <li><strong>如果镜头 CRA 与芯片 CRA 严重失配会怎样？</strong> 每个像素头顶都有一颗纳米级聚光微透镜（Microlens），<code class="inline">SC233HGS</code> 边缘像素的微透镜故意向中心歪了 <code class="inline">15°</code> 去迎合光线。如果拿一颗手机超薄镜头（CRA 高达 32°）硬拧上去，边缘光线会斜射进隔壁像素，导致画面四周严重发黑（暗角）甚至左红右绿（Color Shading）！</li>
        <li><strong>好消息：</strong> 淘宝上标准的 <code class="inline">1/2.5"</code> M12 广角/鱼眼镜头（后组镜片较长，属准远心设计）边缘 CRA 普遍在 <strong><code class="inline">7° ~ 14°</code></strong> 之间，与 <code class="inline">SC233HGS</code> 的 <code class="inline">15°</code> 天然绝配！</li>
      </ul>
    `,
    regNote: "手册 P32 图 4-2：中心 0mm 处 CRA=0°，到靶面最边缘 3.396mm 处 CRA 线性增至 15.0°。"
  },
  {
    short: "⑤ 线性动态范围 vs 折线 HDR 禁忌",
    badge: "SC233HGS 手册 P2 / P27 / P28",
    analogy: "普通线性模式像【刻度均匀的直筒量杯】；折线宽动态（Knee Point HDR）则像【上半截突然变成大敞口盆的怪量杯】——水不会溢出来，但刻度彻底不准了！",
    detail: `
      <ul>
        <li><strong>动态范围（Dynamic Range）含义：</strong> 同一张照片里既能看清最亮灯箱、又不死黑看清暗部角落的能力。<code class="inline">SC233HGS</code> 线性模式下为 <code class="inline">61.5 dB</code>（亮暗跨度约 1200 倍）；开启片上 <strong>Knee Point HDR（折线曝光）</strong> 后可达 <code class="inline">91.5 dB</code>（约 37000 倍）。</li>
        <li><strong>⚠️ FAST-LIVO / VIO 黄金禁令：严禁开启 Knee Point HDR！</strong> 因为 FAST-LIVO2 的视觉模块是<strong>直接法（Direct Method）</strong>，它假设空间同一个三维点在不同视角下的像素灰度满足线性光度变换 <code class="inline">I₂ = a·I₁ + b</code>。一旦开启折线 HDR，像素在高亮区斜率被强行压扁成多段折线，相机一转头灰度关系剧烈非线性畸变，视觉跟踪反而会发散飘飞！</li>
        <li><strong>正确做法：</strong> 保持默认<strong>线性模式</strong>，关闭芯片内部 AEC（写 <code class="inline">0x3e03 = 0x0b</code>），用瑞芯微 <code class="inline">rkaiq</code> 控制平滑自动曝光，并将最大曝光时间钳制在 <strong><code class="inline">3ms ~ 5ms</code></strong> 以内防止旋转运动模糊。</li>
      </ul>
    `,
    regNote: "手册 P2 勘误提醒：手册 P18 出现的 YUV422 字样为初版模板笔误，P21 寄存器真值表证实该芯片仅输出纯 RAW8/10/12。"
  },
  {
    short: "⑥ 三路电源 (2.8/1.8/1.2V) & 1.8V红线",
    badge: "SC233HGS 手册 P8 / P10 / P30",
    analogy: "芯片内部住着三个工种：【2.8V 模拟抽水工】（怕电源脏）、【1.8V 门卫接线员】（怕高压烧嗓子）、【1.2V 数字会计】（算得快吃低压）。",
    detail: `
      <ul>
        <li><strong><code class="inline">AVDD = 2.8V</code>（模拟电，约 28.5mA）：</strong> 给光电二极管和模拟放大器供电。<strong>对电源纹波最敏感！</strong> 转接板上若用普通 DC-DC 供电，画面会出现滚水波一样的水平横纹噪声，必须使用高 PSRR 的低噪声 LDO 并在靠近引脚处放 <code class="inline">4.7μF + 100nF</code> 退耦电容。</li>
        <li><strong><code class="inline">DOVDD = 1.8V</code>（数字 I/O 电，约 0.7mA）：</strong> 给 <code class="inline">SCL/SDA</code>、<code class="inline">XSHUTDN</code>、<code class="inline">FSYNC</code> 外触发引脚供电。<strong>🚨 烧片红线（手册 P30 表 3-1）：I/O 输入最高耐压仅为 <code class="inline">DOVDD + 0.3V = 2.1V</code>！</strong> 鲁班猫 4 <code class="inline">CAM0</code> 原生就是 1.8V 最安全；但如果你从 STM32 或雷达同步板引过来的 <code class="inline">FSYNC</code> 触发脉冲是 <strong>3.3V</strong>，必须串联 <code class="inline">10kΩ</code> 并对地接 <code class="inline">15kΩ</code> 电阻分压成 <code class="inline">1.98V</code>（或用 <code class="inline">10kΩ + 12kΩ</code> 分成 <code class="inline">1.8V</code>）才能进相机！</li>
        <li><strong><code class="inline">DVDD = 1.2V</code>（数字核电，约 70.4mA）：</strong> 给内部逻辑与 MIPI 高速串行器供电，全速 RAW10 总功耗仅 <strong><code class="inline">165.5 mW</code></strong>！</li>
      </ul>
    `,
    regNote: "上电顺序（手册 P10 图 1-4）：DOVDD(1.8V) → DVDD(1.2V) → AVDD(2.8V) → 拉高 XSHUTDN（间隔 T1~T4 ≥ 0ms 即可，同时上电亦兼容）。"
  },
  {
    short: "⑦ Trigger vs Slave 模式 & Group Hold",
    badge: "SC233HGS 手册 P25 ~ P28",
    analogy: "外触发就像田径场上的【发令枪】（枪响所有人同一微秒起跑曝光）；而 Group Hold 就像【网购购物车合并付款】——防止改一半参数导致某一帧突然爆闪！",
    detail: `
      <ul>
        <li><strong>外触发引脚正名（手册 P8 + P27）：</strong> 手册 P25 文字写的 <code class="inline">TRIGGER</code> 在物理焊球上其实是 <strong><code class="inline">FSYNC</code>（Pin 27 / D3）</strong> 或 <strong><code class="inline">EFSYNC</code>（Pin 13 / B5）</strong>，通过寄存器 <code class="inline">0x3224[4]</code> 二选一，并把 <code class="inline">0x300a</code> 对应输出使能清零设为输入。同时 <strong><code class="inline">LED STROBE</code>（Pin 7 / A7）</strong> 会在像素真实曝光期间输出高电平脉冲！</li>
        <li><strong>外触发同步精度：</strong> 上升沿有效（高电平脉宽 ≥ 4 个 EXTCLK 周期，约 200ns 即可），手册 P27 标明帧间上升沿抖动容限精细到 <strong><code class="inline">40ns</code></strong>，配旋转激光雷达做微秒级时间对齐绰绰有余！</li>
        <li><strong>什么是 <code class="inline">Group Hold</code>（寄存器 <code class="inline">0x3800</code>）？</strong> 曝光值横跨 3 个 8 位寄存器（<code class="inline">0x3e00~0x3e02</code>），增益横跨 2 个寄存器（<code class="inline">0x3e08~0x3e09</code>）。如果 I2C 刚写完曝光高字节就撞上帧边界，这一帧曝光就会错乱闪烁。先写 <code class="inline">0x3800=0x00</code> 开启打包 → 写完全部曝光增益 → 写 <code class="inline">0x3800=0x10</code> 封包 → 写 <code class="inline">0x3800=0x60</code> 在下一帧消隐期同一瞬间原子生效！</li>
      </ul>
    `,
    regNote: "详细 C 代码已封装在本仓库 rk_official_ref/rk3588_sc233hgs_fastlivo_patches.h，可直接粘贴进驱动。"
  }
];

window.PORTAL_DATA.tab10 = `
<div class="page-header">
  <div class="kicker">Module 10 · Illustrated CMOS Sensor Encyclopedia &amp; SC233HGS Deep Dive</div>
  <h2>CMOS 传感器图解百科：结合生活举例 +《SC233HGS 数据手册》把底层概念一次彻底搞懂</h2>
  <p>在之前 MIPI/V4L2 管道知识的基础上，专门补齐<strong>相机光学与 CMOS 芯片内部机制</strong>——每个晦涩参数都配了生活化比喻、手册页码定位和交互式帧率计算器。</p>
</div>

<div class="card">
  <h3>一、点击切换：7 大 CMOS 核心概念图解课堂（对照《SC233HGS 手册 V0.2》）</h3>
  <div class="filter-bar" id="cmosTopicBar"></div>
  <div id="cmosTopicDetail" style="margin-top:14px;"></div>
</div>

<div class="grid-2">
  <div class="card">
    <h3>二、交互式 CMOS 时序实验室：PLL 像素时钟、<code class="inline">HTS × VTS</code> 帧率与旋转模糊计算器</h3>
    <p style="font-size:13.5px;">为什么改驱动里的 <code class="inline">VBLANK / VTS (0x320e)</code> 就能精准调帧率？CMOS 就像打字机：每敲完一行（总行长 <strong>HTS</strong> 个时钟，含有效像素 + 行消隐），换行继续敲，敲满 <strong>VTS</strong> 行（含 1200 有效行 + 帧消隐 VBLANK）就是一帧！拖动滑块亲自体验：</p>

    <div class="ctrl-group">
      <label><span>像素时钟 PIXCLK (MHz，由晶振经 PLL 倍频产生)</span><strong id="lblCmosPclk">216 MHz</strong></label>
      <input type="range" id="cmosPclk" min="72" max="240" step="6" value="216" oninput="updateCmosCalc()" />
    </div>
    <div class="ctrl-group">
      <label><span>每行总时钟数 HTS (<code class="inline">0x320c~0d</code>，默认 0x0465=1125)</span><strong id="lblCmosHts">1125 clk</strong></label>
      <input type="range" id="cmosHts" min="1050" max="2400" step="25" value="1125" oninput="updateCmosCalc()" />
    </div>
    <div class="ctrl-group">
      <label><span>每帧总行数 VTS (<code class="inline">0x320e~0f</code>，≥ 1200+消隐行)</span><strong id="lblCmosVts">3200 rows</strong></label>
      <input type="range" id="cmosVts" min="1300" max="6500" step="50" value="3200" oninput="updateCmosCalc()" />
    </div>
    <div class="ctrl-group">
      <label><span>全局曝光时间 EXP (<code class="inline">0x3e00~02</code>，单位：毫秒)</span><strong id="lblCmosExp">2.0 ms</strong></label>
      <input type="range" id="cmosExp" min="0.2" max="15.0" step="0.2" value="2.0" oninput="updateCmosCalc()" />
    </div>
    <div class="ctrl-group">
      <label><span>载体/旋转机构角速度 (deg/s，评估运动拖影像素)</span><strong id="lblCmosOmega">120 °/s</strong></label>
      <input type="range" id="cmosOmega" min="10" max="600" step="10" value="120" oninput="updateCmosCalc()" />
    </div>

    <div id="cmosCalcResult" style="margin-top:12px;"></div>
  </div>

  <div class="card">
    <h3>三、三大主力全局快门 CMOS 硬核参数横评（为什么 SC233HGS 能平替 AR0234？）</h3>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>核心维度</th>
            <th>思特威 SC233HGS (本次主角)</th>
            <th>安森美 AR0234CS (国际标杆)</th>
            <th>思特威 SC132GS (野火旧款)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>有效分辨率</strong></td>
            <td><strong>1920 × 1200</strong> (阵列 1928×1208)</td>
            <td><strong>1920 × 1200</strong></td>
            <td>1080 × 1280 (竖幅)</td>
          </tr>
          <tr>
            <td><strong>靶面与像元</strong></td>
            <td><strong>1/2.6" · 3.0 μm</strong> (5.76×3.60mm)</td>
            <td><strong>1/2.6" · 3.0 μm</strong> (完全同尺寸！)</td>
            <td>1/4" · 2.7 μm (较小)</td>
          </tr>
          <tr>
            <td><strong>硅片工艺</strong></td>
            <td><span class="badge badge-ok">BSI 背照式 SmartGS-2+</span></td>
            <td>前照式 / 准背照工业工艺</td>
            <td>BSI 背照式 SmartGS</td>
          </tr>
          <tr>
            <td><strong>彩色 Bayer 相位</strong></td>
            <td><code class="inline">SBGGR10</code> (BG10) / 黑白 <code class="inline">Y10</code></td>
            <td><code class="inline">SGRBG10</code> (GR10) / 黑白 <code class="inline">Y10</code></td>
            <td>仅黑白 <code class="inline">Y10</code> (主流)</td>
          </tr>
          <tr>
            <td><strong>7-bit I2C 地址</strong></td>
            <td><code class="inline">0x30</code> (默认) / <code class="inline">0x32</code></td>
            <td><code class="inline">0x10</code> / <code class="inline">0x18</code></td>
            <td><code class="inline">0x30</code> / <code class="inline">0x32</code></td>
          </tr>
          <tr>
            <td><strong>Chip ID 寄存器</strong></td>
            <td><code class="inline">0x3107~08 = 0xCB61</code></td>
            <td><code class="inline">0x3000 = 0x0A56</code></td>
            <td><code class="inline">0x3107~08 = 0x0132</code></td>
          </tr>
          <tr>
            <td><strong>开流/睡眠寄存器</strong></td>
            <td><code class="inline">0x2100</code> (⚠️ 别写成 0x0100！)</td>
            <td><code class="inline">0x301A</code></td>
            <td><code class="inline">0x0100</code></td>
          </tr>
          <tr>
            <td><strong>外触发与闪光灯</strong></td>
            <td><code class="inline">FSYNC(D3)/EFSYNC(B5)</code> + <code class="inline">STROBE(A7)</code></td>
            <td><code class="inline">TRIGGER</code> + <code class="inline">FLASH</code></td>
            <td><code class="inline">FSYNC</code> + <code class="inline">STROBE</code></td>
          </tr>
          <tr>
            <td><strong>RK3588 软件难度</strong></td>
            <td>中等（本仓库已备齐初始化表+DTS，黑白免调色，彩色需配 ISP30 JSON）</td>
            <td>极低（瑞莎内核与 641KB JSON 原生自带）</td>
            <td>低（仅黑白，分辨率偏小）</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="alert alert-success" style="margin-top:12px;">
      <strong>💡 一眼看穿本质：</strong> <code class="inline">SC233HGS</code> 在光学靶面（<code class="inline">5.76×3.60mm</code>）、像元（<code class="inline">3.0μm</code>）和分辨率上就是奔着<strong>国产 1:1 原位替代 <code class="inline">AR0234CS</code></strong> 设计的！两者的 M12 鱼眼镜头（如 <code class="inline">f=1.5mm</code>）可以 100% 互拧通用，而且 <code class="inline">SC233HGS</code> 的暗光灵敏度更高、模组价格便宜约 30%。
    </div>
  </div>
</div>
`;

/* =========================================================================
 * Module 11 Data: Dual-Board (LubanCat-4 V1 & Radxa ROCK 5C) + SC233HGS Plan
 * ========================================================================= */
window.PORTAL_DATA.sc233BoardPlans = {
  lubancat_22p: {
    title: "方案 L1：野火鲁班猫 4 V1 (v1r1, RK3588S) + 德创信/奥唯思 SC233HGS (22Pin-4L 模组)",
    tag: "已有鲁班猫主板首选 · 标准 M12 换镜最灵活",
    summary: "利用你手头现成的鲁班猫 4 V1 主板（8GB/16GB 大内存稳跑 FAST-LIVO2），搭配淘宝 180 元级 22Pin-4L 标准 M12 模组。无需外置 BMI270，直接从转接小板引出 2Pin 接你的旋转雷达同步板。",
    hwSteps: `
      <ul>
        <li><strong>接口对接方案：</strong> 鲁班猫背面 <code class="inline">CAM0</code> 是松下 <code class="inline">AXE530127D</code>（30Pin 0.4mm 双排 BTB 母座），相机端是树莓派 CM4/Pi5 标准 <code class="inline">22Pin 0.5mm FPC</code>（4-Lane MIPI）。注意野火官方那块十几块钱的树莓派转接板是 15Pin（仅 2-Lane 且无触发脚），建议用嘉立创 EDA 花 20 分钟画一块 <strong>20×18mm 纯连线小转接板（免费打样）</strong>：一端焊 <code class="inline">AXE630124</code> 30Pin 公头扣入鲁班猫 <code class="inline">CAM0</code>，另一端焊 22Pin 0.5mm 翻盖座 + 一个 <code class="inline">GH1.25-2P</code> 雷达同步插座（接 <code class="inline">FSYNC + GND</code>）。</li>
        <li><strong>鲁班猫 v1r1 硬件铁律：</strong> 必须插在主板背面的 <strong><code class="inline">CAM0</code></strong>（对应 <code class="inline">I2C3</code> + <code class="inline">CSI2_DPHY0</code> + <code class="inline">RKISP0</code>），避开 v1r1 硬件把复位/掉电引脚对调了的 <code class="inline">CAM2</code>！</li>
        <li><strong>电平与晶振核对：</strong> 鲁班猫 <code class="inline">CAM0</code> 的 I2C 与 GPIO 原生是 <code class="inline">1.8V</code>；若 22Pin 相机板上自带 <code class="inline">3.3V</code> I2C 上拉电阻，把相机板上的那两颗微型上拉电阻吹掉（或转接板加双向电平转换管 BSS138），即可安全直连；若 22Pin 模组自带板载 <code class="inline">24MHz/27MHz</code> 晶振，转接板上断开 <code class="inline">MCLK</code> 连线防冲突。</li>
        <li><strong>旋转雷达硬触发（无 BMI270）：</strong> 旋转雷达同步脉冲（若为 3.3V 电平，在转接板上串 <code class="inline">10kΩ</code> + 对地 <code class="inline">15kΩ</code> 分压至 <code class="inline">1.98V</code>）直入 <code class="inline">FSYNC</code>，无需任何多余 IMU 板！</li>
      </ul>
    `,
    dtsFile: "rk_official_ref/lubancat4_cam0_sc233hgs_overlay.dts"
  },
  radxa_22p: {
    title: "方案 R1：瑞莎 Radxa ROCK 5C / 5B (RK3588S) + 官方 AC020 转接板 + SC233HGS (22Pin-4L)",
    tag: "⚡ 零画板最快落地 · 买齐配件当天插线通电",
    summary: "如果你不想画 PCB 打样，这是目前市面上唯一能把 SC233HGS 4-Lane 全局快门模组【免画转接板】直接插上 RK3588S 的现成商业组合！",
    hwSteps: `
      <ul>
        <li><strong>三件套直插拓扑：</strong> 【瑞莎 ROCK 5C (8GB/16GB)】 ➔ 【瑞莎官方 Camera Adapter <code class="inline">AC020</code>（31Pin 0.3mm 转 22Pin 0.5mm 4-Lane 转接排线/板，淘宝现成约 ¥25~¥35）】 ➔ 【德创信 / Camemake <code class="inline">SC233HGS 22PIN-4L</code> 摄像头模组】。<strong>电平核对：</strong> 主板 I2C 为 1.8V，下单时让卖家确认相机板载 SDA/SCL 上拉为 1.8V（勿上拉到 3.3V，或吹掉相机板上两颗 3.3V 上拉电阻即可安全直通）。</li>
        <li><strong>⚠️ 唯一必防的软件暗坑（板载晶振冲突）：</strong> 树莓派 22Pin 生态的 <code class="inline">SC233HGS</code> 小板上自带一颗有源晶振（常见 <code class="inline">27MHz</code> 或 <code class="inline">24MHz</code>），电源使能脚拉高后晶振自动起振。在瑞莎设备树中<strong>切勿把 CSI 口的 IO0 配置成 RK3588S 时钟输出</strong>，直接使用我们为你写好的 <code class="inline">fixed-clock</code> 节点即可！</li>
        <li><strong>外触发引线（无需 BMI270）：</strong> 模组小板侧面或 22Pin 座第 11/12 脚（视厂家定义）留有 <code class="inline">FSYNC / TRG</code> 触发焊盘，飞一根细硅胶双绞线（含电阻分压至 1.8V）到你的旋转雷达同步板即可实现亚毫秒硬同步。</li>
      </ul>
    `,
    dtsFile: "rk_official_ref/radxa_rock5c_sc233hgs_overlay.dts"
  },
  shiyuan_coax: {
    title: "方案 L2/R2：鲁班猫 4 或 瑞莎 5C + 视元智能 EGO 拆机 SC233HGS 极细同轴圆头子模组",
    tag: "极致紧凑体积 · 极细圆线最耐旋转机构穿孔弯折",
    summary: "只向视元智能淘宝店单买那颗 18mm 圆形镜头头 + 极细屏蔽同轴线（不买 RK3576 2GB 主板，也不买 BMI270 小板），把它的工业级细圆线接到你大内存的 RK3588S 上！",
    hwSteps: `
      <ul>
        <li><strong>机械优势无可替代：</strong> 视元子模组采用 AWG40 级<strong>极细同轴屏蔽圆线</strong>（直径仅约 2~3mm），可以轻松穿过旋转雷达底座的狭窄过线孔并承受三维扭转，而扁平 FPC 排线只能单向折弯。</li>
        <li><strong>下单前向视元客服索取的 3 份必给资料：</strong> ① 同轴线末端 BTB 公头的<strong>具体料号与引脚定义图（Pinout）</strong>；② 确认该子模组引出的是 <strong>2-Lane（<code class="inline">0x3018=0x3a</code>）还是 4-Lane（<code class="inline">0x3018=0x7a</code>）</strong> 以及 <code class="inline">FSYNC</code> 脚位置；③ 索取他们家 RK3588 产品线（<code class="inline">Seeker OMNI-4P</code>）同款传感器的 <strong><code class="inline">ISP30 .json</code> 调优文件</strong>！</li>
        <li><strong>转接小板要点：</strong> 嘉立创画一块指甲盖大的转接板，一端接鲁班猫 30Pin（或瑞莎 22Pin），另一端焊视元同轴对应的 BTB 母座 + 三路低噪声 LDO（<code class="inline">2.8V AVDD / 1.8V DOVDD / 1.2V DVDD</code>，若镜头小板未内置 LDO）+ 雷达 <code class="inline">FSYNC</code> 2Pin 插座。</li>
        <li><strong>视场角处理：</strong> 视元原装镜头为 <code class="inline">206°×117°</code>，在驱动里启用我们的 <code class="inline">1200×1200</code> 居中裁剪补丁后，自动切掉两侧拍支架的冗余超广角，得到 <strong><code class="inline">117°×117°</code> 纯对称正方形无暗角画面</strong>！</li>
      </ul>
    `,
    dtsFile: "rk_official_ref/lubancat4_cam0_sc233hgs_overlay.dts"
  }
};

window.PORTAL_DATA.tab11 = `
<div class="page-header">
  <div class="kicker">Module 11 · RK3588S (LubanCat-4 &amp; Radxa ROCK 5C) × SC233HGS Master Plan</div>
  <h2>双主板实战全案：鲁班猫 4 V1 与 瑞莎 ROCK 5C 适配 SC233HGS 全流程（剥离 BMI270 纯净版）</h2>
  <p>既然旋转雷达硬件本身自带惯导与同步脉冲，我们彻底砍掉多余的外部 <code class="inline">BMI270</code>，聚焦<strong>“RK3588S 大内存算力底座 + SC233HGS 全局快门 + 雷达硬触发”</strong>，为你提供鲁班猫与瑞莎两套完整落地方案。</p>
</div>

<div class="card">
  <h3>一、三套硬件落地组合一键切换对比（含鲁班猫 4 V1 &amp; 瑞莎 ROCK 5C）</h3>
  <div class="filter-bar">
    <button class="pill-btn active" onclick="selectSc233Plan('lubancat_22p', this)">🐱 鲁班猫 4 V1 + 22Pin-4L 标准模组</button>
    <button class="pill-btn" onclick="selectSc233Plan('radxa_22p', this)">⚡ 瑞莎 ROCK 5C + AC020 免画板直插</button>
    <button class="pill-btn" onclick="selectSc233Plan('shiyuan_coax', this)">🧵 鲁班猫/瑞莎 + 视元极细同轴圆头模组</button>
  </div>
  <div id="sc233PlanBox" style="margin-top:14px;"></div>
</div>

<div class="card">
  <h3>二、从 AR0234 切换到 SC233HGS：全新梳理的 6 步标准开发流程（重点攻克 ISP30 JSON！）</h3>
  <div class="alert alert-warn" style="margin-bottom:16px;">
    <strong>🔑 最关键的工程分水岭（黑白 <code class="inline">-MS</code> vs 彩色 <code class="inline">-CS</code>）：</strong>
    如果你的 FAST-LIVO 系统<strong>只需要高精度三维建图与定位、不需要给点云染真彩色</strong>，强烈建议买 <strong><code class="inline">SC233HGS</code> 黑白版（Mono）</strong>——不仅暗光信噪比高出近 3 倍，而且<strong>完全绕开复杂的彩色 ISP 标定（无需折腾白平衡与色彩矩阵）</strong>，开发周期缩短一半！若必须输出真彩点云，请按下表 Step 4 的三级方案解决 <code class="inline">ISP30 .json</code>。
  </div>

  <div class="grid-2">
    <div style="padding:16px;border-radius:12px;border:1px solid var(--border);background:var(--bg-elev);">
      <span class="badge">Step 1 ~ Step 3 · 内核驱动与硬件点亮</span>
      <h4 style="margin:10px 0 8px;">合入开源初始化表 + 验证 <code class="inline">0xCB61</code></h4>
      <ol style="margin:0;padding-left:18px;font-size:13.5px;">
        <li><strong>驱动骨架合成：</strong> 拿仓库现成的瑞芯微官方驱动 <code class="inline">rk_official_ref/sc132gs_rk6.1.c</code> 当模板（它已完整实现瑞芯微 <code class="inline">RKMODULE_GET_MODULE_INFO</code> 等私有 ioctl），将初始化寄存器数组替换为我们刚抓回来的开源真机表 <strong><code class="inline">rk_official_ref/camemake_sc233hgs_regs.inc</code></strong>。</li>
        <li><strong>修改 4 处芯片特征宏：</strong>
          <br/>• 芯片 ID：<code class="inline">0x3107/0x3108 == 0xCB61</code>（I2C 7位地址 <code class="inline">0x30</code>）
          <br/>• 睡眠/开流寄存器：改为 <strong><code class="inline">0x2100</code></strong>（<code class="inline">0x01</code> 开流，<code class="inline">0x00</code> 待机，千万别沿用 <code class="inline">0x0100</code>！）
          <br/>• 关闭片上自动曝光：确认初始化含 <code class="inline">{0x3e03, 0x0b}</code>，把控制权交给主控
          <br/>• 像素格式：彩色版填 <code class="inline">MEDIA_BUS_FMT_SBGGR10_1X10</code>，黑白版填 <code class="inline">MEDIA_BUS_FMT_Y10_1X10</code>
        </li>
        <li><strong>加载设备树插件体检：</strong> 编译并启用对应主板的 <code class="inline">.dtbo</code>，开机执行 <code class="inline">dmesg | grep -i sc233</code> 看到识别成功，且 <code class="inline">media-ctl -p -d /dev/media0</code> 链路完整连通至 <code class="inline">rkisp0</code>。</li>
      </ol>
    </div>

    <div style="padding:16px;border-radius:12px;border:1px solid var(--border);background:var(--bg-elev);">
      <span class="badge badge-ok">Step 4 ~ Step 6 · ISP 破局、方形裁切与雷达同步</span>
      <h4 style="margin:10px 0 8px;">三级 IQ 策略 + <code class="inline">1200×1200</code> + <code class="inline">FSYNC</code></h4>
      <ol start="4" style="margin:0;padding-left:18px;font-size:13.5px;">
        <li><strong>三级 <code class="inline">RKISP (ISP30)</code> 破局法：</strong>
          <br/>• <strong>L1（黑白版最爽路线）：</strong> 无需彩色调优，直接从 <code class="inline">rkcif</code> 或极简线性灰度通道采无损 8-bit 灰度图直喂 FAST-LIVO2，配合用户态平滑曝光控制脚本即可。
          <br/>• <strong>L2（向卖家要现成 ISP30 JSON）：</strong> 德创信或视元智能（其 <code class="inline">Seeker OMNI-4P</code> 即为 RK3588）若有现成 <code class="inline">sc233hgs_xxx.json</code>（注意必须是 <code class="inline">ISP v3.0</code>，不能拿 RK3576 的 <code class="inline">ISP v3.9</code>），拷入 <code class="inline">/etc/iqfiles/</code> 即刻完工！
          <br/>• <strong>L3（自制应急彩色 JSON）：</strong> 复制仓库内同为 <code class="inline">1/2.6" 3.0μm</code> 的 <code class="inline">ar0234_default_default.json</code> 改名为 <code class="inline">sc233hgs_default_default.json</code>，把 <code class="inline">BayerPattern</code> 改为 <code class="inline">"BGGR"</code>、10bit 黑电平 <code class="inline">BLC</code> 核对为 <code class="inline">64</code>，即可跑通 RKAIQ 3A 自动曝光与基础色彩！
        </li>
        <li><strong>居中方形裁切与硬触发：</strong> 合入下方 <code class="inline">1200×1200</code> 偶对齐裁剪（列起点 <code class="inline">0x0170</code>）与 <code class="inline">FSYNC</code> 外部触发补丁，把旋转雷达同步线接入 <code class="inline">D3 (FSYNC)</code>。</li>
        <li><strong>标定与实跑：</strong> 用 Kalibr <code class="inline">pinhole-equi</code> 标定内参，锁死 M12 镜头 UV 胶，接入 FAST-LIVO2！</li>
      </ol>
    </div>
  </div>
</div>

<div class="grid-2">
  <div class="card">
    <h3>三、核心补丁源码：SC233HGS <code class="inline">1200×1200</code> 裁剪 + 激光雷达 <code class="inline">FSYNC</code> 硬触发</h3>
    <p style="font-size:13px;color:var(--text-muted);">完整版已保存在本地仓库 <code class="inline">rk_official_ref/rk3588_sc233hgs_fastlivo_patches.h</code>：</p>
    <div class="code-box">
      <div class="code-header"><span>SC233HGS 方形 ROI + 雷达硬同步 + Group Hold 原子曝光</span><button class="copy-btn" onclick="copyCode(this)">复制代码</button></div>
      <pre>/* 1. 居中 1200x1200 正方形裁剪（偏移 360 为偶数，完美保持 SBGGR10 色彩相位不变！） */
static const struct regval sc233hgs_1200x1200_roi[] = {
    {0x3208, 0x04}, {0x3209, 0xb0}, /* Width  = 1200 */
    {0x320a, 0x04}, {0x320b, 0xb0}, /* Height = 1200 */
    {0x3210, 0x01}, {0x3211, 0x70}, /* Col Start = 8 + 360 = 368 (0x0170) */
    {0x3212, 0x00}, {0x3213, 0x08}, /* Row Start = 8 */
};

/* 2. 开启旋转激光雷达 FSYNC (Pin D3) 上升沿硬触发 + LED STROBE (Pin A7) 曝光输出 */
static const struct regval sc233hgs_lidar_trigger_en[] = {
    {0x300a, 0x00}, /* FSYNC(Bit2) 与 EFSYNC(Bit6) 均设为输入模式 */
    {0x3224, 0x92}, /* Bit[4]=1 选中 FSYNC(D3) 作为触发脚（若用 EFSYNC 设 0x82） */
    {0x34f0, 0x00}, /* 开启 LED STROBE 在真实曝光积分期间输出高电平 */
    {0x3032, 0x00}, /* 关闭 STROBE PWM，输出纯净曝光窗口脉冲 */
    {0x3222, 0x01}, /* Bit[0]=1 正式切入外触发同步模式！等待雷达脉冲 */
};

/* 3. Group Hold 原子更新曝光（防止跨帧撕裂闪烁，曝光上限建议锁在 ≤ 4ms） */
u32 exp_16ths = exp_lines &lt;&lt; 4;
sc233hgs_write(s, 0x3800, 0x00); /* 开始打包 Group 0 */
sc233hgs_write(s, 0x3e00, (exp_16ths &gt;&gt; 16) &amp; 0x0f);
sc233hgs_write(s, 0x3e01, (exp_16ths &gt;&gt; 8) &amp; 0xff);
sc233hgs_write(s, 0x3e02, exp_16ths &amp; 0xf0);
sc233hgs_write(s, 0x3800, 0x10); /* 结束打包 */
sc233hgs_write(s, 0x3800, 0x60); /* 下一帧起始瞬间原子生效 */</pre>
    </div>
  </div>

  <div class="card">
    <h3>四、设备树 Overlay 关键片段（鲁班猫 4 <code class="inline">CAM0</code> vs 瑞莎 <code class="inline">ROCK 5C</code>）</h3>
    <p style="font-size:13px;color:var(--text-muted);">两份完整可编译 <code class="inline">.dts</code> 均已躺在你本地 <code class="inline">rk_official_ref/</code> 目录中：</p>
    <div class="code-box">
      <div class="code-header"><span>I2C3 @ 0x30 传感器节点核心写法对比</span><button class="copy-btn" onclick="copyCode(this)">复制代码</button></div>
      <pre>&amp;i2c3 {
    status = "okay";
    sc233hgs_cam0: sc233hgs@30 {
        compatible = "smartsens,sc233hgs";
        reg = &lt;0x30&gt;; /* SID 接地默认 0x30；拉高则为 0x32 */

        /* 【鲁班猫裸头无晶振】用主控 24MHz 时钟：
         * clocks = &lt;&amp;cru CLK_MIPI_CAMARAOUT_M3&gt;;
         * 【瑞莎/德创信 22Pin 板载 27MHz 有源晶振】必须用 fixed-clock 防冲突： */
        clocks = &lt;&amp;sc233hgs_27m_clk&gt;;
        clock-names = "xvclk";

        reset-gpios = &lt;&amp;gpio1 11 GPIO_ACTIVE_LOW&gt;; /* XSHUTDN 低有效 */
        rockchip,camera-module-index = &lt;0&gt;;
        rockchip,camera-module-facing = "back";
        rockchip,camera-module-name = "default";
        rockchip,camera-module-lens-name = "default";

        port {
            sc233hgs_out: endpoint {
                remote-endpoint = &lt;&amp;csidphy0_in_sc233&gt;;
                /* 22Pin-4L 填 &lt;1 2 3 4&gt; (0x3018=0x7a)；2-Lane 同轴填 &lt;1 2&gt; (0x3018=0x3a) */
                data-lanes = &lt;1 2 3 4&gt;;
            };
        };
    };
};</pre>
    </div>
  </div>
</div>
`;

/* =========================================================================
 * Module 12 Data: Lens Optical Manual, Local Archive & Taobao Directory
 * ========================================================================= */
window.PORTAL_DATA.tab12 = `
<div class="page-header">
  <div class="kicker">Module 12 · Optical Lens Manual, Local Datasheets &amp; Verified Taobao Stores</div>
  <h2>镜头光学手册库、本地资料包直达与适配淘宝店家全景导航</h2>
  <p>汇集本仓库已归档的全部传感器/模组 PDF 手册、针对 <code class="inline">1/2.6" SC233HGS / AR0234</code> 的镜头光学规格书，以及淘宝实名认证可买的模组店、源头镜头店与一键询盘话术。</p>
</div>

<div class="card">
  <h3>一、本地工程资料包直达（点击即可在浏览器中直接打开阅读 PDF / 源码）</h3>
  <div class="grid-3">
    <a href="docs/datasheets/SmartSens_SC233HGS_Datasheet_V0.2_CN.pdf" target="_blank" style="text-decoration:none;color:inherit;padding:14px;border-radius:10px;border:1px solid var(--primary);background:var(--primary-dim);display:block;">
      <span class="badge badge-ok">官方芯片手册 · 36页 PDF</span>
      <h4 style="margin:8px 0 4px;color:var(--primary);">SmartSens SC233HGS 数据手册 V0.2</h4>
      <p style="margin:0;font-size:12.5px;color:var(--text-muted);">完整包含 48-pin CSP 焊球图、MIPI 寄存器、外触发 FSYNC/Slave 时序、Group Hold 与光学 CRA 曲线。</p>
    </a>
    <a href="docs/datasheets/ShiYuan_RK3576_EGO_QuadCam_Brief.pdf" target="_blank" style="text-decoration:none;color:inherit;padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-elev);display:block;">
      <span class="badge">参考模组规格书 · 4页 PDF</span>
      <h4 style="margin:8px 0 4px;">视元智能 EGO 四目模组规格书</h4>
      <p style="margin:0;font-size:12.5px;color:var(--text-muted);">1920×1200 / 206°×117° 极细同轴线相机头与 BTB 接口实物参考。</p>
    </a>
    <a href="docs/datasheets/DC-AR0234-65MM-2950V1_Drawing_Pinout.pdf" target="_blank" style="text-decoration:none;color:inherit;padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-elev);display:block;">
      <span class="badge">机械与引脚图纸 · PDF</span>
      <h4 style="margin:8px 0 4px;">德创信 30Pin 全局快门模组工程图</h4>
      <p style="margin:0;font-size:12.5px;color:var(--text-muted);">含双耳 M12 镜头座结构尺寸与 30Pin FPC 完整引脚定义对照。</p>
    </a>
  </div>
  <div style="margin-top:12px;font-size:13px;color:var(--text-muted);">
    📂 <strong>已归档本地代码清单（位于 <code class="inline">rk_official_ref/</code> 与 <code class="inline">docs/</code>）：</strong>
    <a href="rk_official_ref/camemake_sc233hgs_regs.inc" target="_blank" style="color:var(--primary);">camemake_sc233hgs_regs.inc (真机初始化表)</a> ·
    <a href="rk_official_ref/camemake_sc233hgs_sc233hgs.c" target="_blank" style="color:var(--primary);">camemake_sc233hgs_sc233hgs.c</a> ·
    <a href="rk_official_ref/lubancat4_cam0_sc233hgs_overlay.dts" target="_blank" style="color:var(--primary);">lubancat4_cam0_sc233hgs_overlay.dts</a> ·
    <a href="rk_official_ref/radxa_rock5c_sc233hgs_overlay.dts" target="_blank" style="color:var(--primary);">radxa_rock5c_sc233hgs_overlay.dts</a> ·
    <a href="rk_official_ref/rk3588_sc233hgs_fastlivo_patches.h" target="_blank" style="color:var(--primary);">rk3588_sc233hgs_fastlivo_patches.h</a> ·
    <a href="docs/05_sc233hgs_rk3588s_dual_board_and_lens_manual.md" target="_blank" style="color:var(--primary);">05_双板方案与镜头手册.md</a>
  </div>
</div>

<div class="card">
  <h3>二、<code class="inline">1/2.6"</code> 传感器配套鱼眼镜头光学规格书（视元原装款 vs 旋转雷达黄金推荐款）</h3>
  <p style="font-size:13.5px;">给 <code class="inline">SC233HGS</code> 或 <code class="inline">AR0234CS</code>（感光面 <code class="inline">5.76 × 3.60 mm</code>，裁方后 <code class="inline">3.60 × 3.60 mm</code>，<code class="inline">CRA = 15°</code>）配镜头，核心看以下 9 项硬指标（你也可切换到左侧 <strong>【06 光学实验室】</strong> 实时拖动滑块预览成像圈！）：</p>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>光学 / 机械参数项</th>
          <th>视元 EGO 原装鱼眼镜头（反推还原规格）</th>
          <th>⭐ 旋转雷达 + FAST-LIVO 黄金推荐镜头</th>
          <th>选错踩坑后果说明</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>有效焦距 (EFL)</strong></td>
          <td><strong><code class="inline">1.80 mm ~ 1.85 mm</code></strong>（理论中心值 1.84mm）</td>
          <td><strong><code class="inline">1.48 mm ~ 1.56 mm</code></strong>（首选 1.50mm）</td>
          <td>焦距 &gt; 2.0mm 则垂直 FOV &lt; 105°，达不到 120° 要求</td>
        </tr>
        <tr>
          <td><strong>投影畸变模型</strong></td>
          <td>等立体角投影 <code class="inline">r = 2f·sin(θ/2)</code></td>
          <td><strong>等距鱼眼投影 <code class="inline">r = f·θ</code></strong>（Kalibr <code class="inline">equi</code> 最准）</td>
          <td>切勿买宣传“零畸变”的镜头（无法突破 120° 物理极限）</td>
        </tr>
        <tr>
          <td><strong>全画幅 (1920×1200) FOV</strong></td>
          <td><strong><code class="inline">206° (H) × 117° (V)</code></strong></td>
          <td><code class="inline">~185° (H) × 137.5° (V)</code></td>
          <td>206° 水平过宽易拍到侧面雷达外壳，建议软件/寄存器裁方</td>
        </tr>
        <tr>
          <td><strong>裁方后 (1200×1200) FOV</strong></td>
          <td><strong><code class="inline">117° × 117°</code></strong>（贴近 120° 下限）</td>
          <td><strong><code class="inline">137.5° × 137.5°</code></strong>（正中 120°~150° 靶心！）</td>
          <td>正方形视场与旋转雷达全向点云重叠率最均衡</td>
        </tr>
        <tr>
          <td><strong>像圈直径 (Image Circle)</strong></td>
          <td><code class="inline">Φ ≈ 5.8 mm ~ 6.0 mm</code></td>
          <td>全幅选 <strong><code class="inline">Φ ≥ 6.8mm (1/2.5")</code></strong>；仅裁方 <code class="inline">Φ ≥ 5.2mm</code> 即可</td>
          <td>若买成 1/4"（Φ3.6mm）小镜头，画面四周会出现巨大死黑圆圈</td>
        </tr>
        <tr>
          <td><strong>光圈 (F/#) &amp; 解析力</strong></td>
          <td><code class="inline">F2.0 ~ F2.2</code> · 3MP~5MP</td>
          <td><strong><code class="inline">F2.0</code> 大光圈 · <code class="inline">≥ 5MP (500万像素级)</code></strong></td>
          <td>F2.0 可把室内曝光压在 2~3ms 内；低于 2MP 的安防塑胶镜边缘糊</td>
        </tr>
        <tr>
          <td><strong>主光线入射角 (CRA)</strong></td>
          <td><code class="inline">≤ 13°</code></td>
          <td><strong><code class="inline">≤ 15°</code></strong>（全玻 M12 鱼眼普遍为 7°~13°）</td>
          <td>CRA 过大（&gt;25° 手机镜）会导致彩色版四角严重偏红发青</td>
        </tr>
        <tr>
          <td><strong>红外滤光片 (IR Filter)</strong></td>
          <td>彩色版内置 <code class="inline">650nm ± 10nm</code> IR-Cut</td>
          <td><strong>彩色版必选带 <code class="inline">IR650</code></strong>；黑白版可选无滤光片或 <code class="inline">IR650</code></td>
          <td>彩色相机漏装 IR650 会导致白天树叶、黑衣服全部变成诡异粉紫色！</td>
        </tr>
        <tr>
          <td><strong>螺纹接口与镜座孔距</strong></td>
          <td>微型 M8×P0.35 或紧凑定制座（出厂点胶锁死）</td>
          <td>标准 <strong><code class="inline">M12 × P0.5</code> 金属镜筒</strong> + <code class="inline">18mm/20mm</code> 金属镜座</td>
          <td>旋转雷达高频微振，调好清晰度后必须点 <strong>UV 紫外胶</strong> 锁死螺纹！</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="card">
  <h3>三、适配我们项目的淘宝真实店家全景名录（模组店 + 源头光学镜头店 + 转接配件店）</h3>
  <div class="grid-3">
    <div style="padding:15px;border-radius:12px;border:1px solid var(--border);background:var(--bg-elev);">
      <span class="badge badge-ok">类别 1 · SC233HGS 模组店家</span>
      <h4 style="margin:10px 0 8px;">4 家可直接搜到的现货店</h4>
      <ul style="margin:0;padding-left:18px;font-size:13px;">
        <li><strong>深圳市德创信影像科技企业店</strong>（你最早看的那家！）：进店搜 <code class="inline">SC233HGS 22PIN-4L</code>（¥170~¥230），标准 22Pin 4-Lane，<strong>可直接插瑞莎 ROCK 5C + AC020 免画板</strong>，且店内自带 175°/200° 鱼眼镜头库可代拧好发货！</li>
        <li><strong>视元智能（淘宝搜：<code class="inline">视元智能</code> / <code class="inline">Seeker OMNI</code>）</strong>：你刚问过可拆卖的 <strong>极细同轴圆头子模组</strong>，适合极致狭小穿线结构（前提：确认附送 BTB 引脚图与 RK3588 JSON）。</li>
        <li><strong>奥唯思FPGA（深圳市奥唯思科技）</strong>：淘宝搜 <code class="inline">VS-SC233HGS</code>，机器视觉老店，<strong>黑白版与彩色版分明</strong>，原理图与引脚给得极爽快。</li>
        <li><strong>创腾兴光电 / 鸿岚电子全局快门厂家</strong>：淘宝搜 <code class="inline">SC233HGS MIPI 摄像头模组</code>，支持定制排线与不同板型。</li>
      </ul>
    </div>

    <div style="padding:15px;border-radius:12px;border:1px solid var(--border);background:var(--bg-elev);">
      <span class="badge badge-warn">类别 2 · M12 鱼眼镜头源头店</span>
      <h4 style="margin:10px 0 8px;">单买 <code class="inline">1/2.5" 1.5mm</code> 镜头怎么搜</h4>
      <ul style="margin:0;padding-left:18px;font-size:13px;">
        <li><strong>精准搜索词：</strong> 淘宝直接搜 <strong><code class="inline">M12 鱼眼镜头 1.5mm 1/2.5 500万 IR650</code></strong> 或 <strong><code class="inline">M12 1.56mm 1/2.5 广角鱼眼</code></strong>（单价约 ¥35~¥85）。</li>
        <li><strong>靠谱店铺群体：</strong> <strong>杰瑞通光学、瑞杰光学、景明光学、微视工业镜头、星瞳 OpenMV 周边光学店</strong>。</li>
        <li><strong>避坑提示：</strong> 别去搜“长步道 / 慕藤光”（他们主要做几百上千元的 C 口大型工业镜头，几乎不卖微型 M12 镜头）；也别搜“无畸变鱼眼”（光学上自相矛盾，超过 130° 必选等距鱼眼）。</li>
        <li><strong>必顺手买的耗材：</strong> 淘宝搜 <code class="inline">镜头锁焦 UV胶 带紫外小手电</code>（¥12 包邮），标定前锁死焦距！</li>
      </ul>
    </div>

    <div style="padding:15px;border-radius:12px;border:1px solid var(--border);background:var(--bg-elev);">
      <span class="badge">类别 3 · 主板与转接配件店</span>
      <h4 style="margin:10px 0 8px;">鲁班猫 &amp; 瑞莎配套硬件</h4>
      <ul style="margin:0;padding-left:18px;font-size:13px;">
        <li><strong>瑞莎免画板组合：</strong> 淘宝搜 <strong><code class="inline">瑞莎官方旗舰店</code></strong> 或瑞莎授权店，拍 <code class="inline">ROCK 5C (8GB/16GB)</code> + <strong><code class="inline">Radxa Camera Adapter (AC020 31P转22P)</code></strong> + 同向/反向 22Pin 0.5mm 软排线。</li>
        <li><strong>鲁班猫 4 V1 转接连接器：</strong> 若自己嘉立创免费打样转接小板，淘宝搜 <strong><code class="inline">AXE630124 30P 0.4mm 公座</code></strong>（¥2/个，扣鲁班猫 CAM0 母座）+ <code class="inline">FPC 0.5mm 22P 下接翻盖连接器</code> + <code class="inline">GH1.25 2P 贴片立式/卧式带线</code>（接旋转雷达触发）。</li>
      </ul>
    </div>
  </div>

  <div class="grid-2" style="margin-top:16px;margin-bottom:0;">
    <div class="code-box" style="margin:0;">
      <div class="code-header"><span>一键复制 ①：发给【德创信 / 奥唯思】买 22Pin SC233HGS 话术</span><button class="copy-btn" onclick="copyCode(this)">复制发给客服</button></div>
      <pre>你好，我们要基于 RK3588S 开发激光雷达视觉项目，想拍你们家的 SC233HGS 22Pin-4Lane 全局快门 MIPI 模组，请技术帮忙确认 4 点：
1. 请问现货有【黑白版(-MS)】和【彩色版(-CS)】可选吗？
2. 模组小板上的 22Pin 排线定义是树莓派 CM4/Pi5 标准 4-Lane 定义吗？板上自带几 MHz 的晶振（24M 还是 27M）？请发一下小板原理图或引脚定义表（重点看 FSYNC 外触发脚位置和 I2C 上拉电压）。
3. 镜头能不能直接帮我们配一颗【1/2.5英寸、焦距 1.5mm~1.56mm 左右（在 1200x1200 区域约 135°~140°）、带 IR650 滤光片（若拍彩色版）】的全玻 M12 鱼眼镜头？
4. 请问有没有配套瑞芯微 RK3588 (ISP30) 的 Linux 驱动源码 sc233hgs.c 和 rkaiq .json 调优文件可以发我们参考？</pre>
    </div>

    <div class="code-box" style="margin:0;">
      <div class="code-header"><span>一键复制 ②：发给【视元智能】单买拆机极细同轴圆头 SC233HGS 话术</span><button class="copy-btn" onclick="copyCode(this)">复制发给客服</button></div>
      <pre>你好，刚才确认了你们的 EGO 相机可以拆卖，我们只需要【单颗 SC233HGS 相机子模组 + 极细同轴线】（不需要 BMI270 小板，也不需要 RK3576 主板），准备自己做转接板接到 RK3588S 上跑激光雷达 SLAM，下单前请确认 4 点：
1. 这颗子模组是彩色版还是黑白版？单颗含同轴线多少钱？
2. 必须麻烦提供一下【同轴线末端 BTB 连接器的具体型号】以及【完整的引脚定义图 Pinout】（我们需要核对供电电压、I2C、引出了几路 MIPI Lane，以及 FSYNC 外触发引脚）。
3. 看到你们也有 RK3588 平台的产品，请问买相机模组能一并提供适配 RK3588 (ISP30) 的 sc233hgs.c 驱动和 rkaiq .json 文件吗？
4. 相机头内部自带了 2.8V/1.8V/1.2V LDO 稳压芯片，还是需要我们在转接板上提供这三路电压？</pre>
    </div>
  </div>
</div>
`;
