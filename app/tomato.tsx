import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Link } from "expo-router/build/link/Link";

const Tomato = () => {
  return (
    <View className="flex-1 items-center justify-center">
      <Text>টমেটো</Text>
      <Link className="my-3 border-b" href="/">
        হোমে যান
      </Link>
    </View>
  );
};

export default Tomato;

const styles = StyleSheet.create({});
