import { SelectList } from 'react-native-dropdown-select-list'
import { Text, View, StyleSheet, FlatList, TouchableOpacity, ScrollView, TextInput } from "react-native";
import {useState} from 'react';

export default function Index(){
  const [gestureName, setGestureName] = useState('');

  type Finger = 'thumb' | 'index' | 'middle' | 'ring' | 'pinky';

  const curlStates = ['NoCurl', 'HalfCurl', 'FullCurl'] as const;
  const directions = [
  'None',
  'HorizontalRight',
  'HorizontalLeft',
  'VerticalUp',
  'VerticalDown',
  'DiagonalUpRight',
  'DiagonalUpLeft',
  'DiagonalDownRight',
  'DiagonalDownLeft',
  ] as const;

  const [fingerCurls, setFingerCurls] = useState<Record<Finger, typeof curlStates[number]>>({
    thumb: 'NoCurl',
    index: 'NoCurl',
    middle: 'NoCurl',
    ring: 'NoCurl',
    pinky: 'NoCurl',
  });

  const [fingerDirections, setFingerDirections] = useState<Record<Finger, typeof directions[number]>>({
    thumb: 'None',
    index: 'None',
    middle: 'None',
    ring: 'None',
    pinky: 'None',
  });

  const [selected, setSelected] = useState("");
  
  const data = [
      {key:'1', value:'NoCurl'},
      {key:'2', value:'HalfCurl'},
      {key:'3', value:'FullCurl'},
  ]

  const handleCurlChange = (finger: Finger, curl: typeof curlStates[number]) => {
    setFingerCurls((prev) => ({ ...prev, [finger]: curl }));
  };

  const handleDirectionChange = (finger: Finger, direction: typeof directions[number]) => {
    setFingerDirections((prev) => ({ ...prev, [finger]: direction }));
  };

  const submitGestureData = async (gesturename: string, finger: Finger, curl: typeof curlStates[number], direction: typeof directions[number]) => {
    const data = {
      gesturename,
      finger,
      curl,
      direction,
      table: 'nguye310_gesture',
    };

    try {
      const response = await fetch('https://etbd.tech/csv422/putone.php', {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      });
      const responseText = await response.text();
      console.log("Response:", responseText);
    } catch (error) {
      console.error('Error submitting gesture data:', error);
      alert('Error submitting gesture');
    }
  };

  const submitAllGestures = async () => {
    if (!gestureName) {
      alert("Please enter a gesture name");
      return;
    }

    // Loop through all fingers and send their curl and direction data one-by-one
    for (const finger of Object.keys(fingerCurls)) {
      const typedFinger = finger as Finger;
      const curl = fingerCurls[typedFinger];
      const direction = fingerDirections[typedFinger];

      // Submit each gesture one by one
      await submitGestureData(gestureName, typedFinger, curl, direction);
      console.log(gestureName);
    }

    // Reset form fields after submission
    setGestureName('');
    setFingerCurls({
      thumb: 'NoCurl', index: 'NoCurl', middle: 'NoCurl', ring: 'NoCurl', pinky: 'NoCurl',
    });
    setFingerDirections({
      thumb: 'None', index: 'None', middle: 'None', ring: 'None', pinky: 'None',
    });
  };

  return(
    <View style={styles.container}>
      <ScrollView>
      <View>
      <Text style={styles.title}>Gesture Builder</Text>

      <Text style={styles.subHeader}>Gesture Name:</Text>
        <TextInput
          style={styles.input}
          value={gestureName}
          onChangeText={setGestureName}
          placeholder="Enter gesture name"
        />

      <View style={styles.section}>
        <Text style={styles.subHeader}>Choose Finger Curls</Text>
        {Object.keys(fingerCurls).map((finger) => {
          const typedFinger = finger as Finger; // Type assertion to ensure correct key
          const data = curlStates.map((curl, index) => ({
            key: String(index + 1),
            value: curl,
          }));
          return (
            <View key={typedFinger} style={styles.row}>
              <Text>{typedFinger.charAt(0).toUpperCase() + typedFinger.slice(1)} Finger Curl:</Text>
              <SelectList
                setSelected={(val) => handleCurlChange(typedFinger, val as typeof curlStates[number])}
                data={data}
                save="value"
              />
            </View>
          );
        })}
      </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.subHeader}>Choose Finger Directions</Text>
        {Object.keys(fingerDirections).map((finger) => {
          const typedFinger = finger as Finger; // Type assertion to ensure correct key
          const data = directions.map((direction, index) => ({
            key: String(index + 1),
            value: direction,
          }));
          return (
            <View key={typedFinger} style={styles.row}>
              <Text>{typedFinger.charAt(0).toUpperCase() + typedFinger.slice(1)} Finger Direction:</Text>
              <SelectList
                setSelected={(val) => handleDirectionChange(typedFinger, val as typeof directions[number])}
                data={data}
                save="value"
              />
            </View>
          );
        })}
      </View>

      <View>
      <TouchableOpacity style={styles.to1} onPress={submitAllGestures} >
          <Text style={styles.text1}>Submit</Text>
      </TouchableOpacity>
      </View>


    </ScrollView>
    </View>
  )

};

const styles = StyleSheet.create({
  container: {
    margin: 12,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: 'white',
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 8,
    marginBottom: 10,
    width: '80%',
  },
  subHeader: {
    fontSize: 18,
    marginBottom: 10,
  },
  section: {
    marginBottom: 20,
  },
  row: {
    marginBottom: 15,
  },
  title: {
    marginTop: 32,
    fontSize: 32,
    fontWeight: "bold",
  },
  text1: {
    fontWeight: "normal",
    fontSize: 16,
    margin: 10,
  },
  to1: {
    backgroundColor: 'lightblue',
    borderRadius: 20,
    padding: 8,
    alignItems: "center",
    width: "40%",
    marginBottom: 4, 
    marginTop: 4,
  },
  flat: {
    marginTop: 24,
  },
  flatunit: {
    padding: 12,
    backgroundColor: 'lightblue',
    margin: 12,
    borderRadius: 20,
    alignItems: 'center',
  },
  flattext: {
    fontWeight: "bold",
    fontSize: 24,
    margin: 10,
  },
 
});