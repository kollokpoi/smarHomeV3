import { DataTypes, Model } from "sequelize";
import sequelize from "../sequelize.js";

class CommandExecution extends Model {}

CommandExecution.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },

        success: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        },

        status: DataTypes.INTEGER,

        duration: DataTypes.INTEGER,

        request: {
            type: DataTypes.JSONB,
            defaultValue: {},
        },

        response: {
            type: DataTypes.JSONB,
            defaultValue: {},
        },

        error: DataTypes.TEXT,
    },
    {
        sequelize,
        modelName: "CommandExecution",
    }
);

export default CommandExecution;