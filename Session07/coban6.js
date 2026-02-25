
const team = [
    "P01-Nguyễn Văn A-Tiền Đạo",
    "P02-Trần B-Hậu Vệ",
    "P03-Lê Văn C-Tiền Vệ",
    "P04-Phạm D-Thủ Môn",
    "P05-Hoàng Văn E-Tiền Đạo",
    "P06-Võ F-Tiền Đạo",
    "P07-Đỗ Văn G-Tiền Vệ",
    "P08-Bùi H-Thủ Môn"
];
function getShortestPlayerName() {
    let shortestName = null;

    team.forEach(player => {
        const [, ten] = player.split("-");

        if (shortestName === null || ten.length < shortestName.length) {
            shortestName = ten;
        }
    });

    return shortestName;
}
function countPlayersWithPositionLengthGreaterThan(length) {
    let count = 0;

    team.forEach(player => {
        const [, , vitri] = player.split("-");

        if (vitri.length > length) {
            count++;
        }
    });

    return count;
}
console.log("Tên cầu thủ ngắn nhất:");
console.log(getShortestPlayerName());

console.log("\nSố cầu thủ có độ dài tên vị trí > 7:");
console.log(countPlayersWithPositionLengthGreaterThan(7));