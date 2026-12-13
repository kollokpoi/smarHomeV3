import { Device } from "../database/models/index.js";
import { httpRequest } from "../helpers/httpRequest.js";
import { buildDeviceUrl } from "../helpers/buildDeviceUrl.js";

class DeviceService {
    async ping(id) {

        const device = await Device.findByPk(id);

        if (!device) {
            throw new Error("Device not found");
        }


        device.lastSeenAt = new Date();
        device.isOnline = true;

        await device.save();


        return {
            online: true
        };
    }



    async restart(id) {

        const device = await Device.findByPk(id);

        if (!device) {
            throw new Error("Device not found");
        }

        return true;
    }

    async proxy(id, config) {
        const device = await Device.findByPk(id)
        if (!device) throw new Error('Device not found')
        if (!device.host) throw new Error('Device has no host')

        const url = buildDeviceUrl(device, config.path, config.pathParams)

        try {
            const result = await httpRequest({
                method: config.method,
                url,
                headers: config.headers,
                query: config.query,
                body: config.body,
                timeout: config.timeout,
            })

            return result.ok
                ? result.data
                : {
                    success: false,
                    status: result.status,
                    message: typeof result.data === 'object' && result.data?.message
                        ? result.data.message
                        : `HTTP ${result.status}`,
                    data: result.data,
                }
        } catch (e) {
            if (e.code === 'ECONNABORTED') throw new Error('Proxy request timeout')
            throw new Error(`Proxy request failed: ${e.message}`)
        }
    }
}


export default new DeviceService();