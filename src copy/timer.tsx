import {useEffect} from "react";

function Timer({dispatch, seconds}: { dispatch: any, seconds: any }) {

    const minute = Math.floor(seconds / 60)
    const second = seconds % 60
    useEffect(() => {
        const id = setInterval(() => {
            dispatch({type: 'tick'})
        }, 1000)
        return () => clearInterval(id)
    }, [dispatch])

    return (
        <div className={'timer'}>
            <span>{minute} : {second}</span>
        </div>
    );
}

export default Timer;