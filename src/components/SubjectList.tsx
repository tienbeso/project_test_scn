const SubjectList = () => {
    const subjects = ["ReactJS", "Javascript", "HTML/CSS"];

    return (
        <ul>
            {subjects.map((subject, index) => (
                <li key={index}>{subject}</li>
            ))}
        </ul>
    );
};

export default SubjectList;