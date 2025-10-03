
import './App.css'

function App() {

  const generatePDF = () => {
    window.open("http://localhost:8000/generate-pdf", "_blanc");
  }
  return (
    <>
      <div>
        <h1>Generate PDF File</h1>
        <button onClick={generatePDF} >Download</button>
      </div>
    </>
  )
}

export default App
