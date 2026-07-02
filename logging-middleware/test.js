import { setAuthToken } from "./auth.js";
import { Log } from "./loggerMiddleware.js";

// Paste ONLY the access_token here (do not include the word "Bearer")
setAuthToken("PASTE_YOUR_NEW_ACCESS_TOKEN_HERE");

async function testLogger() {
    await Log(
        "backend",
        "info",
        "middleware",
        "Logging middleware test successful."
    );
}

testLogger();