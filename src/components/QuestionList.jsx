import QuestionItem from "./QuestionItem";

function QuestionList({ questions }) {
  return (
    <>
      {questions.map((question, index) => (
        <QuestionItem
          key={index}
          question={question}
          index={index}
        />
      ))}
    </>
  );
}

export default QuestionList;