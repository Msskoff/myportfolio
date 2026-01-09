
import CssBaseline  from "@mui/material/CssBaseline"
import  Box  from "@mui/material/Box"
import { Link } from "react-router-dom";
import  Typography  from "@mui/material/Typography";
import  Grid  from "@mui/material/Grid";
import { Button } from "@mui/material";
import certificatData from "../data/certificate";


function Certification(){

    return (
    <>
     <Grid container spacing={4} 
     sx={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    maxWidth: 1200,
    mx: "auto", 
        }}   >
        {certificatData.map((image) => (
        <Grid  item xs={12} sm={4} md ={3} lg ={2} key={image.id}>
            <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            p={1}
            border={1}
            borderRadius={2}
            
            sx={{
                height: 350,          // 4:3 ratio
                overflow: 'hidden',
                flexGrow: 1,
            }}
            
            >
                 
                
                <Box
                    component="img"
                    src={image.url}
                    alt={image.module}
                    sx={{
                    width: '100%',
                    height: '250px',
                    display: 'block',
                    p: 3,
                    bjectFit: 'cover'
                    }}
                />
                
                 
                    
                <Box sx={{ p: 1, textAlign: 'center'}}>
                    <Button 
                    variant="outlined"
                    component = {Link}
                    to = {`/certif/${image.id}`}
                     
                >

                        {image.module}
                    </Button>
                </Box>
                 
                
            </Box>
        
         
        </Grid>
    ))}
    </Grid>

    </>
  );
}

export default Certification;  