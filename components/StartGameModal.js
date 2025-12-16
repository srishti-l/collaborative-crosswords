import { useState } from "react";
import styles from "../Styles";
import { View, Text,  Button,  Modal } from 'react-native';
import { useNavigation } from "@react-navigation/native";

function StartGameModal() {
    const navigation = useNavigation();
    const [visible, setVisible] = useState(true);

    return (
        <View>
            <Modal
                transparent
                visible={visible}
                animationType="none"
                onRequestClose={() => setVisible(false)}
            >
                <View style={styles.startGameOverlay}>
                    <View style={styles.startGameModalBox}>
                        <Text style={styles.modalText}>Let's Play</Text>
                        <View style={{ flexDirection: 'row' }}>
                            <View style={styles.buttonContainer}>
                                <Button title="Start Game" color="white" onPress={() => setVisible(false)} />
                            </View>
                            <View style={styles.buttonContainer}>
                                <Button color="white" title="Cancel" onPress={() => {
                                    navigation.navigate('Options')
                                    setVisible(false)
                                }
                                }
                                />
                            </View>
                        </View>

                    </View>
                </View>
            </Modal>
        </View>
    )
}

export default StartGameModal; 