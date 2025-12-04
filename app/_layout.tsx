import { QuizProvider } from "@/context/QuizContext";
import { Stack } from "expo-router";

export default function RootLayout() {
  return(
    <QuizProvider>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#0000FF',
          },
          headerTintColor: '#00FF00',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerTitleAlign: "center"
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Overview' }} />
        <Stack.Screen name="preferences" options={{ title: 'Preferences' }} />
        <Stack.Screen name="quiz" options={{ title: 'Quiz' }} />
        <Stack.Screen name="result" options={{ title: 'Result' }} />
        <Stack.Screen name="QuestionsAndAnswers" options={{ title: 'Questions And Answers' }} />
      </Stack>
    </QuizProvider>
  );
}