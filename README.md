<img src="https://raw.githubusercontent.com/SSS-SKS/SSS-SKS/main/assets/header.svg" width="100%" alt="萨克斯 · 电池器件与计算建模" />

## 萨克斯 · SSS-SKS

我研究电池器件与船舶能源系统，也写代码复核实验分析和有限元计算。这里可以用合成曲线检验拟合程序，用解析解检查网格误差，或在浏览器里调整电池回收情景。

[**个人作品集**](https://sss-sks.github.io/SSS-SKS/)　·　[项目与方法](https://github.com/SSS-SKS/SSS-SKS/blob/main/PROJECTS.md)　·　[三维压力容器图集](https://sss-sks.github.io/SSS-SKS/vessel/)　·　[火星内部热演化](https://sss-sks.github.io/mars-thermal-site/)

### 开源工具

| 工具 | 可以做什么 | 从这里开始 |
| --- | --- | --- |
| [**Electrochemistry Toolkit**](https://github.com/SSS-SKS/Electrochemistry-Toolkit) | 指定 Tafel 拟合区间，估计单弧阻抗模型的电阻和电容 | [生成合成曲线](https://github.com/SSS-SKS/Electrochemistry-Toolkit/blob/main/synthetic.py) |
| [**COMSOL Engineering Examples**](https://github.com/SSS-SKS/COMSOL-Engineering-Examples) | 用 Java 批量建模、求解和导图，用 Python 核对收敛阶次 | [六组参考结果](https://github.com/SSS-SKS/COMSOL-Engineering-Examples/blob/main/reference.csv) |
| [**动力电池回收**](https://github.com/SSS-SKS/-/tree/main/tools) | 反推目标元素所需的收集率，批量比较企业排放情景 | [在线复算](https://sss-sks.github.io/-/) |

三个项目的 Python 示例都只用标准库。COMSOL 仓库提供可直接核对的误差表，重新求解需要本地 COMSOL 环境。

### 从问题看项目

**怎样判断复合材料容器哪里更容易发生损伤？**<br>
在三维壳模型里分别查看八个铺层的 Hashin 指标，比较封头肩部与筒身，再检查网格加密对峰值的影响。[逐层对照](https://sss-sks.github.io/SSS-SKS/vessel/) · [建模假设](https://github.com/SSS-SKS/SSS-SKS/blob/main/docs/vessel/README.md)

**连续阴天时，增加船载储能有多大帮助？**<br>
我把逐时光伏发电量和负荷对齐，回看缺电前的荷电状态，再用热仿真检查电池箱热点。[船载光储与热分析](https://github.com/SSS-SKS/SSS-SKS/blob/main/PROJECTS.md)

**从图像里可以提取哪些信息？**<br>
我用图像分类区分极光形态，也通过月面撞击坑的直径分布研究地表年龄。浏览器里还可以直接体验两个识别演示。[极光九分类](https://sss-sks.github.io/SSS-SKS/#aurora) · [手写数字](https://sss-sks.github.io/SSS-SKS/#digits) · [手势计数](https://sss-sks.github.io/SSS-SKS/#gestures)

### 研究方向

电池电极与界面　·　船舶联合动力　·　SOFC 多物理场仿真　·　DFT 计算　·　行星热演化

欢迎在对应仓库提交问题。复现问题时请使用合成数据，并附上输入格式、运行命令和预期结果。
