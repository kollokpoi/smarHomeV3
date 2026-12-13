import { DataTypes, Model } from "sequelize";
import sequelize from "../sequelize.js";

class DeviceState extends Model {}

DeviceState.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },

        state: {
            type: DataTypes.JSONB,
            defaultValue: {},
        },
    },
    {
        sequelize,
        modelName: "DeviceState",
    }
);

export default DeviceState;