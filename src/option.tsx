import {useQuiz} from "./contexts/quiz-context.tsx";

export default function Option({question}: any) {
    const { dispatch, answer} : string | any = useQuiz();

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
