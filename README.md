# RK3588S（鲁班猫 4 V1 / 瑞莎 ROCK 5C）× 思特威 SC233HGS × FAST-LIVO 全栈开发门户

面向**旋转激光雷达（Rotating LiDAR）运行 FAST-LIVO / FAST-LIVO2** 场景的纯净视觉全栈实战门户：剥离多余外部 `BMI270` IMU，基于 **8GB/16GB `RK3588S` 双主板（野火鲁班猫 4 V1 & 瑞莎 ROCK 5C/5B）** 与国产背照式全局快门主力 **`SmartSens SC233HGS`**，覆盖 CMOS 底层百科、物理接口扫盲、内核 V4L2 驱动移植、`ISP30` 三级破局与微秒级硬件外触发同步。

## 🌐 本地 / 在线交互门户预览

* **本地直接打开**：双击根目录下的 [`index.html`](./index.html) 即可在 Edge / Chrome 中离线浏览全部 10 大交互模块（若刚更新，浏览器按 `Ctrl + F5` 强制刷新即可看到最新界面）。
* **GitHub Pages 在线浏览**：在仓库 `Settings -> Pages -> Branch` 中选择 `main / (root)` 保存即可在线访问。

### 全站十大统一模块（已全面切换为双主板 × SC233HGS 架构）
1. **01 全局定型**：RK3588S 双主板（鲁班猫 4 V1 vs 瑞莎 ROCK 5C）对比、放弃 2GB 小板与外部 `BMI270` 原因、`SC233HGS` 三种模组形态体检
2. **02 零基础管道课**：7 节点交互式数据流探索器（鱼眼光学、`I2C 0x30/0xCB61`、MIPI D-PHY、`rkcif`、`RKISP v3.0`、`rkaiq`、V4L2/RGA）与三级能力边界
3. **03 CMOS 深度百科**：结合《SC233HGS 数据手册 V0.2》与生活化比喻精讲 BSI 背照式、16mm 靶面法则、`SBGGR10`、CRA `15°`、折线 HDR 禁忌、`Group Hold`、手册 5 处勘误及交互式帧率/拖影计算器
4. **04 接口扫盲与双板接线**：`BTB / FPC / 极细同轴` 比例图解、`SC233HGS` 4 捆核心电线交互高亮、**瑞莎 `ROCK 5C + AC020` 免画板直插方案**与**鲁班猫 4 V1 (`CAM0`) 转接设计表**
5. **05 内核驱动与 DTS 实战**：开源真机初始化表 `camemake_sc233hgs_regs.inc`、`0x2100` 开流防坑、`1200×1200` 偶对齐方形裁剪与鲁班猫/瑞莎双板完整 `.dts`
6. **06 ISP30 调优破局**：黑白版（`-MS`）免调色直通、彩色版（`-CS`）`ISP30` JSON 获取与应急改制、FAST-LIVO2 必改 4 处减法参数
7. **07 雷达硬同步与 ROS**：`FSYNC (D3)` 1.8V 分压触发 + `LED STROBE (A7)` 真实曝光中点捕获、板端排错命令集与 RGA 硬件零拷贝 C++ 节点骨架
8. **08 交互式光学实验室**：实时 Canvas 模拟 `SC233HGS` 靶面、等距鱼眼（`f=1.50mm`）与视元原装等立体角鱼眼（`f=1.84mm`），自动生成 `0x3208~0x3213` 裁剪寄存器代码
9. **09 镜头手册与淘宝名录**：本地归档 PDF 手册一键直达、`1/2.6"` 鱼眼镜头完整光学规格书、淘宝 6 大模组渠道筛选库、源头 M12 镜头店与一键复制旺旺询盘话术
10. **10 作战路线图**：双主板 × `SC233HGS` 五阶段 15 节点浏览器持久化打卡看板

---

## 📂 仓库目录结构

```text
├── index.html                  # 交互式全栈技术门户主入口（双击即用）
├── css/style.css               # 响应式深浅双主题样式系统
├── js/                         # 十大模块内容库、CMOS 时序计算器与 Canvas 光学仿真引擎
├── docs/                       # Markdown 专题深度报告与芯片/模组 PDF 手册归档
│   ├── datasheets/
│   │   ├── SmartSens_SC233HGS_Datasheet_V0.2_CN.pdf
│   │   ├── ShiYuan_RK3576_EGO_QuadCam_Brief.pdf
│   │   └── DC-AR0234-65MM-2950V1_Drawing_Pinout.pdf
│   └── 05_sc233hgs_rk3588s_dual_board_and_lens_manual.md
└── rk_official_ref/            # 开源/官方真实驱动、真机初始化表与双板设备树源码
    ├── camemake_sc233hgs_regs.inc
    ├── camemake_sc233hgs_sc233hgs.c
    ├── lubancat4_cam0_sc233hgs_overlay.dts
    ├── radxa_rock5c_sc233hgs_overlay.dts
    └── rk3588_sc233hgs_fastlivo_patches.h
```
