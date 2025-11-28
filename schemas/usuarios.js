import yup from 'yup'

export const usuariosSchema = yup.object({
  nombre: yup
    .string()
    .required("El nombre es obligatorio")
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(50, "El nombre no puede superar los 50 caracteres"),

  email: yup
    .string()
    .email("Debe ser un email válido")
    .required("El email es obligatorio"),

  password: yup
    .string()
    .required("La contraseña es obligatoria")
    .min(8, "La contraseña debe tener al menos 8 caracteres")
    .matches(/[0-9]/, "La contraseña debe incluir al menos un número")
    .matches(/[A-Z]/, "La contraseña debe incluir al menos una letra mayúscula")
    .matches(/[a-z]/, "La contraseña debe incluir al menos una letra minúscula"),

  passwordConfirm: yup.string().oneOf([yup.ref("password")], "Las contraseñas deben ser iguales").required(),

  foto: yup
    .string()
    .url("La foto debe ser una URL válida")
    .optional(),

  descripcion: yup
    .string()
    .max(300, "La descripción no puede superar los 300 caracteres")
    .optional(),

  rol: yup
    .string()
    .oneOf(["admin", "comun"], "El rol debe ser 'admin' o 'comun'")
    .default("comun"),

  eliminado: yup
    .boolean()
    .default(false),

  miJardin: yup
    .array()
    .of(yup.string().matches(/^[0-9a-fA-F]{24}$/, "ID de planta inválido"))
    .default([])
})

export const loginSchema = yup.object({
  email: yup.string().email().typeError("Debe ser un mail valido").required(),
  password: yup.string().required()
})