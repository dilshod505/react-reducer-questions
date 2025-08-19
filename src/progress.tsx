import {useQuiz} from "./contexts/quiz-context.tsx";

const Progress = () => {
    const {allPoints, index, point, questionsLength} : number | any = useQuiz()

    return (
        <header className={'progress'}>
            <progress
                className='w-full'
                max={allPoints}
                value={index + Number(point)}
            />
            <p>
                {index + 1} / {questionsLength}
            </p>
            <p>
                {point} / {allPoints}
            </p>
        </header>
    );
};

export default Progress;
