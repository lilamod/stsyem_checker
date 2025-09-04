const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const ReportSchema = new Schema({
    machine_id: { 
        type: String, 
        required: true, 
        trim: true 
    },
    os_type: {
        type: String, 
        required: true
    },
    disk_encryption: { 
        type: Boolean,
        required: true 
    },
    os_update: {
        type: Boolean,
        required: true
    },
    antivirus: { 
        type: Boolean, 
        required: true
    },
    sleep_settings: {
        type: Boolean,
        required: true
     },
     last_checkin :{
        type: Date,
        default: Date.now()
     }, 
     status :{
        type: String,
        default: "enable"
     }
},{
    versionKey: false,
    timestamps: true
});

module.exports = mongoose.model("Report", ReportSchema);
