import { createSlice } from '@reduxjs/toolkit'

export const QnaSlice = createSlice({
  name: 'QNA',
  initialState: {
   questions : [
    {
        question: "What is the capital of France?",
        options: ["Paris", "London", "Berlin", "Rome"],
        correct: 0
    },
    {
        question: "What is the largest planet in our solar system?",
        options: ["Earth", "Jupiter", "Mars", "Saturn"],
        correct: 1
    },
    {
        question: "What is the smallest planet in our solar system?",
        options: ["Earth", "Jupiter", "Mars", "Mercury"],
        correct: 3
    }
   ],
   currentQuestion: 0,
   score: 0,
   showScore: 0,
   userAnswers: [],
   examStarted: false,
  },
reducers: {
    answerQuestion: (state, action) => {
        const userAnswerIndex = action.payload// Get the user's answer index
        const currentQuesIndex = state.currentQuestion // Get the current question index
        state.userAnswers[currentQuesIndex] = userAnswerIndex // store the user's answer in the userAnswers array

        const correctIndex = state.questions[currentQuesIndex].correct // Get the correct answer index for the current question
        const isCorrect = userAnswerIndex === correctIndex // Check if the user's answer is correct

        if(isCorrect){
            state.score++
        }

        if(currentQuesIndex < state.questions.length -1){ // jodi current quest er anser dewa hoye jay tahole porer question a chole jabe orthat 1 number sesh hole 2 and 2 number sesh 3 ayvebe 1 theke 3 porjonto jabe jodi 3 ta question er answer dewa sesh hoye jay tahole showScore dekhayde dibe.
            state.currentQuestion +=1
        }else{
            state.showScore = true
        }
    },
    reset: (state) => {
        state.currentQuestion = 0
        state.score = 0
        state.showScore = 0
        state.userAnswers = []
    },
    startExam: (state) => {
      state.examStarted = true;
    },
    stopExam: (state) => {
      state.examStarted = false;
    }
}
})
export const { answerQuestion , reset , startExam , stopExam } = QnaSlice.actions

export default QnaSlice.reducer