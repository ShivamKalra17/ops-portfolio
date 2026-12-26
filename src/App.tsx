/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { OpsCopilotDrawer } from './components/OpsCopilotDrawer';
import { PortfolioRoutes } from './routes/PortfolioRoutes';
import type { CopilotMode } from './types/portfolio';

export default function App() {
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [copilotMode, setCopilotMode] = useState<CopilotMode>('portfolio');
  const [queuedPrompt, setQueuedPrompt] = useState<string | null>(null);

  const openCopilotWithMode = useCallback((mode: CopilotMode) => {
    setCopilotMode(mode);
    setCopilotOpen(true);
  }, []);

  const askCopilot = useCallback((prompt: string) => {
    setCopilotMode('portfolio');
    setQueuedPrompt(prompt);
    setCopilotOpen(true);
  }, []);

  const consumeQueuedPrompt = useCallback(() => {
    setQueuedPrompt(null);
  }, []);

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-[#050811] text-slate-100">
        <Navbar onOpenCopilot={() => openCopilotWithMode(copilotMode)} />

        <main className="flex-1">
          <PortfolioRoutes
            onOpenCopilotMode={openCopilotWithMode}
            onAskCopilot={askCopilot}
          />
        </main>

        <Footer onOpenCopilot={() => openCopilotWithMode(copilotMode)} />

        <OpsCopilotDrawer
          open={copilotOpen}
          mode={copilotMode}
          onModeChange={setCopilotMode}
          onClose={() => setCopilotOpen(false)}
          queuedPrompt={queuedPrompt}
          onConsumeQueuedPrompt={consumeQueuedPrompt}
        />
      </div>
    </BrowserRouter>
  );
}
