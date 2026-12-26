import type {
  AiLabExperiment,
  CertificationSlot,
  ExperienceSlot,
  IllustrativeMetric,
  ProjectBlueprint,
  TechDomain,
  TopologyEdge,
  TopologyNode,
} from '../types/portfolio';

export const MEDIA_ASSETS = {
  topologyBackdrop: '/src/assets/images/cloud_topology_backdrop_1798274094387.jpg',
  projectGitops: '/src/assets/images/project_gitops_arch_1798274093410.jpg',
  projectMultiRegion: '/src/assets/images/project_multiregion_net_1798274095037.jpg',
  projectObservability: '/src/assets/images/project_observability_core_1798274095162.jpg',
  aiLabNeuralOps: '/src/assets/images/ai_lab_neural_ops_1798274095001.jpg',
};

export const PROFILE_META = {
  brand: 'OPS//PORTFOLIO',
  headline: 'ENGINEERING THE CLOUD. AUTOMATING THE FUTURE.',
  subtitle: 'DevOps Engineer | Cloud Infrastructure | CI/CD | Automation | AI',
  summary:
    'A modular Cloud Infrastructure Command Center designed to present cloud architecture blueprints, automation workflows, reliability engineering practices, and AI-assisted operations tooling.',
  dataNotice:
    'Command-center status values are illustrative sample data. Replace experience, certification, and repository templates in src/data/portfolioData.ts with your verified details.',
  contactEmailPlaceholder: 'your-name@domain.com',
  githubPlaceholder: 'github.com/your-handle',
  linkedinPlaceholder: 'linkedin.com/in/your-handle',
};

export const ILLUSTRATIVE_STATUS_METRICS: IllustrativeMetric[] = [
  {
    id: 'availability',
    label: 'Target SLO availability',
    value: '99.95',
    unit: '%',
    statusLabel: 'Illustrative target',
    statusTone: 'nominal',
    barValues: [88, 92, 95, 94, 96, 98, 95, 97, 99, 98, 99, 97],
    note: 'Sample multi-AZ reference objective (not live production data).',
  },
  {
    id: 'deploy-cadence',
    label: 'GitOps sync interval',
    value: '180',
    unit: 's',
    statusLabel: 'Sample schedule',
    statusTone: 'info',
    barValues: [42, 48, 45, 52, 46, 50, 44, 49, 47, 51, 46, 48],
    note: 'Example reconciliation polling interval for declarative clusters.',
  },
  {
    id: 'latency-budget',
    label: 'Edge P95 latency goal',
    value: '42',
    unit: 'ms',
    statusLabel: 'Simulated baseline',
    statusTone: 'info',
    barValues: [54, 49, 46, 51, 42, 39, 44, 41, 40, 43, 38, 42],
    note: 'Illustrative regional edge routing benchmark for command-center preview.',
  },
  {
    id: 'copilot-mode',
    label: 'OpsCopilot adapter',
    value: 'MOCK',
    unit: 'ready',
    statusLabel: 'Backend decoupled',
    statusTone: 'violet',
    barValues: [30, 45, 60, 52, 68, 74, 70, 82, 76, 86, 80, 90],
    note: 'Routes via /api/opscopilot. Swap server adapter with Gemini later.',
  },
];

