import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import styles from "./styles";
import { useQuiz } from "@/context/QuizContext";
import { router } from "expo-router";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

export default function QuestionsAndAnswers() {
  const { selectedAnswers, questions, resetQuiz } = useQuiz();
  return (
    <ScrollView style={styles.scrollView} contentContainerStyle={{ alignItems: "center" }}>
      <Text style={styles.title}>Answers</Text>
      {questions.map((item, index) => (
        <View key={index} style={styles.answerView}>
          <View style={styles.horizontalView}>
            <Text style={{ fontWeight: "bold" }}>Q{index + 1})</Text>
            <Text style={{ marginLeft: 3 }}>{item.question}</Text>
          </View>

          <Text style={{ fontWeight: "bold", marginTop: 10 }}>Options:</Text>
          {item.options.map((option, i) => (
            <Text key={i} style={{ marginLeft: 10 }}>• {option}</Text>
          ))}

          <View style={styles.horizontalView}>
            <Text style={{ fontWeight: "bold" }}>Selected Answer:</Text>
            <Text style={{ marginLeft: 3 }}>{selectedAnswers[index]}</Text>
            <MaterialIcons 
              name={selectedAnswers[index] === item.answer ? "check" : "close"} 
              color={selectedAnswers[index] === item.answer ? "green" : "red"} 
              size={25}
            />
          </View>

          <View style={[styles.horizontalView, { marginVertical: 3 }]}>
            <Text style={{ fontWeight: "bold" }}>Correct Answer:</Text>
            <Text style={{ marginLeft: 3 }}>{item.answer}</Text>
          </View>

          <View style={styles.horizontalView}>
            <Text style={{ fontWeight: "bold" }}>Explanation:</Text>
            <Text style={{ marginLeft: 3 }}>{item.explanation}</Text>
          </View>
        </View>
      ))}

      <TouchableOpacity style={styles.button} onPress={() => { resetQuiz(); router.replace("/"); }}>
        <Text style={styles.buttonText}>Reset Quiz</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}