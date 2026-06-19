import { useContext } from "react";
import { QuizContext } from "../context/QuizContext";

function QuestionItem({ question, index }) {
  const { selectedAnswers, selectAnswer } =
    useContext(QuizContext);

  const selected = selectedAnswers[index];

  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "15px",
        marginBottom: "15px"
      }}
    >
      <h3>{question.question}</h3>

      {question.answers.map((answer, i) => (
        <div key={i}>
          <label>
            <input
              type="radio"
              name={`question-${index}`}
              value={answer}
              checked={selected === answer}
              onChange={() =>
                selectAnswer(index, answer)
              }
            />
            {answer}
          </label>
        </div>
      ))}

      {selected && (
        <p>
          {selected === question.correctAnswer
            ? "Correct"
            : "Incorrect"}
        </p>
      )}
    </div>
  );
}

export default QuestionItem;