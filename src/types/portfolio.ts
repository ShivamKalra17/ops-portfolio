export type CopilotMode = 'portfolio' | 'troubleshooter';

export type TopologyLayer = 'all' | 'edge' | 'compute' | 'cicd' | 'observability';

export type NodeState = 'nominal' | 'standby' | 'simulated';

export interface TopologyNode {
  id: string;
  label: string;
  role: string;
  layer: Exclude<TopologyLayer, 'all'>;
  x: number;
  y: number;
  state: NodeState;
  summary: string;
  components: string[];
  notes: string;
}

export interface TopologyEdge {
  from: string;
  to: string;
  layer: Exclude<TopologyLayer, 'all'>;
  label: string;
}

export interface IllustrativeMetric {
  id: string;
  label: string;
  value: string;
  unit: string;
  statusLabel: string;
  statusTone: 'nominal' | 'info' | 'violet';
  barValues: number[];
  note: string;
}

export interface TechItem {
  name: string;
  focus: string;
  usage: string;
}

export interface TechDomain {
  id: string;
  title: string;
  summary: string;
  accent: 'blue' | 'cyan' | 'violet';
  items: TechItem[];
}

export interface ProjectBlueprint {
  id: string;
  index: string;
  title: string;
  domain: string;
  statusLabel: string;
  summary: string;
  imageUrl?: string;
  schematicType?: 'pipeline';
  stack: string[];
  architecturePoints: string[];
  deliverables: string[];
  repositoryNote: string;
}

export interface ExperienceSlot {
  id: string;
  index: string;
  rolePlaceholder: string;
  organizationPlaceholder: string;
  periodPlaceholder: string;
  locationPlaceholder: string;
  focusAreas: string[];
  guidance: string;
  templateFields: {
    label: string;
    value: string;
  }[];
}

export interface CertificationSlot {
  id: string;
  title: string;
  issuer: string;
  track: string;
  status: 'Template' | 'Planned' | 'Slot Ready';
  verificationPlaceholder: string;
  focusSummary: string;
}

export interface AiLabExperiment {
  id: string;
  index: string;
  title: string;
  stage: 'Mock Prototype' | 'Architecture Planned' | 'Concept';
  summary: string;
  capabilities: string[];
  backendContract: string;
  interactiveActionLabel?: string;
  targetMode?: CopilotMode;
}

export interface CopilotMessage {
  id: string;
  role: 'user' | 'assistant';
  mode: CopilotMode;
  content: string;
  timestamp: string;
  references?: string[];
  source?: 'mock' | 'api-mock' | 'error';
}

export interface CopilotReplyPayload {
  reply: string;
  references: string[];
  mode: CopilotMode;
  source: 'mock';
}

export interface ContactSubmission {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface ContactResponsePayload {
  ok: boolean;
  referenceId: string;
  receivedTopic: string;
  note: string;
}
