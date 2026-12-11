import { sql } from "bun"
import type * as z from "zod"
import type {
  formationSchema,
  prospectSchema,
  RegistrationStatus,
  Result,
} from "./types"
import { mapPgError, slugify } from "./utils"

export async function getRegistrations(): Promise<Result> {
  try {
    const rows = await sql`
        SELECT
            r.id,
            first_name || ' ' || last_name AS prospect,
            title AS formation,
            price,
            status,
            r.created_at
        FROM registrations r
        INNER JOIN prospects p
            ON r.prospect_id = p.id
        INNER JOIN formations f
            ON r.formation_id = f.id
			`
    return {
      ok: true,
      success: { status: 200, message: "Successful", data: rows },
    }
  } catch (e) {
    console.error("getRegistrations failed:", e)
    return {
      ok: false,
      error: {
        status: 400,
        message: "An error occured",
      },
    }
  }
}

export async function submitRegistration(
  prospectInput: z.infer<typeof prospectSchema>,
  formationSlug: string,
  status: RegistrationStatus = "interested"
): Promise<Result> {
  try {
    const [row] = await sql.begin(async (tx) => {
      const [formation] =
        await tx`SELECT id FROM formations WHERE slug=${formationSlug}`
      if (!formation) {
        throw new Error("Formation Introuvable!")
      }

      const [prospect] = await tx`
				INSERT INTO prospects ${sql(prospectInput)}
				ON CONFLICT (email)
			 	DO UPDATE SET
					first_name=EXCLUDED.first_name,
					last_name=EXCLUDED.last_name,
					phone=EXCLUDED.phone
				RETURNING id
			`

      const registrationRow = await tx`
				INSERT INTO registrations (prospect_id, formation_id, status) VALUES(${prospect.id},${formation.id},${status})
				ON CONFLICT (prospect_id, formation_id) DO UPDATE SET
					status = CASE
						WHEN registrations.status = 'paid' THEN 'paid'
						WHEN EXCLUDED.status = 'confirmed' THEN 'confirmed'
						ELSE registrations.status
					END
    		RETURNING id, prospect_id, formation_id, status, created_at
			`

      return registrationRow
    })
    return {
      ok: true,
      success: {
        status: 201,
        data: row,
        message: "successful",
      },
    }
  } catch (e) {
    console.error("submitRegistration failed:", e)
    return {
      ok: false,
      error: mapPgError(e),
    }
  }
}

export async function createCourse(
  input: z.infer<typeof formationSchema>
): Promise<Result> {
  const slug = slugify(input.title)
  try {
    const [formation] = await sql`
			INSERT INTO formations(title, slug, price) VALUES(${input.title}, ${slug}, ${input.price})
		  RETURNING id, title, slug, price
			`
    return {
      ok: true,
      success: { status: 201, data: formation, message: "COURSE CREATED!" },
    }
  } catch (e) {
    return {
      ok: false,
      error: mapPgError(e),
    }
  }
}

export async function getCourses(): Promise<Result> {
  try {
    const courses = await sql`SELECT * FROM formations`

    return {
      ok: true,
      success: {
        data: courses,
        message: "List of Courses",
        status: 200,
      },
    }
  } catch (e) {
    return {
      ok: false,
      error: mapPgError(e),
    }
  }
}

export async function getProspects(): Promise<Result> {
  try {
    const prospects = await sql`
			    SELECT
					p.*,
					COUNT(r.id)::int AS registration_count,
					COALESCE(array_agg(f.title) FILTER (WHERE f.title IS NOT NULL), '{}') AS formations
				FROM prospects p
				LEFT JOIN registrations r ON r.prospect_id = p.id
				LEFT JOIN formations f ON f.id = r.formation_id
				GROUP BY p.id
				ORDER BY p.created_at DESC;
			`
    return {
      ok: true,
      success: {
        data: prospects,
        status: 200,
        message: "List of Prospects.",
      },
    }
  } catch (e) {
    return {
      ok: false,
      error: mapPgError(e),
    }
  }
}

export async function changeStatus(
  registrationId: string,
  status: RegistrationStatus
): Promise<Result> {
  try {
    const [result] = await sql`
			    UPDATE registrations
							SET status = ${status}
							WHERE id = ${registrationId}
							RETURNING *
			`
    return {
      ok: true,
      success: {
        data: result,
        message: "STATUS UPDATED",
        status: 201,
      },
    }
  } catch (e) {
    return {
      ok: false,
      error: mapPgError(e),
    }
  }
}
