import { StyleSheet, Text, View, Pressable, ScrollView, Modal, Alert, TouchableOpacity } from 'react-native';
import React, { useState, useEffect } from 'react';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Foundation from '@expo/vector-icons/Foundation';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Entypo from '@expo/vector-icons/Entypo';
import AntDesign from '@expo/vector-icons/AntDesign';
import { Divider } from 'react-native-paper';


export default function CalendarScreen ( { navigation } ) {
    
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

    const [option, setOption] = useState('Daily')
    const [habits_, setHabits_] = useState([])
    const [ismodalvisible, setIsmodalvisible] = useState(false)
    const [selectedHabit, setSelectedHabit] = useState()
    const [selectedIndex, setSelectedIndex] = useState()
    const [completedHabit, setCompletedHabit] = useState()
	const [daysrem, setDaysrem] = useState()

    const [remind_days_lst, setremind_days_lst] = useState()

    const ASYNC_STORAGE_KEY = 'habit_tracker_App';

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
					console.log("No habits!")
					return [];
				}
			}
		}
		catch(err)
		{
			console.log("ERROR", err)
			return [];
		}
	};

    const saveHabit = async (habits) =>
	{
		try
		{
            await AsyncStorage.clear();
			await AsyncStorage.setItem(ASYNC_STORAGE_KEY, JSON.stringify(habits));
            setIsmodalvisible(!ismodalvisible)
            getHabit();   
            console.log(ismodalvisible)        
		}
		catch(err)
		{
            //console.log("ERROR")
		}
	}

    const getHabit = async () =>
	{

		const habits = await loadHabits();

		if (habits.length === 0)
		{
			//console.log('No habits found')
            setHabits_([])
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

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', getHabit);
        getHabit();
        return unsubscribe
    }, [option, navigation])    

    const handleLongPress = (habitID, index) =>
    {
        setIsmodalvisible(!ismodalvisible)
        setSelectedHabit(habitID)
        setSelectedIndex(index)
    }

    const updateAfterDelete = async () =>
    {
        const updateAfterDeletelst = habits_.filter(habi => habi.habit_name !== selectedHabit)
        //console.log(selectedHabit)
        saveHabit(updateAfterDeletelst)


        {/*habits_.splice(selectedIndex, 1)
        console.log(selectedIndex)
        //saveHabit(habits_);*/}
    }

    const handleDeleteHabit = () =>
    {
        Alert.alert("Confirm", 'Are you sure to delete', [
      {
        text: 'Cancel',
        onPress: () => null,
        style: 'cancel',
      },
      {text: 'OK', onPress: updateAfterDelete},
    ])
    }

    const handlecompletedHabit = () =>
    {
        habits_.forEach((item, index) => 
        {
            if(selectedHabit === item.habit_name)
            {
                if(item['completed_habit'] == 'Yes')
                {
                    item['completed_habit'] = 'No'
                }
                else if(item['completed_habit'] == 'No')
                {
                    item['completed_habit'] = 'Yes'
                }
                
            }
        })

        saveHabit(habits_)
    }

