import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { supabase } from '../../src/services/supabase';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password: password,
    });

    if (error) {
      Alert.alert('Error', error.message);
    } else {
      router.replace('/');
    }
  };

  return (
    <LinearGradient
      colors={['#2E004F', '#6A0DAD', '#9370DB', '#2E004F']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.flex}
    >
      {/* Efecto de luz superior */}
      <View style={styles.glowTop} />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.container}>
            {/* Logo pequeño con resplandor */}
            <View style={styles.logoContainer}>
              <View style={styles.logoGlow}>
                <Text style={styles.logoIcon}>🟣</Text>
              </View>
            </View>

            {/* Título */}
            <Text style={styles.title}>Iniciar sesión</Text>
            <View style={styles.divider} />

            {/* Campos del formulario */}
            <TextInput
              style={styles.input}
              placeholder="Correo electrónico"
              placeholderTextColor="rgba(216, 191, 216, 0.5)"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
            <TextInput
              style={styles.input}
              placeholder="Contraseña"
              placeholderTextColor="rgba(216, 191, 216, 0.5)"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            {/* Botón de inicio de sesión */}
            <TouchableOpacity
              style={styles.button}
              onPress={handleLogin}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#6A0DAD', '#9370DB']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>Entrar</Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* Enlace a registro */}
            <TouchableOpacity onPress={() => router.back()}>
              <Text style={styles.linkText}>¿No tienes cuenta? Regístrate</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Efecto de luz inferior */}
      <View style={styles.glowBottom} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
    paddingVertical: 40,
  },
  glowTop: {
    position: 'absolute',
    top: -100,
    left: '20%',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(147, 112, 219, 0.15)',
    transform: [{ scale: 1.5 }],
  },
  glowBottom: {
    position: 'absolute',
    bottom: -100,
    right: '10%',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(106, 13, 173, 0.1)',
    transform: [{ scale: 1.3 }],
  },
  logoContainer: {
    marginBottom: 45,
    marginTop: -100,
  },
  logoGlow: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(106, 13, 173, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#9370DB',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 8,
  },
  logoIcon: {
    fontSize: 45,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#F5F0FF',
    letterSpacing: 2,
    marginTop: 10,
    marginBottom: 10,
  },
  divider: {
    width: 30,
    height: 2,
    backgroundColor: '#FFD700',
    borderRadius: 1,
    marginBottom: 25,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(230, 230, 250, 0.15)',
    color: '#F5F0FF',
    fontSize: 16,
    padding: 15,
    borderRadius: 12,
    width: '100%',
    marginBottom: 15,
  },
  button: {
    width: '100%',
    borderRadius: 25,
    overflow: 'hidden',
    marginTop: 10,
    marginBottom: 20,
    shadowColor: '#6A0DAD',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 30,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  linkText: {
    color: '#E8DFF5',
    fontSize: 14,
    marginTop: 10,
  },
});