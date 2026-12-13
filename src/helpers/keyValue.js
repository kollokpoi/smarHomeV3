export function toRecord(pairs) {
    if (!Array.isArray(pairs)) return pairs ?? {} 
    const obj = {}
    for (const { key, value } of pairs) {
        if (key) obj[key] = value
    }
    return obj
}

export function toSearchParams(pairs) {
    if (!Array.isArray(pairs)) {
        return pairs ? new URLSearchParams(pairs).toString() : undefined
    }
    const params = new URLSearchParams()
    for (const { key, value } of pairs) {
        if (key) params.append(key, value)
    }
    return params.toString() || undefined
}

export function toBody(pairs, bodyType) {
    if (!Array.isArray(pairs)) return pairs

    if (bodyType === 'JSON') {
        return toRecord(pairs)
    }

    if (bodyType === 'URLENCODED' || bodyType === 'FORM') {
        const params = new URLSearchParams()
        for (const { key, value } of pairs) {
            if (key) params.append(key, value)
        }
        return params.toString()
    }

    return toRecord(pairs)
}