import { View, ViewProps } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ThemedViewProps extends ViewProps {
  variant?: 'default' | 'secondary' | 'tertiary' | 'card';
}

export function ThemedView({ style, variant = 'default', ...props }: ThemedViewProps) {
  const { colors } = useTheme();
  
  const backgrounds = {
    default: colors.background,
    secondary: colors.backgroundSecondary,
    tertiary: colors.backgroundTertiary,
    card: colors.card,
  };
  
  return (
    <View 
      style={[{ backgroundColor: backgrounds[variant] }, style]} 
      {...props} 
    />
  );
}