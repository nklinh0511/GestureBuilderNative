import { Text, View, StyleSheet, FlatList, TouchableOpacity, ScrollView } from "react-native";
import { useState, useEffect } from "react";
import { Link } from "expo-router";
import GestureBuilderImage2 from "./assets/GestureBuilder2.png";
import {Image} from 'expo-image';

export default function Index() {
  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.itemContainer}>
          <Image style={{height:200,width:300}}source={GestureBuilderImage2} /> 
        </View>

        <View style={styles.itemContainer}>
          <Text style={styles.header}>Welcome to Linh's Gesture Builder mobile app</Text>
          <Text style={styles.text1}>Please select one of the following links to learn more</Text>
        </View>

        <View style={styles.itemContainer}>
          <Link href={{pathname: '/instruction', params:{}}} style={styles.title}>
            <Text >App Description and Instruction</Text>
          </Link>
        </View>

        <View style={styles.itemContainer}>
          <Link href={{pathname: '/gesturebuilder', params:{}}}  style={styles.title}>
            <Text>Create your gesture here</Text>
          </Link>
        </View>

        <View style={styles.itemContainer}>
          <Link href={{pathname: '/gesturesubmitted', params:{}}}  style={styles.title}>
            <Text>View gesture submitted here</Text>
          </Link>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    backgroundColor: '#f9f9f9',  
    marginTop: 40,
    paddingHorizontal: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    letterSpacing: 2,
    marginVertical: 20,
    color: '#333',
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    letterSpacing: 2,
    marginVertical: 20,
    color: '#034e99', 
  },
  createButton: {
    backgroundColor: '#4CAF50',  
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 30,
    marginBottom: 20,
    alignItems: "center",
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
    width: '100%',
  },
  createButtonText: {
    fontSize: 18,
    color: 'white',
    fontWeight: "600",
    
  },
  flatList: {
    width: '100%',
  },
  itemContainer: {
    marginBottom: 15,
    width: '100%',
    paddingHorizontal: 16,
  },
  itemButton: {
    backgroundColor: '#4285F4',  // Blue button for gesture items
    paddingVertical: 15,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  itemText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#888',
    textAlign: 'center',
    marginTop: 30,
  },
  text1: {
    fontWeight: "normal",
    fontSize: 20,
    margin: 10,
  },
});
