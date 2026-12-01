window.PORTAL_DATA = window.PORTAL_DATA || {};

/* =========================================================================
 * Module 09: Lens Manual, Local Datasheets & Taobao Shop Directory for SC233HGS
 * ========================================================================= */
window.PORTAL_DATA.cameras = [
  {
    rank: "🏆 免画板+4P同步座首选",
    brand: "德创信 (DECXIN)",
    model: "DECXIN-3535V1 (SC233HGS 22PIN-4L 模组)",
    shop: "淘宝：深圳市德创信影像科技企业店",
    sensor: "思特威 SC233HGS (SID低电平 0x30 · 彩色/可询黑白)",
    color: "color",
    isp: "raw",
    res: "1920×1200 (阵列1928×1208，裁1200×1200)",
    size: "25×24mm 刚性板 · 树莓派5标准 22Pin-4L",
    trig: "顶部自带 4Pin 1.25mm 卧式座 (1:TRG, 2:VSYNC, 3:STRB, 4:GND)",
    price: "¥262 ~ ¥302 (含200°鱼眼)",
    rk_diff: "easy",
    lens_match: "链接内可直接选 M12-166° 或 M12-200° 全景镜头，或自拧 f=1.5mm 鱼眼",
    note: "封神硬件！直插【瑞莎 ROCK 5C + AC020 排线】实现零画板+零飞线落地！接鲁班猫 4 也仅需纯铜线无源转接板。"
  },
  {
    rank: "⭐ 黑白免调色极速款",
    brand: "奥唯思 (OVS)",
    model: "VS-SC233HGS-Mono 120FPS 机器视觉模组",
    shop: "淘宝：奥唯思FPGA (深圳市奥唯思科技)",
    sensor: "思特威 SC233HGS-MS1NN00 (原生黑白)",
    color: "mono",
    isp: "raw",
    res: "1920×1200 (可裁 1200×1200)",
    size: "24×25mm / 38×38mm MIPI",
    trig: "完整引出 FSYNC + LED STROBE",
    price: "¥180 ~ ¥260",
    rk_diff: "easy",
    lens_match: "配 f=1.5mm 1/2.5\" M12 鱼眼",
    note: "若不需要真彩点云，强烈推荐黑白版！进光量高出近 3 倍，完全跳过彩色 ISP JSON 调优，资料给得极其痛快。"
  },
  {
    rank: "彩色现货资料齐全款",
    brand: "奥唯思 (OVS)",
    model: "VS-SC233HGS-Color 彩色全局 120帧模组",
    shop: "淘宝：奥唯思FPGA (深圳市奥唯思科技)",
    sensor: "思特威 SC233HGS-CS1NN00 (彩色 BGGR)",
    color: "color",
    isp: "raw",
    res: "1920×1200 (可裁 1200×1200)",
    size: "标准 M12 镜头座小板",
    trig: "完整引出 FSYNC + LED STROBE",
    price: "¥180 ~ ¥260",
    rk_diff: "med",
    lens_match: "配 f=1.5mm 带 IR650 滤光片 M12 鱼眼",
    note: "机器视觉专业卖家，黑白/彩色型号区分清晰，提供完整引脚序原理图，非常适合配合鲁班猫 4 V1 转接开发。"
  },
  {
    rank: "🧵 极细同轴公开引脚款",
    brand: "合众恒跃 (HGZON)",
    model: "HZ-RK3576 拆卖单颗 SC233HGS 20Pin I-PEX 子模组",
    shop: "天猫/淘宝：合众恒跃旗舰店 (hzhytech.com)",
    sensor: "思特威 SC233HGS (1/2.6\" · 6G+650IR · 内置LDO)",
    color: "color",
    isp: "raw",
    res: "1920×1200 (原装 2.2mm 裁方 96.6°，换拧 1.5mm 达 137.5°)",
    size: "M12 双耳小板 + 20Pin I-PEX 极细同轴圆线",
    trig: "J1-Pin16 原生引出 MIPI_FSYNC + Pin18~20 单 3.3V 供电",
    price: "联系厂家单买摄像头子模组 (约 ¥180~¥300)",
    rk_diff: "easy",
    lens_match: "嘱咐厂家不点死镜头胶，拧下 2.2mm 换装 f=1.5mm M12 鱼眼",
    note: "比视元款强在规格书第7页100%公开 20Pin I-PEX 引脚定义且直接吃 +3.3V_CAM，转接鲁班猫4零盲猜！(注：整板RK3576仅百兆网口，勿替主控)"
  },
  {
    rank: "🧵 极细同轴圆头拆机款",
    brand: "视元智能 (ShiYuan)",
    model: "EGO 四目拆卖单颗 SC233HGS 极细同轴子模组",
    shop: "淘宝搜：视元智能 / Seeker OMNI",
    sensor: "思特威 SC233HGS (客服已实锤认证)",
    color: "color",
    isp: "raw",
    res: "1920×1200 (原装 206°×117°，裁方 117°×117°)",
    size: "Φ18mm 级双耳圆头 + AWG40 极细屏蔽同轴圆线",
    trig: "同轴 BTB 线束内含 FSYNC 同步线",
    price: "客服单拆询价 (约 ¥200~¥350，不买 BMI270)",
    rk_diff: "med",
    lens_match: "出厂自带点胶锁死 f≈1.84mm 等立体角鱼眼",
    note: "细圆线可三维扭转穿过旋转雷达狭小轴承过线孔！买前必须让客服确认附送 BTB 引脚图与 RK3588 ISP30 JSON。"
  },
  {
    rank: "定制排线/板型源头店",
    brand: "创腾兴光电 / 鸿岚电子",
    model: "SC233HGS 工业全局快门定制 MIPI 模组",
    shop: "淘宝搜：SC233HGS MIPI 摄像头模组",
    sensor: "思特威 SC233HGS (黑白/彩色可选)",
    color: "color",
    isp: "raw",
    res: "1920×1200 (可裁 1200×1200)",
    size: "支持 22Pin / 24Pin / 30Pin 软硬排线定制",
    trig: "支持引出 FSYNC 硬触发",
    price: "¥160 ~ ¥240",
    rk_diff: "med",
    lens_match: "可选 M8 / M12 广角与鱼眼镜头",
    note: "适合首版跑通后根据你的旋转雷达外壳尺寸定制特定长度排线或异形单层小板。"
  },
  {
    rank: "开源驱动同源硬件",
    brand: "Camemake (凯茉锐生态)",
    model: "CameVision SC233HGS 4-Lane MIPI Module",
    shop: "GitHub / 淘宝搜：Camemake SC233HGS",
    sensor: "思特威 SC233HGS (27MHz 板载晶振)",
    color: "color",
    isp: "raw",
    res: "1920×1200 (SBGGR10 4-Lane)",
    size: "22Pin 0.5mm 4-Lane 标准接口",
    trig: "预留同步焊盘",
    price: "¥190 ~ ¥280",
    rk_diff: "easy",
    lens_match: "标准 M12 接口配 f=1.5mm 鱼眼",
    note: "本仓库归档的 camemake_sc233hgs_regs.inc 真机初始化序列即出自该开源项目，寄存器 100% 原生匹配。"
  }
];

