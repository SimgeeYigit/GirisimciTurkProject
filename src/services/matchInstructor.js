import instructors from "../mocks/instructors.json";

let usedInstructorIds = [];

export function matchInstructor(branch) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const instructor = instructors.find(
        (i) =>
          i.isAvailable &&
          !usedInstructorIds.includes(i.id) &&
          (!branch || i.branch === branch)
      );

      if (instructor) {
        usedInstructorIds.push(instructor.id);
      }

      resolve(instructor || null);
    }, 1500);
  });
}

export function resetMatching() {
  usedInstructorIds = [];
}
