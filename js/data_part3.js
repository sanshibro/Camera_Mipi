window.PORTAL_DATA = window.PORTAL_DATA || {};

/* =========================================================================
 * Module 06: RKISP v3.0 (ISP30) & SC233HGS IQ Tuning Strategy
 * ========================================================================= */
window.PORTAL_DATA.tab6 = `
<div class="page-header">
  <div class="kicker">Module 06 · RKISP v3.0 (ISP30) Strategy &amp; FAST-LIVO Subtractive Tuning</div>
  <h2>RKISP 与 IQ 调优破局：<code class="inline">SC233HGS</code> 在 RK3588S 上的三级方案与必改 4 处减法参数</h2>
  <p>彻底解决“换用国产 <code class="inline">SC233HGS</code> 后如何搞定瑞芯微 <code class="inline">ISP30 .json</code> 调优文件”，以及如何避免默认 ISP 参数毁掉旋转雷达 SLAM 精度。</p>
</div>

<div class="card">
  <h3>一、<code class="inline">SC233HGS</code> 接入 RK3588S (<code class="inline">ISP30</code>) 的全网排查结论与三级破局路线</h3>
  <div class="alert alert-danger" style="margin-bottom:12px;">
    <strong>🔍 五大官方/开源仓库实测核查结论（无公开现成 <code class="inline">sc233hgs</code> JSON）：</strong><br/>
    已逐库遍历 <strong>① 瑞芯微官方 <code class="inline">camera_engine_rkaiq v6.0x31.0</code>（共 178 个 IQ，<code class="inline">isp3x</code> 仅 10 款卷帘芯片）</strong>、<strong>② 野火 <code class="inline">LubanCat/camera_engine_rkaiq</code>（108 个 IQ）</strong>、<strong>③ 瑞莎 <code class="inline">radxa-pkg/rockchip-iqfiles</code>（RK3588 目录仅 <code class="inline">ar0234</code> 一款全局快门）</strong>、<strong>④ Khadas/Mixtile SDK（145/112 个 IQ）</strong> 及 <strong>⑤ 开源驱动源头 <code class="inline">Camemake</code></strong>（注：其目录下的 <code class="inline">manifest.json</code> 仅是 12 行 8090 端口网页预览元数据，并非 RKAIQ 调优文件；真正的 RK3588 IQ 文件体积为 <code class="inline">400KB~900KB</code> 且内含 <code class="inline">"scene_isp30"</code> 节点！）——目前公开库均无现成 <code class="inline">sc233hgs</code> IQ 文件。
  </div>
  <div class="alert alert-warn" style="margin-bottom:16px;">
    <strong>⚠️ 跨代不兼容红线：</strong> 鲁班猫 4 V1 与瑞莎 ROCK 5C 的 RK3588S 内置的是 <strong><code class="inline">ISP30 (scene_isp30)</code></strong>，而视元智能那块小板 RK3576 内置的是 <strong><code class="inline">ISP39</code></strong>。两代结构体不互通，请按下面三级免暗室策略稳妥落地：
  </div>

  <div class="grid-3" style="margin-bottom:0;">
    <div class="stat-card" style="border-top:3px solid var(--success);">
      <span class="badge badge-ok">路线 1 · 黑白版 (-MS) 极速免调色</span>
      <h4 style="margin:10px 0 6px;">零 JSON 烦恼 · 最高暗光信噪比</h4>
      <p style="font-size:13px;margin:0;">若 FAST-LIVO2 只需高精度定位建图、无需给点云染真彩色，直接买 <strong><code class="inline">SC233HGS-MS1NN00</code> 黑白版</strong>！直接从 <code class="inline">rkcif (/dev/video0)</code> 读取原生无损灰度图，连 <code class="inline">rkaiq_3A_server</code> 调白平衡与色彩矩阵都省了，配 20 行用户态平滑曝光控制脚本即可完工！</p>
    </div>

    <div class="stat-card" style="border-top:3px solid var(--primary);">
      <span class="badge">路线 2 · 彩色版 (-CS) 卖家现成 ISP30</span>
      <h4 style="margin:10px 0 6px;">下单附带 RK3588 原生 JSON</h4>
      <p style="font-size:13px;margin:0;">向<strong>德创信、奥唯思或视元智能</strong>（视元旗下 <code class="inline">Seeker OMNI-4P</code> 正是 RK3588 主控！）采购彩色版时，明确要求附带适配 <strong>RK3588 <code class="inline">ISP30</code></strong> 的 <code class="inline">sc233hgs_xxx.json</code>，重命名为 <code class="inline">/etc/iqfiles/sc233hgs_default_default.json</code> 即可一步点亮全彩！</p>
    </div>

    <div class="stat-card" style="border-top:3px solid var(--warn);">
      <span class="badge badge-warn">路线 3 · 彩色版自制应急 JSON</span>
      <h4 style="margin:10px 0 6px;">复用同靶面 JSON 改 <code class="inline">BGGR</code></h4>
      <p style="font-size:13px;margin:0;">万一卖家手头没 RK3588 JSON，直接复制本仓库 <code class="inline">rk_official_ref/</code> 下同为 <code class="inline">1/2.6" 3.0μm</code> 的 <code class="inline">ISP30</code> 模板 JSON 重命名为 <code class="inline">sc233hgs_default_default.json</code>，把 <code class="inline">BayerPattern</code> 改为 <strong><code class="inline">"BGGR"</code></strong>，确认 10-bit 黑电平 <code class="inline">BLC = 64</code>，即可先跑起正常 3A 与色彩！</p>
    </div>
  </div>
</div>

<div class="card">
  <h3>二、RKAIQ 三段式文件名咬合铁律（错一个字母都会退回全黑/惨绿！）</h3>
  <p><code class="inline">rkaiq_3A_server</code> 启动时通过驱动 <code class="inline">RKMODULE_GET_MODULE_INFO</code> 拼装路径，必须与设备树严格一致：</p>
  <div class="code-box">
    <div class="code-header"><span>/etc/iqfiles/ 自动寻址公式</span></div>
    <pre>&lt;驱动 SC233HGS_NAME&gt;_&lt;rockchip,camera-module-name&gt;_&lt;rockchip,camera-module-lens-name&gt;.json
         ↓                         ↓                                 ↓
     sc233hgs        _          default              _            default            .json</pre>
  </div>
</div>

<div class="card">
  <h3>三、针对旋转激光雷达 + FAST-LIVO2 必做的 4 处 JSON“减法调优”</h3>
  <p>商业模组给的默认 <code class="inline">.json</code> 往往是为静态安防监控调的，拿到 <code class="inline">sc233hgs_default_default.json</code> 后务必修改以下 4 处，否则高速旋转必出重影或运动模糊：</p>

  <div class="grid-2" style="margin-bottom:0;">
    <div>
      <h4>1. 锁死自动曝光（AE）上限 ≤ 4ms（防旋转拖影！）</h4>
      <p style="font-size:13px;">默认 AE 常允许快门拉长到 <code class="inline">0.02s~0.033s</code>（20~33ms），旋转时必糊。将其钳制在 <code class="inline">0.004s</code>（4ms）以内，暗处靠 <code class="inline">SC233HGS</code> 高感光模拟增益补偿：</p>
      <div class="code-box">
        <div class="code-header"><span>ae_calib · LinearAeCtrl.Route</span><button class="copy-btn" onclick="copyCode(this)">复制配置</button></div>
        <pre>"TimeDot": [0, 0.0006, 0.0015, 0.0025, 0.004, 0.004],
"TimeDot_len": 6,
"GainDot": [1, 1.0, 1.5, 3.0, 6.0, 12.0],
"GainDot_len": 6,</pre>
      </div>
    </div>

    <div>
      <h4>2. 关 LSC 暗角表 + 关 3D 时域降噪 TNR + 降锐化</h4>
      <p style="font-size:13px;">换拧 <code class="inline">1.5mm</code> 鱼眼或裁剪 <code class="inline">1200×1200</code> 后，原镜头的 <code class="inline">lsc_v2</code> 会导致四周泛红或网格报错；<code class="inline">bayertnr_v2</code> 跨帧混合会留下旋转鬼影：</p>
      <div class="code-box">
        <div class="code-header"><span>关闭 lsc_v2 与 bayertnr_v2 防残影</span><button class="copy-btn" onclick="copyCode(this)">复制配置</button></div>
        <pre>"lsc_v2":      { "common": { "enable": 0 } },
"bayertnr_v2": { "TuningPara": { "enable": 0 } },
"sharp_v4":    { "TuningPara": { "enable": 1 /* sharp_ratio 降至 3~4 */ } }</pre>
      </div>
    </div>
  </div>
</div>
`;

