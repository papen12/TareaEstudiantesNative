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

type Tab = "datos" | "tarea";

export default function DocenteScreen() {
  const [activeTab, setActiveTab] = useState<Tab>("datos");

  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [ci, setCi] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [especialidad, setEspecialidad] = useState("");
  const [fechaNacimiento, setFechaNacimiento] = useState(new Date(1980, 0, 1));
  const [showDateNac, setShowDateNac] = useState(false);

  const [tareaNombre, setTareaNombre] = useState("");
  const [tareaDescripcion, setTareaDescripcion] = useState("");
  const [tareaFechaLimite, setTareaFechaLimite] = useState(new Date());
  const [tareaHoraLimite, setTareaHoraLimite] = useState(new Date());
  const [showFechaLimite, setShowFechaLimite] = useState(false);
  const [showHoraLimite, setShowHoraLimite] = useState(false);
  const [tareaPuntaje, setTareaPuntaje] = useState("");

  const formatDate = (date: Date) =>
    `${date.getDate().toString().padStart(2, "0")}/${(date.getMonth() + 1)
      .toString()
      .padStart(2, "0")}/${date.getFullYear()}`;

  const formatTime = (date: Date) =>
    `${date.getHours().toString().padStart(2, "0")}:${date
      .getMinutes()
      .toString()
      .padStart(2, "0")}`;

  const handleGuardarDatos = () => {
    if (!nombre || !apellido || !ci || !especialidad) {
      Alert.alert("Error", "Completa los campos obligatorios.");
      return;
    }
    Alert.alert("Éxito", "Datos del docente guardados correctamente.");
  };

  const handleGuardarTarea = () => {
    if (!tareaNombre || !tareaDescripcion || !tareaPuntaje) {
      Alert.alert("Error", "Completa todos los campos de la tarea.");
      return;
    }
    const puntaje = parseInt(tareaPuntaje);
    if (isNaN(puntaje) || puntaje < 0 || puntaje > 100) {
      Alert.alert("Error", "El puntaje debe ser un número entre 0 y 100.");
      return;
    }
    Alert.alert(
      "Tarea Registrada",
      `"${tareaNombre}" — Fecha límite: ${formatDate(tareaFechaLimite)} ${formatTime(tareaHoraLimite)} — Puntaje: ${puntaje} pts`
    );
  };

  const TABS: { key: Tab; label: string }[] = [
    { key: "datos", label: "Datos" },
    { key: "tarea", label: "Tarea" },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Docente</Text>
        <Text style={styles.headerSub}>Panel de gestión</Text>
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

            <Text style={styles.label}>Especialidad *</Text>
            <TextInput style={styles.input} value={especialidad} onChangeText={setEspecialidad} placeholder="Ej: Matemáticas, Programación..." />

            <Text style={styles.label}>Fecha de Nacimiento</Text>
            <TouchableOpacity style={styles.dateButton} onPress={() => setShowDateNac(true)}>
              <Text style={styles.dateButtonText}>📅  {formatDate(fechaNacimiento)}</Text>
            </TouchableOpacity>

            {showDateNac && (
              <DateTimePicker
                value={fechaNacimiento}
                mode="date"
                display={Platform.OS === "ios" ? "spinner" : "default"}
                maximumDate={new Date()}
                onChange={(_, date) => {
                  setShowDateNac(Platform.OS === "ios");
                  if (date) setFechaNacimiento(date);
                }}
              />
            )}

            <TouchableOpacity style={styles.saveButton} onPress={handleGuardarDatos}>
              <Text style={styles.saveButtonText}>Guardar Datos</Text>
            </TouchableOpacity>
          </View>
        )}

        {activeTab === "tarea" && (
          <View>
            <Text style={styles.sectionTitle}>Registrar Tarea</Text>

            <Text style={styles.label}>Nombre de la Tarea *</Text>
            <TextInput
              style={styles.input}
              value={tareaNombre}
              onChangeText={setTareaNombre}
              placeholder="Ej: Práctica de laboratorio 1"
            />

            <Text style={styles.label}>Descripción *</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={tareaDescripcion}
              onChangeText={setTareaDescripcion}
              placeholder="Describe la tarea, objetivos y entregables..."
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />

            <Text style={styles.label}>Fecha Límite de Entrega *</Text>
            <View style={styles.dateTimeRow}>
              <TouchableOpacity
                style={[styles.dateButton, styles.dateButtonHalf]}
                onPress={() => setShowFechaLimite(true)}
              >
                <Text style={styles.dateButtonText}>📅  {formatDate(tareaFechaLimite)}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.dateButton, styles.dateButtonHalf]}
                onPress={() => setShowHoraLimite(true)}
              >
                <Text style={styles.dateButtonText}>🕐  {formatTime(tareaHoraLimite)}</Text>
              </TouchableOpacity>
            </View>

            {showFechaLimite && (
              <DateTimePicker
                value={tareaFechaLimite}
                mode="date"
                display={Platform.OS === "ios" ? "spinner" : "default"}
                minimumDate={new Date()}
                onChange={(_, date) => {
                  setShowFechaLimite(Platform.OS === "ios");
                  if (date) setTareaFechaLimite(date);
                }}
              />
            )}

            {showHoraLimite && (
              <DateTimePicker
                value={tareaHoraLimite}
                mode="time"
                display={Platform.OS === "ios" ? "spinner" : "default"}
                is24Hour
                onChange={(_, date) => {
                  setShowHoraLimite(Platform.OS === "ios");
                  if (date) setTareaHoraLimite(date);
                }}
              />
            )}

            <Text style={styles.label}>Puntaje (0 - 100) *</Text>
            <TextInput
              style={styles.input}
              value={tareaPuntaje}
              onChangeText={setTareaPuntaje}
              placeholder="Ej: 50"
              keyboardType="numeric"
              maxLength={3}
            />

            <View style={styles.previewCard}>
              <Text style={styles.previewTitle}>Vista previa</Text>
              <Text style={styles.previewItem}>📝  {tareaNombre || "Sin nombre"}</Text>
              <Text style={styles.previewItem}>
                📅  {formatDate(tareaFechaLimite)} a las {formatTime(tareaHoraLimite)}
              </Text>
              <Text style={styles.previewItem}>
                🏆  {tareaPuntaje ? `${tareaPuntaje} puntos` : "Sin puntaje"}
              </Text>
            </View>

            <TouchableOpacity style={styles.saveButton} onPress={handleGuardarTarea}>
              <Text style={styles.saveButtonText}>Registrar Tarea</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const GREEN = "#27ae60";
