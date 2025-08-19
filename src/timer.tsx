import {useEffect} from "react";
import {useQuiz} from "./contexts/quiz-context.tsx";

function Timer() {
    const {dispatch, seconds} : number | any = useQuiz()

    const minute = Math.floor(seconds / 60);
    const second = seconds % 60;

    useEffect(() => {
        const interval = setInterval(() => {
            dispatch({type: 'tick'});
        }, 1000);

        return () => clearInterval(interval);
    }, [dispatch]);

    return (
        <div className={'timer'}>
            <span>{minute} : {second}</span>
        </div>
    );
}

export default Timer;
