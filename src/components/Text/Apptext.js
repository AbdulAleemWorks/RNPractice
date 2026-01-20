import React from 'react';
import { Text } from 'react-native';
import { Fonts } from '../../Theme/Fonts';

const AppText = ({ children, style, bold }) => {
  return (
    <Text
      style={[
        { fontFamily: bold ? Fonts.bold : Fonts.regular },
        style,
      ]}
    >
      {children}
    </Text>
  );
};

export default AppText;