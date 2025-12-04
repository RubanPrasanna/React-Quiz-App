import { View, Text, TextInput, TouchableOpacity, Modal } from 'react-native'
import { Picker } from '@react-native-picker/picker';
import styles from "./styles"
import { useState } from 'react';
import { router } from 'expo-router';
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function preferences() {
  const [skipOpt, setSkipOpt] = useState();
  const [bgColorOpt, setBgColorOpt] = useState("");
  const [bgColor, setBgColor] = useState("rgb(0, 255, 255)");
  const [defaultBg, setDefaultBg] = useState();
  const [saveVisible, setSaveVisible] = useState(false);
  const [infoVisible, setInfoVisible] = useState(false);
  const [r, setR] = useState("");
  const [g, setG] = useState("");
  const [b, setB] = useState("");
  const saveChanges = async () => {
    let color = "rgb(0, 255, 255)";
    if (defaultBg === "1") color = "rgb(0, 255, 255)";
    else if (defaultBg === "2") color = "rgb(0, 0, 255)";
    else if (defaultBg === "3") color = "rgb(144, 238, 144)";
    else if (defaultBg === "4") color = "rgb(0, 255, 0)";
    else if (defaultBg === "5") color = "rgb(24,24,24)";
    else if (defaultBg === "6") color = "rgb(255,255,255)";
    else if (defaultBg === "7") color = `rgb(${r},${g},${b})`;
    await AsyncStorage.setItem("appBgColor", color);
    await AsyncStorage.setItem("randomNav", bgColorOpt);
    setBgColor(color);
    setSaveVisible(true);
  };
  /* useEffect(() => {
    (async () => {
      const savedColor = await AsyncStorage.getItem("appBgColor");
      const savedRandom = await AsyncStorage.getItem("randomNav");

      if (savedColor) setBgColor(savedColor);
      setRandomNav(savedRandom !== "2"); // "2" means disabled
    })();
  }, []); */
  const CustomText = ({ children }: { children: React.ReactNode }) => {
    return <Text style={[{ color: defaultBg === "2" || defaultBg === "5" ? "#FFFFFF" : "#000000" }]}>{children}</Text>
  }
  return (
    <View style={[styles.indexView, {backgroundColor: bgColor}]}>
      <Text style={[styles.title, {marginBottom: 10}]}>Preferences</Text>
      <View style={[styles.horizontalView, {margin: 3}]}>
        <Text>Skip Option: </Text>
        <Picker selectedValue={skipOpt} onValueChange={(itemValue) => setSkipOpt(itemValue)}>
          <Picker.Item label="Default (Wait for 10 seconds)" value="1" />
          <Picker.Item label="Enabled" value="2" />
          <Picker.Item label="Disabled" value="3" />
        </Picker>
      </View>
      <View style={[styles.horizontalView, {margin: 3}]}>
        <Text>Random Color Navigation</Text>
        <MaterialIcons name="info" size={13} color="blue" style={{marginHorizontal: 2}} onPress={() => {setInfoVisible(true)}}/>
        <Modal transparent={true} animationType="fade" visible={infoVisible} onRequestClose={() => setInfoVisible(false)}>
          <View style={styles.modalBg}>
            <View style={[styles.modal, {width: 350}]}>
              <Text style={{ fontSize: 16, marginBottom: 15 }}>
                When enabled, each question will have a random background color. Recommended to disable if you are sensitive to flashing random colors.
              </Text>
              <TouchableOpacity onPress={() => setInfoVisible(false)} style={styles.modalButton}>
                <Text style={{ color: "blue" }}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
        <Text>: </Text>
        <Picker selectedValue={bgColorOpt} onValueChange={(itemValue) => setBgColorOpt(itemValue)}>
          <Picker.Item label="Default (Enabled)" value="1" />
          <Picker.Item label="Disabled" value="2" />
        </Picker>
      </View>
      <View style={[styles.horizontalView, {margin: 3}]}>
        <Text>Default Background Color: </Text>
        <Picker selectedValue={defaultBg} onValueChange={(itemValue) => setDefaultBg(itemValue)}>
          <Picker.Item label="Default (Light Blue)" value="1" />
          <Picker.Item label="Blue" value="2" />
          <Picker.Item label="Light Green" value="3" />
          <Picker.Item label="Green" value="4" />
          <Picker.Item label="Dark Mode" value="5" />
          <Picker.Item label="Light Mode" value="6" />
          <Picker.Item label="Custom" value="7" />
        </Picker>
      </View>
      <View style={[styles.horizontalView, {display: defaultBg === "7" ? "flex" : "none"}]}>
        <Text>Custom: rgb(</Text>
        <TextInput 
          style={styles.colorTextInput}
          maxLength={3}
          placeholder='0-255'
          placeholderTextColor="#808080"
          onChangeText={setR}
        />
        <Text>,</Text>
        <TextInput
          style={styles.colorTextInput}
          maxLength={3}
          placeholder='0-255'
          placeholderTextColor="#808080"
          onChangeText={setG}
        />
        <Text>,</Text>
        <TextInput
          style={styles.colorTextInput}
          maxLength={3}
          placeholder='0-255'
          placeholderTextColor="#808080"
          onChangeText={setB}
        />
        <Text>)</Text>
      </View>
      <View style={[styles.horizontalView, {zIndex: 1}]}>
        <TouchableOpacity style={[styles.button, {marginHorizontal: 3}]} onPress={() => {router.replace("/");}}>
          <Text style={styles.optionButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, {marginHorizontal: 3}]} onPress={() => {saveChanges()}}>
          <Text style={styles.optionButtonText}>Save Changes</Text>
        </TouchableOpacity>
      </View>
      <Modal transparent={true} animationType="fade" visible={saveVisible} onRequestClose={() => setSaveVisible(false)}>
        <View style={styles.modalBg}>
          <View style={[styles.modal, {width: 280}]}>
            <Text style={{ fontSize: 16, marginBottom: 15 }}>Saved successfully!</Text>
            <TouchableOpacity style={styles.modalButton} onPress={() => setSaveVisible(false)}>
              <Text style={{ color: "blue" }}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  )
}