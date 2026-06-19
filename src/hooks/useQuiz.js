import { useState, useContext } from "react";
import { QuizContext } from "../context/QuizContext";

export const useQuiz = (questions) => {
  const { selectedAnswers } = useContext(QuizContext);
  const [isCompleted, setIsCompleted] = useState(false);
  const [score, setScore] = useState(0);

  const calculateScore = () => {
    let correctCount = 0;
    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        correctCount++;
      }
    });
    return correctCount;
  };

  const submitQuiz = () => {
    const finalScore = calculateScore();
    setScore(finalScore);
    setIsCompleted(true);
  };

  const resetQuiz = () => {
    setIsCompleted(false);
    setScore(0);
  };

  return {
    isCompleted,
    score,
    submitQuiz,
    resetQuiz,
    calculateScore
  };
};
