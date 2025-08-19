import Option from "./option.tsx";

function Question({question, dispatch, answer}: { question: any, answer: string, index: number, dispatch: any }) {
    return (
        <div className={'flex flex-col w-full justify-center items-center gap-3'}>
            <div className={'options'}>
            <h3>{question.question}</h3>
             <Option answer={answer} dispatch={dispatch} question={question} />
            {/*{question[index].options.map((option, index) => (*/}
            {/* <button className={'btn btn-option'}>{option}</button>*/}
            {/*))}*/}
            </div>
        </div>
    );
}

export default Question;