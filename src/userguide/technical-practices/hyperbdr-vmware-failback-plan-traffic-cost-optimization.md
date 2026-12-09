# HyperBDR VMware Platform Failback Implementation Plan and Traffic Cost Optimization Guide

## Plan 1: Failback to a New Virtual Machine (Full Data Sync)

### Implementation Steps

**Step 1: Create the failback target virtual machine**

1. Log in to the VMware platform and create a new virtual machine.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-23.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-31.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-16.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-48.png)

2. Use the transition host ISO image to boot the virtual machine.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-21.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-53.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-36.png)

3. Create and attach the system disk and data disks for the virtual machine according to the configuration of the original host.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-39.png)

4. At this point, the system disk and data disks are all empty and do not contain the original business system or business data.

Log in to the failback transition host.

Username/password: root/Acb@132\.Inst

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-9.png)

5. Modify the network configuration file again.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-38.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-29.png)

6. Remove the \.bak suffix and restart the network.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-12.png)

7. Add the failback transition host image to the HyperBDR platform.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-1.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-41.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-35.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-49.png)

**Step 2: Install the failback Agent and perform data sync**

1. Log in to the HyperBDR platform, go to the failback management page, select the failback Agent, and copy the corresponding Agent installation command or installation link.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-24.png)

2. Run the installation command in the newly created VMware virtual machine to complete the installation of the failback Agent.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-56.png)

3. After the Agent is installed successfully, the virtual machine will automatically register with the HyperBDR platform, and the newly registered host can be viewed in the host list.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-22.png)

4. Configure the failback for this host in the HyperBDR platform, create a failback task, and start data sync.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-18.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-27.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-28.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-43.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-7.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-14.png)

5. Start the takeover host.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-2.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-45.png)

### Data Sync Principle and Traffic Cost

Because the target virtual machine uses brand-new blank disks that do not contain any original data, this plan requires all valid data to be failed back from the source to the VMware target virtual machine.

During data sync, a large amount of data must be transferred over the network, so the overall transfer volume is relatively large. Therefore:

- **Network transfer volume:** All valid data must be transferred.

- **Sync efficiency:** Affected by the total data volume, network bandwidth, and the transfer environment.

- **Traffic cost:** If the failback link involves egress traffic billing on a cloud platform, the larger data transfer volume will generate higher network traffic fees.

### Plan Characteristics

This plan uses a new virtual machine and blank disks for failback. The implementation process is relatively simple and does not depend on existing data on the target disk.

It is suitable for scenarios where there is no reusable original disk, or where the user wants to complete the failback with brand-new disks.

---

## Plan 2: Reuse the Original Virtual Machine for Failback (Differential Data Sync)

### Implementation Steps

**Step 1: Prepare the original virtual machine**

1. Download the failback transition host image ISO.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-44.png)

2. Upload the image to the VMware storage pool.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-46.png)

3. Log in to the VMware platform and select the original virtual machine whose business has already been stopped.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-10.png)

4. Keep the original system disk and data disks of the virtual machine. Do not delete or format the original disk data.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-6.png)

5. Mount the transition host ISO image to the virtual machine's CD\-ROM device.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-47.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-42.png)

6. Change the virtual machine's boot order, and select CD\-ROM Drive during the BIOS boot process to boot from the ISO image.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-54.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-5.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-33.png)

7. After the virtual machine boots from the transition host ISO image, the data in the original system disk and data disks is still retained.

8. Reconfigure the host IP after startup.

Log in with the username/password after startup: root/Acb@132\.Int

9. Modify the network configuration file.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-34.png)

10. Modify the network configuration according to your intranet settings.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-52.png)

11. Change the file name by removing the \.bak suffix and reapply the configuration file.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-26.png)

12. Add to the failback universal gateway.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-50.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-40.png)

**Step 2: Install the failback Agent and perform data sync**

1. Log in to the HyperBDR platform, go to the failback management page, select the failback Agent, and copy the corresponding Agent installation command or installation link.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-30.png)

2. Run the installation command in the VMware virtual machine booted from the ISO image to complete the installation of the failback Agent.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-11.png)

3. After the Agent is installed successfully, the virtual machine will automatically register with the HyperBDR platform, and the newly registered host can be viewed in the host list.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-32.png)

4. Configure the failback for this host in the HyperBDR platform, create a failback task, and start data sync.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-19.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-13.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-15.png)

5. Modify the source-side sync settings to force checking of duplicate data.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-8.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-55.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-37.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-25.png)

