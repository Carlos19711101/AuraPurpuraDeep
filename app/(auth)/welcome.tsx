import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function Welcome() {
  const router = useRouter();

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
        {/* Logo con resplandor */}
        <View style={styles.logoContainer}>
          <View style={styles.logoGlow}>
            <Text style={styles.logoIcon}>🟣</Text>
          </View>
        </View>

        {/* Título principal */}
        <Text style={styles.appName}>AURA PÚRPURA</Text>
        <View style={styles.divider} />
        <Text style={styles.tagline}>Nunca caminas sola</Text>

        {/* Subtítulo */}
        <Text style={styles.subtitle}>
          Tu escudo personal de protección{'\n'}y red de apoyo entre mujeres
        </Text>

        {/* Botones */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.push('/register')}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#6A0DAD', '#9370DB']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonGradient}
            >
              <Ionicons name="person-add" size={20} color="#FFF" />
              <Text style={styles.primaryButtonText}>Crear cuenta</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => router.push('/login')}
            activeOpacity={0.8}
          >
            <Ionicons name="log-in" size={20} color="#E6E6FA" />
            <Text style={styles.secondaryButtonText}>Iniciar sesión</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <Text style={styles.footerText}>Tu seguridad es nuestra prioridad</Text>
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
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
    width: '100%',
    zIndex: 1,
  },
  logoContainer: {
    marginBottom: 30,
  },
  logoGlow: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(106, 13, 173, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#9370DB',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 10,
  },
  logoIcon: {
    fontSize: 50,
  },
  appName: {
    fontSize: 36,
    fontWeight: '800',
    color: '#E6E6FA',
    letterSpacing: 4,
    textAlign: 'center',
    textShadowColor: 'rgba(147, 112, 219, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  divider: {
    width: 40,
    height: 3,
    backgroundColor: '#FFD700',
    borderRadius: 2,
    marginVertical: 15,
  },
  tagline: {
    fontSize: 18,
    color: '#D8BFD8',
    fontWeight: '300',
    letterSpacing: 2,
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(216, 191, 216, 0.7)',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 50,
  },
  buttonContainer: {
    width: '100%',
    gap: 15,
    marginBottom: 40,
  },
  primaryButton: {
    borderRadius: 25,
    overflow: 'hidden',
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
    gap: 10,
  },
  primaryButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: 'rgba(230, 230, 250, 0.3)',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    gap: 10,
  },
  secondaryButtonText: {
    color: '#E6E6FA',
    fontSize: 18,
    fontWeight: '500',
    letterSpacing: 1,
  },
  footerText: {
    color: 'rgba(216, 191, 216, 0.5)',
    fontSize: 12,
    letterSpacing: 1,
  },
});