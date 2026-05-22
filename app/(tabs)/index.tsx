import React from "react";
import { StyleSheet, View } from "react-native";

import IconCard from "../../components/IconCard";

export default function App() {
  return (
    <View style={styles.container}>

      <View style={styles.iconsContainer}>
        <IconCard
          icon="home"
          title="Home"
        />

        <IconCard
          icon="person"
          title="Profile"
        />

        <IconCard
          icon="settings"
          title="Settings"
        />

        <IconCard
          icon="heart"
          title="Favorites"
        />
      </View>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
  },

  iconsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
});