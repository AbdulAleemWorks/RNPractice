import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const Wrapper = ({ children, style }) => {
  return (
    <SafeAreaProvider>
      <LinearGradient
        colors={['#ffffff', '#66a366', '#0099ff', '#66c2ff']}
        start={{ x: 0, y: 1 }}
        end={{ x: 0, y: 0 }}
        style={{ flex: 1 }}>
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
          <View style={[styles.content, style]}>
            {children}
          </View>
        </SafeAreaView>

      </LinearGradient>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});

export default Wrapper;

