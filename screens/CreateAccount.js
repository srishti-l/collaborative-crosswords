import { View, Text } from "react-native";
import { styles } from "../Styles";
import SignUpBox from "../components/SignUpBox";


function CreateAccountScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <View style={styles.createHeaderContainer}>
                <Text style={styles.headerText}>Let's get started</Text>
            </View>
            <SignUpBox navigation={navigation}/>
        </View>
    )
}

export default CreateAccountScreen; 