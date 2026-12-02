import { useState } from "react";
import Sidebar from "./components/layout/Sidebar";
import TopBar from "./components/layout/TopBar";
import WorkspacePage from "./pages/WorkspacePage";
import UploadModal from "./components/materials/UploadModal";

const DEFAULT_MATERIAL = {
  id: "default-notes",
  title: "System Design & Distributed Systems",
  fileName: "System_Design_Notes.txt",
  content: `1. Consistent Hashing
Distributes keys across nodes on a virtual ring so adding or removing a server only remaps K/N keys on average instead of invalidating the entire cache.

2. CAP Theorem
In the presence of a network partition (P), a distributed system must choose between Consistency (C) and Availability (A).`,
};

export default function App() {
  const [activeTab, setActiveTab] = useState("chat");
  const [level, setLevel] = useState("intermediate");
  const [activeMaterial, setActiveMaterial] = useState(DEFAULT_MATERIAL);
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const handleMaterialUploaded = (newMaterial) => {
    setActiveMaterial(newMaterial);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 text-slate-900">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenUpload={() => setIsUploadOpen(true)}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar
          topicTitle={`AI Tutor: ${activeMaterial.title}`}
          level={level}
          setLevel={setLevel}
        />
        <WorkspacePage level={level} material={activeMaterial} />
      </div>

      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUploaded={handleMaterialUploaded}
      />
    </div>
  );
}
