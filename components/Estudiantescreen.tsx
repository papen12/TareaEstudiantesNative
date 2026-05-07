import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Platform,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

const CARRERAS = ["Ingeniería de Sistemas", "Ingeniería Civil", "Medicina", "Derecho", "Administración"];

const MATERIAS_POR_CARRERA: Record<string, string[]> = {
  "Ingeniería de Sistemas": ["Programación I", "Matemáticas", "Base de Datos", "Redes", "Estructuras de Datos"],
  "Ingeniería Civil": ["Cálculo", "Física", "Topografía", "Resistencia de Materiales", "Hidráulica"],
  "Medicina": ["Anatomía", "Bioquímica", "Fisiología", "Microbiología", "Patología"],
  "Derecho": ["Derecho Civil", "Derecho Penal", "Derecho Constitucional", "Derecho Laboral", "Ética Jurídica"],
  "Administración": ["Contabilidad", "Economía", "Marketing", "Gestión de Proyectos", "Finanzas"],
};

type Tab = "datos" | "carrera" | "materias";

export default function EstudianteScreen() {
  const [activeTab, setActiveTab] = useState<Tab>("datos");

  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [ci, setCi] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [fechaNacimiento, setFechaNacimiento] = useState(new Date(2000, 0, 1));
  const [showDatePicker, setShowDatePicker] = useState(false);

  const [carreraSeleccionada, setCarreraSeleccionada] = useState("");
  const [materiasSeleccionadas, setMateriasSeleccionadas] = useState<string[]>([]);

  const toggleMateria = (materia: string) => {
    setMateriasSeleccionadas((prev) =>
      prev.includes(materia) ? prev.filter((m) => m !== materia) : [...prev, materia]
    );
  };

  const handleGuardar = () => {
    if (!nombre || !apellido || !ci) {
      Alert.alert("Error", "Completa los datos personales obligatorios.");
      return;
    }
    if (!carreraSeleccionada) {
      Alert.alert("Error", "Selecciona una carrera.");
      return;
    }
    if (materiasSeleccionadas.length === 0) {
      Alert.alert("Error", "Selecciona al menos una materia.");
      return;
    }
    Alert.alert("Éxito", `Estudiante ${nombre} matriculado correctamente en ${materiasSeleccionadas.length} materia(s).`);
  };

  const formatDate = (date: Date) =>
    `${date.getDate().toString().padStart(2, "0")}/${(date.getMonth() + 1)
      .toString()
      .padStart(2, "0")}/${date.getFullYear()}`;

  const materias = carreraSeleccionada ? MATERIAS_POR_CARRERA[carreraSeleccionada] : [];

  const TABS: { key: Tab; label: string }[] = [
    { key: "datos", label: "Datos" },
    { key: "carrera", label: "Carrera" },
    { key: "materias", label: "Materias" },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Estudiante</Text>
        <Text style={styles.headerSub}>Panel de matrícula</Text>
      </View>

      <View style={styles.tabBar}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tabItem, activeTab === tab.key && styles.tabItemActive]}
            onPress={() => setActiveTab(tab.key)}
          >
            <Text style={[styles.tabLabel, activeTab === tab.key && styles.tabLabelActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {activeTab === "datos" && (
          <View>
            <Text style={styles.sectionTitle}>Datos Personales</Text>

            <Text style={styles.label}>Nombre *</Text>
            <TextInput style={styles.input} value={nombre} onChangeText={setNombre} placeholder="Tu nombre" />

            <Text style={styles.label}>Apellido *</Text>
            <TextInput style={styles.input} value={apellido} onChangeText={setApellido} placeholder="Tu apellido" />

            <Text style={styles.label}>CI *</Text>
            <TextInput style={styles.input} value={ci} onChangeText={setCi} placeholder="Carnet de identidad" keyboardType="numeric" />

            <Text style={styles.label}>Email</Text>
            <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="correo@ejemplo.com" keyboardType="email-address" autoCapitalize="none" />

            <Text style={styles.label}>Teléfono</Text>
            <TextInput style={styles.input} value={telefono} onChangeText={setTelefono} placeholder="Número de teléfono" keyboardType="phone-pad" />

            <Text style={styles.label}>Fecha de Nacimiento</Text>
            <TouchableOpacity style={styles.dateButton} onPress={() => setShowDatePicker(true)}>
              <Text style={styles.dateButtonText}>📅  {formatDate(fechaNacimiento)}</Text>
            </TouchableOpacity>

            {showDatePicker && (
              <DateTimePicker
                value={fechaNacimiento}
                mode="date"
                display={Platform.OS === "ios" ? "spinner" : "default"}
                maximumDate={new Date()}
                onChange={(_, date) => {
                  setShowDatePicker(Platform.OS === "ios");
                  if (date) setFechaNacimiento(date);
                }}
              />
            )}

            <TouchableOpacity style={styles.nextButton} onPress={() => setActiveTab("carrera")}>
              <Text style={styles.nextButtonText}>Siguiente →</Text>
            </TouchableOpacity>
          </View>
        )}

        {activeTab === "carrera" && (
          <View>
            <Text style={styles.sectionTitle}>Selecciona tu Carrera</Text>
            {CARRERAS.map((carrera) => (
              <TouchableOpacity
                key={carrera}
                style={styles.radioRow}
                onPress={() => {
                  setCarreraSeleccionada(carrera);
                  setMateriasSeleccionadas([]);
                }}
              >
                <View style={styles.radioOuter}>
                  {carreraSeleccionada === carrera && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.radioLabel}>{carrera}</Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity style={styles.nextButton} onPress={() => setActiveTab("materias")}>
              <Text style={styles.nextButtonText}>Siguiente →</Text>
            </TouchableOpacity>
          </View>
        )}

        {activeTab === "materias" && (
          <View>
            <Text style={styles.sectionTitle}>Materias a Matricular</Text>

            {!carreraSeleccionada ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>⚠️  Primero selecciona una carrera en la pestaña anterior.</Text>
              </View>
            ) : (
              <>
                <Text style={styles.carreraTag}>{carreraSeleccionada}</Text>
                {materias.map((materia) => (
                  <TouchableOpacity
                    key={materia}
                    style={styles.checkRow}
                    onPress={() => toggleMateria(materia)}
                  >
                    <View style={[styles.checkbox, materiasSeleccionadas.includes(materia) && styles.checkboxChecked]}>
                      {materiasSeleccionadas.includes(materia) && <Text style={styles.checkmark}>✓</Text>}
                    </View>
                    <Text style={styles.checkLabel}>{materia}</Text>
                  </TouchableOpacity>
                ))}

                <Text style={styles.countLabel}>
                  {materiasSeleccionadas.length} materia(s) seleccionada(s)
                </Text>

                <TouchableOpacity style={styles.saveButton} onPress={handleGuardar}>
                  <Text style={styles.saveButtonText}>Guardar Matrícula</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const BLUE = "#4A90E2";
const DARK = "#1a2340";

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f4fb" },
  header: {
    backgroundColor: BLUE,
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 24,
  },
  headerTitle: { fontSize: 28, fontWeight: "800", color: "white" },
  headerSub: { fontSize: 14, color: "rgba(255,255,255,0.75)", marginTop: 2 },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "white",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 14,
    alignItems: "center",
    borderBottomWidth: 3,
    borderBottomColor: "transparent",
  },
  tabItemActive: { borderBottomColor: BLUE },
  tabLabel: { fontSize: 14, fontWeight: "600", color: "#999" },
  tabLabelActive: { color: BLUE },
  content: { flex: 1 },
  contentContainer: { padding: 20, paddingBottom: 40 },
  sectionTitle: { fontSize: 20, fontWeight: "700", color: DARK, marginBottom: 20 },
  label: { fontSize: 13, fontWeight: "600", color: "#555", marginBottom: 6 },
  input: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#dde3f0",
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    marginBottom: 14,
    color: DARK,
  },
  dateButton: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#dde3f0",
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },
  dateButtonText: { fontSize: 15, color: DARK },
  radioRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#dde3f0",
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: BLUE,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  radioInner: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: BLUE,
  },
  radioLabel: { fontSize: 15, color: DARK, fontWeight: "500" },
  checkRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#dde3f0",
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: BLUE,
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxChecked: { backgroundColor: BLUE, borderColor: BLUE },
  checkmark: { color: "white", fontSize: 14, fontWeight: "bold" },
  checkLabel: { fontSize: 15, color: DARK, fontWeight: "500" },
  carreraTag: {
    backgroundColor: "#e8f0fe",
    color: BLUE,
    fontSize: 13,
    fontWeight: "700",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "flex-start",
    marginBottom: 16,
  },
  countLabel: {
    textAlign: "center",
    color: "#888",
    fontSize: 13,
    marginVertical: 12,
  },
  emptyState: {
    backgroundColor: "#fff8e1",
    borderRadius: 12,
    padding: 18,
    borderWidth: 1,
    borderColor: "#ffe082",
  },
  emptyText: { color: "#8a6d00", fontSize: 14, lineHeight: 22 },
  nextButton: {
    marginTop: 10,
    backgroundColor: BLUE,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
  },
  nextButtonText: { color: "white", fontSize: 16, fontWeight: "700" },
  saveButton: {
    backgroundColor: "#2ecc71",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginTop: 6,
  },
  saveButtonText: { color: "white", fontSize: 16, fontWeight: "700" },
});