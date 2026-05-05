import React from "react";
import { View, Button } from "react-native";

const Filters = ({
  category,
  setCategory,
  area,
  setArea,
}: any) => {
  return (
    <View style={{ marginBottom: 10 }}>
      <Button
        title="Category: Rent"
        onPress={() =>
          setCategory(category === "Rent" ? null : "Rent")
        }
      />
      <Button
        title="Category: Sale"
        onPress={() =>
          setCategory(category === "Sale" ? null : "Sale")
        }
      />

      <Button
        title="Area: Ahmedabad"
        onPress={() =>
          setArea(area === "Ahmedabad" ? null : "Ahmedabad")
        }
      />
      <Button
        title="Area: Mumbai"
        onPress={() =>
          setArea(area === "Mumbai" ? null : "Mumbai")
        }
      />
    </View>
  );
};

export default Filters;