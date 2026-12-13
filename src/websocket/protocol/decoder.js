export function decode(raw) {
    try {
        const data =
            raw.toString();
        return JSON.parse(data);

    } catch(error) {
        return null;
    }
}