import { View, Text, Button, TouchableOpacity } from "react-native";
import { styles } from "../Styles";
import Header from "../components/Header";

function CompeteScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <Header navigation={navigation}/>
            <View style={styles.headerContainer}>
                <Text style={styles.headerText}>Let's Compete!</Text>
            </View>
            <View style={styles.bodyContainer}>
                <TouchableOpacity style={styles.buttonContainer}>
                    <Button title='Short' color='white' onPress={() => {navigation.navigate('Game', {puzzleId: 'easy2'})}}/>
                </TouchableOpacity>
                <TouchableOpacity style={styles.buttonContainer}>
                    <Button title='Medium' color='white' onPress={() => {navigation.navigate('Game', {puzzleId: 'medium2'})}}/>
                </TouchableOpacity>
                <TouchableOpacity style={styles.buttonContainer}>
                    <Button title='Long' color='white' onPress={() => {navigation.navigate('Game', {puzzleId: 'hard2'})}}/>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default CompeteScreen; 