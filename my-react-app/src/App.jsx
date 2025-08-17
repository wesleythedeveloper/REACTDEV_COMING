import Header from'./Header.jsx'
import Footer from './Footer.jsx'
import Food from './Food.jsx'

function App() {
  let today1=5;
  let today2=7;
  let c=today1;
  if (c==5){
    c="BOOYAH!"
  }
  return (
    <>
    
    <Header>
    </Header>
    <h2>{c.toLowerCase()}</h2>
    <Food/>
    <Footer/>
    </>
  );
}

export default App
