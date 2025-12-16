import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { subscribeToGameUpdates, updateCell, initializeGrid, resetGame, gameComplete } from "../features/gameSlice";
import { Alert } from 'react-native';
import GameBoard from "../components/GameBoard";
import { crosswords } from "../data/crosswords";

function GameScreen({ route, navigation }) {
  const dispatch = useDispatch();
  const { gridData, players, completed } = useSelector(state => state.game);

  const userId = route.params?.userId ?? "anonymous";
  const puzzle = crosswords.find(p => p.id === route.params.puzzleId);

  if (!puzzle) {
    Alert.alert("Error", "Puzzle not found.");
    navigation.goBack();
    return null;
  }

  const [selectedCell, setSelectedCell] = useState({ row: 0, col: 0 });
  const startTimeRef = useRef(null);
  const hasShownAlert = useRef(false);

  const pauseGameAlert = () =>
    Alert.alert("Pause Game", "Your progress will be stored!", [
      { text: "Cancel", style: "cancel" },
      { text: "Pause Game", onPress: () => navigation.navigate("Options") },
    ]);

  const endGameAlert = () =>
    Alert.alert("End Game", "Ending the game will lose all progress, are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "End Game",
        onPress: async () => {
          const emptyGridObject = {};
          Object.keys(puzzle.grid).forEach(r => {
            emptyGridObject[r] = {};
            Object.keys(puzzle.grid[r]).forEach(c => emptyGridObject[r][c] = "");
          });
          dispatch(resetGame({ gameId: puzzle.id, userId, mode: puzzle.mode, emptyGrid: emptyGridObject }));
          navigation.navigate("Options");
        },
      },
    ]);

  const isGridSolved = (gridData, gridSolution) => {
    if (!gridData) return false;
    for (const r in gridSolution) {
      for (const c in gridSolution[r]) {
        if (gridData[r]?.[c] !== gridSolution[r][c]) return false;
      }
    }
    return true;
  };

  useEffect(() => {
    const emptyGrid = Object.keys(puzzle.grid).map(r =>
      Object.keys(puzzle.grid[r]).map(() => "")
    );

    dispatch(initializeGrid(emptyGrid));

    if (puzzle.mode === "collaborative") {
      dispatch(resetGame({ gameId: puzzle.id, emptyGrid }));
    }

    dispatch(subscribeToGameUpdates({ gameId: puzzle.id, userId, mode: puzzle.mode }));
  }, [puzzle.id]);

  useEffect(() => {
    if (!gridData || completed) return;
    const solved = isGridSolved(gridData, puzzle.gridSolution);
    if (solved && !hasShownAlert.current) {
      hasShownAlert.current = true;
      const elapsed = startTimeRef.current ? Date.now() - startTimeRef.current : null;
      Alert.alert("Puzzle Complete! Congratulations");
      navigation.navigate("Options");
      dispatch(gameComplete({ gameId: puzzle.id, userId, elapsed, mode: puzzle.mode }));
    }
  }, [gridData]);

  const handleLetterChange = (row, col, letter) => {
    if (!startTimeRef.current) startTimeRef.current = Date.now();

    dispatch(updateCell({ gameId: puzzle.id, userId, mode: puzzle.mode, row, col, letter }));
  };

  return (
    <GameBoard
      navigation={navigation}
      puzzle={puzzle}
      players={players}
      gridData={gridData}
      handleLetterChange={handleLetterChange}
      selectedCell={selectedCell}
      setSelectedCell={setSelectedCell}
      pauseGameAlert={pauseGameAlert}
      endGameAlert={endGameAlert}
      currentGameId={puzzle.id}
    />
  );
}

export default GameScreen;