/* =========================================================================
 * Module 07: Hardware FSYNC Trigger, STROBE Midpoint & Zero-Copy ROS Node
 * ========================================================================= */
window.PORTAL_DATA.tab7 = `
<div class="page-header">
  <div class="kicker">Module 07 · Rotating LiDAR FSYNC Hardware Sync &amp; Zero-Copy RGA ROS Node</div>
  <h2>硬同步与 ROS 接入：剥离 BMI270，直接与旋转激光雷达实现微秒级对齐 + RGA 零拷贝采图</h2>
  <p>利用 <code class="inline">SC233HGS</code> 原生 <code class="inline">FSYNC (Pin D3)</code> 外触发与 <code class="inline">LED STROBE (Pin A7)</code> 曝光窗口反馈，彻底消灭软件打戳的几十毫秒抖动。</p>
</div>

<div class="card">
  <h3>一、无外部 BMI270 的纯净硬同步闭环（雷达同步控制板 ↔ SC233HGS ↔ RK3588S）</h3>
  <div class="alert alert-success">
    <div class="alert-title">🏆 为什么要同时接 <code class="inline">FSYNC</code>（输入）与 <code class="inline">LED STROBE</code>（输出）两根信号线？</div>
    <div>
      <strong>1. <code class="inline">FSYNC (Pin D3)</code> 负责“同一微秒发令起跑”：</strong> 你的旋转雷达同步板（如 STM32/FPGA，与雷达共用同一 PPS/晶振时基）发出 20Hz/30Hz 脉冲（<strong>注意 3.3V 脉冲经 <code class="inline">10kΩ + 15kΩ</code> 分压至 1.8V</strong> 后进 <code class="inline">FSYNC</code>），<code class="inline">SC233HGS</code> 上升沿抖动容限高达 <strong>40ns</strong>！<br/>
      <strong>2. <code class="inline">LED STROBE (Pin A7)</code> 负责“抓准动态曝光正中心”：</strong> 室内外明暗变化时，曝光时长 <code class="inline">T_exp</code> 会在 <code class="inline">0.3ms ~ 4.0ms</code> 间动态浮动。图像真实的几何时刻不是触发瞬间，而是<strong>曝光积分中点 <code class="inline">t_mid = (t_rise + t_fall) / 2</code></strong>！开启 <code class="inline">SC233HGS</code> 的 <code class="inline">0x34f0=0x00</code> 后，Pin A7 会在像素真正积分期间拉高，同步板捕获上下沿算出微秒级 <code class="inline">t_mid</code> 连同帧号发给 RK3588S！
    </div>
  </div>

  <div class="code-box">
    <div class="code-header"><span>SC233HGS 外触发 + LED STROBE 寄存器激活序列（摘自本地 rk3588_sc233hgs_fastlivo_patches.h）</span><button class="copy-btn" onclick="copyCode(this)">复制寄存器配置</button></div>
    <pre>static const struct regval sc233hgs_lidar_fsync_enable[] = {
    {0x300a, 0x00}, /* 将 FSYNC(Bit2=0) 与 EFSYNC(Bit6=0) 均设为输入引脚 */
    {0x3224, 0x92}, /* Bit[4]=1 选中 Pin D3 (FSYNC) 作为触发源（若选 Pin B5 EFSYNC 则写 0x82） */
    {0x34f0, 0x00}, /* 开启 Pin A7 (LED STROBE) 在像素真实曝光积分期间输出高电平 */
    {0x3032, 0x00}, /* 关闭 STROBE PWM 调制，确保高低电平严格对齐曝光起止时刻 */
    {0x3222, 0x01}, /* Bit[0]=1 正式切入硬件外触发同步模式！（先设 0x00 自发流调通画面后再改为 0x01） */
};</pre>
  </div>
</div>

<div class="card">
  <h3>二、鲁班猫 4 V1 与 瑞莎 ROCK 5C 板端分步联调命令全集</h3>
  <div class="code-box">
    <div class="code-header"><span>RK3588S 终端一键排错与抓流命令（自动适配鲁班猫与瑞莎）</span><button class="copy-btn" onclick="copyCode(this)">复制命令集</button></div>
    <pre># 【第 1 步】扫描 I2C 总线验证供电、晶振与复位（鲁班猫 CAM0 扫 i2c-1；瑞莎 AC020 扫 i2c-3）
sudo i2cdetect -y -r 1    # 瑞莎执行: sudo i2cdetect -y -r 3
dmesg | grep -i sc233hgs
# 期望输出：sc233hgs 1-0030: SC233HGS id 0xcb61, 4 lanes, link 270000000 Hz

# 【第 2 步】核查 Media Controller 拓扑与自动定位输出节点
media-ctl -p -d /dev/media0
media-ctl -p -d /dev/media1
MAIN_DEV=$(grep -l "rkisp_mainpath" /sys/class/video4linux/video*/name | sed 's#/sys/class/video4linux/##;s#/name##')
echo "RKISP 主高清输出口: /dev/$MAIN_DEV"

# 【第 3 步】（彩色版）部署 ISP30 JSON 并重启 3A 服务；（黑白版可跳过此步直接抓 /dev/video0 Y8/Y10）
sudo cp sc233hgs_default_default.json /etc/iqfiles/
sudo systemctl restart rkaiq_3A.service

# 【第 4 步】先在自发流模式 (0x3222=0x00) 下抓取 1200x1200 正方形图像验证清晰度与帧率
v4l2-ctl -d /dev/$MAIN_DEV --set-fmt-video=width=1200,height=1200,pixelformat=NV12 \
         --stream-mmap=4 --stream-count=100 --stream-to=/tmp/sc233_1200x1200.nv12</pre>
  </div>
</div>

<div class="card">
  <h3>三、RK3588S 工业级 ROS 采集节点骨架：V4L2 DMABUF + RGA 零拷贝 + 雷达硬同步时间戳配对</h3>
  <div class="code-box">
    <div class="code-header"><span>sc233hgs_fastlivo_cam_node.cpp · 0% CPU 色彩转换与微秒级时间戳绑定</span><button class="copy-btn" onclick="copyCode(this)">复制 C++ 骨架</button></div>
    <pre>#include &lt;linux/videodev2.h&gt;
#include &lt;rga/im2d.hpp&gt;
#include &lt;rga/rga.h&gt;
#include &lt;ros/ros.h&gt;
#include &lt;sensor_msgs/Image.h&gt;
#include &lt;deque&gt;

struct LidarCamSyncStamp {
    uint32_t seq;
    ros::Time t_mid; // 雷达同步板捕获 SC233HGS STROBE 算出的 (t_rise + t_fall) / 2
};
std::deque&lt;LidarCamSyncStamp&gt; g_sync_queue; // UART / CAN 线程实时推入

void publishZeroCopyFrame(int dmabuf_fd_nv12, int w, int h, uint32_t frame_seq, ros::Publisher&amp; pub) {
    sensor_msgs::ImagePtr msg(new sensor_msgs::Image);
    msg-&gt;width = w;
    msg-&gt;height = h;
    msg-&gt;encoding = "bgr8"; // 若用 SC233HGS 黑白版直通，直接填 "mono8" 连 RGA 转换都省了！
    msg-&gt;step = w * 3;
    msg-&gt;data.resize(w * h * 3);

    // 调用 RK3588S 双核 RGA 硬件在 0.8ms 内把 NV12 DMABUF 转为 BGR8
    rga_buffer_t src = wrapbuffer_fd(dmabuf_fd_nv12, w, h, RK_FORMAT_YCbCr_420_SP);
    rga_buffer_t dst = wrapbuffer_virtualaddr(msg-&gt;data.data(), w, h, RK_FORMAT_BGR_888);
    imcvtcolor(src, dst, RK_FORMAT_YCbCr_420_SP, RK_FORMAT_BGR_888);

    // 严格按脉冲序号绑定真实曝光中点时间戳，彻底告别 ros::Time::now() 抖动
    while (!g_sync_queue.empty() &amp;&amp; g_sync_queue.front().seq &lt; frame_seq) {
        g_sync_queue.pop_front();
    }
    if (!g_sync_queue.empty() &amp;&amp; g_sync_queue.front().seq == frame_seq) {
        msg-&gt;header.stamp = g_sync_queue.front().t_mid;
        msg-&gt;header.frame_id = "camera";
        pub.publish(msg);
    }
}</pre>
  </div>
</div>
`;

