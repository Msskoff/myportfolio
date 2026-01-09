
import CssBaseline  from "@mui/material/CssBaseline"
import  Box  from "@mui/material/Box"
import  Typography  from "@mui/material/Typography"
import { Button } from "@mui/material"


function Home(){

    return(
        <>
        <CssBaseline />
        <Box sx={{ p: 3, backgroundColor: "lightblue" , gap: 3, borderRadius: 3, mt: 7}}>
            <Box sx={{ p: 2 , display: "flex", gap: 1, borderRadius: 3}}>
                <Typography variant="h4" color="#0a1846ff" fontWeight="bold" gutterBottom>
                   KOFFI HUBERT MESSEKO
                </Typography>
            </Box>
            <Box sx={{ p: 2 , gap: 3, }}>
                <Typography variant="h6" color="text.secondary">
                    Ingenieur en Data Science
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Itelligence Artifitielle, Developpement Fullstack
                </Typography>

            </Box>
            <Box sx={{ p: 2 , gap: 3, flexGrow: 1, display: "flex", justifyContent: "center" }}>
                <Typography  gutterBottom>
                    <Button variant = "contained" color="primary" gutterBottom>
                    Voir mes projets
                    </Button>
                </Typography>
                <Typography   gutterBottom>
                    <Button 
                    variant ="outlined"
                     color="secondary"
                     component = "a"
                     href="/profilImage/CV_Koffi_Hubert_Messeko.jpg"
                     download="CV_kmessekho@gmail.com.jpg"
                    gutterBottom>
                    Télécharger Mon CV
                    </Button>
                </Typography>
                
                

            </Box>
            
        </Box>
        </>
    )
}

export default Home;  