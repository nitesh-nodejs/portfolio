export default async function auth(navigation, _currentPage = "") {
    // console.log("first")
    // if (autoLoading) return;
    // setGetApiResponse({ data: "", statusCode: "", error: "" });

    try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/admin`, {
            method: "GET",
            credentials: "include"
        });

        // console.log(response)
        // if (response.ok) {
        //     console.log("Ok /login", currentPage)
        //     if (currentPage === "login") navigation("/login");
        // } else {
        //     console.log("Not Ok /login", currentPage)
        //     if (currentPage === "adminDashboard") navigation("/login");
        // }
        let data = {};
        try {
            for (const [key, val] of Object.entries(await response.json())) {
                data = { ...data, [key]: val }
            };
            if(data.status_code === 401) {
                navigation("/login");
            } else if(data.status_code === 200) {
                navigation("/admin")
            }
            console.log(data)
        } catch (error2) {
            console.log(error2, "229")
        }
    } catch (error) {
        console.log("error on Get request: ", error)
    }
}