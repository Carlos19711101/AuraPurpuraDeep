import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// Datos de ejemplo para los contactos de confianza
const MOCK_CONTACTS = [
  { id: '1', name: 'María López', status: 'pending' },
  { id: '2', name: 'Laura García', status: 'pending' },
  { id: '3', name: 'Mamá', status: 'pending' },
  { id: '4', name: 'Carolina Ruiz', status: 'pending' },
  { id: '5', name: 'Ana Martínez', status: 'pending' },
];

export default function AlertScreen() {
  const [cameraActive, setCameraActive] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [contacts, setContacts] = useState(MOCK_CONTACTS);
  const [accompaniedBy, setAccompaniedBy] = useState<string | null>(null);

  const toggleCamera = () => setCameraActive(!cameraActive);
  const toggleMic = () => setMicActive(!micActive);

  const simulateContactAccept = (contactId: string) => {
    const updatedContacts = contacts.map((c) =>
      c.id === contactId ? { ...c, status: 'accepted' } : c
    );
    setContacts(updatedContacts);
    const contact = contacts.find((c) => c.id === contactId);
    if (contact) {
      setAccompaniedBy(contact.name);
      Alert.alert(
        'Acompañamiento iniciado',
        `${contact.name} está ahora contigo. Los demás contactos han sido notificados.`
      );
    }
  };

  const getStatusIcon = (status: string) => {
    if (status === 'pending') {
      return <Ionicons name="time-outline" size={16} color="#FFB347" />;
    }
    return <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />;
  };

  const getStatusText = (status: string) => {
    return status === 'pending' ? 'Esperando' : 'Acompañando';
  };

  return (
    <LinearGradient
      colors={['#FFF5F0', '#FDE8E0', '#F5E6FF']}
      start={{ x: 0.2, y: 0 }}
      end={{ x: 0.8, y: 1 }}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Cabecera cálida */}
        <View style={styles.header}>
          <View style={styles.headerIconContainer}>
            <LinearGradient
              colors={['#FFB347', '#FF8C69']}
              style={styles.headerIconGlow}
            >
              <Ionicons name="heart" size={32} color="#FFF" />
            </LinearGradient>
          </View>
          <Text style={styles.title}>Estamos contigo</Text>
          <Text style={styles.subtitle}>
            {accompaniedBy
              ? `${accompaniedBy} te está acompañando`
              : 'Alerta enviada a tus contactos'}
          </Text>
        </View>

        {/* Tarjeta de controles: Cámara y Micrófono */}
        <View style={styles.controlsCard}>
          <Text style={styles.controlsTitle}>Controles rápidos</Text>
          <View style={styles.controlsRow}>
            <TouchableOpacity
              style={[
                styles.controlButton,
                cameraActive ? styles.controlButtonActive : styles.controlButtonOff,
              ]}
              onPress={toggleCamera}
              activeOpacity={0.7}
            >
              <Ionicons
                name={cameraActive ? 'videocam' : 'videocam-off'}
                size={28}
                color={cameraActive ? '#FFF' : '#7B5B5A'}
              />
              <Text
                style={[
                  styles.controlLabel,
                  cameraActive ? styles.controlLabelActive : styles.controlLabelOff,
                ]}
              >
                {cameraActive ? 'Cámara ON' : 'Cámara OFF'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.controlButton,
                micActive ? styles.controlButtonActive : styles.controlButtonOff,
              ]}
              onPress={toggleMic}
              activeOpacity={0.7}
            >
              <Ionicons
                name={micActive ? 'mic' : 'mic-off'}
                size={28}
                color={micActive ? '#FFF' : '#7B5B5A'}
              />
              <Text
                style={[
                  styles.controlLabel,
                  micActive ? styles.controlLabelActive : styles.controlLabelOff,
                ]}
              >
                {micActive ? 'Micrófono ON' : 'Micrófono OFF'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Lista de contactos de confianza */}
        <View style={styles.contactsSection}>
          <Text style={styles.sectionTitle}>Contactos de confianza</Text>
          {contacts.map((contact) => (
            <TouchableOpacity
              key={contact.id}
              style={styles.contactCard}
              onPress={() => {
                if (contact.status === 'pending' && !accompaniedBy) {
                  simulateContactAccept(contact.id);
                }
              }}
              activeOpacity={0.7}
              disabled={contact.status === 'accepted'}
            >
              <LinearGradient
                colors={['#FFB347', '#FF8C69']}
                style={styles.contactAvatar}
              >
                <Text style={styles.contactInitial}>
                  {contact.name.charAt(0)}
                </Text>
              </LinearGradient>
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>{contact.name}</Text>
                <View style={styles.contactStatus}>
                  {getStatusIcon(contact.status)}
                  <Text style={styles.contactStatusText}>
                    {getStatusText(contact.status)}
                  </Text>
                </View>
              </View>
              <Ionicons
                name="chevron-forward"
                size={16}
                color="rgba(0,0,0,0.2)"
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Mapa placeholder */}
        <View style={styles.mapPlaceholder}>
          <Ionicons name="map-outline" size={28} color="#7B5B5A" />
          <Text style={styles.mapText}>Ubicación compartida en tiempo real</Text>
        </View>

        {/* Botón finalizar */}
        <TouchableOpacity style={styles.endButton} activeOpacity={0.8}>
          <Ionicons name="close-circle" size={18} color="#FF6B6B" />
          <Text style={styles.endButtonText}>Finalizar acompañamiento</Text>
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
    padding: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 30,
  },
  headerIconContainer: {
    marginBottom: 20,
    shadowColor: '#FF8C69',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  headerIconGlow: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#4A2C2A',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#7B5B5A',
    textAlign: 'center',
    fontWeight: '400',
  },
  controlsCard: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 24,
    padding: 20,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.9)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  controlsTitle: {
    fontSize: 16,
    color: '#4A2C2A',
    fontWeight: '600',
    marginBottom: 18,
    textAlign: 'center',
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  controlButton: {
    width: width * 0.35,
    aspectRatio: 1,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  controlButtonOff: {
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.06)',
  },
  controlButtonActive: {
    backgroundColor: '#FF8C69',
    borderWidth: 0,
  },
  controlLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  controlLabelOff: {
    color: '#7B5B5A',
  },
  controlLabelActive: {
    color: '#FFF',
  },
  contactsSection: {
    width: '100%',
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 16,
    color: '#4A2C2A',
    fontWeight: '600',
    marginBottom: 12,
    marginLeft: 4,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 18,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.9)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 1,
  },
  contactAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  contactInitial: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFF',
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    color: '#4A2C2A',
    fontWeight: '600',
    marginBottom: 4,
  },
  contactStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  contactStatusText: {
    fontSize: 12,
    color: '#7B5B5A',
  },
  mapPlaceholder: {
    width: '100%',
    height: 140,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 25,
    gap: 6,
  },
  mapText: {
    fontSize: 14,
    color: '#7B5B5A',
  },
  endButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 107, 0.3)',
    backgroundColor: 'rgba(255, 107, 107, 0.08)',
    gap: 8,
  },
  endButtonText: {
    color: '#FF6B6B',
    fontSize: 16,
    fontWeight: '600',
  },
});