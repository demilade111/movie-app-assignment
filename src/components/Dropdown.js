import React from "react";
import { View, Text, StyleSheet, Platform } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { theme } from "../config/theme";

export function Dropdown({ label, value, options, onValueChange }) {
  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={value}
          onValueChange={onValueChange}
          style={styles.picker}
          dropdownIconColor={theme.colors.text}
          itemStyle={
            Platform.OS === "ios"
              ? styles.pickerItem
              : { color: theme.colors.text }
          }
          mode="dropdown"
        >
          {options.map((opt) => (
            <Picker.Item
              key={opt.value}
              label={opt.label}
              value={opt.value}
              color={
                Platform.OS === "ios" ? theme.colors.text : theme.colors.text
              }
            />
          ))}
        </Picker>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "60%", // Flexible but centered
    alignSelf: "center",
    marginVertical: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: theme.colors.textSecondary,
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 4, // Clean look
    backgroundColor: theme.colors.card,
    height: 50,
    justifyContent: "center",
  },
  picker: {
    height: 50,
    color: theme.colors.text,
    width: "100%",
  },
  pickerItem: {
    fontSize: 14,
    color: theme.colors.text,
  },
});
