class Question {
    // YOUR CODE HERE:
    //
    // 1.constructor (text, choices, answer, difficulty)
    constructor (text, choices, answer, difficulty){
        this.text = text
        this.choices = choices
        this.answer = answer
        this.difficulty = difficulty
    }

    // 2. shuffleChoices()
    shuffleChoices() {
        
      
        let randomIndex = Math.floor(Math.random() * this.choices.length)

        return this.choices[randomIndex]
        } 
    }

const newQuestion = new Question("text", ["a", "b", "c"])

console.log(newQuestion.shuffleChoices())