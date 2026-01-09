
import CssBaseline  from "@mui/material/CssBaseline"
import  Box  from "@mui/material/Box"
import  Typography  from "@mui/material/Typography"
import { TextField, Button } from "@mui/material"
import { useFormik } from "formik"
import emailjs from 'emailjs-com';


function Contact(){
    const formik = useFormik({
        initialValues: {
            nom: "",
            email: "",
            profession: "",
            objet: "",
            message: "" 
        },

        onSubmit: async (values, actions) => {
            try {
                await emailjs.send(
                'service_oob2q0p',
                'template_gn1eydl',
                values
                );
                console.log('Message envoyé');
                actions.resetForm();
            } catch (err) {
                console.error('Erreur:', err);
            } finally {
                actions.setSubmitting(false);
            }
        },
        validate: (values) =>{
            const errors = {};
            if(values.nom?.trim() === ""){
                errors.nom = "Nom invalide";
            }
            if(values.profession?.trim() === ""){
                errors.profession = "Proffession invalide";
            }
            if(values.objet?.trim() === ""){
                errors.objet = "Objet invalide"
            }
            if(values.message?.trim() === ""){
                errors.message = "Message invalide"
            }
            if(values.email?.trim()=== ""){
                errors.email = "E-mail invalide"
            }

            return errors;
        }

    })

    return(
        <>
        <CssBaseline />
        <form onSubmit={formik.handleSubmit}>
        <Box sx={{ p: 11,
            display: "flex",
            flexDirection: "column",
            gap : 2,
            mt: 7,
            border: 1,
            borderRadius: 2,
            width: "100%",
            mx: "auto"
        }}>
            <Typography variant="h5" gutterBottom>
                Contact me on
            </Typography>
             
                <TextField
                    label = "Nom"
                    name="nom"
                    value={formik.values.nom}
                    onChange={formik.handleChange}
                    variant="outlined"
                    onBlur={formik.handleBlur}
                    error = {formik.touched.nom && Boolean(formik.errors.nom)}
                    helperText = {formik.touched.nom && formik.errors.nom}
                />
                <TextField
                    label = "Adress e-mail"
                    name="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    variant="outlined"
                    onBlur={formik.handleBlur}
                    error = {formik.touched.email && Boolean(formik.errors.email)}
                    helperText = {formik.touched.email && formik.errors.email}
                />
                <TextField
                    label = "Objet"
                    name="objet"
                    value={formik.values.objet}
                    onChange={formik.handleChange}
                    variant="outlined"
                    onBlur={formik.handleBlur}
                    error = {formik.touched.objet && Boolean(formik.errors.objet)}
                    helperText = {formik.touched.objet && formik.errors.objet}
                />
                <TextField
                    label = "Profession"
                    name="profession"
                    value={formik.values.profession}
                    onChange={formik.handleChange}
                    variant="outlined"
                    onBlur={formik.handleBlur}
                    error = {formik.touched.profession && Boolean(formik.errors.profession)}
                    helperText = {formik.touched.profession && formik.errors.profession}
                />
                <TextField
                    label = "Message"
                    name="message"
                    multiline
                    rows={3}
                    value={formik.values.message}
                    onChange={formik.handleChange}
                    variant="outlined"
                    onBlur={formik.handleBlur}
                    error = {formik.touched.message && Boolean(formik.errors.message)}
                    helperText = {formik.touched.message && formik.errors.message}
                />
                <Box
                 
                
                >
                    <Button
                    variant="contained"
                    color="primary"
                    type="submit"

                    gutterBottom
                >
                    Envoyer
                </Button>

                </Box>
                
            

        </Box>
        </form>
        </>
    )
}

export default Contact;  