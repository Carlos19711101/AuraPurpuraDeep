import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 40;

// Datos de ejemplo para el feed
const MOCK_POSTS = [
  {
    id: '1',
    author: 'Laura',
    avatar: null,
    content: 'Hoy necesito un consejo: ¿cómo manejan el estrés en el trabajo? A veces siento que no puedo más.',
    likes: 12,
    comments: 5,
    liked: false,
  },
  {
    id: '2',
    author: 'María',
    avatar: null,
    content: 'Recomiendo a la conductora Ana, de la app, súper puntual y amable. ¡Gracias por existir!',
    likes: 24,
    comments: 8,
    liked: true,
  },
  {
    id: '3',
    author: 'Carolina',
    avatar: null,
    content: 'Alguien más ha sentido que el transporte público es cada vez más inseguro? Necesitamos más apoyo.',
    likes: 18,
    comments: 12,
    liked: false,
  },
];

export default function CommunityScreen() {
  const [posts, setPosts] = useState(MOCK_POSTS);

  const toggleLike = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              liked: !post.liked,
              likes: post.liked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  };

  const handleComment = (postId: string) => {
    Alert.alert('Comentarios', 'Aquí se abrirá la sección de comentarios.');
  };

  const handleNewPost = () => {
    Alert.alert('Nuevo post', 'Aquí se abrirá el formulario para crear un nuevo post.');
  };

  return (
    <View style={styles.container}>
      {/* Fondo vibrante */}
      <LinearGradient
        colors={['#FF9A9E', '#FAD0C4', '#FAD0C4', '#FFD1FF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.background}
      />

      {/* Contenido principal */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Red Apoyo</Text>
          <Text style={styles.headerSubtitle}>Un espacio seguro para nosotras</Text>
        </View>

        {/* Feed de posts */}
        {posts.map((post) => (
          <View key={post.id} style={styles.card}>
            {/* Avatar y autor */}
            <View style={styles.cardHeader}>
              <LinearGradient
                colors={['#FF8C69', '#FFB347']}
                style={styles.avatar}
              >
                <Text style={styles.avatarText}>
                  {post.author.charAt(0)}
                </Text>
              </LinearGradient>
              <View>
                <Text style={styles.authorName}>{post.author}</Text>
                <Text style={styles.postTime}>Hace 2 horas</Text>
              </View>
            </View>

            {/* Contenido del post */}
            <Text style={styles.postContent}>{post.content}</Text>

            {/* Acciones: like y comentario */}
            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => toggleLike(post.id)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={post.liked ? 'heart' : 'heart-outline'}
                  size={20}
                  color={post.liked ? '#FF4D67' : '#7B5B5A'}
                />
                <Text style={styles.actionText}>{post.likes}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => handleComment(post.id)}
                activeOpacity={0.7}
              >
                <Ionicons name="chatbubble-outline" size={18} color="#7B5B5A" />
                <Text style={styles.actionText}>{post.comments}</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Botón flotante para nuevo post */}
      <TouchableOpacity
        style={styles.fab}
        onPress={handleNewPost}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={['#FF8C69', '#FFB347']}
          style={styles.fabGradient}
        >
          <Ionicons name="add" size={30} color="#FFF" />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAD0C4',
  },
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  header: {
    marginTop: 30,
    marginBottom: 25,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#4A2C2A',
    letterSpacing: 1,
    marginBottom: 6,
  },
  headerSubtitle: {
    fontSize: 15,
    color: '#7B5B5A',
    fontWeight: '400',
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 24,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.9)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFF',
  },
  authorName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4A2C2A',
    marginBottom: 2,
  },
  postTime: {
    fontSize: 12,
    color: '#7B5B5A',
  },
  postContent: {
    fontSize: 15,
    color: '#4A2C2A',
    lineHeight: 22,
    marginBottom: 16,
  },
  actions: {
    flexDirection: 'row',
    gap: 24,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
    paddingTop: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    fontSize: 14,
    color: '#7B5B5A',
    fontWeight: '500',
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    shadowColor: '#FF8C69',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  fabGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
});