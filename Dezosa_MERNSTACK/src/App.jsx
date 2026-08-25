import Studentcard from "./components/studentcard.jsx"
import Subjects from "./components/subjects.jsx"

function App() {
  return(
    <div>
      <p className="text-5xl text-blue-700">1 BAI 1... JILONG TO JILONG</p>
      <Studentcard 
      name = "Jankaizen I. Dezosa"
      studentnum={202402658}
      course = "BSCS"
      section = "3-6"
      />


      <Subjects
      subject = "Software Engineering 2"
      subjectCode = {1898632}
      title = "COSC75"
      section = "3-6"
      />

    </div>

  
  )
} 

export default App