window.PORTAL_DATA.tab9 = `
<div class="page-header">
  <div class="kicker">Module 09 · Optical Lens Manual, Local Datasheets &amp; Verified Taobao Directory</div>
  <h2>镜头光学手册库、本地 PDF 资料直达与适配淘宝店家全景名录</h2>
  <p>点击即可直接打开归档在本地仓库的《SC233HGS 数据手册》等权威资料，对照光学参数表在淘宝精准锁单。</p>
</div>

<div class="card">
  <h3>一、本地工程资料包一键直达（均已保存在你的本地磁盘与 GitHub 仓库中）</h3>
  <div class="grid-2" style="margin-bottom:10px;">
    <a href="docs/datasheets/SmartSens_SC233HGS_Datasheet_V1.4.pdf" target="_blank" style="text-decoration:none;color:inherit;padding:14px;border-radius:10px;border:1px solid var(--primary);background:var(--primary-dim);display:block;">
      <span class="badge badge-ok">最新芯片手册 · V1.4 PDF</span>
      <h4 style="margin:8px 0 4px;color:var(--primary);">SmartSens SC233HGS Datasheet V1.4</h4>
      <p style="margin:0;font-size:12.5px;color:var(--text-muted);">思特威官方 V1.4 正式版数据手册（最新归档），公网网页可直接点击在线查阅。</p>
    </a>
    <a href="docs/datasheets/SmartSens_SC233HGS_Datasheet_V0.2_CN.pdf" target="_blank" style="text-decoration:none;color:inherit;padding:14px;border-radius:10px;border:1px solid var(--primary);background:var(--primary-dim);display:block;">
      <span class="badge badge-ok">中文芯片手册 · V0.2 PDF</span>
      <h4 style="margin:8px 0 4px;color:var(--primary);">SmartSens SC233HGS 数据手册 V0.2 (中文版)</h4>
      <p style="margin:0;font-size:12.5px;color:var(--text-muted);">含 48-pin CSP 引脚定义、I2C/MIPI 寄存器、FSYNC/Slave 外触发时序、Group Hold 与 CRA 曲线。</p>
    </a>
  </div>
  <div class="grid-3">
    <a href="docs/datasheets/HGZON_HZ_RK3576_EGO_QuadCam_Spec.pdf" target="_blank" style="text-decoration:none;color:inherit;padding:14px;border-radius:10px;border:1px solid var(--primary);background:var(--primary-dim);display:block;">
      <span class="badge badge-ok">同轴引脚全公开 · 16页 PDF</span>
      <h4 style="margin:8px 0 4px;color:var(--primary);">合众恒跃 HZ-RK3576 四目规格书</h4>
      <p style="margin:0;font-size:12.5px;color:var(--text-muted);">第 7~10 页完整公开 SC233HGS 20Pin I-PEX 同轴引脚图（含 Pin16 FSYNC 与 +3.3V_CAM）。</p>
    </a>
    <a href="docs/datasheets/ShiYuan_RK3576_EGO_QuadCam_Brief.pdf" target="_blank" style="text-decoration:none;color:inherit;padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-elev);display:block;">
      <span class="badge">同轴模组参考 · 4页 PDF</span>
      <h4 style="margin:8px 0 4px;">视元智能 EGO 四目模组规格书</h4>
      <p style="margin:0;font-size:12.5px;color:var(--text-muted);">极细同轴圆头子模组（1920×1200 · 206°×117°）实物形态与参数参照。</p>
    </a>
    <a href="docs/datasheets/EmbedFire_LubanCat4_Hardware_Spec_V1.2.1.pdf" target="_blank" style="text-decoration:none;color:inherit;padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-elev);display:block;">
      <span class="badge badge-warn">主板官方规格书 · 38页 PDF</span>
      <h4 style="margin:8px 0 4px;">野火鲁班猫 4 硬件规格书 V1.2.1</h4>
      <p style="margin:0;font-size:12.5px;color:var(--text-muted);">含 EBF410116V1R0 版本变动、40Pin 引脚图及 AXE530127D 30Pin BTB 摄像头座说明。</p>
    </a>
  </div>
  <div style="margin-top:12px;font-size:13px;color:var(--text-muted);">
    📐 <strong>机械结构图纸与更多附件：</strong>
    <a href="docs/datasheets/DC-AR0234-65MM-2950V1_Drawing_Pinout.pdf" target="_blank" style="color:var(--primary);">德创信 22Pin 模组尺寸与引脚图.pdf</a> ·
    <a href="docs/datasheets/DECXIN_3478V1_123deg_Drawing.pdf" target="_blank" style="color:var(--primary);">德创信 3478V1 123° 结构图纸.pdf</a><br/>
    🛠️ <strong>本地驱动、手册与双板设备树源码直达：</strong>
    <a href="docs/05_sc233hgs_rk3588s_dual_board_and_lens_manual.md" target="_blank" style="color:var(--primary);">05_双板方案与镜头全书.md</a> ·
    <a href="rk_official_ref/camemake_sc233hgs_REGISTERS.md" target="_blank" style="color:var(--primary);">camemake_sc233hgs_REGISTERS.md (隐藏寄存器实测解析)</a> ·
    <a href="rk_official_ref/camemake_sc233hgs_regs.inc" target="_blank" style="color:var(--primary);">camemake_sc233hgs_regs.inc (真机初始化表)</a> ·
    <a href="rk_official_ref/lubancat4_cam0_sc233hgs_overlay.dts" target="_blank" style="color:var(--primary);">lubancat4_cam0_sc233hgs_overlay.dts (鲁班猫4 DTS)</a> ·
    <a href="rk_official_ref/radxa_rock5c_sc233hgs_overlay.dts" target="_blank" style="color:var(--primary);">radxa_rock5c_sc233hgs_overlay.dts (瑞莎5C DTS)</a> ·
    <a href="rk_official_ref/rk3588_sc233hgs_fastlivo_patches.h" target="_blank" style="color:var(--primary);">rk3588_sc233hgs_fastlivo_patches.h (裁剪+硬触发补丁)</a>
  </div>
</div>

<div class="card">
  <h3>二、<code class="inline">SC233HGS (1/2.6")</code> 配套鱼眼镜头完整光学技术规格书</h3>
  <p style="font-size:13.5px;">基于 <code class="inline">SC233HGS</code> 物理感光面 <code class="inline">5.76 × 3.60 mm</code>（居中裁方后 <code class="inline">3.60 × 3.60 mm</code>，对角线 <code class="inline">5.09 mm</code>，主光线角 <code class="inline">CRA = 15°</code>），为你整理出<strong>视元原装还原款</strong>与<strong>单目配旋转雷达黄金推荐款</strong>的完整光学指标：</p>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>光学 / 机械参数项</th>
          <th>⭐ 旋转雷达 + FAST-LIVO 黄金自配镜头（最推荐）</th>
          <th>视元 EGO 拆机原装镜头（光学反推还原参数）</th>
          <th>选错踩坑后果</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>有效焦距 (EFL)</strong></td>
          <td><strong><code class="inline">1.48 mm ~ 1.56 mm</code></strong>（中心优选值 <code class="inline">1.50 mm</code>）</td>
          <td><strong><code class="inline">1.80 mm ~ 1.85 mm</code></strong>（反推中心值 <code class="inline">1.84 mm</code>）</td>
          <td>若选 ≥2.1mm 广角镜，垂直视场 &lt;95°，大量点云落入视觉盲区</td>
        </tr>
        <tr>
          <td><strong>光学投影模型</strong></td>
          <td><strong>等距鱼眼投影 <code class="inline">r = f·θ</code></strong>（Kalibr <code class="inline">pinhole-equi</code>）</td>
          <td>等立体角鱼眼投影 <code class="inline">r = 2f·sin(θ/2)</code></td>
          <td>禁止选“无畸变针孔镜”（物理上无法做到 130°+ 方形且边缘极糊）</td>
        </tr>
        <tr>
          <td><strong>1200×1200 裁方视场角</strong></td>
          <td><strong><code class="inline">137.5° (H) × 137.5° (V)</code></strong>（正中 120°~150° 靶心！）</td>
          <td><strong><code class="inline">117° (H) × 117° (V)</code></strong>（贴近 120° 下限，完全可用）</td>
          <td>正方形视场与旋转雷达全向扫描点云密度匹配最佳</td>
        </tr>
        <tr>
          <td><strong>1920×1200 全幅视场角</strong></td>
          <td><code class="inline">~185° (H) × 137.5° (V)</code></td>
          <td><strong><code class="inline">206° (H) × 117° (V)</code></strong>（与视元规格书 0.3° 内严丝合缝）</td>
          <td>全幅水平超 180° 会拍进侧面雷达支架与线缆，务必寄存器裁方</td>
        </tr>
        <tr>
          <td><strong>最小成像圈直径 (Φ)</strong></td>
          <td>全幅选 <strong><code class="inline">Φ ≥ 6.8mm (1/2.5")</code></strong>；仅裁方 <strong><code class="inline">Φ ≥ 5.2mm</code></strong> 即可</td>
          <td><code class="inline">Φ ≈ 5.8 mm ~ 6.0 mm</code></td>
          <td>误买成 1/4"（Φ3.6mm）小靶面鱼眼会导致画面四角出现大黑圈</td>
        </tr>
        <tr>
          <td><strong>光圈 (F/#) &amp; 光学像素</strong></td>
          <td><strong><code class="inline">F2.0</code> 大光圈 · <code class="inline">≥ 5MP (500万像素全玻镜片)</code></strong></td>
          <td><code class="inline">F2.0 ~ F2.2</code> · 3MP~5MP 全玻</td>
          <td>F2.0 保证 ≤3ms 短曝光依然明亮；全玻镜片防室外暴晒热跑焦</td>
        </tr>
        <tr>
          <td><strong>像方主光线角 (CRA)</strong></td>
          <td><strong><code class="inline">≤ 15°</code></strong>（工业 1/2.5" M12 鱼眼实测 7°~13°）</td>
          <td><code class="inline">≤ 13°</code></td>
          <td>严配 SC233HGS 手册 P32 的 15° CRA，避免边缘暗角与偏红绿</td>
        </tr>
        <tr>
          <td><strong>红外截止滤光片</strong></td>
          <td><strong>彩色版必带 <code class="inline">650nm IR-Cut</code></strong>；黑白版可选无滤片或 IR650</td>
          <td>彩色版内置 <code class="inline">650nm IR-Cut</code></td>
          <td>彩色版漏装 IR650 会导致白天树叶和黑衣全部变成粉紫色</td>
        </tr>
        <tr>
          <td><strong>螺纹规格与防振锁焦</strong></td>
          <td>标准 <strong><code class="inline">M12 × P0.5</code> 金属镜筒</strong> + 18/20mm 孔距金属镜座</td>
          <td>微型定制座（出厂已对焦无穷远并点胶锁死）</td>
          <td>M12 镜头拧清焦距后，<strong>必须在螺纹缝点 UV 紫外固化胶防雷达微振</strong></td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="card">
  <h3>三、<code class="inline">SC233HGS</code> 适配模组实时筛选库（7 大真实渠道横向对比）</h3>
  <div class="filter-bar">
    <button class="pill-btn active" onclick="filterCams('all', this)">全部 SC233HGS 推荐渠道 (7款)</button>
    <button class="pill-btn" onclick="filterCams('color', this)">🌈 彩色版 (-CS · 支持真彩点云)</button>
    <button class="pill-btn" onclick="filterCams('mono', this)">⬛ 黑白版 (-MS · 免调色高信噪比)</button>
    <button class="pill-btn" onclick="filterCams('easy', this)">🟢 低门槛快速落地款</button>
  </div>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>定位标签</th>
          <th>厂商型号与淘宝店铺</th>
          <th>传感器后缀 &amp; 分辨率</th>
          <th>物理尺寸 &amp; 同步脚</th>
          <th>鱼眼镜头配对建议</th>
          <th>参考价</th>
          <th>适配鲁班猫 4 / 瑞莎 5C 工程评价</th>
        </tr>
      </thead>
      <tbody id="camTableBody"></tbody>
    </table>
  </div>

  <div class="alert alert-info" style="margin-top:14px;margin-bottom:0;">
    <strong>📌 合众恒跃 <code class="inline">HZ-RK3576</code> 极细同轴子模组 <code class="inline">20Pin I-PEX (J1)</code> 引脚速查与鲁班猫 4 <code class="inline">CAM0</code> 对接映射：</strong><br/>
    • <strong>MIPI 2-Lane 高速对：</strong> <code class="inline">J1-1/2 = D1P/D1N</code>（接鲁班猫 Pin16/17） · <code class="inline">J1-4/5 = D0P/D0N</code>（接鲁班猫 Pin10/11） · <code class="inline">J1-7/8 = CLKP/CLKN</code>（接鲁班猫 Pin13/14） · <code class="inline">J1-3,6,9,11,15 = GND</code>。<br/>
    • <strong>时钟 / 控制 / 同步：</strong> <code class="inline">J1-10 = CAM_CLK0 (MCLK)</code>（接鲁班猫 Pin1） · <code class="inline">J1-12/13 = 1.8V I2C SCL/SDA</code>（接鲁班猫 Pin4/5） · <code class="inline">J1-14 = RST</code>（接鲁班猫 Pin3） · <strong><code class="inline">J1-16 = MIPI_FSYNC</code>（接旋转雷达 10k+15k 分压触发脉冲！）</strong>。<br/>
    • <strong>单电源供电：</strong> <code class="inline">J1-18/19/20 = +3.3V_CAM</code>（直连鲁班猫 Pin21/22 的 <code class="inline">VCC3V3_SYS</code>，子模组内已含 2.8V/1.8V/1.2V LDO！）；切记换拧 <code class="inline">f=1.5mm</code> M12 鱼眼以将裁方视场从 <code class="inline">96.6°</code> 提升至 <code class="inline">137.5°</code>。
  </div>
</div>

<div class="card">
  <h3>四、配套镜头源头店、转接配件店与一键复制淘宝客服询盘模板</h3>
  <div class="grid-2" style="margin-bottom:14px;">
    <div style="padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-elev);">
      <h4 style="margin:0 0 8px;color:var(--warn);">🔭 淘宝单买 <code class="inline">1/2.5" 1.5mm</code> M12 鱼眼镜头去哪家搜？</h4>
      <p style="margin:0;font-size:13px;">直接复制关键词搜：<strong><code class="inline">M12 鱼眼镜头 1.5mm 1/2.5 500万 IR650</code></strong> 或 <strong><code class="inline">M12 1.56mm 1/2.5 广角鱼眼</code></strong>（¥35~¥85）。<br/>
      <strong>常驻靠谱源头光学店：</strong> <strong>杰瑞通光学、瑞杰光学、景明光学、微视工业镜头、星瞳 OpenMV 周边光学店</strong>（注：长步道/慕藤光主做大型 C 口工业镜头，不主打微型 M12；顺手搜买一管 ¥12 的 <code class="inline">UV紫外锁焦胶+小灯</code>）。</p>
    </div>
    <div style="padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-elev);">
      <h4 style="margin:0 0 8px;color:var(--primary);">🔌 鲁班猫 4 &amp; 瑞莎 ROCK 5C 转接件去哪家买？</h4>
      <p style="margin:0;font-size:13px;">• <strong>瑞莎免画板路线：</strong> 淘宝进 <strong><code class="inline">瑞莎官方旗舰店</code></strong> 拍 <code class="inline">ROCK 5C (8/16GB)</code> + <strong><code class="inline">Radxa Camera Adapter (AC020 31P转22P)</code></strong>。<br/>
      • <strong>鲁班猫 4 转接板元器件：</strong> 淘宝搜 <strong><code class="inline">AXE630124 30P 0.4mm 公头</code></strong>（¥2/颗）+ <code class="inline">FPC 0.5mm 22P 翻盖下接座</code> + <code class="inline">GH1.25 3P 贴片座带线</code>，嘉立创 EDA 免费打样。</p>
    </div>
  </div>

  <div class="grid-2" style="margin-bottom:0;">
    <div class="code-box" style="margin:0;">
      <div class="code-header"><span>旺旺话术 ①：发给【德创信 / 奥唯思】拍 22Pin SC233HGS</span><button class="copy-btn" onclick="copyCode(this)">一键复制</button></div>
      <pre>你好，我们要在瑞芯微 RK3588S 上用你们家的 SC233HGS 22Pin-4Lane 全局快门模组做激光雷达 SLAM，下单前请技术帮忙确认 4 点：
1. 请问现货有【黑白版(-MS)】和【彩色版(-CS)】可选吗？
2. 小板 22Pin 接口是树莓派 CM4/Pi5 标准 4-Lane 线序吗？板上晶振是 24MHz 还是 27MHz？请发一下小板原理图或引脚表（重点核对 FSYNC/STROBE 外触发焊盘位置，以及 SDA/SCL 上拉电压是否为 1.8V）。
3. 能否直接帮配一颗【1/2.5英寸、焦距约 1.5mm~1.56mm、500万像素全玻、带 IR650 滤光片（若拍彩色）】的 M12 鱼眼镜头？
4. 请问有没有适配 RK3588 (ISP30) 的 sc233hgs.c 驱动和 rkaiq .json 文件可发我们参考？</pre>
    </div>

    <div class="code-box" style="margin:0;">
      <div class="code-header"><span>旺旺话术 ②：发给【视元智能】单买拆机极细同轴 SC233HGS</span><button class="copy-btn" onclick="copyCode(this)">一键复制</button></div>
      <pre>你好，之前确认了你们的 EGO 相机可拆卖，我们只需要【单颗 SC233HGS 镜头子模组 + 极细同轴线】（不需要 BMI270 小板，也不需要 RK3576 主板），准备自己画转接板接 RK3588S 跑激光雷达 SLAM，拍前请确认 4 点：
1. 拆卖的子模组是彩色版(-CS)还是黑白版(-MS)？单颗含同轴线价格多少？
2. 麻烦确认能否提供【同轴线末端 BTB 连接器型号】及【完整引脚定义图 Pinout】（核对供电、I2C、引出几路 MIPI Lane 及 FSYNC/STROBE 同步脚）。
3. 你们有 RK3588 产品线，请问买模组能一并提供适配 RK3588 (ISP30) 的 .json 调优文件吗？（RK3576 的 ISP39 JSON 在 3588 上不通用）
4. 圆形相机小板内部是否已集成 2.8V/1.8V/1.2V LDO 稳压芯片？</pre>
    </div>
  </div>
</div>
`;

