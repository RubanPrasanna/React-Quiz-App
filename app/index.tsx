import { useEffect, useState } from 'react';
import { router } from "expo-router";
import { Text, View, TouchableOpacity, Image } from "react-native";
import { useQuiz } from "../context/QuizContext";
import styles from "./styles"
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Index(){
  const {currentQuestionIndex} = useQuiz();
  const [buttonText, setButtonText] = useState("Start");
  const [bg, setBg] = useState("rgb(0, 255, 255)")
  const handleText = () => {
    if(currentQuestionIndex > 0) setButtonText("Resume")
    else setButtonText("Start")
  }
  useEffect(() => {
    handleText();
    (async () => {
      const savedBgColor = await AsyncStorage.getItem("appBgColor");
      if(savedBgColor) setBg(savedBgColor)
    })();
  })
  return (
    <View style={[styles.indexView, {backgroundColor: bg}]}>
      <Text style={[styles.title, {}]}>Quiz!</Text>
      <Image
        source={require("../assets/images/Question_Mark.jpg")}
        style={styles.margin}
      />
      <TouchableOpacity style={styles.button} onPress={() => {router.push("/quiz");}}>
        <Text style={styles.buttonText}>{buttonText} Quiz</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => {router.push("/preferences")}}>
        <Text style={styles.buttonText}>Preferences</Text>
      </TouchableOpacity>
    </View>
  );
}