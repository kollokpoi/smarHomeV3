export function buildDeviceUrl(device, path, pathParams = []) {
    const port = device.port || 80
    let url = `http://${device.host}:${port}${path}`

    const params = Array.isArray(pathParams)
        ? pathParams
        : Object.entries(pathParams ?? {}).map(([key, value]) => ({ key, value }))

    for (const { key, value } of params) {
        url = url.replace(`:${key}`, encodeURIComponent(value))
    }

    return url
}