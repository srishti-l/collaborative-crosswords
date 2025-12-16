export const crosswords = [
  {
    id: "easy1",
    title: "Easy Animal Mix",
    mode: "collaborative",
    difficulty: "easy",
    size: "3x4",
    grid: {
      "0": { "0": null, "1": null, "2": null, "3": null },
      "1": { "0": null, "1": null, "2": null, "3": null },
      "2": { "0": null, "1": null, "2": null, "3": null },
    },
    players: [],
    clues: {
      across: [
        { number: 1, clue: "Pet that purrs", answer: "CATS", row: 0, col: 0 },
        { number: 2, clue: "Primates", answer: "APES", row: 1, col: 0 },
        { number: 3, clue: "Coffee seed", answer: "BEAN", row: 2, col: 0 }
      ],
      down: [
        { number: 4, clue: "NYC ride", answer: "CAB", row: 0, col: 0 },
        { number: 5, clue: "Primate", answer: "APE", row: 0, col: 1 },
        { number: 6, clue: "Herbal drink", answer: "TEA", row: 0, col: 2 },
        { number: 7, clue: "Government ID (abbr.)", answer: "SSN", row: 0, col: 3 }
      ]
    },
    gridSolution: {
      "0": { "0": "C", "1": "A", "2": "T", "3": "S" },
      "1": { "0": "A", "1": "P", "2": "E", "3": "S" },
      "2": { "0": "B", "1": "E", "2": "A", "3": "N" },
    }
  },

  {
    id: "medium1",
    title: "Just some random things",
    mode: "collaborative",
    difficulty: "medium",
    size: "3x4",
    grid: {
      "0": { "0": null, "1": null, "2": null, "3": null },
      "1": { "0": null, "1": null, "2": null, "3": null },
      "2": { "0": null, "1": null, "2": null, "3": null },
    },
    players: [],
    clues: {
      across: [
        { number: 1, clue: "Not good", answer: "EVIL", row: 0, col: 0 },
        { number: 2, clue: "Bad for your hair", answer: "LICE", row: 1, col: 0 },
        { number: 3, clue: "Not real", answer: "FAKE", row: 2, col: 0 }
      ],
      down: [
        { number: 4, clue: "Pointy ears", answer: "ELF", row: 0, col: 0 },
        { number: 5, clue: "By means of", answer: "VIA", row: 0, col: 1 },
        { number: 6, clue: "Slang for when someone cringes you out", answer: "ICK", row: 0, col: 2 },
        { number: 7, clue: "Harper ___ Collins ", answer: "LEE", row: 0, col: 3 }
      ]
    },
    gridSolution: {
      "0": { "0": "E", "1": "V", "2": "I", "3": "L" },
      "1": { "0": "L", "1": "I", "2": "C", "3": "E" },
      "2": { "0": "F", "1": "A", "2": "K", "3": "E" },
    }
  },

  {
    id: "hard1",
    title: "Preety tough one",
    mode: "collaborative",
    difficulty: "hard",
    size: "5x5",
    grid: {
      "0": { "0": null, "1": null, "2": null, "3": null, "4": null },
      "1": { "0": null, "1": null, "2": null, "3": null, "4": null },
      "2": { "0": null, "1": null, "2": null, "3": null, "4": null },
      "3": { "0": null, "1": null, "2": null, "3": null, "4": null },
      "4": { "0": null, "1": null, "2": null, "3": null, "4": null }
    },
    players: [],
    clues: {
      across: [
        { number: 1, clue: "White, wheat, sourdough, e.g., ", answer: "BREAD", row: 0, col: 0 },
        { number: 2, clue: "Essential organ", answer: "LIVER", row: 1, col: 0 },
        { number: 3, clue: "Silicone product so you don't drop your tech", answer: "EGRIP", row: 2, col: 0 },
        { number: 4, clue: "Oh darn!", answer: "SHOOT", row: 2, col: 0 },
        { number: 5, clue: "How you play a guitar", answer: "STRUM", row: 2, col: 0 }
      ],
      down: [
        { number: 6, clue: "Achoo! _____ you! Thank you!", answer: "BLESS", row: 0, col: 0 },
        { number: 7, clue: "Not left", answer: "RIGHT", row: 0, col: 1 },
        { number: 8, clue: "Stock ticker symbol for Evropi Holdings SA", answer: "EVROR", row: 0, col: 2 },
        { number: 9, clue: "The vowels", answer: "AEIOU", row: 0, col: 3 },
        { number: 10, clue: "", answer: "Digital-RF Processor Technology", row: 0, col: 3 }
      ]
    },
    gridSolution: {
      "0": { "0": "B", "1": "R", "2": "E", "3": "A", "4": "D" },
      "1": { "0": "L", "1": "I", "2": "V", "3": "E", "4": "R" },
      "2": { "0": "E", "1": "G", "2": "R", "3": "I", "4": "P" },
      "3": { "0": "S", "1": "H", "2": "O", "3": "O", "4": "T" },
      "4": { "0": "S", "1": "T", "2": "R", "3": "U", "4": "M" }
    }
  },
  // COMPETITION MODE

  {
    id: "easy2",
    title: "Animal Competition",
    mode: "competition",
    difficulty: "easy",
    size: "3x4",
    grid: {
      "0": { "0": null, "1": null, "2": null, "3": null },
      "1": { "0": null, "1": null, "2": null, "3": null },
      "2": { "0": null, "1": null, "2": null, "3": null },
    },
    players: [],
    clues: {
      across: [
        { number: 1, clue: "Flatbread pocket", answer: "PITA", row: 0, col: 0 },
        { number: 2, clue: "Chilled, as a drink", answer: "ICED", row: 1, col: 0 },
        { number: 3, clue: "Mexican hand-held food", answer: "TACO", row: 2, col: 0 }
      ],
      down: [
        { number: 4, clue: "Hole in the ground", answer: "PIT", row: 0, col: 0 },
        { number: 5, clue: "International agency (abbr.)", answer: "ICA", row: 0, col: 1 },
        { number: 6, clue: "Detective (slang)", answer: "TEC", row: 0, col: 2 },
        { number: 7, clue: "Fuss or trouble", answer: "ADO", row: 0, col: 3 }
      ]
    },
    gridSolution: {
      "0": { "0": "P", "1": "I", "2": "T", "3": "A" },
      "1": { "0": "I", "1": "C", "2": "E", "3": "D" },
      "2": { "0": "T", "1": "A", "2": "C", "3": "O" }
    }
  },

  {
    id: "medium2",
    title: "Not the trickiest",
    mode: "competition",
    difficulty: "medium",
    size: "3x4",
    grid: {
      "0": { "0": null, "1": null, "2": null, "3": null },
      "1": { "0": null, "1": null, "2": null, "3": null },
      "2": { "0": null, "1": null, "2": null, "3": null },
    },
    players: [],
    clues: {
      across: [
        { number: 1, clue: "Not good", answer: "EVIL", row: 0, col: 0 },
        { number: 2, clue: "Bad for your hair", answer: "LICE", row: 1, col: 0 },
        { number: 3, clue: "Not real", answer: "FAKE", row: 2, col: 0 }
      ],
      down: [
        { number: 4, clue: "Pointy ears", answer: "ELF", row: 0, col: 0 },
        { number: 5, clue: "By means of", answer: "VIA", row: 0, col: 1 },
        { number: 6, clue: "Slang for when someone cringes you out", answer: "ICK", row: 0, col: 2 },
        { number: 7, clue: "Harper ___ Collins ", answer: "LEE", row: 0, col: 3 }
      ]
    },
    gridSolution: {
      "0": { "0": "E", "1": "V", "2": "I", "3": "L" },
      "1": { "0": "L", "1": "I", "2": "C", "3": "E" },
      "2": { "0": "F", "1": "A", "2": "K", "3": "E" },
    }
  },

  {
    id: "hard2",
    title: "Pretty Tricky",
    mode: "competition",
    difficulty: "long",
    size: "5x5",
    grid: {
      "0": { "0": null, "1": null, "2": null, "3": null, "4": null },
      "1": { "0": null, "1": null, "2": null, "3": null, "4": null },
      "2": { "0": null, "1": null, "2": null, "3": null, "4": null },
      "3": { "0": null, "1": null, "2": null, "3": null, "4": null },
      "4": { "0": null, "1": null, "2": null, "3": null, "4": null }
    },
    players: [],
    clues: {
      across: [
        { number: 1, clue: "Latin: sower", answer: "SATOR", row: 0, col: 0 },
        { number: 2, clue: "Latin: name in the Sator Square", answer: "AREPO", row: 1, col: 0 },
        { number: 3, clue: "Latin: holds / keeps", answer: "TENET", row: 2, col: 0 },
        { number: 4, clue: "Latin: works (plural)", answer: "OPERA", row: 3, col: 0 },
        { number: 5, clue: "Latin: wheels (acc./nom. plural)", answer: "ROTAS", row: 4, col: 0 }
      ],
      down: [
        { number: 6, clue: "Latin: sower", answer: "SATOR", row: 0, col: 0 },
        { number: 7, clue: "Latin: name in the Sator Square", answer: "AREPO", row: 0, col: 1 },
        { number: 8, clue: "Latin: holds / keeps", answer: "TENET", row: 0, col: 2 },
        { number: 9, clue: "Latin: works (plural)", answer: "OPERA", row: 0, col: 3 },
        { number: 10, clue: "Latin: wheels (acc./nom. plural)", answer: "ROTAS", row: 0, col: 4 }
      ]
    },
    gridSolution: {
      "0": { "0": "S", "1": "A", "2": "T", "3": "O", "4": "R" },
      "1": { "0": "A", "1": "R", "2": "E", "3": "P", "4": "O" },
      "2": { "0": "T", "1": "E", "2": "N", "3": "E", "4": "T" },
      "3": { "0": "O", "1": "P", "2": "E", "3": "R", "4": "A" },
      "4": { "0": "R", "1": "O", "2": "T", "3": "A", "4": "S" }
    }
  },

]
