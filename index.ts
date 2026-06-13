import { Temporal } from "@js-temporal/polyfill";
import { calculateGrade, AssessmentItem } from "./models/assessment.models.js";
import { describeEnrollment, EnrollmentStatus } from "./models/enrollment.model.js";
import { describeCourse, CourseStatus } from "./models/course.model.js";
import { renderResponse, ApiResponse } from "./models/api-response.model.js";
import { Student } from "./models/student.model.js";

// --- Exercise 4: Assessment Test ---
const quiz: AssessmentItem = { id: "QUIZ-001", kind: "quiz", title: "SQL Basics", correctAnswers: 8, totalQuestions: 10 };
const lab: AssessmentItem = { id: "LAB-001", kind: "lab", title: "REST API Project", functionalityScore: 85, codeQualityScore: 90 };
console.log(`Quiz grade: ${calculateGrade(quiz)}%`);
console.log(`Lab grade: ${calculateGrade(lab)}%`);

// --- Exercise 5: State Machines Test ---
const pending: EnrollmentStatus = { status: "PENDING", requestedAt: Temporal.Now.instant(), studentId: "STU-001", courseId: "CRS-101" };
console.log(describeEnrollment(pending));

const webDev: CourseStatus = { status: "ACTIVE", enrolledCount: 28, startDate: Temporal.PlainDate.from("2026-09-01") };
console.log(describeCourse(webDev));

// --- Exercise 6: Generics Test ---
const studentRes: ApiResponse<Student> = {
  status: "success",
  data: { id: "STU-001", name: "Dawit Bekele", enrollmentDate: Temporal.Now.instant(), gpa: 3.4 },
  fetchedAt: Temporal.Now.instant()
};
console.log(renderResponse(studentRes, (s) => `${s.name} GPA: ${s.gpa ?? "N/A"}`));

// --- Exercise 7: Temporal Math Test ---
const approvedAt = Temporal.Now.instant();
const addisTime = approvedAt.toZonedDateTimeISO("Africa/Addis_Ababa");
const londonTime = approvedAt.toZonedDateTimeISO("Europe/London");
console.log(`Addis: ${addisTime.toPlainTime()}`);
console.log(`London: ${londonTime.toPlainTime()}`);

const courseStart = Temporal.PlainDate.from("2026-09-01");
const today = Temporal.Now.plainDateISO();
const daysUntilStart = today.until(courseStart).total({ unit: "days" });
console.log(`${Math.floor(daysUntilStart)} days until course starts`);