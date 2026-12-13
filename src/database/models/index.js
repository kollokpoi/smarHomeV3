import Device from "./Device.js";
import Command from "./Command.js";
import VoiceCommand from "./VoiceCommand.js";
import CommandExecution from "./CommandExecution.js";
import DeviceState from "./DeviceState.js";


Device.hasMany(Command, {
    foreignKey: "deviceId",
    as: "commands",
    onDelete: "CASCADE",
});


Command.belongsTo(Device, {
    foreignKey: "deviceId",
    as: "device",
});



Command.hasMany(VoiceCommand, {
    foreignKey: "commandId",
    as: "voiceCommands",
    onDelete: "CASCADE",
});


VoiceCommand.belongsTo(Command, {
    foreignKey: "commandId",
    as: "command",
});


Command.hasMany(CommandExecution, {
    foreignKey: "commandId",
    as: "executions",
    onDelete: "CASCADE",
});


CommandExecution.belongsTo(Command, {
    foreignKey: "commandId",
    as: "command",
});


Device.hasOne(DeviceState, {
    foreignKey: "deviceId",
    as: "state",
    onDelete: "CASCADE",
});


DeviceState.belongsTo(Device, {
    foreignKey: "deviceId",
    as: "device",
});



export {
    Device,
    Command,
    VoiceCommand,
    CommandExecution,
    DeviceState,
};