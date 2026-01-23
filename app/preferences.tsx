import { View, Text, TextInput, TouchableOpacity, Modal, Switch } from 'react-native'
import { Picker } from '@react-native-picker/picker';
import styles from "./styles"
import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function preferences() {
  let [skipOpt, setSkipOpt] = useState("");
  let [bgColorOpt, setBgColorOpt] = useState(true);
  let [bgColor, setBgColor] = useState("rgb(0, 255, 255)");
  let [hex, setHex] = useState("#00FFFF");
  const [defaultBg, setDefaultBg] = useState("");
  const [saveVisible, setSaveVisible] = useState(false);
  const [infoVisible, setInfoVisible] = useState(false);
  const [unsavedVisible, setUnsavedVisible] = useState(false);
  const [textColor, setTextColor] = useState("#000000");
  const [timerOpt, setTimerOpt] = useState(false);
  const [timerSec, setTimerSec] = useState(0);
  const [timerMin, setTimerMin] = useState(0);
  const [unsaved, setUnsaved] = useState(false);
  const [r, setR] = useState("");
  const [g, setG] = useState("");
  const [b, setB] = useState("");
  const saveChanges = async () => {
    let newBgColor = bgColor;
    if (defaultBg === "1") newBgColor = "rgb(0, 255, 255)";
    else if (defaultBg === "2") newBgColor = "rgb(0, 0, 255)";
    else if (defaultBg === "3") newBgColor = "rgb(144, 238, 144)";
    else if (defaultBg === "4") newBgColor = "rgb(0, 255, 0)";
    else if (defaultBg === "5") newBgColor = "rgb(24,24,24)";
    else if (defaultBg === "6") newBgColor = "rgb(255,255,255)";
    else if (defaultBg === "7"){
      if(r && g && b) newBgColor = `rgb(${r},${g},${b})`;
      else if(hex) newBgColor = hex
    }
    await AsyncStorage.setItem("SkipOpt", skipOpt);
    await AsyncStorage.setItem("appBgColor", newBgColor);
    await AsyncStorage.setItem("randomNav", String(bgColorOpt));
    await AsyncStorage.setItem("BgOpt", defaultBg);
    await AsyncStorage.setItem("timerOpt", String(timerOpt));
    await AsyncStorage.setItem("timerMin", String(timerMin));
    await AsyncStorage.setItem("timerSec", String(timerSec));
    setBgColor(newBgColor);
    setSaveVisible(true);
    if(defaultBg === "2" || defaultBg === "5") setTextColor("#FFFFFF")
    else setTextColor("#000000")
    setUnsaved(false);
    setUnsavedVisible(false);
  };
  useEffect(() => {
    (async () => {
      const savedColor = await AsyncStorage.getItem("appBgColor");
      const savedRandom = await AsyncStorage.getItem("randomNav");
      const savedSkipOpt = await AsyncStorage.getItem("SkipOpt");
      const savedBgOpt = await AsyncStorage.getItem("BgOpt");
      const savedTimerOpt = await AsyncStorage.getItem("timerOpt");
      const savedTimerMin = await AsyncStorage.getItem("timerMin");
      const savedTimerSec = await AsyncStorage.getItem("timerSec");
      if (savedColor) setBgColor(savedColor);
      if (savedRandom) setBgColorOpt(Boolean(savedRandom === "true"));
      if (savedSkipOpt) setSkipOpt(savedSkipOpt);
      if (savedBgOpt) setDefaultBg(savedBgOpt);
      if (savedTimerOpt) setTimerOpt(Boolean(savedTimerOpt === "true"));
      if (savedTimerMin) setTimerMin(Number(savedTimerMin));
      if (savedTimerSec) setTimerSec(Number(savedTimerSec));
    })();
  }, []);
  const CustomText = ({ children }: { children: React.ReactNode }) => {
    return <Text style={{color: textColor}}>{children}</Text>
  }
  const confirmNavigation = () => {
    if(unsaved) setUnsavedVisible(true);
    else router.replace("/");
  }
  return (
    <View style={[styles.indexView, {backgroundColor: bgColor}]}>
      <CustomText><Text style={[styles.title, {marginBottom: 10}]}>Preferences</Text></CustomText>
      <View style={[styles.horizontalView, {margin: 3}]}>
        <CustomText>Skip Option: </CustomText>
        <Picker selectedValue={skipOpt} onValueChange={(itemValue) => {setSkipOpt(itemValue); setUnsaved(true);}}>
          <Picker.Item label="Default (Wait for 10 seconds)" value="1" />
          <Picker.Item label="Enabled" value="2" />
          <Picker.Item label="Disabled" value="3" />
        </Picker>
      </View>
      <View style={[styles.horizontalView, {margin: 3}]}>
        <CustomText>Random Color Navigation</CustomText>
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
        <Text>:   </Text>
        <Switch
          value={bgColorOpt}
          onValueChange={() => {setBgColorOpt(!bgColorOpt); setUnsaved(true);}}
        />
      </View>
      <View style={[styles.horizontalView, {margin: 3}]}>
        <CustomText>Default Background Color: </CustomText>
        <Picker selectedValue={defaultBg} onValueChange={(itemValue) => {setDefaultBg(itemValue); setUnsaved(true);}}>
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
        <CustomText>Custom: rgb(</CustomText>
        <TextInput 
          style={styles.colorTextInput}
          maxLength={3}
          placeholder='0-255'
          placeholderTextColor="#808080"
          onChangeText={(value) => {setR(value); setUnsaved(true);}}
        />
        <CustomText>,</CustomText>
        <TextInput
          style={styles.colorTextInput}
          maxLength={3}
          placeholder='0-255'
          placeholderTextColor="#808080"
          onChangeText={(value) => {setG(value); setUnsaved(true);}}
        />
        <CustomText>,</CustomText>
        <TextInput
          style={styles.colorTextInput}
          maxLength={3}
          placeholder='0-255'
          placeholderTextColor="#808080"
          onChangeText={(value) => {setB(value); setUnsaved(true)}}
        />
        <CustomText>)  Or  HEX code: #</CustomText>
        <TextInput
          style={[styles.colorTextInput, {width: 50}]}
          maxLength={6}
          placeholder='FFFFFF'
          placeholderTextColor="#808080"
          onChangeText={(value) => {setHex("#" + value);}}
        />
      </View>
      <View style={[styles.horizontalView, {margin: 3}]}>
        <CustomText>Timer:  </CustomText>
        <Switch
          value={timerOpt}
          onValueChange={() => {setTimerOpt(!timerOpt); setUnsaved(true);}}
        />
      </View>
      <View style={[styles.horizontalView, {display: timerOpt ? "flex" : "none"}]}>
        <CustomText>Timer Duration: </CustomText>
        <TextInput 
          style={[styles.colorTextInput, {width: 20}]}
          maxLength={2}
          placeholder='00'
          placeholderTextColor="#808080"
          defaultValue={String(timerMin)}
          onChangeText={(value) => {setTimerMin(Number(value)); setUnsaved(true);}}
        />
        <CustomText>minutes </CustomText>
        <TextInput
          style={[styles.colorTextInput, {width: 20}]}
          maxLength={2}
          placeholder='00'
          placeholderTextColor="#808080"
          defaultValue={String(timerSec)}
          onChangeText={(value) => {setTimerSec(Number(value)); setUnsaved(true);}}
        />
        <CustomText>seconds</CustomText>
      </View>
      <View style={styles.horizontalView}>
        <TouchableOpacity style={[styles.button, {marginHorizontal: 3}]} onPress={() => {confirmNavigation()}}>
          <Text style={styles.optionButtonText}>Back</Text>
        </TouchableOpacity>
        <Modal transparent={true} animationType="fade" visible={unsavedVisible} onRequestClose={() => setUnsavedVisible(false)}>
          <View style={styles.modalBg}>
            <View style={[styles.modal, {width: 250}]}>
              <View style={{alignItems: "flex-end"}}>
                <MaterialIcons name="close" color="red" size={20} onPress={() => {setUnsavedVisible(false)}}/>
              </View>
              <Text style={{ fontSize: 16, marginBottom: 15 }}>
                You have unsaved changes. Save changes?
              </Text>
              <View style={{justifyContent: "space-between", flexDirection: "row", marginTop: 10}}>
                <TouchableOpacity style={[styles.modalButton, {borderColor: "blue", borderWidth: 2}]} onPress={() => {setUnsavedVisible(false); router.replace("/");}}>
                  <Text style={{ color: "blue" }}>Discard</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.modalButton, {backgroundColor: "blue"}]} onPress={() => {saveChanges();}}>
                  <Text style={{ color: "white" }}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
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