const DARK = "#1a2340";

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f9f4" },
  header: {
    backgroundColor: GREEN,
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
  tabItemActive: { borderBottomColor: GREEN },
  tabLabel: { fontSize: 14, fontWeight: "600", color: "#999" },
  tabLabelActive: { color: GREEN },
  content: { flex: 1 },
  contentContainer: { padding: 20, paddingBottom: 40 },
  sectionTitle: { fontSize: 20, fontWeight: "700", color: DARK, marginBottom: 20 },
  label: { fontSize: 13, fontWeight: "600", color: "#555", marginBottom: 6 },
  input: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#d0e8da",
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    marginBottom: 14,
    color: DARK,
  },
  textArea: {
    height: 110,
    paddingTop: 14,
  },
  dateTimeRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
  },
  dateButton: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#d0e8da",
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },
  dateButtonHalf: {
    flex: 1,
    marginBottom: 0,
  },
  dateButtonText: { fontSize: 15, color: DARK },
  previewCard: {
    backgroundColor: "#e8f5e9",
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#c8e6c9",
  },
  previewTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: GREEN,
    marginBottom: 10,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  previewItem: {
    fontSize: 14,
    color: DARK,
    marginBottom: 6,
    lineHeight: 20,
  },
  saveButton: {
    backgroundColor: GREEN,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginTop: 4,
  },
  saveButtonText: { color: "white", fontSize: 16, fontWeight: "700" },
});