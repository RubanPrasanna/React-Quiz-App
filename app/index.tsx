import { useState } from 'react';
import { router } from "expo-router";
import { Text, View, TouchableOpacity, Image } from "react-native";
import { useQuiz } from "../context/QuizContext";
import styles from "./styles"

export default function Index(){
  const {currentQuestionIndex} = useQuiz();
  const [buttonText, setButtonText] = useState("Start");
  const handleText = () => {
    if(currentQuestionIndex > 0){
      setButtonText("Resume")
    }
    else{
      setButtonText("Start")
    }
  }
  return (
    <View style={[styles.indexView, {backgroundColor: "#00FFFF"}]}>
      <Text style={styles.title}>Quiz!</Text>
      <Image
        source={require("../assets/images/Question_Mark.jpg")}
        style={styles.margin}
      />
      <TouchableOpacity style={styles.button} onPress={() => {router.push("/quiz"); handleText();}}>
        <Text style={styles.buttonText}>{buttonText} Quiz</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => {router.push("/preferences")}}>
        <Text style={styles.buttonText}>Preferences</Text>
      </TouchableOpacity>
    </View>
  );
}