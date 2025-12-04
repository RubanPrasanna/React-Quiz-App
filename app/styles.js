import { StyleSheet } from "react-native"

const styles = StyleSheet.create({
  view: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#00FFFF",
  },
  scrollView: {
    flex: 1,
    backgroundColor: "#00FFFF",
  },
  indexView: {
    flex: 1,
    alignItems: "center",
  },
  horizontalView: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  colorTextInput: {
    borderWidth: 2,
    width: 40,
    marginHorizontal: 3
  },
  modalBg: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)"
  },
  modal:{
    padding: 20,
    backgroundColor: "white",
    borderRadius: 10
  },
  modalButton: {
    alignSelf: "flex-end",
    padding: 8
  },
  margin: {
    marginHorizontal: 5,
    marginVertical: 5,
  },
  button: {
    borderWidth: 2,
    marginVertical: 5,
    borderColor: "#FFD700",
    backgroundColor: "#00FF00",
  },
  buttonText: {
    fontSize: 50,
    marginHorizontal: 15,
    marginVertical: 15,
  },
  title: {
    fontSize: 30,
    marginBottom: 5,
    borderBottomColor: '#FFD700',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  quizView: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  question: {
    fontSize: 22,
    marginBottom: 10,
    fontWeight: "bold",
  },
  questionNumber: {
    fontSize: 22,
    fontWeight: "bold",
  },
  option: {
    backgroundColor: "#00FF00",
    padding: 15,
    borderRadius: 10,
    marginVertical: 8,
  },
  optionText: {
    fontSize: 18,
  },
  optionButtonText: {
    fontSize: 20,
    marginHorizontal: 5,
    marginVertical: 5,
  },
  scoreText: {
    fontSize: 30,
    marginBottom: 5,
  },
  answerView: {
    marginBottom: 20,
    marginHorizontal: 20,
    padding: 15,
    borderWidth: 3,
    borderRadius: 10,
    borderColor: "#0000ff",
  }
});

export default styles;