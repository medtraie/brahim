import { ReactNode } from 'react';
import { FeatureKey } from '@/core/types';
import { useAppStore } from '@/store/useAppStore';
import ModuleDisabled from './ModuleDisabled';

interface FeatureGuardProps {
  feature: FeatureKey;
  children: ReactNode;
}

const FeatureGuard = ({ feature, children }: FeatureGuardProps) => {
  const enabled = useAppStore((state) => state.settings.features[feature]);
  if (!enabled) {
    return <ModuleDisabled />;
  }
  return <>{children}</>;
};

export default FeatureGuard;
