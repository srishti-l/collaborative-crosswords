import { View, Text, TextInput, Button } from "react-native";
import styles from "../Styles";
import Header from "./Header";
import { signOut } from "../auth/authManager";

function AccountUpdates ({navigation,
    handleUpdateUsername,
    handleChangePassword,
    handleDeleteAccount,
    userData,
    newUsername,
    setNewUsername,
    newPassword,
    setNewPassword,
    user}) {
    return (
        <View style={styles.container}>
            <Header navigation={navigation} />

            <View style={styles.accountInfoContainer}>
                <Text>Username:</Text>
                <Text style={styles.accountInfoText}>
                    {userData?.displayName || 'No Username Available'}
                </Text>


                <Text>Email:</Text>
                <Text style={styles.accountInfoText}>
                    {user?.email || 'No Email Available'}
                </Text>

                <View style={styles.accountUpdates}>
                    <Text style={styles.headerText}>Update Information</Text>
                    <Text style={styles.modalText}>New Username:</Text>
                    <TextInput
                        style={styles.textInput}
                        value={newUsername}
                        onChangeText={setNewUsername}
                        placeholder="Enter new username"
                    />
                    <Button
                        title="Update Username"
                        onPress={handleUpdateUsername}
                    />
                    <Text style={styles.modalText}>New Password:</Text>
                    <TextInput
                        style={styles.textInput}
                        value={newPassword}
                        onChangeText={setNewPassword}
                        placeholder="Enter new password"
                        secureTextEntry
                    />

                    <Button
                        title="Change Password"
                        onPress={handleChangePassword}
                    />

                </View>

                <Button
                    title="Log Out"
                    color="red"
                    onPress={async () => {
                        await signOut();
                        navigation.navigate("Entry");
                    }}
                />

                <Button
                    title="Delete Account"
                    color="darkred"
                    onPress={handleDeleteAccount}
                />
            </View>
        </View>
    );
}

export default AccountUpdates; 