/* =========================================================================
 * Module 10: Actionable 5-Phase Roadmap Checklist for RK3588S × SC233HGS
 * ========================================================================= */
window.PORTAL_DATA.checklist = [
  { phase: "Phase 1 · 硬件路线拍板与淘宝锁单 (Day 1 ~ Day 3)", items: [
    { id: "s1", title: "拍板主控路线：【瑞莎 ROCK 5C + 官方 AC020 免画板】或【手头鲁班猫 4 V1 + 嘉立创免费打样 20×18mm 小转接板】" },
    { id: "s2", title: "拍板色彩路线：无需真彩点云选【奥唯思/德创信 SC233HGS 黑白版 -MS】；需真彩点云选【彩色版 -CS】并向客服索要原理图与 RK3588 ISP30 JSON" },
    { id: "s3", title: "选配鱼眼镜头：采购 M12 f=1.50mm (1/2.5\", F2.0, 5MP, 彩色带 IR650) 等距鱼眼镜头 + UV 紫外固化锁焦胶（视元同轴拆机头自带点胶镜可跳过）" }
  ]},
  { phase: "Phase 2 · 物理接线与 1.8V 安全上电体检 (Day 4 ~ Day 5)", items: [
    { id: "s4", title: "万用表上电前核查：确认供电无短路，SDA/SCL 上拉在 1.8V 域（无 3.3V 倒灌），且旋转雷达 3.3V 触发脉冲已串 10kΩ+15kΩ 分压至 ≤1.98V" },
    { id: "s5", title: "检查板载晶振策略：22Pin 模组含 27MHz/24MHz 有源晶振时断开主控 MCLK 输出，使用本仓库设备树中的 fixed-clock" },
    { id: "s6", title: "加载本仓库对应 .dtbo（鲁班猫插 CAM0 扫 i2c-1；瑞莎扫 i2c-3），确认扫出地址 0x30 且 dmesg 打印 SC233HGS id 0xcb61" }
  ]},
  { phase: "Phase 3 · 内核驱动、1200×1200 方形裁切与 ISP30 打通 (Day 6 ~ Day 8)", items: [
    { id: "s7", title: "合入 sc233hgs.c（套用 camemake_sc233hgs_regs.inc，确认开流寄存器为 0x2100、关闭片上 AEC 0x3e03=0x0b）并内置编入内核 (=y)" },
    { id: "s8", title: "合入居中偶对齐 1200×1200 裁剪补丁（0x3208~0x3213，列起点 0x0170），先在自发流模式 (0x3222=0) 抓出清晰无紫边的正方形图像" },
    { id: "s9", title: "完成 ISP 减法配置：黑白版直通 Y8/Y10；彩色版部署 sc233hgs_default_default.json 并锁死曝光上限 ≤4ms、关 lsc_v2、关 bayertnr_v2" }
  ]},
  { phase: "Phase 4 · 旋转激光雷达 FSYNC 硬触发与曝光中点闭环 (Day 9 ~ Day 11)", items: [
    { id: "s10", title: "开启 SC233HGS 外触发寄存器组（0x300a=0x00, 0x3224=0x92, 0x34f0=0x00, 0x3222=0x01），验证雷达每发一脉冲相机精准出一帧" },
    { id: "s11", title: "雷达同步板定时器捕获 Pin A7 (LED STROBE) 上升/下降沿，实时解算真实曝光中点 t_mid = (t_rise + t_fall)/2 发往 RK3588S" },
    { id: "s12", title: "部署 V4L2 DMABUF + RGA 硬件零拷贝 ROS 节点，连续跑满 20Hz/30Hz 两小时验证 CPU 占用 <5% 且零丢帧、零序号错位" }
  ]},
  { phase: "Phase 5 · 鱼眼内外参标定与 FAST-LIVO2 实机建图 (Day 12 ~ Day 14)", items: [
    { id: "s13", title: "对准 3~5 米清晰目标调好 M12 镜头焦距，点涂 UV 胶紫外灯照射 30 秒彻底锁死内参（防旋转雷达高频微振跑焦）" },
    { id: "s14", title: "使用 Kalibr (pinhole-equi 等距鱼眼模型) 标定相机内参，再与旋转激光雷达联合标定 6-DoF 外参矩阵 T_cam_lidar" },
    { id: "s15", title: "实机启动 FAST-LIVO2，快速旋转与进出明暗走廊测试：验证三维点云边缘色彩/纹理严丝合缝无重影、里程计轨迹闭合！" }
  ]}
];

window.PORTAL_DATA.tab10 = `
<div class="page-header">
  <div class="kicker">Module 10 · 14-Day Execution Roadmap &amp; Persistent Checklist</div>
  <h2>作战路线图：RK3588S（鲁班猫 4 V1 / 瑞莎 ROCK 5C）× SC233HGS 十五步落地看板</h2>
  <p>已全部按最新敲定的 <strong>SC233HGS + 无外部 BMI270 + 双主板方案</strong> 重构，勾选进度自动保存在你的本地浏览器中。</p>
</div>

<div class="card">
  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
    <h3 style="margin:0;">五阶段 15 节点实操打卡清单</h3>
    <button class="pill-btn" onclick="resetChecklist()">重置全部勾选进度</button>
  </div>
  <div id="checklistContainer"></div>
</div>
`;
