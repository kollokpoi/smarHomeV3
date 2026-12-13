import { DataTypes, Model } from "sequelize";
import sequelize from "../sequelize.js";

class Device extends Model {}

Device.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },

        hardwareId: {
            type: DataTypes.STRING(100),
            allowNull: true,
            unique: true,
        },

        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },

        description: {
            type: DataTypes.TEXT,
        },

        icon: {
            type: DataTypes.STRING,
        },

        host: {
            type: DataTypes.STRING,
            allowNull: false,
        },

        site: {
            type: DataTypes.STRING,
        },

        port: {
            type: DataTypes.INTEGER,
            defaultValue: 80,
        },

        type: {
            type: DataTypes.ENUM(
                "NONE",
                "BASE",
                "CAMERA",
                "LIGHTER",
            ),
            defaultValue: "BASE",
        },

        sortOrder: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },

        isOnline: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        },

        lastSeenAt: DataTypes.DATE,

        lastCalledAt: DataTypes.DATE,
    },
    {
        sequelize,
        modelName: "Device",
    }
);

export default Device;