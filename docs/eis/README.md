# PrOₓ 对称电极的五组阻抗谱

[交互图](https://sss-sks.github.io/SSS-SKS/eis/) · [原始记录与下载](https://mostwiedzy.pl/en/open-research-data/eis-measurements-at-different-po2-for-prox-oxygen-electrode-symmetrical-measurements,807011726826336-0) · [复算脚本](../../tools/build_eis.py)

数据由 Bartłomiej Lemieszek（2025，Gdańsk University of Technology）发布，DOI [10.34808/a7qc-sx44](https://doi.org/10.34808/a7qc-sx44)，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 署名使用。下表为截频与重新拟合结果。取 450 °C、25 mV 的五条对称电极谱，沿用 Explanation.txt 所述面积归一化数值。以文件频率列为准，保留 ≤ 50 kHz 的点，未补点。阻抗保留虚部符号，Nyquist 图绘制 −Z″。

| 氧浓度 | 原始点数 | 保留点数 | Lin-KK RMS / % | 1 RQ / % | 2 RQ / % | 3 RQ / % |
|---:|---:|---:|---:|---:|---:|---:|
| 1% | 56 | 45 | 0.0236 | 2.615 | 0.367 | 0.237 |
| 3% | 54 | 42 | 0.0196 | 3.225 | 0.521 | 0.229 |
| 5% | 53 | 42 | 0.0231 | 3.498 | 0.665 | 0.323 |
| 10% | 53 | 42 | 0.0215 | 3.843 | 0.880 | 0.360 |
| 21% | 55 | 43 | 0.0211 | 3.781 | 0.992 | 0.396 |

Lin-KK 按各点 |Z| 归一化，电路按全谱实部跨度归一化。两种百分数不能直接比较。电路残差为同谱拟合，未评估外推。

## 复算

使用 Python、NumPy、SciPy 和 [Electrochemistry-Toolkit 固定提交](https://github.com/SSS-SKS/Electrochemistry-Toolkit/tree/3d81875d15b35ba9e5713d2bf65c3ce4a8c5820c)。在本仓库根目录运行，第二个参数指向该工具库的本地目录。

```sh
python tools/build_eis.py PrOx.zip ../Electrochemistry-Toolkit
```

读取器校验公开原始包的 SHA-256。输出仅含选定谱列、条件、拟合值、分布和诊断量。每个模型以串联 R、L 和 1–3 个并联 R-CPE 支路拟合，采用 1% 实部跨度的噪声假设。曲线为最大后验解，局部高斯抽样 1000 次，种子 42。每次按时间排序，P1 为快支路，序号不指定跨工况机理。

DRT 来自同一电路的解析分布。三维图按氧浓度分档，每条线对应 601 个时间点的总分布逐点中位数。二维图的区间为逐点 2.5%–97.5% 分位数。各支路的中位数之和不必等于总分布中位数。全域积分 ∫γ d ln τ = R，表中给出 R 的中位数。脚本在各支路代表参数下做数值积分校验。有限显示窗口内的面积不能代替全域面积。

CSV 下载保留 Ω cm²、秒和 Hz，分峰导出为逐点中位数。原谱与拟合的虚部均未反号。
