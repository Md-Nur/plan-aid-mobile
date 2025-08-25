import "./global.css";
import { Image, Text, View } from "react-native";
import Logo from "../assets/img/logo.png";
import { Link } from "expo-router";
import { colors } from "../constants/Colors";

export default function Home() {
  return (
    <View className="flex-1 items-center justify-center gap-5">
      <Image source={Logo} className="h-32 w-32 my-5" resizeMode="contain" />
      <Text
        className="text-3xl font-bold my-10"
        style={{ color: colors.primary }}
      >
        প্ল্যান্ট এইড
      </Text>
      <Link
        className="my-1 p-3 rounded"
        style={{ backgroundColor: colors.base300 }}
        href="/potato"
      >
        আলু
      </Link>
      <Link
        className="my-1 p-3"
        style={{ backgroundColor: colors.base300 }}
        href="/tomato"
      >
        টমেটো
      </Link>
    </View>
  );
}
