import { useState, useEffect } from "react";
import { useAuth } from "./context/AuthContext.jsx";
import AuthPage from "./pages/AuthPage.jsx";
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
  const { user, loading, logout } = useAuth();

  const [activeTab, setActiveTab] = useState("chat");
  const [level, setLevel] = useState("intermediate");
  const [materials, setMaterials] = useState([]);
  const [activeMaterial, setActiveMaterial] = useState(DEFAULT_MATERIAL);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // 1. Hydrate saved Materials from MongoDB when user signs in or reloads
  useEffect(() => {
    let isMounted = true;

    if (!user?.id) {
      return () => {
        isMounted = false;
      };
    }

    async function loadSavedMaterials() {
      try {
        const saved = await listMaterialsApi();
        if (!isMounted) return;

        const list = Array.isArray(saved) ? saved : saved?.materials || [];
        if (list.length === 0) {
          setMaterials([]);
          setActiveMaterial(DEFAULT_MATERIAL);
          return;
        }

        const normalized = list.map((item) => ({
          ...item,
          id: item.id || item._id, // Normalize the ID field
        }));

        setMaterials(normalized);
        setActiveMaterial((prev) => {
          const prevId = prev?.id || prev?._id;
          const matched = normalized.find((doc) => doc.id === prevId);
          return matched || normalized[0]; // Preserve selection or use most recent uploaded document
        });
      } catch (error) {
        if (isMounted) {
          console.error("Error loading saved materials:", error);
        }
      }
    }

    loadSavedMaterials();

    return () => {
      isMounted = false;
    };
  }, [user?.id]);

  const handleMaterialUploaded = (newMaterial) => {
    const normalized = {
      ...newMaterial,
      id: newMaterial.id || newMaterial._id, // Normalize the ID field
    };

    setMaterials((prev) => [normalized, ...prev]);
    setActiveMaterial(normalized);
    setActiveTab("chat");
  };

  const handleLogout = () => {
    setMaterials([]);
    setActiveMaterial(DEFAULT_MATERIAL);
    setActiveTab("chat");
    logout();
  };

  if (loading) {
    return (
      <div className="min-h-screen w-screen flex items-center justify-center bg-slate-950 text-slate-300 text-sm">
        Checking session...
      </div>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 text-slate-900">
      {isSidebarOpen && (
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenUpload={() => setIsUploadOpen(true)}
          materials={materials}
          activeMaterialId={activeMaterial?.id}
          onSelectMaterial={(material) => {
            setActiveMaterial(material);
            setActiveTab("chat"); // Switches back to workspace view if you were on another tab
          }}
        />
      )}

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar
          topicTitle={`AI Tutor: ${activeMaterial?.title || DEFAULT_MATERIAL.title}`}
          level={level}
          setLevel={setLevel}
          user={user}
          onLogout={handleLogout}
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />
        <WorkspacePage
          level={level}
          material={activeMaterial || DEFAULT_MATERIAL}
        />
      </div>

      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUploaded={handleMaterialUploaded}
      />
    </div>
  );
}
