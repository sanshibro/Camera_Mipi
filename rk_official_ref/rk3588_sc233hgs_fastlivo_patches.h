/* SPDX-License-Identifier: GPL-2.0 */
/*
 * RK3588S + SmartSens SC233HGS Key Register & RKISP Integration Reference
 * Based on SmartSens SC233HGS Datasheet V0.2 & Camemake Open-Source Init Sequence
 * Designed for Rotating LiDAR + FAST-LIVO / FAST-LIVO2 Hardware Synchronization
 */

#ifndef _RK3588_SC233HGS_FASTLIVO_PATCHES_H_
#define _RK3588_SC233HGS_FASTLIVO_PATCHES_H_

/* =========================================================================
 * 1. Core Register Map (16-bit Reg Addr, 8-bit Value, 7-bit I2C = 0x30/0x32)
 * ========================================================================= */
#define SC233HGS_REG_CHIP_ID_H      0x3107  /* Default: 0xCB */
#define SC233HGS_REG_CHIP_ID_L      0x3108  /* Default: 0x61 -> Chip ID = 0xCB61 */

#define SC233HGS_REG_SLEEP_MODE     0x2100  /* Bit[0]: 0 = Sleep/Standby, 1 = Wake/Stream (NOTE: NOT 0x0100!) */
#define SC233HGS_REG_SOFT_RESET     0x2103  /* Bit[0]: 1 = Soft reset (150ns) */

#define SC233HGS_REG_MIPI_LANES     0x3018  /* Bit[7:5]: 3'h1->2Lane (0x3A), 3'h3->4Lane (0x7A) */
#define SC233HGS_REG_MIPI_BITMODE   0x3031  /* Bit[4:0]: 0x08=RAW8, 0x0A=RAW10 (default), 0x0C=RAW12 */

/* Window / ROI Control (Total Active Array = 1928H x 1208V, 4px border on each side) */
#define SC233HGS_REG_WIN_WIDTH_H    0x3208  /* Default 1920 = 0x0780 */
#define SC233HGS_REG_WIN_WIDTH_L    0x3209
#define SC233HGS_REG_WIN_HEIGHT_H   0x320a  /* Default 1200 = 0x04B0 */
#define SC233HGS_REG_WIN_HEIGHT_L   0x320b
#define SC233HGS_REG_HTS_H          0x320c  /* Line length HTS, e.g. 0x0465 = 1125 */
#define SC233HGS_REG_HTS_L          0x320d
#define SC233HGS_REG_VTS_H          0x320e  /* Frame length VTS, e.g. 0x0640(120fps) / 0x0C80(60fps) */
#define SC233HGS_REG_VTS_L          0x320f
#define SC233HGS_REG_COL_START_H    0x3210  /* Default 0x0008 */
#define SC233HGS_REG_COL_START_L    0x3211
#define SC233HGS_REG_ROW_START_H    0x3212  /* Default 0x0008 */
#define SC233HGS_REG_ROW_START_L    0x3213
#define SC233HGS_REG_MIRROR_FLIP    0x3221  /* Bit[2:1]=2'b11 Mirror, Bit[6:5]=2'b11 Flip */

/* Manual Exposure & Gain (Must set 0x3e03 = 0x0b so RKAIQ controls 3A instead of sensor internal AEC!) */
#define SC233HGS_REG_AEC_AGC_CTRL   0x3e03  /* 0x0b = Disable internal AEC/AGC, enable manual host control */
#define SC233HGS_REG_EXP_HH         0x3e00  /* EXP[19:16] in Bit[3:0] (1/16 line unit) */
#define SC233HGS_REG_EXP_H          0x3e01  /* EXP[15:8] */
#define SC233HGS_REG_EXP_L          0x3e02  /* EXP[7:4] in Bit[7:4] */
#define SC233HGS_REG_COARSE_GAIN    0x3e08  /* Coarse analog gain */
#define SC233HGS_REG_FINE_GAIN      0x3e09  /* Fine analog gain (0x40 = 1.0x, 0x80 = 2.0x) */

/* Group Hold (Atomic Exposure + Gain update without frame tear/flicker, Datasheet Section 2.6) */
#define SC233HGS_REG_GROUP_HOLD     0x3800  /* 0x00: start group 0 -> write regs -> 0x10: end -> 0x60: launch */

