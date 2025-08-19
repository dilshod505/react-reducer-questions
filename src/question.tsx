import Option from "./option.tsx";
import {useQuiz} from "./contexts/quiz-context.tsx";

function Question() {
    const {question, index} : string | any = useQuiz()
    const currentQuestion = question[index];

    return (
        <div className={'flex flex-col w-full justify-center items-center gap-3'}>
            <div className={'options'}>
            <h3>{question.question}</h3>
             <Option question={currentQuestion} />
            {/*{question[index].options.map((option, index) => (*/}
            {/* <button className={'btn btn-option'}>{option}</button>*/}
            {/*))}*/}
            </div>
        </div>
    );
}

export default Question;