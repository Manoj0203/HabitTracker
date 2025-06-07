import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Divider } from 'react-native-paper';

export default function SettingsScreen( { navigator, route } ) {

	const [theme, setTheme] = useState('Light')

	const clearAll = async () =>
	{
		try
		{
			await AsyncStorage.clear()
		}
		catch(e)
		{
			console.log(e)
		}
	}

	const handleclearAll = async () => 
	{
		Alert.alert('Warning', 'This action can not be undone! CONFIRM?', [
		{
			text:'Cancel',
			onPress: () => null,
			style:'cancel'
		},
		{
			text: 'Confirm',
			onPress: clearAll
			
		}
		])
	}

  useEffect(() =>
  {
    const loadTheme = async () => {
		const storedTheme = await AsyncStorage.getItem('APP_THEME');
		if (storedTheme)
		{
			setTheme(storedTheme)
		};
  }
  loadTheme();
}, [])

  const isDark = theme === 'Dark';

  const styles = StyleSheet.create({
      container:
      {
          flex:1,
          backgroundColor: isDark? '#252525' : '#ffffff'
      },
      subheading:
      {
          fontSize: 18,
          color: isDark? '#C1BFBF' : '#000' , 
      },
      subsubheading:
      {
          marginTop: 7,
          marginLeft: 50,
          fontSize: 16,
          fontWeight:'300',
          color: isDark? '#C1BFBF' : '#000'
      }
  })

  const handletheme = async () =>
  {
	const newTheme = theme == 'Light' ? "Dark" : 'Light';
	setTheme(newTheme);
	await AsyncStorage.setItem('APP_THEME', newTheme);
  }

  return (
    <View style={styles.container}>

      <View style={{marginTop:20, marginLeft:20}}>
        <Text style={styles.subheading}>Display</Text>

        <TouchableOpacity onPress={handletheme}>
            <Text style={styles.subsubheading}>Mode</Text>
            {
              theme==='Dark'?
              <Text style={{marginLeft: 50, fontSize: 14, color: isDark? '#C1BFBF' : '#000'}}>Dark</Text>
              :
              <Text style={{marginBottom:5 ,marginLeft: 50, fontSize: 14, color: isDark? '#C1BFBF' : '#000'}}>Light</Text>
            }
        </TouchableOpacity>
      </View>  

      <View style={{alignItems:'center'}}>
    	<Divider style={{height:1, width:'100%', backgroundColor:'#E6E8E9'}} />
      </View>

	  <View style={{marginTop:20, marginLeft:20}} >
		<Text style={styles.subheading} >Rest App</Text>
		<Text style={{marginTop:8,  color:isDark?'#C1BFBF':'#000'}}>Resetting the app makes you to lose the stored habits including theme</Text>

		<TouchableOpacity onPress={handleclearAll} style={{borderRadius:20, marginHorizontal:95, marginTop:10, backgroundColor:'#D67D39'}}>
            <Text style={{marginVertical:15 , marginLeft:25, fontSize: 20, color:'#fff'}} >Confirm Reset</Text>
		</TouchableOpacity>
		
	  </View>
      
      <View style={{alignItems:'center', marginTop:406}}>
        <Text style={{fontSize:10, color:isDark?'#C1BFBF':'#000'}}>Reload the app for full effective mode change</Text>
      </View>
    </View>
  )
}