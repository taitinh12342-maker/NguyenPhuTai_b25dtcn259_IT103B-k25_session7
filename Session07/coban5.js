
function getAllPositions() {
    let positions = [];

    for (let i = 0; i < players.length; i++) {
        let position = players[i].split("-")[2];

        if (!positions.includes(position)) {
            positions.push(position);
        }
    }

    return positions;
}
function findPlayersWithLongestName() {
    let longestName = "";

    for (let i = 0; i < players.length; i++) {
        let name = players[i].split("-")[1];

        if (name.length > longestName.length) {
            longestName = name;
        }
    }

    return longestName;
}
function countPlayersStartingWithLetter(letter) {
    let count = 0;
    letter = letter.toLowerCase();

    for (let i = 0; i < players.length; i++) {
        let name = players[i].split("-")[1];

        if (name.toLowerCase().startsWith(letter)) {
            count++;
        }
    }

    return count;
}