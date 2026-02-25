
let playerIds = ["P001", "P002", "P003"];
let playerNames = ["Nguyễn Văn A", "Trần Văn B", "Lê Văn C"];
let playerJerseyNumbers = [10, 7, 1]; 
function printTeamRoster() {
    console.log("\n===== DANH SÁCH ĐỘI BÓNG =====");
    for (let i = 0; i < playerIds.length; i++) {
        console.log(`${i + 1}. ${playerIds[i]} - ${playerNames[i]} - Số áo: ${playerJerseyNumbers[i]}`);
    }
}
function updatePlayerNameAndJersey(playerId, newName, newJerseyNumber) {
    let index = playerIds.indexOf(playerId);

    if (index === -1) {
        return false;
    }

    playerNames[index] = newName;
    playerJerseyNumbers[index] = newJerseyNumber;
    return true;
}
printTeamRoster();
let inputId = prompt("Nhập mã cầu thủ muốn cập nhật (ví dụ: P001): ");

if (playerIds.includes(inputId)) {

    let newName = prompt("Nhập tên mới cho cầu thủ: ");

    let newJersey;
    do {
        newJersey = parseInt(prompt("Nhập số áo mới (1–99): "));
    } while (isNaN(newJersey) || newJersey < 1 || newJersey > 99);

    let result = updatePlayerNameAndJersey(inputId, newName, newJersey);

    if (result) {
        console.log("\nCập nhật thành công!");
        printTeamRoster();
    }

} else {
    console.log("Không tìm thấy cầu thủ với mã này!");
}