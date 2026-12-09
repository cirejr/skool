import z from "zod";
const prospectSchema = z.object({
    first_name: z.string().trim().min(2).max(100),
    last_name: z.string().trim().min(2).max(100),
    phone: z.string().trim().min(9).max(20),
    email: z.string().trim().toLowerCase().pipe(z.email()),
});
const registrationSchema = z.intersection(prospectSchema, z.object({
    formation: z.string().trim().min(2).toLowerCase(),
}));
const formationSchema = z.object({
    title: z.string().trim().min(4),
    price: z.number().gte(4).positive(),
});
const loginForm = z.object({
    email: z.email(),
    password: z.string(),
});
export { prospectSchema, loginForm, registrationSchema, formationSchema, };
