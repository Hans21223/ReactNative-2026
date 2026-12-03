import { FontAwesome } from "@expo/vector-icons";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

const HEART_COLORS = [
  "orange",
  "#E53935",
  "#E91E63",
  "#9C27B0",
  "#2196F3",
  "#00BCD4",
  "#4CAF50",
  "#FF5722",
  "#FFB300",
];

const pickRandomColor = (current: string) => {
  const choices = HEART_COLORS.filter((color) => color !== current);
  return choices[Math.floor(Math.random() * choices.length)];
};

export default function Heartbeat() {
  const [count, setCount] = useState(0);
  const [heartColor, setHeartColor] = useState("orange");

  const onPressHeart = () => {
    setCount((prev) => prev + 1);
    setHeartColor((prev) => pickRandomColor(prev));
  };

  return (
    <View>
      <View
        style={{
          flexDirection: "row",
          padding: 20,
          justifyContent: "space-around",
          alignItems: "center",
        }}
      >
        <TouchableOpacity onPress={onPressHeart}>
          <FontAwesome name="heart" size={40} color={heartColor} />
        </TouchableOpacity>
        <Text style={{ fontSize: 40 }}>{count}</Text>
      </View>
    </View>
  );
}