export const TOPOLOGY_NODES: TopologyNode[] = [
  {
    id: 'edge-gateway',
    label: 'Edge & Ingress',
    role: 'TLS termination & routing',
    layer: 'edge',
    x: 16,
    y: 50,
    state: 'simulated',
    summary:
      'Public entry boundary managing DNS routing, WAF policy rules, TLS certificates, and ingress traffic shaping before workloads are reached.',
    components: ['DNS / Anycast', 'WAF & Rate Limits', 'Ingress Controller', 'mTLS Gateway'],
    notes: 'Interactive 2D preview node — maps to the edge zone in the planned Three.js scene.',
  },
  {
    id: 'k8s-core',
    label: 'Kubernetes Cluster',
    role: 'Primary workload orchestration',
    layer: 'compute',
    x: 49,
    y: 34,
    state: 'nominal',
    summary:
      'Containerized compute plane organized by namespace isolation, resource quotas, autoscaling policies, and declarative GitOps reconciliation.',
    components: ['Managed Control Plane', 'Node Groups', 'HPA / Cluster Autoscaler', 'Network Policies'],
    notes: 'Illustrative topology layout representing a production-ready cluster blueprint.',
  },
  {
    id: 'iac-gitops',
    label: 'CI/CD & GitOps',
    role: 'Automated build & delivery',
    layer: 'cicd',
    x: 49,
    y: 72,
    state: 'nominal',
    summary:
      'Source-driven delivery pipeline handling linting, container builds, security scanning, artifact signing, and pull-based cluster synchronization.',
    components: ['Git Repositories', 'CI Runners', 'SBOM & Image Scan', 'GitOps Controller'],
    notes: 'Every environment promotion is designed to remain auditable and reversible.',
  },
  {
    id: 'data-plane',
    label: 'State & Storage',
    role: 'Encrypted persistence layer',
    layer: 'compute',
    x: 80,
    y: 30,
    state: 'standby',
    summary:
      'Private-subnet data services featuring automated snapshots, encryption at rest, KMS-managed secrets, and point-in-time recovery procedures.',
    components: ['Private VPC Subnets', 'Managed Database', 'Object Storage', 'Secrets Manager'],
    notes: 'Isolated from public ingress routes with least-privilege IAM roles.',
  },
  {
    id: 'observability',
    label: 'Telemetry & Ops',
    role: 'Metrics, logs & tracing',
    layer: 'observability',
    x: 80,
    y: 68,
    state: 'simulated',
    summary:
      'Unified observability collector pipeline powering SLO dashboards, structured log search, distributed traces, and alert routing runbooks.',
    components: ['OpenTelemetry Collector', 'Metrics Store', 'Log Aggregation', 'Alert Runbooks'],
    notes: 'Feeds future diagnostic context into OpsCopilot Troubleshooter mode.',
  },
];

export const TOPOLOGY_EDGES: TopologyEdge[] = [
  { from: 'edge-gateway', to: 'k8s-core', layer: 'edge', label: 'HTTPS / mTLS' },
  { from: 'k8s-core', to: 'data-plane', layer: 'compute', label: 'Private link' },
  { from: 'iac-gitops', to: 'k8s-core', layer: 'cicd', label: 'Declarative sync' },
  { from: 'k8s-core', to: 'observability', layer: 'observability', label: 'OTLP stream' },
  { from: 'edge-gateway', to: 'observability', layer: 'observability', label: 'Access traces' },
  { from: 'iac-gitops', to: 'observability', layer: 'cicd', label: 'Deploy events' },
];

