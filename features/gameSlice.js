import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { initializeApp, getApps } from 'firebase/app';
import { setDoc, doc, getFirestore, updateDoc, onSnapshot } from 'firebase/firestore';
import { firebaseConfig } from '../Secrets';

let app;
const apps = getApps();
if (apps.length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = apps[0];
}
const db = getFirestore(app);

let gameUnsubscribe;

export const subscribeToGameUpdates = ({ gameId, userId, mode }) => (dispatch) => {
  if (gameUnsubscribe) gameUnsubscribe();

  const ref = mode === "competition"
    ? doc(db, 'games', gameId, 'players', userId)
    : doc(db, 'games', gameId);

  gameUnsubscribe = onSnapshot(ref, (snapshot) => {
    if (!snapshot.exists()) return;

    const data = snapshot.data();
    dispatch(gameSlice.actions.gameUpdated({
      ...data,
      createdAt: data.createdAt?.toMillis?.() ?? null,
      finishedAt: data.finishedAt?.toMillis?.() ?? null,
    }));
  });
};

export const resetGame = createAsyncThunk(
  'game/resetGame',
  async ({ gameId, userId, mode, emptyGrid }) => {
    const ref = mode === "competition"
      ? doc(db, "games", gameId, "players", userId)
      : doc(db, "games", gameId);

    await setDoc(ref, { gridData: emptyGrid, completed: false }, { merge: true });
  }
);

export const updateCell = createAsyncThunk(
  "game/updateCell",
  async ({ gameId, userId, mode, row, col, letter }, { getState }) => {
    const { gridData } = getState().game;
    const updatedGrid = gridData.map(r => [...r]);
    updatedGrid[row][col] = letter;

    const gridObject = {};
    updatedGrid.forEach((r, rIndex) => {
      gridObject[rIndex] = {};
      r.forEach((cell, cIndex) => {
        gridObject[rIndex][cIndex] = cell;
      });
    });

    const ref = mode === "competition"
      ? doc(db, 'games', gameId, 'players', userId)
      : doc(db, 'games', gameId);

    await setDoc(ref, { gridData: gridObject }, { merge: true });
  }
);

export const gameComplete = createAsyncThunk(
  "game/complete",
  async ({ gameId, userId, elapsed, mode }) => {
    if (mode === "competition") {
      await setDoc(doc(db, "games", gameId, "players", userId), { completed: true, elapsed }, { merge: true });
    } else {
      await updateDoc(doc(db, "games", gameId), { completed: true, winner: userId ?? null });
    }
  }
);

// Slice
export const gameSlice = createSlice({
  name: 'game',
  initialState: {
    gridData: [],
    players: [],
    completed: false,
    winner: null,
    loading: true,
  },
  reducers: {
    initializeGrid(state, action) {
      state.gridData = action.payload;
      state.loading = false;
    },
    gameUpdated(state, action) {
      if (action.payload.gridData) {
        state.gridData = Object.keys(action.payload.gridData).map(r =>
          Object.keys(action.payload.gridData[r]).map(c => action.payload.gridData[r][c] ?? "")
        );
      }

      state.players = Array.isArray(action.payload.players) ? action.payload.players : [];
      state.completed = !!action.payload.completed;
      state.winner = action.payload.winner ?? null;
      state.loading = false;
    },
  },
});

export const { initializeGrid, gameUpdated } = gameSlice.actions;
export default gameSlice.reducer;
