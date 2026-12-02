window.PORTAL_DATA = window.PORTAL_DATA || {};

/* =========================================================================
 * Module 09: Official Datasheets, Pre-Built JSON/DTS Hub & SC233HGS Taobao Directory
 * ========================================================================= */
window.PORTAL_DATA.cameras = [
  {
    rank: "🏆 最终拍板主力款",
    brand: "德创信 (DECXIN)",
    model: "DECXIN-3535V1 (SC233HGS 22PIN-4L 模组)",
    shop: "淘宝：深圳市德创信影像科技企业店",
    url: "https://item.taobao.com/item.htm?id=1068630474712",
    sensor: "思特威 SC233HGS (SID低电平 0x30 · 彩色/可询黑白)",
    color: "color",
    isp: "raw",
    res: "1920×1200 (阵列1928×1208，裁1200×1200)",
    size: "25×24mm · 底部树莓派5标准 22Pin-4L",
    trig: "顶部独立 4Pin 1.25mm 座 (1:TRG, 2:VSYNC, 3:STRB, 4:GND)",
    price: "¥262 ~ ¥302 (含166°/200°鱼眼)",
    rk_diff: "easy",
    lens_match: "随单选 M12-166° / 200° 全景镜头，或自拧 f=1.5mm IR650 鱼眼",
    note: "黄金标准件！配【瑞莎 ROCK 5C + ¥20 AC020排线】100% 零画板直插，或配【野火鲁班猫 4-V1 + ¥0 20×18mm转接片】上强振云台；顶部独立 4Pin 硬同步座直接接 TRG/STRB！"
  },
  {
    rank: "📐 24Pin 紧凑工业款",
    brand: "仁恒影像 (Renheng)",
    model: "RH-SC233HGS-24P 全局快门模组",
    shop: "淘宝：深圳市仁恒影像科技有限公司",
    url: "https://s.taobao.com/search?q=%E4%BB%81%E6%81%92%E5%BD%B1%E5%83%8F+SC233HGS",
    sensor: "思特威 SC233HGS (1/2.6\" · M12双耳座)",
    color: "color",
    isp: "raw",
    res: "1920×1200 (可裁 1200×1200)",
    size: "27×27mm · 背面 24Pin 0.5mm 翻盖座",
    trig: "24Pin 内同时引出 Pin4 FSYNC + Pin22 LED_STROBE + Pin24 EFSYNC",
    price: "¥230 ~ ¥290",
    rk_diff: "med",
    lens_match: "配 f=1.5mm / 2.1mm 4G+IR 鱼眼",
    note: "完整图纸已归档本库！适合采用方案 C 自绘微底板时，把电源、4-Lane MIPI 与 FSYNC/STROBE 全部合并在一根 24Pin 软排线里走完。"
  },
  {
    rank: "⭐ 黑白免调色极速款",
    brand: "奥唯思 (OVS)",
    model: "VS-SC233HGS-Mono 120FPS 机器视觉模组",
    shop: "淘宝：奥唯思FPGA (深圳市奥唯思科技)",
    url: "https://s.taobao.com/search?q=%E5%A5%A5%E5%94%AF%E6%80%9D+SC233HGS",
    sensor: "思特威 SC233HGS-MS1NN00 (原生黑白)",
    color: "mono",
    isp: "raw",
    res: "1920×1200 (可裁 1200×1200)",
    size: "24×25mm / 38×38mm MIPI",
    trig: "完整引出 FSYNC + LED STROBE",
    price: "¥180 ~ ¥260",
    rk_diff: "easy",
    lens_match: "配 f=1.5mm 1/2.5\" M12 无滤片或 IR650 鱼眼",
    note: "若不需要真彩点云，选黑白版进光量再高近 3 倍，直接从核心板 rkcif (/dev/video0) 拿原生无损灰度图，零 ISP 开销！"
  },
  {
    rank: "彩色机器视觉资料款",
    brand: "奥唯思 (OVS)",
    model: "VS-SC233HGS-Color 彩色全局 120帧模组",
    shop: "淘宝：奥唯思FPGA (深圳市奥唯思科技)",
    url: "https://s.taobao.com/search?q=%E5%A5%A5%E5%94%AF%E6%80%9D+SC233HGS",
    sensor: "思特威 SC233HGS-CS1NN00 (彩色 BGGR)",
    color: "color",
    isp: "raw",
    res: "1920×1200 (可裁 1200×1200)",
    size: "24×25mm 标准 M12 镜头座小板",
    trig: "完整引出 FSYNC + LED STROBE",
    price: "¥180 ~ ¥260",
    rk_diff: "easy",
    lens_match: "配 f=1.5mm 带 IR650 滤光片 M12 鱼眼",
    note: "专业机器视觉老店，黑白/彩色区分清晰，提供完整原理图，可直接搭配本库 sc233hgs_default_default.json 使用。"
  },
  {
    rank: "高性价比源头厂款",
    brand: "东芯光电 / 创腾兴",
    model: "DL0191 / SC233HGS 工业全局快门模组",
    shop: "淘宝搜：东芯光电 SC233HGS / 创腾兴 SC233HGS",
    url: "https://s.taobao.com/search?q=SC233HGS+MIPI+%E6%91%84%E5%83%8F%E5%A4%B4%E6%A8%A1%E7%BB%84",
    sensor: "思特威 SC233HGS (黑白/彩色可选)",
    color: "color",
    isp: "raw",
    res: "1920×1200 (可裁 1200×1200)",
    size: "支持 22Pin / 24Pin / 30Pin 软硬结合定制",
    trig: "支持引出 FSYNC 硬触发",
    price: "¥165 ~ ¥245",
    rk_diff: "med",
    lens_match: "可选 M8 / M12 超薄广角与鱼眼镜头",
    note: "适合后期批量装进超紧凑机身时，按你的核心板底板位置定制特定长度 FPC 排线或 M8 迷你镜座（M8 座可把相机进一步缩到 16×16mm！）。"
  },
  {
    rank: "🧵 极细同轴公开引脚款",
    brand: "合众恒跃 (HGZON)",
    model: "HZ-RK3576 拆卖单颗 SC233HGS 20Pin I-PEX 子模组",
    shop: "天猫/淘宝：合众恒跃旗舰店",
    url: "https://s.taobao.com/search?q=%E5%90%88%E4%BC%97%E6%81%92%E8%B7%83+RK3576",
    sensor: "思特威 SC233HGS (1/2.6\" · 内置3.3V转三路LDO)",
    color: "color",
    isp: "raw",
    res: "1920×1200 (换拧 1.5mm 鱼眼裁方达 137.5°)",
    size: "M12 双耳小板 + 20Pin I-PEX 极细同轴圆线",
    trig: "J1-Pin16 原生引出 MIPI_FSYNC + Pin18~20 单 3.3V 供电",
    price: "单买子模组约 ¥180 ~ ¥300",
    rk_diff: "easy",
    lens_match: "嘱咐不点死镜头胶，换拧 f=1.5mm M12 鱼眼",
    note: "规格书第 7 页 100% 公开 20Pin I-PEX 线序！若你的相机头必须装在云台外侧穿过细圆轴，可在自绘微底板上焊 20P I-PEX 母座直连它。"
  },
  {
    rank: "🧵 Φ18mm 超微圆头同轴款",
    brand: "视元智能 (ShiYuan)",
    model: "EGO 四目拆卖单颗 SC233HGS 极细同轴圆头",
    shop: "淘宝搜：视元智能 / Seeker OMNI",
    url: "https://s.taobao.com/search?q=%E8%A7%86%E5%85%83%E6%99%BA%E8%83%BD+EGO",
    sensor: "思特威 SC233HGS (彩色)",
    color: "color",
    isp: "raw",
    res: "1920×1200 (原装 206°×117°，裁方 117°×117°)",
    size: "Φ18mm 级圆头 + AWG40 极细屏蔽同轴线",
    trig: "同轴 BTB 线束内含 FSYNC",
    price: "单拆询价约 ¥200 ~ ¥350",
    rk_diff: "med",
    lens_match: "出厂自带点胶锁死 f≈1.84mm 微型鱼眼",
    note: "镜头+电路板体积极致微小（Φ18mm 级），买前务必让客服提供末端 BTB 连接器型号与引脚定义图。"
  },
  {
    rank: "开源寄存器同源硬件",
    brand: "Camemake 生态",
    model: "CameVision SC233HGS 4-Lane 22Pin Module",
    shop: "GitHub 开源参考仓库",
    url: "https://github.com/Camemake",
    sensor: "思特威 SC233HGS (27MHz 板载晶振)",
    color: "color",
    isp: "raw",
    res: "1920×1200 (SBGGR10 4-Lane)",
    size: "22Pin 0.5mm 4-Lane 标准接口",
    trig: "预留同步焊盘",
    price: "开源参考 / ¥190~¥280",
    rk_diff: "easy",
    lens_match: "标准 M12 配 f=1.5mm 鱼眼",
    note: "本库归档的 camemake_sc233hgs_regs.inc 200行初始化序列与隐藏寄存器笔记即源自该真机工程。"
  }
];

