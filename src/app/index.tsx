import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function SignInScreen() {
  const [email, setEmail] = useState("elementary221b@gmail.co");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      {/* Logo */}
      <View style={styles.logoContainer}>
        <View style={styles.crossVertical} />
        <View style={styles.crossHorizontal} />
      </View>

      {/* Heading */}
      <Text style={styles.title}>Sign In</Text>
      <Text style={styles.subtitle}>
        Let’s experience the joy of telecare AI.
      </Text>

      {/* Email */}
      <View style={styles.inputWrapper}>
        <Text style={styles.label}>Email Address</Text>

        <View style={[styles.inputContainer, styles.activeInput]}>
          <Ionicons name="mail-outline" size={20} color="#444" />
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Enter email"
            style={styles.input}
          />
        </View>
      </View>

      {/* Password */}
      <View style={styles.inputWrapper}>
        <Text style={styles.label}>Password</Text>

        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={20} color="#444" />

          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password..."
            secureTextEntry={!showPassword}
            style={styles.input}
          />

          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? "eye-outline" : "eye-off-outline"}
              size={20}
              color="#999"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Button */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Sign In</Text>

        <Ionicons
          name="arrow-forward"
          size={20}
          color="#fff"
          style={{ marginLeft: 10 }}
        />
      </TouchableOpacity>

      {/* Social Buttons */}
      <View style={styles.socialContainer}>
        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="facebook" size={22} color="#222" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="google" size={22} color="#222" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="instagram" size={22} color="#222" />
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Don’t have an account? <Text style={styles.link}>Sign Up.</Text>
        </Text>

        <TouchableOpacity>
          <Text style={styles.forgot}>Forgot your password?</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const PRIMARY = "#8AD80F";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 28,
    justifyContent: "center",
  },

  logoContainer: {
    alignSelf: "center",
    width: 60,
    height: 60,
    marginBottom: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  crossVertical: {
    position: "absolute",
    width: 16,
    height: 50,
    backgroundColor: PRIMARY,
    borderRadius: 10,
  },

  crossHorizontal: {
    position: "absolute",
    width: 50,
    height: 16,
    backgroundColor: PRIMARY,
    borderRadius: 10,
  },

  title: {
    fontSize: 42,
    fontWeight: "700",
    textAlign: "center",
    color: "#222",
  },

  subtitle: {
    textAlign: "center",
    color: "#777",
    marginTop: 10,
    marginBottom: 40,
    fontSize: 16,
  },

  inputWrapper: {
    marginBottom: 22,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    color: "#222",
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 18,
    paddingHorizontal: 16,
    height: 62,
    borderWidth: 1,
    borderColor: "#E6E6E6",
  },

  activeInput: {
    borderColor: PRIMARY,
    shadowColor: PRIMARY,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },

  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: "#222",
  },

  button: {
    backgroundColor: PRIMARY,
    height: 62,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 45,
    gap: 16,
  },

  socialBtn: {
    width: 62,
    height: 62,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#DADADA",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },

  footer: {
    marginTop: 40,
    alignItems: "center",
  },

  footerText: {
    color: "#555",
    fontSize: 15,
  },

  link: {
    color: PRIMARY,
    fontWeight: "700",
  },

  forgot: {
    marginTop: 16,
    color: PRIMARY,
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});
