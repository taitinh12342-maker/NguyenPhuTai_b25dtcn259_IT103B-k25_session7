
let playerId = [];
let playerPosition = [];
const positions = ["Thủ môn", "Hậu vệ", "Tiền vệ", "Tiền đạo"];
let n;
do {
    n = parseInt(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng? "));
} while (isNaN(n) || n <= 0);

for (let i = 0; i < n; i++) {
    console.log(`Nhập cầu thủ ${i + 1}:`);

    let id;
    let isDuplicate;
    do {
        isDuplicate = false;
        id = prompt("Mã cầu thủ: ");

        if (playerId.includes(id)) {
            console.log(" Mã cầu thủ đã tồn tại! Vui lòng nhập lại.");
            isDuplicate = true;
        }

    } while (isDuplicate || !id);

    playerId.push(id);

    let posChoice;
    do {
        posChoice = parseInt(prompt("Vị trí (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo): "));
    } while (isNaN(posChoice) || posChoice < 1 || posChoice > 4);

    playerPosition.push(positions[posChoice - 1]);
}

function printTeamRoster() {
    console.log(`\nĐội bóng hiện tại (${playerId.length} cầu thủ):`);
    for (let i = 0; i < playerId.length; i++) {
        console.log(`${i + 1}. ${playerId[i]} - ${playerPosition[i]}`);
    }
}

function findPlayersByPosition(position) {
    let result = [];
    for (let i = 0; i < playerPosition.length; i++) {
        if (playerPosition[i] === position) {
            result.push(i);
        }
    }
    return result;
}

printTeamRoster();

let countChoice;
do {
    countChoice = parseInt(prompt("Nhập vị trí cầu thủ muốn đếm số lượng (1: Thủ môn , 2: Hậu vệ ,3: Tiền vệ, 4: Tiền đạo): "));
} while (isNaN(countChoice) || countChoice < 1 || countChoice > 4);

let selectedPosition = positions[countChoice - 1];

let foundIndexes = findPlayersByPosition(selectedPosition);

console.log(`\nSố cầu thủ ở vị trí ${selectedPosition}: ${foundIndexes.length}`);