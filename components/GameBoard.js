import { View, Text } from "react-native"
import { MaterialIcons } from "@expo/vector-icons"

import Header from "./Header"
import CrosswordGrid from "./CrosswordGrid"
import StartGameModal from "./StartGameModal"
import styles from "../Styles"

function GameBoard({ 
    navigation,
    puzzle,
    players,
    gridData,
    handleLetterChange,
    selectedCell,
    setSelectedCell,
    pauseGameAlert,
    endGameAlert,
    currentGameId }) {
    return (
        <View style={styles.container}>
            <StartGameModal navigation={navigation} />
            <Header navigation={navigation} />
            <View style={styles.crosswordContainer}>
                <View style={{ flexDirection: 'row' }}>
                    <MaterialIcons name="group-add" size={30} onPress={() => navigation.navigate('Friends', { currentGameId })} />
                </View>
                <View style={{ flexDirection: 'row', marginLeft: 10 }}>
                    {players.map((playerId) => (
                        <View key={playerId} style={{ flexDirection: 'row', alignItems: 'flex-start', marginRight: 10 }}>
                            <MaterialIcons name="person" size={24} />
                        </View>
                    ))}
                </View>
            </View>
            <View style={styles.bodyContainer}>
                <CrosswordGrid
                    grid={gridData}
                    onLetterChange={(row, col, letter) => handleLetterChange(row, col, letter)}
                    selectedCell={selectedCell}
                    setSelectedCell={setSelectedCell}
                />
                <View style={{ flexDirection: 'row', width: '100%', justifyContent: 'space-between' }}>
                    <View style={{ flex: 1, marginLeft: '15%', marginTop: 10 }}>
                        <Text style={{ fontWeight: "bold" }}>Across</Text>
                        {puzzle.clues.across.map((c) => (
                            <Text key={c.number}>{c.number}. {c.clue}</Text>
                        ))}
                    </View>

                    <View style={{ flex: 1, marginRight: '10%', marginTop: 10 }}>
                        <Text style={{ fontWeight: "bold" }}>Down</Text>
                        {puzzle.clues.down.map((c) => (
                            <Text key={c.number}>{c.number}. {c.clue}</Text>
                        ))}
                    </View>
                </View>
                <View style={styles.exitOptions}>
                    <MaterialIcons name="pause" size={30} onPress={pauseGameAlert} />
                    <MaterialIcons name="stop" size={30} onPress={endGameAlert} />
                </View>

            </View>

        </View>

    )
}

export default GameBoard;