import { createContext, useState } from "react";

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const [selectedAnswers, setSelectedAnswers] = useState({});

  const selectAnswer = (questionIndex, answer) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionIndex]: answer
    }));
  };

  const resetAnswers = () => {
    setSelectedAnswers({});
  };

  return (
    <QuizContext.Provider
      value={{
        selectedAnswers,
        selectAnswer,
        resetAnswers
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};