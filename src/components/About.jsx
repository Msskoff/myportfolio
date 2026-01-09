
import CssBaseline  from "@mui/material/CssBaseline"
import  Box  from "@mui/material/Box"
import  Typography  from "@mui/material/Typography"
import { Card, CardContent, Avatar, Stack} from "@mui/material"


function About(){

    return(
        <>
        <CssBaseline />
        <Box sx={{ p: 3, borderRadius: 2, display: "flex", flexDirection: "column"}}>
            <Box sx={{p: 3}}> 
                <Typography variant="h4" component="h3" color="darkblue" fontWeight={900}>
                    A PROPOS DE MOI
                </Typography>
            </Box >
            <Box sx={{p : 3, display: "flex", flexDirection: "row" , justifyContent: "space-between"}}>
                <Box sx={{ p : 3}}>
                <Typography>
                    Passionné par la résolution de problèmes complexes à travers l'analyse de données, j'ai construit un parcours académique rigoureux mêlant fondements théoriques et applications pratiques.

                    Mon cheminement scientifique a débuté par un baccalauréat scientifique qui m'a inculqué une méthode de raisonnement structurée et une appétence pour les sciences exactes. J'ai ensuite approfondi ces compétences lors de ma licence en Mathématiques, où j'ai développé une solide maîtrise des concepts théoriques, de l'algèbre à l'analyse, en passant par les probabilités.

                    Actuellement en dernière année de master Data Science, je conjugue désormais ces bases mathématiques solides avec les outils contemporains de l'intelligence artificielle et de l'analyse de données. Cette formation m'a permis d'acquérir une expertise technique en machine learning, traitement de données à grande échelle, et visualisation d'informations, tout en menant des projets concrets répondant à des problématiques réelles.

                    Mon approche allie la rigueur analytique des mathématiques à la créativité nécessaire pour extraire des insights actionnables des données. Je suis particulièrement intéressé par la vision par ordinateur, la data visualisation, le Traitement de Langage Naturel (NLP) .

                    Je suis à la recherche d'opportunités qui me permettront de contribuer à des projets innovants où la data joue un rôle central dans la prise de décision.
                </Typography>
                </Box>
                <Box sx={{ p: 0,   }}>
                    <Card elevation={1} sx={{backgroundColor: "inherit", maxWidth: 400, mx: 'auto'}}  >
                        <CardContent>
                            <Stack alignItems="center" spacing={1}>
                                <Avatar
                                src="/profilImage/20250926_141205_remastered.jpg"
                                alt="Avatar"
                                variant="squared"
                                sx={{width: 200, height: 200, objectFit: "cover"}}
                                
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
    )
}

export default About;  