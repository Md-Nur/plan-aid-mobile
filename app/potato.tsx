import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Link } from "expo-router";

const Potato = () => {
  return (
    <View className="flex-1 items-center justify-center">
      <Text>আলু</Text>
      <Link className="my-3 border-b" href="/">
        হোমে যান
      </Link>
    </View>
  );
};

export default Potato;

const styles = StyleSheet.create({});
