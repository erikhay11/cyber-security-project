// 1. Dark/Light Mode Փոխիչ
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
});

// 2. Թվերի Աճի Անիմացիա (Counters)
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
    counter.innerText = '0';
    const updateCounter = () => {
        const target = +counter.getAttribute('data-target');
        const c = +counter.innerText;
        const increment = target / 100;
        if (c < target) {
            counter.innerText = `${Math.ceil(c + increment)}`;
            setTimeout(updateCounter, 20);
        } else {
            counter.innerText = target;
        }
    };
    
    // Սկսել հաշվարկը, երբ էջը իջնում է մինչև այդ հատվածը
    window.addEventListener('scroll', function scrollTracker() {
        if (counter.getBoundingClientRect().top < window.innerHeight) {
            updateCounter();
            window.removeEventListener('scroll', scrollTracker);
        }
    });
});

// 3. Ձևաթղթի Վավերացում (Քո ուզած ԿԱՐՄԻՐ գույնով)
function submitProject() {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const validationText = document.getElementById('validation-text');

    if (name.value === "" || email.value === "") {
        // Եթե դաշտերը դատարկ են
        name.classList.add('error-field');
        email.classList.add('error-field');
        validationText.innerText = "🚨 Խնդրում ենք լրացնել բոլոր դաշտերը:";
        validationText.style.color = "red";
    } else {
        // Եթե ամեն ինչ ճիշտ է
        name.classList.remove('error-field');
        email.classList.remove('error-field');
        validationText.innerText = "✅ Հարցումը հաջողությամբ ուղարկվեց:";
        validationText.style.color = "#00ff88";
        
        // Մաքրել դաշտերը 3 վայրկյան հետո
        setTimeout(() => {
            name.value = "";
            email.value = "";
            validationText.innerText = "";
        }, 3000);
    }
}
// 1. Mouse Move Parallax (Հերոս հատվածի համար)
document.addEventListener("mousemove", (e) => {
    const heroContent = document.querySelector(".hero-content");
    let x = (window.innerWidth / 2 - e.pageX) / 30;
    let y = (window.innerHeight / 2 - e.pageY) / 30;
    heroContent.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});

// 2. Typing Effect (Վերնագրի համար)
const text = "ԱՊԱՀՈՎ ՄԻՋԱՎԱՅՐ 2.0";
let index = 0;
function typeEffect() {
    if (index < text.length) {
        document.querySelector(".glitch").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 100);
    }
}
// Մաքրիր HTML-ի միջի տեքստը և կանչիր այս ֆունկցիան
document.querySelector(".glitch").innerHTML = "";
typeEffect();

// 3. Hover Sound (Optional - եթե ցանկանաս)
const buttons = document.querySelectorAll("button");
buttons.forEach(btn => {
    btn.addEventListener("mouseenter", () => {
        console.log("Hovered over button!"); // Սա ցույց է տալիս, որ JS-ը աշխատում է
    });
});
function runDiagnostic() {
    const output = document.getElementById('terminalOutput');
    const btn = document.querySelector('.scan-btn');
    const messages = [
        "[INFO] Սկանավորվում են ցանցային շերտերը...",
        "[WARN] Հայտնաբերվել է չպաշտպանված պորտ: Փակվում է...",
        "[OK] Firewall-ը աշխատում է անխափան:",
        "[INFO] Տվյալների ամբողջականությունը ստուգված է:",
        "[SUCCESS] Համակարգը լիովին պաշտպանված է:"
    ];

    btn.disabled = true;
    btn.innerText = "Սկանավորվում է...";
    output.innerHTML = ""; // Մաքրել հինը

    messages.forEach((msg, i) => {
        setTimeout(() => {
            const line = document.createElement('p');
            line.innerText = `> ${msg}`;
            output.appendChild(line);
            output.scrollTop = output.scrollHeight;
            
            if (i === messages.length - 1) {
                btn.disabled = false;
                btn.innerText = "Կրկնել Սկանավորումը";
                btn.style.background = "#00ff88";
            }
        }, i * 1200);
    });
}