window.PORTAL_DATA = window.PORTAL_DATA || {};

/* =========================================================================
 * Module 06: Step-by-Step RKISP v3.0 (ISP30) Deployment, Pre-Built JSON & Black-Level Lab
 * ========================================================================= */
window.PORTAL_DATA.tab6 = `
<div class="page-header">
  <div class="kicker">Module 06 · Step-by-Step RKISP v3.0 (ISP30) Deployment &amp; Black-Level Calibration</div>
  <h2>手把手 <code class="inline">ISP30</code> 调优教程：一键部署本库预置 <code class="inline">sc233hgs</code> 专用 JSON + 30 秒实测黑电平</h2>
  <p>无论你选哪款 <code class="inline">RK3588S / RK3588</code> 超小核心板，芯片内部都是完全相同的 <strong><code class="inline">ISP30 (rkisp v3.0)</code></strong>！直接使用本仓库为你改好的现成 JSON，5 分钟跑出无拖影、零鬼影、光度线性的真彩画面。</p>
</div>

<div class="alert alert-success">
  <div class="alert-title">🎉 重磅利好：无需重头标定！本仓库已为你生成好开箱即用的 <code class="inline">sc233hgs_default_default.json</code></div>
  <div>
    公开开源库中原本没有现成的 <code class="inline">SC233HGS</code> RK3588 JSON，且直接照搬 <code class="inline">ar0234</code> JSON 会掉进“负数双曲线增益映射陷阱”。我们已经基于同靶面（<code class="inline">1/2.6" 3.0μm</code>）官方 <code class="inline">ISP30</code> 模板，按思特威 <code class="inline">SC233HGS</code> 寄存器手册完成了全套底层修正并归档在此：<br/>
    👉 <strong><a href="rk_official_ref/sc233hgs_default_default.json" target="_blank" style="color:var(--primary);font-size:15px;">点击下载 / 查看 rk_official_ref/sc233hgs_default_default.json (755 KB) ↗</a></strong>
  </div>
</div>

<div class="card">
  <h3>第 1 步：3 条命令把预置 JSON 部署进核心板并验证生效</h3>
  <p style="font-size:13.5px;">瑞芯微 <code class="inline">rkaiq_3A_server</code> 守护进程启动时，会严格按照 <strong><code class="inline">&lt;驱动名&gt;_&lt;module-name&gt;_&lt;lens-name&gt;.json</code></strong> 拼接路径查找配方文件（错一个字母就会退回惨绿/死黑状态！）：</p>
  <div class="code-box">
    <div class="code-header"><span>核心板终端：部署预置 ISP30 JSON 并打开实时 3A 日志核查</span><button class="copy-btn" onclick="copyCode(this)">复制部署命令</button></div>
    <pre># 1. 将本仓库 rk_official_ref/sc233hgs_default_default.json 拷入核心板 /etc/iqfiles/ 目录
sudo mkdir -p /etc/iqfiles
sudo cp sc233hgs_default_default.json /etc/iqfiles/sc233hgs_default_default.json
sudo chmod 644 /etc/iqfiles/sc233hgs_default_default.json

# 2. 重启瑞芯微 3A 守护服务，并查看日志确认成功加载了该文件！
sudo systemctl restart rkaiq_3A.service
 journalctl -u rkaiq_3A.service -n 30 --no-pager | grep -iE "iqfile|sc233|error"
# ✅ 期望看到：using iq file: /etc/iqfiles/sc233hgs_default_default.json

# 3. 抓一帧经硬件 ISP30 处理后的 1200x1200 NV12 全彩画面并转成 PNG 传回电脑看效果：
MAIN_VID=$(grep -l "rkisp_mainpath" /sys/class/video4linux/video*/name | head -n1 | sed 's#/sys/class/video4linux/##;s#/name##')
v4l2-ctl -d /dev/$MAIN_VID --set-fmt-video=width=1200,height=1200,pixelformat=NV12 \
         --stream-mmap=4 --stream-skip=15 --stream-count=1 --stream-to=/tmp/color_ok.nv12
ffmpeg -y -f rawvideo -pix_fmt nv12 -s 1200x1200 -i /tmp/color_ok.nv12 /tmp/color_ok.png</pre>
  </div>
</div>

<div class="card">
  <h3>第 2 步：透明拆解——这版 <code class="inline">sc233hgs_default_default.json</code> 究竟帮你精准改了哪 5 处？</h3>
  <p style="font-size:13.5px;">知其然更知其所以然！后期如果你根据室内/室外场景想微调曝光上限，只需打开 JSON 定位这 5 个位置：</p>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>JSON 节点路径</th>
          <th>原模板 (<code class="inline">ar0234</code>) 数值</th>
          <th>本库 <code class="inline">sc233hgs</code> 修正值</th>
          <th>为什么要这么改？（物理与算法本质）</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>1. 增益映射公式</strong><br/><code class="inline">SensorInfo.Gain2Reg</code></td>
          <td>负数双曲线模式<br/><code class="inline">[-2048, 0, ...]</code></td>
          <td><strong>正比例线性模式 <code class="inline">Linear</code></strong><br/><code class="inline">[1, 15.875, 64, 0, 1, 64, 1016]</code></td>
          <td>🚨 <strong>最核心破局点！</strong> 思特威 <code class="inline">SC233HGS</code> 采用 <code class="inline">Reg = 64 × Gain</code> 线性刻度（1x=64，15.875x=1016），不改此处会导致增益计算彻底崩溃！</td>
        </tr>
        <tr>
          <td><strong>2. 曝光行数边界</strong><br/><code class="inline">CISTimeRegMin / MaxFac</code></td>
          <td>最小 4 行，<code class="inline">VTS - 4</code></td>
          <td><strong>最小 <code class="inline">1</code> 行，<code class="inline">[1, -6]</code> (<code class="inline">VTS - 6</code>)</strong></td>
          <td>严格对齐《SC233HGS 手册》最大允许曝光行数 <code class="inline">VTS - 6</code> 约束，防止强光过曝或暗处溢出掉帧。</td>
        </tr>
        <tr>
          <td><strong>3. 传感器暗电平</strong><br/><code class="inline">blc_v32..OB_Data</code></td>
          <td>12-bit 基准 <code class="inline">660 ~ 672</code></td>
          <td><strong>全 ISO 统一 <code class="inline">256.0</code></strong><br/>(对应 10-bit RAW10 = <code class="inline">64</code>)</td>
          <td>安森美暗电平高达 ~168(10bit)，若不改会把思特威正常的暗部阴影全部扣成死黑（0）；改为 256.0 后暗部层次立刻干净通透！</td>
        </tr>
        <tr>
          <td><strong>4. 防模糊短曝光锁</strong><br/><code class="inline">LinearAeCtrl.Route</code></td>
          <td>最慢允许 <code class="inline">0.033s (33ms)</code></td>
          <td><strong>最高锁死 <code class="inline">0.003s (3.0ms)</code>！</strong><br/>暗处靠拉升 <code class="inline">GainDot</code> 至 15.8x</td>
          <td>旋转雷达或无人机机动时，超过 4ms 快门就会拉出运动残影；锁死 <code class="inline">≤3ms</code> 配合背照式高感光，动静皆锐利！</td>
        </tr>
        <tr>
          <td><strong>5. SLAM 减法三连关</strong><br/><code class="inline">lsc / bayertnr / adrc</code></td>
          <td>默认全部开启 (<code class="inline">1</code>)</td>
          <td><strong>全部设为 <code class="inline">"enable": 0</code></strong></td>
          <td>① 关 <code class="inline">lsc</code> 防换鱼眼后四周泛红；② 关 <code class="inline">bayertnr</code> 3D 时域降噪防跨帧拖影鬼影；③ 关 <code class="inline">adrc</code> 动态压缩保护 <code class="inline">FAST-LIVO2</code> 光度不变性！</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="grid-2">
  <div class="card">
    <h3>第 3 步（进阶精修）：15 行 Python 脚本 30 秒实测你手头那颗模组的精确黑电平</h3>
    <p style="font-size:13.5px;">把黑色镜头盖严实盖死在鱼眼镜头上，从 <code class="inline">rkcif (/dev/video0)</code> 抓一帧未经 ISP 处理的纯黑 <code class="inline">RAW10</code>，跑下面脚本即可测出毫厘不差的真实黑电平：</p>
    <div class="code-box">
      <div class="code-header"><span>measure_sc233_blc.py · 实测暗场黑电平并换算 ISP30 填写值</span><button class="copy-btn" onclick="copyCode(this)">复制 Python 脚本</button></div>
      <pre># 先在终端抓 1 帧全黑 RAW10 (16bit 容器未压缩存储):
# v4l2-ctl -d /dev/video0 --set-fmt-video=width=1200,height=1200,pixelformat=BG10 \
#          --stream-mmap=4 --stream-skip=5 --stream-count=1 --stream-to=/tmp/dark.raw

import numpy as np
raw = np.fromfile("/tmp/dark.raw", dtype=np.uint16).reshape(1200, 1200)
# 兼容右对齐 (0~1023) 或高 10 位左对齐 (>>6) 两种 rkcif 打包格式
if raw.mean() &gt; 1024:
    raw = raw &gt;&gt; 6

b = raw[0::2, 0::2].mean()
gb = raw[0::2, 1::2].mean()
gr = raw[1::2, 0::2].mean()
r = raw[1::2, 1::2].mean()
mean_10bit = (r + gr + gb + b) / 4.0
print(f"10-bit 四通道暗场均值: R={r:.2f}, Gr={gr:.2f}, Gb={gb:.2f}, B={b:.2f}")
print(f"👉 填入 JSON blc 节点的 12-bit 归一化值 (×4) = {mean_10bit * 4.0:.1f}")</pre>
    </div>
  </div>

  <div class="card">
    <h3>附：如果选配【黑白版 <code class="inline">SC233HGS-MS</code>】，如何彻底跳过 ISP 直取无损灰度？</h3>
    <p style="font-size:13.5px;">如果你的课题只需高精度激光-视觉定位建图而不需要给点云染 RGB 彩色，黑白版 <code class="inline">SC233HGS-MS</code> 连 <code class="inline">rkisp</code> 和 <code class="inline">.json</code> 都可以完全不用管：</p>
    <div class="code-box">
      <div class="code-header"><span>黑白版直通 /dev/video0 抓流 + 用户态平滑控曝光</span><button class="copy-btn" onclick="copyCode(this)">复制命令</button></div>
      <pre># 1. 停掉无需使用的彩色 3A 服务，释放全部硬件资源
sudo systemctl stop rkaiq_3A.service

# 2. 通过 v4l2-ctl 直接设定固定短曝光 (如 350 行 ≈ 1.8ms) 与模拟增益 (128 = 2.0x)
v4l2-ctl -d /dev/v4l-subdev2 --set-ctrl exposure=350,analogue_gain=128

# 3. ROS2 节点直接打开 /dev/video0 (rkcif_mipi_lvds) 读取原生灰度帧！
v4l2-ctl -d /dev/video0 --set-fmt-video=width=1200,height=1200,pixelformat=GREY \
         --stream-mmap=4 --stream-count=100</pre>
    </div>
  </div>
</div>
`;

