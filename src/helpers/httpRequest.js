import axios from 'axios'

export async function httpRequest(config) {
    const {
        method = 'GET',
        url,
        headers = {},
        query,
        body,
        timeout = 10000,
    } = config


    const response = typeof query === 'string' ? await axios({
        method,
        url,
        headers,
        params: new URLSearchParams(query),
        data: body,
        timeout,
        validateStatus: () => true,
    }) : await axios({
        method,
        url,
        headers,
        params: query,
        data: body,
        timeout,
        validateStatus: () => true,
    })

    return {
        status: response.status,
        ok: response.status >= 200 && response.status < 300,
        data: response.data,
    }
}