import { useParams } from 'react-router-dom';
import certificatData from '../data/certificate';

import CssBaseline  from "@mui/material/CssBaseline"
import  Box  from "@mui/material/Box"
import  Typography  from "@mui/material/Typography"
import { Card, CardContent, Avatar, Stack} from "@mui/material"


function CertifDescription() {

  const { id } = useParams();
  const image = certificatData.find(img => img.id === Number(id));

  if (!image) return <p>Image non trouvée</p>;

  return (
    <>
    <CssBaseline />
        <Box sx={{ p: 3, borderRadius: 2, display: "flex", flexDirection: "column"}}>
            <Box sx={{p: 3}}> 
                <Typography variant="h4" component="h3" color="darkblue" fontWeight={900}>
                    {image.module}
                </Typography>
            </Box >
            <Box sx={{p : 3, display: "flex", flexDirection: "row" , justifyContent: "space-between"}}>
                <Box sx={{ p : 3}}>
                <Typography>
                      {image.description}
                </Typography>
                </Box>
                <Box sx={{ p: 0,   }}>
                    <Card elevation={3} sx={{backgroundColor: "inherit", maxWidth: 400, mx: 'auto'}}  >
                        <CardContent>
                            <Stack alignItems="center" spacing={1}>
                                <Avatar
                                src= {image.url}
                                alt={image.module}
                                variant="rounded"
                                sx={{width: "100%", height: "auto", objectFit: "cover"}}
                                
                                />
                            <Typography variant="body2"  fontWeight={900}  >
                                KOFFI HUBERT MESSEKO
                            </Typography>
                            <Typography variant="caption" >
                                Etudiant en fin de cycle Master (M2)
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                                Filière Informatique et Mathématique pour la Science de Données.
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                                ENSA de Khouribga (Maroc) 2025-2026
                            </Typography>

                             
                            </Stack>
                        </CardContent>
                             

                    </Card>
                </Box>
                
            </Box>


            
        </Box>
        </>
  );
}
export default CertifDescription;