export const TECH_DOMAINS: TechDomain[] = [
  {
    id: 'cloud-networking',
    title: 'Cloud Platforms & Networking',
    summary: 'Designing segmented VPC topologies, private connectivity, identity boundaries, and resilient multi-zone foundations.',
    accent: 'blue',
    items: [
      { name: 'AWS / GCP / Azure', focus: 'Multi-account foundations & IAM', usage: 'Core cloud architecture' },
      { name: 'VPC & Subnets', focus: 'Private routing, NAT, peering & ACLs', usage: 'Network isolation' },
      { name: 'DNS & Load Balancing', focus: 'Health checks, TLS & edge failover', usage: 'Traffic ingress' },
      { name: 'Identity & KMS', focus: 'Least-privilege roles & OIDC federation', usage: 'Access governance' },
    ],
  },
  {
    id: 'containers-orchestration',
    title: 'Containers & Orchestration',
    summary: 'Building predictable, reproducible runtime environments with automated scaling and workload hardening.',
    accent: 'cyan',
    items: [
      { name: 'Docker & OCI', focus: 'Multi-stage, minimal non-root images', usage: 'Service packaging' },
      { name: 'Kubernetes', focus: 'Scheduling, RBAC, probes & policies', usage: 'Orchestration' },
      { name: 'Helm & Kustomize', focus: 'Environment overlays & release templating', usage: 'Config management' },
      { name: 'Service Networking', focus: 'Ingress controllers & NetworkPolicies', usage: 'East-west security' },
    ],
  },
  {
    id: 'iac-automation',
    title: 'Infrastructure as Code & Automation',
    summary: 'Treating infrastructure changes like versioned software with repeatable plans, drift checks, and modular reuse.',
    accent: 'blue',
    items: [
      { name: 'Terraform / OpenTofu', focus: 'Reusable modules & remote state locking', usage: 'Declarative provisioning' },
      { name: 'Ansible', focus: 'Idempotent host bootstrap & patching', usage: 'Configuration automation' },
      { name: 'Linux & Shell', focus: 'systemd, troubleshooting & scripting', usage: 'Runtime administration' },
      { name: 'Python & Go', focus: 'CLI tooling, hooks & ops utilities', usage: 'Workflow automation' },
    ],
  },
  {
    id: 'cicd-security',
    title: 'CI/CD & Supply-Chain Security',
    summary: 'Automating verification from commit to rollout with signed immutable artifacts and reversible deployment strategies.',
    accent: 'cyan',
    items: [
      { name: 'GitHub Actions / GitLab CI', focus: 'Matrix pipelines & OIDC deploy auth', usage: 'Continuous integration' },
      { name: 'Argo CD / Flux', focus: 'Pull-based reconciliation & rollback', usage: 'GitOps delivery' },
      { name: 'Trivy / Policy as Code', focus: 'Image scanning, IaC linting & OPA', usage: 'Shift-left security' },
      { name: 'Secrets Management', focus: 'External Secrets & zero hardcoded keys', usage: 'Credential hygiene' },
    ],
  },
  {
    id: 'observability-sre',
    title: 'Observability & Reliability',
    summary: 'Instrumenting services for rapid triage using golden signals, SLO tracking, structured logs, and actionable alerts.',
    accent: 'violet',
    items: [
      { name: 'Prometheus & Grafana', focus: 'Time-series scraping & SLO dashboards', usage: 'Metrics & alerting' },
      { name: 'OpenTelemetry', focus: 'Vendor-neutral trace & metric pipelines', usage: 'Distributed tracing' },
      { name: 'Loki / ELK', focus: 'Centralized structured log indexing', usage: 'Log diagnostics' },
      { name: 'Incident Runbooks', focus: 'Blameless reviews & recovery drills', usage: 'Operational readiness' },
    ],
  },
  {
    id: 'ai-assisted-ops',
    title: 'AI-Assisted Operations',
    summary: 'Exploring grounded server-side AI workflows for runbook summarization, log triage, and documentation retrieval.',
    accent: 'violet',
    items: [
      { name: 'Server-Side LLM Proxy', focus: 'API key isolation via Node.js backend', usage: 'Secure integration' },
      { name: 'OpsCopilot Adapter', focus: 'Dual-mode context routing (mock ready)', usage: 'Assistant interface' },
      { name: 'Structured Runbooks', focus: 'Deterministic prompt & checklist outputs', usage: 'Troubleshooting UX' },
      { name: 'Guardrails & Evaluation', focus: 'Read-only suggestions with human review', usage: 'Safe automation' },
    ],
  },
];

