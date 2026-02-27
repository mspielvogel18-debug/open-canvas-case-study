"use client";

import { Canvas } from "@/components/canvas/canvas";
import { GraphProvider } from "@/contexts/GraphContext";
import { ThreadProvider } from "@/contexts/ThreadProvider";
import { UserProvider } from "@/contexts/UserContext";
import { AssistantProvider } from "@/contexts/AssistantContext";

export default function Home() {
  return (
    <UserProvider>
      <AssistantProvider>
        <ThreadProvider>
          <GraphProvider>
            <Canvas />
          </GraphProvider>
        </ThreadProvider>
      </AssistantProvider>
    </UserProvider>
  );
}
