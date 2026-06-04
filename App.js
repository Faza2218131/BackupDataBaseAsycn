import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import * as DocumentPicker from "expo-document-picker";

export default function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Belum Backup");
  const [loading, setLoading] = useState(false);

  const pickFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*",
      });

      if (!result.canceled) {
        setSelectedFile(result.assets[0]);
        setProgress(0);
        setStatus("File siap dibackup");
      }
    } catch (error) {
      Alert.alert("Error", "Gagal memilih file");
    }
  };

  const backupDatabase = async () => {
    if (!selectedFile) {
      Alert.alert(
        "Peringatan",
        "Silakan upload file terlebih dahulu"
      );
      return;
    }

    setLoading(true);
    setProgress(0);
    setStatus("Backup berjalan...");

    try {
      for (let i = 1; i <= 10; i++) {
        await new Promise((resolve) =>
          setTimeout(resolve, 500)
        );

        setProgress(i * 10);
      }

      setStatus("Backup Selesai");
    } catch (error) {
      console.log(error);
      setStatus("Backup Gagal");
    } finally {
      setLoading(false);
    }
  };

  const uploadFileBaru = () => {
    setSelectedFile(null);
    setProgress(0);
    setStatus("Belum Backup");

    setTimeout(() => {
      pickFile();
    }, 200);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Backup Database Async
      </Text>

      {!selectedFile && (
        <TouchableOpacity
          style={styles.uploadButton}
          onPress={pickFile}
        >
          <Text style={styles.buttonText}>
            Upload File
          </Text>
        </TouchableOpacity>
      )}

      {selectedFile && (
        <View style={styles.fileBox}>
          <Text style={styles.fileName}>
            📄 {selectedFile.name}
          </Text>

          <Text style={styles.fileSize}>
            Ukuran:
            {" "}
            {selectedFile.size
              ? (selectedFile.size / 1024).toFixed(2)
              : 0}
            {" "}KB
          </Text>

          {status === "Backup Selesai" && (
            <Text style={styles.successText}>
              ✓ Backup Berhasil
            </Text>
          )}
        </View>
      )}

      {selectedFile &&
        status !== "Backup Selesai" && (
          <TouchableOpacity
            style={[
              styles.backupButton,
              loading && styles.disabledButton,
            ]}
            onPress={backupDatabase}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading
                ? "Memproses..."
                : "Mulai Backup"}
            </Text>
          </TouchableOpacity>
        )}

      {(loading || progress > 0) && (
        <>
          {loading && (
            <ActivityIndicator
              size="large"
              style={{ marginTop: 20 }}
            />
          )}

          <View style={styles.progressContainer}>
            <View
              style={[
                styles.progressBar,
                {
                  width: `${progress}%`,
                },
              ]}
            />
          </View>

          <Text style={styles.progressText}>
            Progress Backup : {progress}%
          </Text>
        </>
      )}

      <Text
        style={[
          styles.status,
          status === "Backup Selesai" &&
            styles.successStatus,
        ]}
      >
        Status : {status}
      </Text>

      {!loading &&
        status === "Backup Selesai" && (
          <TouchableOpacity
            style={styles.newUploadButton}
            onPress={uploadFileBaru}
          >
            <Text style={styles.buttonText}>
              Upload File Baru
            </Text>
          </TouchableOpacity>
        )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f8f9fa",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },

  uploadButton: {
    backgroundColor: "#28a745",
    padding: 15,
    borderRadius: 10,
  },

  backupButton: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },

  newUploadButton: {
    backgroundColor: "#ff9800",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },

  disabledButton: {
    opacity: 0.6,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },

  fileBox: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
    elevation: 3,
  },

  fileName: {
    fontWeight: "bold",
    fontSize: 16,
  },

  fileSize: {
    marginTop: 5,
    color: "#666",
  },

  successText: {
    color: "green",
    marginTop: 10,
    fontWeight: "bold",
  },

  progressContainer: {
    width: "100%",
    height: 20,
    backgroundColor: "#ddd",
    borderRadius: 10,
    overflow: "hidden",
    marginTop: 20,
  },

  progressBar: {
    height: "100%",
    backgroundColor: "#4CAF50",
  },

  progressText: {
    marginTop: 10,
    textAlign: "center",
    fontSize: 16,
  },

  status: {
    marginTop: 20,
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },

  successStatus: {
    color: "green",
  },
});