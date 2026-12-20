export default async function auth(navigation, _currentPage = "") {
    try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/admin`, {
            method: "GET",
            credentials: "include"
        });

        if (response.status === 401) {
            navigation("/login");
            return;
        }
    } catch (error) {
        console.log("error on Get request: ", error)
        navigation("/error")
    }
}
