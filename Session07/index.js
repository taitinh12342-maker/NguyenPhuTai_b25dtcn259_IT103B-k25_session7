// Tính tổng các phần tử trong các mảng sau
// const firstArray = [10, 43, 58, 34, 19, 40]
// let result_1 = 0
// for(let i = 0; i< firstArray.length; i++){
//     result_1 += firstArray[i]
// }
// const secondArray = [10, 43, 28, 44, 11, 20]
// let result_2 = 0
// for(let i = 0; i< secondArray.length; i++){
//     result_2 += secondArray[i]
// }
// const thirdArray = [140, 4243, 98, 34, 19, 420]
// let result_3 = 0
// for(let i = 0; i< thirdArray.length; i++){
//     result_3 += thirdArray[i]
// }
// console.log("result_1: ",result_1);
// console.log("result_2: ",result_2);
// console.log("result_3: ",result_3);

/// Các loại function trong javascript
/// 1. Function declaration
function getFullName(firstName, lastName = "Nam"){
    console.log(firstName + " " + lastName);
    return `${firstName} + ${lastName}`;
}

// Gọi hàm
const fullName =getFullName("Nguyễn Văn","Tâm");
console.log("fullname: ",fullName);
// 2. Function expression
const getEmail =  function(email){
    return email;
}
console.log("Email của tôi là: ",getEmail("nva@gmail.com"));

// 3. Arrow function
// const getFullAdress = (adressDetail, province, ward, country) => {
//     return `${adressDetail}, ${ward}, ${province}, ${country}`;
// }
// console.log("Địa chỉ: ",getFullAdress("123 đường Cầu Giấy","phường Dịch Vọng","TP Hà Nội","Việt Nam"));
// const sum = (firstNumber, secondNumber) =>{
// return firstNumber + secondNumber;
// }
// console.log("Sum: ",sum(10,20));
// Tính tổng các phần tử trong các mảng sau
const firstArray = [10, 43, 58, 34, 19, 40]
// Yêu cầu: Xây dựng hàm, có tham số là mảng cần tính, trả về tổng các phần tử
const calculateArraySum = (array) => {
    console.log("array cần tính",array);
    let result_4 = 0;
for(let i = 0; i< array.length; i++){
    result_4 += array[i]
}
return result_4;
}