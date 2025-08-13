import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { reset, stopExam } from '../Slices/QnaSlice';

const ShowScore = () => {
    const dispatch = useDispatch()
    const { questions, score, userAnswers } = useSelector((state) => state.QNA);
    const [isHovered, setIsHovered] = useState(false);
  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h2 className='mb-4'>Your Score: {score}</h2>

      <table style={{ margin: "0 auto", borderCollapse: "collapse", width: "80%" }}>
        <thead>
          <th>Questions</th>
          <th>Your Answer</th>
          <th>Correct Answer</th>
          <th>Result</th>
        </thead>
        <tbody>
         {questions.map((item,index) =>{
            const userAnsIndex = userAnswers[index] //get the user's answer index for the current question
            const correctIndex = item.correct // get the correct answer index for the current question
            const isCorrect = userAnsIndex === correctIndex // check if the user's answer is correct

            return (
              <tr style={{ backgroundColor: isCorrect ? "lightgreen" : "lightcoral" }}>
                <td>{item.question}</td>
                <td>{userAnsIndex >= 0 ? item.options[userAnsIndex] : "No answer submitted"}</td> {/* user's answer */}
                <td>{item.options[correctIndex]}</td> {/* get the correct answer for the current question */}
                <td>{isCorrect ? "Correct" : "Incorrect"}</td>
              </tr>
            )
         })}
        </tbody>
      </table>

       <button onClick={() => {dispatch(stopExam()), dispatch(reset())}}  
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          backgroundColor: isHovered ? "purple" : "blue",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          transition: "background-color 0.3s ease",
          marginTop: "20px",
        }}>Restart Exam</button>
    </div>
  )
}

export default ShowScore
