import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import AppText from '../Text/Apptext';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const Large3dCustomButton = ({
  onPress,
  onPressOut,
  title,
  width = 100,
  height = 100,
  buttonColor = '#82b582',
  shadowColor = '#273627',
  textColor = '#000',
}) => {
  const isPressed = useSharedValue(false);

  const handlePressIn = () => {
    'worklet';
    isPressed.value = true;
  };

  const handlePressOut = () => {
    'worklet';
    isPressed.value = false;
    if (onPressOut) {
      onPressOut();
    }
  };

  // Animated style for the top square (keycap)
  const topSquareStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: withTiming(isPressed.value ? 8 : 0, {
            duration: 100,
          }),
        },
        {
          translateX: withTiming(isPressed.value ? 0 : 8, {
            duration: 100,
          }),
        },
      ],
    };
  });

  return (
    <View style={[styles.buttonWrapper, { width: width -2, height: height + 8 }]}>
      {/* Shadow/underneath square - offset and darker */}
      <View
        style={[
          styles.shadowSquare,
          {
            backgroundColor: shadowColor,
            borderRadius: 12,
          },
        ]}
      />

      {/* Top square (keycap) - the pressable part */}
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          styles.topSquare,
          topSquareStyle,
          {
            width,
            height,
            borderRadius: 12,
            backgroundColor: buttonColor,
          },
        ]}
      >
        <AppText bold style={[styles.buttonText, { color: textColor }]}>
          {title}
        </AppText>
      </AnimatedPressable>
    </View>
  );
};

const styles = StyleSheet.create({
  buttonWrapper: {
    alignItems: 'center',
  },
  shadowSquare: {
    borderBlockColor:'black',
    borderWidth:2,
    position: 'absolute',
    top: 8,
    left: 0,
    right: 0,
    bottom: 0,
  },
  topSquare: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderBlockColor: 'rgba(0,0,0,0.1)',
    left:8,
  },
  buttonText: {
    fontSize: 18,
  },
});

export default Large3dCustomButton;

