# HyperBDR Backup Traffic Cost Best Practice

This chapter helps customers understand, during the planning phase, the transfer costs that HyperBDR cross-region and cross-cloud synchronization may incur, cost attribution, and estimation methods, so that budgets can be finalized before project approval and quotation, avoiding billing disputes afterward. Transfer costs are charged by the cloud provider that provides the network egress and are unrelated to HyperBDR license fees. Actual fees depend on the deployment region, transfer path, and the customer's service plan.

## 1. Why Cross-Region / Cross-Cloud Transfer Incurs Costs

### 1.1 Four Basic Rules

1. **Egress is billed, ingress is free**. The common rule among major cloud providers is: data flowing out of the cloud is billed by usage, while data flowing into the cloud is generally free. Refer to each provider's billing definition for specifics.

2. **Costs are charged to the account of the traffic sender**. Whichever cloud resource sends the traffic out bears the cost on its account (or subscription).

3. **Intranet traffic within the same cloud, same region, and same account is usually free of transfer charges**. Once traffic crosses regions, clouds, or accounts, at least one side pays; see the matrix in 1.2.

4. **Line fees and traffic fees are two separate charges**. VPN gateway, dedicated connection port, and inter-region bandwidth package are fixed resource fees; traffic fees are charged separately based on the actual volume sent. Having a dedicated connection or VPN does not mean traffic is free.

### 1.2 Scenario × Path × Billing Attribution Matrix

|Scenario|Transfer Path|Billing Direction|Which Account Bears the Cost|Cost Composition|
|---|---|---|---|---|
|A. Same cloud, same account, cross-region|Public network|Egress from source region|Source account|Egress traffic fee (at the source region unit price; e.g., AWS US region cross-region ~$0.02/GB, charged on the source region side; target region ingress $0)|
|A. Same cloud, same account, cross-region|Intra-cloud interconnect (Cloud Connect CC / CEN / Transit Gateway / VPC peering)|Billed by the interconnect product, not via public egress|Account that owns the interconnect resource|Connection fee + cross-region bandwidth fee (bandwidth package by Mbps/month, or pay-as-you-go by GB egress); see 1.3|
|B. Same cloud, cross-account, same region|VPC peering / shared VPC|Bidirectional pay-as-you-go (when cross-AZ)|Sender account and receiver account each bear one end|AWS example: same AZ free; cross-AZ $0.01/GB per end, i.e., $0.02/GB round trip|
|B. Same cloud, cross-account, same region|Public network|Egress from source|Source account|Egress traffic fee; target ingress free|
|C. Same cloud, cross-account, cross-region|Public network or cross-region VPC peering|Egress from source|Source account|Cross-region egress fee charged to the source account; target account ingress $0. Cross-region VPC peering is likewise billed on the source account egress direction|
|D. Cross-cloud (different providers)|Public network|Egress from source cloud|Source cloud account|Source cloud egress traffic fee (at the source cloud unit price); target cloud ingress free, while target cloud object storage storage fees and request fees are charged to the target account separately|
|D. Cross-cloud (different providers)|Dedicated connection / VPN|See 1.3|Source cloud account + account that owns the line resource|Traffic fee (source cloud egress) + line fee (port occupancy fee, gateway fee, dedicated connection lease fee)|
|E. Cloud ↔ on-premises data center|Dedicated connection / VPN|Egress from cloud side|Cloud account (cloud-side egress traffic fee); IDC-side carrier fees paid separately|Cloud dedicated connection: port occupancy fee + egress traffic fee + dedicated connection lease fee (charged by the carrier); VPN: gateway fee + traffic fee|

### 1.3 Network Line Costs: Public Network / VPN / Dedicated Connection / Intra-Cloud Interconnect

**Public Network (Internet)**

- No fixed line fee, only egress traffic fees.

- Free quota follows the official terms; for example, AWS provides 100 GB of free egress per month, after which tiered unit pricing applies (US region first tier ~$0.09/GB, decreasing with volume).

- Using the public network means: the source pays the full egress fee, while the target's ingress is free.

**VPN**

- Cost = VPN gateway instance fee (by spec, by hour) + traffic processing fee / egress traffic fee.

