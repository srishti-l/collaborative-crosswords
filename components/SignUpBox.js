import { Text, View, Button, TouchableOpacity, TextInput, KeyboardAvoidingView, ScrollView, Platform } from "react-native";
import { useState } from "react";
import styles from "../Styles";
import { signUp } from "../auth/authManager";

function SignUpBox({ navigation }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');
    const [focused, setFocused] = useState(false);
    
    const handleFocus = () => setFocused(true);
    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <ScrollView
                contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.bodyContainer}>
                    <TextInput
                        style={[styles.createAccountInputContainer, {backgroundColor: focused ? 'gray': 'lightgray'}]}
                        placeholder='Email'
                        autoCapitalize="none"
                        spellCheck={false}
                        onFocus={handleFocus}
                        onChangeText={text => {setEmail(text) }}
                        value={email}
                    />
                    <TextInput
                        style={[styles.createAccountInputContainer,  {backgroundColor: focused ? 'gray': 'lightgray'}]}
                        placeholder='Username'
                        autoCapitalize="none"
                        spellCheck={false}
                        onChangeText={text => setUsername(text)}
                        value={username}
                    />
                    <TextInput
                        style={[styles.createAccountInputContainer,  {backgroundColor: focused ? 'gray': 'lightgray'}]}
                        placeholder='Password'
                        autoCapitalize="none"
                        spellCheck={false}
                        onChangeText={text => setPassword(text)}
                        value={password}
                        secureTextEntry={true}
                    />

                    <TouchableOpacity style={styles.buttonContainer}>
                        <Button
                            title='Create Account'
                            color='white'
                            onPress={async () => {
                                try {
                                    await signUp(email, password, username);
                                    navigation.navigate('Options');
                                } catch (error) {
                                    console.log(error.code, error.message);
                                    Alert.alert("Sign Up Error", `${error.code}: ${error.message}`);
                                }
                            }}
                        />
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

export default SignUpBox;

