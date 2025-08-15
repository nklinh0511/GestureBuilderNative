import { Text, View, StyleSheet, FlatList, TouchableOpacity, ScrollView } from "react-native";
import { useState, useEffect } from "react";
import { Link } from "expo-router";
import {Image} from 'expo-image';

export default function Index() {
  const [gesture, setGesture] = useState([]);
  const [isLoading, setLoading] = useState(true);

  const createGestureText = "Create Gesture Here"; //for some reason my text does not appear on the create button so im putting it here

  const installGesture = (arg) => {
    setGesture(arg);
  }

  async function getGestureData() {
    const url = 'https://etbd.tech/csv422/getall.php?table=nguye310_gesture';
    try {
      const response = await fetch(url);
      const result = await response.json();
      installGesture(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getGestureData();
  }, [])

  const renderItem = ({ item }) => {
    return (
      <View style={styles.itemContainer}>
        <Link
          asChild
          href={{
            pathname: '/detail',
            params: {
              id: item.id,
              gesturename: item.gesturename,
              finger: item.finger,
              curl: item.curl,
              direction: item.direction
            }
          }}
        >
          <TouchableOpacity style={styles.itemButton}>
            <Text style={styles.itemText}>{item.gesturename}</Text>
          </TouchableOpacity>
        </Link>
      </View>
    );
  }

  return (
    <View>
        <ScrollView>
            <Text style={styles.title}>Gestures Submitted</Text>
          
          {/* Loading Spinner or the actual list */}
          {isLoading ? (
            <Text style={styles.loadingText}>Loading...</Text>
          ) : (
            <FlatList
              style={styles.flatList}
              keyExtractor={item => item.id.toString()}
              data={gesture}
              renderItem={renderItem}
            />
          )}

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
    title: {
      fontSize: 28,
      fontWeight: "bold",
      letterSpacing: 2,
      marginVertical: 20,
      color: '#333',
      textAlign: "center"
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
  });
  