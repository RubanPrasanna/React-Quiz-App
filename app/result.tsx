import { View, Text, TouchableOpacity } from "react-native";
import styles from "./styles";
import { router } from "expo-router";
import { useQuiz } from "../context/QuizContext";
import { useEffect, useState } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function result() {
  const {score, resetQuiz} = useQuiz();
  const [bg, setBg] = useState("rgb(0, 255, 255)");
  useEffect(() => {
    (async () => {
      const savedBgColor = await AsyncStorage.getItem("appBgColor");
      if(savedBgColor) setBg(savedBgColor)
    })();
  })
  return (
    <View style={[styles.view, {backgroundColor: bg}]}>
      <Text>Your Score:</Text>
      <Text style={styles.scoreText}>{score}/50</Text>
      <TouchableOpacity style={styles.button} onPress={() => {resetQuiz(); router.replace("/");}}>
        <Text style={styles.buttonText}>Reset</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => {router.replace("/QuestionsAndAnswers");}}>
        <Text style={styles.buttonText}>See Answers</Text>
      </TouchableOpacity>
    </View>
  )
}