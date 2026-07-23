import { useLocalSearchParams } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

function Subscription() {
   let params= useLocalSearchParams<{name:string}>()
  return (
    <View>
      <Text>Subscription {params.name}</Text>
    </View>
  );
}

export default Subscription;
