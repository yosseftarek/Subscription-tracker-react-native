import { useLocalSearchParams } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

function subId() {
   let params= useLocalSearchParams<{id:string}>()
  return (
    <View>
      <Text>subId {params.id}</Text>
    </View>
  );
}

export default subId;
