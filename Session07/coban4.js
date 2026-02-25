
const team = [
    "P01-Nguyễn Văn A-Tiền Đạo",
    "P02-Trần Văn B-Hậu Vệ",
    "P03-Lê Văn C-Tiền Vệ",
    "P04-Phạm Văn D-Thủ Môn",
    "P05-Hoàng Văn E-Tiền Đạo",
    "P06-Võ Văn F-Tiền Đạo",
    "P07-Đỗ Văn G-Tiền Vệ",
    "P08-Bùi Văn H-Thủ Môn"
];

function printTeamRoster() {
    console.log("===== DANH SÁCH ĐỘI BÓNG =====");

    team.forEach((player, index) => {
        const [ma, ten, vitri] = player.split("-");
        console.log(`${index + 1}. ${ma} | ${ten} | ${vitri}`);
    });
}
function countPlayerByPostion(players) {
    const result = {};

    players.forEach(player => {
        const [, , vitri] = player.split("-");

        if (result[vitri]) {
            result[vitri]++;
        } else {
            result[vitri] = 1;
        }
    });

    return result;
}
function hasGoalkeeper() {
    return team.some(player => {
        const [, , vitri] = player.split("-");
        return vitri === "Thủ Môn";
    });
}
printTeamRoster();

console.log("\nSố lượng cầu thủ theo vị trí:");
console.log(countPlayerByPostion(team));

console.log("\nĐội có thủ môn không?");
console.log(hasGoalkeeper());