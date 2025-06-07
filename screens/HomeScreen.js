import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Pressable, SafeAreaViewBase, FlatList, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SegmentedButtons } from 'react-native-paper';

export default function Therla( { navigation } ) {

	const [theme, setTheme] = useState('Light');

	useEffect(() => {
		const loadTheme = async () => {
		const storedTheme = await AsyncStorage.getItem('APP_THEME');
		if (storedTheme)
		{
			setTheme(storedTheme)
		};
		};
		const unsubscribe = navigation.addListener('focus', loadTheme); // Refresh theme on focus

    loadTheme(); // also load on mount

    return unsubscribe;
  }, [navigation]);	

  const isDark = theme === 'Dark';

	//const dstyles = calendarlist();

	const [tohabits, setTohabits] = useState([])
	const [visibleotdview, setVisibleotdview] = useState(false)
	const [value, setValue] = useState([])
	const [habit_, setHabits_] = useState([])
	const [daysrem, setDaysrem] = useState()

	const ASYNC_STORAGE_KEY = 'habit_tracker_App';

	const [repeat, setRepeat] = useState("Daily")
	const [habit, setHabit] = useState('')
	const [remind, SetRemind] = useState('Yes')

	const days = ['Su', "M", "T", 'W', 'Th', 'F', 'S']

    const ASYNC_STORAGE_KEY_THEME = 'habit_tracker_App_theme';

    /*const setObjectValue = async (themi) =>
    {
        try 
        {
            await AsyncStorage.setItem('habit_tracker_App_theme', JSON.stringify(themeSettings));
			//setTheme(themeSettings.mode)
        } 
        catch(e) 
        {
            console.log(e)
        }
    }

    const getMyObject = async () => 
    {
        try 
        {
            const themeValue = await AsyncStorage.getItem(ASYNC_STORAGE_KEY_THEME)
            if(themeValue !== null)
            {
                const curtheme = JSON.parse(themeValue)
            }
            else
            {
                console.log("No Theme")
            }
            return jsonValue != null ? JSON.parse(jsonValue) : null
        } 
        catch(e) 
        {
            // read error
        }
    }*/


	const setRepeatfunc = () =>
	{
		if(repeat === 'Daily')
		{
			setRepeat('Weekly')
			setVisibleotdview(true)
		}
		else if(repeat === 'Weekly')
		{
			setRepeat("Daily")
			setVisibleotdview(false)
		}
	}


	const reminderfunc = () =>
	{
		if(remind === "Yes")
		{
			SetRemind('No')
		}
		else
		{
			SetRemind('Yes')
		}
	}

	const loadHabits = async () =>
	{
		try
		{
			{
				const storedHabits = await AsyncStorage.getItem(ASYNC_STORAGE_KEY)
				if (storedHabits !== null)
				{
					const habits = JSON.parse(storedHabits)
					return habits;
				}
				else
				{
					//console.log("No habits!")
					return [];
				}
			}
		}
		catch(err)
		{
			//console.log("ERROR", err)
			return [];
		}
	};

	const saveHabit = async (habits) =>
	{
		try
		{
			await AsyncStorage.setItem(ASYNC_STORAGE_KEY, JSON.stringify(habits));
			//console.log("Saved to storage!")
		}
		catch(err)
		{
			//console.log(err)
		}
	}

	const addHabit = async (_habit, _repeat, _remind, _repeat_period, _completed='No') =>
	{ 	
		const samehabit = false

		const habits = await loadHabits();

		habits.forEach((habit, index) =>
			{
				if(_habit.trim() === habit.habit_name.trim())
					{
						Alert.alert("Error", "Habit already exsist")
						samehabit = true;
						return 0;
					}	
			});
		
		if(samehabit)
		{
			return 0;
		}

		if(_habit === '' || _repeat === '')
		{
			//console.log('error')
			alert("Empty values")
			return 0
		}
		if(_repeat === 'Weekly')
		{
			if(_repeat_period.length === 0)
			{
				Alert.alert('Incomplete data', "Days you want to repeat?")
				return 0
			}
		}

		const currentHabits = await loadHabits();

		const newHabit =
		{
			habit_name: _habit,
			repeat_habit: _repeat,
			remind_habit: _remind,
			remind_days: _repeat_period,
			completed_habit: _completed,
		};

		const updatedHabits = [...currentHabits, newHabit]

		updatedHabits.forEach((habit, index) => {
				/*console.log(`name: ${habit.habit_name}`)
				console.log(`name: ${habit.repeat_habit}`)
				console.log(`name: ${habit.remind_habit}`)
				console.log(`Days ${ habit.remind_days}` )*/
			});

		setHabit('')
		setValue([])

		//console.log(updatedHabits)

		await saveHabit(updatedHabits);
	}

	const getHabit = async () =>
	{

		const habits = await loadHabits();

		if (habits.length === 0)
		{
			//console.log('No habits found')
            setHabits_()
			return 0;
		}
		else
		{
            setHabits_(habits)
			habits.forEach((habit, index) => {
				/*console.log(`name: ${habit.habit_name}`)
				console.log(`name: ${habit.repeat_habit}`)
				console.log(`name: ${habit.remind_habit}`)*/
			});
		}
	}

	const removeAll = async () =>
	{
		try
		{
			await AsyncStorage.removeItem(ASYNC_STORAGE_KEY);
		}
		catch(e)
		{
			console.log(e)
		}
	}

	const handleRemoveAll = async () => 
	{
		Alert.alert('Warning', 'This action can not be undone! CONFIRM?', [
		{
			text:'Cancel',
			onPress: () => null,
			style:'cancel'
		},
		{
			text: 'Confirm',
			onPress: removeAll
			
		}
		])
	}
	
const styles = StyleSheet.create({
	container:
	{
		flex: 1,
		backgroundColor: isDark ? '#252525' : '#fff',
	},
	Headingcontainer:
	{
		marginTop: 50,
		marginLeft: 20
	},
	sideHeading:
	{
		margin: 17,
		fontSize: 17,
		fontWeight: 'bold',
		color: isDark? '#DBDADA' : '#000'
	},
	habitview:
	{
		marginTop: 20,
		marginLeft: 20,
		flexDirection: 'row'
	},
	habitentry:
	{
		borderWidth: 1,
		width: 225,
		borderRadius: 10,
		flex: 1,
		marginRight: 20,
		backgroundColor: isDark? '#454545' : '#FFF9F4',
		color: isDark ? '#fff' : '#000'
	},
	addbtnstyle:
	{
		marginTop: 10,
		backgroundColor: '#D67D39',
		width: 350,
		height: 50,
		borderRadius: 10,
		marginLeft: 15,
	},
	btntextstyle:
	{
		color: 'white',
		textAlign: 'center',
		fontSize: 17,
		marginTop: 12
	},
	group:
	{
		paddingHorizontal: 0,
		justifyContent: 'center',
		flexWrap: 'wrap',        // Allow buttons to wrap to next line if needed
		flexDirection: 'row',    // Make sure buttons are laid out horizontally
		marginRight:5,
	},
	button:
	{
		marginVertical: 5,
		paddingVertical: 0,
		paddingHorizontal: 0,
		height: 36,
		// Removed `flex: 1` to prevent stretching
	},
})

		return (
			<View style={styles.container}>

			{/*<CalendarScreen hab = {tohabits} /> */}

			<View style={styles.habitview}>
				<TextInput onChangeText={(habit) => setHabit(habit)}
				 placeholder='Enter Habit'
				 placeholderTextColor={isDark? '#c8c8c8' : '#000' }
				 value={habit}
				 style={styles.habitentry} />
			</View>

			<Text style={styles.sideHeading}>Repeat</Text>

			<View style={{ flexDirection: 'row', justifyContent: 'space-around', gap: 10, paddingLeft: 8, paddingRight: 8 }}>
				<Pressable onPress={setRepeatfunc} style={
					{
						backgroundColor: repeat == 'Daily' ? '#DE813A' : '#FFAC6D',
						borderRadius: 15,
						flex: 1
					}
				}>
					<Text style={
						{
							textAlign: 'center',
							margin: 13,
							fontSize: 20,
							fontWeight: 'bold',
							color: repeat == 'Daily' ? '#fff' : '#494949'
						}
					}>Daily</Text>
				</Pressable>

				<Pressable onPress={setRepeatfunc} style={
					{
						backgroundColor: repeat == 'Weekly' ? '#DE813A' : '#FFAC6D',
						borderRadius: 15,
						flex: 1
					}
				}>
					<Text style={
						{
							textAlign: 'center',
							margin: 13,
							fontSize: 20,
							fontWeight: 'bold',
							color: repeat == 'Weekly' ? '#fff' : '#494949'
						}
					}>Weekly</Text>
				</Pressable>
			</View>

			{visibleotdview && (
				<Text style={styles.sideHeading}>On These Days</Text>
			)}

			{visibleotdview && ( // This is the conditional rendering part
				<View style={{ flexDirection: 'row', alignItems:'center', gap:10, justifyContent:'space-evenly', marginLeft:10, marginRight:10}}>
					
					<SegmentedButtons 
					style={styles.group}
					multiSelect
					onValueChange={setValue}
					value={value}
					buttons={[{style: styles.button, value:'Su', label:'Su', showSelectedCheck: true, labelStyle:{color:isDark? '#D37C30' : '#000' }}, {style: styles.button, value:'M', label:'M', showSelectedCheck: true, labelStyle:{color:isDark? '#D37C30' : '#000' }}, {style: styles.button, value:'T', label:'T', showSelectedCheck: true, labelStyle:{color:isDark? '#D37C30' : '#000' }}, {style: styles.button, value:'W', label:'W', showSelectedCheck: true, labelStyle:{color:isDark? '#D37C30' : '#000' }}, {style: styles.button, value:'Th', label:'Th', showSelectedCheck: true, labelStyle:{color:isDark? '#D37C30' : '#000' }}, {style: styles.button, value:'F', label:'F', showSelectedCheck: true, labelStyle:{color:isDark? '#D37C30' : '#000' }}, {style: styles.button, value:'S', label:'S', showSelectedCheck: true, labelStyle:{color:isDark? '#D37C30' : '#000' }}]} />
				</View>
			)}

			<View style={{justifyContent:'space-between', flexDirection:'row'}}>
				<Text style={styles.sideHeading}>Reminder</Text>
				<TouchableOpacity onPress={reminderfunc} style={{margin:17, }}>
					<Text style={{color:remind=='Yes'?'dodgerblue':'#FF2121', fontSize:18, marginRight:0}}>{remind}</Text>
				</TouchableOpacity>
			</View>

			<TouchableOpacity onPress={() => addHabit(habit, repeat, remind, value)} style={styles.addbtnstyle}>
					{/*console.log(value)*/}
					<Text style={styles.btntextstyle}>Add Habit</Text>
			</TouchableOpacity>

			{/*<TouchableOpacity onPress={getHabit} style={styles.addbtnstyle}>
					<Text style={styles.btntextstyle}>Get Habit</Text>
			</TouchableOpacity>*/}

			<TouchableOpacity onPress={handleRemoveAll} style={styles.addbtnstyle}>
					<Text style={styles.btntextstyle}>Clear All Habit</Text>
			</TouchableOpacity>

		</View>
	)
}