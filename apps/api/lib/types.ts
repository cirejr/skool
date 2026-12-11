import z from "zod"

type RegistrationStatus = "interested" | "confirmed" | "paid"
type Formation = "Web dev" | "Excel"

type ErrorStatus = 400 | 409 | 500

interface MappedError {
  status: ErrorStatus
  message: string
}

const prospectSchema = z.object({
  first_name: z.string().trim().min(2).max(100),
  last_name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(9).max(20),
  email: z.string().trim().toLowerCase().pipe(z.email()),
})

const registrationSchema = z.intersection(
  prospectSchema,
  z.object({
    formation: z.string().trim().min(2).toLowerCase(),
    // Public registrants may only self-report interest or confirmation
    // (e.g. clicked a pricing button); "paid" stays admin-only.
    status: z.enum(["interested", "confirmed"]).optional(),
  })
)

const formationSchema = z.object({
  title: z.string().trim().min(4),
  price: z.number().gte(4).positive(),
})

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  password_hash: string
}

const loginForm = z.object({
  email: z.email(),
  password: z.string(),
})

interface RegistrationData {
  fullName: string
  email: string
  class: string
  phone: string
  status: RegistrationStatus
  formation: Formation
}

type AppData = z.infer<typeof prospectSchema> | RegistrationData

type Result =
  | {
      ok: true
      success: { status: 200 | 201; message: string; data: AppData }
    }
  | {
      ok: false
      error: { status: ErrorStatus; message: string }
    }

export {
  prospectSchema,
  Result,
  User,
  loginForm,
  ErrorStatus,
  registrationSchema,
  formationSchema,
  RegistrationStatus,
  MappedError,
}
