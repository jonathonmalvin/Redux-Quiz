import React from 'react'
import  { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { startExam } from "../Slices/QnaSlice"; 

const Exam = () => {
    const [isHovered, setIsHovered] = useState(false);
    const dispatch = useDispatch();
    const { examStarted } = useSelector((state) => state.QNA);

  if (examStarted) {
    return null; // If the exam has already started, do not render anything
  }

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h2 style={{ fontSize: "24px", marginBottom: "20px" }}>Welcome to the Quiz</h2>
      <p style={{ fontSize: "18px", marginBottom: "20px" }}>
        You will have 1 minute to answer each question, Good luck!
      </p>
      <button
        onClick={() => dispatch(startExam())}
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
          transition: "background-color 0.3s ease"
        }}
      >
        Start Exam
      </button>
    </div>
  )
}

export default Exam
