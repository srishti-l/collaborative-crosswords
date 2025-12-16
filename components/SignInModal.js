import { useState } from "react";
import styles from "../Styles";
import { View, TextInput, Button, Alert, TouchableOpacity, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from "@react-navigation/native";
import { signIn } from "../auth/authManager";

function SignInModal() {
    const navigation = useNavigation();
    const [visible, setVisible] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    return (
        <View style={styles.loginContainer}>
            <TouchableOpacity style={styles.buttonContainer}>
                <Button title="Login" color='#fff' onPress={() => setVisible(true)} />
            </TouchableOpacity>
            <Modal
                transparent
                visible={visible}
                animationType="slide"
                onRequestClose={() => setVisible(false)}
            >
                <TouchableOpacity
                    style={styles.overlay}
                    activeOpacity={1}
                    onPress={() => setVisible(false)}
                ></TouchableOpacity>
                 <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                    style={styles.bottomSheetContainer}
                >
    
                 <TouchableOpacity activeOpacity={1} style={styles.modalBox}>
                    <TextInput
                        style={styles.loginInputContainer}
                        placeholder='Email'
                        autoCapitalize="none"
                        spellCheck={false}
                        onChangeText={text => setEmail(text)}
                        value={email}
                    />
                    <TextInput
                        style={styles.loginInputContainer}
                        placeholder='Password'
                        autoCapitalize="none"
                        spellCheck={false}
                        onChangeText={text => setPassword(text)}
                        value={password}
                        secureTextEntry={true}
                    />
                    <TouchableOpacity style={styles.buttonContainer}>
                        <Button title="Sign In" color='white' onPress={async () => {
                            try {
                                await signIn(email, password);
                                navigation.navigate('Options');
                                setVisible(false);
                            } catch (error) {
                                const errMsg = 'Invalid username/email';
                                Alert.alert("Sign In Error", errMsg, [{ text: "OK" }])
                            }
                         }
                         } />
                    </TouchableOpacity>
                </TouchableOpacity>
                </KeyboardAvoidingView>
            </Modal>
        </View>
    )
}

export default SignInModal; 