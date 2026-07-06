export function status(status) {
    res.statusCode = status;
    return this;
}

export const send = (data) => {
    try {
        res.end(JSON.stringify(data));
    } catch {
        res.end(data);
    }
}