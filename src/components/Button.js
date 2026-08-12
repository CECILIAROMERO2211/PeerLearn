import React from "react";
import { TouchableOpacity, Text } from "react-native";

export default function Button({
  title,
  onPress,
  style,
  textStyle,
  disabled = false,
  children,
}) {
  return (
    <TouchableOpacity
      style={style}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      {children ? children : <Text style={textStyle}>{title}</Text>}
    </TouchableOpacity>
  );
}