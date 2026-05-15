import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../../src/services/supabase';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <LinearGradient
      colors={['#2E004F', '#6A0DAD', '#9370DB', '#2E004F']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      {/* Efecto de luz superior */}
      <View style={styles.glowTop} />

      <View style={styles.content}>
        {/* Logo pequeño con resplandor */}
        <View style={styles.logoContainer}>
          <View style={styles.logoGlow}>
            <Text style={styles.logoIcon}>🟣</Text>
          </View>
        </View>

        {/* Título y eslogan */}
        <Text style={styles.appName}>AURA PÚRPURA</Text>
        <View style={styles.divider} />
        <Text style={styles.tagline}>Nunca caminas sola</Text>

        {/* Botones de acción */}
        <View style={styles.buttonContainer}>
          {/* Botón Acompañamiento */}
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.push('/alert')}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#6A0DAD', '#9370DB']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonGradient}
            >
              <Ionicons name="shield-checkmark" size={24} color="#FFF" />
              <Text style={styles.primaryButtonText}>ACOMPAÑAMIENTO</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Botón Red Apoyo */}
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => router.push('/community')}
            activeOpacity={0.8}
          >
            <Ionicons name="people" size={24} color="#E6E6FA" />
            <Text style={styles.secondaryButtonText}>RED APOYO</Text>
          </TouchableOpacity>
        </View>

        {/* Botón cerrar sesión */}
        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <Ionicons name="log-out" size={18} color="#d8fd07" />
          <Text style={styles.signOutText}>Cerrar sesión</Text>
        </TouchableOpacity>
      </View>

      {/* Efecto de luz inferior */}
      <View style={styles.glowBottom} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowTop: {
    position: 'absolute',
    top: -80,
    left: '20%',
    width: 180,
    height: 180,
    borderRadius: 100,
    backgroundColor: 'rgba(147, 112, 219, 0.15)',
    transform: [{ scale: 1.6 }],
  },
  glowBottom: {
    position: 'absolute',
    bottom: -80,
    right: '5%',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(106, 13, 173, 0.1)',
    transform: [{ scale: 1.2 }],
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
    width: '100%',
    zIndex: 1,
  },
  logoContainer: {
    marginBottom: 20,
  },
  logoGlow: {
    width: 80,
    height: 80,
    borderRadius: 40,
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
    fontSize: 40,
  },
  appName: {
    fontSize: 30,
    fontWeight: '800',
    color: '#F5F0FF',
    letterSpacing: 3,
    textAlign: 'center',
    textShadowColor: 'rgba(147, 112, 219, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
  divider: {
    width: 30,
    height: 2,
    backgroundColor: '#FFD700',
    borderRadius: 1,
    marginVertical: 12,
  },
  tagline: {
    fontSize: 16,
    color: '#E8DFF5',
    fontWeight: '300',
    letterSpacing: 2,
    marginBottom: 40,
  },
  buttonContainer: {
    width: '100%',
    gap: 15,
    marginBottom: 30,
  },
  primaryButton: {
    borderRadius: 25,
    overflow: 'hidden',
    shadowColor: '#f8f406',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 30,
    gap: 12,
  },
  primaryButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 30,
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: 'rgba(230, 230, 250, 0.66)',
    backgroundColor: 'rgba(145, 122, 245, 0.08)',
    gap: 12,
  },
  secondaryButtonText: {
    color: '#F5F0FF',
    fontSize: 18,
    fontWeight: '500',
    letterSpacing: 2,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(115, 248, 6, 0.98)',
    backgroundColor: 'rgba(77, 252, 9, 0.05)',
    gap: 8,
    marginTop: 10,
  },
  signOutText: {
    color: '#FF6B6B',
    fontSize: 14,
    fontWeight: '500',
  },
});