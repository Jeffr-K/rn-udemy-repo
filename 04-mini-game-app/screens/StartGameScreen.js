import { useState } from "react"
import { StyleSheet, TextInput, View, Alert } from "react-native"
import PrimaryButton from "../components/PrimaryButton"

function StartGameScreen({ onPickNumber }) {
  const [enteredNumber, setEnteredNumber] = useState("")

  const numberInputHandler = (input) => {
    setEnteredNumber(input)
  }

  const confirmInputHandler = () => {
    const chosenNumber = parseInt(enteredNumber)
    
    if (isNaN(chosenNumber) || chosenNumber <= 0 || chosenNumber > 99) {
      Alert.alert(
        "Invalid number!",
        "Number has to be a number between 1 and 99.",
        [{ text: "OK", style: "destructive", onPress: resetInputHandler }]
      )
      return
    }

    onPickNumber(chosenNumber)
  }

  const resetInputHandler = () => {
    setEnteredNumber("")
  }

  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.numberInput}
        maxLength={2}
        // 텍스트 입력시 자동으로 숫자로 변환
        keyboardType="number-pad"
        // 텍스트 입력시 자동으로 대문자로 변환하지 않음
        autoCapitalize="none"
        // 텍스트 입력시 자동으로 수정하지 않음
        autoCorrect={false}
        // 텍스트 입력값을 state 에 저장
        value={enteredNumber}
        onChangeText={numberInputHandler}
      />
      <View style={styles.buttonsContainer}>
        <View style={styles.buttonContainer}>
          <PrimaryButton onPress={resetInputHandler}>Reset</PrimaryButton>
        </View>
        <View style={styles.buttonContainer}>
          <PrimaryButton onPress={confirmInputHandler}>Confirm</PrimaryButton>
        </View>
      </View>
    </View>
  )
}

/**
 * AndroidOS 에서는 `elevation` 속성은 `shadow` 를 위한 속성이다.
 * iOS 에서는 `shadowColor`, `shadowOffset`, `shadowOpacity`, `shadowRadius` 등의 속성을 사용한다.
 */
const styles = StyleSheet.create({
  inputContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 100,
    marginHorizontal: 24,
    padding: 16,
    backgroundColor: "#3b021f",
    borderRadius: 8,
    elevation: 4,
    shadowColor: "grey",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 6,
  },
  numberInput: {
    height: 50,
    width: 50,
    fontSize: 32,
    borderBottomColor: "#ddb52f",
    borderBottomWidth: 2,
    color: "white",
    marginVertical: 8,
    fontWeight: "bold",
    textAlign: "center",
  },
  buttonsContainer: {
    flexDirection: "row",
    gap: 8,
  },
  buttonContainer: {
    flex: 1,
  }  
})

export default StartGameScreen
