# Windows Agent Resource Usage and Configuration Recommendations

## 1. Scope

This document describes how thread count, memory usage, CPU usage, and synchronization speed are controlled when Windows Agent runs in **Block Storage Mode** and **Object Storage Mode**, and provides recommended initial settings.

The memory baseline is based on field test results: **with four protected disks and the default thread configuration, Agent uses approximately 250–300 MB of memory**. This value is for reference only and is not a fixed upper limit. Actual usage varies with the synchronization stage, data-processing method, and system environment.

## 2. Thread Configuration

The two modes use different thread parameters:

|**Item**|**Block Storage Mode**|**Object Storage Mode**|
|---|---|---|
|Parameter|`THREADCOUNT_FOR_DISK`|`THREAD_COUNT`|
|Default|2 threads per protected disk|4 threads globally|
|How the setting applies|Each protected disk uses this number of write threads|All protected disks share this number of upload threads|
|Example|4 disks with 2 threads each: 8 write threads total|4 disks sharing 4 upload threads total|

**Block Storage Mode does not automatically adjust the number of threads per disk based on the number of disks.** If `THREADCOUNT_FOR_DISK` is not configured, the program uses the default value of 2.

Increasing the number of threads can improve concurrent processing capability, but does not necessarily increase synchronization speed. If the bottleneck is the disk, network, or storage-end response, adding more threads may only increase resource consumption.

## 3. Memory Usage

### Block storage Mode

Each blob is 1 MB, and each protected disk uses two synchronization threads by default.

Based on actual testing, **with four protected disks, Agent uses approximately 250–300 MB of memory**, which can be used as a reference for a typical scenario.

When the number of threads per disk does not exceed eight, adding one thread per disk increases the data-processing buffer by approximately **4 MB**. This setting takes effect for all protected disks simultaneously.

For example:

|**Change**|**Total Additional Write Threads**|**Approx. Additional Buffer Space**|
|---|---|---|
|4 disks: increase from 2 to 3 threads per disk|4|16 MB|
|4 disks: increase from 2 to 4 threads per disk|8|32 MB|
|8 disks: increase from 2 to 3 threads per disk|8|32 MB|

Once the number of threads per disk exceeds eight, the shared cache capacity is also adjusted. It can no longer be estimated simply as 4 MB per thread, so configuring a high thread count without testing is not recommended.

### Object Storage Mode

The default is four global upload threads. Based on actual testing, **with four protected disks, Agent also uses approximately 250–300 MB of memory**.

Each additional upload thread allocates approximately 14 MB of additional primary data-processing buffer space, so a rough estimate of **15 MB** per thread can be used for planning.

For example:

|**Change**|**Additional Upload Threads**|**Approx. Additional Buffer Space**|
|---|---|---|
|Increase the global thread count from 4 to 6|2|30 MB|
|Increase the global thread count from 4 to 8|4|60 MB|

This is a **global thread count and does not need to be multiplied by the number of disks**.

### Interpreting the Memory Values

The additional buffer sizes described above are not the same as the actual increase in physical memory usage. They must not be added directly to 250–300 MB and treated as a guaranteed runtime usage figure.

**Windows dynamically manages actual physical memory usage based on page access patterns and system resources; runtime monitoring should be used as the basis for evaluation.**

## 4. CPU Limiting Principles

Both modes use the following parameter to control the target CPU usage:

```Plain Text
CPU_USEAGE_SETTING=30
```

This can be understood as follows:

> When Agent detects that its CPU usage is high, it temporarily pauses processing new synchronization data; when usage decreases, it resumes processing.
>

This is **software-based control** implemented by adjusting the work rate, not a hard limit imposed at the operating-system level. Therefore:

- Setting the value to 30 does not mean that CPU usage will never exceed 30% at any moment.

- Compression, encryption, digest calculation, and other operations that have already started may produce short-term peaks.

