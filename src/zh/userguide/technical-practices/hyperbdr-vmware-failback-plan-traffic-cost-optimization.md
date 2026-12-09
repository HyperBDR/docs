# HyperBDR VMware 平台回切实施方案及流量成本优化说明

## 方案一：全新虚拟机回切（全量数据同步）

### 实施步骤

**步骤一：创建回切目标虚拟机**

1. 登录 VMware 平台，创建一台新的虚拟机。

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-23.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-31.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-16.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-48.png)

2. 使用过渡主机 ISO 镜像引导虚拟机启动。

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-21.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-53.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-36.png)

3. 根据原主机的配置，为虚拟机创建并挂载系统盘和数据盘。

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-39.png)

4. 此时，系统盘和数据盘均为空盘，不包含原业务系统及业务数据。

登陆回切过渡主机

用户名密码：root/Acb@132\.Inst

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-9.png)

5. 重新修改网络配置文件

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-38.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-29.png)

6. 去掉后缀\.bak并重启网络

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-12.png)

7. 添加回切过渡主机镜像到HyperBDR平台

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-1.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-41.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-35.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-49.png)

**步骤二：安装回切 Agent 并执行数据同步**

1. 登录 HyperBDR 平台，进入回切管理界面，选择回切 Agent，复制对应的 Agent 安装命令或安装链接。

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-24.png)

2. 在新创建的 VMware 虚拟机中执行安装命令，完成回切 Agent 的安装。

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-56.png)

3. Agent 安装成功后，该虚拟机将自动注册到 HyperBDR 平台，可在主机列表中查看新注册的主机。

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-22.png)

4. 在 HyperBDR 平台中对该主机进行回切配置，建立回切任务并启动数据同步。

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-18.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-27.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-28.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-43.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-7.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-14.png)

5. 启动接管主机

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-2.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-45.png)

### 数据同步原理及流量成本

由于目标虚拟机使用的是全新的空白磁盘，不包含原有数据，因此本方案需要将源端需要回切的全部有效数据传输至 VMware 目标虚拟机。

在数据同步过程中，需要通过网络传输大量数据，整体传输量相对较大，因此：

- **网络传输量：** 需要传输全部有效数据。

- **同步效率：** 受数据总量、网络带宽及传输环境影响。

- **流量成本：** 如果回切链路涉及云平台出网流量计费，较大的数据传输量会产生较高的网络流量费用。

### 方案特点

本方案采用全新虚拟机和空白磁盘进行回切，实施过程相对简单，不依赖目标磁盘中已有的数据。

适用于没有可复用的原有磁盘，或者希望使用全新磁盘完成回切的场景。

---

## 方案二：复用原有虚拟机回切（差异数据同步）

### 实施步骤

**步骤一：准备原有虚拟机**

1. 下载回切过渡主机镜像ISO

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-44.png)

2. 上传镜像到VMware存储池内

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-46.png)

3. 登录 VMware 平台，选择之前已经停止业务的原有虚拟机。

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-10.png)

4. 保留该虚拟机原有的系统盘和数据盘，不删除、不格式化原有磁盘数据。

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-6.png)

5. 将过渡主机 ISO 镜像挂载到虚拟机的 CD\-ROM 设备。

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-47.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-42.png)

6. 修改虚拟机启动顺序，在 BIOS 启动过程中选择 CD\-ROM Drive，从 ISO 镜像启动。

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-54.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-5.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-33.png)

7. 虚拟机通过过渡主机 ISO 镜像启动后，原有系统盘和数据盘中的数据仍然保留。

8. 重新设置启动后的主机IP

开机后用户名密码登陆：root/Acb@132\.Int

9. 修改网络配置文件

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-34.png)

10. 根据自己的内网设置修改网络配置

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-52.png)

11. 修改文件名称去掉\.bak并重新取用配置文件

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-26.png)

12. 添加到回切通用网关

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-50.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-40.png)

**步骤二：安装回切 Agent 并执行数据同步**

1. 登录 HyperBDR 平台，进入回切管理界面，选择回切 Agent，复制对应的 Agent 安装命令或安装链接。

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-30.png)

2. 在通过 ISO 镜像启动的 VMware 虚拟机中执行安装命令，完成回切 Agent 的安装。

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-11.png)

3. Agent 安装成功后，该虚拟机将自动注册到 HyperBDR 平台，可在主机列表中查看新注册的主机。

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-32.png)

4. 在 HyperBDR 平台中对该主机进行回切配置，建立回切任务并启动数据同步。

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-19.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-13.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-15.png)

