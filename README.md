<img src="https://raw.githubusercontent.com/SSS-SKS/SSS-SKS/main/assets/header.svg" width="100%" alt="萨克斯 · 电池器件与计算建模" />

我是萨克斯，主修新能源科学与工程，主要研究**电池器件与船舶能源系统**。做实验和建模时，我喜欢从结果里找矛盾。比如，阻抗谱拟合得更好，新增的那条支路就一定能从现有数据中分辨出来吗？

**电池与电化学**　我关注可充锌空气电池在反复充放电中为什么会衰减。更换空气正极后，我也会取出循环后的锌负极，重新组装对称电池，比较锌沉积与剥离时的电压变化。我用 Python 处理充放电曲线和阻抗谱，也用密度泛函理论（DFT）比较钴 3d 和氧 2p 轨道的投影态密度，检查改变积分能窗后，材料之间的差异是否依然成立。

**船舶动力与工程仿真**　我负责过氨燃料船舶联合动力系统的总体方案与 Aspen Plus 流程建模，沿着尾气流向，核算固体氧化物燃料电池（SOFC）与燃气轮机联合发电后还有多少余热可供船上使用。在船载光储项目中，我先用逐时负荷比较扩充电池容量能减少多少外部补能，再用 COMSOL 检查电池箱内哪些位置容易积热。

**科学计算与图像识别**　在香港大学交流期间，我参与了行星科学与人工智能课题，负责建模和小组汇报。我用图像识别统计月面撞击坑。从 YOLO 给出的检测框到地表年龄估计，中间还要处理重复计数、遮蔽区域和小坑漏检。我也用热传导模型研究火星内部演化，追踪不同深度的温度和热流随时间的变化。

我把这些项目中适合公开复算的部分整理成代码、交互图和[计算说明书与项目详解](https://sss-sks.github.io/SSS-SKS/#science)。下方的阻抗实验室就可以用来检验开头的问题。切换支路数，看看拟合残差减小的同时，新增支路的特征频率是否仍在仪器的测量范围内。

[**个人作品集**](https://sss-sks.github.io/SSS-SKS/)　·　[专题导航](https://sss-sks.github.io/SSS-SKS/#atlas)　·　[项目与方法](https://github.com/SSS-SKS/SSS-SKS/blob/main/PROJECTS.md)　·　[三维压力容器图集](https://sss-sks.github.io/SSS-SKS/vessel/)　·　[火星内部热演化](https://sss-sks.github.io/mars-thermal-site/)

## 电化学阻抗与 DRT 分峰

[**打开交互演示 ↗**](https://sss-sks.github.io/SSS-SKS/eis/)　·　[在本机分析自己的谱](https://github.com/SSS-SKS/Electrochemistry-Toolkit/blob/main/JOINT.md)　·　[查看 Python 源码](https://github.com/SSS-SKS/Electrochemistry-Toolkit)

[![PrOₓ 氧电极的 Nyquist 图与五档氧浓度下的 DRT 等高线图，点击查看交互谱图](https://raw.githubusercontent.com/SSS-SKS/SSS-SKS/main/assets/arc-demo.png)](https://sss-sks.github.io/SSS-SKS/eis/)

450 °C 下，左图对照 5% O₂ 时的实测阻抗与双 RQ 拟合。右图汇总五档氧浓度的 DRT，白点标出各档拟合分布的主峰。氧浓度从 1% 升至 21% 时，主峰对应的弛豫时间从约 65.5 ms 缩短到 12.7 ms。

<sub>颜色表示双 RQ 模型总分布的逐点中位数，色标采用平方根刻度。氧浓度与时间轴均为对数刻度，档位之间为线性插值，仅用于显示。[绘图脚本](tools/plot_eis.py)</sub>

以 5% O₂ 为例，增加第三条 RQ 支路后，同谱拟合的归一化复残差 RMS 从 0.665% 降至 0.323%，但最快支路只有 49.7% 的抽样落在测量频带内。[查看数据和复算方法](docs/eis/README.md)

<sub>公开实验来自 [B. Lemieszek](https://doi.org/10.34808/a7qc-sx44)。图为重新拟合结果，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 分享。</sub>

## 开源项目

| 项目 | 验证内容 | 入口 |
| --- | --- | --- |
| [**Electrochemistry Toolkit**](https://github.com/SSS-SKS/Electrochemistry-Toolkit) | 整档温度留出与极化弧预测 | [55 条公开谱验证](https://github.com/SSS-SKS/Electrochemistry-Toolkit/blob/main/ARC.md) |
| [**COMSOL Engineering Examples**](https://github.com/SSS-SKS/COMSOL-Engineering-Examples) | 网格收敛与解析解误差对照 | [六组参考结果](https://github.com/SSS-SKS/COMSOL-Engineering-Examples/blob/main/reference.csv) |
| [**动力电池回收**](https://github.com/SSS-SKS/-/tree/main/tools) | 按目标元素回收量反推收集率 | [在线复算](https://sss-sks.github.io/-/) |

## 更多实验与模型

- **船舶能源**　[光伏发电、储能容量与电池箱散热](https://github.com/SSS-SKS/SSS-SKS/blob/main/PROJECTS.md)
- **复合材料**　[逐层对照三维压力容器的 Hashin 指标](https://sss-sks.github.io/SSS-SKS/vessel/) · [建模假设](https://github.com/SSS-SKS/SSS-SKS/blob/main/docs/vessel/README.md)
- **计算材料**　[DFT 电子结构与迁移势垒](https://github.com/SSS-SKS/SSS-SKS/blob/main/PROJECTS.md#dft)
- **行星科学**　[月面撞击坑统计](https://github.com/SSS-SKS/SSS-SKS/blob/main/PROJECTS.md#craters) · [火星内部温度剖面](https://sss-sks.github.io/mars-thermal-site/)
- **图像识别**　[极光九分类](https://sss-sks.github.io/SSS-SKS/#aurora) · [手写数字](https://sss-sks.github.io/SSS-SKS/#digits) · [手势计数](https://sss-sks.github.io/SSS-SKS/#gestures)

欢迎在对应仓库提交问题。请用公开或合成数据说明输入格式、运行命令和预期结果。