export const PROJECT_BLUEPRINTS: ProjectBlueprint[] = [
  {
    id: 'gitops-platform',
    index: '01',
    title: 'Kubernetes GitOps Delivery Platform',
    domain: 'Orchestration & Delivery',
    statusLabel: 'Blueprint template',
    summary:
      'Reference architecture for declarative multi-environment deployments using pull-based GitOps synchronization, namespace boundaries, and automated rollback gates.',
    imageUrl: MEDIA_ASSETS.projectGitops,
    stack: ['Kubernetes', 'Argo CD', 'Helm', 'Kustomize', 'External Secrets'],
    architecturePoints: [
      'Separates application source repos from environment configuration manifests.',
      'Uses immutable container digests and automated drift detection.',
      'Enforces readiness probes, pod disruption budgets, and least-privilege RBAC.',
    ],
    deliverables: [
      'Cluster bootstrap manifests and environment overlays',
      'App-of-Apps structure for staging and production separation',
      'Rollback checklist and progressive delivery template',
    ],
    repositoryNote: 'Template blueprint — attach your live GitHub repository URL in src/data/portfolioData.ts.',
  },
  {
    id: 'terraform-landing-zone',
    index: '02',
    title: 'Multi-Region Cloud Landing Zone',
    domain: 'Infrastructure as Code',
    statusLabel: 'Blueprint template',
    summary:
      'Modular Terraform layout defining isolated VPC networks, encrypted remote state, IAM role boundaries, and repeatable provisioning across cloud accounts.',
    imageUrl: MEDIA_ASSETS.projectMultiRegion,
    stack: ['Terraform', 'OpenTofu', 'VPC Networking', 'IAM / OIDC', 'Policy Checks'],
    architecturePoints: [
      'Layered module graph dividing networking, security, compute, and data planes.',
      'Remote state locking with versioning and CI-only write permissions.',
      'Automated plan comments on pull requests before apply approval.',
    ],
    deliverables: [
      'Reusable VPC, subnet, and security-group module structure',
      'State backend bootstrap guide and drift-detection workflow',
      'Tagging and cost-allocation baseline schema',
    ],
    repositoryNote: 'Template blueprint — replace with your actual IaC repository and verified diagram notes.',
  },
  {
    id: 'observability-stack',
    index: '03',
    title: 'Unified Observability & SRE Stack',
    domain: 'Telemetry & Reliability',
    statusLabel: 'Blueprint template',
    summary:
      'Instrumentation blueprint unifying metrics, structured logs, and distributed traces around the four golden signals with low-noise alerting thresholds.',
    imageUrl: MEDIA_ASSETS.projectObservability,
    stack: ['OpenTelemetry', 'Prometheus', 'Grafana', 'Loki', 'Alertmanager'],
    architecturePoints: [
      'Standardizes service telemetry ingestion via OpenTelemetry collectors.',
      'Links alert notifications directly to concise troubleshooting runbooks.',
      'Supports retention tiering to balance visibility and storage overhead.',
    ],
    deliverables: [
      'Collector pipeline configuration pattern',
      'Service-level dashboard hierarchy (edge, runtime, data plane)',
      'On-call triage checklist for latency and error-budget burn',
    ],
    repositoryNote: 'Template blueprint — populate with screenshots or dashboards from your own lab setup.',
  },
  {
    id: 'devsecops-pipeline',
    index: '04',
    title: 'Automated CI/CD & DevSecOps Pipeline',
    domain: 'Supply-Chain Security',
    statusLabel: 'Blueprint template',
    summary:
      'End-to-end delivery workflow combining static checks, container vulnerability scanning, SBOM generation, OIDC keyless cloud auth, and staged promotion.',
    schematicType: 'pipeline',
    stack: ['GitHub Actions', 'Docker', 'Trivy', 'OIDC Auth', 'SBOM'],
    architecturePoints: [
      'Eliminates long-lived cloud credentials in CI via short-lived OIDC tokens.',
      'Builds minimal non-root container images with pinned base digests.',
      'Blocks promotion on critical policy or vulnerability gate failures.',
    ],
    deliverables: [
      'Reusable CI workflow templates for build, scan, and release stages',
      'Container hardening checklist and exception policy pattern',
      'Traceable release artifact metadata linking commit SHA to image digest',
    ],
    repositoryNote: 'Template blueprint — connect a public pipeline repo when ready.',
  },
];

export const EXPERIENCE_SLOTS: ExperienceSlot[] = [
  {
    id: 'role-slot-1',
    index: '01',
    rolePlaceholder: '[Current or Most Recent Role Title]',
    organizationPlaceholder: '[Company / Organization Name]',
    periodPlaceholder: '[Start Date — Present]',
    locationPlaceholder: '[City, Country or Remote]',
    focusAreas: ['Cloud Infrastructure', 'CI/CD Automation', 'Reliability'],
    guidance:
      'Placeholder entry intentionally left blank so no employment history or metrics are fabricated. Add verified responsibilities and outcomes here.',
    templateFields: [
      { label: 'Scope', value: 'Add team size, platform ownership, and target environment scope.' },
      { label: 'Architecture', value: 'List cloud services, IaC tools, and orchestration platforms used.' },
      { label: 'Verified outcomes', value: 'Include only real, defensible engineering results you can explain.' },
    ],
  },
  {
    id: 'role-slot-2',
    index: '02',
    rolePlaceholder: '[Previous Engineering Role Title]',
    organizationPlaceholder: '[Company / Organization Name]',
    periodPlaceholder: '[Start Date — End Date]',
    locationPlaceholder: '[City, Country or Remote]',
    focusAreas: ['Linux Systems', 'Scripting', 'Deployment Operations'],
    guidance:
      'Use this structured slot for a prior role, internship, or hands-on systems engineering engagement.',
    templateFields: [
      { label: 'Scope', value: 'Describe operational responsibilities, release cadence, or support rotation.' },
      { label: 'Automation', value: 'Document scripts, pipelines, or repeatable runbooks created.' },
      { label: 'Collaboration', value: 'Note cross-functional work with developers, QA, or security teams.' },
    ],
  },
];

