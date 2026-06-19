import { useState } from "react";

function QuestionForm({ addQuestion }) {
  const [question, setQuestion] = useState("");
  const [answer1, setAnswer1] = useState("");
  const [answer2, setAnswer2] = useState("");
  const [answer3, setAnswer3] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !question ||
      !answer1 ||
      !answer2 ||
      !answer3 ||
      !correctAnswer
    ) {
      alert("Please fill all fields");
      return;
    }

    const newQuestion = {
      question,
      answers: [answer1, answer2, answer3],
      correctAnswer
    };

    addQuestion(newQuestion);

    setQuestion("");
    setAnswer1("");
    setAnswer2("");
    setAnswer3("");
    setCorrectAnswer("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add New Question</h2>

      <input
        type="text"
        placeholder="Question"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Answer 1"
        value={answer1}
        onChange={(e) => setAnswer1(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Answer 2"
        value={answer2}
        onChange={(e) => setAnswer2(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Answer 3"
        value={answer3}
        onChange={(e) => setAnswer3(e.target.value)}
      />

      <br /><br />

      <select
        value={correctAnswer}
        onChange={(e) => setCorrectAnswer(e.target.value)}
      >
        <option value="">Choose Correct Answer</option>
        <option value={answer1}>{answer1}</option>
        <option value={answer2}>{answer2}</option>
        <option value={answer3}>{answer3}</option>
      </select>

      <br /><br />

      <button type="submit">
        Add Question
      </button>
    </form>
  );
}

export default QuestionForm;