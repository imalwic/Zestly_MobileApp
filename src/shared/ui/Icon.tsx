import React from 'react';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '../theme/useTheme';

export type IconName = React.ComponentProps<typeof Feather>['name'];

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
}

/** Feather icon wrapper using theme text colour by default. */
export function Icon({ name, size = 20, color }: IconProps) {
  const { colors } = useTheme();
  return <Feather name={name} size={size} color={color ?? colors.text} />;
}
