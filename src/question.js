export default class Question {

    constructor (text, choices, answer, difficulty){
        this.text = text
        this.choices = choices
        this.answer = answer //string
        this.difficulty = difficulty
    }


    shuffleChoices() {
        
        for (let i = 0; i < this.choices.length - 1; i++) {
  const j = i + Math.floor(Math.random() * (this.choices.length -i)); 
  [this.choices[i], this.choices[j]] = [this.choices[j], this.choices[i]]; 
    }
}
}

const newQuestion = new Question([ "text1", "text2", "text3"], ["a", "b", "c"])
newQuestion.shuffleChoices()

console.log(newQuestion.choices)