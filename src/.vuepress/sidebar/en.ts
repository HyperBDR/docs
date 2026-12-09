import { sidebar } from "vuepress-theme-hope";

export const enSidebar = sidebar({
  "/": [
    {
      text: "Docs",
      icon: "book",
      prefix: "guide/",
      children: "structure",
    },
  ],
  "/userguide/checklist": [
    {
      text: "Checklist",
      icon: "check",
      prefix: "",
      children: [
        "dr-checklist.md",
      ],
      collapsible: true,
      expanded: true,
    },
  ],
  "/userguide/technical-practices/": [
    {
      text: "Investigation & Planning",
      icon: "check",
      prefix: "",
      children: [
        "network-planning.md",
        "saas-network-practices.md",
        "aws-cross-region-dr",
      ],
      collapsible: true,
      expanded: true,
    },
    {
      text: "Usage",
      icon: "check",
      prefix: "",
      children: [
        "dkms-build-guide.md",
        "policy-best-practices.md",
        "script-best-practices",
        "hyperbdr-service-ip-changes-and-post-change-environment.md",
        "hyperbdr-orchestration-best-practices",
        "domain-access-standalone-hyperbdr-change-guide.md",
        "hyperbdr-asm-best-practice.md",
        "openstack_dhcp_pool_best_practice.md",
        "hyperbdr-backup-traffic-cost-best-practice.md",
        "windows-agent-resource-usage-and-configuration.md"
      ],
      collapsible: true,
      expanded: true,
    },
    {
      text: "Project Delivery",
      icon: "check",
      prefix: "",
      children: [
        "migration-project-delivery-best-practices.md",
      ],
      collapsible: true,
      expanded: true,
    }, 
    {
      text: "DR Failback",
      icon: "check",
      prefix: "",
      children: [
        "general-failback-drill",
        "hyperbdr-vmware-failback-plan-traffic-cost-optimization",
        "hyperbdr-disaster-recovery-failback.md",
        "vmware-failback-drill-reference-guide",
        "openstack-failback-drill-reference-guide",
      ],
      collapsible: true,
      expanded: true,
    },
    {
      text: "Operation",
      icon: "check",
      prefix: "",
      children: [
        "troubleshooting-best-practices.md",
      ],
      collapsible: true,
      expanded: true,
    },
  ],
  "/userguide/project-practices": [
    {
      text: "Migration",
      icon: "check",
      prefix: "",
      children: [

      ],
      collapsible: true,
      expanded: true,
    },
    {
      text: "DR",
      icon: "check",
      prefix: "",
      children: [
        "sap-hana-hybrid-cloud-dr-solution",
        "sap-semiconductor-hybrid-cloud-dr-solution",
        "haitong-brazil-bank-best-practices-standard",
        "imss-huaweicloud-dr",
        "stategrid-best-practices"
      ],
      collapsible: true,
      expanded: true,
    },
  ],
  "/userguide/poc/": [
    {
      text: "DR Prerequisites",
      icon: "book",
      prefix: "",
      children: [
        {
          text: "Production Site",
          icon: "fa-brands fa-sourcetree",
          children: [
            'agent-pre-settings',
            'vmware-pre-settings',
            'aws-pre-settings',
            'oracle-pre-settings',
          ],
        },
        {
          text: "DR Site",
          icon: "fa-solid fa-bullseye",
          children: [
            'huaweicloud-pre-settings',
            'tmcae-pre-settings',
            'opentelekomcloud-pre-settings',
            'aws-target-pre-settings',
            'hcf-pre-settings',
            'hcs-pre-settings',
            'googlecloud-pre-settings',
            'xhere-pre-settings.md',
            'azure-target-pre-settings.md',
            'openstack-pre-settings',
            'aliyun-pre-settings',
            'ucloud-pre-settings',
          ],
        },
        {
          text: "HyperBDR",
          icon: "shield",
          children: [
            'hyperbdr-vmware-pre-settings',
            'hyperbdr-proxy-pre-settings',
          ],
        },
      ],
      collapsible: true,
      expanded: true,
    },
    {
      text: "Failback Prerequisites",
      icon: "book",
      prefix: "",
      children: [
        {
          text: "Failback Network Requirement",
          icon: "network-wired",
          children: [
            'failback-network-requirement-huaweicloud',
            'failback-network-requirement-tmcae',
          ],
        },
        {
          text: "Failback Source",
          icon: "fa-brands fa-sourcetree",
          children: [
            'failback-agent-pre-settings',
          ],
        },
        {
          text: "Failback Target",
          icon: "fa-solid fa-bullseye",
          children: [
            'failback-vmware-pre-settings',
            'failback-agent-source-pre-settings',
          ],
        },
        {
          text: "HyperBDR",
          icon: "shield",
          children: [
            'failback-hyperbdr-pre-settings',
          ],
        },
      ],
      collapsible: true,
      expanded: true,
    },
  ],
  "/product-overview/": [
    {
      text: "Product Overview",
      icon: "circle-info",
      prefix: "",
      children: [
        'product-training/product-overview.md',
        'presales/hyperbdr-rpo-rto-planning-best-practices',
        'presales/dr-network-planning-recommendations',
        'product-training/scenarios.md',
        'product-training/technical-highlights.md',
        'product-training/data-sync-fundamentals.md',
        'presales/deep-in-aws-agentless-mode',
        'product-training/multi-tenant-design.md',
        'product-training/failback.md',
        'presales/saas-platform-security-overview',
      ],
    },
    {
      text: "Compatibility & Limitations",
      icon: "triangle-exclamation",
      prefix: "",
      children: [
        'limitations/product-support-overview',
        'limitations/linux-agent.md',
        'limitations/windows-agent.md',
        'limitations/vmware-agentless.md',
        'limitations/openstack-ceph-agentless.md',
        'limitations/huawei-fusioncompute-agentless.md',
        'limitations/huawei-hcs-agentless.md',
        'limitations/huawei-cloud-agentless.md',
        'limitations/oracle-cloud-agentless.md',
        'limitations/driver-adaption.md',
      ],
    },
    {
      text: "Project Overview",
      icon: "project-diagram",
      prefix: "",
      children: [
        'product-training/project-delivery.md',
        'presales/poc',
        'presales/hyperbdr-license-purchasing-guide',
      ],
    },
    {
      text: "Hosts Investigation",
      icon: "magnifying-glass",
      prefix: "",
      children: [
        'presales/hyperbdr-agent-investigation',
        'presales/hyperbdr-vmware-investigation',
        'presales/auto-host-info-collector',
      ],
    },
  ],
//  '/userguide/dr-usage-guide/': [
//    {
//      text: "User Manual",
//      icon: "circle-info",
//      prefix: "",
//      children: [
//        {
//          text: "Huawei Cloud",
//          icon: "cloud",
//          children: [
//            'dr-operations-manual-huaweicloud-object',
//            'dr-operations-manual-huaweicloud-block',
//          ],
//        },
//        {
//          text: "Huawei Cloud Stack 8.2.x/8.3.x",
//          icon: "cloud",
//          children: [
//            'dr-operations-manual-hcs8-block',
//          ],
//        },
//        {
//          text: "TM CAE",
//          icon: "cloud",
//          children: [
//            'dr-operations-manual-tmcae-object',
//          ],
//        },
//      ],
//    },
//  ],
  '/userguide/installation/': [
    {
      text: "Installation",
      icon: "download",
      prefix: "",
      children: [
        'quick-installation.md',
        'agent-batch-installation.md'
      ],
    },
  ],
    '/userguide/saas-license/': [
    {
      text: "SaaS License & Activation",
      icon: "shopping-cart",
      prefix: "",
      children: [
      {
          text: "HyperBDR",
          icon: "shield",
          prefix: "hyperbdr/",
          children: [
            "online-purchase.md",
            "activation-code.md",
            'huawei-koogallery-saas.md',
          ],
        },
      {
          text: "HyperMotion",
          icon: "exchange",
          prefix: "hypermotion/",
          children: [
            "online-purchase.md",
            "activation-code.md",
          ],
        },
      ],
    },
  ],
    '/userguide/standalone-license/': [
    {
      text: "Standalone License & Activation",
      icon: "key",
      prefix: "",
      children: [
        'huawei-koogallery-license.md',
      ],
    },
  ],
  '/userguide/poc-license/': [
    {
      text: "POC License & Activation",
      icon: "flask",
      prefix: "",
      children: [
        'poc-automatic-license.md',
      ],
    },
  ],
  '/userguide/migration/': [
    {
      text: "Migration",
      icon: "arrow-right-arrow-left",
      prefix: "",
      children: [
        {
          text: "Login",
          icon: "user",
          prefix: "login/",
          children: [
            "login.md",
          ],
        },
        {
          text: "Dashboard",
          icon: "dashboard",
          prefix: "dashboard/",
          children: [
            "dashboard.md",
            "profile.md",
            "logout.md",
            "language-switch.md",
          ],
        },
        {
          text: "Migration",
          icon: "shuffle",
          prefix: "migration/",
          children: [
            "host-migration.md",
          ]
        },
        {
          text: "Configuration",
          icon: "gear",
          prefix: "configuration/",
          children: [
            "source-site.md",
            "target-site.md",
            "storage-configuration.md",
            "target-site-configuration.md",
            "policy-settings.md",
          ]
        },
        {
          text: "Operations",
          icon: "gears",
          prefix: "operations/",
          children: [
            "audit-logs.md",
            "task-management.md",
            "download-logs.md",
            "upgrade.md",
            "reports.md",
            "tag-management.md",
          ]
        },
        {
          text: "Monitor & Alerts",
          icon: "chart-line",
          prefix: "monitor-alerts/",
          children: [
            "system-monitor.md",
            "alarm.md",
            "notification.md",
            "alerts.md",
          ]
        },
        {
          text: "Settings",
          icon: "wrench",
          prefix: "settings/",
          children: [
            "global-settings.md",
            "license-management.md",
            "versions.md",
          ]
        },
      ],
    },
        {
      text: "Migration Target Site Guide",
      icon: "book",
      prefix: "",
      children: [
        {
          text: "Target Site Setup(Block Storage)",
          icon: "gear",
          prefix: "tr-site-configuration-block/",
          children: [
            "aws",
            "huawei",
            "tengxun",
            "alibaba",
            "google",
            "azure",
            "openstack",
            "oracle",
            "tengxun-tce",
            "huawei-hcs",
          ],
        },
        {
          text: "Target Site Setup(Object Storage)",
          icon: "gear",
          prefix: "tr-site-configuration-obs/",
          children: [
            "aws",
            "huawei",
            "tengxun",
            "alibaba",
            "tengxun-tce"
          ],
        },
      ],
      collapsible: true,
      expanded: true,
    },
  ],
  '/userguide/dr/': [
    {
      text: "User Platform",
      icon: "book",
      prefix: "",
      children: [
        {
          text: "Register",
          icon: "user-plus",
          prefix: "register/",
          children: [
            "register.md",
          ],
        },
        {
          text: "Login",
          icon: "user",
          prefix: "login/",
          children: [
            "login.md",
          ],
        },
        {
          text: "Dashboard",
          icon: "dashboard",
          prefix: "dashboard/",
          children: [
            "dashboard.md",
            "profile.md",
            "logout.md",
            "language-switch.md",
          ],
        },
        {
          text: "DR",
          icon: "shield",
          prefix: "dr/",
          children: [
            "host-dr.md",
            "host-failback.md",
          ]
        },
        {
          text: "Orchestration",
          icon: "paper-plane",
          prefix: "orchestration/",
          children: [
            "dr-group.md",
            "batch-tasks.md"
          ]
        },
        {
          text: "Configuration",
          icon: "gear",
          prefix: "configuration/",
          children: [
            "production-site.md",
            "dr-site.md",
            "storage-configuration.md",
            "dr-site-configuration.md",
            "policy-settings.md",
          ]
        },
        {
          text: "Operations",
          icon: "gears",
          prefix: "operations/",
          children: [
            "audit-logs.md",
            "task-management.md",
            "download-logs.md",
            "upgrade.md",
            "reports.md",
            "tag-management.md",
          ]
        },
        {
          text: "Monitor & Alerts",
          icon: "chart-line",
          prefix: "monitor-alerts/",
          children: [
            "system-monitor.md",
            "alarm.md",
            "notification.md",
            "alerts.md",
          ]
        },
        {
          text: "Settings",
          icon: "wrench",
          prefix: "settings/",
          children: [
            "global-settings.md",
            "license-management.md",
            "user-management.md",
            "versions.md",
          ]
        },
      ],
      collapsible: true,
      expanded: true,
    },
    {
      text: "Cloud & Storage Guide",
      icon: "book",
      prefix: "",
      children: [
        {
          text: "DR Site Setup(Block Storage)",
          icon: "gear",
          prefix: "dr-site-configuration-block/",
          children: [
            "aws",
            "huawei",
            "tengxun",
            "alibaba",
            "google",
            "azure",
            "openstack",
            "oracle",
            "tengxun-tce",
            "huawei-hcs",
          ],
        },
        {
          text: "DR Site Setup(Object Storage)",
          icon: "gear",
          prefix: "dr-site-configuration-obs/",
          children: [
            "aws",
            "huawei",
            "tengxun",
            "alibaba",
            "tengxun-tce",
            "vmware"
          ],
        },
      ],
      collapsible: true,
      expanded: true,
    },
  ],
  '/userguide/faq/': [
    {
      text: "FAQ",
      icon: "question",
      prefix: "",
      children: [
        'faq',
        'configure-vpn-huaweicloud',
        'collect-logs',
      ],
    },
  ],
  '/userguide/operations/': [
    {
      text: "Administration Guide",
      icon: "user-gear",
      prefix: "",
      children: [
        "upgrade-manual.md",
        "oem.md",
        "linux-agent-kernels-support.md",
      ]
    }
  ],
  '/userguide/om-guide/': [
    {
      text: "O&M Guide",
      icon: "tools",
      prefix: "",
      children: [
        {
          text: "Overview",
          icon: "circle-info",
          prefix: "overview/",
          children: [
            "overview.md"
          ],
          collapsible: true,
          expanded: true,
        },
        {
          text: "System Architecture",
          icon: "window-restore",
          prefix: "system-architecture/",
          children: [
            "system-architecture.md"
          ],
          collapsible: true,
          expanded: true,
        },
        {
          text: "O&M Management",
          icon: "bars-progress",
          prefix: "om-management/",
          children: [
            "daliy-om.md",
            "console.md",
            "sync-proxy.md",
            "linux-agent.md",
            "windows-agent.md",
            "cloud-sync-gateway.md",
            "transition-host-image.md",
          ],
          collapsible: true,
          expanded: true,
        },
        {
          text: "Upgrade Management",
          icon: "cloud-arrow-up",
          prefix: "upgrade-maintenance/",
          children: [
            "console.md",
            "sync-proxy.md",
            "linux-agent.md",
            "windows-agent.md",
            "cloud-sync-gateway.md",
            "transition-host-image.md",
          ],
          collapsible: true,
          expanded: true,
        },
        {
          text: "Report Management",
          icon: "file-export",
          prefix: "report-export/",
          children: [
            "report-type.md",
            "report-export.md",
          ],
          collapsible: true,
          expanded: true,
        },
        {
          text: "Monitor & Alerts Management",
          icon: "chart-line",
          prefix: "monitor-alerts/",
          children: [
            "overview-display.md",
            "key-indicators.md",
            "alarm-configuration.md",
            "alarm-best-practice.md",
            "usage-scenarios.md",
          ],
          collapsible: true,
          expanded: true,
        },
        {
          text: "DR Drill",
          icon: "shield-halved",
          prefix: "dr-drill/",
          children: [
            "drill-preparation.md",
            "drill-process.md",
            "drill-report.md",
          ],
          collapsible: true,
          expanded: true,
        },
        {
          text: "DR Takeover",
          icon: "shield-halved",
          prefix: "dr-takeover/",
          children: [
            "takeover-prerequisites.md",
            "takeover-process.md",
          ],
          collapsible: true,
          expanded: true,
        },
        {
          text: "Appendix",
          icon: "list-ul",
          prefix: "appendix/",
          children: [
            "commands-tools.md",
            "question-submit.md",
            "change-record.md",
          ],
          collapsible: true,
          expanded: false,
        },
        {
          text: "End Summary",
          icon: "mug-hot",
          prefix: "end-summary/",
          children: [
            "summary.md",
          ],
          collapsible: true,
          expanded: false,
        },
      ],
      collapsible: true,
      expanded: true,
    }
  ],
  '/userguide/admin-portal/': [
    {
      text: "Admin Portal Manual",
      icon: "window-maximize",
      prefix: "",
      children: [
        {
          text: "Login",
          icon: "sign-in-alt",
          prefix: "login/",
          children: [
            "login.md",
          ],
        },
        {
          text: "Dashboard",
          icon: "dashboard",
          prefix: "dashboard/",
          children: [
            "language-switch.md",
            "profile.md",
            "logout.md",
          ],
        },
        {
          text: "User",
          icon: "user",
          prefix: "user/",
          children: [
            "tenant",
            "user",
            "ak-sk",
            "sso-config",
            "email-registration.md"
          ],
        },
        {
          text: "License",
          icon: "lock",
          prefix: "license/",
          children: [
            "license-list",
          ],
        },
        {
          text: "Monitor and Alarm",
          icon: "chart-line",
          prefix: "monitor/",
          children: [
            "system-monitor",
            "alarm",
            "notification",
            "alerts",
          ],
        },
        {
          text: "Operations",
          icon: "tools",
          prefix: "operations/",
          children: [
            "audit-logs",
            "task-management",
            "download-logs",
            "reports",
          ],
        },
        {
          text: "User Hosts",
          icon: "computer",
          prefix: "user-host/",
          children: [
            "dr",
            "migration",
          ],
        },
        {
          text: "Notification",
          icon: "bell",
          prefix: "notification/",
          children: [
            "email",
            "mfa",
            "sms",
            "webhook",
          ],
        },
        {
          text: "Versions",
          icon: "history",
          prefix: "versions/",
          children: [
            "modules",
          ],
        },
      ]
    },
  ],
  '/userguide/calculator/': [
    {
      text: "Calculator",
      icon: "calculator",
      prefix: "",
      children: [
        "calculator.md"
      ]
    },
  ],
  '/userguide/license-management/': [
    {
      text: "License Management",
      icon: "key",
      prefix: "",
      children: [
        "license-management.md"
      ]
    },
  ]
});
