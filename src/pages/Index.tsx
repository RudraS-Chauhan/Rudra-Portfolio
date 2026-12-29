import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HeroSection } from '../components/HeroSection';
import { SelectedWorksSection } from '../components/SelectedWorksSection';
import { EngineeringShowcaseSection } from '../components/EngineeringShowcaseSection';
import { ExplorationsSection } from '../components/ExplorationsSection';
import { StatsSection } from '../components/StatsSection';
import { ContactFooterSection } from '../components/ContactFooterSection';
import {
  ProjectDetailModal,
  ExplorationLightbox,
} from '../components/LandingModals';
import { BentoProject, ExplorationItem } from '../data/rudraData';

interface IndexProps {
  ready: boolean;
  onOpenContact: () => void;
}

export const Index: React.FC<IndexProps> = ({ ready, onOpenContact }) => {
  const [selectedProject, setSelectedProject] = useState<BentoProject | null>(null);
  const [selectedExploration, setSelectedExploration] =
    useState<ExplorationItem | null>(null);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className="bg-bg text-text-primary min-h-screen"
    >
      <HeroSection ready={ready} onReachOutClick={onOpenContact} />

      <SelectedWorksSection onSelectProject={setSelectedProject} />

      <EngineeringShowcaseSection onSelectProject={setSelectedProject} />

      <ExplorationsSection onSelectExploration={setSelectedExploration} />

      <StatsSection />

      <ContactFooterSection onOpenContactModal={onOpenContact} />

      {/* Detail Lightboxes & Modals */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ExplorationLightbox
        item={selectedExploration}
        onClose={() => setSelectedExploration(null)}
      />
    </motion.main>
  );
};
