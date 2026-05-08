const yup =require("yup")


let registerSchema=yup.object({

    name:yup.string().required("name is required"),
    email:yup.string().required("email is required").email("email is invalid"),
    password:yup.string().required().min(6,"password must be 6 char or above")
},{abortEarly:false})


module.exports =registerSchema