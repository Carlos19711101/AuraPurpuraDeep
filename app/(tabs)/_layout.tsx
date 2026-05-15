import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#f4f805',    // dorado para el icono activo
          tabBarInactiveTintColor: '#E8DFF5',  // lila claro para inactivos
      tabBarStyle: {
        backgroundColor: '#6806b8',        // ← cambia este color
        borderTopColor: '#601a92',         // línea superior sutil
        borderTopWidth: 1,
         },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="alert"
        options={{
          title: 'Acompañamiento',
          tabBarIcon: ({ color, size }) => <Ionicons name="shield-checkmark" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="community"
        options={{
          title: 'Red Apoyo',
          tabBarIcon: ({ color, size }) => <Ionicons name="people" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color, size }) => <Ionicons name="person" size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}