/* Hardware Trigger & LED Strobe Sync (Datasheet Sections 2.1, 2.2, 2.3) */
#define SC233HGS_REG_PAD_OEN        0x300a  /* Bit[6]: EFSYNC OEN (0=Input), Bit[2]: FSYNC OEN (0=Input) */
#define SC233HGS_REG_TRIG_ENABLE    0x3222  /* Bit[0]: 1 = External Trigger / Slave Mode, 0 = Master Free-run */
#define SC233HGS_REG_TRIG_PAD_SEL1  0x3224  /* Bit[4]: 1 = Select FSYNC (Pin D3), 0 = Check 0x3046[4] */
#define SC233HGS_REG_TRIG_PAD_SEL2  0x3046  /* Bit[4]: 0 = Select EFSYNC (Pin B5) when 0x3224[4]==0 */
#define SC233HGS_REG_LED_STROBE_EN  0x34f0  /* 0x00 = Enable LED STROBE output on Pin A7 during exposure */
#define SC233HGS_REG_LED_STROBE_PWM 0x3032  /* Bit[4]: 0 = Direct exposure active-high pulse */

/* =========================================================================
 * 2. Center 1200x1200 Square ROI Patch (Preserves SBGGR10 Bayer Phase!)
 *    Horizontal offset = (1920 - 1200) / 2 = 360 (even!) -> Col Start = 8 + 360 = 368 (0x0170)
 * ========================================================================= */
static const struct { unsigned short addr; unsigned char val; } sc233hgs_roi_1200x1200_patch[] = {
	{ 0x3208, 0x04 }, { 0x3209, 0xb0 }, /* Width  = 1200 */
	{ 0x320a, 0x04 }, { 0x320b, 0xb0 }, /* Height = 1200 */
	{ 0x3210, 0x01 }, { 0x3211, 0x70 }, /* Col Start = 368 (8 + 360, even-aligned for BGGR!) */
	{ 0x3212, 0x00 }, { 0x3213, 0x08 }, /* Row Start = 8 */
};

/* =========================================================================
 * 3. External LiDAR Hardware Trigger Enable Sequence (FSYNC on Pin D3 + Strobe on Pin A7)
 *    Rising edge (>= 4 EXTCLK cycles, ~200ns+) triggers synchronized global shutter exposure!
 * ========================================================================= */
static const struct { unsigned short addr; unsigned char val; } sc233hgs_lidar_fsync_patch[] = {
	{ 0x300a, 0x00 }, /* Set both FSYNC (Bit2=0) and EFSYNC (Bit6=0) pads as INPUT */
	{ 0x3224, 0x92 }, /* Bit[4]=1 -> Select FSYNC (D3) as external trigger input (change to 0x82 + 0x3046=0x00 for EFSYNC B5) */
	{ 0x34f0, 0x00 }, /* Enable LED STROBE (Pin A7) active-high output during pixel integration */
	{ 0x3032, 0x00 }, /* Disable PWM on STROBE so rising/falling edges strictly bracket exposure window */
	{ 0x3222, 0x01 }, /* Enable External Trigger / Slave Mode! Sensor waits for LiDAR rising edge */
};

/* =========================================================================
 * 4. Helper: Convert V4L2 Exposure (in lines) to SC233HGS 1/16-line Registers with Group Hold
 * ========================================================================= */
/*
 * Example inside v4l2_ctrl s_ctrl(V4L2_CID_EXPOSURE):
 *   u32 exp_16ths = ctrl->val << 4;
 *   sc233hgs_write(sensor, 0x3800, 0x00); // Group 0 start
 *   sc233hgs_write(sensor, 0x3e00, (exp_16ths >> 16) & 0x0f);
 *   sc233hgs_write(sensor, 0x3e01, (exp_16ths >> 8) & 0xff);
 *   sc233hgs_write(sensor, 0x3e02, exp_16ths & 0xf0);
 *   sc233hgs_write(sensor, 0x3800, 0x10); // Group 0 end
 *   sc233hgs_write(sensor, 0x3800, 0x60); // Launch atomically at next frame boundary
 */

#endif /* _RK3588_SC233HGS_FASTLIVO_PATCHES_H_ */