- IPsec VPN still runs over the public network; it merely adds an encrypted tunnel, so **traffic fees are not waived**. VPN is an encrypted channel, not a free channel.

- Costs are charged to the account that owns the VPN gateway resource.

- Suitable for: light traffic, or as a fallback link for a dedicated connection.

**Dedicated Connection (Direct Connect / Cloud Dedicated Connection DC)**

- Cost = port occupancy fee (annual/monthly, by port spec) + egress traffic fee (by actual traffic) + dedicated connection lease fee (paid to the carrier, not the cloud provider) + one-time access fee (currently not charged by Huawei Cloud).

- The egress traffic fee refers to traffic flowing from the cloud network toward the on-premises data center; ingress is free.

- Huawei Cloud official pricing (subject to the Cloud Dedicated Connection billing description at support.huaweicloud.com): Mainland China 0.08 CNY/GB, Asia Pacific - Singapore/Bangkok/Hong Kong 0.2642 CNY/GB, Asia Pacific - Jakarta 0.5292 CNY/GB, Europe 0.1289 CNY/GB, Latin America/South Africa 0.7085 CNY/GB, Middle East 0.58 CNY/GB; each Huawei Cloud master account receives a 50 TB/month free egress traffic quota, valid until 2027-03-15.

- Dedicated connection lease fees and in-building line rental fees are paid by the user to the carrier or partner and are not in the cloud provider's bill.

**Intra-Cloud Interconnect (Cloud Connect CC / CEN / Transit Gateway / VPC Peering)**

- Cost = connection fee + cross-region bandwidth fee. Bandwidth can be purchased in two ways: a bandwidth package (by Mbps/month, suitable for stable synchronous workloads) or pay-as-you-go (by GB egress, suitable for highly variable workloads).

- Note provider differences; do not generalize: Huawei Cloud Connect CC charges nothing for interconnecting multiple VPCs within the same region, and only charges connection fee + global interconnect bandwidth fee for cross-region connections; Alibaba Cloud CEN charges connection fee + traffic processing fee even for same-region connections (billed on traffic entering the transit router), with cross-region bandwidth fee billed on the egress direction and settled via CDT.

- VPC peering: same AZ free, cross-AZ bidirectional pay-as-you-go, cross-region billed on the source account egress direction.

**Hybrid Solution (Dedicated Connection + VPN Dual Links)**

- Refer to the OnePro best practice "HyperBDR SAP Semiconductor Industry Hybrid Cloud DR Solution": the network layer uses dedicated connection + VPN dual links, with the dedicated connection as the primary and VPN as the fallback when the dedicated connection fails.

- Cost = dedicated connection fixed fee + VPN gateway fee + traffic fee billed separately according to which link is actually used. Verify both links are usable before drills; otherwise the fallback link may only be found broken during a failure, bringing costs and risks together.

### 1.4 Official Pricing Pages and Estimation Methods

- AWS: EC2 On-Demand pricing page (Data Transfer pricing), AWS Pricing Calculator, AWS Price List API.

- Huawei Cloud: Cloud Dedicated Connection billing description, Cloud Connect billing description, Elastic IP / shared bandwidth pricing page.

- Alibaba Cloud: CEN billing rules, Cloud Data Transfer CDT, OSS object storage pricing.

- Rates, free quotas, and tier rules are subject to the official pricing pages. The sample rates in this document are only for demonstrating calculations; re-verify against the actual region and plan before deployment.

### 1.5 Reproducible Examples (all assumptions stated; substitute actual values to recalculate)

**Example 1 — Same cloud, cross-region (AWS US region public pricing as an example)**

- Initial full sync sends 2,000 GB (actual volume sent after compression and deduplication), at a cross-region unit price of $0.02/GB:

Fee = 2,000 × 0.02 = **$40**, charged to the source region account; target region ingress $0.

- Daily incremental sends 20 GB/day, i.e., 600 GB/month:

Fee = 600 × 0.02 = **$12/month**.

- If public egress is used instead of cross-region intranet, the first-tier unit price is ~$0.09/GB, and the same 2,000 GB costs about $180 — path selection directly determines the order of magnitude of the cost.

**Example 2 — Cloud to on-premises IDC via dedicated connection (Huawei Cloud official pricing as an example)**

