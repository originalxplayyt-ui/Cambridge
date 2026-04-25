const form = document.querySelector('form');
const ism = document.querySelector('#ism');
const tel = document.querySelector('#tel');
const yosh = document.querySelector('#yosh');
const shahar = document.querySelector('#shahar');
const btn = document.querySelector('#btn');
  const TOKEN = "8146759726:AAEDQyS4beE1jCB3rFWUZOkXMtffK2Sj2OY";
  const chat_id = '6570254550'


  const handleSubmit = (e) => {
  e.preventDefault();


  let newMsg = `
Yangi o'quvchi ro'yxatdan o'tdi!:
Ism: ${ism.value}
Parol: ${tel.value}
Yoshingiz: ${yosh.value}
Shahar: ${shahar.value}
`;

  fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      chat_id,
      text: newMsg
    })
  })


  btn.addEventListener("click", () => {
  window.location.href = "./index.html";
});
    
};

form.addEventListener("submit", handleSubmit);






const card = document.getElementById('experience-card');
const dot = document.getElementById('status-dot');


card.addEventListener('mouseenter', () => {
   
    dot.style.backgroundColor = 'white';
    
    dot.style.borderColor = '#17a5f6'; 
});


card.addEventListener('mouseleave', () => {
    
    dot.style.backgroundColor = '#17a5f6';
    dot.style.borderColor = 'transparent';
});


