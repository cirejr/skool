const password = import.meta.env.ADMIN_PASS;
const hash = await Bun.password.hash(password, {
    algorithm: "bcrypt",
});
const admin = {
    password_hash: hash,
    first_name: "cire",
    last_name: "junior",
    email: "juniorcireba@gmail.com",
};
async function createAdmin(data) {
    console.log("starting");
    console.log("data:", data);
    try {
        const [result] = await Bun.sql `
		INSERT INTO users ${Bun.sql(data, "password_hash", "first_name", "last_name", "email")}
		RETURNING *
		`;
        console.log(`admin created`, result);
    }
    catch (err) {
        if (err instanceof Error) {
            return err.message;
        }
        console.error("erreur survenue");
    }
}
await createAdmin(admin);
export {};
