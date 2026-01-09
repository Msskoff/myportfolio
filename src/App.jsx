
 
import Home from './components/Home';
import About from './components/About';
 import Contact from './components/Contact';
 
 



import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Layout from './components/Layaout';
import Certification from './components/Certification';
import CertifDescription from './components/CertifDescription';


const theme = createTheme();
 




function App() {

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
       
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/certif" element={<Certification />} />
            <Route path="/certif/:id" element={<CertifDescription/>} />
          </Route>
        </Routes>
       
    </ThemeProvider>
      
     
     
    
  );
}

export default App;
