let myWallet = 2000;
const productPrice = 2100;
let quantity = 0;


const button = document.getElementById("buyBtn");
const result = document.getElementById("result");
const qtyText = document.getElementById("qtyText");
document.getElementById("displayWallet").textContent = myWallet;
document.getElementById("displayPrice").textContent = productPrice;
 

//add
document.getElementById("plusBtn").addEventListener("click", () => {
  quantity++;
 // qtyText.textContent = quantity;
   updateUI();
});

//dec
document.getElementById("minusBtn").addEventListener("click", () => {
  if (quantity > 0) {
    quantity--;
   // qtyText.textContent = quantity;
     updateUI();
  }
});



function updateUI() {
    let total = productPrice * quantity;
    const discountText = document.getElementById("discountText");

    // ดักเช็คเงื่อนไข: ถ้ามากกว่า 3 ชิ้น ลด 10%
    if (quantity > 3) {
        const discount = total * 0.1; // ลด 10%
        total = total - discount;    
        discountText.textContent = ` ลดพิเศษ 10% (ประหยัดไป ${discount} บาท)`;
    } else {
        discountText.textContent = ""; 
    }

    document.getElementById("displayTotal").textContent = total; 
    qtyText.textContent = quantity;
}





button.addEventListener("click", function () {
  const totalPrice = productPrice * quantity;
  // ดักเช็ค ให้กดกลับมาเป็นข้อความว่างได้
  if (result.textContent !== "") {
    result.textContent = "";
    return;

  } else if (totalPrice >= myWallet) {
    result.textContent = `เงินไม่พอไปขอแม่ก่อน เงินไม่เพียงพอ `
    result.style.color = `red`

  } else if (myWallet >= productPrice) {
    result.textContent = `ดำเนินการซื้อเรียบร้อย!!  `
    result.style.color = `green`
    
  }


});



