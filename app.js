const container = document.getElementById('faq-container');

const faqs = [
    "Gibrid ta'lim tizimi nima degani?",
    "Ingliz tili kurslariga necha yoshdan ariza topshirish mumkin?",
    "O'quvchilarni kerakli adabiyotlar bilan ta'minlaysizmi yoki alohida sotib olish kerakmi?",
    "Ingliz tilini o'qitishning qanday metod va tizimlaridan foydalanasiz?",
    "Bepul xizmatlardan qanday foydalanish mumkin?",
    "Kursni tanlashdan avval ingliz tilini bilish darajasini qanday aniqlash mumkin?",
    "Ingliz tilini noldan o'rganish uchun qancha vaqt talab qilinadi?",
    "Cashback nima va uni qanday olish mumkin?"
];


faqs.forEach((question, index) => {
    const faqHtml = `
                        <div class="faq-item border-b border-gray-200 last:border-0">
                            <button onclick="toggleFaq(${index})" class="w-full flex justify-between items-center py-5 text-left focus:outline-none group">
                                <span class="text-[#000845] font-semibold text-lg pr-4">${question}</span>
                                <div id="icon-${index}" class="flex-shrink-0 w-8 h-8 bg-[#28A9E2] rounded-full flex items-center justify-center text-white transition-transform duration-300">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path id="path-${index}" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                    </svg>
                                </div>
                            </button>
                            <div id="answer-${index}" class="max-height-0 overflow-hidden transition-all duration-300 ease-in-out" style="max-height: 0px;">
                                <p class="text-gray-600 pb-5">
                                    Mazkur ta'lim tizimining asosini har bir daraja va o'quv kursi uchun alohida onlayn platformadan foydalanish tashkil etadi. Gibrid ta'lim tizimining batafsil ta'rifi Instagramdagi sahifamizda e'lon qilingan. Shuningdek, zarur hollarda markazimiz konsultantlari yordamidan foydalanishingiz mumkin.
                                </p>
                            </div>
                        </div>
                    `;
    container.innerHTML += faqHtml;
});

function toggleFaq(index) {
    const answer = document.getElementById(`answer-${index}`);
    const path = document.getElementById(`path-${index}`);
    const iconContainer = document.getElementById(`icon-${index}`);

    if (answer.style.maxHeight === "0px") {
        answer.style.maxHeight = answer.scrollHeight + "px";
        path.setAttribute("d", "M18 12H6"); // minus 
        iconContainer.style.transform = "rotate(180deg)";
    } else {
        answer.style.maxHeight = "0px";
        path.setAttribute("d", "M12 6v6m0 0v6m0-6h6m-6 0H6"); // plyus
        iconContainer.style.transform = "rotate(0deg)";
    }
}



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







const body = document.querySelector('body');
const navbar = document.querySelector('#navbar');
const darkMode = document.querySelector('#darkMode');
const moon = document.querySelector('#moon');
const sun = document.querySelector('#sun');



const mode = () => {
  

    moon.classList.toggle('hidden');
    sun.classList.toggle('hidden');
}

darkMode.addEventListener('click', mode);

  function toggleDropdown() {
    const list = document.getElementById('dropdown-list');
    list.classList.toggle('hidden');
  }

  function changeLang(lang, code) {
    document.getElementById('selected-text').innerText = lang;
    document.getElementById('selected-flag').src = `https://flagcdn.com/w40/${code}.png`;
    
  
    document.getElementById('dropdown-list').classList.add('hidden');
  }


  window.addEventListener('click', function(e) {
    if (!document.getElementById('lang-menu').contains(e.target)) {
      document.getElementById('dropdown-list').classList.add('hidden');
    }
  });



window.onload = function() {
            let count = 0;
            const target = 100; // Qaysi songacha sanashi kerak
            const counterElement = document.getElementById('counter');

            const updateCount = () => {
                // Tezlik: 20ms ichida sanash
                if (count < target) {
                    count++;
                    counterElement.innerText = count;
                    setTimeout(updateCount, 2); 
                } else {
                    counterElement.innerText = target;
                }
            };

            updateCount();
        };


        