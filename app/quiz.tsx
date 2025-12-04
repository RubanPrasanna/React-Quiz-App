import { View, Text, TouchableOpacity } from "react-native";
import { useQuiz } from "../context/QuizContext";
import { useRouter } from "expo-router";
import styles from "./styles";
import * as Progress from 'react-native-progress';
import { useState } from "react";

export default function QuizScreen() {
  const { currentQuestion, currentQuestionIndex, handleAnswer } = useQuiz();
  const router = useRouter();
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [bgColor, setBgColor] = useState("rgb(0, 255, 255)");
  const [skip, setSkip] = useState(false);
  const [s, setS] = useState(10);
  const wait = (ms: number | undefined) => new Promise(resolve => setTimeout(resolve, ms));
  const changeBgColor = () => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    setBgColor(`rgb(${r}, ${g}, ${b})`);
  }
  if (!currentQuestion) {
    router.push("/result");
    return null;
  }
  const pause = async () => {
    setSkip(false);
    for(let i = 0; i < 11; i++){
      await wait(1000);
      setS(s-1);
    }
    setSkip(true);
  }
  const nextQn = () => {
    changeBgColor();
    setSelectedOption(null);
    pause();
  }

  return (
    <View style={[styles.quizView, {backgroundColor: bgColor}]}>
      <View style={{alignItems: "flex-end"}}>
        <Text>Skip after {s} seconds.</Text>
      </View>
      <View style={[styles.horizontalView, {justifyContent: "space-between"}]}>
        <Text style={styles.questionNumber}>Question {currentQuestionIndex + 1} out of 50</Text>
        <TouchableOpacity 
          style={[styles.button, {opacity: skip ? 1: 0.5}]}
          disabled={!skip}
          onPress={() => {
            handleAnswer("[Skipped]");
            nextQn();
          }}
        >
          <Text style={styles.optionButtonText}>Skip Question</Text>
        </TouchableOpacity>
      </View>
      <Progress.Bar progress={currentQuestionIndex/50} style={{marginBottom: 15}} width={1500}/>
      <Text style={styles.question}>
        {currentQuestionIndex + 1}. {currentQuestion.question}
      </Text>
      {currentQuestion.options.map((option, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => setSelectedOption(index)}
          style={[styles.option, {backgroundColor: selectedOption === index ? "#00FF00" : "#808080"}]}
        >
            <Text style={styles.optionText}>{option}</Text>
        </TouchableOpacity>
      ))}
      <View style={{alignItems: "center", marginVertical: 5}}>
        <TouchableOpacity 
          style={[styles.button, {opacity: selectedOption === null ? 0.5 : 1}]} 
          disabled={selectedOption === null}
          onPress={() => {
            handleAnswer(currentQuestion.options[selectedOption!]);
            nextQn();
          }}
        >
          <Text style={styles.optionButtonText}>Submit</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}