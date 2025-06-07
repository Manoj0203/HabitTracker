import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";
import { StyleSheet } from "react-native";

export const getTheme = async ( {navigation} ) => 
{
    ASYNC_STORAGE_KEY_THEME = 'habit_tracker_App_theme';
    
    try 
        {
            const themeValue = await AsyncStorage.getItem(ASYNC_STORAGE_KEY_THEME)
            if(themeValue !== null)
            {
                const curtheme = JSON.parse(themeValue)
				return curtheme.mode
            }
            else
            {
                console.log("No Theme")
                return 'Light'
            }
            //return jsonValue != null ? JSON.parse(jsonValue) : null
        } 
        catch(e) 
        {
            console.log(e)
        }
}

export const calendarlist = () =>
{
    return StyleSheet.create({
        listPressablebtn_dark:
    {
        backgroundColor: 'theme' === 'Light' ? '#fff' : '#252525',
        flex:1
    },
    })
}