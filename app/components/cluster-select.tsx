"use client";

import React from "react";

export function ClusterSelect() {
  return (
    <div
      className="flex select-none items-center gap-1.5 px-2 py-1 font-mono text-xs font-bold text-ink"
      title="Solana Devnet (Safe Execution Environment)"
    >
      <span className="h-2 w-2 rounded-full bg-sol-green" />
      <span>Devnet</span>
    </div>
  );
}
