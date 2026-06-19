import { useEffect, useState, useContext } from "react";
import { quizData } from "../data/quizData";
import { QuizContext } from "../context/QuizContext";
import QuestionForm from "./QuestionForm";
import QuestionList from "./QuestionList";
import { useQuiz } from "../hooks/useQuiz";

function Quiz() {
  const [questions, setQuestions] =
    useState(quizData);
  const { selectedAnswers, resetAnswers } = useContext(QuizContext);
  const { isCompleted, score, submitQuiz, resetQuiz } = useQuiz(questions);

  const addQuestion = (newQuestion) => {
    setQuestions((prev) => [
      ...prev,
      newQuestion
    ]);
  };

  useEffect(() => {
    console.log(
      "Question list updated:",
      questions
    );
    console.log(
      "Selected answers:",
      selectedAnswers
    );
  }, [questions, selectedAnswers]);

  const handleResetQuiz = () => {
    resetQuiz();
    resetAnswers();
  };

  return (
    <div style={{ padding: "20px" }}>
      {!isCompleted ? (
        <>
          <h1>Quiz Application</h1>

          <QuestionForm
            addQuestion={addQuestion}
          />

          <hr />

          <QuestionList
            questions={questions}
          />

          <button
            onClick={submitQuiz}
            style={{
              padding: "10px 20px",
              fontSize: "16px",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              marginTop: "20px"
            }}
          >
            Submit Quiz
          </button>
        </>
      ) : (
        <div
          style={{
            textAlign: "center",
            padding: "40px",
            backgroundColor: "#f0f0f0",
            borderRadius: "10px",
            marginTop: "40px"
          }}
        >
          <h2 style={{ color: "#e74c3c", fontSize: "32px" }}>
            Quiz Completed!
          </h2>
          <p style={{ fontSize: "24px", marginTop: "20px" }}>
            Your score: {score}
          </p>
          <button
            onClick={handleResetQuiz}
            style={{
              padding: "10px 20px",
              fontSize: "16px",
              backgroundColor: "#3498db",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              marginTop: "20px"
            }}
          >
            Retake Quiz
          </button>
        </div>
      )}
    </div>
  );
}

export default Quiz;