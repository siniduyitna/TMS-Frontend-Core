// 🚀 ከላይ '.js' መጨመርሽን አረጋግጪ (ይህ ለ 'nodenext' ወሳኝ ነው!)
import { isStudent, parseStudent } from "./models/student.model.js";

// Type Guard Test
const data = { id: "STU-001", name: "Hana" };
if (isStudent(data)) {
    console.log(data.name); // 🎯 ኮምፓይለሩ እዚህ ጋር 'data' ትክክለኛ Student መሆኑን አምኗል!
}

// Parse Test
try {
    const student = parseStudent({ id: "STU-001", name: "Hana" });
    console.log(student); // 🎯 ትክክለኛ የ Student ነገር ይመዘገባል
} catch (e) {
    console.error(e);
}