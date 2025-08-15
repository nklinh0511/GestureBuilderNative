import { Text, View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { Link, useLocalSearchParams } from "expo-router";
import { Image } from "expo-image";
import { useState, useEffect } from "react";

export default function Detail() {
    const {id} = useLocalSearchParams();
  const {gesturename} = useLocalSearchParams();
  const {finger} = useLocalSearchParams();
  const {curl} = useLocalSearchParams();
  const {direction} = useLocalSearchParams();

  const [textual, setTextual] = useState('Loading...');
  const [isLoading, setLoading] = useState(true);
  
  const installTextual = (arg) => {
    setTextual(arg);
  }
  
//request text from server
async function getText() { 
  const url = 'https://etbd.tech/csv422/getone.php?table=nguye310_gesture&id='+ id;
  try {
    const response = await fetch(url);
    const result = await response.text();
    installTextual(result);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
}

useEffect(()=> {
    getText(); 
  },[])

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{gesturename}</Text>
      <ScrollView>

        <Text style={styles.text1}>{finger}</Text>
        <Text style={styles.text1}>{curl}</Text>
        <Text style={styles.text1}>{direction}</Text>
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
  },
  text1: {
    fontWeight: "normal",
    fontSize: 24,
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
});