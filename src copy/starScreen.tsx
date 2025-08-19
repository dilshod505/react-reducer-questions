function StarScreen({ numQuestions, dispatch}: { numQuestions: number, dispatch: any }) {
    return (
        <div className={''}>
            <h2>Welcome to the React Quiz</h2>
            <h3>{numQuestions} questions to test your React mastery</h3>
            <button className={'bg-blue-500 py-3 px-10 rounded text-2xl btn'} onClick={() =>dispatch({type: 'start'})}>Let's up start</button>
        </div>
    );
}

export default StarScreen;