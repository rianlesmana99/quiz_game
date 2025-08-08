const quizLevel = document.getElementById("quiz_level");
const quizQuest = document.getElementById("quiz_question");
const quizCheckNext = document.getElementById("quiz_check_next");
const quizOptionList = document.querySelectorAll(".quiz_option");
const quizForm = document.getElementById("quiz_form");
const quizName = document.getElementById("quiz_name");
const quizScore = document.getElementById("quiz_score");
const quizGroup = document.getElementById("quiz_group");
const optionGroup = document.getElementById("button_group");


const questionList = [
    {
        question: "Ibu kota negara jepang adalah?",
        option: ["Seoul", "Beijing", "Tokyo", "Bangkok"],
        trueOption: "Tokyo",
        inputUser: "",
        isCheck: false
    },
    {
        question: "Siapa penemu bola lampu pijar?",
        option: ["Nikola Tesla", "Albert Eistein", "Thomas Edison", "Isaac Newton"],
        trueOption: "Thomas Edison",
        inputUser: "",
        isCheck: false
    },
    {
        question: "Planet terbesar di tata surya adalah?",
        option: ["Bumi", "Mars", "Jupiter", "Saturnus"],
        trueOption: "Jupiter",
        inputUser: "",
        isCheck: false
    },
    {
        question: "Proklamasi kemerdekaan Indonesia dibacakan pada tanggal?",
        option: ["17 Agustus 1945", "1 Juni 1945", "21 April 1945", "10 November 1945"],
        trueOption: "17 Agustus 1945",
        inputUser: "",
        isCheck: false
    },
    {
        question: "Bahasa resmi negara brazil adalah?",
        option: ["Spanyol", "Portugis", "Inggris", "Perancis"],
        trueOption: "Portugis",
        inputUser: "",
        isCheck: false
    },
    {
        question: "Hewan tercepat di darat adalah?",
        option: ["Kuda", "Singa", "Cheetah", "Serigala"],
        trueOption: "Cheetah",
        inputUser: "",
        isCheck: false
    },
    {
        question: "Unsur kimia dengan simbol 'O' adalah?",
        option: ["Emas", "Oksigen", "Perak", "Timah"],
        trueOption: "Oksigen",
        inputUser: "",
        isCheck: false
    },
    {
        question: "Siapa presiden pertama Republik Indonesia?",
        option: ["Soeharto", "Joko Widodo", "B.J. Habibie", "Soekarno"],
        trueOption: "Soeharto",
        inputUser: "",
        isCheck: false
    },
    {
        question: "Gunung tertinggi di dunia adalah?",
        option: ["Gunung Kilimanjaro", "Gunung Fuji", "Gunung Everest", "Gunung Elbrus"],
        trueOption: "Gunung Everest",
        inputUser: "",
        isCheck: false
    },
    {
        question: "Lagu kebangsaan Indonesia adalah?",
        option: ["Indonesia Raya", "Tanah Airku", "Garuda Pancasila", "Hari merdeka"],
        trueOption: "Indonesia Raya",
        inputUser: "",
        isCheck: false
    }
]

const dataUser = {
    "name": "Alex",
    "score": 0
}

let currentQuest = 9;

const generateQuestion = (index) => {
    quizLevel.innerText = index +1;
    quizQuest.innerText = questionList[currentQuest].question;
    quizName.innerText = dataUser.name;
    quizScore.innerText = dataUser.score;

    for (let i = 0; i < questionList[currentQuest].option.length; i++) {
        quizOptionList[i].value = questionList[currentQuest].option[i];
    }

    if (!questionList[currentQuest].isCheck) {
        quizCheckNext.innerText = "Check";
    } else {
        quizCheckNext.innerText = "Next";
    }
}

generateQuestion(currentQuest);

quizForm.addEventListener("click", (e)=> {
    if (e.target.value !== undefined) {
        questionList[currentQuest].inputUser = e.target.value;
    }
})

quizCheckNext.addEventListener("click", () => {
    if (!questionList[currentQuest].isCheck) {
        if (questionList[currentQuest].inputUser !== "") {
            if (questionList[currentQuest].inputUser === questionList[currentQuest].trueOption) {
                dataUser.score += 10;
                alert("Jawaban kamu benar!")
            } else {
                alert("Jawaban kamu salah!")
            }
            questionList[currentQuest].isCheck = true;
            generateQuestion(currentQuest);
        } else {
            alert("Kamu haris pilih jawaban terlebih dahulu!")
        }
    } else {
        if (currentQuest < 9) {
            currentQuest++;
            generateQuestion(currentQuest);
        } else {
            quizGroup.innerHTML = `<h1>Congrats! ${dataUser.name}</h1><p>Score akhir kamu adalah ${dataUser.score}</p>`
            optionGroup.remove();
        }
    }
})