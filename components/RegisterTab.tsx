import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function RegisterTab() {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [edad, setEdad] = useState("");
  const [ci, setCi] = useState("");
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [tipoUsuario, setTipoUsuario] = useState("estudiante");
  const [extra, setExtra] = useState("");

  const handleRegister = () => {
    if (!nombre || !apellido || !edad || !ci || !usuario || !password || !extra) {
      Alert.alert("Error", "Por favor completa todos los campos.");
      return;
    }

    const nuevoUsuario = {
      nombre,
      apellido,
      edad: parseInt(edad),
      ci,
      usuario,
      password,
      tipo: tipoUsuario,
      [tipoUsuario === "estudiante" ? "carrera" : "especialidad"]: extra,
    };

    console.log("Usuario registrado:", nuevoUsuario);
    Alert.alert("Éxito", "Usuario registrado correctamente.");
  };

  return (
    <ScrollView>
      <Text style={styles.title}>Crear Usuario</Text>

      <TextInput style={styles.input} placeholder="Nombre" value={nombre} onChangeText={setNombre} />
      <TextInput style={styles.input} placeholder="Apellido" value={apellido} onChangeText={setApellido} />
      <TextInput style={styles.input} placeholder="Edad" keyboardType="numeric" value={edad} onChangeText={setEdad} />
      <TextInput style={styles.input} placeholder="CI" value={ci} onChangeText={setCi} />
      <TextInput style={styles.input} placeholder="Usuario" value={usuario} onChangeText={setUsuario} />
      <TextInput style={styles.input} placeholder="Contraseña" secureTextEntry value={password} onChangeText={setPassword} />

      <View style={styles.pickerContainer}>
        <Picker selectedValue={tipoUsuario} onValueChange={(itemValue) => setTipoUsuario(itemValue)}>
          <Picker.Item label="Estudiante" value="estudiante" />
          <Picker.Item label="Docente" value="docente" />
        </Picker>
      </View>

      <TextInput
        style={styles.input}
        placeholder={tipoUsuario === "estudiante" ? "Carrera" : "Especialidad"}
        value={extra}
        onChangeText={setExtra}
      />

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Registrar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    padding: 14,
    marginBottom: 15,
    backgroundColor: "#f9f9f9",
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    marginBottom: 15,
    overflow: "hidden",
    backgroundColor: "#f9f9f9",
  },
  button: {
    backgroundColor: "#4A90E2",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});