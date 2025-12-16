import { Alert } from "react-native";
import { useState, useEffect } from "react";
import { getAuth, updatePassword, updateProfile, deleteUser } from "firebase/auth";
import { updateUser } from "../features/userSlice";
import { doc, getDoc, getFirestore } from "firebase/firestore";
import { useDispatch } from "react-redux";
import AccountUpdates from "../components/AccountUpdates";

export default function AccountSettings({ navigation }) {
    const [userData, setUserData] = useState(null);
    const [newUsername, setNewUsername] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const auth = getAuth();
    const db = getFirestore();
    const user = auth.currentUser;
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchUserData = async () => {
            if (!user) return;

            try {
                const docRef = doc(db, "users", user.uid);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setUserData(docSnap.data());
                    setNewUsername(docSnap.data().displayName || "");
                }
            } catch (err) {
                console.error("Error fetching user:", err);
            }
        };

        fetchUserData();
    }, []);

    const handleUpdateUsername = async () => {
        try {
            await updateProfile(user, { displayName: newUsername });
            dispatch(updateUser({ uid: user.uid, updates: { displayName: newUsername } }));
            Alert.alert("Success", "Username updated");
            setUserData({ ...userData, displayName: newUsername });
            setNewUsername("")
        } catch (err) {
            console.error("Error updating username:", err)
            Alert.alert("Error", "Failed to update username");
        }
    }

    const handleChangePassword = async () => {
        try {
            await updatePassword(user, newPassword);
            Alert.alert("Success", "Password updated");
            setNewPassword("");
        } catch (err) {
            console.error("Error updating password:", err)
            Alert.alert("Error", "Failed to update password");
        }
    }

    const handleDeleteAccount = async () => {
        Alert.alert(
            "Delete Account",
            "Are you sure? This action cannot be undone",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            dispatch(deleteUser(user.uid));
                            await firebaseDeleteUser(user);
                            await signOut();
                            navigation.navigate("Entry");
                        } catch (err) {
                            console.error("Error deleting account", err);
                            Alert.alert("Error", "Failed to delete account");
                            navigation.navigate("Entry")
                        }
                    }
                }
            ]
        )
    }
    return (
        <AccountUpdates
            navigation={navigation}
            handleUpdateUsername={handleUpdateUsername}
            handleChangePassword={handleChangePassword}
            handleDeleteAccount={handleDeleteAccount}
            userData={userData}
            newUsername={newUsername}
            setNewUsername={setNewUsername}
            newPassword={newPassword}
            setNewPassword={setNewPassword}
            user={user}
        />
    );
}











