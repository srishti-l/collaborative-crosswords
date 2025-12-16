import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "../Styles";
import Header from "../components/Header";
import { doc, setDoc, arrayUnion, collection, getDocs, getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { useEffect, useState } from "react";
import { MaterialIcons } from "@expo/vector-icons";

export default function FriendsScreen({ navigation, route }) {
    const [friends, setFriends] = useState([]);
    const auth = getAuth();
    const db = getFirestore();

    const currentGameId = route.params?.currentGameId; 

    useEffect(() => {
        const fetchFriends = async () => {
            const snapshot = await getDocs(collection(db, "users"));
            const filtered = snapshot.docs
                .filter(doc => doc.id !== auth.currentUser.uid)
                .map(doc => ({ id: doc.id, ...doc.data() }));
            setFriends(filtered);
        };
        fetchFriends();
    }, []);

    const addFriendToGame = async (friend) => {
        try {
            const gameRef = doc(db, "games", currentGameId);
            await setDoc(
                gameRef,
                { players: arrayUnion(friend.id) },
                { merge: true } 
            );
            console.log(`${friend.displayName} added to game!`);
        } catch (error) {
            console.error("Failed to add friend:", error);
        }
    };

    return (
        <View style={styles.container}>
            <Header navigation={navigation} />
            <View style={styles.friendsBodyContainer}>
                <Text style={styles.headerText}>Your Friends</Text>
                {friends.map(friend => (
                    <View
                        key={friend.id}
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            marginVertical: 5,
                            paddingHorizontal: 20,
                            width: '100%',
                        }}
                    >
                        <Text style={styles.friendsListText}>{friend.displayName}</Text>
                        <TouchableOpacity onPress={ async () => { await addFriendToGame(friend), navigation.navigate('Game', {puzzleId: currentGameId})}}>
                            <MaterialIcons name="add-circle" size={30} color="#000" />
                        </TouchableOpacity>
                    </View>
                ))}
            </View>
        </View>
    );
}
