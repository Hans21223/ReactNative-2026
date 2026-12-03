import React, { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

const BUTTON_COLORS = [
  "blue",
  "#43A047",
  "#8E24AA",
  "#E53935",
  "#FB8C00",
  "#00897B",
  "#3949AB",
];

export const BMI_TABLE = [
  { range: "< 18.5", label: "Underweight", color: "#154375", lightColor: "#E3EDF7" },
  { range: "18.5 - 24.9", label: "Normal", color: "#2F989F", lightColor: "#E0F3F4" },
  { range: "25 - 29.9", label: "Overweight", color: "#F28D59", lightColor: "#FDF0E8" },
  { range: "30 - 34.9", label: "Obese", color: "#E9532A", lightColor: "#FCEAE4" },
  { range: "35 <", label: "Extremely Obese", color: "#B71C28", lightColor: "#F9E3E5" },
];

const sanitizeNumericInput = (text: string) => {
  const cleaned = text.replace(/[^0-9.]/g, "");
  const [whole, ...decimals] = cleaned.split(".");
  return decimals.length > 0 ? `${whole}.${decimals.join("")}` : whole;
};

type BmiProps = {
  onCategoryChange?: (category: string) => void;
};

export default function Bmi({ onCategoryChange }: BmiProps) {
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("170");
  const [bmi, setBmi] = useState("24.22");
  const [description, setDescription] = useState("Normal");
  const [colorIndex, setColorIndex] = useState(0);

  console.log("STATE : ", weight, height, bmi, description);

  const onPressButton = () => {
    console.log("Calculate button is pressed!!!");
    setColorIndex((prev) => (prev + 1) % BUTTON_COLORS.length);

    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (!w || !h || h <= 0) {
      setBmi("0");
      setDescription("");
      onCategoryChange?.("");
      return;
    }

    const output = w / ((h / 100) * (h / 100));
    setBmi(output.toFixed(2));

    let nextDescription = "";
    if (output < 18.5) {
      nextDescription = "Underweight";
    } else if (output < 25) {
      nextDescription = "Normal";
    } else if (output < 30) {
      nextDescription = "Overweight";
    } else if (output < 35) {
      nextDescription = "Obese";
    } else {
      nextDescription = "Extremely Obese";
    }
    setDescription(nextDescription);
    onCategoryChange?.(nextDescription);
  };

  return (
    <View>
      {/* แถวที่ 1 */}
      <View
        style={{
          backgroundColor: "white",
          padding: 20,
          marginVertical: 8,
          borderRadius: 10,
          height: 110,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <View style={{ flex: 1, height: "100%", justifyContent: "space-around" }}>
          <Text style={{ fontSize: 18, color: "#222" }}>Weight (kg.)</Text>
          <TextInput
            value={weight}
            style={{ fontSize: 20, color: "#666" }}
            keyboardType="decimal-pad"
            placeholder="Input your Weight ..."
            onChangeText={(newWeight) =>
              setWeight(sanitizeNumericInput(newWeight))
            }
          />
        </View>
        <Text
          style={{
            flex: 1,
            fontSize: 38,
            fontWeight: "bold",
            color: "red",
            textAlign: "center",
          }}
        >
          {weight || "0"}
        </Text>
      </View>

      {/* แถวที่ 2 */}
      <View
        style={{
          backgroundColor: "white",
          padding: 20,
          marginVertical: 8,
          borderRadius: 10,
          height: 110,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <View style={{ flex: 1, height: "100%", justifyContent: "space-around" }}>
          <Text style={{ fontSize: 18, color: "#222" }}>Height (cm.)</Text>
          <TextInput
            value={height}
            style={{ fontSize: 20, color: "#666" }}
            keyboardType="decimal-pad"
            placeholder="Input your Height ..."
            onChangeText={(newHeight) =>
              setHeight(sanitizeNumericInput(newHeight))
            }
          />
        </View>
        <Text
          style={{
            flex: 1,
            fontSize: 38,
            fontWeight: "bold",
            color: "red",
            textAlign: "center",
          }}
        >
          {height || "0"}
        </Text>
      </View>

      {/* แถวที่ 3 */}
      <View style={{ flexDirection: "row", marginVertical: 16 }}>
        {/* ซ้าย */}
        <View
          style={{
            flex: 1,
            backgroundColor: "white",
            borderRadius: 10,
            marginRight: 8,
            height: 110,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 26, color: "#111" }}>{bmi}</Text>
        </View>
        {/* ขวา */}
        <View
          style={{
            flex: 1,
            backgroundColor: "white",
            borderRadius: 10,
            marginLeft: 8,
            height: 110,
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 10,
          }}
        >
          <Text style={{ fontSize: 24, color: "#111", textAlign: "center" }}>
            {description}
          </Text>
        </View>
      </View>

      {/* แถวที่ 4 */}
      <TouchableOpacity onPress={onPressButton}>
        <View
          style={{
            paddingVertical: 16,
            paddingHorizontal: 20,
            backgroundColor: BUTTON_COLORS[colorIndex],
            borderRadius: 40,
          }}
        >
          <Text style={{ fontSize: 24, textAlign: "center", color: "white" }}>
            Calculate
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}
