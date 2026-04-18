const { useState } = React;

/* ---------- QUESTION COMPONENT ---------- */
function Question({ data, selected, onAnswer }) {
  return (
    <div className="questionCard">
      <h3>{data.question}</h3>

      {data.options.map((opt, i) => (
        <label key={i} className="option">
          <input
            type="radio"
            name={data.id}
            checked={selected === opt}
            onChange={() => onAnswer(data.id, opt)}
          />
          {opt}
        </label>
      ))}
    </div>
  );
}

/* ---------- QUIZ COMPONENT ---------- */
function Quiz() {

  const questions = [
    {id:1,question:"Capital of TamilNadu?",options:["Coimbatore","Chennai","MAdurai"],answer:"Chennai"},
    {id:2,question:"2 + 2 ?",options:["3","4","5"],answer:"4"},
    {id:3,question:"React is a ?",options:["Framework","Library","Database"],answer:"Library"},
    {id:4,question:"HTML stands for?",options:["HyperText Markup Language","HighText Machine Language","Home Tool Markup"],answer:"HyperText Markup Language"},
    {id:5,question:"CSS used for?",options:["Styling","Database","Backend"],answer:"Styling"},
    {id:6,question:"JS runs in?",options:["Browser","Printer","Router"],answer:"Browser"},
    {id:8,question:"NodeJS is?",options:["Runtime Environment","Language","Database"],answer:"Runtime Environment"}
  ];

  /* ---------- LIFTED STATE ---------- */
  const [responses,setResponses]=useState({});

  function handleAnswer(id,opt){
    setResponses({
      ...responses,
      [id]:opt
    });
  }

  /* ---------- REAL TIME SCORE ---------- */
  const score = questions.reduce((total,q)=>{
    return responses[q.id]===q.answer ? total+1 : total;
  },0);

  const passMark = Math.ceil(questions.length * 0.5);
  const status = score >= passMark ? "PASS ✅" : "FAIL ❌";

  return(
    <div className="quizContainer">

      <h1 className="title">Interactive Quiz System</h1>

      {questions.map(q=>(
        <Question
          key={q.id}
          data={q}
          selected={responses[q.id]}
          onAnswer={handleAnswer}
        />
      ))}

      <div className="resultBox">
        <h2>Score: {score} / {questions.length}</h2>
        <h2 className={score>=passMark ? "pass":"fail"}>
          Result: {status}
        </h2>
      </div>

    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root"))
.render(<Quiz />);