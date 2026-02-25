
let players = [];
const positions = ["Thủ môn", "Hậu vệ", "Tiền vệ", "Tiền đạo"];
function printTeamRoster() {
    console.log(`\n===== DANH SÁCH ĐỘI BÓNG (${players.length} cầu thủ) =====`);
    
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        let id = parts[0];
        let name = parts[1];
        let position = parts[2];

        console.log(`${i + 1}. Mã: ${id} | Tên: ${name} | Vị trí: ${position}`);
    }
}
function pushPlayer(id, name, position) {
    let playerString = `${id}-${name}-${position}`;
    players.push(playerString);
}
let n;

do {
    n = parseInt(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng? "));
} while (isNaN(n) || n <= 0);

for (let i = 0; i < n; i++) {

    console.log(`\nNhập cầu thủ ${i + 1}:`);
    let id;
    let isDuplicate;

    do {
        isDuplicate = false;
        id = prompt("Nhập mã cầu thủ: ");

        if (!id) {
            console.log("❌ Mã không được để trống!");
            isDuplicate = true;
        } else {
            for (let j = 0; j < players.length; j++) {
                if (players[j].split("-")[0] === id) {
                    console.log("❌ Mã cầu thủ đã tồn tại!");
                    isDuplicate = true;
                    break;
                }
            }
        }

    } while (isDuplicate);
    let name;
    do {
        name = prompt("Nhập tên cầu thủ: ");
        if (!name) {
            console.log("❌ Tên không được để trống!");
        }
    } while (!name);
    let posChoice;
    do {
        posChoice = parseInt(prompt("Vị trí (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo): "));
    } while (isNaN(posChoice) || posChoice < 1 || posChoice > 4);

    let position = positions[posChoice - 1];
    pushPlayer(id, name, position);
}
printTeamRoster();