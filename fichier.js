document.querySelector(".contact-section").addEventListener("submit", function(e){
    e.preventDefault();

    alert("Merci pour votre message 😊 Je vous répondrai bientôt.");
    this.reset();
});


function corrigerQuiz(){
    var score = 0;
    const questions = document.querySelectorAll(".question");

    questions.forEach(question => {
        const correct = question.dataset.correct;
        const selected = question.querySelector("input:checked");
        const bonneRep = question.querySelector(".bonne-reponse");

        if(selected && selected.value === correct){
            score++;
        }

        bonneRep.style.display = "block";
    });

    document.getElementById("resultat").innerHTML =
        `Votre note : ${score} / ${questions.length}`;
}


