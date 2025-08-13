import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { answerQuestion } from "./Slices/QnaSlice";


import Exam from "./components/Exam";
import ShowScore from "./components/showScore";

function App() {
  const dispatch = useDispatch();
  const { questions, currentQuestion, showScore, examStarted } = useSelector(
    (state) => state.QNA
  );

  const [timeLeft, setTimeLeft] = useState(60);

  // Reset timer on exam start or question change
  useEffect(() => {
    if (examStarted) {
      setTimeLeft(60);
    }
  }, [examStarted, currentQuestion]);

  // Countdown timer
  useEffect(() => {
    if (!examStarted || showScore) return;

    if (timeLeft === 0) {
      dispatch(answerQuestion(-1));
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [examStarted, showScore, timeLeft, dispatch]);

  return (
    <>
      {/* 1️) Exam শুরু হয়নি */}
      {!examStarted && !showScore && <Exam />}

      {/* 2️) Exam চলছে */}
      {examStarted && !showScore && questions.length > 0 && (
        <div className="text-center p-5">
          <h1 className="text-2xl font-bold">Quiz</h1>
          <h2 className="text-xl font-semibold">
            {questions[currentQuestion].question}
          </h2>
          <p>Time Left: {timeLeft}</p>
          {questions[currentQuestion].options.map((item, index) => (
            <button
              key={index}
              onClick={() => dispatch(answerQuestion(index))}
              className="bg-amber-400 p-4 rounded-lg m-2 hover:bg-amber-500 text-white cursor-pointer"
            >
              {item}
            </button>
          ))}
          <p className="text-lg font-medium">
            Question {currentQuestion + 1} of {questions.length}
          </p>
        </div>
      )}

      {/* 3️) Exam শেষ হয়েছে */}
      {showScore && <ShowScore />}
    </>
  );
}

export default App;
