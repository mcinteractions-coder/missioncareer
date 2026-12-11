import type { AdmissionDeadline } from "./admission-deadlines";

// Official pages checked 11 December 2026. Only explicit 2027 application
// closing dates are included, not recurring schedules or offer/enrolment dates.
function entry(
  name: string, country: string, domain: string, intake: string,
  deadline: string, offset: string, zone: string, scope: string,
  sourceUrl: string, officialTime?: string,
): AdmissionDeadline {
  return {
    name, country, domain, intake, deadline, scope, sourceUrl,
    closesAt: `${deadline}T${officialTime ?? "23:59:59"}${offset}`,
    timeNote: officialTime
      ? `Closes ${officialTime.slice(0, 5)} ${zone} (published time).`
      : `Closing time not published; countdown uses end of ${zone} day. Apply earlier.`,
  };
}

const unsw = "https://www.unsw.edu.au/study/international-students/admissions-info";
const rmit = "https://www.rmit.edu.au/study-with-us/international-students/apply-to-rmit-international-students/application-dates";
const uts = "https://www.uts.edu.au/for-students/admissions-entry/application-dates";
const dcu = "https://www.dcu.ie/global/september-intake";
const auckland = "https://www.auckland.ac.nz/en/study/applications-and-admissions/how-to-apply/undergraduate-application-closing-dates.html";

export const VERIFIED_2027_DEADLINES: AdmissionDeadline[] = [
  entry("University of Melbourne", "Australia", "unimelb.edu.au", "July 2027 · Semester 2", "2027-05-31", "+10:00", "Melbourne", "International undergraduate direct applications; late applications subject to places and visa timing.", "https://study.unimelb.edu.au/how-to-apply/undergraduate-study/international-applications/applications"),
  entry("UNSW Sydney", "Australia", "unsw.edu.au", "Feb 2027 · Term 1", "2027-01-14", "+11:00", "Sydney", "Onshore international undergraduate/postgraduate applicants; offshore application deadline has passed. Course capacity may close earlier.", unsw),
  entry("UNSW Sydney", "Australia", "unsw.edu.au", "May 2027 · Term 2", "2027-02-25", "+11:00", "Sydney", "Offshore international undergraduate/postgraduate applicants; course capacity may close earlier.", unsw),
  entry("UNSW Sydney", "Australia", "unsw.edu.au", "May 2027 · Term 2", "2027-04-29", "+10:00", "Sydney", "Onshore international undergraduate/postgraduate applicants; course capacity may close earlier.", unsw),
  entry("UNSW Sydney", "Australia", "unsw.edu.au", "Sept 2027 · Term 3", "2027-06-10", "+10:00", "Sydney", "Offshore international undergraduate/postgraduate applicants; course capacity may close earlier.", unsw),
  entry("UNSW Sydney", "Australia", "unsw.edu.au", "Sept 2027 · Term 3", "2027-08-12", "+10:00", "Sydney", "Onshore international undergraduate/postgraduate applicants; course capacity may close earlier.", unsw),
  entry("RMIT University", "Australia", "rmit.edu.au", "Semester 1 2027 · Pathway", "2027-01-25", "+11:00", "Melbourne", "International Foundation Studies / University Pathways Fast Track only. If an admissions interview is required: complete it by 30 Dec 2026 and accept/pay by 4 Jan 2027.", rmit),
  entry("RMIT University", "Australia", "rmit.edu.au", "Semester 1 2027 · Bachelor", "2027-03-03", "+11:00", "Melbourne", "International bachelor applications with all documents. Psychology (Honours) and late-enrolment-restricted courses differ. Selection tasks, credit and programme changes: 24 Feb; required interviews: 28 Jan; interview applicants accept/pay by 1 Feb.", rmit),
  entry("UTS Sydney", "Australia", "uts.edu.au", "Autumn 2027", "2027-01-31", "+11:00", "Sydney", "Domestic postgraduate applicants only; clinical/health Autumn B courses may have earlier deadlines. Not an international application deadline.", uts),
  entry("UTS Sydney", "Australia", "uts.edu.au", "Spring 2027", "2027-06-27", "+10:00", "Sydney", "Domestic postgraduate applicants only; check course-specific exceptions. Not an international application deadline.", uts),
  entry("UTS Sydney", "Australia", "uts.edu.au", "Summer 2027", "2027-10-31", "+11:00", "Sydney", "Domestic postgraduate applicants only; check course-specific exceptions. Not an international application deadline.", uts),

  entry("Trinity College Dublin", "Ireland", "tcd.ie", "Sept 2027 · Business MSc", "2027-07-31", "+01:00", "Irish Standard Time (UTC+1)", "Trinity Business School MSc programmes only; not a university-wide deadline. Programmes fill on a rolling basis; apply early.", "https://www.tcd.ie/business/programmes/masters-programmes/apply-now/", "23:59:00"),
  entry("Dublin City University", "Ireland", "dcu.ie", "Sept 2027", "2027-07-01", "+01:00", "Dublin", "Non-EU applicants; some courses close earlier or once capacity is reached. Check the course page.", dcu),
  entry("Dublin City University", "Ireland", "dcu.ie", "Sept 2027", "2027-07-31", "+01:00", "Dublin", "Irish and EU applicants; some courses close earlier or once capacity is reached. Check the course page.", dcu),

  entry("University of Auckland", "New Zealand", "auckland.ac.nz", "Semester 1 2027 · Sport", "2027-01-31", "+13:00", "Auckland", "Bachelor of Sport, Health and Physical Education only; other Semester 1 programmes have earlier dates. Late applications depend on places.", auckland),
  entry("University of Auckland", "New Zealand", "auckland.ac.nz", "Semester 2 2027", "2027-06-08", "+12:00", "Auckland", "International undergraduate applicants; only programmes offering Semester 2 entry. Late applications depend on places.", auckland),
  entry("University of Auckland", "New Zealand", "auckland.ac.nz", "Semester 2 2027", "2027-07-04", "+12:00", "Auckland", "Domestic undergraduate applicants; only programmes offering Semester 2 entry. Late applications depend on places.", auckland),
  entry("University of Otago", "New Zealand", "otago.ac.nz", "July 2027 · Semester 2", "2027-04-30", "+12:00", "Dunedin", "International applications for most studies; teaching, oral health, dental technology and some postgraduate programmes have different dates. PhD/thesis-only master's applications are year-round.", "https://www.otago.ac.nz/international/future-students/prepare-for-otago/key-dates-for-new-international-students"),
  entry("Victoria University Wellington", "New Zealand", "wgtn.ac.nz", "Trimester 1 2027", "2027-01-20", "+13:00", "Wellington", "Future domestic students starting a new programme only. Limited-entry, some postgraduate and Teacher Education courses differ; international deadlines are separate.", "https://www.wgtn.ac.nz/study/apply-enrol/dates"),
];