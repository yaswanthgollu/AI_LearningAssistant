import { useState, useEffect } from "react";
import Sidebar from "./components/layout/Sidebar";
import TopBar from "./components/layout/TopBar";
import WorkspacePage from "./pages/WorkspacePage";
import UploadModal from "./components/materials/UploadModal";
import { listMaterialsApi } from "./api/materialApi";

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
  const [materials, setMaterials] = useState([]);
  const [activeMaterial, setActiveMaterial] = useState(DEFAULT_MATERIAL);
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  // 1. Hydrate saved Materials from MongoDB when the app loads
  useEffect(() => {
    let isMounted = true;

    async function loadSavedMaterials() {
      try {
        const saved = await listMaterialsApi();
        if(!isMounted || saved.length ===0) return;

        const normalized = saved.map((item) => ({
          ...item,
          id: item.id || item._id, // Normalize the ID field
        }));

        setMaterials(normalized);
        setActiveMaterial(normalized[0]); //Most recent uploaded document

      } catch (error) {
        console.error("Error loading saved materials:", error);
      }

    }

    loadSavedMaterials();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleMaterialUploaded = (newMaterial) => {
    const normalized = {
      ...newMaterial,
      id: newMaterial.id || newMaterial._id, // Normalize the ID field
    };

    setMaterials((prev) => [normalized,...prev]);
    setActiveMaterial(normalized);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 text-slate-900">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenUpload={() => setIsUploadOpen(true)}
        materials={materials}
        activeMaterialId = {activeMaterial?.id}
        onSelectMaterial={
          (material) => {
            setActiveMaterial(material);
            setActiveTab("chat"); // Switches back to workspace view if you were on another tab
          }
        }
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
