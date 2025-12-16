import { View, Text, Button, TouchableOpacity } from "react-native";
import { styles } from "../Styles";
import Header from "../components/Header";

function CollaborateScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <Header navigation={navigation}/>
            <View style={styles.headerContainer}>
                <Text style={styles.headerText}>Let's Collab!</Text>
            </View>
            <View style={styles.bodyContainer}>
                <TouchableOpacity style={styles.buttonContainer}>
                    <Button title='Easy' color='white' onPress={() => {navigation.navigate('Game', {puzzleId: 'easy1'})}}/>
                </TouchableOpacity>
                <TouchableOpacity style={styles.buttonContainer}>
                    <Button title='Medium' color='white' onPress={() => navigation.navigate('Game', {puzzleId: 'medium1'})}/>
                </TouchableOpacity>
                <TouchableOpacity style={styles.buttonContainer}>
                    <Button title='Hard' color='white' onPress={() => navigation.navigate('Game', {puzzleId: 'hard1'})}/>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default CollaborateScreen; 