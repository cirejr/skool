import { sql } from "bun";
import { mapPgError, slugify } from "./utils";
export async function getRegistrations() {
    try {
        const rows = await sql `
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
			`;
        return {
            ok: true,
            success: { status: 200, message: "Successful", data: rows },
        };
    }
    catch (e) {
        console.error("getRegistrations failed:", e);
        return {
            ok: false,
            error: {
                status: 400,
                message: "An error occured",
            },
        };
    }
}
export async function submitRegistration(prospectInput, formationSlug) {
    try {
        const [row] = await sql.begin(async (tx) => {
            const [formation] = await tx `SELECT id FROM formations WHERE slug=${formationSlug}`;
            if (!formation) {
                throw new Error("Formation Introuvable!");
            }
            const [prospect] = await tx `
				INSERT INTO prospects ${sql(prospectInput)}
				ON CONFLICT (email)
			 	DO UPDATE SET
					first_name=EXCLUDED.first_name,
					last_name=EXCLUDED.last_name,
					phone=EXCLUDED.phone
				RETURNING id
			`;
            const registrationRow = await tx `
				INSERT INTO registrations (prospect_id, formation_id) VALUES(${prospect.id},${formation.id})
				ON CONFLICT (prospect_id, formation_id) DO NOTHING
    		RETURNING id, prospect_id, formation_id, status, created_at
			`;
            return registrationRow;
        });
        return {
            ok: true,
            success: {
                status: 201,
                data: row,
                message: "successful",
            },
        };
    }
    catch (e) {
        console.error("submitRegistration failed:", e);
        return {
            ok: false,
            error: mapPgError(e),
        };
    }
}
export async function createCourse(input) {
    const slug = slugify(input.title);
    try {
        const [formation] = await sql `
			INSERT INTO formations(title, slug, price) VALUES(${input.title}, ${slug}, ${input.price})
		  RETURNING id, title, slug, price
			`;
        return {
            ok: true,
            success: { status: 201, data: formation, message: "COURSE CREATED!" },
        };
    }
    catch (e) {
        return {
            ok: false,
            error: mapPgError(e),
        };
    }
}
export async function getCourses() {
    try {
        const courses = await sql `SELECT * FROM formations`;
        return {
            ok: true,
            success: {
                data: courses,
                message: "List of Courses",
                status: 200,
            },
        };
    }
    catch (e) {
        return {
            ok: false,
            error: mapPgError(e),
        };
    }
}
export async function getProspects() {
    try {
        const prospects = await sql `
			    SELECT * FROM prospects;
			`;
        return {
            ok: true,
            success: {
                data: prospects,
                status: 200,
                message: "List of Prospects.",
            },
        };
    }
    catch (e) {
        return {
            ok: false,
            error: mapPgError(e),
        };
    }
}
export async function changeStatus(registrationId, status) {
    try {
        const [result] = await sql `
			    UPDATE registrations
							SET status = ${status}
							WHERE id = ${registrationId}
							RETURNING *
			`;
        return {
            ok: true,
            success: {
                data: result,
                message: "STATUS UPDATED",
                status: 201,
            },
        };
    }
    catch (e) {
        return {
            ok: false,
            error: mapPgError(e),
        };
    }
}
