import { View, Text, TouchableOpacity } from "react-native";
import styles from "./styles";
import { useRouter } from "expo-router";
import { useQuiz } from "../context/QuizContext";

export default function result() {
  const {score, resetQuiz} = useQuiz();
  const router = useRouter();
  return (
    <View style={styles.view}>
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