import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Alert } from 'react-native';


export default function FormScreen({ navigation }) {
    const [studentId, setStudentId] = useState('');
    const [fullName, setFullName] = useState('');
    const [course, setCourse] = useState('');
    const [yearLevel, setYearLevel] = useState('');


    const handleSubmit = () => {
        if (!studentId || !fullName || !course || !yearLevel) {
            Alert.alert('Error', 'Please fill in all fields.');
            return;
        }
        navigation.navigate('Confirmation', {
            studentData: { studentId, fullName, course, yearLevel },
        });
        setStudentId('');
        setFullName('');
        setCourse('');
        setYearLevel('');
    };


    return (
        <View style={styles.container}>
            <Text style={styles.header}>Student Registration</Text>


            <TextInput
                style={styles.input}
                placeholder="Student ID"
                value={studentId}
                onChangeText={setStudentId}
            />
            <TextInput
                style={styles.input}
                placeholder="Full Name"
                value={fullName}
                onChangeText={setFullName}
            />
            <TextInput
                style={styles.input}
                placeholder="Course"
                value={course}
                onChangeText={setCourse}
            />
            <TextInput
                style={styles.input}
                placeholder="Year Level"
                value={yearLevel}
                onChangeText={setYearLevel}
            />
            <View style={styles.button}>
                <Button title="Register" onPress={handleSubmit} color="#4CAF50" />
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 20,
    },
    header: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
        color: '#333',
    },
    input: {
        width: 250,
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginBottom: 12,
        borderRadius: 5,
        fontSize: 14,
        backgroundColor: '#fff',
    },
    button: {
        marginTop: 10,
        width: 250,
    },
});
