# RK3588S × 全局快门 MIPI 相机 × FAST-LIVO 嵌入式全栈开发与选型门户

面向**旋转激光雷达（Rotating LiDAR）运行 FAST-LIVO / FAST-LIVO2** 场景的嵌入式视觉硬件选型、物理接口扫盲、内核 V4L2/Media Controller 驱动移植、RKISP v3.0 (`rkaiq`) 减法调优与亚毫秒级硬件外触发同步实战指南。

## 🌐 在线 / 本地交互式网页预览

* **本地直接打开**：克隆本仓库后，直接用浏览器（Edge / Chrome）双击打开根目录下的 [`index.html`](./index.html)（纯离线零依赖架构，无需启动任何服务器）。
* **GitHub Pages 在线浏览**：在仓库 `Settings -> Pages -> Branch` 中选择 `main / (root)` 保存，即可生成永久在线交互门户。

### 网页内置九大交互模块
1. **01 全局定型**：RK3588S vs RK3568 铁律、野火鲁班猫 4 V1 (`v1r1`) 与德创信 `AR0234` 图纸体检
2. **02 零基础课堂**：7 节点交互式数据流探索器（全局快门、I2C、MIPI D-PHY、VICAP、RKISP、RKAIQ、V4L2/RGA）与工程能力边界
3. **03 IQ 文件解剖**：641KB `ar0234_default_default.json` 源码精读与 FAST-LIVO 必改 4 处参数（锁 ≤4ms 曝光、关 LSC、关 TNR、降锐化）
4. **04 硬件与驱动**：30Pin 逐脚映射筛选器、`12MHz` 晶振源码级避坑、`1200×1200` 偶对齐方形裁剪驱动补丁与完整 `.dts` Overlay
5. **05 硬同步与 ROS**：STM32 `TRG` 脉冲触发 + `STRB` 曝光中点捕获架构、板端调试命令集与 RGA 硬件零拷贝 C++ 节点骨架
6. **06 光学实验室**：实时 Canvas 传感器靶面 + 鱼眼成像圈暗角检测 + 方形 ROI 视场角与寄存器十六进制代码生成器
7. **07 相机选型库**：淘宝 / 1688 共 13 款全局快门 MIPI 相机（彩色/黑白/内置ISP）筛选对比库与 M12 鱼眼镜头采购话术
8. **08 作战路线图**：带浏览器本地进度保存的两周 15 节点开发看板
9. **09 接口扫盲与免画板方案**：`BTB` vs `15P/22P/31P FPC` 比例图解、原理图 4 捆信号线交互高亮与 **瑞莎 `ROCK 5C/5B + AC020` 免画板免编内核直连方案**

---

## 📂 仓库目录结构

```text
├── index.html                  # 交互式全栈技术手册主入口（双击即用）
├── css/style.css               # 响应式深浅双主题样式系统
├── js/                         # 九大模块内容库与 Canvas 光学仿真引擎
├── docs/                       # Markdown 专题深度报告归档
│   ├── 01_rk_mipi_isp_fastlivo_guide.md
│   ├── 02_camera_models_shopping_list.md
│   ├── 03_dc132_sc132gs_lubancat_analysis.md
│   └── 04_connector_anatomy_widget.html
└── rk_official_ref/            # 官方真实驱动、IQ 标定文件与设备树参考源码
    ├── ar0234_radxa_linux-6.1-stan-rkr4.1.c
    ├── ar0234_default_default.json
    ├── lubancat4_v1.dts
    ├── lubancat4.dts
    ├── lubancat4_csi.dtsi
    ├── rk3588-lubancat-cam.dtsi
    ├── lubancat4_cam0_gc2053_overlay.dts
    ├── lubancat4_cam1_gc2053_overlay.dts
    ├── lubancat_sc132gs_5.10.c
    └── sc132gs_rk6.1.c
```
