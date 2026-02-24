// ============================================================
// MEEZA Cloud Stack — Service Data
// ============================================================

const SERVICES = {
  compute: [
    {
      id: "ecs",
      name: "Elastic Cloud Server (ECS)",
      tagline: "Scalable virtual servers for diverse enterprise workloads.",
      category: "Compute",
      icon: "server",
      color: "#FF0000",
      description: "Elastic Cloud Server (ECS) provides scalable, on-demand virtual compute resources. With a wide range of instance families — general-purpose, memory-optimized, GPU-accelerated, and high-performance computing — ECS enables enterprises to run any workload with consistent performance, on-premises through MEEZA Cloud Stack.",
      features: [
        "Multiple instance families: general-purpose, memory-optimized, GPU, HPC",
        "Live migration and hot-standby for zero-downtime maintenance",
        "Integrated with VPC, EVS, IMS, and Auto Scaling",
        "Dedicated hardware isolation options via Dedicated Host (DeH)",
        "Full lifecycle management through unified console or API",
        "Support for Windows, Linux, and custom OS images"
      ],
      useCases: [
        "Web applications and e-commerce platforms",
        "Batch processing and high-performance computing (HPC)",
        "Development and test environments",
        "Enterprise application hosting (SAP, Oracle)",
        "AI model inference workloads"
      ],
      specs: [
        { label: "vCPUs", value: "1–480 vCPUs" },
        { label: "Memory", value: "1 GB – 6 TB" },
        { label: "Local Storage", value: "Up to 3.2 TB NVMe SSD" },
        { label: "Network Bandwidth", value: "Up to 100 Gbps" }
      ],
      metrics: [
        { label: "Max IOPS", value: 1000000, max: 1000000, unit: "IOPS" },
        { label: "Network Throughput", value: 100, max: 100, unit: "Gbps" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    },
    {
      id: "bms",
      name: "Bare Metal Server (BMS)",
      tagline: "Dedicated physical servers with cloud agility and bare-metal performance.",
      category: "Compute",
      icon: "cpu",
      color: "#FF0000",
      description: "Bare Metal Server (BMS) provides dedicated physical servers that combine the performance and security of on-premises hardware with the elasticity of cloud provisioning. Ideal for workloads requiring maximum compute density, low latency, or strict data isolation.",
      features: [
        "Dedicated physical hardware — no virtualization overhead",
        "Provisioned in minutes via automated deployment pipeline",
        "Integrated with VPC networking and EVS block storage",
        "Support for SR-IOV high-performance networking",
        "IPMI-based out-of-band management",
        "Compatible with enterprise software licensing (per-core, per-socket)"
      ],
      useCases: [
        "High-frequency trading and financial analytics",
        "Large-scale database clusters (Oracle RAC, SAP HANA)",
        "Regulatory-compliant workloads requiring hardware isolation",
        "High-performance computing (HPC) and scientific simulation",
        "Big data processing with local NVMe storage"
      ],
      specs: [
        { label: "CPU", value: "Dual Intel/Kunpeng Xeon, up to 128 cores" },
        { label: "Memory", value: "Up to 3 TB DDR4 ECC" },
        { label: "Local Storage", value: "Up to 12 × 3.84 TB NVMe SSD" },
        { label: "Network", value: "25/100 GbE" }
      ],
      metrics: [
        { label: "CPU Performance", value: 95, max: 100, unit: "%" },
        { label: "Memory Bandwidth", value: 300, max: 300, unit: "GB/s" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    },
    {
      id: "autoscaling",
      name: "Auto Scaling",
      tagline: "Automatically adjust compute capacity to match real-time demand.",
      category: "Compute",
      icon: "trending-up",
      color: "#FF0000",
      description: "Auto Scaling continuously monitors your application load and automatically adds or removes ECS instances to maintain performance and minimize cost. Define scaling policies based on metrics, schedules, or custom triggers — ensuring your infrastructure always matches demand.",
      features: [
        "Metric-based, schedule-based, and manual scaling policies",
        "Integration with ELB for seamless traffic distribution",
        "Cooldown periods and health check-based instance replacement",
        "Support for mixed instance types and Spot instances",
        "Lifecycle hooks for custom initialization and termination logic",
        "Scaling notifications via SMN"
      ],
      useCases: [
        "E-commerce platforms with seasonal traffic spikes",
        "Media streaming with unpredictable viewer surges",
        "Batch processing jobs with variable compute requirements",
        "Microservices architectures requiring dynamic scaling"
      ],
      specs: [
        { label: "Min Instances", value: "0" },
        { label: "Max Instances", value: "2,000 per group" },
        { label: "Scale-Out Time", value: "< 3 minutes" },
        { label: "Policies per Group", value: "Up to 50" }
      ],
      metrics: [
        { label: "Scale-Out Speed", value: 85, max: 100, unit: "%" },
        { label: "Policy Accuracy", value: 99, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    },
    {
      id: "functiongraph",
      name: "FunctionGraph",
      tagline: "Run serverless functions without managing infrastructure.",
      category: "Compute",
      icon: "zap",
      color: "#FF0000",
      description: "FunctionGraph is a serverless compute service that lets you run event-driven code without provisioning or managing servers. Pay only for the compute time consumed — with automatic scaling from zero to thousands of concurrent executions.",
      features: [
        "Supports Python, Node.js, Java, Go, PHP, and custom runtimes",
        "Event triggers: API Gateway, OBS, DMS, Timer, and more",
        "Automatic scaling from 0 to 10,000+ concurrent instances",
        "Built-in monitoring, logging, and distributed tracing",
        "VPC integration for secure access to private resources",
        "Cold-start optimization with pre-provisioned concurrency"
      ],
      useCases: [
        "Real-time file processing and ETL pipelines",
        "Backend APIs for mobile and web applications",
        "IoT data ingestion and processing",
        "Scheduled automation and batch jobs",
        "Webhook handlers and event-driven integrations"
      ],
      specs: [
        { label: "Memory", value: "128 MB – 10 GB per function" },
        { label: "Timeout", value: "Up to 900 seconds" },
        { label: "Concurrency", value: "Up to 10,000 per function" },
        { label: "Free Tier", value: "1M requests/month" }
      ],
      metrics: [
        { label: "Cold Start Latency", value: 70, max: 100, unit: "ms (avg)" },
        { label: "Throughput", value: 90, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.95, max: 100, unit: "%" }
      ]
    },
    {
      id: "ims",
      name: "Image Management Service (IMS)",
      tagline: "Create, manage, and share custom server images at scale.",
      category: "Compute",
      icon: "image",
      color: "#FF0000",
      description: "Image Management Service (IMS) enables you to create custom images from existing ECS instances or import images from external sources. Standardize your deployment baseline, accelerate provisioning, and ensure consistency across all environments.",
      features: [
        "Create images from running ECS instances or data disks",
        "Import custom images (VMDK, VHD, QCOW2, RAW formats)",
        "Share images across accounts and regions",
        "Encryption at rest using DEW-managed keys",
        "Image replication for disaster recovery",
        "Integrated with Auto Scaling for rapid fleet provisioning"
      ],
      useCases: [
        "Golden image management for enterprise OS baselines",
        "Rapid deployment of pre-configured application stacks",
        "Disaster recovery and cross-region replication",
        "Dev/test environment standardization"
      ],
      specs: [
        { label: "Max Image Size", value: "1 TB" },
        { label: "Supported Formats", value: "VMDK, VHD, QCOW2, RAW, ISO" },
        { label: "Max Images per Account", value: "500" },
        { label: "Transfer Speed", value: "Up to 10 Gbps" }
      ],
      metrics: [
        { label: "Import Speed", value: 80, max: 100, unit: "%" },
        { label: "Storage Efficiency", value: 92, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    },
    {
      id: "deh",
      name: "Dedicated Host (DeH)",
      tagline: "Physically isolated compute resources for compliance and licensing.",
      category: "Compute",
      icon: "lock",
      color: "#FF0000",
      description: "Dedicated Host (DeH) provides dedicated physical servers exclusively for your use, enabling you to run ECS instances with full hardware isolation. Ideal for regulatory compliance, BYOL software licensing, and workloads requiring predictable performance.",
      features: [
        "Full physical isolation — no resource sharing with other tenants",
        "Bring Your Own License (BYOL) support for Windows Server, SQL Server",
        "Flexible ECS instance placement on dedicated hardware",
        "Affinity and anti-affinity rules for HA deployments",
        "Integrated with VPC, EVS, and IMS",
        "Detailed host-level monitoring and utilization metrics"
      ],
      useCases: [
        "BYOL software licensing (Windows Server, Oracle, SQL Server)",
        "Financial services regulatory compliance",
        "Healthcare data sovereignty requirements",
        "High-security government workloads"
      ],
      specs: [
        { label: "Host Types", value: "General, Memory-Optimized, GPU" },
        { label: "Max vCPUs per Host", value: "Up to 480 vCPUs" },
        { label: "Max Memory per Host", value: "Up to 6 TB" },
        { label: "Tenancy", value: "Single-tenant dedicated" }
      ],
      metrics: [
        { label: "Isolation Level", value: 100, max: 100, unit: "%" },
        { label: "Resource Utilization", value: 88, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    }
  ],

  storage: [
    {
      id: "obs",
      name: "Object Storage Service (OBS)",
      tagline: "Infinitely scalable, durable, and secure object storage for any data type.",
      category: "Storage",
      icon: "archive",
      color: "#0A7CFF",
      description: "Object Storage Service (OBS) provides massively scalable, highly durable object storage for unstructured data. With 99.999999999% (11 nines) data durability, OBS is the foundation for data lakes, backup archives, static website hosting, and big data analytics.",
      features: [
        "11 nines (99.999999999%) data durability via erasure coding",
        "Multi-AZ redundancy for 99.995% availability",
        "S3-compatible API for seamless application migration",
        "Lifecycle policies for automated tiering to cold storage",
        "Server-side encryption with KMS-managed keys",
        "Event notifications for object operations via SMN"
      ],
      useCases: [
        "Data lake storage for big data analytics",
        "Backup and archive for on-premises and cloud workloads",
        "Static website and CDN origin storage",
        "AI/ML training dataset storage",
        "Log aggregation and compliance archiving"
      ],
      specs: [
        { label: "Durability", value: "99.999999999% (11 nines)" },
        { label: "Availability", value: "99.995%" },
        { label: "Max Object Size", value: "48.8 TB" },
        { label: "Max Buckets", value: "100 per account" }
      ],
      metrics: [
        { label: "Data Durability", value: 99.999, max: 100, unit: "%" },
        { label: "Read Throughput", value: 90, max: 100, unit: "GB/s" },
        { label: "Availability SLA", value: 99.995, max: 100, unit: "%" }
      ]
    },
    {
      id: "evs",
      name: "Elastic Volume Service (EVS)",
      tagline: "High-performance persistent block storage for cloud servers.",
      category: "Storage",
      icon: "hard-drive",
      color: "#0A7CFF",
      description: "Elastic Volume Service (EVS) provides persistent, high-performance block storage that can be attached to ECS and BMS instances. With multiple volume types ranging from ultra-high IOPS SSD to cost-effective HDD, EVS supports the full spectrum of enterprise storage requirements.",
      features: [
        "Ultra-high I/O SSD: up to 128,000 IOPS and 1 GB/s throughput",
        "General-purpose SSD and HDD tiers for cost optimization",
        "Online resize — expand volumes without downtime",
        "Snapshot-based backup and point-in-time recovery",
        "Encryption at rest with DEW integration",
        "Multi-attach support for shared block storage"
      ],
      useCases: [
        "Database storage (MySQL, PostgreSQL, Oracle)",
        "Enterprise application data volumes",
        "Boot volumes for ECS instances",
        "High-performance analytics workloads",
        "Shared storage for clustered applications"
      ],
      specs: [
        { label: "Max IOPS", value: "128,000 IOPS (Ultra-High I/O)" },
        { label: "Max Throughput", value: "1 GB/s per volume" },
        { label: "Max Volume Size", value: "32 TB" },
        { label: "Latency", value: "< 1 ms (Ultra-High I/O)" }
      ],
      metrics: [
        { label: "Max IOPS", value: 128000, max: 128000, unit: "IOPS" },
        { label: "Throughput", value: 85, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    },
    {
      id: "sfs",
      name: "Scalable File Service (SFS)",
      tagline: "Fully managed NAS file systems with elastic capacity and high throughput.",
      category: "Storage",
      icon: "folder",
      color: "#0A7CFF",
      description: "Scalable File Service (SFS) provides fully managed, shared NFS/CIFS file systems that can be mounted by multiple ECS instances simultaneously. SFS Turbo delivers sub-millisecond latency and up to 320 GB/s throughput for latency-sensitive enterprise applications.",
      features: [
        "NFS v3/v4 and CIFS protocol support",
        "Elastic capacity scaling from 10 GB to 1 PB",
        "SFS Turbo: sub-millisecond latency, up to 320 GB/s",
        "Multi-AZ deployment for high availability",
        "Access control via VPC security groups and IAM",
        "Integrated backup via CBR"
      ],
      useCases: [
        "Content management and media asset storage",
        "Enterprise application shared data directories",
        "Container persistent volume storage",
        "High-performance computing (HPC) scratch storage",
        "DevOps shared build artifact repositories"
      ],
      specs: [
        { label: "Max Capacity", value: "1 PB (SFS) / 320 TB (SFS Turbo)" },
        { label: "Max Throughput", value: "320 GB/s (SFS Turbo)" },
        { label: "Latency", value: "< 1 ms (SFS Turbo)" },
        { label: "Protocols", value: "NFS v3/v4, CIFS/SMB" }
      ],
      metrics: [
        { label: "Throughput", value: 320, max: 320, unit: "GB/s" },
        { label: "Latency", value: 95, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    },
    {
      id: "cbr",
      name: "Cloud Backup and Recovery (CBR)",
      tagline: "Centralized backup management for cloud and on-premises resources.",
      category: "Storage",
      icon: "shield",
      color: "#0A7CFF",
      description: "Cloud Backup and Recovery (CBR) provides a unified backup service for ECS instances, EVS volumes, SFS file systems, and on-premises servers. With policy-based automation, cross-region replication, and instant recovery, CBR ensures your data is always protected.",
      features: [
        "Policy-based automated backup scheduling",
        "Application-consistent backups for databases and VMs",
        "Cross-region backup replication for DR",
        "Instant recovery — restore to a new ECS in minutes",
        "Incremental backups to minimize storage consumption",
        "Backup vault encryption with DEW-managed keys"
      ],
      useCases: [
        "Enterprise data protection and compliance",
        "Disaster recovery for critical applications",
        "Database point-in-time recovery",
        "Ransomware protection with immutable backups",
        "Dev/test environment cloning from production backups"
      ],
      specs: [
        { label: "RPO", value: "As low as 1 hour" },
        { label: "RTO", value: "< 30 minutes (instant restore)" },
        { label: "Retention", value: "Up to 10 years" },
        { label: "Max Backup Size", value: "Unlimited" }
      ],
      metrics: [
        { label: "Recovery Speed", value: 88, max: 100, unit: "%" },
        { label: "Data Integrity", value: 99.999, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    }
  ],

  networking: [
    {
      id: "vpc",
      name: "Virtual Private Cloud (VPC)",
      tagline: "Isolated, fully customizable private networks within MEEZA Cloud Stack.",
      category: "Networking",
      icon: "network",
      color: "#00B4D8",
      description: "Virtual Private Cloud (VPC) provides a logically isolated, software-defined network environment within MEEZA Cloud Stack. Define your own IP address ranges, subnets, routing tables, and security groups to build a network topology that mirrors your on-premises architecture.",
      features: [
        "Custom CIDR blocks and subnet segmentation",
        "Security groups and network ACLs for granular traffic control",
        "VPC Peering for inter-VPC connectivity without internet exposure",
        "VPC Flow Logs for network traffic visibility and auditing",
        "IPv4 and IPv6 dual-stack support",
        "Integration with Direct Connect and VPN for hybrid connectivity"
      ],
      useCases: [
        "Multi-tier application network isolation (web, app, DB tiers)",
        "Compliance-driven network segmentation",
        "Hybrid cloud network extension from on-premises",
        "Multi-tenant SaaS platform network isolation",
        "Secure development and production environment separation"
      ],
      specs: [
        { label: "Max VPCs per Account", value: "5 (default, extendable)" },
        { label: "Max Subnets per VPC", value: "200" },
        { label: "Max Security Groups", value: "100 per account" },
        { label: "Bandwidth", value: "Up to 100 Gbps" }
      ],
      metrics: [
        { label: "Network Latency", value: 95, max: 100, unit: "%" },
        { label: "Packet Loss Rate", value: 0.01, max: 1, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    },
    {
      id: "elb",
      name: "Elastic Load Balance (ELB)",
      tagline: "Distribute incoming traffic across multiple backend servers for high availability.",
      category: "Networking",
      icon: "git-branch",
      color: "#00B4D8",
      description: "Elastic Load Balance (ELB) automatically distributes incoming application traffic across multiple backend servers, ensuring high availability and fault tolerance. Supports Layer 4 (TCP/UDP) and Layer 7 (HTTP/HTTPS) load balancing with advanced traffic management features.",
      features: [
        "Layer 4 (TCP/UDP) and Layer 7 (HTTP/HTTPS) load balancing",
        "SSL/TLS termination with certificate management",
        "Content-based routing: URL path, host header, HTTP method",
        "Health checks with automatic unhealthy backend removal",
        "Session persistence (cookie-based and source IP)",
        "Integration with WAF for application security"
      ],
      useCases: [
        "Web application high availability and horizontal scaling",
        "API gateway traffic distribution",
        "Blue-green and canary deployment traffic splitting",
        "SSL offloading for backend performance optimization",
        "Multi-zone active-active disaster recovery"
      ],
      specs: [
        { label: "Max Connections", value: "200 million concurrent" },
        { label: "New Connections/sec", value: "Up to 10 million" },
        { label: "Throughput", value: "Up to 100 Gbps" },
        { label: "SSL Ciphers", value: "TLS 1.0–1.3" }
      ],
      metrics: [
        { label: "Throughput", value: 100, max: 100, unit: "Gbps" },
        { label: "Request Latency", value: 90, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    },
    {
      id: "directconnect",
      name: "Direct Connect",
      tagline: "Establish dedicated, high-bandwidth connections to MEEZA Cloud Stack.",
      category: "Networking",
      icon: "link",
      color: "#00B4D8",
      description: "Direct Connect provides dedicated, private network connections between your on-premises data center and MEEZA Cloud Stack. Bypass the public internet for consistent network performance, lower latency, and enhanced security for hybrid cloud workloads.",
      features: [
        "Dedicated fiber connections: 1 Gbps to 100 Gbps",
        "Sub-10ms latency between on-premises and cloud",
        "Redundant connections for 99.99% availability",
        "VLAN-based logical isolation for multiple connections",
        "BGP dynamic routing for automatic failover",
        "Integration with Enterprise Router for multi-VPC connectivity"
      ],
      useCases: [
        "Hybrid cloud data synchronization and migration",
        "Latency-sensitive financial trading applications",
        "Large-scale data transfer to OBS (data lake ingestion)",
        "Disaster recovery with real-time data replication",
        "Regulatory compliance requiring private network connectivity"
      ],
      specs: [
        { label: "Bandwidth Options", value: "1, 10, 40, 100 Gbps" },
        { label: "Latency", value: "< 10 ms (typical)" },
        { label: "Redundancy", value: "Dual-path active-active" },
        { label: "Protocol", value: "BGP, Static Routing" }
      ],
      metrics: [
        { label: "Bandwidth", value: 100, max: 100, unit: "Gbps" },
        { label: "Latency Performance", value: 98, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    },
    {
      id: "vpn",
      name: "Virtual Private Network (VPN)",
      tagline: "Secure IPsec VPN tunnels connecting your data center to the cloud.",
      category: "Networking",
      icon: "shield-check",
      color: "#00B4D8",
      description: "Virtual Private Network (VPN) establishes encrypted IPsec tunnels between your on-premises network and MEEZA Cloud Stack VPCs. Ideal for organizations requiring secure hybrid connectivity without the cost of dedicated Direct Connect circuits.",
      features: [
        "IPsec IKEv1/IKEv2 with AES-256 encryption",
        "Policy-based and route-based VPN modes",
        "Active-active dual-tunnel configuration for HA",
        "BGP dynamic routing support",
        "Bandwidth up to 1 Gbps per tunnel",
        "Integration with Enterprise Router for hub-and-spoke topologies"
      ],
      useCases: [
        "Branch office connectivity to cloud resources",
        "Remote access VPN for distributed workforces",
        "Hybrid cloud connectivity for SME workloads",
        "Backup connectivity alongside Direct Connect",
        "Multi-site VPN mesh for distributed enterprise networks"
      ],
      specs: [
        { label: "Encryption", value: "AES-128/256, 3DES" },
        { label: "IKE Versions", value: "IKEv1, IKEv2" },
        { label: "Max Bandwidth", value: "1 Gbps per tunnel" },
        { label: "Max Tunnels", value: "Up to 50 per VPN gateway" }
      ],
      metrics: [
        { label: "Encryption Strength", value: 100, max: 100, unit: "%" },
        { label: "Tunnel Stability", value: 99.9, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.95, max: 100, unit: "%" }
      ]
    },
    {
      id: "enterpriserouter",
      name: "Enterprise Router",
      tagline: "Centrally connect and manage multiple VPCs and on-premises networks.",
      category: "Networking",
      icon: "router",
      color: "#00B4D8",
      description: "Enterprise Router provides a centralized, high-performance routing hub that connects multiple VPCs, Direct Connect connections, and VPN gateways in a hub-and-spoke topology. Simplify complex network architectures and reduce the number of peering connections required.",
      features: [
        "Hub-and-spoke topology for simplified multi-VPC connectivity",
        "Supports VPC attachments, Direct Connect, and VPN",
        "Route propagation and route table management",
        "Bandwidth up to 100 Gbps per attachment",
        "Cross-account VPC attachment support",
        "Flow log integration for traffic visibility"
      ],
      useCases: [
        "Large enterprise multi-VPC network consolidation",
        "Shared services VPC (DNS, security, monitoring) access",
        "Hybrid cloud hub connecting on-premises and cloud",
        "Multi-account network governance"
      ],
      specs: [
        { label: "Max Attachments", value: "200 per router" },
        { label: "Max Bandwidth", value: "100 Gbps per attachment" },
        { label: "Routing Tables", value: "Up to 10 per router" },
        { label: "Route Entries", value: "Up to 10,000" }
      ],
      metrics: [
        { label: "Routing Throughput", value: 100, max: 100, unit: "Gbps" },
        { label: "Convergence Time", value: 90, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    }
  ],

  security: [
    {
      id: "waf",
      name: "Web Application Firewall (WAF)",
      tagline: "Shield web applications against OWASP Top 10 and emerging threats 24/7.",
      category: "Security",
      icon: "shield-alert",
      color: "#E63946",
      description: "Web Application Firewall (WAF) protects web applications and APIs against SQL injection, XSS, CSRF, and other OWASP Top 10 vulnerabilities. With AI-powered threat detection and custom rule support, WAF provides comprehensive application-layer security.",
      features: [
        "OWASP Top 10 protection: SQLi, XSS, CSRF, RFI/LFI",
        "AI-powered bot management and credential stuffing prevention",
        "Custom rule engine for business-specific protection logic",
        "Rate limiting and DDoS mitigation at Layer 7",
        "SSL/TLS inspection with certificate management",
        "Real-time attack dashboards and detailed logging"
      ],
      useCases: [
        "E-commerce and financial web application protection",
        "API security for mobile and third-party integrations",
        "PCI-DSS compliance for cardholder data environments",
        "Protection against automated scraping and credential stuffing",
        "Zero-day vulnerability virtual patching"
      ],
      specs: [
        { label: "Max Throughput", value: "100 Gbps" },
        { label: "Rule Sets", value: "Built-in + Custom" },
        { label: "False Positive Rate", value: "< 0.01%" },
        { label: "Latency Added", value: "< 2 ms" }
      ],
      metrics: [
        { label: "Threat Detection Rate", value: 99.9, max: 100, unit: "%" },
        { label: "False Positive Rate", value: 1, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    },
    {
      id: "antiddos",
      name: "Anti-DDoS Service (AAD)",
      tagline: "Swiftly mitigate volumetric and application-layer DDoS attacks.",
      category: "Security",
      icon: "activity",
      color: "#E63946",
      description: "Anti-DDoS Service (AAD) provides always-on DDoS protection for MEEZA Cloud Stack resources. With Tbps-scale scrubbing capacity and sub-second attack detection, AAD ensures your services remain available even under the most sophisticated distributed attacks.",
      features: [
        "Tbps-scale volumetric attack mitigation",
        "Sub-second attack detection and automatic mitigation",
        "Layer 3/4 and Layer 7 DDoS protection",
        "Traffic cleaning centers with global anycast routing",
        "Real-time attack visualization and reporting",
        "Customizable protection thresholds per IP"
      ],
      useCases: [
        "Online gaming platform protection",
        "Financial services infrastructure resilience",
        "Government and critical infrastructure protection",
        "E-commerce availability during peak events",
        "DNS infrastructure protection"
      ],
      specs: [
        { label: "Scrubbing Capacity", value: "Tbps scale" },
        { label: "Detection Time", value: "< 1 second" },
        { label: "Mitigation Time", value: "< 3 seconds" },
        { label: "Protection Scope", value: "L3/L4/L7" }
      ],
      metrics: [
        { label: "Attack Mitigation Rate", value: 99.99, max: 100, unit: "%" },
        { label: "Detection Speed", value: 99, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    },
    {
      id: "hss",
      name: "Host Security Service (HSS)",
      tagline: "Comprehensive asset management, intrusion detection, and vulnerability elimination.",
      category: "Security",
      icon: "monitor",
      color: "#E63946",
      description: "Host Security Service (HSS) provides comprehensive security for ECS and BMS instances, covering asset management, vulnerability scanning, intrusion detection, and compliance baseline checking. A lightweight agent delivers real-time visibility into host-level threats.",
      features: [
        "Real-time intrusion detection: webshell, brute force, rootkit",
        "Automated vulnerability scanning and patch management",
        "CIS benchmark compliance baseline checking",
        "File integrity monitoring (FIM) for critical system files",
        "Container security: image scanning and runtime protection",
        "Centralized security event dashboard and alerting"
      ],
      useCases: [
        "PCI-DSS and ISO 27001 compliance enforcement",
        "Ransomware detection and prevention on cloud hosts",
        "Container workload runtime security",
        "Privileged access monitoring and anomaly detection",
        "Automated vulnerability remediation workflows"
      ],
      specs: [
        { label: "Agent Overhead", value: "< 3% CPU, < 100 MB RAM" },
        { label: "Scan Frequency", value: "Real-time + scheduled" },
        { label: "CVE Database", value: "Updated daily" },
        { label: "Supported OS", value: "Linux, Windows" }
      ],
      metrics: [
        { label: "Threat Detection Rate", value: 98.5, max: 100, unit: "%" },
        { label: "False Positive Rate", value: 2, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    },
    {
      id: "secmaster",
      name: "SecMaster",
      tagline: "Intelligent, next-generation cloud-native security operations center.",
      category: "Security",
      icon: "eye",
      color: "#E63946",
      description: "SecMaster is a unified security operations platform that aggregates security events from across your MEEZA Cloud Stack environment. With AI-powered threat correlation, automated playbooks, and compliance reporting, SecMaster transforms your security posture from reactive to proactive.",
      features: [
        "Unified security event aggregation from 40+ cloud services",
        "AI-powered threat correlation and attack chain visualization",
        "Automated incident response playbooks (SOAR)",
        "Compliance reporting: PCI-DSS, ISO 27001, GDPR, MLPS",
        "Threat intelligence integration with global IOC feeds",
        "Security score and risk posture dashboard"
      ],
      useCases: [
        "Enterprise SOC consolidation and automation",
        "Multi-cloud security visibility and governance",
        "Regulatory compliance evidence collection",
        "Advanced persistent threat (APT) detection",
        "Security incident response orchestration"
      ],
      specs: [
        { label: "Events/Second", value: "Up to 1 million EPS" },
        { label: "Data Retention", value: "Up to 180 days hot, 1 year cold" },
        { label: "MTTD", value: "< 5 minutes" },
        { label: "Playbooks", value: "100+ pre-built templates" }
      ],
      metrics: [
        { label: "Event Correlation", value: 97, max: 100, unit: "%" },
        { label: "MTTD Improvement", value: 85, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    }
  ],

  databases: [
    {
      id: "gaussdb",
      name: "GaussDB",
      tagline: "Enterprise-grade, distributed relational database with HTAP capabilities.",
      category: "Databases",
      icon: "database",
      color: "#7B2FBE",
      description: "GaussDB is Huawei's enterprise-grade distributed relational database, designed for mission-critical OLTP and HTAP workloads. With a distributed architecture supporting up to petabyte-scale data, GaussDB delivers Oracle-compatible SQL, high availability, and linear scalability.",
      features: [
        "Oracle and MySQL compatibility for seamless migration",
        "Distributed HTAP: OLTP and OLAP in a single engine",
        "Automatic sharding and elastic scale-out",
        "99.9999% (six nines) high availability with automatic failover",
        "Row-level security and transparent data encryption",
        "AI-powered query optimizer for adaptive performance"
      ],
      useCases: [
        "Core banking and financial transaction processing",
        "Government and enterprise ERP systems",
        "Telecom BSS/OSS billing platforms",
        "Real-time analytics on operational data",
        "Oracle database migration to cloud-native platform"
      ],
      specs: [
        { label: "Max Nodes", value: "256 data nodes" },
        { label: "Max Data Volume", value: "Petabyte scale" },
        { label: "Availability", value: "99.9999% (six nines)" },
        { label: "Compatibility", value: "Oracle, MySQL, PostgreSQL" }
      ],
      metrics: [
        { label: "TPC-C Performance", value: 95, max: 100, unit: "%" },
        { label: "Query Throughput", value: 92, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.9999, max: 100, unit: "%" }
      ]
    },
    {
      id: "taurusdb",
      name: "TaurusDB",
      tagline: "MySQL-compatible enterprise database with cloud-native distributed architecture.",
      category: "Databases",
      icon: "database",
      color: "#7B2FBE",
      description: "TaurusDB is a MySQL-compatible, cloud-native distributed relational database that decouples compute from storage for independent scaling. With up to 128 read replicas, sub-second failover, and 7× the performance of standard MySQL, TaurusDB is ideal for high-concurrency internet applications.",
      features: [
        "100% MySQL 5.7/8.0 protocol and syntax compatibility",
        "Compute-storage separation for independent scaling",
        "Up to 128 read replicas with automatic load balancing",
        "Sub-second automatic failover with zero data loss",
        "Shared distributed storage: 3-way replication, 6 copies",
        "Online DDL operations without table locking"
      ],
      useCases: [
        "High-concurrency web and mobile application backends",
        "SaaS platform multi-tenant databases",
        "Read-heavy analytics on operational MySQL data",
        "E-commerce order and inventory management",
        "Gaming platform leaderboard and session storage"
      ],
      specs: [
        { label: "Max Storage", value: "128 TB per instance" },
        { label: "Max Read Replicas", value: "128" },
        { label: "Failover Time", value: "< 10 seconds" },
        { label: "Performance vs MySQL", value: "Up to 7× faster" }
      ],
      metrics: [
        { label: "Read Performance", value: 95, max: 100, unit: "%" },
        { label: "Write Performance", value: 88, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    },
    {
      id: "geminidb",
      name: "GeminiDB",
      tagline: "Cloud-native multi-model NoSQL database compatible with Redis, Cassandra, and MongoDB.",
      category: "Databases",
      icon: "layers",
      color: "#7B2FBE",
      description: "GeminiDB is a cloud-native, multi-model NoSQL database service compatible with mainstream NoSQL protocols including Redis, Cassandra, InfluxDB, and MongoDB. A shared distributed storage engine provides consistent performance and high availability across all data models.",
      features: [
        "Multi-model: Redis, Cassandra, InfluxDB, MongoDB APIs",
        "Shared distributed storage engine for all models",
        "Sub-millisecond read latency for Redis-compatible workloads",
        "Automatic data partitioning and rebalancing",
        "Cross-AZ high availability with automatic failover",
        "Time-series data optimization for IoT and monitoring"
      ],
      useCases: [
        "Session management and real-time caching (Redis)",
        "IoT time-series data storage and analytics (InfluxDB)",
        "Wide-column data for recommendation engines (Cassandra)",
        "Document storage for content management (MongoDB)",
        "Real-time leaderboards and gaming data"
      ],
      specs: [
        { label: "Max Nodes", value: "Up to 200 nodes" },
        { label: "Read Latency", value: "< 1 ms (Redis mode)" },
        { label: "Max Storage", value: "Petabyte scale" },
        { label: "Protocols", value: "Redis, Cassandra, InfluxDB, MongoDB" }
      ],
      metrics: [
        { label: "Read Latency", value: 98, max: 100, unit: "%" },
        { label: "Write Throughput", value: 90, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    },
    {
      id: "dcs",
      name: "Distributed Cache Service (DCS)",
      tagline: "Fully managed, high-performance in-memory caching compatible with Redis.",
      category: "Databases",
      icon: "zap",
      color: "#7B2FBE",
      description: "Distributed Cache Service (DCS) provides fully managed Redis and Memcached instances with enterprise-grade high availability, security, and monitoring. Eliminate the operational burden of managing cache clusters while achieving microsecond-latency data access.",
      features: [
        "Redis 3.0/4.0/5.0/6.0 compatibility",
        "Master-standby, cluster, and read-replica topologies",
        "Automatic failover with < 30 second RTO",
        "Data persistence: RDB snapshots and AOF logging",
        "SSL encryption and VPC isolation",
        "Built-in monitoring with 50+ metrics"
      ],
      useCases: [
        "Application session management and user authentication",
        "Database query result caching for performance acceleration",
        "Real-time pub/sub messaging and event streaming",
        "Rate limiting and API throttling",
        "Shopping cart and temporary data storage"
      ],
      specs: [
        { label: "Max Memory", value: "Up to 1 TB per instance" },
        { label: "Max Connections", value: "100,000 per instance" },
        { label: "Latency", value: "< 1 ms (P99)" },
        { label: "Throughput", value: "Up to 10M ops/sec" }
      ],
      metrics: [
        { label: "Cache Hit Rate", value: 95, max: 100, unit: "%" },
        { label: "Latency Performance", value: 99, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    }
  ],

  containers: [
    {
      id: "cce",
      name: "Cloud Container Engine (CCE)",
      tagline: "Enterprise-class managed Kubernetes service for production workloads.",
      category: "Containers",
      icon: "box",
      color: "#06B6D4",
      description: "Cloud Container Engine (CCE) is a fully managed, enterprise-grade Kubernetes service that simplifies the deployment, management, and scaling of containerized applications. With automated cluster operations, deep integration with MEEZA Cloud Stack services, and multi-AZ high availability, CCE is the foundation for cloud-native application delivery.",
      features: [
        "Fully managed Kubernetes control plane with automated upgrades",
        "Multi-AZ cluster deployment for production resilience",
        "Auto-scaling: Cluster Autoscaler and HPA/VPA support",
        "Integrated with EVS, OBS, SFS for persistent storage",
        "Native GPU scheduling for AI/ML workloads",
        "Service mesh integration (Istio) for microservices governance"
      ],
      useCases: [
        "Microservices application deployment and lifecycle management",
        "CI/CD pipeline integration for continuous delivery",
        "AI/ML model training and inference at scale",
        "Multi-tenant SaaS platform hosting",
        "Stateful application migration to containers"
      ],
      specs: [
        { label: "Max Nodes per Cluster", value: "2,000" },
        { label: "Kubernetes Versions", value: "Latest 3 stable versions" },
        { label: "Control Plane SLA", value: "99.95%" },
        { label: "Node Types", value: "ECS, BMS, GPU" }
      ],
      metrics: [
        { label: "Cluster Provisioning", value: 90, max: 100, unit: "%" },
        { label: "Pod Scheduling Speed", value: 95, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.95, max: 100, unit: "%" }
      ]
    },
    {
      id: "cci",
      name: "Cloud Container Instance (CCI)",
      tagline: "Serverless container execution without cluster management overhead.",
      category: "Containers",
      icon: "package",
      color: "#06B6D4",
      description: "Cloud Container Instance (CCI) provides a serverless container runtime where you run containers without managing underlying nodes or clusters. Pay only for the CPU and memory consumed during execution — ideal for bursty, event-driven, and batch container workloads.",
      features: [
        "Serverless: no node management or cluster provisioning",
        "Kubernetes-compatible API for seamless workload migration",
        "Second-level container startup with pre-warmed infrastructure",
        "Automatic scaling from 0 to thousands of pods",
        "Integrated with VPC for secure private network access",
        "GPU container support for AI inference workloads"
      ],
      useCases: [
        "Batch data processing and ETL jobs",
        "Event-driven container workloads",
        "CI/CD build and test execution environments",
        "AI model inference with GPU acceleration",
        "Development and testing without cluster overhead"
      ],
      specs: [
        { label: "Max vCPUs per Pod", value: "72 vCPUs" },
        { label: "Max Memory per Pod", value: "512 GB" },
        { label: "Startup Time", value: "< 3 seconds" },
        { label: "Billing Granularity", value: "Per second" }
      ],
      metrics: [
        { label: "Startup Speed", value: 95, max: 100, unit: "%" },
        { label: "Resource Efficiency", value: 92, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.95, max: 100, unit: "%" }
      ]
    },
    {
      id: "swr",
      name: "SoftWare Repository for Container (SWR)",
      tagline: "Secure, private container image registry with vulnerability scanning.",
      category: "Containers",
      icon: "git-merge",
      color: "#06B6D4",
      description: "SoftWare Repository for Container (SWR) provides a fully managed, private container image registry with enterprise-grade security features. Store, manage, and distribute Docker and OCI container images with built-in vulnerability scanning and access control.",
      features: [
        "Private Docker and OCI image registry",
        "Automated vulnerability scanning on push",
        "Fine-grained IAM-based access control",
        "Image replication across regions for DR",
        "Webhook triggers for CI/CD pipeline integration",
        "Image signing and provenance verification"
      ],
      useCases: [
        "Enterprise container image lifecycle management",
        "Secure image distribution for multi-team organizations",
        "CI/CD pipeline integration for automated image builds",
        "Compliance-driven image vulnerability management",
        "Air-gapped environment container image hosting"
      ],
      specs: [
        { label: "Max Image Size", value: "Unlimited" },
        { label: "Max Repositories", value: "Unlimited" },
        { label: "Scan Engine", value: "Trivy + proprietary CVE DB" },
        { label: "Protocols", value: "Docker Registry v2, OCI" }
      ],
      metrics: [
        { label: "Push/Pull Speed", value: 90, max: 100, unit: "%" },
        { label: "Scan Accuracy", value: 97, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    }
  ],

  ai: [
    {
      id: "modelarts",
      name: "ModelArts",
      tagline: "One-stop AI development platform for building, training, and deploying ML models.",
      category: "AI & Analytics",
      icon: "brain",
      color: "#F59E0B",
      description: "ModelArts is Huawei's comprehensive AI development platform that covers the full machine learning lifecycle — from data labeling and model training to deployment and monitoring. With built-in AutoML, distributed training on Ascend NPUs, and model governance, ModelArts accelerates AI innovation for enterprise teams.",
      features: [
        "Integrated data labeling, preprocessing, and feature engineering",
        "Distributed training on Ascend NPU, GPU, and CPU clusters",
        "AutoML for automated hyperparameter optimization",
        "One-click model deployment to real-time and batch inference",
        "Model monitoring with drift detection and retraining triggers",
        "Model registry and versioning for MLOps governance"
      ],
      useCases: [
        "Computer vision model development (object detection, classification)",
        "NLP model fine-tuning and deployment",
        "Predictive maintenance and anomaly detection",
        "Recommendation system development",
        "Large language model (LLM) fine-tuning on-premises"
      ],
      specs: [
        { label: "Training Frameworks", value: "TensorFlow, PyTorch, MindSpore, MXNet" },
        { label: "Max Training Nodes", value: "1,024 Ascend NPU nodes" },
        { label: "Inference Latency", value: "< 10 ms (real-time)" },
        { label: "AutoML", value: "NAS, HPO, feature selection" }
      ],
      metrics: [
        { label: "Training Efficiency", value: 92, max: 100, unit: "%" },
        { label: "Inference Throughput", value: 88, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.95, max: 100, unit: "%" }
      ]
    },
    {
      id: "dataarts",
      name: "DataArts Studio",
      tagline: "Unified data development, governance, and operations platform.",
      category: "AI & Analytics",
      icon: "bar-chart",
      color: "#F59E0B",
      description: "DataArts Studio is a comprehensive data intelligence platform that integrates data integration, data development, data governance, and data services in a single unified workspace. Enable your data engineers and analysts to build enterprise data lakes, data warehouses, and data marts with built-in data quality and lineage tracking.",
      features: [
        "200+ built-in data connectors for heterogeneous source integration",
        "Visual ETL/ELT workflow designer with drag-and-drop interface",
        "Data catalog with automated metadata discovery and tagging",
        "Data quality rules engine with automated monitoring",
        "End-to-end data lineage tracking and impact analysis",
        "Data service API publishing for self-service data access"
      ],
      useCases: [
        "Enterprise data lake construction and governance",
        "Data warehouse migration and modernization",
        "Regulatory data lineage and compliance reporting",
        "Self-service analytics enablement for business users",
        "Real-time data pipeline development for operational analytics"
      ],
      specs: [
        { label: "Data Connectors", value: "200+ sources and targets" },
        { label: "Max Pipeline Throughput", value: "100 GB/s" },
        { label: "Metadata Objects", value: "Billions of assets" },
        { label: "Data Quality Rules", value: "500+ built-in templates" }
      ],
      metrics: [
        { label: "Integration Speed", value: 90, max: 100, unit: "%" },
        { label: "Data Quality Score", value: 95, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    },
    {
      id: "mrs",
      name: "MapReduce Service (MRS)",
      tagline: "Run open-source big data analytics on high-availability managed clusters.",
      category: "AI & Analytics",
      icon: "trending-up",
      color: "#F59E0B",
      description: "MapReduce Service (MRS) provides fully managed clusters for running open-source big data frameworks including Hadoop, Spark, Hive, HBase, Flink, and Kafka. Eliminate the complexity of cluster operations while retaining full compatibility with the open-source ecosystem.",
      features: [
        "Managed clusters: Hadoop, Spark, Hive, HBase, Flink, Kafka",
        "Auto-scaling based on YARN queue utilization",
        "Kerberos authentication and data encryption at rest and in transit",
        "Integration with OBS for decoupled compute-storage architecture",
        "Multi-AZ cluster deployment for production resilience",
        "Unified monitoring with Grafana dashboards"
      ],
      useCases: [
        "Enterprise data lake analytics on Hadoop/Spark",
        "Real-time stream processing with Apache Flink",
        "Log analytics and operational intelligence",
        "Machine learning feature engineering at scale",
        "Data warehouse ETL processing"
      ],
      specs: [
        { label: "Max Cluster Size", value: "10,000 nodes" },
        { label: "Supported Frameworks", value: "Hadoop, Spark, Flink, Kafka, HBase" },
        { label: "Storage Integration", value: "OBS, HDFS, EVS" },
        { label: "Security", value: "Kerberos, LDAP, TLS" }
      ],
      metrics: [
        { label: "Processing Throughput", value: 92, max: 100, unit: "%" },
        { label: "Cluster Utilization", value: 85, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.9, max: 100, unit: "%" }
      ]
    },
    {
      id: "dws",
      name: "Data Warehouse Service (DWS)",
      tagline: "Market-leading cloud data warehouse with petabyte-scale analytics performance.",
      category: "AI & Analytics",
      icon: "database",
      color: "#F59E0B",
      description: "Data Warehouse Service (DWS) is a fully managed, massively parallel processing (MPP) cloud data warehouse based on the GaussDB(DWS) engine. With columnar storage, vectorized execution, and AI-powered query optimization, DWS delivers sub-second query response times on petabyte-scale datasets.",
      features: [
        "MPP architecture with columnar storage and vectorized execution",
        "AI-powered query optimizer with adaptive plan selection",
        "Elastic scale-out: add nodes without downtime",
        "Standard SQL with advanced analytics: window functions, UDFs",
        "Automatic data tiering to OBS cold storage",
        "Built-in data masking and row-level security"
      ],
      useCases: [
        "Enterprise business intelligence and reporting",
        "Customer 360 analytics and segmentation",
        "Financial risk modeling and regulatory reporting",
        "IoT time-series analytics at petabyte scale",
        "Real-time operational analytics (HTAP)"
      ],
      specs: [
        { label: "Max Storage", value: "Petabyte scale" },
        { label: "Max Nodes", value: "256 nodes per cluster" },
        { label: "Query Performance", value: "Sub-second on PB data" },
        { label: "Compatibility", value: "PostgreSQL, Hive, Spark SQL" }
      ],
      metrics: [
        { label: "Query Performance", value: 94, max: 100, unit: "%" },
        { label: "Storage Compression", value: 80, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.9, max: 100, unit: "%" }
      ]
    }
  ],

  management: [
    {
      id: "iam",
      name: "Identity and Access Management (IAM)",
      tagline: "Securely manage user identities and fine-grained access to cloud resources.",
      category: "Management",
      icon: "user-check",
      color: "#10B981",
      description: "Identity and Access Management (IAM) provides centralized identity management and fine-grained access control for all MEEZA Cloud Stack resources. Define users, groups, roles, and policies to enforce the principle of least privilege across your entire cloud estate.",
      features: [
        "Fine-grained policy-based access control (PBAC)",
        "Multi-factor authentication (MFA) with TOTP and hardware tokens",
        "Federation with enterprise IdP: LDAP, AD, SAML 2.0, OIDC",
        "Service accounts and temporary credentials via STS",
        "Permission boundary policies for delegated administration",
        "Comprehensive audit trail via Cloud Trace Service (CTS)"
      ],
      useCases: [
        "Enterprise SSO integration with Active Directory",
        "Developer team permission management for DevOps",
        "Compliance-driven least-privilege access enforcement",
        "Cross-account resource access for multi-account organizations",
        "Service-to-service authentication for microservices"
      ],
      specs: [
        { label: "Max Users", value: "Unlimited" },
        { label: "Max Policies", value: "200 per account" },
        { label: "MFA Methods", value: "TOTP, SMS, Hardware Token" },
        { label: "Federation", value: "SAML 2.0, OIDC, LDAP" }
      ],
      metrics: [
        { label: "Auth Latency", value: 98, max: 100, unit: "%" },
        { label: "Policy Evaluation Speed", value: 99, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    },
    {
      id: "cloudeye",
      name: "Cloud Eye",
      tagline: "Comprehensive monitoring and alerting for all cloud resources and applications.",
      category: "Management",
      icon: "activity",
      color: "#10B981",
      description: "Cloud Eye provides a unified monitoring platform for all MEEZA Cloud Stack resources — from ECS instances and databases to custom application metrics. With real-time dashboards, intelligent alerting, and automated remediation triggers, Cloud Eye ensures operational visibility across your entire hybrid cloud.",
      features: [
        "Pre-built monitoring for 40+ cloud services",
        "Custom metrics ingestion via API for application monitoring",
        "Intelligent alerting with noise reduction and correlation",
        "Automated remediation via SMN and FunctionGraph triggers",
        "Multi-dimensional dashboards with drill-down capability",
        "Anomaly detection using AI-powered baseline learning"
      ],
      useCases: [
        "Infrastructure health monitoring and capacity planning",
        "Application performance monitoring (APM)",
        "SLA compliance tracking and reporting",
        "Cost optimization through utilization analysis",
        "Automated scaling triggers based on metric thresholds"
      ],
      specs: [
        { label: "Metric Granularity", value: "1-minute intervals" },
        { label: "Data Retention", value: "Up to 2 years" },
        { label: "Max Custom Metrics", value: "500 per account" },
        { label: "Alert Channels", value: "Email, SMS, HTTP, FunctionGraph" }
      ],
      metrics: [
        { label: "Metric Collection Rate", value: 99.9, max: 100, unit: "%" },
        { label: "Alert Accuracy", value: 97, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    },
    {
      id: "cts",
      name: "Cloud Trace Service (CTS)",
      tagline: "Immutable audit trail of all operations performed on your cloud resources.",
      category: "Management",
      icon: "file-text",
      color: "#10B981",
      description: "Cloud Trace Service (CTS) records all API calls and management operations performed on MEEZA Cloud Stack resources, creating a comprehensive, tamper-proof audit trail. Essential for compliance, security investigation, and operational troubleshooting.",
      features: [
        "Records all management plane API calls across 40+ services",
        "Tamper-proof log storage in OBS with integrity verification",
        "Real-time event streaming to LTS for SIEM integration",
        "Advanced search and filtering by user, resource, time, and action",
        "Compliance report generation for PCI-DSS, ISO 27001, MLPS",
        "Cross-account audit aggregation for multi-account organizations"
      ],
      useCases: [
        "Regulatory compliance audit evidence collection",
        "Security incident investigation and forensics",
        "Change management and configuration drift detection",
        "Privileged user activity monitoring",
        "Cost attribution and chargeback analysis"
      ],
      specs: [
        { label: "Log Retention", value: "Up to 7 years in OBS" },
        { label: "Delivery Latency", value: "< 5 minutes" },
        { label: "Supported Services", value: "40+ cloud services" },
        { label: "Log Format", value: "JSON with digital signature" }
      ],
      metrics: [
        { label: "Log Completeness", value: 99.99, max: 100, unit: "%" },
        { label: "Search Performance", value: 95, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    },
    {
      id: "aom",
      name: "Application Operations Management (AOM)",
      tagline: "One-stop O&M platform for cloud resources and application operations.",
      category: "Management",
      icon: "settings",
      color: "#10B981",
      description: "Application Operations Management (AOM) provides a unified operations platform that aggregates metrics, logs, and traces from your applications and infrastructure. With AI-powered root cause analysis, topology visualization, and automated runbooks, AOM transforms reactive operations into proactive intelligence.",
      features: [
        "Unified metrics, logs, and distributed traces (MELT) platform",
        "Service topology map with real-time dependency visualization",
        "AI-powered root cause analysis for faster incident resolution",
        "Automated runbook execution for common operational tasks",
        "Integration with CCE, ECS, FunctionGraph, and middleware",
        "SLO tracking and error budget management"
      ],
      useCases: [
        "Microservices observability and distributed tracing",
        "Application performance management (APM)",
        "Incident management and automated remediation",
        "Capacity planning and resource optimization",
        "SRE platform for reliability engineering"
      ],
      specs: [
        { label: "Trace Sampling Rate", value: "Up to 100% configurable" },
        { label: "Log Ingestion", value: "Up to 100 GB/day" },
        { label: "Metric Retention", value: "Up to 90 days" },
        { label: "MTTR Reduction", value: "Up to 60%" }
      ],
      metrics: [
        { label: "Observability Coverage", value: 95, max: 100, unit: "%" },
        { label: "MTTR Improvement", value: 88, max: 100, unit: "%" },
        { label: "Availability SLA", value: 99.99, max: 100, unit: "%" }
      ]
    }
  ]
};
