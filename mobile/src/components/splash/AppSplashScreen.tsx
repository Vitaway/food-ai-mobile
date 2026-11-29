import { useEffect } from 'react';
import { ActivityIndicator, Image, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { APP_NAME } from '@/constants/site';
import { APP_WORDMARK, BRAND_NAVY } from '@/constants/brand';

export function AppSplashScreen() {
  const insets = useSafeAreaInsets();
  const logoOpacity = useSharedValue(0);

  useEffect(() => {
    logoOpacity.value = withTiming(1, { duration: 400, easing: Easing.out(Easing.cubic) });
  }, [logoOpacity]);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
  }));

  return (
    <View
      className="flex-1 items-center justify-center"
      style={{
        backgroundColor: '#FFFFFF',
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
      }}>
      <Animated.View style={logoStyle}>
        <Image
          source={APP_WORDMARK}
          accessibilityLabel={APP_NAME}
          resizeMode="contain"
          style={{ width: 260, height: 59 }}
        />
      </Animated.View>

      <View className="absolute bottom-12 items-center">
        <ActivityIndicator color={BRAND_NAVY} />
      </View>
    </View>
  );
}
