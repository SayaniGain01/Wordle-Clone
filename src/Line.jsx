export default function Line({ guess, isFinal, solution }) {
  const words_length = 5;
  const boxes = [];

  for (let i = 0; i < words_length; i++) {
    const char = guess[i];
    let className = "box";

    if (isFinal) {
      console.log(solution)
      if (char === solution[i]) {
        className += " correct";
      } else if (solution.includes(char)) {
        className += " close";
      } else {
        className += " incorrect";
      }
    }

    boxes.push(
      <div key={i} className={className}>
        {char}
      </div>
    );
  }

  return <div className="line">{boxes}</div>;
}
