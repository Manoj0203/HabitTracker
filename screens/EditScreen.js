import { StyleSheet, Text, View, Button, TextInput, Pressable } from 'react-native';
import React, { useState } from 'react';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import HomeScreen from './HomeScreen'

export default function EditScreen({ closeModal, selectedHabit }) {

    const [habit, setHabit] = useState(selectedHabit)

    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            <View style={{ flexDirection: 'row' }}>
                <FontAwesome6 style={{ margin: 15 }} name="arrow-left" size={22} color="black" onPress={closeModal} />
                <Text style={styles.Heading}>Edit</Text>
            </View>
            <Text style={styles.subHeading}> {selectedHabit} </Text>
            <View style={styles.habitview}>
                <TextInput onChangeText={(habit) => setHabit(habit)}
                    placeholder='Enter Habit'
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
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, justifyContent: 'space-evenly', marginLeft: 10, marginRight: 10 }}>

                    <SegmentedButtons
                        style={styles.group}
                        multiSelect
                        onValueChange={setValue}
                        value={value}
                        buttons={[{ style: styles.button, value: 'Su', label: 'Su', showSelectedCheck: true }, { style: styles.button, value: 'M', label: 'M', showSelectedCheck: true }, { style: styles.button, value: 'T', label: 'T', showSelectedCheck: true }, { style: styles.button, value: 'W', label: 'W', showSelectedCheck: true }, { style: styles.button, value: 'Th', label: 'Th', showSelectedCheck: true }, { style: styles.button, value: 'F', label: 'F', showSelectedCheck: true }, { style: styles.button, value: 'S', label: 'S', showSelectedCheck: true }]} />
                </View>
            )}

            <View style={{ justifyContent: 'space-between', flexDirection: 'row' }}>
                <Text style={styles.sideHeading}>Reminder</Text>
                <TouchableOpacity onPress={reminderfunc} style={{ margin: 17, }}>
                    <Text style={{ color: remind == 'Yes' ? 'dodgerblue' : '#FF2121', fontSize: 18, marginRight: 0 }}>{remind}</Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={() => addHabit(habit, repeat, remind, value)} style={styles.addbtnstyle}>
                {console.log(value)}
                <Text style={styles.btntextstyle}>Add Habit</Text>
            </TouchableOpacity>

            {/*<TouchableOpacity onPress={getHabit} style={styles.addbtnstyle}>
					<Text style={styles.btntextstyle}>Get Habit</Text>
			</TouchableOpacity>*/}

            <TouchableOpacity onPress={clearAll} style={styles.addbtnstyle}>
                <Text style={styles.btntextstyle}>Clear All Habit</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    Heading:
    {
        fontSize: 23,
        marginTop: 10
    },
    subHeading:
    {
        fontSize: 25,
        marginTop: 10,
        marginLeft: 18,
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
        backgroundColor: '#FFF9F4'
    },
});

//<Button title="Close" onPress={closeModal} />








