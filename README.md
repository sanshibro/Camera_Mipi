# RK3588S × 全局快门 MIPI 相机 × FAST-LIVO 嵌入式全栈开发与选型门户

面向**旋转激光雷达（Rotating LiDAR）运行 FAST-LIVO / FAST-LIVO2** 场景的嵌入式视觉硬件选型、物理接口扫盲、内核 V4L2/Media Controller 驱动移植、RKISP v3.0 (`rkaiq`) 减法调优与亚毫秒级硬件外触发同步实战指南。

## 🌐 在线 / 本地交互式网页预览

* **本地直接打开**：克隆本仓库后，直接用浏览器（Edge / Chrome）双击打开根目录下的 [`index.html`](./index.html)（纯离线零依赖架构，无需启动任何服务器）。
* **GitHub Pages 在线浏览**：在仓库 `Settings -> Pages -> Branch` 中选择 `main / (root)` 保存，即可生成永久在线交互门户。

### 网页内置十二大交互模块（v2.0 升级版）
1. **01 全局定型**：RK3588S vs RK3568 铁律、野火鲁班猫 4 V1 (`v1r1`) 与德创信 `AR0234` 图纸体检
2. **02 零基础课堂**：7 节点交互式数据流探索器（全局快门、I2C、MIPI D-PHY、VICAP、RKISP、RKAIQ、V4L2/RGA）与工程能力边界
3. **03 IQ 文件解剖**：641KB `ar0234_default_default.json` 源码精读与 FAST-LIVO 必改 4 处参数（锁 ≤4ms 曝光、关 LSC、关 TNR、降锐化）
4. **04 硬件与驱动**：30Pin 逐脚映射筛选器、`12MHz` 晶振源码级避坑、`1200×1200` 偶对齐方形裁剪驱动补丁与完整 `.dts` Overlay
5. **05 硬同步与 ROS**：STM32 `TRG` 脉冲触发 + `STRB` 曝光中点捕获架构、板端调试命令集与 RGA 硬件零拷贝 C++ 节点骨架
6. **06 光学实验室**：支持 `SC233HGS` & `AR0234`、等距鱼眼 & 等立体角鱼眼的实时 Canvas 仿真器与窗口裁剪寄存器生成器
7. **07 相机选型库**：淘宝 / 1688 全局快门 MIPI 相机（彩色/黑白/同轴圆头/内置ISP）筛选对比库与 M12 鱼眼镜头采购话术
8. **08 作战路线图**：带浏览器本地进度保存的两周 15 节点开发看板
9. **09 接口扫盲与免画板方案**：`BTB` vs `15P/22P/31P FPC` 比例图解、原理图 4 捆信号线交互高亮与 **瑞莎 `ROCK 5C/5B + AC020` 免画板直连方案**
10. **10 🆕 CMOS 图解百科**：结合《SC233HGS 数据手册 V0.2》与生活化举例精讲 BSI 背照式、16mm 靶面法则、`SBGGR10`、CRA `15°`、折线 HDR 禁忌、`Group Hold` 与交互式帧率/拖影计算器
11. **11 🆕 SC233HGS 双板全案**：鲁班猫 4 V1 与瑞莎 ROCK 5C 适配 `SC233HGS`（剥离 BMI270 纯净版）完整硬件方案、三级 `ISP30` 破局策略、`FSYNC` 雷达同步与 `.dts` 源码
12. **12 🆕 镜头手册与淘宝店家名录**：本地归档 PDF 手册直达、`1/2.6"` 鱼眼镜头光学规格书、淘宝模组店/源头光学镜头店全景名录与一键询盘话术

---

## 📂 仓库目录结构

```text
├── index.html                  # 交互式全栈技术手册主入口（双击即用，含 12 大模块）
├── css/style.css               # 响应式深浅双主题样式系统
├── js/                         # 十二大模块内容库、CMOS 时序计算器与 Canvas 光学仿真引擎
├── docs/                       # Markdown 专题深度报告与芯片/模组 PDF 手册归档
│   ├── datasheets/
│   │   ├── SmartSens_SC233HGS_Datasheet_V0.2_CN.pdf
│   │   ├── ShiYuan_RK3576_EGO_QuadCam_Brief.pdf
│   │   └── DC-AR0234-65MM-2950V1_Drawing_Pinout.pdf
│   ├── 01_rk_mipi_isp_fastlivo_guide.md
│   ├── 02_camera_models_shopping_list.md
│   ├── 03_dc132_sc132gs_lubancat_analysis.md
│   ├── 04_connector_anatomy_widget.html
│   └── 05_sc233hgs_rk3588s_dual_board_and_lens_manual.md
└── rk_official_ref/            # 官方/开源真实驱动、初始化序列、IQ 文件与双板设备树源码
    ├── camemake_sc233hgs_regs.inc
    ├── camemake_sc233hgs_sc233hgs.c
    ├── lubancat4_cam0_sc233hgs_overlay.dts
    ├── radxa_rock5c_sc233hgs_overlay.dts
    ├── rk3588_sc233hgs_fastlivo_patches.h
    ├── ar0234_radxa_linux-6.1-stan-rkr4.1.c
    ├── ar0234_default_default.json
    ├── lubancat4_v1.dts / lubancat4.dts / lubancat4_csi.dtsi
    └── sc132gs_rk6.1.c / lubancat_sc132gs_5.10.c
```
