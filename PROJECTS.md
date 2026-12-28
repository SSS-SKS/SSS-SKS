# 萨克斯 · 项目与方法

[返回个人主页](https://github.com/SSS-SKS) · [在线作品集与交互演示](https://sss-sks.github.io/SSS-SKS/)

## 可以直接复算的工具

- [电化学阻抗与动力学](https://github.com/SSS-SKS/Electrochemistry-Toolkit)　[交互分峰](https://sss-sks.github.io/SSS-SKS/eis/) · [本地 Streamlit 分析](https://github.com/SSS-SKS/Electrochemistry-Toolkit/blob/main/JOINT.md) · [两组公开实验的跨温度预测](https://github.com/SSS-SKS/Electrochemistry-Toolkit/blob/main/ARC.md)
- [COMSOL Java 自动化](https://github.com/SSS-SKS/COMSOL-Engineering-Examples)　给定余弦解析解，构造源项。比较两种空间频率在三档网格上的相对误差。[查看建模代码](https://github.com/SSS-SKS/COMSOL-Engineering-Examples/blob/main/DiffusionSweep.java)
- [动力电池回收计算](https://github.com/SSS-SKS/-/tree/main/tools)　按照同一目标元素的质量逐级计算，比较收集、分流和工序回收的影响。[批量输入模板](https://github.com/SSS-SKS/-/blob/main/tools/scenarios.csv)

## 电池器件｜导电网络如何影响整电池输出？

我用碳纳米管搭建导电网络，分别制备复合材料、物理混合样品和经相同工艺处理的碳管对照样品。将材料制成空气电极后，我结合放电极化曲线、功率曲线和循环测试，比较不同电极的输出与稳定性。

## 船载光储｜连续阴天时，增加储能有多大帮助？

船顶可用面积限制光伏装机。我用 Python 将逐时发电量与负荷对齐，回看每次缺电前的荷电状态。如果电池长期充不满，单纯增加容量能带来的改善就很有限。

选定光储方案后，我用 COMSOL 建立电池箱稳态传热模型，比较不同通风和降额方案下的热点位置与温升。

## 复合材料壳｜封头和筒身哪里更容易先出现损伤？

我用 COMSOL 建立双半球封头容器，对八层 T700S / 环氧材料分别计算 Hashin 指标。15 MPa 下，最高值出现在第一层的封头肩部。网格从 4,560 个单元加密到 11,772 个后，峰值从 0.314 降至 0.301。这里比较的是理想铺层的损伤起始指标，实际承压能力还需要材料与整罐试验验证。

[逐层对照](https://sss-sks.github.io/SSS-SKS/vessel/) · [建模方法与复核数据](https://github.com/SSS-SKS/SSS-SKS/blob/main/docs/vessel/README.md)

## 船舶动力｜燃料电池的尾气和余热如何利用？

我负责氨燃料船舶联合动力系统的总体方案和 Aspen Plus 流程建模。团队将固体氧化物燃料电池与燃气轮机联合运行，回收尾气余热，并把船端制氢、制淡环节纳入系统能量平衡。

<a id="dft"></a>

## DFT 计算｜如何比较不同氧化物的电子结构？

我以费米能级为共同参照，对钴和氧的投影态密度进行积分，改变积分能窗后检查样品排序。比较计算结果与电化学数据时，我先核对样品、参照态和测试条件，再讨论可能的联系。

我还用同一条迁移路径的初态、过渡态和终态能量复算正反向势垒，核对两者之差是否等于终态与初态的能量差。

<a id="craters"></a>

## 机器学习｜从月面影像到撞击坑统计

我用 YOLO 检测候选撞击坑，检查相邻检测框和成簇分布的次生坑。统计时按直径分组，用 Craterstats 拟合地表年龄，再比较计数区域、筛选规则和拟合区间对定年结果的影响。

## 行星建模｜火星内部如何冷却？

我用轴对称瞬态热传导模型追踪火星内部的温度变化，比较地表和核幔边界的热流。交互剖面展示不同深度的温度分布，热流曲线则记录内部热量随时间向外传递的过程。
