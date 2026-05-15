
import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { supabase } from '../../src/services/supabase';

export default function Verify() {
  const { email } = useLocalSearchParams<{ email: string }>();
  const [code, setCode] = useState('');
  const router = useRouter();

  const handleVerify = async () => {
    const { error } = await supabase.auth.verifyOtp({
      email,
      token: code,
      type: 'email',
    });

    if (error) {
      Alert.alert('Código incorrecto', 'Intenta de nuevo.');
    } else {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase.from('profiles').select('display_name').eq('id', user.id).single();
        if (!profile?.display_name) {
          router.replace('/completeProfile');
        } else {
          router.replace('/');
        }
      } else {
        router.replace('/');
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verifica tu correo</Text>
      <Text style={styles.subtitle}>Ingresa el código de 6 dígitos enviado al {email}.</Text>
      <TextInput
        style={styles.input}
        placeholder="123456"
        placeholderTextColor="#999"
        keyboardType="number-pad"
        maxLength={6}
        value={code}
        onChangeText={setCode}
      />
      <TouchableOpacity style={styles.button} onPress={handleVerify}>
        <Text style={styles.buttonText}>Verificar</Text>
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
    fontSize: 28,
    padding: 15,
    borderRadius: 12,
    width: '80%',
    marginBottom: 25,
    textAlign: 'center',
    letterSpacing: 8,
  },
  button: {
    backgroundColor: '#6A0DAD',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,
  },
  buttonText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
});