import { View, TextInput } from "react-native";

function CrosswordGrid({ grid, onLetterChange, selectedCell, setSelectedCell }) {

    if (!Array.isArray(grid) || grid.length === 0) {
        return null;
    }


    const handleChange = (row, col, letter) => {
        onLetterChange(row, col, letter.toUpperCase());

        const rowArray = grid[row];
        if (!Array.isArray(rowArray)) return;
        const nextCol = col + 1 < rowArray.length ? col + 1 : col;
        setSelectedCell({ row, col: nextCol });
    };
    return (
        <View>
            {grid.map((row, rowIndex) => (
                <View key={rowIndex} style={{ flexDirection: "row" }}>
                    {row.map((cell, colIndex) => (
                        <TextInput
                            key={`${rowIndex}-${colIndex}`}
                            style={{
                                width: 40,
                                height: 40,
                                borderWidth: 1,
                                textAlign: "center",
                                margin: 2,
                                fontSize: 20,
                                backgroundColor:
                                    selectedCell.row === rowIndex && selectedCell.col === colIndex
                                        ? "#ddd"
                                        : "#fff",
                            }}
                            maxLength={1}
                            value={typeof cell === "string" ? cell : ""}
                            autoCapitalize="characters"
                            onFocus={() => setSelectedCell({ row: rowIndex, col: colIndex })}
                            onChangeText={(text) => handleChange(rowIndex, colIndex, text)}
                        />
                    ))}
                </View>
            ))}
        </View>
    );
}

export default CrosswordGrid;