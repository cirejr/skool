import { zValidator } from "@hono/zod-validator"
import { sql, password } from "bun"
import { Hono } from "hono"
import { cors } from "hono/cors"
import { jwt, sign } from "hono/jwt"
import type { ContentfulStatusCode } from "hono/utils/http-status"
import type { JWTPayload } from "hono/utils/jwt/types"
import * as z from "zod"
import * as db from "../db"
import {
  getRegistrations,
  submitRegistration,
  createCourse,
  getCourses,
  getProspects,
  changeStatus,
} from "../lib/data"
import { formationSchema, loginForm, registrationSchema } from "../lib/types"
import type { prospectSchema, User } from "../lib/types"

interface Bindings {
  JWT_SECRET: string
  DATABASE_URL: string
}

const app = new Hono<{ Bindings: Bindings }>()

// CORS origins: FRONTEND_URL (comma-separated) for prod, plus the usual
// local Vite origins so direct localhost calls work in dev. NOTE: no
// trailing slash — browsers send Origin without one.
const FRONTEND_ORIGINS = (
  Bun.env.FRONTEND_URL ?? "https://skool-cirejr.netlify.app"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean)
const DEV_ORIGINS = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:4173",
  "http://127.0.0.1:4173",
]

app.use(
  "/api/*",
  cors({
    origin: [...new Set([...FRONTEND_ORIGINS, ...DEV_ORIGINS])],
  })
)

app.get("/api/health", async (c) => {
  const result = await db.query(`SELECT version()`)
  return c.json(result.rows)
})

app.use("api/admin/*", (c, next) => {
  const jwtMiddleware = jwt({
    secret: Bun.env.JWT_SECRET!,
    alg: "HS256",
  })

  return jwtMiddleware(c, next)
})

app.post(
  "/api/auth/sign-in",
  zValidator("json", loginForm, (result, c) => {
    if (!result.success) {
      return c.text(
        `validation errors: ${result.error.issues.map((i) => i.message).join(", ")}`,
        400
      )
    }
  }),
  async (c) => {
    const DUMMY_HASH =
      "$2b$10$QKtMVFfJTM7W9iHNftvY3ucLtRhOkHwWRhxO4EAfRIYN6mSCNaQLm" // bcrypt, cost 10, random input
    const data = c.req.valid("json")
    const users = (await sql`
		    SELECT id, email, password_hash FROM users WHERE email = lower(${data.email})
		`) as Pick<User, "id" | "email" | "password_hash">[]
    const user = users.at(0)
    try {
      const isMatch = await password.verify(
        data.password,
        user?.password_hash ?? DUMMY_HASH
      )
      if (!user || !isMatch) {
        return c.json({ message: "Invalid credentials" }, 401)
      }
    } catch (e) {
      return c.json(
        { message: "An error has occured, Please try again, later!" },
        500
      )
    }

    const payload = {
      sub: user.id,
      exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7,
    } satisfies JWTPayload

    try {
      const accessToken = await sign(payload, Bun.env.JWT_SECRET!, "HS256")
      return c.json({ data: { accessToken, message: "Logged in" } }, 200)
    } catch (e) {
      return c.json(
        { error: "An error has occured, Please try again, later!" },
        500
      )
    }
  }
)

app.get("api/admin/registrations", async (c) => {
  const result = await getRegistrations()
  if (!result.ok) {
    return c.json({ error: result.error.message }, result.error.status)
  }

  return c.json(
    { data: result.success.data, message: result.success.message },
    200
  )
})

app.post(
  "api/register",
  zValidator("json", registrationSchema, (result, c) => {
    if (!result.success) {
      return c.text(
        `validation errors: ${result.error.issues
          .map((i) => {
            return `${i.path.join(", ")} : ${i.code}`
          })
          .join(", ")}`,
        400
      )
    }
  }),
  async (c) => {
    const data = c.req.valid("json")
    const prospect = {
      first_name: data.first_name,
      last_name: data.last_name,
      email: data.email,
      phone: data.phone,
    } satisfies z.infer<typeof prospectSchema>

    const result = await submitRegistration(prospect, data.formation, data.status)
    if (!result.ok) {
      return c.json(
        { error: result.error.message },
        result.error.status as ContentfulStatusCode
      )
    }
    return c.json(
      { data: result.success.data, message: result.success.message },
      201
    )
  }
)

app.get("/api/admin/formations", async (c) => {
  const result = await getCourses()
  if (!result.ok) {
    return c.json({ error: result.error.message }, result.error.status)
  }

  return c.json({ data: result.success.data }, result.success.status)
})

app.post(
  "/api/admin/formations",
  zValidator("json", formationSchema, (result, c) => {
    if (!result.success) {
      return c.text(
        `validation errors: ${result.error.issues
          .map((i) => {
            return `${i.path.join(",")}: ${i.code}`
          })
          .join(",")}`,
        400
      )
    }
  }),
  async (c) => {
    const input = c.req.valid("json")
    console.log("input", input)
    const result = await createCourse(input)
    if (!result.ok) {
      return c.json({ error: result.error }, result.error.status)
    }
    return c.json({ data: result.success.data }, 201)
  }
)

app.get("/api/admin/prospects", async (c) => {
  const result = await getProspects()
  if (!result.ok) {
    return c.json({ error: result.error.message }, result.error.status)
  }

  return c.json(
    { data: result.success.data, message: result.success.message },
    200
  )
})

app.get("/", (c) => {
  return c.text(`Admin Dashboard`)
})

app.patch(
  "/api/admin/registrations/:id/status",
  zValidator(
    "json",
    z.object({ status: z.enum(["interested", "confirmed", "paid"]) }),
    (result, c) => {
      if (!result.success) {
        return c.text(`Validation error`)
      }
    }
  ),
  async (c) => {
    const id = c.req.param("id")
    if (!id) {
      return c.text("Resource not found", 404)
    }
    const status = c.req.valid("json").status
    const result = await changeStatus(id, status)
    if (!result.ok) {
      return c.json(
        {
          error: result.error.message,
        },
        result.error.status
      )
    }
    return c.json(
      { data: result.success.data, message: result.success.message },
      201
    )
  }
)

export default {
  hostname: "0.0.0.0",
  // Render injects PORT; fall back to 8000 for local dev.
  port: Number(Bun.env.PORT ?? 8000),
  fetch: app.fetch,
}
