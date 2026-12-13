import axios from "axios";

import {
    Command,
    Device,
    CommandExecution
} from "../database/models/index.js";


class CommandService {
    async execute(id, payload = {}) {
        const command = await Command.findByPk(id, {
            include: [
                {
                    model: Device,
                    as: "device"
                }
            ]
        });

        if (!command) {
            throw new Error("Command not found");
        }

        const device = command.device;


        if (!device) {
            throw new Error("Device not found");
        }


        const startedAt = new Date();
        let execution = null;


        try {


            const url =
                this.buildUrl(
                    device,
                    command
                );


            const config = {
                method: command.method,
                url,
                headers: command.headers,
                params: command.query,
                data:
                    command.bodyType === "NONE"
                        ? undefined
                        : command.body,

                timeout: command.timeout,
                validateStatus: () => true
            };



            const response =
                await axios(config);

            const finishedAt = new Date();

            const duration =
                finishedAt - startedAt;

            execution =
                await CommandExecution.create({

                    commandId: command.id,
                    success:
                        response.status >= 200 &&
                        response.status < 300,
                    status:
                        response.status,
                    duration,
                    request: config,
                    response:
                        response.data

                });

            await command.update({
                callCount:
                    command.callCount + 1,

                lastCalledAt:
                    finishedAt,

                lastDuration:
                    duration,

                lastStatus:
                    response.status,

                lastResponse:
                    response.data,

                lastError:
                    null
            });

            await device.update({
                lastCalledAt:
                    finishedAt,
                isOnline:
                    true,

                lastSeenAt:
                    finishedAt
            });



            return {
                status:
                    response.status,
                data:
                    response.data,
                duration
            };



        } catch(error) {
            const finishedAt = new Date();
            const duration =
                finishedAt - startedAt;

            await CommandExecution.create({
                commandId: command.id,
                success:false,
                duration,
                request:{
                    error: error.message
                },
                error:
                    error.message
            });


            await command.update({
                callCount:
                    command.callCount + 1,

                lastCalledAt:
                    finishedAt,

                lastDuration:
                    duration,

                lastError:
                    error.message
            });
            throw error;
        }
    }



    buildUrl(device, command) {
        let url =
            `${device.host}`;
        if (device.port) {
            url += `:${device.port}`;
        }

        url += command.path;
        for (
            const [key,value]
            of Object.entries(command.pathParams || {})
        ) {
            url =
                url.replace(
                    `:${key}`,
                    value
                );
        }
        return url;
    }

    async test(id, payload = {}) {
        return this.execute(
            id,
            payload
        );
    }

    async history(id, query = {}) {
        const page =
            Number(query.page) || 1;
        const limit =
            Number(query.limit) || 20;

        return CommandExecution.findAndCountAll({
            where:{
                commandId:id
            },

            order:[
                ["createdAt","DESC"]
            ],
            limit,
            offset:
                (page - 1) * limit
        });
    }
}


export default new CommandService();