/* =========================================================================
 * Module 08: Interactive Optical Simulator (Centered on SC233HGS)
 * ========================================================================= */
window.PORTAL_DATA.sensors = {
  sc233hgs:{ name: "SmartSens SC233HGS (当前锁定主选)", w: 1920, h: 1200, px: 3.0,  format: '1/2.6"' },
  og02b10: { name: "OmniVision OG02B10 (备选对比 1.23:1)", w: 1600, h: 1300, px: 3.0,  format: '1/2.9"' },
  sc235:   { name: "SmartSens SC235HGS (备选对比 4:3)",   w: 1600, h: 1200, px: 3.45, format: '1/2.6"' },
  sc132:   { name: "SmartSens SC132GS (野火旧款 1:1.18)", w: 1080, h: 1280, px: 2.7,  format: '1/4"'   },
  ar0234:  { name: "onsemi AR0234CS (同靶面对照参考)",    w: 1920, h: 1200, px: 3.0,  format: '1/2.6"' }
};

window.PORTAL_DATA.tab8 = `
<div class="page-header">
  <div class="kicker">Module 08 · Interactive SC233HGS Optical FOV &amp; ROI Simulator</div>
  <h2>交互式光学实验室：实时模拟 <code class="inline">SC233HGS</code> 靶面、鱼眼成像圈黑边与裁剪寄存器生成</h2>
  <p>一键对比<strong>推荐 <code class="inline">f=1.50mm</code> 等距鱼眼（137.5°×137.5°）</strong>、<strong>视元 EGO 原装 <code class="inline">f=1.84mm</code> 等立体角鱼眼（206°×117° 及裁方 117°×117°）</strong>，并自动生成 <code class="inline">SC233HGS</code> 窗口裁剪 C 代码。</p>
</div>

<div class="card">
  <h3>一键加载 <code class="inline">SC233HGS</code> 典型配镜方案预设</h3>
  <div class="filter-bar">
    <button class="pill-btn active" onclick="applyOptPreset('sc233_sq', this)">⭐ 黄金推荐：SC233HGS 裁1200×1200 + f=1.50mm 等距鱼眼 (137.5°×137.5°)</button>
    <button class="pill-btn" onclick="applyOptPreset('ego_crop', this)">✅ 视元原装头裁方：SC233HGS 裁1200×1200 + f=1.84mm 等立体角 (117°×117°)</button>
    <button class="pill-btn" onclick="applyOptPreset('ego206', this)">🔍 视元原装全幅还原：SC233HGS 1920×1200 + f=1.84mm (206°×117°)</button>
    <button class="pill-btn" onclick="applyOptPreset('bad_pinhole', this)">❌ 踩坑示范：误配 2.8mm 普通广角镜 (垂直仅 73° 不达标！)</button>
  </div>

  <div class="grid-2" style="margin-top:16px; margin-bottom:0;">
    <div>
      <div class="ctrl-group">
        <label><span>传感器型号（默认锁定 SC233HGS）</span></label>
        <select id="optSensor" class="ctrl-select" onchange="onSensorChange()"></select>
      </div>
      <div class="ctrl-group">
        <label><span>镜头光学投影模型</span></label>
        <select id="optModel" class="ctrl-select" onchange="updateOptSim()">
          <option value="equidistant" selected>等距鱼眼 Equidistant (r = f·θ，Kalibr equi 推荐)</option>
          <option value="equisolid">等立体角鱼眼 Equisolid (r = 2f·sin(θ/2)，视元原装款)</option>
          <option value="rectilinear">无畸变针孔广角 Rectilinear (r = f·tanθ)</option>
        </select>
      </div>
      <div class="ctrl-group">
        <label><span>镜头有效焦距 EFL (mm)</span><strong id="lblFocal">1.50 mm</strong></label>
        <input type="range" id="optFocal" min="1.00" max="4.00" step="0.02" value="1.50" oninput="updateOptSim()" />
      </div>
      <div class="ctrl-group">
        <label><span>镜头成像圈直径 Image Circle (mm)</span><strong id="lblIC">6.20 mm</strong></label>
        <input type="range" id="optIC" min="3.50" max="8.50" step="0.10" value="6.20" oninput="updateOptSim()" />
      </div>
      <div class="ctrl-group">
        <label><span>驱动输出窗口宽度 ROI Width (px，偶步进)</span><strong id="lblRoiW">1200 px</strong></label>
        <input type="range" id="optRoiW" min="600" max="1920" step="8" value="1200" oninput="updateOptSim()" />
      </div>
      <div class="ctrl-group">
        <label><span>驱动输出窗口高度 ROI Height (px，偶步进)</span><strong id="lblRoiH">1200 px</strong></label>
        <input type="range" id="optRoiH" min="600" max="1200" step="8" value="1200" oninput="updateOptSim()" />
      </div>
    </div>

    <div>
      <canvas id="optCanvas" width="460" height="290" style="width:100%; border-radius:10px; border:1px solid var(--border); margin-bottom:12px;"></canvas>
      <div id="optReadout"></div>
    </div>
  </div>

  <div class="code-box" style="margin-top:16px; margin-bottom:0;">
    <div class="code-header"><span>自动生成的传感器窗口裁剪寄存器 C 数组（直接粘贴进 sc233hgs.c）</span><button class="copy-btn" onclick="copyCode(this)">复制寄存器代码</button></div>
    <pre id="optRegCode"></pre>
  </div>
</div>
`;
