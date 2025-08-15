import { Text, View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { Link, useLocalSearchParams } from "expo-router";
import { Image } from "expo-image";
import { useState, useEffect } from "react";
import GestureBuilderImage from "./assets/GestureBuilder.png";
import GestureBuilderImage3 from "./assets/GestureBuilder3.png";
import GestureBuilderImage4 from "./assets/GestureBuilder4.png";
import GestureBuilderImage5 from "./assets/GestureBuilder5.png";
import { description1, description2, description3, description4, description5, description6, description7, description8, description9 } from "./assets/index.js"

export default function Instruction() {
  return (
    <View style={styles.container}>
      <ScrollView>
        <Text style = {styles.title}>Description and Instruction</Text>
        <View style={styles.itemContainer}>
            <Image style={{height:200,width:300}}source={GestureBuilderImage} /> 
        </View>

        <Text style={styles.text1}>{description1}</Text>
        <View style={styles.itemContainer}>
            <Image style={{height:200,width:300}}source={GestureBuilderImage3} /> 
        </View>
        <Text style={styles.text1}>{description2}</Text>
        <View style={styles.itemContainer}>
            <Image style={{height:200,width:300}}source={GestureBuilderImage4} /> 
        </View>
        <Text style={styles.text1}>{description3}</Text>
        <View style={styles.itemContainer}>
            <Image style={{height:200,width:300}}source={GestureBuilderImage5} /> 
        </View>
        <Text style={styles.text1}>{description5}</Text>
        <Text style={styles.text1}>{description6}</Text>
        <Text style={styles.text1}>{description7}</Text>
        <Text style={styles.text1}>{description8}</Text>
        <Text style={styles.text1}>{description9}</Text>
      </ScrollView>    
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: 'white',
    marginTop: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  text1: {
    fontWeight: "normal",
    fontSize: 20,
    margin: 10,
  },
  image: {
    height: 400,
    width: 300,
    marginBottom: 20,
  },
  to2: {
    backgroundColor: 'lightblue',
    borderRadius: 20,
    padding: 12,
    alignItems: "center",
    width: "40%",
    marginBottom: 12,
  },
  totext: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  itemContainer: {
    marginBottom: 15,
    width: '100%',
    paddingHorizontal: 16,
  },
});