- North China-Beijing 4 → on-premises IDC, 5,000 GB sent per month, dedicated connection egress unit price for Mainland China 0.08 CNY/GB:

Traffic fee = 5,000 × 0.08 = 400 CNY; but within the 50 TB/month free quota per master account, the traffic fee is **0 CNY**.

- Port occupancy fee and dedicated connection lease fee are billed separately (by port spec and carrier contract). The free quota promotion is valid until 2027-03-15, subject to official description.

- Note: GB is measured by the cloud provider's billing definition (AWS counts 1 TB = 1,024 GB); different providers and regions have different unit prices. When recalculating, substitute the official unit price for the actual deployment region and plan.

## 2. HyperBDR Data Transfer Scenarios

### 2.1 Distinguish the Four Quantities First

|Quantity|Definition|Relationship to Billing|
|---|---|---|
|Disk capacity|Size of the source disk|Not the transfer volume; cannot be used directly as billed traffic|
|Read volume|Amount of data HyperBDR reads from the source|Determines how much data to process, not how much is sent|
|Sent volume|Actual volume sent after compression and deduplication|The basis for billing calculation|
|Billed volume|Traffic measured by the cloud provider's billing definition|Based on actual bytes sent in the egress direction, billed at the official unit price|

Read volume and sent volume are two different concepts: reading an entire volume to compare differences does not mean the whole volume is transferred or billed; only the changed portion is actually sent and billed.

### 2.2 Scenario Table

|Scenario|Trigger Condition|How to Estimate Read Volume and Actual Sent Volume|Possible Billing Direction and Impact|How to Avoid or Reduce Cost|
|---|---|---|---|---|
|Initial full sync|New host onboarding, first sync relationship established|Read volume ≈ source used data; only written blocks are read, unallocated blocks are not; sent volume = read volume after compression and deduplication|One-time large egress traffic from the source, cost concentrated in the first sync window; charged to the source account per the 1.2 matrix|Schedule initial sync within the free quota or during off-peak hours; when possible, use same-cloud/intranet paths first; confirm path and bandwidth before sync|
|Daily incremental sync|Synchronize changed data blocks on a policy cycle|Read volume = data changed during the cycle, based on changed-block tracking; when the change range cannot be determined, the source must be rescanned to compare differences, increasing read volume, but sent volume remains only the changed portion; sent volume = changes after compression and deduplication|Continuous small egress charges from the source, fluctuating with the change volume|Set a reasonable sync cycle; avoid unnecessary full-sync triggers|
|Abnormal resync / retransmission|Sync interruption, snapshot invalidation, target data inconsistency, resync after upgrade. **Re-running a full sync is not fault handling; it is proactively rebuilding a trusted baseline to ensure data integrity and recoverability, a common industry practice (see 2.4)**|Read volume may approach full; sent volume depends on the data range that must be retransmitted and must be estimated by the actual retransmission range, **not by daily incremental**|Sudden large egress traffic from the source, with cost possibly approaching one full sync|Account for retransmission risk and cost before upgrade (see 2.3); first confirm whether incremental resumption is available before deciding to rebuild sync; treat the cost of one full resync as the assurance cost for recoverability, not an unexpected expense|

### 2.3 Pre-Upgrade Retransmission Risk Assessment (Six Steps)

1. Confirm current sync status and snapshot integrity.

2. Confirm whether the version upgrade involves data format or sync mechanism changes.

3. Confirm whether target data can be reused.

4. Estimate sent volume = data range to retransmit × actual sent ratio after compression/deduplication.

5. Estimate cost against the cloud provider's billing definition (egress unit price, free quota).

6. When risk is high, validate in a test environment first, or confirm the billing definition with the cloud provider before upgrading.

### 2.4 Why Re-running a Full Sync Is Standard Practice, Not a Failure

Incremental sync is built on a complete chain: every increment depends on all previous full and incremental data being intact. Once any link in the chain is in doubt — sync interruption, snapshot invalidation, target data inconsistency — continuing incrementally cannot prove that the target data is complete and recoverable. The only way to rebuild trust at that point is to run a full sync again and establish a clean, verifiable new baseline.