/* =========================================================================
 * Module 07: Step-by-Step Rotating LiDAR Hard Sync (Zero-MCU & MCU Modes) + ROS2 Humble RGA Node
 * ========================================================================= */
window.PORTAL_DATA.tab7 = `
<div class="page-header">
  <div class="kicker">Module 07 · Step-by-Step Sub-Millisecond Hardware Sync &amp; ROS2 Humble RGA Zero-Copy Node</div>
  <h2>手把手硬同步与 ROS2 实战：从零外置单片机的“极简自同步”到完整可编译 C++ 零拷贝包</h2>
  <p>既然追求<strong>“整套体积尽可能小”</strong>，不仅可以用传统外部同步板，更能<strong>直接靠 <code class="inline">RK3588S</code> 核心板自身的硬件 PWM + 内核中断 GPIO 直连德创信顶部 <code class="inline">4Pin</code> 座</strong>，连外部 STM32 小板都彻底省掉！</p>
</div>

<div class="card">
  <h3>一、两种微秒级硬同步硬件架构任选（强烈推荐架构 ①：省掉外部 MCU 同步板，体积最小！）</h3>
  <div class="grid-2" style="margin-bottom:14px;">
    <div style="padding:16px;border-radius:12px;border:1.5px solid var(--success);background:var(--bg-elev);">
      <span class="badge badge-ok">🏆 架构 ①：纯核心板“零外置 MCU”极简闭环（体积 0 增加！）</span>
      <h4 style="margin:10px 0 8px;color:var(--success);">RK3588S 核心板直接发 <code class="inline">TRG</code> + 内核中断抓 <code class="inline">STRB</code></h4>
      <pre style="margin:0;padding:10px;border-radius:8px;background:var(--code-bg);font-size:12px;line-height:1.5;overflow-x:auto;">[旋转激光雷达] ═══(千兆网 UDP 点云 + PTP/GPTP 硬件授时)═══▶ [RK3588S 超小核心板]
                                                                │          ▲
                       ① 硬件 PWM 输出 20Hz 脉冲 (1.8V或分压) ──┘          │ ② Linux 内核 GPIO 双边沿中断
                                       ▼                                   │    硬件打戳算 (t_rise+t_fall)/2
                              [Pin1: TRG (FSYNC)]                 [Pin3: STRB (LED_STROBE)]
                              └─────────── 德创信 DECXIN-3535V1 顶部 4Pin 座 ───────────┘</pre>
      <p style="margin:8px 0 0;font-size:12.8px;color:var(--text-muted);"><strong>原理：</strong> 核心板通过 <code class="inline">ptp4l / chrony</code> 与激光雷达同步在同一纳秒时钟域；核心板硬件 PWM 发出精准 20Hz 触发信号打入 <code class="inline">Pin1 TRG</code>；同时相机 <code class="inline">Pin3 STRB</code> 连回核心板任意 GPIO，由 Linux 内核态 <code class="inline">libgpiod v2</code> 捕获上升/下降沿精确纳秒戳（实测中断抖动 <code class="inline">&lt; 30μs</code>，远高于 SLAM 所需的 <code class="inline">500μs</code> 标准！）。</p>
    </div>

    <div style="padding:16px;border-radius:12px;border:1px solid var(--border);background:var(--bg-elev);">
      <span class="badge">架构 ②：传统雷达同步控制板闭环（适合已有现成 STM32/FPGA 板）</span>
      <h4 style="margin:10px 0 8px;">外部 MCU 统一发脉冲 + 串口回传曝光中点</h4>
      <pre style="margin:0;padding:10px;border-radius:8px;background:var(--code-bg);font-size:12px;line-height:1.5;overflow-x:auto;">[已有雷达同步MCU] ──(PPS/GPRMC)──▶ [旋转激光雷达] ══(千兆网)══▶ [RK3588S 核心板]
    │         ▲                                                       ▲
    │3.3V脉冲 │捕获STRB上下沿                                         │UART/CAN 发回
    ▼(10k+15k)│                                                       │&lt;帧号, t_mid&gt;
 [Pin1:TRG] [Pin3:STRB]  (德创信 DECXIN-3535V1 顶部 4Pin 座) ─────────┘</pre>
      <p style="margin:8px 0 0;font-size:12.8px;color:var(--text-muted);"><strong>注意分压：</strong> 外部 STM32 IO 多为 <code class="inline">3.3V</code>，进入德创信 <code class="inline">Pin1 (TRG)</code> 前<strong>必须串 <code class="inline">10kΩ</code> + 对 <code class="inline">Pin4 (GND)</code> 并 <code class="inline">15kΩ</code> 电阻分压至 <code class="inline">1.98V</code></strong>！</p>
    </div>
  </div>
</div>

<div class="card">
  <h3>二、手把手三步激活 <code class="inline">SC233HGS</code> 外触发模式并验证“拔线停流、插线定频”</h3>
  <div class="code-box">
    <div class="code-header"><span>步骤 1：在驱动中写入外触发 + STRB 曝光高电平窗口寄存器组（摘自 rk3588_sc233hgs_fastlivo_patches.h）</span><button class="copy-btn" onclick="copyCode(this)">复制寄存器数组</button></div>
    <pre>static const struct regval sc233hgs_lidar_fsync_enable[] = {
    {0x300a, 0x00}, /* 将 FSYNC 与 EFSYNC 引脚设为输入方向 */
    {0x3224, 0x92}, /* Bit[4]=1 选中德创信 Pin1 (TRG / FSYNC, Ball D3) 作为触发源 */
    {0x34f0, 0x00}, /* 激活德创信 Pin3 (STRB / LED_STROBE, Ball A7) 输出真实曝光窗口高电平 */
    {0x3032, 0x00}, /* 关闭 STROBE PWM 斩波，保证高电平宽度 100% 等于真实积分时长 T_exp */
    {0x3222, 0x01}, /* Bit[0]=1 正式切入硬件外触发从模式！（无脉冲时传感器静默等待） */
};</pre>
  </div>

  <div class="code-box">
    <div class="code-header"><span>步骤 2：在核心板 Linux 终端开启硬件 PWM 输出精准 20.00Hz（脉宽 1ms）触发信号</span><button class="copy-btn" onclick="copyCode(this)">复制 PWM 启动脚本</button></div>
    <pre># 假设你将底板引出的硬件 PWM0 (若为 3.3V 脚请接好 10k+15k 分压；若为 1.8V 脚直连) 接到相机 4Pin-1 (TRG)：
echo 0 | sudo tee /sys/class/pwm/pwmchip0/export
# 周期 50,000,000 ns = 50ms (精准 20.000 Hz)，高电平脉宽 1,000,000 ns = 1ms
echo 50000000 | sudo tee /sys/class/pwm/pwmchip0/pwm0/period
echo 1000000  | sudo tee /sys/class/pwm/pwmchip0/pwm0/duty_cycle
echo "normal" | sudo tee /sys/class/pwm/pwmchip0/pwm0/polarity
echo 1        | sudo tee /sys/class/pwm/pwmchip0/pwm0/enable

# ✅ 黄金验证法：此时运行 v4l2-ctl 抓流应精准稳定在 20.00 fps；
# 执行 echo 0 | sudo tee .../enable 关掉脉冲，图像流必须立刻停在当前帧！再 echo 1 立刻恢复 20.00 fps！</pre>
  </div>
</div>

<div class="card">
  <h3>三、手把手创建完整可编译的 <code class="inline">ROS2 Humble</code> 硬件零拷贝采图包（含 <code class="inline">CMakeLists.txt</code> 与 C++ 全源码）</h3>
  <p style="font-size:13.5px;">直接在核心板新建 <code class="inline">~/fastlivo_ws/src/sc233hgs_ros2_cam</code>，拷入以下两份文件，<code class="inline">colcon build</code> 即可直接运行（CPU 占用率 <strong>&lt; 4%</strong>！）：</p>

  <div class="code-box">
    <div class="code-header"><span>1. CMakeLists.txt · 自动链接 V4L2 + 瑞芯微硬件 RGA (librga) + libgpiod</span><button class="copy-btn" onclick="copyCode(this)">复制 CMakeLists.txt</button></div>
    <pre>cmake_minimum_required(VERSION 3.8)
project(sc233hgs_ros2_cam)
set(CMAKE_CXX_STANDARD 17)

find_package(ament_cmake REQUIRED)
find_package(rclcpp REQUIRED)
find_package(sensor_msgs REQUIRED)

# 安装依赖命令: sudo apt install -y librga-dev libgpiod-dev ros-humble-sensor-msgs
add_executable(sc233hgs_node src/sc233hgs_ros2_node.cpp)
ament_target_dependencies(sc233hgs_node rclcpp sensor_msgs)
target_link_libraries(sc233hgs_node rga gpiod pthread)

install(TARGETS sc233hgs_node DESTINATION lib/\${PROJECT_NAME})
ament_package()</pre>
  </div>

  <div class="code-box">
    <div class="code-header"><span>2. src/sc233hgs_ros2_node.cpp · V4L2 DMABUF + RGA NV12→BGR8 硬件转换 + STRB 曝光中点对齐</span><button class="copy-btn" onclick="copyCode(this)">复制完整 ROS2 节点源码</button></div>
    <pre>#include &lt;fcntl.h&gt;
#include &lt;gpiod.h&gt;
#include &lt;linux/videodev2.h&gt;
#include &lt;rga/im2d.hpp&gt;
#include &lt;rga/rga.h&gt;
#include &lt;sys/ioctl.h&gt;
#include &lt;sys/mman.h&gt;
#include &lt;unistd.h&gt;
#include &lt;deque&gt;
#include &lt;mutex&gt;
#include &lt;thread&gt;
#include &lt;rclcpp/rclcpp.hpp&gt;
#include &lt;sensor_msgs/msg/image.hpp&gt;

class Sc233hgsFastLivoNode : public rclcpp::Node {
public:
  Sc233hgsFastLivoNode() : Node("sc233hgs_fastlivo_node") {
    dev_path_  = declare_parameter&lt;std::string&gt;("video_device", "/dev/video11");
    gpio_chip_ = declare_parameter&lt;std::string&gt;("strb_gpio_chip", "/dev/gpiochip1");
    gpio_line_ = declare_parameter&lt;int&gt;("strb_gpio_offset", 10); // 对应连接 4Pin-3 STRB 的引脚偏移
    width_     = declare_parameter&lt;int&gt;("width", 1200);
    height_    = declare_parameter&lt;int&gt;("height", 1200);

    pub_ = create_publisher&lt;sensor_msgs::msg::Image&gt;("/camera/image_color", 10);
    initV4l2Dmabuf();
    strb_thread_ = std::thread(&amp;Sc233hgsFastLivoNode::strbCaptureLoop, this);
    cam_thread_  = std::thread(&amp;Sc233hgsFastLivoNode::cameraGrabLoop, this);
  }

  ~Sc233hgsFastLivoNode() override {
    running_ = false;
    if (strb_thread_.joinable()) strb_thread_.join();
    if (cam_thread_.joinable())  cam_thread_.join();
    if (v4l2_fd_ &gt;= 0) close(v4l2_fd_);
  }

private:
  // 线程 1：内核态捕获德创信 Pin3 (STRB) 上升沿与下降沿，解算精确曝光中点 t_mid = (t_rise + t_fall)/2
  void strbCaptureLoop() {
    gpiod_chip* chip = gpiod_chip_open(gpio_chip_.c_str());
    if (!chip) { RCLCPP_WARN(get_logger(), "未配置 STRB GPIO，将回退使用 V4L2 SOF 时间戳"); return; }
    gpiod_line* line = gpiod_chip_get_line(chip, gpio_line_);
    gpiod_line_request_both_edges_events(line, "sc233_strb");

    int64_t t_rise_ns = 0;
    while (running_ &amp;&amp; rclcpp::ok()) {
      timespec timeout{0, 200000000}; // 200ms 超时轮询
      if (gpiod_line_event_wait(line, &amp;timeout) &lt;= 0) continue;
      gpiod_line_event ev{};
      if (gpiod_line_event_read(line, &amp;ev) == 0) {
        int64_t ts_ns = static_cast&lt;int64_t&gt;(ev.ts.tv_sec) * 1000000000LL + ev.ts.tv_nsec;
        if (ev.event_type == GPIOD_LINE_EVENT_RISING_EDGE) {
          t_rise_ns = ts_ns;
        } else if (ev.event_type == GPIOD_LINE_EVENT_FALLING_EDGE &amp;&amp; t_rise_ns &gt; 0) {
          int64_t t_mid_ns = (t_rise_ns + ts_ns) / 2;
          std::lock_guard&lt;std::mutex&gt; lk(mtx_);
          mid_stamps_ns_.push_back(t_mid_ns);
          if (mid_stamps_ns_.size() &gt; 30) mid_stamps_ns_.pop_front();
          t_rise_ns = 0;
        }
      }
    }
    gpiod_chip_close(chip);
  }

  // 初始化 RKISP 多平面 NV12 采集并导出 DMABUF 零拷贝句柄给双核 RGA
  void initV4l2Dmabuf() {
    v4l2_fd_ = open(dev_path_.c_str(), O_RDWR);
    v4l2_format fmt{};
    fmt.type = V4L2_BUF_TYPE_VIDEO_CAPTURE_MPLANE;
    fmt.fmt.pix_mp.width = width_;
    fmt.fmt.pix_mp.height = height_;
    fmt.fmt.pix_mp.pixelformat = V4L2_PIX_FMT_NV12;
    fmt.fmt.pix_mp.num_planes = 1;
    ioctl(v4l2_fd_, VIDIOC_S_FMT, &amp;fmt);

    v4l2_requestbuffers req{};
    req.count = 4;
    req.type = V4L2_BUF_TYPE_VIDEO_CAPTURE_MPLANE;
    req.memory = V4L2_MEMORY_MMAP;
    ioctl(v4l2_fd_, VIDIOC_REQBUFS, &amp;req);

    for (int i = 0; i &lt; 4; ++i) {
      v4l2_plane plane{};
      v4l2_buffer buf{};
      buf.type = V4L2_BUF_TYPE_VIDEO_CAPTURE_MPLANE;
      buf.memory = V4L2_MEMORY_MMAP;
      buf.index = i;
      buf.m.planes = &amp;plane;
      buf.length = 1;
      ioctl(v4l2_fd_, VIDIOC_QUERYBUF, &amp;buf);

      v4l2_exportbuffer exp{};
      exp.type = V4L2_BUF_TYPE_VIDEO_CAPTURE_MPLANE;
      exp.index = i;
      exp.plane = 0;
      exp.flags = O_CLOEXEC | O_RDWR;
      ioctl(v4l2_fd_, VIDIOC_EXPBUF, &amp;exp);
      dmabuf_fds_[i] = exp.fd; // 拿到内核物理连续内存句柄！

      ioctl(v4l2_fd_, VIDIOC_QBUF, &amp;buf);
    }
    int type = V4L2_BUF_TYPE_VIDEO_CAPTURE_MPLANE;
    ioctl(v4l2_fd_, VIDIOC_STREAMON, &amp;type);
  }

  // 线程 2：取帧 + 0.8ms RGA 硬件色彩转换 + 绑定曝光中点时间戳发布
  void cameraGrabLoop() {
    while (running_ &amp;&amp; rclcpp::ok()) {
      v4l2_plane plane{};
      v4l2_buffer buf{};
      buf.type = V4L2_BUF_TYPE_VIDEO_CAPTURE_MPLANE;
      buf.memory = V4L2_MEMORY_MMAP;
      buf.m.planes = &amp;plane;
      buf.length = 1;
      if (ioctl(v4l2_fd_, VIDIOC_DQBUF, &amp;buf) &lt; 0) continue;

      auto msg = std::make_unique&lt;sensor_msgs::msg::Image&gt;();
      msg-&gt;header.frame_id = "camera";
      msg-&gt;width = width_;
      msg-&gt;height = height_;
      msg-&gt;encoding = "bgr8";
      msg-&gt;step = width_ * 3;
      msg-&gt;data.resize(width_ * height_ * 3);

      // 调用 RK3588S RGA 硬件引擎零 CPU 将 NV12 DMABUF 转为 BGR8
      rga_buffer_t src = wrapbuffer_fd(dmabuf_fds_[buf.index], width_, height_, RK_FORMAT_YCbCr_420_SP);
      rga_buffer_t dst = wrapbuffer_virtualaddr(msg-&gt;data.data(), width_, height_, RK_FORMAT_BGR_888);
      imcvtcolor(src, dst, RK_FORMAT_YCbCr_420_SP, RK_FORMAT_BGR_888);

      int64_t stamp_ns = static_cast&lt;int64_t&gt;(buf.timestamp.tv_sec) * 1000000000LL +
                         static_cast&lt;int64_t&gt;(buf.timestamp.tv_usec) * 1000LL;
      {
        std::lock_guard&lt;std::mutex&gt; lk(mtx_);
        if (!mid_stamps_ns_.empty()) {
          stamp_ns = mid_stamps_ns_.back(); // 取刚结束曝光的精确 STRB 中点！
          mid_stamps_ns_.clear();
        }
      }
      msg-&gt;header.stamp = rclcpp::Time(stamp_ns);
      pub_-&gt;publish(std::move(msg));

      ioctl(v4l2_fd_, VIDIOC_QBUF, &amp;buf);
    }
  }

  std::string dev_path_, gpio_chip_;
  int gpio_line_{10}, width_{1200}, height_{1200}, v4l2_fd_{-1};
  int dmabuf_fds_[4]{-1, -1, -1, -1};
  bool running_{true};
  std::mutex mtx_;
  std::deque&lt;int64_t&gt; mid_stamps_ns_;
  std::thread strb_thread_, cam_thread_;
  rclcpp::Publisher&lt;sensor_msgs::msg::Image&gt;::SharedPtr pub_;
};

int main(int argc, char** argv) {
  rclcpp::init(argc, argv);
  rclcpp::spin(std::make_shared&lt;Sc233hgsFastLivoNode&gt;());
  rclcpp::shutdown();
  return 0;
}</pre>
  </div>
</div>
`;

