function Subjects({subject, subjectCode, title, section}) {
    return (
       <div>
            <p className="text-3xl text-purple-700">subject: {subject}</p>
            <p className="text-xl text-green-700">subjectCode: {subjectCode}</p>
            <p className="text-xl text-green-700">title: {title}</p>
            <p className="text-xl text-green-700">section: {section}</p>
        </div>
    )
}

export default Subjects