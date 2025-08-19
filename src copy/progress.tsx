const Progress = ({
                      questionsLength,
                      index,
                      point,
                      allPoints
                  }: {
    questionsLength: number;
    index: number;
    point: number;
    allPoints: number;
}) => {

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
