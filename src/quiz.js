class Quiz {
    constructor(questions, timeLimit, timeRemaining) {
        this.questions = questions
        this.timeLimit = timeLimit
        this.timeRemaining = timeRemaining
        this.correctAnswers = 0
        this.currentQuestionIndex = 0

    }
    getQuestion() {
        return this.questions[this.currentQuestionIndex]
    }


    moveToNextQuestion() {
        return this.currentQuestionIndex += 1;
    }
    
    shuffleQuestions() {
        for (let i = 0; i < this.questions.length - 1; i++) {
            const j = i + Math.floor(Math.random() * (this.questions.length - i));
            [this.questions[i], this.questions[j]] = [this.questions[j], this.questions[i]];
        }
    }

    checkAnswer(answer) {
        let currentQuestion = this.getQuestion();

        if (answer === currentQuestion.answer) {
            this.correctAnswers++;
        }
    }

    hasEnded() {
        if (this.currentQuestionIndex >= this.questions.length) {
            return true;
        } else {
            return false;
        }
    }
    filterQuestionsByDifficulty(difficulty) {
        {
            if (typeof difficulty === "number" && difficulty >= 1 && difficulty <= 3) {
                this.questions = this.questions.filter(function (question) {
                    return question.difficulty === difficulty;
                }

                )
            }
            else return this.questions
        }
    }

    averageDifficulty() {
        const totalDifficulty = this.questions.reduce(function (accumulator, currentValue) {
            return accumulator + currentValue.difficulty;
        }, 0);
        return totalDifficulty / this.questions.length;

    }

    


}


// Testing code outside the class
// const question1 = new Question("what?", ["a", "b", "c"], "b", 3)
// const question2 = new Question("why?", ["a", "b", "c"], "b", 1)
// const question3 = new Question("who?", ["a", "b", "c"], "b", 2)
// const quiz = new Quiz([question1, question2, question3], 30, 10);


// console.log(quiz.currentQuestionIndex);
// console.log(quiz.moveToNextQuestion());
// console.log(quiz.moveToNextQuestion());
// console.log(quiz.getQuestion());

// // Testing shuffleQuestions()
// quiz.shuffleQuestions();
// console.log(quiz.questions);

// // Testing hasEnded()
// console.log(quiz.hasEnded());
// quiz.moveToNextQuestion();
// console.log(quiz.hasEnded());

// // Testing filterQuestionsByDifficulty
// console.log(quiz.filterQuestionsByDifficulty(2))

// // Testing averageDifficulty()
// console.log(averageDifficulty())



