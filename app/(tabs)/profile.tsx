import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../../src/services/supabase';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const router = useRouter();

  const handleSignOut = async () => {
    Alert.alert(
      'Cerrar sesión',
      '¿Estás segura de que quieres salir?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Cerrar sesión', style: 'destructive', onPress: async () => await supabase.auth.signOut() },
      ]
    );
  };

  // Datos de ejemplo (en el futuro vendrán de Supabase)
  const userData = {
    name: 'María López',
    email: 'maria@example.com',
    phone: '+57 300 123 4567',
    contacts: 5,
    accompaniments: 12,
    posts: 4,
  };

  return (
    <LinearGradient
      colors={['#1A0033', '#2E004F', '#4B0082']}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 0.9, y: 1 }}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Cabecera con foto y nombre */}
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <LinearGradient
              colors={['#FFD700', '#FFB347']}
              style={styles.avatarBorder}
            >
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {userData.name.charAt(0)}
                </Text>
              </View>
            </LinearGradient>
          </View>
          <Text style={styles.userName}>{userData.name}</Text>
          <Text style={styles.userEmail}>{userData.email}</Text>
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Editar perfil</Text>
          </TouchableOpacity>
        </View>

        {/* Estadísticas */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{userData.contacts}</Text>
            <Text style={styles.statLabel}>Contactos</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{userData.accompaniments}</Text>
            <Text style={styles.statLabel}>Acompañamientos</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{userData.posts}</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>
        </View>

        {/* Opciones de menú */}
        <View style={styles.menuSection}>
          <TouchableOpacity style={styles.menuItem}>
            <LinearGradient
              colors={['rgba(255, 215, 0, 0.15)', 'rgba(255, 140, 105, 0.05)']}
              style={styles.menuIconContainer}
            >
              <Ionicons name="people" size={22} color="#FFD700" />
            </LinearGradient>
            <Text style={styles.menuItemText}>Contactos de confianza</Text>
            <Ionicons name="chevron-forward" size={18} color="#7B5B5A" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <LinearGradient
              colors={['rgba(255, 215, 0, 0.15)', 'rgba(255, 140, 105, 0.05)']}
              style={styles.menuIconContainer}
            >
              <Ionicons name="shield-checkmark" size={22} color="#FFD700" />
            </LinearGradient>
            <Text style={styles.menuItemText}>Historial de acompañamientos</Text>
            <Ionicons name="chevron-forward" size={18} color="#7B5B5A" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <LinearGradient
              colors={['rgba(255, 215, 0, 0.15)', 'rgba(255, 140, 105, 0.05)']}
              style={styles.menuIconContainer}
            >
              <Ionicons name="settings" size={22} color="#FFD700" />
            </LinearGradient>
            <Text style={styles.menuItemText}>Configuración</Text>
            <Ionicons name="chevron-forward" size={18} color="#7B5B5A" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <LinearGradient
              colors={['rgba(255, 215, 0, 0.15)', 'rgba(255, 140, 105, 0.05)']}
              style={styles.menuIconContainer}
            >
              <Ionicons name="information-circle" size={22} color="#FFD700" />
            </LinearGradient>
            <Text style={styles.menuItemText}>Acerca de Aura Púrpura</Text>
            <Ionicons name="chevron-forward" size={18} color="#7B5B5A" />
          </TouchableOpacity>
        </View>

        {/* Cerrar sesión */}
        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <Ionicons name="log-out" size={18} color="#FF6B6B" />
          <Text style={styles.signOutText}>Cerrar sesión</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 30,
    width: '100%',
    paddingHorizontal: 20,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatarBorder: {
    width: 110,
    height: 110,
    borderRadius: 55,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#4B0082',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#1A0033',
  },
  avatarText: {
    fontSize: 42,
    fontWeight: '800',
    color: '#F5F0FF',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F5F0FF',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#D8BFD8',
    marginBottom: 14,
  },
  editButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.4)',
    backgroundColor: 'rgba(255, 215, 0, 0.05)',
  },
  editButtonText: {
    color: '#FFD700',
    fontSize: 13,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 20,
    marginHorizontal: 20,
    paddingVertical: 16,
    paddingHorizontal: 10,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    width: '90%',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F5F0FF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#D8BFD8',
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  menuSection: {
    width: '100%',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  menuItemText: {
    flex: 1,
    fontSize: 16,
    color: '#F5F0FF',
    fontWeight: '500',
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 107, 0.3)',
    backgroundColor: 'rgba(255, 107, 107, 0.05)',
    gap: 8,
  },
  signOutText: {
    color: '#FF6B6B',
    fontSize: 16,
    fontWeight: '600',
  },
});