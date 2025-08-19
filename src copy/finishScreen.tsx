function FinishScreen({point, maxPossiblePoints, dispatch, highScore}: {
    point: number,
    maxPossiblePoints: number,
    dispatch: any,
    highScore: number
}) {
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