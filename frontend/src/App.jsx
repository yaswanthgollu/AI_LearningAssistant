import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import WorkspacePage from './pages/WorkspacePage';

export default function App() {
  const [activeTab, setActiveTab] = useState('chat');
  const [level, setLevel] = useState('intermediate');

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 text-slate-900">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenUpload={() => alert('Upload Modal coming next!')}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar
          topicTitle="AI Tutor: System Design & Distributed Systems"
          level={level}
          setLevel={setLevel}
        />
        <WorkspacePage level={level} />
      </div>
    </div>
  );
}