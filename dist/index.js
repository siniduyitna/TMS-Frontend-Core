"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// 🚀 ከላይ '.js' መጨመርሽን አረጋግጪ (ይህ ለ 'nodenext' ወሳኝ ነው!)
const student_model_js_1 = require("./models/student.model.js");
// Type Guard Test
const data = { id: "STU-001", name: "Hana" };
if ((0, student_model_js_1.isStudent)(data)) {
    console.log(data.name); // 🎯 ኮምፓይለሩ እዚህ ጋር 'data' ትክክለኛ Student መሆኑን አምኗል!
}
// Parse Test
try {
    const student = (0, student_model_js_1.parseStudent)({ id: "STU-001", name: "Hana" });
    console.log(student); // 🎯 ትክክለኛ የ Student ነገር ይመዘገባል
}
catch (e) {
    console.error(e);
}
