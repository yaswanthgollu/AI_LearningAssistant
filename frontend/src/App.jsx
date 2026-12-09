import { useState, useEffect } from "react";
import { useAuth } from "./context/AuthContext.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import Sidebar from "./components/layout/Sidebar";
import TopBar from "./components/layout/TopBar";
import WorkspacePage from "./pages/WorkspacePage";
import UploadModal from "./components/materials/UploadModal";
import { listMaterialsApi } from "./api/materialApi";

const DEFAULT_MATERIAL = {
  id: "ai-general-knowledge-sample",
  title: "Artificial Intelligence",
  fileName: "Artificial_Intelligence.txt",
  content: `Artificial Intelligence: General Knowledge

What is Artificial Intelligence?
Artificial intelligence (AI) is the field of creating computer systems that can perform tasks such as recognizing patterns, understanding language, making predictions, and helping with decisions. AI systems do not necessarily think or feel like people.

Machine Learning
Machine learning is a type of AI in which a computer learns patterns from examples or data instead of being given a separate rule for every situation. The quality and variety of the data can affect how well the system works.

Generative AI
Generative AI creates new content, such as text, images, audio, or code, based on patterns learned during training. A large language model is a kind of generative AI that produces text by predicting likely next pieces of text from its input and prior context.

Limitations and Responsible Use
AI can make mistakes, reflect biases in its data, or provide answers that sound confident but are incorrect. Important information should be checked against reliable sources, and sensitive personal information should be handled carefully.`,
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
