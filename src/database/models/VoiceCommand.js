import { DataTypes, Model } from "sequelize";
import sequelize from "../sequelize.js";

class VoiceCommand extends Model {}

VoiceCommand.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },

        text: {
            type: DataTypes.STRING,
            allowNull: false,
        },

        enabled: {
            type: DataTypes.BOOLEAN,
            defaultValue: true,
        },

        usageCount: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },

        sortOrder: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },
    },
    {
        sequelize,
        modelName: "VoiceCommand",
    }
);

export default VoiceCommand;