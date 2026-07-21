"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

// R3F must never touch the server render — load client-only.
const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => <div className="scene-loader" />,
});

export default function SceneBackground() {
  return (
    <div className="scene-bg" aria-hidden="true">
      <Suspense fallback={<div className="scene-loader" />}>
        <Scene />
      </Suspense>
    </div>
  );
}