export const CERTIFICATION_SLOTS: CertificationSlot[] = [
  {
    id: 'cert-cloud',
    title: '[Cloud Architecture Certification]',
    issuer: 'Cloud Provider Slot (e.g. AWS / GCP / Azure)',
    track: 'Infrastructure & Networking',
    status: 'Slot Ready',
    verificationPlaceholder: 'Add verified credential ID & issuer URL',
    focusSummary: 'Reserved for an earned or in-progress cloud architect or engineer certification.',
  },
  {
    id: 'cert-k8s',
    title: '[Kubernetes Administration Certification]',
    issuer: 'CNCF / Linux Foundation Slot',
    track: 'Container Orchestration',
    status: 'Slot Ready',
    verificationPlaceholder: 'Add verified credential ID & issuer URL',
    focusSummary: 'Reserved for CKA, CKAD, CKS, or equivalent orchestration credentials.',
  },
  {
    id: 'cert-iac',
    title: '[Infrastructure as Code Certification]',
    issuer: 'IaC Vendor Slot (e.g. HashiCorp)',
    track: 'Automation & Provisioning',
    status: 'Slot Ready',
    verificationPlaceholder: 'Add verified credential ID & issuer URL',
    focusSummary: 'Reserved for declarative infrastructure and automation certifications.',
  },
  {
    id: 'cert-security',
    title: '[Security / DevSecOps Credential]',
    issuer: 'Security Track Slot',
    track: 'Cloud Security',
    status: 'Template',
    verificationPlaceholder: 'Add verified credential ID & issuer URL',
    focusSummary: 'Optional slot for cloud security, networking, or reliability certifications.',
  },
];

export const AI_LAB_EXPERIMENTS: AiLabExperiment[] = [
  {
    id: 'exp-portfolio-intel',
    index: '01',
    title: 'OpsCopilot: Portfolio Intelligence',
    stage: 'Mock Prototype',
    summary:
      'Conversational interface helping recruiters and engineers navigate architecture blueprints, stack layers, and portfolio structure cleanly.',
    capabilities: [
      'Grounded strictly in portfolio metadata and project blueprints',
      'Routes through Express backend endpoint (/api/opscopilot)',
      'Zero client-side API key exposure',
    ],
    backendContract: 'POST /api/opscopilot  { mode: "portfolio", message }',
    interactiveActionLabel: 'Open Portfolio Intelligence',
    targetMode: 'portfolio',
  },
  {
    id: 'exp-troubleshooter',
    index: '02',
    title: 'OpsCopilot: DevOps Troubleshooter',
    stage: 'Mock Prototype',
    summary:
      'Structured diagnostic assistant delivering step-by-step triage checklists for Kubernetes, Terraform, CI/CD, and networking incidents.',
    capabilities: [
      'Separates symptom triage from destructive actions',
      'Returns ordered verification commands and likely root causes',
      'Prepared for server-side Gemini reasoning integration',
    ],
    backendContract: 'POST /api/opscopilot  { mode: "troubleshooter", message }',
    interactiveActionLabel: 'Open Troubleshooter',
    targetMode: 'troubleshooter',
  },
  {
    id: 'exp-threejs-scene',
    index: '03',
    title: 'Interactive 3D Infrastructure Scene',
    stage: 'Architecture Planned',
    summary:
      'Dedicated viewport slot inside the Command Center engineered to host a future Three.js / WebGL cloud topology with camera focus and live telemetry overlays.',
    capabilities: [
      'Decoupled container component (TopologyViewport.tsx)',
      'Current 2D interactive schematic shares the exact node/edge schema',
      'Smooth upgrade path with no surrounding dashboard rewrite',
    ],
    backendContract: 'Client schema: TopologyNode[] · TopologyEdge[]',
  },
];
