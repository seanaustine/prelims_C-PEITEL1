import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';


const ConfirmationScreen = ({ navigation, route }) => {
    const { studentData } = route.params || {};
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Registration Successful!</Text>
            <Text style={styles.message}>Your registration has been submitted.</Text>
            {studentData && (
                <View style={styles.dataBox}>
                    <Text style={styles.dataLabel}>Student ID: <Text style={styles.dataValue}>{studentData.studentId}</Text></Text>
                    <Text style={styles.dataLabel}>Full Name: <Text style={styles.dataValue}>{studentData.fullName}</Text></Text>
                    <Text style={styles.dataLabel}>Course: <Text style={styles.dataValue}>{studentData.course}</Text></Text>
                    <Text style={styles.dataLabel}>Year Level: <Text style={styles.dataValue}>{studentData.yearLevel}</Text></Text>
                </View>
            )}
            <Button
                title="Back to Form"
                onPress={() => navigation.navigate('Form')}
            />
        </View>
    );
};


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    message: {
        fontSize: 16,
        marginBottom: 24,
        textAlign: 'center',
    },
    dataBox: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 16,
        marginBottom: 24,
        width: 300,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 1,
    },
    dataLabel: {
        fontWeight: 'bold',
        marginBottom: 4,
        color: '#333',
    },
    dataValue: {
        fontWeight: 'normal',
        color: '#555',
    },
});


export default ConfirmationScreen;