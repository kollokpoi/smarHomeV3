import sharp from 'sharp';
import deviceManager from "../../managers/deviceManager.js";
import subscriptionManager from "../../managers/subscriptionManager.js";

const WIDTH = 160;
const HEIGHT = 120;

function rgb565ToRgb888(rgb565Buffer) {
    const pixelCount = WIDTH * HEIGHT;
    const rgb888 = Buffer.allocUnsafe(pixelCount * 3);

    for (let i = 0; i < pixelCount; i++) {
        const pixel = rgb565Buffer.readUInt16LE(i * 2);

        const r = ((pixel >> 11) & 0x1F) * 255 / 31;
        const g = ((pixel >> 5) & 0x3F) * 255 / 63;
        const b = (pixel & 0x1F) * 255 / 31;

        const offset = i * 3;
        rgb888[offset] = r;
        rgb888[offset + 1] = g;
        rgb888[offset + 2] = b;
    }

    return rgb888;
}

export default async function binary(socket, rawBuffer) {
    const deviceId = deviceManager.sockets.get(socket);

    if (!deviceId || !Buffer.isBuffer(rawBuffer)) {
        return;
    }

    if (rawBuffer.length !== WIDTH * HEIGHT * 2) {
        return;
    }

    try {
        const rgbBuffer = rgb565ToRgb888(rawBuffer);

        const jpegBuffer = await sharp(rgbBuffer, {
            raw: {
                width: WIDTH,
                height: HEIGHT,
                channels: 3
            }
        })
            .jpeg({ quality: 80 })
            .toBuffer();

        subscriptionManager.publish(deviceId, {
            type: "event",
            event: "frameUpdate",
            payload: {
                deviceId: deviceId,
                frame: {
                    data: jpegBuffer.toString('base64')
                }
            }
        });
    } catch (err) {
        console.error("Ошибка конвертации кадра в JPEG:", err);
    }
}