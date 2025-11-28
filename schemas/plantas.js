import yup from 'yup'
export const plantaSchema = yup.object({
  nombre: yup
    .string()
    .required("El nombre es un campo requerido")
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(50, "El nombre no puede tener más de 50 caracteres"),

  tipo: yup
    .string()
    .required("El tipo de planta es un campo requerido")
    .min(3, "El tipo de la planta debe tener al menos 3 caracteres")
    .max(50, "El tipo de la planta no puede tener más de 50 caracteres"),

  categoria: yup
    .string()
    .required("La categoría es un campo requerido")
    .min(3, "La categoría debe tener al menos 3 caracteres")
    .max(50, "La categoría no puede tener más de 50 caracteres"),

  descripcion: yup
    .string()
    .optional()
    .min(5, "La descripción debe tener al menos 5 caracteres")
    .max(600, "La descripción no puede tener más de 600 caracteres"),

  link: yup
    .string()
    .url("Debe ser un link válido")
    .optional(),

  imagen: yup
    .string()
    .required("La imagen es un campo requerido")
    .min(3, "El nombre de la imagen debe tener al menos 3 caracteres"),

  _id: yup
    .string()
    .optional()
    .matches(/^[0-9a-fA-F]{24}$/, "No es un id de MongoDB"),
});
