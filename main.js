// 1.
const TOKEN = "8762269610:AAHRKY4uW7ob700sCZpweVRzY3E6K5wAxQQ";
const CHAT_ID = "6570254550";

// 2. 
const paymentForm = document.getElementById('paymentForm');
const phoneInput = document.getElementById('phone');
const amountInput = document.getElementById('amount');

// 3. 
const handleSubmit = (e) => {
    e.preventDefault(); 

    const phone = phoneInput.value;
    const amount = amountInput.value;

    const newMsg = `
To'lov amalga oshirildi!:
Telefon: ${phone}
Miqdori: ${amount} so'm
    `;

  
    fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: newMsg
        })
    })
    .then(res => {
        if (res.ok) {
            alert("To'lov qabul qilindi!");
            window.location.href = "./index.html"; 
        } else {
            alert("Xato yuz berdi!");
        }
    })
    .catch(err => {
        console.error("Xatolik:", err);
    });
};

// 4. Hodisani tinglash
paymentForm.addEventListener("submit", handleSubmit);