6. Perform the startup settings for the transition host again.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-17.png)

7. After takeover, reconfigure the host to boot from block devices.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-20.png)

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-3.png)

8. In the Boot settings, set Hard Drive as the first item.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-51.png)

9. After saving the settings, power on and enter the host that has finished booting.

![Image](./images/hyperbdr-vmware-failback-plan-traffic-cost-optimization-4.png)

### Data Sync Principle and Traffic Cost

This plan makes full use of the data already present in the original virtual machine disks and performs differential sync through data-block comparison, avoiding repeated transfer of identical data.

The specific working principle is as follows:

1. **Data-block identification:** During data sync, the system identifies the corresponding data blocks on the source and target according to their data-block numbers.

2. **Hash value comparison:** It calculates and compares the Hash values of the corresponding data blocks on the source and target.

3. **Skip transfer of identical blocks:** If the Hash values of two data blocks are the same, the data content is consistent, and the data block does not need to be transferred over the network again.

4. **Transfer of differential blocks:** If the Hash values of two data blocks are different, the data content differs, and the system transfers the corresponding data block to the target over the network.

Through the above mechanism, the existing data on the target virtual machine disk can be effectively reused, reducing repeated data transfer.

When the original disk data is highly consistent with the source data, most data blocks can skip transfer directly through Hash verification, and only the changed data blocks need to be transferred.

Therefore:

- **Network transfer volume:** Mainly transfers the differential data blocks between the source and target, which is usually significantly less than a full sync.

- **Sync efficiency:** Additional data-block reading, Hash calculation, and comparison are required, so the overall sync time is not necessarily significantly shortened. The actual time depends on disk I/O, data-block comparison efficiency, network bandwidth, and the amount of differential data.

- **Traffic cost:** Because the amount of data transferred over the network is greatly reduced, cloud platform egress traffic fees can be effectively lowered.

**Additional note:**

If data compression is enabled in the sync settings of the HyperBDR failback task, the system can also compress the data that needs to be transferred, further reducing the actual network transfer volume and thus lowering egress traffic costs.

### Plan Characteristics

This plan reuses the original virtual machine's system disk and data disks and uses a data-block Hash comparison mechanism to avoid repeated transfer of existing data as much as possible.

When the source and target data are highly consistent, it can significantly reduce the network transfer volume and lower the egress traffic cost during the failback process.

---

## Comparison of the Two Plans

| Dimension | Plan 1: Failback to a New Virtual Machine | Plan 2: Reuse the Original Virtual Machine |
| --- | --- | --- |
| Disk reuse | Uses brand-new blank disks | Reuses the original system disk and data disks |
| Data sync method | Full data sync | Differential data sync (data-block Hash comparison) |
| Network transfer volume | Large; all valid data must be transferred | Small; only differential data blocks are transferred |
| Traffic cost | Higher | Lower |
| Sync efficiency | Mainly affected by total data volume and network bandwidth | Requires additional Hash calculation; time depends on disk I/O, comparison efficiency, and differential data volume |
| Implementation complexity | Relatively simple | Relatively complex |
| Applicable scenarios | Original disks unavailable, or full new-disk failback desired | Original disk data intact and highly consistent with the source |

## Plan Recommendation

Considering implementation complexity, data sync efficiency, and network traffic cost, it is recommended to select the appropriate failback plan based on the actual environment:

**Plan 2 (reuse the original virtual machine) is recommended first.**

When the original VMware virtual machine disk data is intact and readable, and the source and target data are highly consistent, Plan 2 is recommended first.

This plan can make full use of the valid data on the original disks, skip identical data blocks through Hash comparison, significantly reduce the network transfer volume, and lower the egress traffic cost during failback.

At the same time, it is recommended to enable data compression in the sync settings of the failback task to further optimize the network transfer volume.

**Plan 1 is recommended in the following cases:**

- The original VMware virtual machine has been deleted, and the original disks cannot be reused.

- The original system disk or data disks are damaged and cannot be read normally.

- The integrity or consistency of the original disk data cannot be guaranteed.

- The user wants to complete the failback with brand-new disks to avoid reusing historical disk data.

**Final recommendation:**

If the user's main requirement is to reduce the network traffic cost during failback, and the original VMware virtual machine disks can be retained and used normally, Plan 2 is recommended first. On the premise of ensuring the correctness of data sync, this plan can reduce repeated data transfer and lower egress traffic fees.
