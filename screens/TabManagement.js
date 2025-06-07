import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from 'react-native-vector-icons/Ionicons';
import HomeScreen from "./HomeScreen";
import CalendarScreen from "./CalendarScreen";
import SettingsScreen from "./SettingsScreen";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect } from 'react';

const tablabel = {tabBarLabelStyle: {fontSize:14}} //Label style for Tab

const Tab = createBottomTabNavigator();

export default function TabManagement() {

  const [theme, setTheme] = useState('Light');

	useEffect(() => {
  const loadTheme = async () => {
    const storedTheme = await AsyncStorage.getItem('APP_THEME');
    if (storedTheme)
    {
        setTheme(storedTheme);
        console.log(storedTheme)
    }
  };
  loadTheme();
}, []);

  const isDark = theme === 'Dark';
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Habit') {
              iconName = focused ? 'medal' : 'medal';
            } else if (route.name === 'Settings') {
              iconName = focused ? 'settings' : 'settings';
            }
            else if (route.name === 'Calendar')
            {
              iconName = focused ? 'calendar' : 'calendar';
            }
			
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: 'orange',
          tabBarInactiveTintColor: 'gray',
		  tabBarStyle:{
          backgroundColor: isDark? '#000' : '#fff', 
			height:60,
		  }
        })}
      >
        <Tab.Screen name="Habit" component={HomeScreen} options={tablabel} />
		<Tab.Screen name="Calendar" component={CalendarScreen} options={tablabel}  />
        <Tab.Screen name="Settings" component={SettingsScreen} options={tablabel}/>
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});