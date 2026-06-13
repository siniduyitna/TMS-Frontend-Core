export function describeCourse(status) {
    switch (status.status) {
        case "DRAFT":
            return `Course draft created by ${status.createdBy} on ${status.createdAt}`;
        case "PUBLISHED":
            return `Course published on ${status.publishedAt}. Syllabus: ${status.syllabus}`;
        case "ACTIVE":
            return `Active with ${status.enrolledCount} students since ${status.startDate}`;
        case "ARCHIVED":
            return `Archived on ${status.archivedAt} with ${status.finalEnrollmentCount} total students`;
        case "CANCELLED":
            return `Course cancelled. Reason: ${status.reason}`;
        default: {
            const _check = status;
            throw new Error(`Unhandled course status: ${JSON.stringify(_check)}`);
        }
    }
}
