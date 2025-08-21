import { Tabs } from 'expo-router';

import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: 'rgba(13, 148, 136, 1)',
        headerStyle: {
          backgroundColor: 'rgba(13, 148, 136, 1)',
        },
        headerShadowVisible: false,
        headerTintColor: 'rgba(17, 24, 39, 1)',
        tabBarStyle: {
          backgroundColor: '#25292e',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <MaterialCommunityIcons name={focused ? 'movie-search' : 'movie-search-outline'} size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: 'Sobre',
          tabBarIcon: ({ color, focused }) => (
            <FontAwesome name={focused ? 'user-circle' : 'user-circle-o'} size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
