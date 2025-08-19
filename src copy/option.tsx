export default function Option({
                                   answer,
                                   dispatch,
                                   question,
                               }: {
    answer: any;
    dispatch: any;
    question: Record<string, any>;
}) {
    const hasAnswer = answer !== null;

    return question.options.map((option: string, index: number) => (
        <button
            key={index}
            className={`btn btn-option ${
                Number(index) === Number(answer) ? 'answer' : ''
            } ${
                hasAnswer
                    ? Number(question.correctOption) === Number(index)
                        ? 'correct'
                        : 'wrong'
                    : ''
            }`}
            onClick={() => dispatch({ type: 'newAnswer', payload: index })}
            disabled={hasAnswer}
        >
            {option}
        </button>
    ));
}
