import {Button, Text, View, StyleSheet, TouchableOpacity, TextInput} from "react-native";
import {useState} from "react";

export default function App() {

    const [numero1, setNumero1] = useState(0)
    const [numero2, setNumero2] = useState(0)
    const [numero3, setNumero3] = useState(0)

  function soma() {
      setNumero3(numero1 + numero2)
    }

    function subtracao() {
      setNumero3(numero1 - numero2)
    }

  function multiplicacao() {
    setNumero3(numero1 * numero2)
  }

  function divisao() {
    setNumero3(numero1 / numero2)
  }

    return (
        <View style={styles.container}>
            <Text style={styles.texto}>Calculadora</Text>
            <Text style={styles.texto}>O resultado é {numero3}</Text>

            <TextInput style={styles.input} keyboardType={"numeric"} onChangeText={numero1} placeholder={"DIGITE UM NÚMERO"} />
            <TextInput style={styles.input} keyboardType={"numeric"} onChangeText={numero2} placeholder={"DIGITE UM NÚMERO"} />

          <TouchableOpacity style={styles.aumenta} onPress={soma}>
              <Text style={styles.aumentaText}>+</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.diminui} onPress={subtracao}>
              <Text style={styles.diminuiText}>-</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.multiplica} onPress={multiplicacao}>
              <Text style={styles.multiplicaText}>X</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.divide} onPress={divisao}>
              <Text style={styles.divideText}>:</Text>
            </TouchableOpacity>


        </View>

 )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    texto: {
      fontSize: 30,
      fontFamily: "Roboto",
      fontWeight: 'bold',
      paddingBottom: 5
    },
    aumenta: {
      backgroundColor: "green",
      padding: 20,
      borderRadius: 10,
      margin: 10,
    },
    aumentaText: {
      fontSize: 20,
      color: "white",
      fontWeight: 'bold',
    },

    diminui: {
      backgroundColor: "red",
      padding: 20,
      borderRadius: 10,
      margin: 10,
    },
    diminuiText: {
      fontSize: 20,
      color: "white",
      fontWeight: 'bold',
    },
    multiplica: {
      backgroundColor: "aquamarine",
      padding: 20,
      borderRadius: 10,
      margin: 10,
    },
    multiplicaText: {
      fontSize: 20,
      color: "white",
      fontWeight: 'bold',
    },
    divide: {
      backgroundColor: "pink",
      padding: 20,
      borderRadius: 10,
      margin: 10,
    },
    divideText: {
      fontSize: 20,
      color: "white",
      fontWeight: 'bold',
    },
    input: {
      borderWidth: 1,
      borderColor: '#ccc',
      width: 200,
      padding: 10,
      margin: 10,
      borderRadius: 5,
    },
})