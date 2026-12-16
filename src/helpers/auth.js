export default async function auth(navigation, currentPage = "") {
    try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/admin`, {
            method: "GET",
            credentials: "include"
        });

        // Instead of doing simple await response.json() we do these if else block and set custom object of logged in because server at this get
        // request respond nothing so error come that invalid json or unexpected json while for of looping
        let texts = await response.text();
        let data = {};
        if (!texts) {
            data = { status_code: 200, message: "Logged In" }
        } else {
            for (const [key, val] of Object.entries(JSON.parse(texts))) {
                data = { ...data, [key]: val }
            };
        }
        if (data.status_code === 401) {
            if (currentPage === "adminDashboard") {
                navigation("/login");
            }
        }
        if (data.status_code === 200) {
            if (currentPage === "login") {
                navigation("/admin");
            }
        };
    } catch (error) {
        navigation("/error")
        console.log("error on Get request: ", error)
    }
}