const styles = StyleSheet.create({
    cointainer:
    {
        paddingTop: 10,
        paddingLeft: 20, 
        backgroundColor:isDark ? '#252525' : '#fff', 
        flex:1
    },
    listPressablebtn:
    {
        marginBottom:10,
        backgroundColor: isDark? 'rgb(202, 124, 56)' :'rgba(233, 136, 52, 0.9)',
        width:350,
        height:150,
        borderRadius:10,
        elevation:7
    },
    listPressablebtntxt:
    {
        marginLeft: 15,
        marginTop: 7,
        fontSize: 20,
        color: isDark? '#EAE7E7' :'#000'
        
    },
    sublistPressablebtntxt:
    {
        marginLeft: 15,
        marginTop: 7,
        fontSize: 17,
        paddingHorizontal:20,
    },
    list:
    {
        marginTop: 15,
        paddingTop: 0,
        paddingLeft:0,
        height:620,
        marginRight:15,
        borderWidth: 0,
        backgroundColor:isDark ? '#252525' : '#fff',
        borderRadius: 10,
    },
    modalView:
    {
        margin: 0,
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 0,
        shadowColor: '#000',
        shadowOffset: {
        width: 0,
        height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        height:230,
        maxHeight: '75%',
        width: '99%',
    },
    centeredView:
    {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor:'rgba(107, 107, 107, 0.4)'
    },
    Modalbtn:
    {
        marginLeft: 20,
        marginTop:10
    },
    ModalIcons:
    {
        marginRight: 20,
        color:'gray'
    }
})

  return (
    <>
    <View style={styles.cointainer}>        
        <View style={{flexDirection:'row'}}>
            <Pressable onPress={() => setOption("Daily")} style={
            {             
                backgroundColor: option == 'Daily'?'#DE813A': '#FFAC6D',   
                borderRadius: 25,
                paddingHorizontal: 10,
                paddingVertical: 3,
                flexDirection: 'row',
                marginRight: 10
            }
            }
            >
                <Text onPress={() => setOption("Daily")} style={
                    {
                        textAlign:'center',
                        color: option =='Daily'?'#fff':'#494949',
                        marginHorizontal: 1,
                        fontSize: 15
                    }
                }>Daily</Text>
            </Pressable>
            <Pressable onPress={() => setOption("Weekly")} style={
                {
                    backgroundColor: option == 'Weekly'?'#DE813A': '#FFAC6D',
                    borderRadius: 25,
                    paddingHorizontal: 10,
                    paddingVertical: 3,
                    flexDirection: 'row',
                    marginRight: 10
                }
            }>
                <Text onPress={() => setOption("Weekly")} style={
                    {
                        textAlign:'center',
                        color: option =='Weekly'?'#fff':'#494949',
                        marginHorizontal: 1,
                        fontSize: 15
                    }
                }>Weekly</Text>
            </Pressable>
            <Pressable onPress={() => setOption("All")} style={
                {
                    backgroundColor: option == 'All'?'#DE813A': '#FFAC6D',
                    borderRadius: 25,
                    paddingHorizontal: 10,
                    paddingVertical: 3,
                    flexDirection: 'row',
                    marginRight: 10
                }
            }>
                <Text onPress={() => setOption("All")} style={
                    {
                        textAlign:'center',
                        color: option =='All'?'#fff':'#494949',
                        marginHorizontal: 1,
                        fontSize: 15
                    }
                }>All</Text>
            </Pressable>
        </View>
        
        <View > 
            <ScrollView style={styles.list}>
                {option === 'All' && habits_.length > 0 ?
                <View>
                    {
                        habits_?.map((item, index) => ( 
                            (item?.repeat_habit === 'Weekly'? 
                                (item?.completed_habit === 'Yes' ?
                                    <Pressable onLongPress={() => handleLongPress(item?.habit_name)} style={styles.listPressablebtn } key={index} >
                                        <View style={{flexDirection:'row', justifyContent:'space-between', marginRight:15}}>
                                            <Text style={styles.listPressablebtntxt}>{item?.habit_name}</Text>
                                            <AntDesign style={{color:'green',marginTop:13}} name="checkcircle" size={18} color="black" />
                                        </View>
                                        <Text style={styles.sublistPressablebtntxt}>Repeat  :  <Text style={{fontSize:15}}> { item?.repeat_habit } </Text> </Text>
                                        <Text style={styles.sublistPressablebtntxt}>Remind  :  <Text style={{fontSize:15}}> { item?.remind_habit } </Text> </Text>
                                        <View style={{ flexDirection:'row', justifyContent:'center', marginTop:13, gap:30}}>
                                            <Text style={{fontSize:17}}>Completed for this week!</Text>
                                        </View>
                                    </Pressable>
                                    :
                                    <Pressable onLongPress={() => handleLongPress(item?.habit_name)} style={styles.listPressablebtn} key={index} >
                                        <View style={{flexDirection:'row', justifyContent:'space-between', marginRight:15}}>
                                            <Text style={styles.listPressablebtntxt}>{item?.habit_name}</Text>
                                        </View>
                                        <Text style={styles.sublistPressablebtntxt}>Repeat  :  <Text style={{fontSize:15}}> { item?.repeat_habit } </Text> </Text>
                                        <Text style={styles.sublistPressablebtntxt}>Remind  :  <Text style={{fontSize:15}}> { item?.remind_habit } </Text> </Text>
                                        <View style={{ flexDirection:'row', justifyContent:'center', marginTop:13, gap:30}}>
                                            {item?.remind_days?.map((day, idx) => (
                                                <Text key={idx} style={{ fontSize:17}}>{day}</Text>
                                            ))}
                                        </View>
                                    </Pressable>
                                )
                                :
                                (item?.completed_habit === 'Yes' ?
                                    <Pressable onLongPress={() => handleLongPress(item?.habit_name)} style={styles.listPressablebtn} key={index} >
                                        <View style={{flexDirection:'row', justifyContent:'space-between', marginRight:15}}>
                                            <Text style={styles.listPressablebtntxt}>{item?.habit_name}</Text>
                                            <AntDesign style={{color:'green',marginTop:13}} name="checkcircle" size={18} color="black" />
                                        </View>
                                        <Text style={styles.sublistPressablebtntxt}>Repeat  :  <Text style={{fontSize:15}}> { item?.repeat_habit } </Text> </Text>
                                        <Text style={styles.sublistPressablebtntxt}>Remind  :  <Text style={{fontSize:15}}> { item?.remind_habit } </Text> </Text>
                                    </Pressable>
                                    :
                                    <Pressable onLongPress={() => handleLongPress(item?.habit_name)} style={styles.listPressablebtn} key={index} >
                                        <View style={{flexDirection:'row', justifyContent:'space-between', marginRight:15}}>
                                            <Text style={styles.listPressablebtntxt}>{item?.habit_name}</Text>
                                        </View>
                                        <Text style={styles.sublistPressablebtntxt}>Repeat  :  <Text style={{fontSize:15}}> { item?.repeat_habit } </Text> </Text>
                                        <Text style={styles.sublistPressablebtntxt}>Remind  :  <Text style={{fontSize:15}}> { item?.remind_habit } </Text> </Text>
                                    </Pressable>
                                )
                            )
                        ))
                    }
                </View> :
                null }
                {option === 'Daily' && habits_.length > 0 ?
                <View>
                    {
                        habits_?.map((item, index) => (
                            (item?.repeat_habit === 'Daily'?
                                (item?.completed_habit === 'Yes'?
                                    <Pressable onLongPress={() => handleLongPress(item?.habit_name)} style={styles.listPressablebtn} key={index} >
                                        <View style={{flexDirection:'row', justifyContent:'space-between', marginRight:15}}>
                                            <Text style={styles.listPressablebtntxt}>{item?.habit_name}</Text>
                                            <AntDesign style={{color:'green',marginTop:13}} name="checkcircle" size={18} color="black" />
                                        </View>
                                        <Text style={styles.sublistPressablebtntxt}>Repeat  :  <Text style={{fontSize:15}}> { item?.repeat_habit } </Text> </Text>
                                        <Text style={styles.sublistPressablebtntxt}>Remind  :  <Text style={{fontSize:15}}> { item?.remind_habit } </Text> </Text>
                                    </Pressable>:
                                    <Pressable onLongPress={() => handleLongPress(item?.habit_name)} style={styles.listPressablebtn} key={index} >
                                        <View style={{flexDirection:'row', justifyContent:'space-between', marginRight:15}}>
                                            <Text style={styles.listPressablebtntxt}>{item?.habit_name}</Text>
                                        </View>
                                        <Text style={styles.sublistPressablebtntxt}>Repeat  :  <Text style={{fontSize:15}}> { item?.repeat_habit } </Text> </Text>
                                        <Text style={styles.sublistPressablebtntxt}>Remind  :  <Text style={{fontSize:15}}> { item?.remind_habit } </Text> </Text>
                                    </Pressable>
                                )
                                 : 
                            null
                            )
                        ))
                    }
                </View> :
                null }
                {option === 'Weekly' && habits_.length > 0 ?
                <View>
                    {
                        habits_?.map((item, index) => (                            
                            (item?.repeat_habit === 'Weekly'  || item?.remind_days === null ?
                                (item?.completed_habit === 'Yes'?
                                    <Pressable onLongPress={() => handleLongPress(item?.habit_name)} style={styles.listPressablebtn} key={index} >
                                        <View style={{flexDirection:'row', justifyContent:'space-between', marginRight:15}}>
                                            <Text style={styles.listPressablebtntxt}>{item?.habit_name}</Text>
                                            <AntDesign style={{color:'green',marginTop:13}} name="checkcircle" size={18} color="black" />
                                        </View>
                                        <Text style={styles.sublistPressablebtntxt}>Repeat  :  <Text style={{fontSize:15}}> { item?.repeat_habit } </Text> </Text>
                                        <Text style={styles.sublistPressablebtntxt}>Remind  :  <Text style={{fontSize:15}}> { item?.remind_habit } </Text> </Text>
                                        <View style={{ flexDirection:'row', justifyContent:'center', marginTop:13, gap:30}}>
                                            <Text style={{fontSize:17}}>Completed for this week!</Text>
                                        </View>
                                    </Pressable>:
                                    <Pressable onLongPress={() => handleLongPress(item?.habit_name)} style={styles.listPressablebtn} key={index} >
                                        <View style={{flexDirection:'row', justifyContent:'space-between', marginRight:15}}>
                                            <Text style={styles.listPressablebtntxt}>{item?.habit_name}</Text>
                                        </View>
                                        <Text style={styles.sublistPressablebtntxt}>Repeat  :  <Text style={{fontSize:15}}> { item?.repeat_habit } </Text> </Text>
                                        <Text style={styles.sublistPressablebtntxt}>Remind  :  <Text style={{fontSize:15}}> { item?.remind_habit } </Text> </Text>
                                        <View style={{ flexDirection:'row', justifyContent:'center', marginTop:13, gap:30}}>
                                            {item?.remind_days?.map((day, idx) => (
                                                <Text key={idx} style={{ fontSize:17}}>{day}</Text>
                                            ))}
                                        </View>
                                    </Pressable>
                                )
                                 : null
                            )
                        ))
                    }
                </View> :
                null }
            </ScrollView>
        </View>

        <Modal
        style={{maxHeight:'50%'}}
        animationType='slide'
        transparent={true}
        visible={ismodalvisible}
        onRequestClose={()=> {
            Alert.alert('Modal closed');
            setIsmodalvisible(!ismodalvisible)
        }}>
        <View style={styles.centeredView}>        
            <View style={styles.modalView}>
                <View style={{flexDirection:'row'}}>
                    <FontAwesome6 style={{margin:13}} name="arrow-left" size={25} color="black" onPress={()=> setIsmodalvisible(!ismodalvisible) } />
                    <FontAwesome6 style={{marginLeft:120}} name="minus" size={50} color="black" />
                </View>
                <Divider />
                <View style={styles.Modalbtn}>
                    <TouchableOpacity onPress={handlecompletedHabit} style={{flexDirection:'row', width:175}}>
                        <Foundation style={styles.ModalIcons} name="checkbox" size={30} color="black" />
                        <Text style={{marginTop:5, fontSize:17}}>Completed</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={handleDeleteHabit} style={{flexDirection:'row', marginTop: 20, width:175}}>
                        <MaterialIcons style={styles.ModalIcons} name="delete" size={24} color="black" />
                        <Text style={{marginTop:5, fontSize:17}}>Delete</Text>
                    </TouchableOpacity>
                </View>
                <Text> {selectedHabit} </Text>
                
            </View>
        </View>
        </Modal>


    </View>
    </>
  )
}