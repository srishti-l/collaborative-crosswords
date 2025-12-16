import { MaterialIcons } from "@expo/vector-icons";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { View } from "react-native"
import styles from "../Styles"

function Header({navigation}) {
    return (
            <View style={styles.mainHeader}>
                <MaterialIcons name="home" size={30} onPress={() => navigation.navigate('Options')}/>
                <FontAwesome5 name="user-friends" size={24} onPress={() => navigation.navigate('Friends')} />
                <MaterialIcons name="settings" size={30} onPress={() => navigation.navigate('AccountSettings')} />
            </View>
    )
    
}

export default Header;