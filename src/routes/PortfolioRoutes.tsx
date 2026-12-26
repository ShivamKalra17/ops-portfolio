import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { CommandCenterSection } from '../sections/CommandCenterSection';
import { InfrastructureSection } from '../sections/InfrastructureSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { CertificationsSection } from '../sections/CertificationsSection';
import { AiLabSection } from '../sections/AiLabSection';
import { ContactSection } from '../sections/ContactSection';
import type { CopilotMode } from '../types/portfolio';

interface PortfolioRoutesProps {
  onOpenCopilotMode: (mode: CopilotMode) => void;
  onAskCopilot: (prompt: string) => void;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function FullCommandCenterView({ onOpenCopilotMode, onAskCopilot }: PortfolioRoutesProps) {
  return (
    <>
      <CommandCenterSection onOpenCopilot={() => onOpenCopilotMode('portfolio')} />
      <InfrastructureSection compact />
      <ProjectsSection onAskCopilot={onAskCopilot} />
      <ExperienceSection />
      <CertificationsSection />
      <AiLabSection onOpenCopilotMode={onOpenCopilotMode} />
      <ContactSection />
    </>
  );
}

export function PortfolioRoutes({ onOpenCopilotMode, onAskCopilot }: PortfolioRoutesProps) {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={
            <FullCommandCenterView
              onOpenCopilotMode={onOpenCopilotMode}
              onAskCopilot={onAskCopilot}
            />
          }
        />
        <Route path="/infrastructure" element={<InfrastructureSection />} />
        <Route path="/projects" element={<ProjectsSection onAskCopilot={onAskCopilot} />} />
        <Route path="/experience" element={<ExperienceSection />} />
        <Route path="/certifications" element={<CertificationsSection />} />
        <Route
          path="/ai-lab"
          element={<AiLabSection onOpenCopilotMode={onOpenCopilotMode} />}
        />
        <Route path="/contact" element={<ContactSection />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
