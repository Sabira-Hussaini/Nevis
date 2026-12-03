
import { useState } from "react";
import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import WorkspaceHeader from "./WorkspaceHeader";

interface WorkspaceLayoutProps {
  children: ReactNode;
}

export default function WorkspaceLayout({
  children,
}: WorkspaceLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-dvh bg-background">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <WorkspaceHeader
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
