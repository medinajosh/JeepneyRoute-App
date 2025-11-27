import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
} from "react-native";
import { supabase } from "../config/supabase"; // ✅ Supabase client

export default function Feedback() {
  const [feedbackType, setFeedbackType] = useState("");
  const [feedback, setFeedback] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [modalSuccess, setModalSuccess] = useState(false);

  const handleSubmit = async () => {
    if (!feedback || !firstName || !lastName || !email) {
      setModalMessage("Please fill out all required fields.");
      setModalSuccess(false);
      setModalVisible(true);
      return;
    }

    try {
      setLoading(true);
      const { error } = await supabase.from("feedback").insert([
        {
          feedback_type: feedbackType,
          feedback: feedback,
          first_name: firstName,
          last_name: lastName,
          email: email,
        },
      ]);

      if (error) {
        console.error(error);
        setModalMessage("Something went wrong. Try again.");
        setModalSuccess(false);
      } else {
        setModalMessage("Feedback submitted successfully!");
        setModalSuccess(true);
        // Reset form
        setFeedbackType("");
        setFeedback("");
        setFirstName("");
        setLastName("");
        setEmail("");
      }
    } catch (err) {
      console.error(err);
      setModalMessage("Unexpected error occurred.");
      setModalSuccess(false);
    } finally {
      setLoading(false);
      setModalVisible(true);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <Text style={styles.header}>Feedback Form</Text>
      <Text style={styles.subText}>
        We would love to hear your thoughts, suggestions, concerns or problems
        with anything so we can improve!
      </Text>

      {/* Feedback Type */}
      <View style={styles.section}>
        <Text style={styles.label}>Feedback Type</Text>
        <View style={styles.radioGroup}>
          {["Comments", "Suggestions", "Questions"].map((type) => (
            <TouchableOpacity
              key={type}
              style={styles.radioOption}
              onPress={() => setFeedbackType(type)}
            >
              <View
                style={[
                  styles.radioCircle,
                  feedbackType === type && styles.radioCircleSelected,
                ]}
              />
              <Text style={styles.radioText}>{type}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Feedback Box */}
      <View style={styles.section}>
        <Text style={styles.label}>
          Describe Your Feedback: <Text style={styles.required}>*</Text>
        </Text>
        <TextInput
          style={styles.textarea}
          multiline
          numberOfLines={4}
          value={feedback}
          onChangeText={setFeedback}
          placeholder="Enter your feedback..."
        />
      </View>

      {/* Name */}
      <View style={styles.section}>
        <Text style={styles.label}>
          Name <Text style={styles.required}>*</Text>
        </Text>
        <View style={styles.row}>
          <TextInput
            style={[styles.input, { marginRight: 10 }]}
            value={firstName}
            onChangeText={setFirstName}
            placeholder="First Name"
          />
          <TextInput
            style={styles.input}
            value={lastName}
            onChangeText={setLastName}
            placeholder="Last Name"
          />
        </View>
      </View>

      {/* Email */}
      <View style={styles.section}>
        <Text style={styles.label}>
          E-mail <Text style={styles.required}>*</Text>
        </Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="ex: myname@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Text style={styles.hint}>example@example.com</Text>
      </View>

      {/* Submit */}
      <TouchableOpacity
        style={[styles.button, loading && { backgroundColor: "#9CA3AF" }]}
        onPress={handleSubmit}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Submitting..." : "Submit"}
        </Text>
      </TouchableOpacity>

      {/* Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContent,
              { borderColor: modalSuccess ? "#16a34a" : "#dc2626" },
            ]}
          >
            <Text
              style={[
                styles.modalText,
                { color: modalSuccess ? "#16a34a" : "#dc2626" },
              ]}
            >
              {modalMessage}
            </Text>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

// ✅ Styles
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#F5F7FA",
  },
  header: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 10,
    textAlign: "center",
  },
  subText: {
    fontSize: 14,
    color: "#4B5563",
    marginBottom: 20,
    textAlign: "center",
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontWeight: "600",
    fontSize: 15,
    marginBottom: 8,
    color: "#374151",
  },
  required: {
    color: "red",
  },
  radioGroup: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  radioOption: {
    flexDirection: "row",
    alignItems: "center",
  },
  radioCircle: {
    height: 18,
    width: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "#16a34a",
    marginRight: 8,
  },
  radioCircleSelected: {
    backgroundColor: "#16a34a",
  },
  radioText: {
    fontSize: 14,
    color: "#374151",
  },
  textarea: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 6,
    padding: 10,
    textAlignVertical: "top",
    fontSize: 14,
    backgroundColor: "#fff",
  },
  row: {
    flexDirection: "row",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 6,
    padding: 10,
    fontSize: 14,
    backgroundColor: "#fff",
  },
  hint: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 4,
  },
  button: {
    backgroundColor: "#16a34a",
    borderRadius: 6,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 20,
    alignItems: "center",
    borderWidth: 2,
  },
  modalText: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 15,
    textAlign: "center",
  },
  modalButton: {
    backgroundColor: "#16a34a",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  modalButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
});