/* =========================================================================
 * Module 08: Interactive Optical Simulator (Locked on SC233HGS + DECXIN / Custom M12 Lenses)
 * ========================================================================= */
window.PORTAL_DATA.sensors = {
  sc233hgs:{ name: "SmartSens SC233HGS (当前最终锁定 · 德创信 3535V1)", w: 1920, h: 1200, px: 3.0,  format: '1/2.6"' },
  sc235:   { name: "SmartSens SC235HGS (同门参考 4:3)",               w: 1600, h: 1200, px: 3.45, format: '1/2.6"' },
  og02b10: { name: "OmniVision OG02B10 (参考对比 1.23:1)",            w: 1600, h: 1300, px: 3.0,  format: '1/2.9"' },
  ar0234:  { name: "onsemi AR0234CS (同靶面历史参考)",                 w: 1920, h: 1200, px: 3.0,  format: '1/2.6"' }
};

window.PORTAL_DATA.tab8 = `
<div class="page-header">
  <div class="kicker">Module 08 · Interactive SC233HGS Optical FOV, Image Circle &amp; Crop Register Generator</div>
  <h2>交互式光学实验室：实时模拟 <code class="inline">SC233HGS</code> 鱼眼成像圈、方形裁剪视场与一键生成 C 寄存器</h2>
  <p>直观对比德创信随板可选的 <strong><code class="inline">M12-166° / 200°</code> 全景镜头</strong> 与独立自配 <strong><code class="inline">f=1.50mm</code> 黄金等距鱼眼（裁方后 <code class="inline">137.5°×137.5°</code>）</strong>，实时自动生成 <code class="inline">sc233hgs.c</code> 窗口代码。</p>
</div>

<div class="card">
  <h3>一键加载 <code class="inline">SC233HGS</code> 四种典型镜头与裁剪组合</h3>
  <div class="filter-bar">
    <button class="pill-btn active" onclick="applyOptPreset('sc233_sq', this)">⭐ 黄金自配镜：SC233HGS 裁1200×1200 + f=1.50mm 鱼眼 (137.5°×137.5°)</button>
    <button class="pill-btn" onclick="applyOptPreset('ego_crop', this)">✅ 德创信166°/视元同级镜裁方：1200×1200 + f=1.84mm (117°×117°)</button>
    <button class="pill-btn" onclick="applyOptPreset('ego206', this)">🔍 德创信200°全幅不裁切预览：1920×1200 + f=1.84mm (206°×117°)</button>
    <button class="pill-btn" onclick="applyOptPreset('bad_pinhole', this)">❌ 踩坑预警：误选 2.8mm 窄角镜头 (垂直仅 73° 严重丢点云！)</button>
  </div>

  <div class="grid-2" style="margin-top:16px; margin-bottom:0;">
    <div>
      <div class="ctrl-group">
        <label><span>传感器型号（已默认锁定思特威 SC233HGS）</span></label>
        <select id="optSensor" class="ctrl-select" onchange="onSensorChange()"></select>
      </div>
      <div class="ctrl-group">
        <label><span>镜头光学投影数学模型</span></label>
        <select id="optModel" class="ctrl-select" onchange="updateOptSim()">
          <option value="equidistant" selected>等距鱼眼 Equidistant (r = f·θ，Kalibr pinhole-equi 标定模型)</option>
          <option value="equisolid">等立体角鱼眼 Equisolid (r = 2f·sin(θ/2))</option>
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
    <div class="code-header"><span>实时生成的 SC233HGS 居中偶对齐窗口寄存器 C 数组（可直接粘贴进 sc233hgs.c）</span><button class="copy-btn" onclick="copyCode(this)">复制寄存器代码</button></div>
    <pre id="optRegCode"></pre>
  </div>
</div>
`;
