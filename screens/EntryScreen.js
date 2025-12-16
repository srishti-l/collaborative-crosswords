import { View, Text, Button, TouchableOpacity, Modal } from "react-native";
import { styles } from "../Styles";
import { useState } from "react";
import SignInModal from "../components/SignInModal";
import Header from "../components/Header";

function EntryScreen({ navigation }) {
    const [visible, setVisible] = useState(false);
    return (
        <View style={styles.container}>
            <View style={styles.headerContainer}>
                <Text style={styles.headerText}>Welcome</Text>
            </View>
            <View style={styles.bodyContainer}>
                <SignInModal />
                <TouchableOpacity style={styles.buttonContainer}>
                    <Button title='Sign Up' color='#fff' onPress={() => navigation.navigate('CreateAccount')} />
                </TouchableOpacity>
                <Button title="Continue as guest" onPress={() => {alert('You need an account to play'), navigation.navigate('CreateAccount')}} />
            </View>
        </View>
    )
}

export default EntryScreen;