"use client";

import dynamic from "next/dynamic";

const EmberParticles = dynamic(() => import("./EmberParticles"), { ssr: false });

export default function EmberParticlesWrapper() {
  return <EmberParticles />;
}
