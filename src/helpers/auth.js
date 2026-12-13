export default async function auth(navigation, currentPage = "") {
    console.log(`currentPage: ${currentPage}`)
    try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/admin`, {
            method: "GET",
            credentials: "include"
        });

        let data = {};
        try {
            for (const [key, val] of Object.entries(await response.json())) {
                data = { ...data, [key]: val }
            };
            console.log("Data14", data);
            if (data.status_code === 401) {
                if (currentPage === "adminDashboard") {
                    // console.log("admin adminDashboard")
                    navigation("/login");
                }
            }
                 if(data.status_code === 200) {
                    if (currentPage === "login") {
                        // console.log("admin triggered")
                        navigation("/admin");
                    }
                };
            } catch (error2) {
                console.log(error2, "229")
            }
        } catch (error) {
            navigation("/error")
            console.log("error on Get request: ", error)
        }
    }