- A lower CPU limit generally results in more conservative resource usage, but may extend the time required to complete synchronization.

- If the CPU has already reached its limit, increasing the number of threads may not improve synchronization speed.

## 5. Synchronization Rate Limiting Principles

### Block Storage Mode

Agent tracks the data blocks dispatched by each protected disk and calculates the processing speed. When the speed exceeds the configured value, it temporarily pauses dispatching new data blocks and resumes after the speed falls back.

This can be understood as follows:

> The overall synchronization speed is adjusted by controlling the processing pace of data blocks.
>

This measurement is related to the processing progress of logical data blocks and **is not equivalent to the number of bytes actually sent by the network adapter**. Compression, deduplication, and request overhead may cause the synchronization rate and network traffic to differ.

### Object Storage Mode

Agent distributes the total rate limit among the upload threads that are currently running and controls the data transmission speed of each thread through the upload interface.

This can be understood as follows:

> Multiple upload threads share the configured bandwidth allowance; each thread does not receive the full allowance independently.
>

Both modes may experience short-term speed fluctuations. Actual speed is also affected by source-disk reads, CPU availability, network conditions, and storage-end response, and may be lower than the configured value.

### Configuration Item and Unit

The synchronization speed configuration uses Mbps:

```Plain Text
SYNC_MAX_SPEED=100
```

The default is unlimited.

It is recommended to set the synchronization rate limit through the control plane first. Note that a configuration delivered by the control plane may update local parameters, so avoid having settings on the two sides overwrite each other.

## 6. Related Parameters

|**Parameter**|**Purpose**|**Recommended Initial Value**|
|---|---|---|
|`THREADCOUNT_FOR_DISK`|Number of write threads per protected disk in block storage mode|2|
|`THREAD_COUNT`|Global number of upload threads in object storage mode|4|
|`CPU_USEAGE_SETTING`|Target CPU usage for Agent|30|
|`SYNC_MAX_SPEED`|Synchronization speed limit|Set based on the bandwidth available for the workload|

## 7. Recommended Best-Practice Settings

The following are recommended tuning starting points, not universally optimal values for every environment.

### Standard Production Business Host

Prioritize business workloads and retain the default thread configuration:

```Plain Text
[SysParam]
THREADCOUNT_FOR_DISK=2
THREAD_COUNT=4
CPU_USEAGE_SETTING=30
```

### Dedicated Backup Window

After confirming that CPU, memory, disk, and network capacity are available, you can try:

```Plain Text
[SysParam]
THREADCOUNT_FOR_DISK=3
THREAD_COUNT=6
CPU_USEAGE_SETTING=40
```

Each mode uses only its corresponding thread parameters. Rate limiting should still be configured according to the actual available bandwidth; removing all limits directly is not recommended.

### Host with Multiple Disks or Limited Resources

- For Block Storage Mode, retain two threads per disk whenever possible; if total concurrency remains too high, try one thread per disk.

- For object storage, retain four global threads whenever possible; when resources are limited, try reducing the count to two threads.

- Do not arbitrarily lower the minimum available memory requirement just to reduce the startup threshold.

- Do not increase the thread count merely because synchronization is slow; identify the bottleneck first.

### Adjustment Order

The following order is recommended:

1. **First determine the CPU and bandwidth allowances that the business can tolerate.**

2. **Use the default thread counts and observe one complete synchronization.**

3. **If the speed is insufficient and resources are available, increase the thread count incrementally.**

4. **Change only one item at a time, and compare synchronization speed and business responsiveness.**

5. **If CPU remains high, memory pressure occurs, or request retries increase, revert the configuration.**

Thread-count changes should be verified during initialization of the next synchronization to confirm that they take effect. Although CPU and rate-limit settings have runtime refresh mechanisms, do not expect changes to take effect immediately.

**Overall principle: In production environments, ensure business stability first and then improve synchronization speed. More threads are not always better; the default configuration should be the preferred starting point.**
