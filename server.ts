import express, { type Request, type Response } from 'express';
import dotenv from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

type CopilotMode = 'portfolio' | 'troubleshooter';

interface CopilotRequestBody {
  mode?: CopilotMode;
  message?: string;
}

interface ContactRequestBody {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}

function generateMockCopilotReply(mode: CopilotMode, rawMessage: string): {
  reply: string;
  references: string[];
  mode: CopilotMode;
  source: 'mock';
} {
  const q = rawMessage.toLowerCase();

  if (mode === 'troubleshooter') {
    if (q.includes('crashloop') || q.includes('pod') || q.includes('kubernetes') || q.includes('k8s')) {
      return {
        mode,
        source: 'mock',
        references: ['kubectl describe pod', 'Exit code inspection', 'Liveness probe config'],
        reply: [
          'Mock diagnostic flow for CrashLoopBackOff:',
          '',
          '1. Inspect termination reason and events:',
          '   kubectl describe pod <pod-name> -n <namespace>',
          '',
          '2. Check logs from the previous crashed container:',
          '   kubectl logs <pod-name> -n <namespace> --previous --tail=100',
          '',
          '3. Common root causes to rule out:',
          '   - Exit code 137 (OOMKilled): review memory limits vs peak RSS.',
          '   - Exit code 1 / 127: missing env vars, bad entrypoint, or config mount.',
          '   - Failing readiness/liveness probe killing a slow startup sequence.',
          '',
          'Note: This is a mock response. Connect the Gemini API inside /api/opscopilot for live log analysis.',
        ].join('\n'),
      };
    }

    if (q.includes('terraform') || q.includes('state') || q.includes('lock') || q.includes('drift')) {
      return {
        mode,
        source: 'mock',
        references: ['Remote state lock', 'terraform plan -refresh-only', 'Provider version pinning'],
        reply: [
          'Mock diagnostic flow for Terraform state / drift issues:',
          '',
          '1. Verify no CI pipeline holds the lock before running force-unlock.',
          '2. Detect out-of-band console edits cleanly:',
          '   terraform plan -refresh-only',
          '3. Compare state resources with live cloud IDs:',
          '   terraform state list && terraform state show <resource>',
          '4. Keep state encrypted with versioning enabled and restrict IAM write scope to CI roles.',
          '',
          'Note: This is a mock response ready to be backed by Gemini in server.ts.',
        ].join('\n'),
      };
    }

    if (q.includes('ci') || q.includes('cd') || q.includes('pipeline') || q.includes('deploy') || q.includes('github')) {
      return {
        mode,
        source: 'mock',
        references: ['Artifact immutability', 'Build cache hygiene', 'Rollback strategy'],
        reply: [
          'Mock diagnostic flow for CI/CD pipeline failures:',
          '',
          '1. Isolate the failing stage (lint, build, security scan, push, or rollout).',
          '2. Verify image tags are immutable (git SHA / digest) rather than mutable latest tags.',
          '3. Check runner permissions, expired OIDC trust policies, or missing secret scopes.',
          '4. Confirm deployment health gate timeouts match container startup latency.',
          '',
          'Note: This is a mock response. Gemini backend integration is decoupled in server.ts.',
        ].join('\n'),
      };
    }

    if (q.includes('dns') || q.includes('network') || q.includes('latency') || q.includes('timeout') || q.includes('502') || q.includes('504')) {
      return {
        mode,
        source: 'mock',
        references: ['CoreDNS / VPC resolver', 'Ingress upstream timeouts', 'Security group egress'],
        reply: [
          'Mock diagnostic flow for 502/504 and network timeouts:',
          '',
          '1. Trace the path: DNS -> Edge/LB -> Ingress -> Service -> Pod port.',
          '2. Confirm the target app binds to 0.0.0.0 and matches containerPort/targetPort.',
          '3. Verify security groups, NACLs, and Kubernetes NetworkPolicies allow both ingress and return traffic.',
          '4. Compare load balancer idle timeout against application keep-alive timeout to avoid premature resets.',
          '',
          'Note: This is a mock response. Connect Gemini via GEMINI_API_KEY on the server to analyze real traces.',
        ].join('\n'),
      };
    }

    return {
      mode,
      source: 'mock',
      references: ['Runbook triage template', 'Metrics / Logs / Traces', 'Blast radius isolation'],
      reply: [
        'Mock DevOps Troubleshooter triage template:',
        '',
        'Share the symptom (e.g. CrashLoopBackOff, Terraform drift, CI/CD failure, or 502 timeout) to get a structured checklist.',
        '',
        'General triage sequence:',
        '1. Confirm scope and recent deployments/config changes.',
        '2. Check the four golden signals (latency, traffic, errors, saturation).',
        '3. Roll back or isolate first if user impact is active, then inspect root cause.',
        '',
        'Note: Live AI troubleshooting is intentionally disabled in this preview until Gemini is connected on the backend.',
      ].join('\n'),
    };
  }

  // Portfolio Intelligence mode
  if (q.includes('project') || q.includes('blueprint') || q.includes('architecture')) {
    return {
      mode,
      source: 'mock',
      references: ['Engineering Projects', 'Command Center Topology'],
      reply: [
        'This portfolio includes four editable reference architecture blueprints:',
        '',
        '1. Kubernetes GitOps Delivery Platform (Helm, Argo CD, policy gates)',
        '2. Multi-Region Terraform Landing Zone (modular IaC, network segmentation)',
        '3. Observability & SRE Telemetry Stack (OpenTelemetry, Prometheus, Grafana)',
        '4. DevSecOps CI/CD Pipeline Blueprint (SBOM, container scanning, signed artifacts)',
        '',
        'Each blueprint is clearly marked as a template ready to be replaced with verified live repository links and metrics.',
      ].join('\n'),
    };
  }

  if (q.includes('experience') || q.includes('work') || q.includes('resume') || q.includes('cert')) {
    return {
      mode,
      source: 'mock',
      references: ['Professional Experience', 'Certifications'],
      reply: [
        'By design, no employment history, employers, achievements, or earned certifications have been fabricated in this portfolio.',
        '',
        'Visit the Experience and Certifications routes to preview the structured editable templates configured in src/data/portfolioData.ts.',
      ].join('\n'),
    };
  }

  if (q.includes('stack') || q.includes('tech') || q.includes('tool') || q.includes('cloud')) {
    return {
      mode,
      source: 'mock',
      references: ['Infrastructure & Technologies'],
      reply: [
        'The Infrastructure & Technologies section organizes core DevOps domains into clean architectural layers:',
        '',
        '- Cloud Platforms & Networking',
        '- Containers & Orchestration',
        '- Infrastructure as Code & GitOps',
        '- CI/CD & Supply-Chain Security',
        '- Observability & Reliability',
        '- AI-Assisted Operations',
        '',
        'You can filter by layer inside the Infrastructure page and customize exact proficiency entries in src/data/portfolioData.ts.',
      ].join('\n'),
    };
  }

  if (q.includes('3d') || q.includes('three') || q.includes('command')) {
    return {
      mode,
      source: 'mock',
      references: ['Command Center Viewport', 'Future Three.js Slot'],
      reply: [
        'The central Command Center currently renders a polished 2D interactive topology schematic built over an isometric architectural backdrop.',
        '',
        'Its container component (TopologyViewport.tsx) is cleanly isolated so a Three.js / WebGL 3D environment can be mounted later without refactoring surrounding dashboard panels.',
      ].join('\n'),
    };
  }

  return {
    mode,
    source: 'mock',
    references: ['Portfolio Overview', 'OpsCopilot Architecture'],
    reply: [
      'OpsCopilot is currently running in Portfolio Intelligence mock mode.',
      '',
      'Ask about:',
      '- Reference architecture projects and blueprints',
      '- Infrastructure stack domains',
      '- Experience & certification template structure',
      '- How the future Three.js viewport and Gemini backend connect',
      '',
      'All AI requests are routed through /api/opscopilot so server-side secrets stay out of the browser.',
    ].join('\n'),
  };
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      service: 'ops-portfolio-api',
      copilotProvider: 'mock-adapter',
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'),
      timestamp: new Date().toISOString(),
    });
  });

  /**
   * Future Gemini API integration seam:
   * Replace generateMockCopilotReply(...) with a server-side call using
   * @google/genai and process.env.GEMINI_API_KEY once ready.
   * API keys remain exclusively on the Node.js server.
   */
  app.post('/api/opscopilot', (req: Request<unknown, unknown, CopilotRequestBody>, res: Response) => {
    const mode: CopilotMode = req.body?.mode === 'troubleshooter' ? 'troubleshooter' : 'portfolio';
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (!message) {
      res.status(400).json({ error: 'Message is required.' });
      return;
    }

    if (message.length > 1500) {
      res.status(400).json({ error: 'Message must be 1500 characters or fewer.' });
      return;
    }

    const result = generateMockCopilotReply(mode, message);
    res.json(result);
  });

  app.post('/api/contact', (req: Request<unknown, unknown, ContactRequestBody>, res: Response) => {
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim() : 'General inquiry';
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (!name || name.length < 2) {
      res.status(400).json({ error: 'Please provide your name (at least 2 characters).' });
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    if (!message || message.length < 10) {
      res.status(400).json({ error: 'Please include a short message (at least 10 characters).' });
      return;
    }
    if (message.length > 3000) {
      res.status(400).json({ error: 'Message must be 3000 characters or fewer.' });
      return;
    }

    res.status(200).json({
      ok: true,
      referenceId: `MSG-${Date.now().toString(36).toUpperCase()}`,
      receivedTopic: topic,
      note: 'Validated by the local Express endpoint. Connect an email provider (e.g. Resend, SES, or SMTP) in server.ts to deliver messages externally.',
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`OPS//PORTFOLIO server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err: unknown) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