5. 修改源端同步设置，强制检查重复数据

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-8.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-55.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-37.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-25.png)

6. 重新对过渡主机进行开机设置

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-17.png)

7. 接管后，要重新设置主机为块设备启动

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-20.png)

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-3.png)

8. Boot设置内，将Hard Drive 设置第一项

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-51.png)

9. 保存设置后开机进入启动好的主机内

![图片](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-4.png)

### 数据同步原理及流量成本

本方案充分利用原有虚拟机磁盘中已经存在的数据，通过数据块比对的方式实现差异化同步，避免重复传输相同的数据。

具体工作原理如下：

1. **数据块识别：** 在数据同步过程中，系统根据对应的数据块编号，识别源端和目标端的对应数据块。

2. **Hash 值比对：** 分别计算源端和目标端对应数据块的 Hash 值，并进行比较。

3. **相同数据块跳过传输：** 如果两个数据块的 Hash 值相同，说明数据内容一致，该数据块无需通过网络重复传输。

4. **差异数据块传输：** 如果两个数据块的 Hash 值不同，说明数据内容存在差异，系统才会将对应的数据块通过网络传输至目标端。

通过上述机制，可以有效复用目标虚拟机磁盘中已有的数据，减少重复数据传输。

在原有磁盘数据与源端数据具有较高一致性的前提下，大部分数据块可以通过 Hash 校验直接跳过传输，仅需要传输发生变化的数据块。

因此：

- **网络传输量：** 主要传输源端与目标端之间存在差异的数据块，通常明显少于全量同步。

- **同步效率：** 需要额外进行数据块读取、Hash 计算和比对，整体同步时间不一定明显缩短，实际耗时取决于磁盘 I/O、数据块比对效率、网络带宽及差异数据量。

- **流量成本：** 由于网络传输的数据量大幅减少，可以有效降低云平台出网流量费用。

**补充说明：**

如果在 HyperBDR 回切任务的同步设置中开启数据压缩功能，系统还可以对需要传输的数据进行压缩，进一步减少实际网络传输量，从而降低出网流量成本。

### 方案特点

本方案通过复用原有虚拟机的系统盘和数据盘，利用数据块 Hash 比对机制，尽可能避免重复传输已有数据。

在源端和目标端数据一致性较高的情况下，可以显著减少网络传输量，降低回切过程中的出网流量成本。

适用于原有 VMware 虚拟机已经停止业务，且原有系统盘和数据盘仍然保留、数据完整的场景。

---

## 两种方案对比

| 对比维度 | 方案一：全新虚拟机回切 | 方案二：复用原有虚拟机回切 |
| --- | --- | --- |
| 磁盘复用 | 使用全新空白磁盘 | 复用原有系统盘和数据盘 |
| 数据同步方式 | 全量数据同步 | 差异数据同步（数据块 Hash 比对） |
| 网络传输量 | 大，需传输全部有效数据 | 小，仅传输差异数据块 |
| 流量成本 | 较高 | 较低 |
| 同步效率 | 主要受数据总量与网络带宽影响 | 需额外进行 Hash 计算，耗时取决于磁盘 I/O、比对效率与差异数据量 |
| 实施复杂度 | 相对简单 | 相对复杂 |
| 适用场景 | 原有磁盘不可用，或希望使用全新磁盘回切 | 原有磁盘数据完整、数据一致性较高 |

## 方案建议

综合实施复杂度、数据同步效率和网络流量成本，建议根据实际环境选择合适的回切方案：

**优先推荐方案二：复用原有虚拟机回切。**

在原有 VMware 虚拟机磁盘数据完整、可正常读取，且源端与目标端数据具有较高一致性的情况下，建议优先采用方案二。

该方案可以充分利用原有磁盘中的有效数据，通过 Hash 比对跳过相同数据块，显著减少网络传输量，降低回切过程中的出网流量成本。

同时，建议在回切任务的同步设置中开启数据压缩功能，进一步优化网络传输量。

**以下情况建议采用方案一：**

- 原有 VMware 虚拟机已经删除，无法复用原有磁盘。

- 原有系统盘或数据盘已损坏，无法正常读取。

- 无法保证原有磁盘数据的完整性或一致性。

- 用户希望通过全新磁盘完成回切，避免复用历史磁盘数据。

**最终建议：**

如果用户的主要诉求是降低回切过程中的网络流量成本，且原有 VMware 虚拟机磁盘能够保留并正常使用，建议优先选择方案二。该方案在保证数据同步正确性的前提下，可以减少重复数据传输，降低出网流量费用。



