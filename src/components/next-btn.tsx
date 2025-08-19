import { useQuiz } from "../contexts/quiz-context";

const NextButton = () => {
    const { dispatch, answer, index, numQuestions } : string | any = useQuiz();

    if (answer === null) return null;

    const isLastQuestion = index === numQuestions - 1;

    return (
        <div>
            <button
                className='btn btn-ui'
                onClick={() =>
                    dispatch({ type: isLastQuestion ? 'finish' : 'nextQuestion' })
                }
            >
                {isLastQuestion ? 'Finish' : 'Next'}
            </button>
        </div>
    );
};

export default NextButton;
