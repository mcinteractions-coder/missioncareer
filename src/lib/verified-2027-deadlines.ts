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
  // Germany, France, Singapore, Hong Kong, Switzerland, Japan, Sweden: official pages checked 12 December 2026.
  entry("LMU Munich", "Germany", "lmu.de", "Summer 2027", "2027-01-15", "+01:00", "Munich", "Non-EU applicants without a German entrance qualification (bachelor and master's), and EU/German-qualified applicants for restricted-admission bachelor programmes. Aptitude-test programmes have earlier departmental deadlines.", "https://www.lmu.de/en/study/important-contacts/office-of-the-university-registrar/application-dates-and-deadlines/"),
  entry("LMU Munich", "Germany", "lmu.de", "Summer 2027", "2027-03-31", "+02:00", "Munich", "German/EU/EEA citizens or holders of a German entrance qualification; open-admission and aptitude-test bachelor programmes only.", "https://www.lmu.de/en/study/important-contacts/office-of-the-university-registrar/application-dates-and-deadlines/"),
  entry("LMU Munich", "Germany", "lmu.de", "Summer 2027 · Master's", "2027-04-20", "+02:00", "Munich", "Master's central application for German/EU/EEA citizens or German-qualified applicants; faculty selection deadlines are separate and may be earlier.", "https://www.lmu.de/en/study/important-contacts/office-of-the-university-registrar/application-dates-and-deadlines/"),
  entry("University of Freiburg", "Germany", "uni-freiburg.de", "Summer 2027", "2027-04-08", "+02:00", "Freiburg", "First-semester bachelor programmes with free admission and no special prerequisites; nationality split not stated.", "https://uni-freiburg.de/en/studies/applying/dates-and-deadlines/"),
  entry("University of Freiburg", "Germany", "uni-freiburg.de", "Winter 2027", "2027-07-15", "+02:00", "Freiburg", "Restricted-admission bachelor programmes; nationality split not stated and programme rules may differ.", "https://uni-freiburg.de/en/studies/applying/dates-and-deadlines/"),
  entry("University of Freiburg", "Germany", "uni-freiburg.de", "Winter 2027", "2027-10-07", "+02:00", "Freiburg", "First-semester bachelor programmes with free admission and no special prerequisites; nationality split not stated.", "https://uni-freiburg.de/en/studies/applying/dates-and-deadlines/"),
  entry("University of Stuttgart", "Germany", "uni-stuttgart.de", "Summer 2027 · Master's", "2027-01-15", "+01:00", "Stuttgart", "Master's applications; international, English-taught and continuing-education programmes can differ. Closes at midnight.", "https://www.uni-stuttgart.de/en/university/news/all/Applications-for-the-summer-semester-2027/"),
  entry("Sciences Po", "France", "sciencespo.fr", "Fall 2027 · Master's", "2027-01-08", "+01:00", "Paris", "Two-year master's, domestic procedure (French undergraduate qualification, any nationality). Programme selection required by 16 Dec 2026; dual degrees separate.", "https://www.sciencespo.fr/admissions/en/graduate/domestic-graduate-procedure/"),
  entry("Sciences Po", "France", "sciencespo.fr", "Fall 2027 · Master's", "2027-02-21", "+01:00", "Paris", "Two-year master's, international procedure (foreign higher-education diploma, any nationality); excludes dual degrees and journalism.", "https://www.sciencespo.fr/admissions/en/graduate/international-admissions/deadlines/", "23:59:00"),
  entry("Sciences Po", "France", "sciencespo.fr", "2027 · One-year Master's", "2027-04-04", "+02:00", "Paris", "One-year master's for young professionals; no EU/non-EU split stated.", "https://www.sciencespo.fr/admissions/en/one-year-master/"),
  entry("NUS Singapore", "Singapore", "nus.edu.sg", "Aug 2027", "2027-01-04", "+08:00", "Singapore", "Undergraduate, NUS High School Diploma applicants only.", "https://www.comp.nus.edu.sg/admissions/faq/"),
  entry("NUS Singapore", "Singapore", "nus.edu.sg", "Aug 2027", "2027-02-03", "+08:00", "Singapore", "Undergraduate, Singapore polytechnic diploma applicants only.", "https://www.comp.nus.edu.sg/admissions/faq/"),
  entry("NUS Singapore", "Singapore", "nus.edu.sg", "Aug 2027", "2027-02-17", "+08:00", "Singapore", "Undergraduate, international qualifications (all nationalities) and IB Diploma applicants.", "https://www.comp.nus.edu.sg/admissions/faq/"),
  entry("NUS Singapore", "Singapore", "nus.edu.sg", "Aug 2027", "2027-03-19", "+08:00", "Singapore", "Undergraduate, Singapore-Cambridge GCE A-Level applicants only.", "https://www.comp.nus.edu.sg/admissions/faq/"),
  entry("NTU Singapore", "Singapore", "ntu.edu.sg", "Aug 2027", "2027-01-20", "+08:00", "Singapore", "Undergraduate, NUS High School Diploma applicants only.", "https://www.ntu.edu.sg/admissions/undergraduate/important-links/important-dates"),
  entry("NTU Singapore", "Singapore", "ntu.edu.sg", "Aug 2027", "2027-02-21", "+08:00", "Singapore", "Undergraduate, Singapore polytechnic or equivalent diploma applicants only.", "https://www.ntu.edu.sg/admissions/undergraduate/important-links/important-dates"),
  entry("NTU Singapore", "Singapore", "ntu.edu.sg", "Aug 2027", "2027-03-19", "+08:00", "Singapore", "Undergraduate, Singapore-Cambridge GCE A-Level and IB Diploma applicants. Other international qualifications not confirmed here.", "https://www.ntu.edu.sg/admissions/undergraduate/important-links/important-dates"),
  entry("Chinese University Hong Kong", "Hong Kong", "cuhk.edu.hk", "Sept 2027", "2027-01-07", "+08:00", "Hong Kong", "Undergraduate Year One, non-local applicants with overseas/other qualifications, Regular Round; excludes Mainland Gaokao route.", "https://admission.cuhk.edu.hk/application/overseas-other-qualifications-non-local-international-team/important-dates/"),
  entry("Chinese University Hong Kong", "Hong Kong", "cuhk.edu.hk", "Sept 2027", "2027-01-07", "+08:00", "Hong Kong", "Undergraduate Year One, Non-JUPAS local applicants, Regular Round.", "https://admission.cuhk.edu.hk/application/non-jupas/important-dates/", "23:59:00"),
  entry("ETH Zurich", "Switzerland", "ethz.ch", "Autumn 2027 · Bachelor", "2027-03-31", "+02:00", "Zurich", "Bachelor (except Human Medicine) with a foreign school-leaving qualification, without entrance examination.", "https://www.lehrbetrieb.ethz.ch/eApply/ealogin.view?lang=en", "23:59:00"),
  entry("ETH Zurich", "Switzerland", "ethz.ch", "Autumn 2027 · Bachelor", "2027-04-30", "+02:00", "Zurich", "Bachelor (except Human Medicine) with a Swiss school-leaving qualification only.", "https://www.lehrbetrieb.ethz.ch/eApply/ealogin.view?lang=en", "23:59:00"),
  entry("ETH Zurich", "Switzerland", "ethz.ch", "Autumn 2027 · Master's", "2027-04-30", "+02:00", "Zurich", "Master's for Swiss bachelor degree holders only; the international master's deadline (30 Nov 2026) has passed. Earlier of two published closing times used.", "https://ethz.ch/en/studies/master/application/dates.html", "11:59:00"),
  entry("University of Tokyo", "Japan", "u-tokyo.ac.jp", "April 2027", "2027-02-03", "+09:00", "Tokyo", "Undergraduate general selection via the Japanese Common Test (Japanese-language route); not the English-taught international programme deadline.", "https://www.u-tokyo.ac.jp/ja/admissions/undergraduate/e01_02_01.html"),
  entry("Kyoto University", "Japan", "kyoto-u.ac.jp", "April 2027", "2027-02-03", "+09:00", "Kyoto", "Undergraduate general selection, all faculties, via the Japanese Common Test (Japanese-language route); not an English-taught international deadline.", "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf"),
  entry("KTH Royal Institute", "Sweden", "kth.se", "Aug 2027 · Bachelor", "2027-01-15", "+01:00", "Stockholm", "English-taught bachelor, first round (international and domestic); strongly recommended for applicants needing a residence permit.", "https://www.kth.se/en/studies/bachelor/how-to-apply-for-bachelor-s-studies-1.450312"),
  entry("KTH Royal Institute", "Sweden", "kth.se", "Aug 2027 · Master's", "2027-01-15", "+01:00", "Stockholm", "English-taught master's, standard first round; joint programmes may differ.", "https://www.kth.se/en/studies/master/admissions/how-to-apply-for-masters-studies-1.68487"),
  entry("KTH Royal Institute", "Sweden", "kth.se", "Aug 2027 · Bachelor", "2027-04-15", "+01:00", "Stockholm", "English-taught bachelor, second round, mainly for Swedish/EU/EEA/Swiss applicants (too late for most residence permits).", "https://www.kth.se/en/studies/bachelor/how-to-apply-for-bachelor-s-studies-1.450312"),
  entry("Lund University", "Sweden", "lu.se", "Aug 2027", "2027-01-15", "+01:00", "Lund", "English-taught bachelor and master's, standard international round.", "https://www.lunduniversity.lu.se/study/admission-degree-studies/applying-studies-when-apply/application-checklist"),
];