window.PORTAL_DATA.tab9 = `
<div class="page-header">
  <div class="kicker">Module 09 · Local PDF Datasheets, Ready-to-Use JSON/DTS Downloads &amp; Taobao Directory</div>
  <h2>官方数据手册 PDF 总库、预置 <code class="inline">JSON/DTS</code> 一键下载与 <code class="inline">SC233HGS</code> 淘宝名录</h2>
  <p>所有核心芯片手册、模组 CAD 图纸、核心板 64 页硬件规范、预置 <code class="inline">ISP30 JSON</code> 与通用设备树均已打包进本网站，随时免登录一键打开或下载。</p>
</div>

<div class="card">
  <h3>一、本地与公网同步归档工程包（点击卡片直接打开 PDF / JSON / DTS 源文件）</h3>
  <div class="grid-3" style="margin-bottom:12px;">
    <a href="docs/datasheets/SmartSens_SC233HGS_Datasheet_V1.4.pdf" target="_blank" style="text-decoration:none;color:inherit;padding:14px;border-radius:10px;border:1.5px solid var(--primary);background:var(--primary-dim);display:block;">
      <span class="badge badge-ok">芯片手册 · 英文 V1.4 (44页)</span>
      <h4 style="margin:8px 0 4px;color:var(--primary);">SmartSens SC233HGS Datasheet V1.4</h4>
      <p style="margin:0;font-size:12.5px;color:var(--text-muted);">思特威官方 V1.4 正式版完整数据手册（含光电指标、封装尺寸、时序与寄存器总表）。</p>
    </a>
    <a href="docs/datasheets/SmartSens_SC233HGS_Datasheet_V0.2_CN.pdf" target="_blank" style="text-decoration:none;color:inherit;padding:14px;border-radius:10px;border:1.5px solid var(--primary);background:var(--primary-dim);display:block;">
      <span class="badge badge-ok">芯片手册 · 中文 V0.2 (36页)</span>
      <h4 style="margin:8px 0 4px;color:var(--primary);">SC233HGS 中文数据手册 V0.2</h4>
      <p style="margin:0;font-size:12.5px;color:var(--text-muted);">全中文详述 48-pin 引脚、FSYNC 外触发波形、LED STROBE 与 Group Hold 机制。</p>
    </a>
    <a href="rk_official_ref/sc233hgs_default_default.json" target="_blank" style="text-decoration:none;color:inherit;padding:14px;border-radius:10px;border:1.5px solid var(--success);background:var(--success-dim);display:block;">
      <span class="badge badge-ok">直接上板 · RK3588 ISP30 (755KB)</span>
      <h4 style="margin:8px 0 4px;color:var(--success);">sc233hgs_default_default.json</h4>
      <p style="margin:0;font-size:12.5px;color:var(--text-muted);">本库专制 ISP30 调优文件（已修正线性 GainRange、BLC=256、锁 ≤3ms 短曝光、关 TNR/LSC）。</p>
    </a>
  </div>

  <div class="grid-3" style="margin-bottom:12px;">
    <a href="docs/datasheets/Radxa_ROCK_5C_Schematic_V1.1.pdf" target="_blank" style="text-decoration:none;color:inherit;padding:14px;border-radius:10px;border:1.5px solid var(--success);background:var(--success-dim);display:block;">
      <span class="badge badge-ok">原厂原理图 · ROCK 5C V1.1 (25页)</span>
      <h4 style="margin:8px 0 4px;color:var(--success);">瑞莎 ROCK 5C 官方完整原理图</h4>
      <p style="margin:0;font-size:12.5px;color:var(--text-muted);">第 8 页 (1.8V VCCIO1/MIPI) 与第 17 页 (J12 31Pin 相机座) 逐针定义、第 18 页 RTC 空贴说明。</p>
    </a>
    <a href="docs/datasheets/EmbedFire_LubanCat4_Hardware_Spec_V1.2.1.pdf" target="_blank" style="text-decoration:none;color:inherit;padding:14px;border-radius:10px;border:1.5px solid var(--primary);background:var(--primary-dim);display:block;">
      <span class="badge badge-ok">原厂规格书 · 鲁班猫 4 / 4-V1 (38页)</span>
      <h4 style="margin:8px 0 4px;color:var(--primary);">野火鲁班猫 4-V1 硬件规格书 V1.2.1</h4>
      <p style="margin:0;font-size:12.5px;color:var(--text-muted);">85×56mm 尺寸图、4-V1 双路 CAN/5×UART 表、MiniPCIe/mSATA 录包与松下 AXE530127D 说明。</p>
    </a>
    <div style="padding:14px;border-radius:10px;border:1.5px solid var(--warn);background:var(--bg-elev);">
      <span class="badge badge-warn">排雷铁证 · 微雪 CM4/CM5-NANO-B &amp; 瑞莎 CM5 原理图</span>
      <h4 style="margin:8px 0 4px;color:var(--warn);">微雪两代 Nano-B vs Radxa CM5 原理图对照</h4>
      <p style="margin:0;font-size:12.5px;color:var(--text-muted);">实锤两代底板均将 5V 硬灌入 4.0V SYSIN、3.3V 上拉倒灌及 USB3/CAM0 撞针：<a href="docs/datasheets/Waveshare_CM4_NANO_B_Schematic.pdf" target="_blank" style="color:var(--primary);">CM4-NANO-B</a> · <a href="docs/datasheets/Waveshare_CM5_NANO_B_Schematic.pdf" target="_blank" style="color:var(--primary);">CM5-NANO-B</a> · <a href="docs/datasheets/Radxa_CM5_V2.21_Schematic.pdf" target="_blank" style="color:var(--primary);">Radxa CM5 V2.21</a>。</p>
    </div>
  </div>

  <div class="grid-3">
    <a href="docs/datasheets/EmbedFire_LubanCat5_BTB_Hardware_Spec_V1.1.2.pdf" target="_blank" style="text-decoration:none;color:inherit;padding:14px;border-radius:10px;border:1px solid var(--warn);background:var(--bg-elev);display:block;">
      <span class="badge badge-warn">核心板底板设计参考 · 64页 PDF</span>
      <h4 style="margin:8px 0 4px;color:var(--warn);">野火鲁班猫 5-BTB 核心板硬件规格书</h4>
      <p style="margin:0;font-size:12.5px;color:var(--text-muted);">自绘微底板必读参考：含 400Pin DF40C 引脚全表、电源上电时序、MIPI/千兆网布线规范。</p>
    </a>
    <a href="docs/datasheets/HGZON_HZ_RK3576_EGO_QuadCam_Spec.pdf" target="_blank" style="text-decoration:none;color:inherit;padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-elev);display:block;">
      <span class="badge">20P 同轴引脚公开 · 16页 PDF</span>
      <h4 style="margin:8px 0 4px;">合众恒跃 SC233HGS 四目同轴规格书</h4>
      <p style="margin:0;font-size:12.5px;color:var(--text-muted);">第 7~10 页完整公开 20Pin I-PEX 极细同轴子模组引脚序与 +3.3V_CAM 供电设计。</p>
    </a>
    <a href="rk_official_ref/rk3588s_som_sc233hgs_overlay.dts" target="_blank" style="text-decoration:none;color:inherit;padding:14px;border-radius:10px;border:1px solid var(--primary);background:var(--bg-elev);display:block;">
      <span class="badge">通用核心板设备树 · DTS 源码</span>
      <h4 style="margin:8px 0 4px;color:var(--primary);">rk3588s_som_sc233hgs_overlay.dts</h4>
      <p style="margin:0;font-size:12.5px;color:var(--text-muted);">适用于 Radxa CM5 / OrangePi CM5 / ArmSoM / 野火 BTB 等任意核心板，仅改 3 行即通！</p>
    </a>
  </div>

  <div style="margin-top:12px;font-size:13px;color:var(--text-muted);line-height:1.8;">
    📐 <strong>模组实测 CAD 尺寸与引脚原图：</strong>
    <a href="docs/images/decxin_3535v1_sc233hgs_cad.jpg" target="_blank" style="color:var(--primary);">德创信 DECXIN-3535V1 外形与顶部4Pin同步座图纸.jpg</a> ·
    <a href="docs/images/decxin_sc233hgs_22p_pinout.jpg" target="_blank" style="color:var(--primary);">德创信 22Pin-4L 完整引脚定义图.jpg</a> ·
    <a href="docs/images/renheng_sc233hgs_24p_drawing.png" target="_blank" style="color:var(--primary);">仁恒影像 SC233HGS 24Pin 尺寸引脚图.png</a><br/>
    🛠️ <strong>驱动寄存器与补丁源码包：</strong>
    <a href="rk_official_ref/camemake_sc233hgs_REGISTERS.md" target="_blank" style="color:var(--primary);">camemake_sc233hgs_REGISTERS.md (寄存器详解)</a> ·
    <a href="rk_official_ref/camemake_sc233hgs_regs.inc" target="_blank" style="color:var(--primary);">camemake_sc233hgs_regs.inc (200行初始化表)</a> ·
    <a href="rk_official_ref/rk3588_sc233hgs_fastlivo_patches.h" target="_blank" style="color:var(--primary);">rk3588_sc233hgs_fastlivo_patches.h (1200×1200裁剪+硬触发补丁)</a> ·
    <a href="rk_official_ref/sc132gs_rk6.1.c" target="_blank" style="color:var(--primary);">sc132gs_rk6.1.c (RK6.1驱动壳参考)</a>
  </div>
</div>

<div class="card">
  <h3>二、<code class="inline">SC233HGS (1/2.6")</code> 配套鱼眼镜头光学技术参数速查表</h3>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>光学 / 机械指标</th>
          <th>⭐ 独立自配黄金镜头（137.5°×137.5°）</th>
          <th>德创信链接内置可选 M12-166° / 200° 鱼眼</th>
          <th>选错后果提醒</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>有效焦距 (EFL)</strong></td>
          <td><strong><code class="inline">1.48 mm ~ 1.56 mm</code></strong>（优选 <code class="inline">1.50 mm</code>）</td>
          <td><code class="inline">1.25 mm ~ 1.85 mm</code> 全景鱼眼系列</td>
          <td>若误拍 92°/123° 常规镜头（f≥2.0mm），裁方后垂直视场不足 95°</td>
        </tr>
        <tr>
          <td><strong>1200×1200 裁方视场</strong></td>
          <td><strong><code class="inline">137.5° (H) × 137.5° (V)</code></strong> 无黑边正方形</td>
          <td>166° 款裁方约 <code class="inline">118°×118°</code>；200° 款注意确认四角成像圈直径</td>
          <td>正方形大视场与旋转雷达全向点云重叠率最高</td>
        </tr>
        <tr>
          <td><strong>最小成像圈直径 (Φ)</strong></td>
          <td><strong><code class="inline">Φ ≥ 5.2mm</code></strong>（买 <code class="inline">1/2.5"</code> 靶面镜 <code class="inline">Φ6.8mm</code> 最稳）</td>
          <td>下单前向德创信客服确认裁 <code class="inline">1200×1200</code>（对角 5.09mm）无暗角黑圈</td>
          <td>误买 1/4" 小靶面圆周鱼眼会在正方形四角留下黑弧</td>
        </tr>
        <tr>
          <td><strong>光圈、材质与滤光片</strong></td>
          <td><strong><code class="inline">F2.0</code> 大光圈 · 5MP 全玻璃 · 彩色必带 <code class="inline">IR650</code></strong></td>
          <td>全玻镜片 + 内置 <code class="inline">650nm IR-Cut</code> 滤片</td>
          <td>漏装 IR650 会导致室外阳光下树叶全紫；塑料镜片暴晒会热失焦</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="card">
  <h3>三、<code class="inline">SC233HGS</code> 模组 8 大采购渠道实时筛选表（含可点击淘宝直达链接）</h3>
  <div class="filter-bar">
    <button class="pill-btn active" onclick="filterCams('all', this)">显示全部 8 款 SC233HGS 模组</button>
    <button class="pill-btn" onclick="filterCams('color', this)">🌈 彩色版 (-CS · 支持真彩点云)</button>
    <button class="pill-btn" onclick="filterCams('mono', this)">⬛ 黑白版 (-MS · 免调色极限暗光)</button>
    <button class="pill-btn" onclick="filterCams('easy', this)">🟢 对接超小核心板最省心款</button>
  </div>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>定位标签</th>
          <th>品牌型号与淘宝直达</th>
          <th>传感器 &amp; 分辨率</th>
          <th>外形尺寸 &amp; 硬触发脚</th>
          <th>鱼眼配镜建议</th>
          <th>参考价</th>
          <th>对接超小核心板+底板工程评价</th>
        </tr>
      </thead>
      <tbody id="camTableBody"></tbody>
    </table>
  </div>
</div>

<div class="card">
  <h3>四、配套微底板配件、鱼眼镜头淘宝搜索词与一键复制客服话术</h3>
  <div class="grid-2" style="margin-bottom:14px;">
    <div style="padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-elev);">
      <h4 style="margin:0 0 8px;color:var(--warn);">🔭 鱼眼镜头与锁焦辅料淘宝直搜词</h4>
      <p style="margin:0;font-size:13px;">• 黄金镜头搜：<strong><a href="https://s.taobao.com/search?q=M12+%E9%B1%BC%E7%9C%BC%E9%95%9C%E5%A4%B4+1.5mm+1%2F2.5+500%E4%B8%87+IR650" target="_blank" style="color:var(--primary);">M12 鱼眼镜头 1.5mm 1/2.5 500万 IR650 ↗</a></strong>（杰瑞通光学 / 瑞杰光学 / 景明光学，¥35~¥85）。<br/>
      • 锁焦必买：<strong><a href="https://s.taobao.com/search?q=UV%E7%B4%AB%E5%A4%96%E5%9B%BA%E5%8C%96%E8%83%B6+%E9%95%9C%E5%A4%B4%E5%9B%BA%E5%AE%9A+%E7%B4%AB%E5%85%89%E7%81%AF" target="_blank" style="color:var(--primary);">UV紫外固化胶 + 迷你紫光手电 ↗</a></strong>（¥12，调完焦距滴两滴照 30 秒，杜绝雷达旋转微振跑焦！）。</p>
    </div>
    <div style="padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-elev);">
      <h4 style="margin:0 0 8px;color:var(--primary);">🔌 微底板排线与立创打样元器件</h4>
      <p style="margin:0;font-size:13px;">• 方案 A 软排线搜：<strong><a href="https://s.taobao.com/search?q=0.5mm+22Pin+FPC%E6%8E%92%E7%BA%BF+10cm" target="_blank" style="color:var(--primary);">0.5mm间距 22Pin FPC软排线 8cm/10cm ↗</a></strong>（同向/异向各备 2 根才 ¥5，万用表一测即准）。<br/>
      • 方案 C 立创商城搜：<code class="inline">DF40C-100DS-0.4V</code>（核心板母座）、<code class="inline">SG24001G</code>（1.8mm超薄千兆网变）、<code class="inline">GH1.25-4P/8P</code> 卧贴锁扣座。</p>
    </div>
  </div>

  <div class="code-box" style="margin:0;">
    <div class="code-header"><span>淘宝客服一键询盘模板：拍【德创信 DECXIN-3535V1 (SC233HGS)】前发给客服确认细节</span><button class="copy-btn" onclick="copyCode(this)">一键复制话术</button></div>
    <pre>老板你好，我准备拍你们这款 DECXIN-3535V1 (230万 SC233HGS 22PIN-4L) 接瑞芯微 RK3588S 核心板做激光雷达视觉融合，麻烦帮确认 4 个小细节：
1. 我们需要配大广角鱼眼并居中裁 1200×1200 正方形画面（有效区 3.6×3.6mm，对角 5.09mm），请问规格里的【M12-166度】和【M12-200度】镜头成像圈直径分别是多少毫米？带 650nm IR-Cut 滤光片且不点死镜头胶（方便我们微调焦距）吗？
2. 请问小板上的有源晶振频率是 24MHz 还是 27MHz？I2C (SDA/SCL) 在相机板上默认上拉到了 1.8V 吗？
3. 顶部 4Pin 1.25mm 座 (1:TRG, 2:VSYNC, 3:STRB, 4:GND) 发货会附送一根配套 4Pin 端子线吗？
4. 拍下后麻烦把完整 PDF 尺寸原理图（以及若有的 RK3588 驱动/ISP 参考资料）发我邮箱，非常感谢！</pre>
  </div>
</div>
`;

