import {useQuiz} from "./contexts/quiz-context.tsx";

function FinishScreen() {
    // const {point, maxPossiblePoints, dispatch, highScore} = useQuizContext()
    const {point, maxPossiblePoints, dispatch, highScore} : any = useQuiz()

    return (
        <>
            <p className={'result'}>
                You scored <strong>{point}</strong> out
                of {maxPossiblePoints} ({Math.ceil(point / maxPossiblePoints * 100)}%)
            </p>
            <p className={'highScore'}>HighScore: {highScore} points)</p>
            <button className={'btn btn-ui'} onClick={() => dispatch({type: 'restart'})}>Restart</button>
        </>
    );
}

export default FinishScreen;