import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { supabase } from '../../src/services/supabase';

export default function Email() {
  const [email, setEmail] = useState('');
  const router = useRouter();

  const handleSendCode = async () => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail.includes('@')) {
      Alert.alert('Email inválido', 'Ingresa una dirección de correo electrónico válida.');
      return;
    }

    const { error } = await supabase.auth.signInWithOtp({
      email: cleanEmail,
    });

    if (error) {
      Alert.alert('Error', error.message);
    } else {
      router.push({ pathname: '/verify', params: { email: cleanEmail } });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ingresa tu correo</Text>
      <Text style={styles.subtitle}>Te enviaremos un código de verificación.</Text>
      <TextInput
        style={styles.input}
        placeholder="correo@ejemplo.com"
        placeholderTextColor="#999"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />
      <TouchableOpacity style={styles.button} onPress={handleSendCode}>
        <Text style={styles.buttonText}>Enviar código</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2E004F',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  title: { fontSize: 26, color: '#E6E6FA', fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 14, color: '#D8BFD8', marginBottom: 30, textAlign: 'center' },
  input: {
    backgroundColor: '#3A0066',
    color: '#FFF',
    fontSize: 16,
    padding: 15,
    borderRadius: 12,
    width: '100%',
    marginBottom: 25,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#6A0DAD',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,
  },
  buttonText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
});