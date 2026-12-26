import type { CopilotMode, CopilotReplyPayload } from '../types/portfolio';

export const COPILOT_SUGGESTIONS: Record<CopilotMode, string[]> = {
  portfolio: [
    'Summarize the architecture blueprints',
    'How is the future 3D viewport structured?',
    'Explain the infrastructure tech domains',
    'Why are experience entries marked as templates?',
  ],
  troubleshooter: [
    'Pod stuck in CrashLoopBackOff',
    'Terraform state lock or drift check',
    'CI/CD pipeline failing on deploy stage',
    '502 / 504 gateway timeout checklist',
  ],
};

export function getLocalMockCopilotReply(
  mode: CopilotMode,
  rawMessage: string
): CopilotReplyPayload {
  const q = rawMessage.toLowerCase();

  if (mode === 'troubleshooter') {
    if (q.includes('crashloop') || q.includes('pod') || q.includes('kubernetes') || q.includes('k8s')) {
      return {
        mode,
        source: 'mock',
        references: ['kubectl describe pod', 'Exit code inspection', 'Probe tuning'],
        reply: [
          'Mock diagnostic flow for CrashLoopBackOff:',
          '',
          '1. Inspect termination reason and cluster events:',
          '   kubectl describe pod <pod-name> -n <namespace>',
          '',
          '2. Inspect logs from the previous container instance:',
          '   kubectl logs <pod-name> -n <namespace> --previous --tail=100',
          '',
          '3. Check common failure causes:',
          '   - Exit code 137 (OOMKilled): memory limit lower than peak RSS.',
          '   - Exit code 1 / 127: missing config, env var, or bad entrypoint.',
          '   - Aggressive liveness probe terminating slow startup.',
          '',
          'Mock mode active — connect Gemini in /api/opscopilot for live diagnostics.',
        ].join('\n'),
      };
    }

    if (q.includes('terraform') || q.includes('state') || q.includes('lock') || q.includes('drift')) {
      return {
        mode,
        source: 'mock',
        references: ['Remote state lock', 'Refresh-only plan', 'IAM write scope'],
        reply: [
          'Mock diagnostic flow for Terraform state / drift issues:',
          '',
          '1. Confirm no active CI job holds the lock before unlocking.',
          '2. Detect out-of-band console edits cleanly:',
          '   terraform plan -refresh-only',
          '3. Inspect resource state mapping:',
          '   terraform state list && terraform state show <resource>',
          '4. Keep remote state encrypted, versioned, and scoped to CI roles.',
          '',
          'Mock mode active — ready for backend Gemini integration.',
        ].join('\n'),
      };
    }

    if (q.includes('ci') || q.includes('cd') || q.includes('pipeline') || q.includes('deploy')) {
      return {
        mode,
        source: 'mock',
        references: ['Immutable digests', 'OIDC trust policy', 'Health gate timeout'],
        reply: [
          'Mock diagnostic flow for CI/CD pipeline failures:',
          '',
          '1. Isolate the failing stage (lint, build, scan, push, rollout).',
          '2. Verify immutable image tags (commit SHA or digest).',
          '3. Check runner permissions, OIDC trust conditions, or secret scopes.',
          '4. Align deployment readiness timeout with cold-start duration.',
          '',
          'Mock mode active — backend adapter lives in server.ts.',
        ].join('\n'),
      };
    }

    if (q.includes('502') || q.includes('504') || q.includes('dns') || q.includes('timeout') || q.includes('network')) {
      return {
        mode,
        source: 'mock',
        references: ['DNS & Ingress', 'targetPort mapping', 'Keep-alive alignment'],
        reply: [
          'Mock diagnostic flow for 502/504 and network timeouts:',
          '',
          '1. Trace path: DNS -> Edge/LB -> Ingress -> Service -> Pod port.',
          '2. Verify app listens on 0.0.0.0 matching containerPort / targetPort.',
          '3. Confirm security groups, NACLs, and NetworkPolicies allow traffic.',
          '4. Ensure LB idle timeout exceeds upstream app keep-alive timeout.',
          '',
          'Mock mode active — Gemini can analyze real traces once wired.',
        ].join('\n'),
      };
    }

    return {
      mode,
      source: 'mock',
      references: ['Runbook triage', 'Four golden signals', 'Blast radius'],
      reply: [
        'Mock DevOps Troubleshooter triage template:',
        '',
        'Describe a concrete symptom (CrashLoopBackOff, Terraform drift, CI/CD failure, or 502 timeout) for a tailored checklist.',
        '',
        '1. Check recent deployments or config changes.',
        '2. Inspect latency, traffic, errors, and saturation.',
        '3. Mitigate impact first, then capture root cause.',
      ].join('\n'),
    };
  }

  if (q.includes('project') || q.includes('blueprint') || q.includes('architecture')) {
    return {
      mode,
      source: 'mock',
      references: ['Engineering Projects', 'Topology Preview'],
      reply: [
        'Four modular DevOps blueprints are included as editable templates:',
        '',
        '01. Kubernetes GitOps Delivery Platform',
        '02. Multi-Region Cloud Landing Zone (Terraform / OpenTofu)',
        '03. Unified Observability & SRE Stack (OTel, Prometheus, Grafana)',
        '04. Automated CI/CD & DevSecOps Pipeline',
        '',
        'Click any project card to inspect its architecture points and deliverables.',
      ].join('\n'),
    };
  }

  if (q.includes('experience') || q.includes('cert') || q.includes('template')) {
    return {
      mode,
      source: 'mock',
      references: ['Professional Experience', 'Certifications'],
      reply: [
        'This portfolio intentionally avoids fabricating employers, career history, achievements, or earned certifications.',
        '',
        'Structured placeholder templates are ready in src/data/portfolioData.ts so you can plug in your verified records cleanly.',
      ].join('\n'),
    };
  }

  if (q.includes('stack') || q.includes('tech') || q.includes('domain') || q.includes('cloud')) {
    return {
      mode,
      source: 'mock',
      references: ['Infrastructure & Technologies'],
      reply: [
        'Technology capabilities are organized into six domains:',
        '',
        '- Cloud Platforms & Networking',
        '- Containers & Orchestration',
        '- Infrastructure as Code & Automation',
        '- CI/CD & Supply-Chain Security',
        '- Observability & Reliability',
        '- AI-Assisted Operations',
      ].join('\n'),
    };
  }

  if (q.includes('3d') || q.includes('three') || q.includes('viewport')) {
    return {
      mode,
      source: 'mock',
      references: ['Command Center Viewport'],
      reply: [
        'The central Command Center uses a clean, interactive 2D topology viewport backed by TopologyNode[] and TopologyEdge[] data.',
        '',
        'When ready, you can mount a Three.js / WebGL renderer directly inside src/components/TopologyViewport.tsx without altering surrounding routes or panels.',
      ].join('\n'),
    };
  }

  return {
    mode,
    source: 'mock',
    references: ['OPS//PORTFOLIO', 'Mock Adapter'],
    reply: [
      'OpsCopilot is running in Portfolio Intelligence mock mode.',
      '',
      'Try asking about the blueprint projects, infrastructure stack domains, template experience structure, or how the future Gemini backend plugs into /api/opscopilot.',
    ].join('\n'),
  };
}
