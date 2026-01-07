const Course = ({ courses,title }) => {

    const courseTitle = ({title}) => {
        return(
        <h1>{title}</h1>)
    }

    const Content = ({courses}) => {
        return(
            courses.map(course => {
                const total = course.parts.reduce(
                    (sum,part) => sum + part.exercises,0)
                console.log(total)

                return(
                <div key={course.id}>
                    <h2>{course.name}</h2>
                    {course.parts.map(part => (
                        <p key={part.id}> {part.name} {part.exercises}</p>
            ))}
                    <p><strong>total of {total} exercises</strong></p>

                </div>
                 )
                })
            )
        }


    return(
        <div>
            <courseTitle title={title}/>
            <Content courses={courses}/>
        </div>
    )
}

export default Course
