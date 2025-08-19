import './App.css'
import Header from './Header'
import {useEffect, useReducer} from "react";
import Loader from "./Loader.tsx";
import Error from "./Error.tsx";
import StarScreen from "./starScreen.tsx";
import Question from "./question.tsx";
import Main from "./components/main.tsx";
import NextBtn from "./components/next-btn.tsx";
import Progress from "./progress.tsx";
import FinishScreen from "./finishScreen.tsx";
import Timer from "./timer.tsx";

const secondPerQuestion = 10;

function reducer(state: any, action: any) {
    switch (action.type) {
        case 'dataReceived':
            return {...state, questions: action.payload}
        case 'dataFailed': {
            return {...state, status: 'error'}
        }
        case 'start':
            return {...state, status: 'active', seconds: state.questions.length * secondPerQuestion}

        case 'active':
            return {...state, status: 'active'}
        case 'newAnswer': {
            const currentQuestion = state.questions.at(state.index);
            return {
                ...state,
                answer: action.payload,
                point:
                    currentQuestion.correctOption === action.payload
                        ? state.point + currentQuestion.points
                        : state.point,
            };
        }
        case 'nextQuestion':
            return {
                ...state,
                index: state.index + 1,
                answer: null,
            };
        case 'finish':
            return {
                ...state, status: 'finish', highScore: state.point > state.highScore ? state.point : state.highScore,
            };
        case 'restart':
            return {
                ...state,
                status: 'ready',
                index: 0,
                answer: null,
                point: 0,
            };
        case 'tick':
            return {
                ...state,
                seconds: state.seconds - 1,
                status: state.seconds === 0 ? 'finish' : state.status,
            };
        default:
            return state
    }
}

const initialState = {
    questions: [],
    status: 'ready',
    index: 0,
    answer: null,
    point: 0,
    highScore: 0,
    seconds: 0,
}

function App() {

    const [state, dispatch] = useReducer(reducer, initialState)
    const numQuestions = state.questions.length
    const maxPossiblePoints = state.questions.reduce((calc: any, item: any) => calc + item.points, 0)

    useEffect(() => {
        fetch('http://localhost:3000/questions')
            .then(data => data.json())
            .then(res => dispatch({type: 'dataReceived', payload: res}))
            .catch(e => {
                dispatch({type: 'dataFailed'})
                console.log(e)
            })
            .finally(() => dispatch({type: ''}))
    }, [])
    return (
        <div className={'app'}>
            <Header/>
            <Main>
                {state.status === 'loading' && <Loader/>}
                {state.status === 'error' && <Error/>}
                {state.status === 'ready' && <StarScreen numQuestions={state.questions.length} dispatch={dispatch}/>}
                {state.status === 'active' && (
                    <>
                        <Progress allPoints={maxPossiblePoints} questionsLength={numQuestions} index={state.index}
                                  point={state.point}/>
                        <Question
                            answer={state.answer}
                            question={state.questions[state.index]}
                            dispatch={dispatch}
                            index={state.index}
                        />
                        <Timer dispatch={dispatch} seconds={state.seconds}/>
                        {<NextBtn dispatch={dispatch} answer={state.answer} numQuestions={numQuestions}
                                  index={state.index}/>}
                    </>
                )}
                {
                    state.status === 'finish' && (
                        <FinishScreen
                            point={state.point}
                            maxPossiblePoints={maxPossiblePoints}
                            highScore={state.highScore}
                            dispatch={dispatch}
                        />
                    )
                }
            </Main>
        </div>
    )
}

export default App
