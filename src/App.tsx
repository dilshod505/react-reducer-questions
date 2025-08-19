import './App.css'
import Header from './Header'
import Loader from "./Loader.tsx";
import Error from "./Error.tsx";
import StarScreen from "./starScreen.tsx";
import Question from "./question.tsx";
import Main from "./components/main.tsx";
import NextBtn from "./components/next-btn.tsx";
import Progress from "./progress.tsx";
import FinishScreen from "./finishScreen.tsx";
import Timer from "./timer.tsx";
import {useQuiz} from "./contexts/quiz-context.tsx";


function App() {
    const {state}: any = useQuiz()

    return (
        <div className={'app'}>
            <Header/>
            <Main>
                {state.status === 'loading' && <Loader/>}
                {state.status === 'error' && <Error/>}
                {state.status === 'ready' && <StarScreen />}
                {state.status === 'active' && (
                    <>
                        <Progress/>
                        <Question/>
                        <Timer/>
                        {<NextBtn/>}
                    </>
                )}
                {
                    state.status === 'finish' && (
                        <FinishScreen/>
                    )
                }
            </Main>
        </div>
    )
}

export default App
