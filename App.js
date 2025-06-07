import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from 'react-native-vector-icons/Ionicons';
import HomeScreen from "./screens/HomeScreen";
import CalendarScreen from "./screens/CalendarScreen";
import SettingsScreen from "./screens/SettingsScreen";
import AsyncStorage from '@react-native-async-storage/async-storage';
import TabManagement from './screens/TabManagement';

const tablabel = {tabBarLabelStyle: {fontSize:14}} //Label style for Tab

const Tab = createBottomTabNavigator();

export default function App() {

  
  return (
    <TabManagement />
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});