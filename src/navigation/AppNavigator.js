import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import GalleryScreen from '../screens/GalleryScreen';
import HomeScreen from '../screens/HomeScreen';
import InfoScreen from '../screens/InfoScreen';
import ShipDetailsScreen from '../screens/ShipDetailsScreen';
import { colors } from '../theme/colors';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const tabIcons = {
  Kemalar: '🚢',
  Galereya: '🖼️',
  "Ma'lumot": '📘',
};

function TabIcon({ color, focused, routeName }) {
  return (
    <Text style={{ color, fontSize: focused ? 22 : 20, fontWeight: '900' }}>
      {tabIcons[routeName]}
    </Text>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerShadowVisible: false,
        headerTitleStyle: {
          color: colors.text,
          fontSize: 20,
          fontWeight: '900',
        },
        tabBarActiveTintColor: colors.primary,
        tabBarIcon: ({ color, focused }) => (
          <TabIcon color={color} focused={focused} routeName={route.name} />
        ),
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '800',
        },
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          minHeight: 64,
          paddingBottom: 8,
          paddingTop: 6,
        },
      })}
    >
      <Tab.Screen name="Kemalar" component={HomeScreen} options={{ title: 'Kemalar olami' }} />
      <Tab.Screen name="Galereya" component={GalleryScreen} />
      <Tab.Screen name="Ma'lumot" component={InfoScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          contentStyle: {
            backgroundColor: colors.background,
          },
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerShadowVisible: false,
          headerTintColor: colors.primaryDark,
          headerTitleStyle: {
            color: colors.text,
            fontSize: 20,
            fontWeight: '900',
          },
        }}
      >
        <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
        <Stack.Screen
          name="ShipDetails"
          component={ShipDetailsScreen}
          options={{ title: "Kema haqida ma'lumot" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
