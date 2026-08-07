export function validateConquestRequest(iso, nation) {
    if (!iso || typeof iso !== "string")
        return "invalid territory";
    if (!nation)
        return "no nation";
    return null;
}
