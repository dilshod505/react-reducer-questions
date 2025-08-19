import {createContext, useContext, useEffect, useReducer} from "react";

const QuizContext = createContext({});

const secondPerQuestion = 10;

const initialState = {
    questions: [],
    status: 'ready',
    index: 0,
    answer: null,
    point: 0,
    highScore: 0,
    seconds: 0,
}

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

    export const QuizContextProvider = ({children}: any) => {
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
        <QuizContext.Provider value={{
            dispatch,
            numQuestions,
            maxPossiblePoints,
            initialState,
            index: state.index,
            answer: state.answer,
            highScore: state.highScore,
            seconds: state.seconds,
            point: state.point
        }}>
            {children}
        </QuizContext.Provider>
    )
}

export const useQuiz = () => {
    const context = useContext(QuizContext)
    if (context === undefined) throw new Error('Context not defined')
    return context
}