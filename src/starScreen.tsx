import {useQuiz} from "./contexts/quiz-context.tsx";

function StarScreen() {
    const { numQuestions, dispatch} : string | any = useQuiz()

    return (
        <div className={'flex flex-col justify-center items-center gap-3 main'}>
            <h2>Welcome to the React Quiz</h2>
            <h3>{numQuestions} questions to test your React mastery</h3>
            <button className={'bg-blue-500 py-3 px-10 rounded text-2xl btn ma'} onClick={() =>dispatch({type: 'start'})}>Let's up start</button>
        </div>
    );
}

export default StarScreen;