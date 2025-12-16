
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { initializeApp, getApps } from 'firebase/app';
import { setDoc, doc, getFirestore, collection, onSnapshot, deleteDoc } from 'firebase/firestore';
import { firebaseConfig } from '../Secrets';


let app;
const apps = getApps();
if (apps.length == 0) {
    app = initializeApp(firebaseConfig);
} else {
    app = apps[0];
}
const db = getFirestore(app);


let snapshotUnsubscribe = undefined;
export const subscribeToUserUpdates = (dispatch) => {
    if (snapshotUnsubscribe) {
        snapshotUnsubscribe();
    }
    snapshotUnsubscribe = onSnapshot(collection(db, 'users'), usersSnapshot => {
        const updatedUsers = usersSnapshot.docs.map(uSnap => {
            console.log(uSnap.data());
            key: uSnap.id;
            return uSnap.data();
        });
        dispatch(loadUsers(updatedUsers));
    });
}

export const addUser = createAsyncThunk(
    'users/addUser',
    async (authUser) => {
        const userToAdd = {
            displayName: authUser.displayName,
            email: authUser.email,
        };
        try {
            await setDoc(doc(db, 'users', authUser.uid), userToAdd);
            userToAdd.key = authUser.uid;
            return userToAdd;
        } catch (e) {
            console.log('Error adding user', e)
            throw e;
        }
    }
)

export const updateUser = createAsyncThunk(
  "users/updateUser",
  async ({ uid, updates }) => {
    const userRef = doc(db, "users", uid);
    await setDoc(userRef, updates, { merge: true });
    return { uid, updates };
  }
);

export const deleteUser = createAsyncThunk(
  "users/deleteUser",
  async (key) => {
    const ref = doc(db, "users", key);
    await deleteDoc(ref);
    return key;
  }
);


export const loadUsers = createAsyncThunk(
    'users/loadUsers',
    async (users) => {
        return [...users];
    }
)

export const userSlice = createSlice({
    name: 'user',
    initialState: {
        users: [],
    },
    reducers: [],
    extraReducers: (builder) => {

        builder.addCase(loadUsers.fulfilled, (state, action) => {
            state.users = action.payload
        });
    }
})


export default userSlice.reducer