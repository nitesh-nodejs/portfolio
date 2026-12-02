import userInfo from "../private/userInfo.json" with {type: "json"};
import { writeFile } from "node:fs/promises"

async function fetchAdminInformation(password, newPassword = false) {
    const admin = userInfo.find(admin => admin.password === password);
    if (!admin) return { isAdmin: false };

    admin.isAdmin = true;
    if (newPassword) {
        admin.password = newPassword
        await writeFile("../private/privateFile", JSON.stringify(admin))
    }
    return admin;
}

// console.log(await fetchAdminInformation("123q4"))
export { fetchAdminInformation };