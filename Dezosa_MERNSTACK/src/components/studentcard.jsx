function studentCard({name, studentnum, course, section}) {
    return(
        <div>
            <p className="text-3xl text-purple-700">Name: {name}</p>
            <p className="text-xl text-green-700">Student Number: {studentnum}</p>
            <p className="text-xl text-green-700">course: {course}</p>
            <p className="text-xl text-green-700">section: {section}</p>
        </div>
    )
}

export default studentCard