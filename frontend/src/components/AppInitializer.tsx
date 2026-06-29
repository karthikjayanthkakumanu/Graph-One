"use client";

import { useEffect } from 'react';
import { useStore } from '../store/useStore';

export default function AppInitializer({ children }: { children: React.ReactNode }) {
  const initAuth = useStore(state => state.initAuth);

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  return <>{children}</>;
}
