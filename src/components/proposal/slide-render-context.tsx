"use client";

import * as React from "react";

export type SlideRenderMode = "stage" | "static";

const SlideRenderModeContext = React.createContext<SlideRenderMode>("stage");

export function SlideRenderModeProvider({
  mode,
  children,
}: {
  mode: SlideRenderMode;
  children: React.ReactNode;
}) {
  return (
    <SlideRenderModeContext.Provider value={mode}>
      {children}
    </SlideRenderModeContext.Provider>
  );
}

export function useSlideRenderMode(): SlideRenderMode {
  return React.useContext(SlideRenderModeContext);
}
