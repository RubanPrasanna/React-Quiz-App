import { View, Text, TouchableOpacity, Modal } from "react-native";
import { useQuiz } from "../context/QuizContext";
import { useRouter } from "expo-router";
import styles from "./styles";
import * as Progress from 'react-native-progress';
import { useState, useEffect, useRef } from "react";
import { useFocusEffect } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

export default function QuizScreen() {
  const { currentQuestion, currentQuestionIndex, handleAnswer } = useQuiz();
  const router = useRouter();
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [bgColor, setBgColor] = useState("rgb(0, 255, 255)");
  const [bgColorOpt, setBgColorOpt] = useState(true);
  const [skip, setSkip] = useState(false);
  const [skipText, setSkipText] = useState("");
  const [textVisibility, setTextVisibility] = useState(true);
  const [skipOpt, setSkipOpt] = useState("");
  const [timerOpt, setTimerOpt] = useState(true);
  const [timeLeft, setTimeLeft] = useState(0);
  const intervalRef = useRef<number | null>(null);
  const timerMin = Math.floor(timeLeft / 60);
  const timerSec = timeLeft % 60;
  const [timeVisible, setTimeVisible] = useState(false);
  const [pauseVisible, setPauseVisible] = useState(false);
  const [stop, setStop] = useState(true);
  const wait = (ms: number | undefined) => new Promise(resolve => setTimeout(resolve, ms));
  const changeBgColor = () => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    setBgColor(`rgb(${r}, ${g}, ${b})`);
  }
  const pause = async (option: string) => {
    const opt = option;
    if(opt === "1"){
      let countdown = 11;
      setTextVisibility(true)
      setSkip(false);
      for (let i = 0; i < 11; i++) {
        await wait(1000);
        countdown -= 1;
        setSkipText(`Skip after ${countdown} seconds.`)
      }
      setTextVisibility(false)
      setSkip(true);
    }
  }
  const nextQn = () => {
    if(bgColorOpt) changeBgColor();
    setSelectedOption(null);
  }
  useFocusEffect(() => {
    (async () => {
      const savedSkipOpt = await AsyncStorage.getItem("SkipOpt");
      const savedBgColor = await AsyncStorage.getItem("appBgColor");
      const savedBgColorOpt = await AsyncStorage.getItem("randomNav");
      const savedTimerOpt = await AsyncStorage.getItem("timerOpt");
      const savedTimerMin = await AsyncStorage.getItem("timerMin");
      const savedTimerSec = await AsyncStorage.getItem("timerSec");

      if(savedSkipOpt) setSkipOpt(savedSkipOpt)
      if(savedBgColor) setBgColor(savedBgColor)
      if(savedBgColorOpt) setBgColorOpt(Boolean(savedBgColorOpt === "true"))
      if(savedTimerOpt) setTimerOpt(Boolean(savedTimerOpt === "true"))
      
      if(savedSkipOpt === "1") pause("1");
      else if(savedSkipOpt === "2"){
        setTextVisibility(false);
        setSkip(true);
      }
      else if(savedSkipOpt === "3"){
        setTextVisibility(true);
        setSkipText("Skipping is disabled.");
        setSkip(false);
      }

      const min = Number(savedTimerMin);
      const sec = Number(savedTimerSec);

      if (savedTimerOpt === "true") {
        setTimeLeft(min * 60 + sec);
      }
    })();
  })
  useEffect(() => {
    if (!timerOpt || stop || timeLeft <= 0) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current!);
          setTimeVisible(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [timerOpt, stop, timeLeft]);
  if(!currentQuestion) {
    router.push("/result");
    return null;
  }
  return (
    <View style={[styles.quizView, {backgroundColor: bgColor}]}>
      <Text style={{marginLeft: 300, fontSize: 10, alignSelf: "center", display: stop && timerOpt ? "flex" : "none"}}>Timer paused.</Text>
      <View style={[styles.horizontalView, {justifyContent: "center", display: timerOpt ? "flex" : "none"}]}>
        <Text style={{alignSelf: "center", fontSize: 30}}>Time remaining: </Text>
        <Text style={{display: timerMin < 10 ? "flex" : "none", fontSize: 30}}>0</Text>
        <Text style={{fontSize: 30}}>{timerMin}:</Text>
        <Text style={{display: timerSec < 10 ? "flex" : "none", fontSize: 30}}>0</Text>
        <Text style={{fontSize: 30}}>{timerSec} </Text>
        <MaterialIcons 
          name={stop ? "play-circle" : "pause-circle"}
          size={30} color="blue"
          onPress={() => {
            setStop(!stop);
            if(!stop) setPauseVisible(true);
          }}
        />
      </View>
      <View style={{alignItems: "flex-end", display: textVisibility ? "flex" : "none"}}>
        <Text style={{marginRight: 5}}>{skipText}</Text>
      </View>
      <View style={[styles.horizontalView, {justifyContent: "space-between"}]}>
        <Text style={styles.questionNumber}>Question {currentQuestionIndex + 1} out of 50 - {((currentQuestionIndex/50)*100).toFixed(0)}% complete</Text>
        <TouchableOpacity 
          style={[styles.button, {opacity: skip || stop ? 1: 0.5}]}
          disabled={!skip || stop}
          onPress={() => {
            handleAnswer("[Skipped]");
            nextQn();
            pause(skipOpt);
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
          style={[styles.button, {opacity: selectedOption === null || stop ? 0.5 : 1}]} 
          disabled={selectedOption === null || stop}
          onPress={() => {
            handleAnswer(currentQuestion.options[selectedOption!]);
            nextQn();
          }}
        >
          <Text style={[styles.optionButtonText]}>Submit</Text>
        </TouchableOpacity>
        <Modal transparent={true} animationType="fade" visible={timeVisible} onRequestClose={() => setTimeVisible(false)}>
          <View style={styles.modalBg}>
            <View style={[styles.modal, {width: 250}]}>
              <Text style={{ fontSize: 16, marginBottom: 15 }}>Time's Up!</Text>
              <TouchableOpacity style={styles.modalButton} onPress={() => {setTimeVisible(false); router.replace("/result");}}>
                <Text style={{ color: "blue" }}>OK</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
        <Modal transparent={true} animationType="fade" visible={pauseVisible} onRequestClose={() => setPauseVisible(false)}>
          <View style={styles.modalBg}>
            <View style={[styles.modal, {width: 250}]}>
              <Text style={{ fontSize: 16, marginBottom: 15 }}>Paused. Continue?</Text>
              <TouchableOpacity style={styles.modalButton} onPress={() => {setPauseVisible(false); setStop(false)}}>
                <Text style={{ color: "blue" }}>Continue</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    </View>
  );
}