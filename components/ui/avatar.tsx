import React from "react";
import { View, ActivityIndicator } from "react-native";
import { Image } from "expo-image";

type AvatarProps = {
  uri?: string;
  size?: number;
  rounded?: number;
  backgroundColorClassName?: string;
  className?: string;
  accessibilityLabel?: string;
};

export function Avatar({
  uri,
  size = 40,
  rounded = 9999,
  backgroundColorClassName = "bg-gray-100",
  className,
  accessibilityLabel,
}: AvatarProps) {
  const borderRadius = rounded === 9999 ? size / 2 : rounded;

  return (
    <View
      className={`${backgroundColorClassName} overflow-hidden justify-center items-center ${className ?? ""}`}
      style={{ width: size, height: size, borderRadius }}
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
    >
      {uri ? (
        <Image
          source={{ uri }}
          style={{ width: size, height: size, borderRadius }}
          contentFit="cover"
          transition={150}
          placeholder={
            // simple tiny transparent placeholder
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGMAAQAABQABt0iW3gAAAABJRU5ErkJggg=="
          }
        />)
      ) : (
        <ActivityIndicator />
      )}
    </View>
  );
}

export default Avatar;


