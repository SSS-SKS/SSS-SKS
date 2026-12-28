<img src="https://raw.githubusercontent.com/SSS-SKS/SSS-SKS/main/assets/header.svg" width="100%" alt="萨克斯 · 电池器件与计算建模" />

我研究电池器件与船舶能源系统，写 Python 分析电化学实验，也用 COMSOL 做多物理场建模。我喜欢把研究中的一个具体问题做成可以动手复算的小工具。

[**个人作品集**](https://sss-sks.github.io/SSS-SKS/)　·　[项目与方法](https://github.com/SSS-SKS/SSS-SKS/blob/main/PROJECTS.md)　·　[三维压力容器图集](https://sss-sks.github.io/SSS-SKS/vessel/)　·　[火星内部热演化](https://sss-sks.github.io/mars-thermal-site/)

## 电化学阻抗与 DRT 分峰

[**打开交互演示 ↗**](https://sss-sks.github.io/SSS-SKS/eis/)　·　[在本机分析自己的谱](https://github.com/SSS-SKS/Electrochemistry-Toolkit/blob/main/JOINT.md)　·　[查看 Python 源码](https://github.com/SSS-SKS/Electrochemistry-Toolkit)

[![PrOx 氧电极实测阻抗与弛豫时间分布，点击切换支路数](https://raw.githubusercontent.com/SSS-SKS/SSS-SKS/main/assets/arc-demo.png)](https://sss-sks.github.io/SSS-SKS/eis/)

450 °C 下，五种氧浓度共保留 214 个频点。以 5% O₂ 为例，增加第三条 RQ 支路后，同谱拟合的归一化复残差 RMS 从 0.665% 降至 0.323%，但最快支路只有 49.7% 的抽样落在测量频带内。[查看数据和复算方法](docs/eis/README.md)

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
