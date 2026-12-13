import { DataTypes, Model } from "sequelize";
import sequelize from "../sequelize.js";

class Command extends Model {}

Command.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },

        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },

        description: DataTypes.TEXT,

        icon: DataTypes.STRING,

        enabled: {
            type: DataTypes.BOOLEAN,
            defaultValue: true,
        },

        sortOrder: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },

        method: {
            type: DataTypes.ENUM(
                "GET",
                "POST",
                "PUT",
                "PATCH",
                "DELETE",
                "OPTIONS",
                "HEAD"
            ),
            defaultValue: "GET",
        },

        path: {
            type: DataTypes.STRING,
            allowNull: false,
        },

        timeout: {
            type: DataTypes.INTEGER,
            defaultValue: 5000,
        },

        contentType: {
            type: DataTypes.STRING,
            defaultValue: "application/json",
        },

        bodyType: {
            type: DataTypes.ENUM(
                "NONE",
                "JSON",
                "TEXT",
                "FORM",
                "URLENCODED",
                "XML"
            ),
            defaultValue: "NONE",
        },

        headers: {
            type: DataTypes.JSONB,
            defaultValue: {},
        },

        query: {
            type: DataTypes.JSONB,
            defaultValue: {},
        },

        pathParams: {
            type: DataTypes.JSONB,
            defaultValue: {},
        },

        body: {
            type: DataTypes.JSONB,
            defaultValue: {},
        },

        callCount: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },

        lastCalledAt: DataTypes.DATE,

        lastDuration: DataTypes.INTEGER,

        lastStatus: DataTypes.INTEGER,

        lastResponse: DataTypes.JSONB,

        lastError: DataTypes.TEXT,
    },
    {
        sequelize,
        modelName: "Command",
    }
);

export default Command;