/* =========================================================================
 * Module 10: Step-by-Step Kalibr Fisheye Calibration, Extrinsic Calib, FAST-LIVO2 YAML & 16-Step Checklist
 * ========================================================================= */
window.PORTAL_DATA.checklist = [
  { phase: "Phase 1 · 小型化 RK3588S 算力底座与 SC233HGS 采购锁单 (Day 1 ~ Day 2)", items: [
    { id: "c1", title: "拍板最推荐三款小型化底座之一：【TOP 1：LM7/Radxa CM5 + 自绘零外扩微底板 (21.1 cm³)】或【TOP 2：Khadas Edge2 5.7mm超薄单板 (26.9 cm³)】或【TOP 3：野火鲁班猫 4-V1 / 瑞莎 ROCK 5C】" },
    { id: "c2", title: "下单相机与光学件：确认已知线序的 SC233HGS 模组（如德创信 DECXIN-3535V1 22Pin+4Pin 或同轴圆头）+ 1.5mm IR650 鱼眼镜头 + UV 锁焦胶 + 1.5Mbps 串口模块" },
    { id: "c3", title: "（若走 TOP 1 自绘微底板）完成嘉立创 6 层沉金打样：核对核心板供电电压（Radxa CM5 / 野火 BTB = 4.0V！ArmSoM-LM7 / 香橙派 CM5 = 5.0V！）、100Ω MIPI 等长与 10k+15k TRG 分压电阻" }
  ]},
  { phase: "Phase 2 · 万用表防烧体检与核心板刷机点亮 (Day 3 ~ Day 4)", items: [
    { id: "c4", title: "严格执行上电前万用表 4 步体检：确认 22Pin 排线 Pin1(3.3V)/Pin22(GND) 未反接、电源无短路、SDA/SCL 为 1.8V 上拉、TRG 输入电压 ≤1.98V" },
    { id: "c5", title: "进入 MaskRom 模式烧写核心板 Ubuntu 22.04 (Rockchip Linux 6.1 BSP) 固件至板载 64GB eMMC，打通千兆网口静态 IP 与激光雷达 ping 通零丢包" }
  ]},
  { phase: "Phase 3 · 板端编译 sc233hgs.ko、挂载 DTS 与部署预置 JSON (Day 5 ~ Day 7)", items: [
    { id: "c6", title: "从底板原理图查出 I2C号、复位GPIO、DPHY节点填入 rk3588s_som_sc233hgs_overlay.dts，编译 .dtbo 挂载重启" },
    { id: "c7", title: "在核心板上直接编译安装 sc233hgs.ko（含 0x2100 开流、关闭片上 AEC 0x3e03=0x0b、偶对齐 1200×1200 裁剪与线性增益拆分），验证 dmesg 读出 0xcb61" },
    { id: "c8", title: "将本仓库预置 sc233hgs_default_default.json 拷入 /etc/iqfiles/ 重启 rkaiq_3A，盖镜头盖跑 Python 脚本复核暗场黑电平，抓出清晰全彩 NV12 方形图" }
  ]},
  { phase: "Phase 4 · TRG/STRB 微秒硬同步与 ROS2 零拷贝节点压测 (Day 8 ~ Day 10)", items: [
    { id: "c9", title: "通过 ptp4l / chrony 对齐核心板与旋转激光雷达系统时钟，开启 SC233HGS 外触发寄存器组 (0x3222=0x01, 0x34f0=0x00)" },
    { id: "c10", title: "接入核心板硬件 PWM（或雷达同步板脉冲）至 4Pin-1(TRG)，验证断脉冲即停流、给 20Hz 脉冲精准稳定输出 20.00 fps" },
    { id: "c11", title: "编译运行本门户提供的 sc233hgs_ros2_cam 节点（V4L2 DMABUF + RGA NV12→BGR8 + libgpiod 抓 STRB 曝光中点），连续拷机 2 小时零丢帧、CPU <5%" }
  ]},
  { phase: "Phase 5 · Kalibr 鱼眼标定、外参配准与 FAST-LIVO2 实机建图 (Day 11 ~ Day 14)", items: [
    { id: "c12", title: "实时预览画面将 M12 鱼眼镜头对准 3~5m 细节调至最锐利，在镜头螺纹处点涂 UV 胶紫光灯固化 30 秒彻底锁死内参" },
    { id: "c13", title: "录制 4Hz AprilGrid 标定包，用 Kalibr (pinhole-equi 等距鱼眼模型) 解算 fx, fy, cx, cy 与 k1~k4，确认重投影误差 < 0.25 px" },
    { id: "c14", title: "使用 direct_visual_lidar_calibration 联合标定旋转激光雷达与 SC233HGS 的 6-DoF 外参矩阵 Rcl / Pcl（投影边缘严丝合缝）" },
    { id: "c15", title: "填入本页 FAST-LIVO2 专属 YAML 模板启动实机建图：快速旋转并进出明暗走廊，验证彩色三维点云零重影、零果冻畸变、轨迹完美闭合！" },
    { id: "c16", title: "整理全套实测标定参数与机械安装结构件，完成最终超小型化整机封箱交付！" }
  ]}
];

