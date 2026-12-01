# 超小尺寸 RK3588S 核心板+扩展底板 × 思特威 SC233HGS × FAST-LIVO2 全栈实战门户

- 🌐 **在线公网主门户（10 大模块手把手保姆教程）**：https://rk3588-sc233hgs-fastlivo-portal.netlify.app/
- 📊 **双芯片与 15 款模组选型归档专页（SC233HGS vs AR0234CS）**：https://rk3588-sc233hgs-fastlivo-portal.netlify.app/compare.html

## 核心定型与仓库内容

1. **最终锁定全局快门相机**：**思特威 `SmartSens SC233HGS`**（主力现货：**德创信 `DECXIN-3535V1`**，`25×24mm`，底部树莓派 5 标准 `22Pin-4L` + 顶部独立 `4Pin 1.25mm` 同步座 `TRG/VSYNC/STRB/GND`）。
2. **尽可能小的超紧凑 `核心板 + 扩展底板` 三大落地方案**：
   - **方案 A（现货成品最小三明治 · `56 × 41 × 18 mm`）**：`Radxa CM5 (55×40mm, RK3588S2)` + `微雪 CM4-NANO-B (56×41mm)`（原生千兆网口 + 22Pin 4-Lane CSI 直插德创信模组）。
   - **方案 B（原厂同门最小底板 + NVMe 录包 · `90 × 66 mm`）**：`OrangePi CM5 (55×40mm, RK3588S)` + `香橙派官方微底板 (90×66mm)`（千兆+双 2.5G 网口 + 4×CSI + M.2 NVMe）。
   - **方案 C（物理极限零外扩刀片底板 · `46 × 51 × 9 mm` / `55 × 42 × 10 mm`）**：`ArmSoM-LM7 (45×50×4.5mm LGA)` / `Radxa CM5` / `野火 LubanCat-4/5-BTB` + 嘉立创 6 层自绘无立式 RJ45 超薄底板。
3. **关键随库即用资产（`rk_official_ref/` & `docs/`）**：
   - `rk_official_ref/sc233hgs_default_default.json`：专为 RK3588/RK3588S `ISP30` 修正好的 `SC233HGS` 755KB 调优文件（正比例线性 `GainRange`、`BLC=256`、`≤3ms` 短曝光锁、关闭 `TNR/LSC/ADRC`）。
   - `rk_official_ref/rk3588s_som_sc233hgs_overlay.dts`：适配任意 RK3588S/RK3588 核心板+底板的通用设备树插件（仅需填写 3 行原理图参数）。
   - `rk_official_ref/camemake_sc233hgs_regs.inc` & `rk3588_sc233hgs_fastlivo_patches.h`：200 行真机初始化表、`1200×1200` 居中偶对齐裁剪及 `TRG/STRB` 外触发补丁。
   - `docs/datasheets/`：《SC233HGS 数据手册 V1.4 / V0.2 中文版》、《野火鲁班猫 5-BTB 核心板硬件规格书 V1.1.2 (64页)》、《合众恒跃 20Pin 同轴规格书》及多款模组 CAD 图纸。