This is standard practice in the backup and disaster recovery industry, not HyperBDR-specific fault handling: scheduled proactive full syncs, synthetic fulls, and baseline re-establishment are all proactive baseline rebuilds when the chain becomes untrusted. When explaining to customers, make this clear: **the cost of a full resync is the assurance cost paid for "guaranteed recovery when disaster strikes," far lower than the cost of a failed recovery**. It should appear in the proposal and quotation, rather than surfacing afterward as an unexpected expense (see Part 3, front-loading at the planning stage).

## 3. How to Avoid or Reduce Costs

### 3.0 Factor Costs In at the Planning Stage (Front-Loading)

Cost issues must not be left until the bill arrives; they must be fully considered at the planning stage — before project approval, selection, and quotation:

- **Decide region, account, and path before quoting**: which cloud, region, and account the source and target are placed in, and whether to use public network, VPN, or dedicated connection, directly determine the billing attribution and cost magnitude in the 1.2 matrix. Until the path and accounts are finalized, the transfer cost in a quotation can only be an estimated range, not a definite number.

- **Include one full resync in the proposal cost**: per the logic in 2.4, reserve a budget for at least one full resync within the project cycle (sent volume estimated as full, unit price per the official pricing of the deployment region), written into the proposal and quotation so customers know in advance rather than hearing an explanation afterward.

- **Confirm free quota and line fees together**: dedicated connection port fees, VPN gateway fees, and inter-region bandwidth packages are fixed costs, listed separately from traffic fees; confirm free quotas by account ownership separately — in cross-account scenarios, quotas of different accounts cannot be mixed.

- **Write into the proposal document and confirm with the customer**: transfer path, billing attribution, and cost estimation basis should be written into the proposal document (corresponding to the selection content in the "Network Transfer" planning section of this document — that document itself is the network planning basis before the project starts), and confirmed by the customer before implementation.

- **Decide region first in selection**: placing the backup repository / target storage in the same region as the source avoids cross-region fees. For cross-cloud, choose the target cloud's region that is in the same geographic area as the source cloud to shorten the path.

- **Tiered storage**: keep the primary copy locally or in the same cloud, move long-term retention to the cloud, and evaluate trade-offs against recovery requirements.

- **Prefer intranet paths**: prefer intra-cloud interconnect (CC/CEN/peering) over the public network; for cross-cloud and cloud-to-IDC, prefer dedicated connection with VPN as fallback; remember that VPN does not waive traffic fees.

- **Throttle**: set reasonable sync cycles and snapshot retention policies; compression and deduplication results should be based on actual environment measurements, not theoretical values; avoid unnecessary full-sync triggers.

- **Front-load the accounting**: selection and upgrade review checklist — □ Region, account, and path confirmed at the planning stage □ Proposal and quotation include at least one full resync budget □ Source/target accounts and billing attribution confirmed □ Transfer path and line cost composition confirmed (traffic fee + line fee) □ Free quota and tier rules confirmed □ Initial full and daily incremental sent volumes estimated □ Upgrade retransmission risk and cost assessed □ Actual compression/deduplication results confirmed □ Estimation basis recorded (path, plan, billing definition).

## References

- OnePro "Network Planning Overview" (this document): the three-way network plan classification (public network / dedicated connection including VPN / hybrid) and the port direction table. [https://doc.oneprocloud.com/product-overview/presales/dr-network-planning-recommendations.html](https://doc.oneprocloud.com/product-overview/presales/dr-network-planning-recommendations.html)

- OnePro "HyperBDR SAP Semiconductor Industry Hybrid Cloud DR Solution Best Practice": AWS to Alibaba Cloud cross-cloud DR, dedicated connection + VPN dual links, object storage as the intermediate tier. [https://doc.oneprocloud.com/zh/userguide/project-practices/sap-semiconductor-hybrid-cloud-dr-solution.html](https://doc.oneprocloud.com/zh/userguide/project-practices/sap-semiconductor-hybrid-cloud-dr-solution.html)

- Official pricing pages: AWS EC2 On-Demand pricing / Pricing Calculator; Huawei Cloud Dedicated Connection billing description, Cloud Connect billing description; Alibaba Cloud CEN billing rules.

> The rates and free quotas listed in this document are subject to the official pricing pages of each cloud provider; actual fees depend on the deployment region, transfer path, and customer's service plan. To calculate transfer costs for a specific project, contact the OnePro pre-sales or delivery team.
