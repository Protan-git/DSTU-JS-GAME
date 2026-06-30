const questions = [
    {
        question: "Столица Франции?",
        answer: "Париж"
    },
    {
        question: "Столица России?",
        answer: "Москва"
    }, {
        question: "Самый большой материк?",
        answer: "Евразия"
    }, {
        question: "Кто написал произведение 'Евгений Онегин'?",
        answer: "Пушкин"
    }, {
        question: "Аншлюс какой страны произошёл в 1939 году?",
        answer: "Австрия"
    }, {
        question: "Лучший герой доты?",
        answer: "Инвокер"
    }, {
        question: "Как в кс называют гранату?",
        answer: "Хае"
    }, {
        question: "Главный герой игры Inscryption?",
        answer: "Люк"
    }, {
        question: "Кто говорил 'Люк, я твой отец?'",
        answer: "ДартВейдер"
    }
];
let timerId;
let time_waste = 0;
let currentPlayerName = "Игрок";
let current_q
let words = 0;
let score = 0;
let used_questions = []
const buttons = ['а', 'б', 'в', 'г', 'д', 'е', 'ж', 'з', 'и', 'й', 'к', 'л', 'м', 'н', 'о', 'п', 'р', 'с', 'т', 'у', 'ф', 'х', 'ц', 'ч', 'ш', 'щ', 'ь', 'ы', 'э', 'ю', 'я'];
let game_start = false;
let input = document.getElementById('namemodal');
let players = [];
const saved = localStorage.getItem('FOM')
if (saved) {
    players = JSON.parse(saved)
}


input.addEventListener('keydown', function (event) {
    if (event.key === 'Enter' && input == document.getElementById('namemodal')) {
        if (nameinput.value.length == 0) {
            alert('Вам необходимо ввести хотя бы 1 символ, чтобы начать игру!');
        }
        else {
            currentPlayerName = nameinput.value;
            nameinput.value = '';
            namemodal.style.display = 'none';
            input = 'none';
        }
    }
});


function create_buttons() {
    const keyboard = document.getElementById('keyboard');
    keyboard.innerHTML = '';

    buttons.forEach(char => {
        const btn = document.createElement('button');
        btn.innerHTML = char.toUpperCase();
        btn.className = 'key-button';
        btn.id = 'btn-' + char;
        
        btn.onclick = () => handleInput(char);
        keyboard.appendChild(btn);
    });
}

function handleInput(char) {
    if (current_buttons.includes(char)) {
        current_buttons.splice(current_buttons.indexOf(char), 1);
        
        const btn = document.getElementById('btn-' + char);
        if (btn) {
            btn.disabled = true;
            btn.style.opacity = '0';
            btn.style.pointerEvents = 'none'; 
        }
        scores(char);
    }
}


function create_question() {
    answer = document.getElementById('answer');
    question = document.getElementById('question');
    let rnd = Math.floor(Math.random() * questions.length);
    current_q = questions[rnd]
    question.innerHTML = current_q.question;
    answer.innerHTML = '_ '.repeat((current_q.answer).length);
    used_questions.push(questions.splice(rnd, 1))
}

function startgame() {
    clearInterval(timerId);
    time_waste = 0;
    score = 0;
    words = 0;
    
    document.getElementById('timer').innerHTML = 'time:0';
    
    used_questions = [];
    current_buttons = [...buttons];
    
    create_question();
    create_buttons();
    
    timerId = setInterval(() => {
        time_waste++;
        document.getElementById('timer').innerHTML = 'time:' + time_waste;
    }, 1000);
}

function scores(char) {
    const correctWord = current_q.answer.toLowerCase();
    let displayArray = answer.innerHTML.split(' ');

    if (correctWord.includes(char)) {
        for (let i = 0; i < correctWord.length; i++) {
            if (correctWord[i] === char) {
                displayArray[i] = char.toUpperCase();
            }
        }
        score += 20;
        answer.innerHTML = displayArray.join(' ');
    }

    if (!answer.innerHTML.includes('_')) {
        words++;
        setTimeout(() => {
            if (questions.length > 0) {
                create_question();
                current_buttons = [...buttons];
                create_buttons();
            } else {
                endgame();
            }
        }, 500);
    }
}

function endgame() {
    clearInterval(timerId);
    
    if (time_waste > 0 || words > 0) {
        saveResult();
        alert(`Игра окончена! Ваши очки: ${score}. Угадано слов: ${words}`);
        toggleLeaderboard(true);
    }
}

function saveResult() {
    let stats = JSON.parse(localStorage.getItem('FOM')) || [];

    const newRecord = {
        name: currentPlayerName,
        score: score,
        time: time_waste,
        words: words
    };

    stats.push(newRecord);
    stats.sort((a, b) => b.score - a.score || a.time - b.time);
    stats = stats.slice(0, 10);

    localStorage.setItem('FOM', JSON.stringify(stats));
    showRecords();
}



function button_press(event, current_buttons) {
    const char = event.key.toLowerCase();
    handleInput(char);
}

function showRecords() {
    const stats = JSON.parse(localStorage.getItem('FOM')) || [];
    const tableBody = document.getElementById('records-body');
    tableBody.innerHTML = '';

    stats.forEach((player, index) => {
        const row = `<tr>
            <td>${index + 1}. ${player.name}</td>
            <td>${player.score}</td>
            <td>${player.time}с</td>
        </tr>`;
        tableBody.innerHTML += row;
    });
}

function toggleLeaderboard(show) {
    const modal = document.getElementById('leaderboard-modal');
    modal.style.display = show ? 'flex' : 'none';
    if (show) showRecords();
}

function endgame() {
    const currentTime = parseInt(document.getElementById('timer').innerHTML.replace('time:', '')) || 0;
    if (currentTime > 0 || words > 0) {
        saveResult();
        toggleLeaderboard(true);
    }
}
window.addEventListener('keydown', (event) => button_press(event, current_buttons));
