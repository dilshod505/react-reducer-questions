const NextButton = ({
                        dispatch,
                        answer,
                        index,
                        numQuestions,
                    }: {
    dispatch: any;
    answer: any;
    index: number;
    numQuestions: number;
}) => {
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
