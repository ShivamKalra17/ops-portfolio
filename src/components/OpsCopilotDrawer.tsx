import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, Copy, RotateCcw, Send, TerminalSquare, X } from 'lucide-react';
import { COPILOT_SUGGESTIONS } from '../data/copilotMockData';
import { sendOpsCopilotMessage } from '../services/opsCopilotService';
import type { CopilotMessage, CopilotMode } from '../types/portfolio';

interface OpsCopilotDrawerProps {
  open: boolean;
  mode: CopilotMode;
  onModeChange: (mode: CopilotMode) => void;
  onClose: () => void;
  queuedPrompt?: string | null;
  onConsumeQueuedPrompt?: () => void;
}

function makeTime(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function createWelcomeMessage(mode: CopilotMode): CopilotMessage {
  return {
    id: `welcome-${mode}-${Date.now()}`,
    role: 'assistant',
    mode,
    timestamp: makeTime(),
    source: 'mock',
    references:
      mode === 'portfolio'
        ? ['Portfolio Intelligence', 'Mock Adapter']
        : ['DevOps Troubleshooter', 'Read-only runbook mode'],
    content:
      mode === 'portfolio'
        ? 'OpsCopilot ready in Portfolio Intelligence mode. Ask about blueprint projects, infrastructure domains, template structure, or the planned Three.js viewport. Responses currently come from a mock adapter routed via /api/opscopilot.'
        : 'OpsCopilot ready in DevOps Troubleshooter mode. Share an issue such as CrashLoopBackOff, Terraform state drift, CI/CD failures, or 502 timeouts to preview a structured diagnostic checklist.',
  };
}

export function OpsCopilotDrawer({
  open,
  mode,
  onModeChange,
  onClose,
  queuedPrompt,
  onConsumeQueuedPrompt,
}: OpsCopilotDrawerProps) {
  const [messages, setMessages] = useState<CopilotMessage[]>(() => [
    createWelcomeMessage('portfolio'),
  ]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  const submitPrompt = async (promptText: string, targetMode: CopilotMode = mode) => {
    const trimmed = promptText.trim();
    if (!trimmed || isSending) return;

    const userMsg: CopilotMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      mode: targetMode,
      content: trimmed,
      timestamp: makeTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsSending(true);

    try {
      const response = await sendOpsCopilotMessage(targetMode, trimmed);
      const assistantMsg: CopilotMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        mode: targetMode,
        content: response.reply,
        timestamp: makeTime(),
        references: response.references,
        source: response.via === 'backend-mock' ? 'api-mock' : 'mock',
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          mode: targetMode,
          timestamp: makeTime(),
          source: 'error',
          content:
            'Unable to reach the OpsCopilot mock service. Verify the server is running and try again.',
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  useEffect(() => {
    if (open && queuedPrompt) {
      void submitPrompt(queuedPrompt, mode);
      onConsumeQueuedPrompt?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, queuedPrompt]);

  const handleModeSwitch = (nextMode: CopilotMode) => {
    if (nextMode === mode) return;
    onModeChange(nextMode);
    setMessages((prev) => [...prev, createWelcomeMessage(nextMode)]);
  };

  const handleReset = () => {
    setMessages([createWelcomeMessage(mode)]);
    setInput('');
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1500);
    } catch {
      // Clipboard API unavailable in restricted iframe contexts
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void submitPrompt(input);
  };

  if (!open) return null;

  const suggestions = COPILOT_SUGGESTIONS[mode];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="OpsCopilot assistant"
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-lg flex-col border-l border-slate-400/20 bg-[#070c18] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-400/15 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <TerminalSquare className="h-5 w-5 text-sky-400 shrink-0" />
            <div>
              <h2 className="text-sm font-semibold text-slate-100 leading-none">
                OpsCopilot
              </h2>
              <p className="mt-1 font-mono text-[11px] text-slate-400">
                Mock mode · Backend Gemini adapter ready
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset conversation"
              title="Reset conversation"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-400/15 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close OpsCopilot"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-400/15 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mode selector */}
        <div className="border-b border-slate-400/15 px-5 py-3">
          <div
            role="tablist"
            aria-label="OpsCopilot mode"
            className="grid grid-cols-2 gap-1 rounded-lg border border-slate-400/15 bg-slate-950/80 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'portfolio'}
              onClick={() => handleModeSwitch('portfolio')}
              className={`rounded-md px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'portfolio'
                  ? 'bg-sky-500/20 text-sky-200'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Portfolio Intelligence
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'troubleshooter'}
              onClick={() => handleModeSwitch('troubleshooter')}
              className={`rounded-md px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'troubleshooter'
                  ? 'bg-violet-500/20 text-violet-200'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              DevOps Troubleshooter
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="ops-scrollbar flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex flex-col gap-1.5 ${isUser ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-center gap-2 font-mono text-[11px] text-slate-500">
                  <span>{isUser ? 'You' : 'OpsCopilot'}</span>
                  <span aria-hidden="true">·</span>
                  <span>{msg.mode === 'portfolio' ? 'Portfolio' : 'Troubleshooter'}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{msg.timestamp}</span>
                </div>

                <div
                  className={`max-w-[92%] rounded-xl px-4 py-3 text-xs leading-relaxed ${
                    isUser
                      ? 'border border-sky-400/30 bg-sky-500/15 text-sky-50'
                      : 'border border-slate-400/15 bg-slate-900/75 text-slate-200'
                  }`}
                >
                  <pre className="whitespace-pre-wrap font-mono text-[12px] leading-relaxed">
                    {msg.content}
                  </pre>

                  {!isUser && (
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-400/10 pt-2 text-[11px] text-slate-400">
                      <span>
                        {msg.references && msg.references.length > 0
                          ? msg.references.join(' · ')
                          : 'Mock response'}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(msg.id, msg.content)}
                        className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-sky-300 cursor-pointer"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isSending && (
            <div className="flex items-start">
              <div className="rounded-xl border border-slate-400/15 bg-slate-900/75 px-4 py-3 font-mono text-xs text-slate-400">
                Routing request via /api/opscopilot…
              </div>
            </div>
          )}

          <div ref={endRef} />
        </div>

        {/* Prompt suggestions + Composer */}
        <div className="border-t border-slate-400/15 bg-[#050912] px-5 py-4 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                disabled={isSending}
                onClick={() => void submitPrompt(suggestion)}
                className="rounded-md border border-slate-400/15 bg-slate-900/60 px-2.5 py-1.5 text-[11px] text-slate-300 transition-colors hover:border-sky-400/40 hover:text-sky-200 disabled:opacity-50 cursor-pointer"
              >
                {suggestion}
              </button>
            ))}
          </div>

          <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
            <label htmlFor="opscopilot-input" className="sr-only">
              Message OpsCopilot
            </label>
            <input
              ref={inputRef}
              id="opscopilot-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                mode === 'portfolio'
                  ? 'Ask about projects, stack, or 3D viewport...'
                  : 'Describe an issue (e.g. CrashLoopBackOff)...'
              }
              maxLength={1500}
              className="h-11 flex-1 rounded-lg border border-slate-400/20 bg-slate-950/90 px-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isSending}
              aria-label="Send message"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-sky-400/40 bg-sky-500/20 text-sky-100 transition-colors hover:bg-sky-500/30 disabled:opacity-40 cursor-pointer shrink-0"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </aside>
    </div>
  );
}
