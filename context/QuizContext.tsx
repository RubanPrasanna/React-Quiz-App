import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import questionsData from "../data/questions.json";
import { shuffleArray } from "@/utils/shuffleArray";

// Define structure of a single question
interface Question {
  id: number;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

interface QuizContextType {
  currentQuestion: Question | undefined;
  currentQuestionIndex: number;
  score: number;
  questions: Question[];
  selectedAnswers: string[];
  handleAnswer: (option: string) => void;
  resetQuiz: () => void;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export const QuizProvider = ({ children }: { children: ReactNode }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);

  // Correct state type + name
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);

  const currentQuestion = quizQuestions[currentQuestionIndex];

  const handleAnswer = (option: string) => {
    setSelectedAnswers((prev) => [...prev, option]);
    if (option === currentQuestion?.answer) {
      setScore((prev) => prev + 1);
    }
    setCurrentQuestionIndex((prev) => prev + 1);
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswers([]);
  };

  // Shuffle on mount
  useEffect(() => {
    const shuffled = shuffleArray(questionsData);
    const fullyShuffled = shuffled.map((q) => ({
      ...q,
      options: shuffleArray(q.options),
    }));
    setQuizQuestions(fullyShuffled);
  }, []);

  return (
    <QuizContext.Provider
      value={{
        currentQuestion,
        currentQuestionIndex,
        score,
        questions: quizQuestions,
        selectedAnswers,
        handleAnswer,
        resetQuiz,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};

// Custom hook
export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error("useQuiz must be used within a QuizProvider");
  }
  return context;
};