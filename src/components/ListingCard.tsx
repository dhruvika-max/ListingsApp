import React from "react";
import { View, Text } from "react-native";

const ListingCard = ({ item }: any) => {
  return (
    <View
      style={{
        padding: 12,
        borderWidth: 1,
        marginBottom: 10,
        borderRadius: 8,
      }}
    >
      <Text>{item.title}</Text>
      <Text>{item.category}</Text>
      <Text>{item.area}</Text>
      <Text>
        {new Date(
          item.createdAt?.seconds * 1000
        ).toDateString()}
      </Text>
    </View>
  );
};

export default ListingCard;