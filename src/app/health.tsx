import Bmi, { BMI_TABLE } from "@/components/week5/Bmi";
import Heartbeat from "@/components/week5/Heartbeat";
import React, { useState } from "react";
import { ScrollView, Text, View } from "react-native";

export default function Health() {
  const [activeCategory, setActiveCategory] = useState("Normal");

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "lightblue" }}
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: "center",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 18,
          fontWeight: "bold",
          color: "#1B3A4B",
          textAlign: "center",
          marginBottom: 8,
        }}
      >
        กานต์ ไชยวิเศษสกุล 67122420015
      </Text>

      <Bmi onCategoryChange={setActiveCategory} />
      <Heartbeat />

      {/* ตารางเกณฑ์ BMI จากสไลด์ */}
      <View
        style={{
          backgroundColor: "white",
          borderRadius: 10,
          padding: 12,
          marginTop: 8,
        }}
      >
        <Text
          style={{
            fontSize: 15,
            fontWeight: "bold",
            color: "#333",
            marginBottom: 8,
            textAlign: "center",
          }}
        >
          BMI Table
        </Text>

        {/* แถบสี 5 ระดับตามสไลด์ */}
        <View
          style={{
            flexDirection: "row",
            height: 8,
            borderRadius: 4,
            overflow: "hidden",
            marginBottom: 8,
          }}
        >
          {BMI_TABLE.map((row) => (
            <View
              key={row.label}
              style={{ flex: 1, backgroundColor: row.color }}
            />
          ))}
        </View>

        {/* หัวตาราง */}
        <View
          style={{
            flexDirection: "row",
            paddingVertical: 4,
            paddingHorizontal: 8,
            borderBottomWidth: 1,
            borderBottomColor: "#E0E0E0",
          }}
        >
          <Text style={{ flex: 1, fontWeight: "bold", fontSize: 13, color: "#555" }}>
            BMI
          </Text>
          <Text style={{ flex: 1.4, fontWeight: "bold", fontSize: 13, color: "#555" }}>
            Category
          </Text>
        </View>

        {/* แถวข้อมูล */}
        {BMI_TABLE.map((row) => {
          const isActive = activeCategory === row.label;
          return (
            <View
              key={row.label}
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingVertical: 6,
                paddingHorizontal: 8,
                marginTop: 4,
                borderRadius: 6,
                backgroundColor: isActive ? row.lightColor : "transparent",
                borderLeftWidth: 5,
                borderLeftColor: row.color,
              }}
            >
              <Text
                style={{
                  flex: 1,
                  fontSize: 13,
                  fontWeight: isActive ? "bold" : "500",
                  color: isActive ? row.color : "#333",
                }}
              >
                {row.range}
              </Text>
              <Text
                style={{
                  flex: 1.4,
                  fontSize: 13,
                  fontWeight: isActive ? "bold" : "400",
                  color: isActive ? row.color : "#333",
                }}
              >
                {row.label}
              </Text>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}
