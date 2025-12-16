import { View, Text, Button, TouchableOpacity } from "react-native";
import { styles } from "../Styles";
import Header from "../components/Header";

function OptionScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <Header navigation={navigation}/>
            <View style={styles.headerContainer}>
                <Text style={styles.headerText}>Welcome In!</Text>
            </View>
            <View style={styles.bodyContainer}>
                <TouchableOpacity style={styles.buttonContainer}>
                    <Button title='Collaborate' color='white' onPress={() => navigation.navigate('Collaborate')} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.buttonContainer}>
                    <Button title='Compete' color='white' onPress={() => navigation.navigate('Compete')} />
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default OptionScreen; 