window.PORTAL_DATA.tab10 = `
<div class="page-header">
  <div class="kicker">Module 10 · Step-by-Step Calibration, FAST-LIVO2 Config &amp; 16-Step Execution Board</div>
  <h2>手把手标定与联调终章：锁焦、<code class="inline">Kalibr</code> 鱼眼内参、雷达外参与 <code class="inline">FAST-LIVO2</code> 配置文件全模板</h2>
  <p>打通图像流与硬同步之后，严格按下面 4 步完成高精度光学标定与参数填写，即可在超小 <code class="inline">RK3588S</code> 核心板上跑出教科书级真彩三维点云地图！</p>
</div>

<div class="card">
  <h3>手把手第 1 步：上标定台前的第一铁律——物理对焦 + UV 紫外胶锁死镜筒！</h3>
  <div class="alert alert-danger" style="margin:0;">
    <strong>🚨 90% 新手白做标定的血泪教训：</strong> M12 螺纹镜头出厂只是粗略拧在镜座上，如果不涂胶锁死，旋转激光雷达的高频机械微振会在 10 分钟内让镜筒轻微转动 2°，导致光心 <code class="inline">(cx, cy)</code> 漂移好几个像素，之前标定的内外参全部报废！<br/>
    <strong>标准动作：</strong> ① 打开实时图像放大观察 <strong>3米~5米处</strong> 的细小文字或砖缝（这对应超焦距无穷远清晰区），慢拧镜头直到边缘锐度最高；② 在 M12 螺纹与镜座交界缝隙对称点 <strong>2~3 小滴 UV 紫外固化胶</strong>，用紫光小手电照射 <strong>30 秒</strong> 彻底硬化，从此刻起严禁再拧动镜头！
  </div>
</div>

<div class="grid-2">
  <div class="card">
    <h3>手把手第 2 步：用 <code class="inline">Kalibr</code> 标定 <code class="inline">SC233HGS</code> 等距鱼眼内参 (<code class="inline">pinhole-equi</code>)</h3>
    <p style="font-size:13px;">大视场鱼眼镜头（137.5°~166°）<strong>绝不能用普通针孔 <code class="inline">radtan</code> 模型</strong>，必须使用等距鱼眼模型 <code class="inline">pinhole-equi</code>（对应 OpenCV <code class="inline">cv::fisheye</code> 的 <code class="inline">k1, k2, k3, k4</code>）：</p>
    <div class="code-box">
      <div class="code-header"><span>1. april_6x6.yaml 标定板配置 + Docker 一键跑 Kalibr 命令</span><button class="copy-btn" onclick="copyCode(this)">复制标定命令</button></div>
      <pre># ① 打印一块 A3/A2 硬质铝塑板 AprilGrid，实测单格边长填入 april_6x6.yaml：
target_type: 'aprilgrid'
tagCols: 6
tagRows: 6
tagSize: 0.055       # 实测黑色方块边长 (单位: 米)
tagSpacing: 0.3      # 间距比例 = 小间隔 / tagSize

# ② 将相机话题降频到 4Hz 录制约 60 秒（覆盖画面正中及四角大倾角！）
# (若使用 ROS2 bag，可用 rosbags-convert 一行命令无损转为 Kalibr 所需的 ROS1 .bag：)
pip install rosbags
rosbags-convert --src ./calib_ros2_bag --dst ./calib_4hz.bag

# ③ 启动 Kalibr 容器运行等距鱼眼标定（查看报告重投影误差应 &lt; 0.20 ~ 0.25 px！）：
docker run --rm -v $(pwd):/data stereolabs/kalibr \
  rosrun kalibr kalibr_calibrate_cameras \
  --bag /data/calib_4hz.bag \
  --topics /camera/image_color \
  --models pinhole-equi \
  --target /data/april_6x6.yaml \
  --dont-show-report</pre>
    </div>
  </div>

  <div class="card">
    <h3>手把手第 3 步：免标定板！旋转激光雷达 ↔ 鱼眼相机稠密外参标定</h3>
    <p style="font-size:13px;">因为旋转激光雷达能在静止几秒内扫出极高密度三维点云（且自带反射率 Intensity），强烈推荐使用开源神器 <strong><code class="inline">direct_visual_lidar_calibration</code></strong>（直接原生支持 <code class="inline">fisheye / equidistant</code> 鱼眼模型！）：</p>
    <div class="code-box">
      <div class="code-header"><span>静止对准纹理丰富墙角录 10 秒包 ➔ 自动边缘互信息精配准</span><button class="copy-btn" onclick="copyCode(this)">复制外参标定流程</button></div>
      <pre># 1. 把整机固定在三脚架上静止不动，对准有门窗/柜子棱角的室内外场景录 10 秒 ros2 bag
ros2 bag record -o ./extrinsic_bag /camera/image_color /lidar/points

# 2. 预处理生成稠密点云反射率图（把 Kalibr 算出的 fx,fy,cx,cy 和 k1..k4 填进去）：
ros2 run direct_visual_lidar_calibration preprocess ./extrinsic_bag ./calib_work \
  --camera_model fisheye \
  --camera_intrinsics "438.2,438.5,604.1,583.7" \
  --camera_distortion_coeffs "-0.021,0.004,-0.001,0.0002"

# 3. 初值选点 + 全自动 Direct 互信息精化，导出毫秒级对齐的 T_lidar_camera！
ros2 run direct_visual_lidar_calibration initial_guess_manual ./calib_work
ros2 run direct_visual_lidar_calibration calibrate ./calib_work</pre>
    </div>
  </div>
</div>

<div class="card">
  <h3>手把手第 4 步：开箱即抄的 <code class="inline">FAST-LIVO2</code> 专属配置文件模板（适配 <code class="inline">SC233HGS 1200×1200</code>）</h3>
  <p style="font-size:13.5px;">将标定出的内参和外参矩阵 <code class="inline">Rcl / Pcl</code> 填入下面两段 YAML，直接在 RK3588S 核心板上启动 <code class="inline">FAST-LIVO2</code>：</p>
  <div class="code-box">
    <div class="code-header"><span>config/camera_sc233hgs_1200.yaml &amp; fast_livo2_vio.yaml 核心配置模板</span><button class="copy-btn" onclick="copyCode(this)">复制 YAML 配置</button></div>
    <pre># ==================== 1. camera_sc233hgs_1200.yaml ====================
cam_model: Equidistant        # 对应 Kalibr 的 pinhole-equi 等距鱼眼模型！
cam_width: 1200               # 驱动寄存器居中偶对齐裁剪宽度
cam_height: 1200              # 驱动寄存器裁剪高度（1:1 黄金正方形视场）
scale: 0.5                    # 金字塔缩放因子（RK3588S 设 0.5 兼顾 600×600 高精度与极低耗时！）
cam_fx: 438.20                # 替换为 Kalibr 实测值（f=1.5mm / 3.0μm 理论初值约 500px）
cam_fy: 438.50
cam_cx: 604.10                # 手册物理中心微偏约 17px，不等于 600.0 属正常现象！
cam_cy: 583.70
cam_d0: -0.0214               # 对应 Kalibr equidistant 的 k1
cam_d1:  0.0042               # k2
cam_d2: -0.0011               # k3
cam_d3:  0.0002               # k4

# ==================== 2. 主配置 YAML 中的 VIO 与外参关键段 ====================
common:
  img_topic: "/camera/image_color"
  lid_topic: "/lidar/points"
  imu_topic: "/lidar/imu"     # 直接使用旋转雷达系统高精 IMU（无外部相机 BMI270）
  img_en: 1
  lidar_en: 1

time_offset:
  imu_time_offset: 0.0
  img_time_offset: 0.0        # 因已用 STRB 硬件捕获真实曝光中点 t_mid，此处直接为 0.0！
  exposure_time_init: 0.002   # 初始曝光估计 2ms

vio:
  max_iterations: 5
  outlier_threshold: 1000
  img_point_cov: 100
  patch_size: 8               # 8×8 图像块直接法光度跟踪
  patch_pyrimid_level: 4
   grid_size: 40               # 均匀网格特征抽取尺寸
  exposure_estimate_en: true  # 在线联合估计微小的逆曝光时间变化，应对室内外明暗过渡！
  inv_expo_cov: 0.1

extrin_calib:
  # 填入第 3 步标定出的 LiDAR -> Camera 旋转矩阵 Rcl (按行展开) 与平移向量 Pcl (米)
  Rcl: [ 0.0, -1.0,  0.0,
         0.0,  0.0, -1.0,
         1.0,  0.0,  0.0 ]
  Pcl: [ 0.012, -0.035, -0.042 ]</pre>
  </div>
</div>

<div class="card">
  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
    <h3 style="margin:0;">五阶段 16 节点全栈通关打卡看板（进度自动保存在浏览器本地）</h3>
    <button class="pill-btn" onclick="resetChecklist()">重置全部勾选进度</button>
  </div>
  <div id="checklistContainer"></div>
</div>
`;
