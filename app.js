const THREAD_IDS = { CINDY: "cindy", MARIA: "maria", JAMES: "james" };

/** Shown in candidate (mobile) header — recruiter identity */
const RECRUITER_CONTACT = {
  firstName: "Alex",
  fullName: "Alex Wong",
  company: "Wavewood",
};

/** Timestamp shown on candidate landing + thread for first outreach */
const NOW = new Date();
const CANDIDATE_OUTREACH_SENT_AT = new Date(
  NOW.getFullYear(),
  NOW.getMonth(),
  NOW.getDate(),
  15,
  48,
  0,
);

function getStartOfCurrentWeekSunday(baseDate = new Date()) {
  const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
  d.setDate(d.getDate() - d.getDay());
  return d;
}

/** Matches Maria thread: interest is reflected by status + UI, not a separate queued message */
const CANDIDATE_INTEREST_COPY = "I am interested. Happy to continue.";

const ROLE_STORAGE_KEY = "indeed-messaging-prototype-role";

function readPersistedRole() {
  try {
    const v = sessionStorage.getItem(ROLE_STORAGE_KEY);
    if (v === "recruiter" || v === "candidate") {
      return v;
    }
  } catch {
    /* private mode / blocked storage */
  }
  return null;
}

function persistRole(role) {
  try {
    sessionStorage.setItem(ROLE_STORAGE_KEY, role);
  } catch {
    /* ignore */
  }
}

const THREAD_PROFILES = {
  [THREAD_IDS.CINDY]: {
    fullName: "Cindy Garcia",
    firstName: "Cindy",
    headerSubtitle: "Customer Service Representative at Amazon",
    jobCardTitle: "Customer Service Associate",
    jobCardCompany: "Evergreen Delivery Services",
    jobOpportunity: {
      locationShort: "Seattle, WA",
      locationDetail: "Kent, Washington 98101, USA",
      tagPay: "From $15.60 per hour",
      tagSchedule: "Full-time",
      details: [
        "Position: Warehouse Team Member (Full-Time)",
        "Location: Kent, Washington 98101, USA",
        "Pay Rate: {$15.80-$19.75/hr.}",
        "• Base pay is $15.80/hr. Earn additional $2.00/hr. through 4/30/2020",
      ],
      descriptionBlocks: [
        {
          type: "p",
          text: "Evergreen Delivery Services runs the contact center behind our warehouse and last-mile network in the greater Seattle area. In this role you are the voice of our brand—helping customers and drivers track shipments, solve delivery issues, and feel confident that their concerns are documented and followed through.",
        },
        {
          type: "p",
          text: "We care about fearless service: clear communication, calm tone under pressure, and the judgment to know when to escalate. You will use our tools and knowledge base every day, and you will partner with dispatch, warehouse leads, and partner carriers when exceptions happen.",
        },
        {
          type: "h",
          text: "HOW WE WORK",
        },
        {
          type: "p",
          text: "We staff structured shifts across phone, chat, and email. You will follow quality and documentation standards on every contact, capture complete case notes, and stay current on policies—from delivery windows and returns to regional cutoffs and safety rules. Reasonable accommodations may be made for individuals with disabilities to perform the essential functions.",
        },
        {
          type: "p",
          text: "Success looks like strong customer satisfaction, first-contact resolution where possible, and schedule adherence. Training covers tools, compliance, and new launches; leads are available when you need a second pair of eyes on a tough case.",
        },
      ],
    },
    resumeRows: [
      { title: "Customer Service Representative", sub: "Amazon", dates: "December 2015 – Present" },
      { title: "Customer Service Agent", sub: "AGreatCompany", dates: "June 2013 – November 2015" },
      { title: "Bachelor’s in Political Science", sub: "University of Washington", dates: null },
    ],
    phones: [
      { label: "Mobile", number: "(206) 555-0142" },
      { label: "Home", number: "(206) 555-0198" },
    ],
  },
  [THREAD_IDS.MARIA]: {
    fullName: "Maria Santos",
    firstName: "Maria",
    headerSubtitle: "Senior Retail Associate at Target",
    jobCardTitle: "Customer Experience Associate",
    jobCardCompany: "Wavewood",
    jobOpportunity: {
      locationShort: "Seattle, WA",
      locationDetail: "Seattle, Washington 98101, USA",
      tagPay: "From $18.00 per hour",
      tagSchedule: "Full-time",
      details: [
        "Position: Customer Experience Associate (Full-Time)",
        "Location: Seattle, Washington 98101, USA",
        "Pay Rate: {$18.00-$22.50/hr.}",
        "• Includes some evenings and weekends at our Pioneer Square experience center.",
      ],
      descriptionBlocks: [
        {
          type: "p",
          text: "Wavewood’s Customer Experience team brings our brand to life in person and over digital channels. You will host visitors, answer product questions, and help people get unstuck—whether they walked into our Pioneer Square experience center or reached out online.",
        },
        {
          type: "p",
          text: "We value curiosity, hospitality, and follow-through. You will learn our catalog, our service policies, and how to hand off smoothly to specialists when someone needs more than a quick fix.",
        },
        {
          type: "h",
          text: "HOW WE WORK",
        },
        {
          type: "p",
          text: "The role includes some evenings and weekends on a published schedule. You will collaborate with retail, marketing, and support partners, keep the floor and demo areas guest-ready, and use our tools to log feedback that improves the experience for the next visitor.",
        },
      ],
    },
    resumeRows: [
      { title: "Senior Retail Associate", sub: "Target", dates: "2018 – Present" },
      { title: "E-commerce Support Specialist", sub: "Chewy", dates: "2016 – 2018" },
      { title: "Associate’s in Business Administration", sub: "Seattle Central College", dates: null },
    ],
    phones: [
      { label: "Mobile", number: "(425) 555-0311" },
      { label: "Home", number: "(425) 555-0744" },
    ],
  },
  [THREAD_IDS.JAMES]: {
    fullName: "James Okafor",
    firstName: "James",
    headerSubtitle: "Phone & Chat Specialist at Regional Trust Bank",
    jobCardTitle: "Contact Center Representative",
    jobCardCompany: "Lakeside Financial",
    jobOpportunity: {
      locationShort: "Remote (Pacific time)",
      locationDetail: "Remote — Oregon, Washington, or Idaho",
      tagPay: "From $19.25 per hour",
      tagSchedule: "Full-time",
      details: [
        "Position: Contact Center Representative (Full-Time)",
        "Location: Remote — must reside in OR, WA, or ID",
        "Pay Rate: {$19.25-$24.00/hr.}",
        "• Bilingual (English/Spanish) premium available for qualified candidates.",
      ],
      descriptionBlocks: [
        {
          type: "p",
          text: "Lakeside Financial’s contact center supports personal and small-business customers by phone and secure chat. You will help people with balances, transfers, card issues, and straightforward servicing requests—always with an eye on accuracy, privacy, and regulatory requirements.",
        },
        {
          type: "p",
          text: "This is a fully remote role on Pacific-time hours; you must reside in Oregon, Washington, or Idaho. We provide equipment and structured onboarding so you can ramp confidently on our systems and policies.",
        },
        {
          type: "h",
          text: "HOW WE WORK",
        },
        {
          type: "p",
          text: "You will work from documented procedures, verify customer identity on every contact, and escalate fraud or complex cases to specialized teams. Bilingual English/Spanish speakers may qualify for a premium; ask your recruiter for details.",
        },
      ],
    },
    resumeRows: [
      { title: "Phone & Chat Banking Specialist", sub: "Regional Trust Bank", dates: "2019 – Present" },
      { title: "Teller (floating)", sub: "Community Credit Union", dates: "2016 – 2019" },
      { title: "Bachelor’s in Finance", sub: "Portland State University", dates: null },
    ],
    phones: [{ label: "Mobile", number: "(503) 555-0167" }],
  },
};

function candidateOutreachBody(profile) {
  if (!profile) {
    return "";
  }
  return `Hi ${profile.firstName}, I think you will be a great fit for this job opening we have at ${profile.jobCardCompany}. Let me know what you think!`;
}

function buildCandidateJobTeaserFull(profile) {
  const jo = profile?.jobOpportunity;
  if (!jo || !jo.details || jo.details.length === 0) {
    return { teaser: "", fullHtml: "", showReadMore: false };
  }
  const fullText = jo.details.join(" ");
  const maxTeaser = 200;
  const showReadMore = fullText.length > maxTeaser;
  const teaser = showReadMore ? `${fullText.slice(0, maxTeaser).trim()}…` : fullText;
  const fullHtml = jo.details.map((line) => `<p>${escapeHtml(line)}</p>`).join("");
  return { teaser, fullHtml, showReadMore };
}

const CANDIDATE_JOB_FIELD_IDS_LANDING = {
  title: "candidateJobCardTitle",
  company: "candidateJobCardCompany",
  location: "candidateJobCardLocation",
  teaser: "candidateJobCardTeaser",
  full: "candidateJobCardFull",
};

function fillCandidateJobOpportunityFields(ids, profile) {
  if (!profile) {
    return;
  }
  const titleEl = document.getElementById(ids.title);
  const coEl = document.getElementById(ids.company);
  const locEl = document.getElementById(ids.location);
  if (titleEl) {
    titleEl.textContent = profile.jobCardTitle;
  }
  if (coEl) {
    coEl.textContent = profile.jobCardCompany;
  }
  if (locEl && profile.jobOpportunity) {
    locEl.textContent = profile.jobOpportunity.locationShort;
  }

  const { teaser, fullHtml, showReadMore } = buildCandidateJobTeaserFull(profile);
  const teaserEl = document.getElementById(ids.teaser);
  const fullEl = document.getElementById(ids.full);
  if (teaserEl && fullEl) {
    fullEl.innerHTML = fullHtml;
    fullEl.classList.add("hidden");
    teaserEl.textContent = teaser;
    teaserEl.classList.remove("hidden");
  }
}

function syncCandidateLandingFromProfile() {
  if (state.role !== "candidate") {
    return;
  }
  const profile = activeProfile();
  if (!profile) {
    return;
  }

  const noticeName = document.getElementById("candidateConnectNoticeName");
  if (noticeName) {
    noticeName.textContent = RECRUITER_CONTACT.firstName;
  }
  const recruiterLine = document.getElementById("candidateLandingRecruiterLine");
  const timeEl = document.getElementById("candidateLandingMsgTime");
  if (recruiterLine) {
    recruiterLine.textContent = RECRUITER_CONTACT.fullName;
  }
  if (timeEl) {
    timeEl.textContent = formatTime(CANDIDATE_OUTREACH_SENT_AT);
  }
  const bodyEl = document.getElementById("candidateLandingOutreachBody");
  if (bodyEl) {
    bodyEl.textContent = candidateOutreachBody(profile);
  }

  fillCandidateJobOpportunityFields(CANDIDATE_JOB_FIELD_IDS_LANDING, profile);
  const actionsEl = document.getElementById("candidateJobCardActions");
  if (actionsEl) {
    actionsEl.classList.toggle("hidden", state.status !== "Awaiting");
  }
}

const DECLINE_DETAIL_BY_REASON = {
  "Location mismatch": "The location did not match their needs.",
  "Not a fit for role": "The role did not match their needs.",
  "Compensation mismatch": "The compensation did not align with their expectations.",
  "Already accepted another offer": "They have accepted another offer.",
  "I'm not actively looking for a job.": "They are not actively looking for a job.",
  "Job location is not a good fit.": "The job location was not a good fit.",
  "Industry is not a good fit.": "The industry was not a good fit.",
  "Company is not a good fit.": "The company was not a good fit.",
  "Position is not a good fit.": "The position was not a good fit.",
  "Job post appears to be fake/spam": "They reported the job post as fake or spam.",
  "Salary for the job does not meet my expectations": "The salary did not meet their expectations.",
};

function declineDetailSentence(reason) {
  if (!reason) {
    return "They did not share a specific reason.";
  }
  if (DECLINE_DETAIL_BY_REASON[reason]) {
    return DECLINE_DETAIL_BY_REASON[reason];
  }
  if (/another offer/i.test(reason)) {
    return "They have accepted another offer that better matches their schedule.";
  }
  return reason;
}

function declinedCardCopy(fullName, reason) {
  return `${fullName} has declined. ${declineDetailSentence(reason)}`;
}

const threadStates = {
  [THREAD_IDS.CINDY]: {
    status: "Awaiting",
    declineReason: null,
    messages: [],
    scheduleNudgeDismissed: false,
    scheduleInviteSentAt: null,
    scheduleInviteDurationLabel: null,
    scheduleInviteSelectedSlotIndices: null,
    scheduleInviteSelectionsByWeek: {},
    scheduleInviteWeekStartMs: null,
    scheduleInviteNote: null,
    candidateInviteSelectedDateLine: null,
    candidateInviteSelectedTimeLine: null,
    candidateInviteSelectedSlotLabel: null,
    candidateInterviewScheduledCardSentAt: null,
    interviewRescheduleByRecruiterAt: null,
    interviewCanceledByRecruiterAt: null,
    interviewCanceledByCandidateAt: null,
    canceledInterviewDisplayDateLine: null,
    canceledInterviewDisplayTimeLine: null,
    canceledInterviewCardMsgAt: null,
    candidateInterviewArchiveTimeline: [],
    candidateScheduledConfirmationVariant: null,
  },
  [THREAD_IDS.MARIA]: {
    status: "Interested",
    declineReason: null,
    messages: [],
    scheduleNudgeDismissed: false,
    scheduleInviteSentAt: null,
    scheduleInviteDurationLabel: null,
    scheduleInviteSelectedSlotIndices: null,
    scheduleInviteSelectionsByWeek: {},
    scheduleInviteWeekStartMs: null,
    scheduleInviteNote: null,
    candidateInviteSelectedDateLine: null,
    candidateInviteSelectedTimeLine: null,
    candidateInviteSelectedSlotLabel: null,
    candidateInterviewScheduledCardSentAt: null,
    interviewRescheduleByRecruiterAt: null,
    interviewCanceledByRecruiterAt: null,
    interviewCanceledByCandidateAt: null,
    canceledInterviewDisplayDateLine: null,
    canceledInterviewDisplayTimeLine: null,
    canceledInterviewCardMsgAt: null,
    candidateInterviewArchiveTimeline: [],
    candidateScheduledConfirmationVariant: null,
  },
  [THREAD_IDS.JAMES]: {
    status: "Declined",
    declineReason: "Already accepted another offer",
    messages: [],
    scheduleNudgeDismissed: false,
    scheduleInviteSentAt: null,
    scheduleInviteDurationLabel: null,
    scheduleInviteSelectedSlotIndices: null,
    scheduleInviteSelectionsByWeek: {},
    scheduleInviteWeekStartMs: null,
    scheduleInviteNote: null,
    candidateInviteSelectedDateLine: null,
    candidateInviteSelectedTimeLine: null,
    candidateInviteSelectedSlotLabel: null,
    candidateInterviewScheduledCardSentAt: null,
    interviewRescheduleByRecruiterAt: null,
    interviewCanceledByRecruiterAt: null,
    interviewCanceledByCandidateAt: null,
    canceledInterviewDisplayDateLine: null,
    canceledInterviewDisplayTimeLine: null,
    canceledInterviewCardMsgAt: null,
    candidateInterviewArchiveTimeline: [],
    candidateScheduledConfirmationVariant: null,
  },
};

const state = {
  role: readPersistedRole() ?? "recruiter",
  activeThreadId: THREAD_IDS.CINDY,
  status: threadStates[THREAD_IDS.CINDY].status,
  declineReason: threadStates[THREAD_IDS.CINDY].declineReason,
  messages: threadStates[THREAD_IDS.CINDY].messages,
};

function activeProfile() {
  return THREAD_PROFILES[state.activeThreadId];
}

function persistActiveThread() {
  const bucket = threadStates[state.activeThreadId];
  if (!bucket) {
    return;
  }
  bucket.status = state.status;
  bucket.declineReason = state.declineReason;
  bucket.messages = state.messages;
}

function applyThreadProfile() {
  const profile = activeProfile();
  if (!profile) {
    return;
  }
  const nameEl = document.getElementById("convoMainName");
  const titleEl = document.getElementById("convoMainTitle");
  const helloEl = document.getElementById("staticOutreachHello");
  const jobTitleEl = document.getElementById("jobCardTitleStatic");
  const jobCoEl = document.getElementById("jobCardCompanyStatic");
  const modalNameEl = document.getElementById("resumeModalDesc");

  if (nameEl) {
    nameEl.textContent = profile.fullName;
  }
  const candidateHeaderRecruiterName = document.getElementById("candidateHeaderRecruiterName");
  const candidateHeaderCompany = document.getElementById("candidateHeaderCompany");
  if (candidateHeaderRecruiterName) {
    candidateHeaderRecruiterName.textContent = RECRUITER_CONTACT.fullName;
  }
  if (candidateHeaderCompany) {
    candidateHeaderCompany.textContent = RECRUITER_CONTACT.company;
  }
  if (titleEl) {
    titleEl.textContent = profile.headerSubtitle;
  }
  if (helloEl) {
    helloEl.textContent = `Hello ${profile.firstName},`;
  }
  if (jobTitleEl) {
    jobTitleEl.textContent = profile.jobCardTitle;
  }
  if (jobCoEl) {
    jobCoEl.textContent = profile.jobCardCompany;
  }
  const jobDescTitleEl = document.getElementById("jobDescModalJobTitle");
  const jobDescCoEl = document.getElementById("jobDescModalCompany");
  if (jobDescTitleEl) {
    jobDescTitleEl.textContent = profile.jobCardTitle;
  }
  if (jobDescCoEl) {
    jobDescCoEl.textContent = profile.jobCardCompany;
  }
  const jo = profile.jobOpportunity;
  if (jo) {
    const cardLoc = document.getElementById("jobCardLocationStatic");
    if (cardLoc) {
      cardLoc.textContent = jo.locationShort;
    }
    const cardPay = document.getElementById("jobCardTagPayLabel");
    const cardSched = document.getElementById("jobCardTagScheduleLabel");
    if (cardPay) {
      cardPay.textContent = jo.tagPay;
    }
    if (cardSched) {
      cardSched.textContent = jo.tagSchedule;
    }
    jo.details.forEach((line, i) => {
      const row = document.getElementById(`jobCardDetail${i}`);
      if (row) {
        row.textContent = line;
      }
    });
    const mLoc = document.getElementById("jobDescModalLocation");
    if (mLoc) {
      mLoc.textContent = jo.locationShort;
    }
    const mPay = document.getElementById("jobDescModalTagPayLabel");
    const mSched = document.getElementById("jobDescModalTagScheduleLabel");
    if (mPay) {
      mPay.textContent = jo.tagPay;
    }
    if (mSched) {
      mSched.textContent = jo.tagSchedule;
    }
    const modalDetailMax = 4;
    for (let i = 0; i < modalDetailMax; i += 1) {
      const mRow = document.getElementById(`jobDescModalDetail${i}`);
      const line = jo.details[i];
      if (!mRow) {
        continue;
      }
      if (line) {
        mRow.textContent = line;
        mRow.classList.remove("hidden");
      } else {
        mRow.textContent = "";
        mRow.classList.add("hidden");
      }
    }
    const narrativeEl = document.getElementById("jobDescModalNarrative");
    if (narrativeEl) {
      narrativeEl.innerHTML = buildJobDescModalNarrativeHtml(jo.descriptionBlocks);
    }
  } else {
    const mLocEmpty = document.getElementById("jobDescModalLocation");
    if (mLocEmpty) {
      mLocEmpty.textContent = "";
    }
    const mPayEmpty = document.getElementById("jobDescModalTagPayLabel");
    const mSchedEmpty = document.getElementById("jobDescModalTagScheduleLabel");
    if (mPayEmpty) {
      mPayEmpty.textContent = "";
    }
    if (mSchedEmpty) {
      mSchedEmpty.textContent = "";
    }
    for (let i = 0; i < 4; i += 1) {
      const mRowEmpty = document.getElementById(`jobDescModalDetail${i}`);
      if (mRowEmpty) {
        mRowEmpty.textContent = "";
        mRowEmpty.classList.add("hidden");
      }
    }
    const narrativeEmpty = document.getElementById("jobDescModalNarrative");
    if (narrativeEmpty) {
      narrativeEmpty.innerHTML = "";
    }
  }
  if (modalNameEl) {
    modalNameEl.textContent = profile.fullName;
  }

  const interestedSender = document.getElementById("interestedResponseSenderName");
  if (interestedSender) {
    interestedSender.textContent = profile.fullName;
  }
  const declinedSender = document.getElementById("declinedResponseSenderName");
  if (declinedSender) {
    declinedSender.textContent = profile.fullName;
  }

  document.querySelectorAll(".resume-rail .resume-entry .resume-entry__body").forEach((body, i) => {
    const row = profile.resumeRows[i];
    if (!row) {
      return;
    }
    const title = body.querySelector(".resume-entry__title");
    const sub = body.querySelector(".resume-entry__sub");
    const dates = body.querySelector(".resume-entry__dates");
    if (title) {
      title.textContent = row.title;
    }
    if (sub) {
      sub.textContent = row.sub;
    }
    if (dates) {
      if (row.dates) {
        dates.textContent = row.dates;
        dates.classList.remove("hidden");
      } else {
        dates.textContent = "";
        dates.classList.add("hidden");
      }
    }
  });

  syncScheduleModalLabels();

  const inviteBody = document.getElementById("recruiterInterviewInviteBody");
  const bucketForInvite = threadStates[state.activeThreadId];
  const inviteNote = bucketForInvite?.scheduleInviteNote;
  if (inviteBody) {
    if (inviteNote && inviteNote.trim()) {
      inviteBody.textContent = inviteNote.trim();
      inviteBody.classList.remove("hidden");
    } else {
      inviteBody.textContent = "";
      inviteBody.classList.add("hidden");
    }
  }
  const inviteJob = document.getElementById("recruiterInterviewInviteJobTitle");
  const inviteCo = document.getElementById("recruiterInterviewInviteCompany");
  const inviteLoc = document.getElementById("recruiterInterviewInviteLocation");
  if (inviteJob) {
    inviteJob.textContent = profile.jobCardTitle;
  }
  if (inviteCo) {
    inviteCo.textContent = profile.jobCardCompany;
  }
  if (inviteLoc && profile.jobOpportunity) {
    inviteLoc.textContent = profile.jobOpportunity.locationShort;
  }
  const bucket = bucketForInvite;
  const inviteDur = document.getElementById("recruiterInterviewInviteDurationLabel");
  if (inviteDur) {
    inviteDur.textContent = bucket?.scheduleInviteDurationLabel || "30 minutes";
  }
  const inviteTime = document.getElementById("recruiterInterviewInviteTime");
  if (inviteTime) {
    if (bucket?.scheduleInviteSentAt) {
      inviteTime.textContent = formatTime(bucket.scheduleInviteSentAt);
    } else {
      inviteTime.textContent = "10:15 pm";
    }
  }

  const schedMsgTime = document.getElementById("recruiterScheduledConfirmationMsgTime");
  const schedTitle = document.getElementById("recruiterScheduledConfirmationTitle");
  const schedDate = document.getElementById("recruiterScheduledConfirmationDate");
  const schedTimeLine = document.getElementById("recruiterScheduledConfirmationTime");
  if (schedMsgTime) {
    const st = bucket?.candidateInterviewScheduledCardSentAt || bucket?.scheduleInviteSentAt;
    schedMsgTime.textContent = st ? formatTime(st) : "—";
  }
  if (schedTitle && profile) {
    schedTitle.textContent = `Video interview with ${profile.jobCardCompany}`;
  }
  if (schedDate && schedTimeLine) {
    const dateDisp = candidateScheduledDisplayDateLine(bucket);
    const timeDisp = candidateScheduledDisplayTimeLine(bucket);
    const legacy = bucket?.candidateInviteSelectedSlotLabel;
    if (dateDisp) {
      schedDate.textContent = dateDisp;
      schedTimeLine.textContent = timeDisp || "";
    } else if (legacy) {
      schedDate.textContent = legacy;
      schedTimeLine.textContent = "";
    } else {
      schedDate.textContent = "";
      schedTimeLine.textContent = timeDisp || "";
    }
  }

  const schedPillText = document.getElementById("recruiterScheduledConfirmationPillText");
  const schedConfirmRoot = document.getElementById("recruiterInterviewScheduledConfirmation");
  const canceledAny = Boolean(bucket?.interviewCanceledByRecruiterAt || bucket?.interviewCanceledByCandidateAt);
  if (schedPillText) {
    if (canceledAny) {
      schedPillText.textContent = "Canceled";
    } else {
      const isNewTime = bucket?.candidateScheduledConfirmationVariant === "new_time";
      schedPillText.textContent = isNewTime ? "New time Scheduled" : "Interview scheduled";
    }
  }
  if (schedConfirmRoot) {
    const schedCard = schedConfirmRoot.querySelector(".interview-scheduled-card");
    if (schedCard) {
      schedCard.classList.toggle("interview-scheduled-card--canceled", canceledAny);
      schedCard.classList.toggle(
        "interview-scheduled-card--new-time",
        !canceledAny && bucket?.candidateScheduledConfirmationVariant === "new_time",
      );
      schedCard.setAttribute("aria-label", canceledAny ? "Interview canceled" : "Interview scheduled");
    }
    const pill = schedCard?.querySelector(".interview-scheduled-card__pill");
    const pillIconPath = schedCard?.querySelector(".interview-scheduled-card__pill-icon path");
    if (pill) {
      pill.classList.toggle("interview-scheduled-card__pill--canceled", canceledAny);
    }
    if (pillIconPath) {
      pillIconPath.setAttribute("fill", canceledAny ? "#b3261e" : "#137333");
    }
    const schedActions = schedCard?.querySelector(".interview-scheduled-card__actions");
    if (schedActions) {
      schedActions.classList.toggle("hidden", canceledAny);
      schedActions.setAttribute("aria-hidden", canceledAny ? "true" : "false");
    }
  }

  const canMsgTime = document.getElementById("recruiterCanceledScheduledMsgTime");
  const canTitle = document.getElementById("recruiterCanceledScheduledTitle");
  const canDate = document.getElementById("recruiterCanceledScheduledDate");
  const canTime = document.getElementById("recruiterCanceledScheduledTime");
  if (canMsgTime) {
    const ct = bucket?.canceledInterviewCardMsgAt;
    canMsgTime.textContent = ct ? formatTime(ct) : "—";
  }
  if (canTitle && profile) {
    canTitle.textContent = `Video interview with ${profile.jobCardCompany}`;
  }
  if (canDate && canTime) {
    canDate.textContent = bucket?.canceledInterviewDisplayDateLine || "";
    canTime.textContent = bucket?.canceledInterviewDisplayTimeLine || "";
  }
  const candidateCanceledSenderName = document.getElementById("recruiterCandidateCanceledSenderName");
  const candidateCanceledTime = document.getElementById("recruiterCandidateCanceledTime");
  if (candidateCanceledSenderName && profile) {
    candidateCanceledSenderName.textContent = profile.fullName;
  }
  if (candidateCanceledTime) {
    const ct = bucket?.interviewCanceledByCandidateAt;
    candidateCanceledTime.textContent = ct ? formatTime(ct) : "—";
  }

  const rrTitle = document.getElementById("recruiterRescheduleRequestJobTitle");
  const rrCo = document.getElementById("recruiterRescheduleRequestCompany");
  const rrLoc = document.getElementById("recruiterRescheduleRequestLocation");
  const rrDur = document.getElementById("recruiterRescheduleRequestDuration");
  if (rrTitle) {
    rrTitle.textContent = profile.jobCardTitle;
  }
  if (rrCo) {
    rrCo.textContent = profile.jobCardCompany;
  }
  if (rrLoc && profile.jobOpportunity) {
    rrLoc.textContent = profile.jobOpportunity.locationShort;
  }
  if (rrDur) {
    rrDur.textContent = bucket?.scheduleInviteDurationLabel || "30 minutes";
  }
  const rrMsgTime = document.getElementById("recruiterRescheduleRequestMsgTime");
  if (rrMsgTime && bucket?.interviewRescheduleByRecruiterAt) {
    rrMsgTime.textContent = formatTime(bucket.interviewRescheduleByRecruiterAt);
  }

  syncCandidateLandingFromProfile();
}

function recordScheduleInviteSentFromModal() {
  const bucket = threadStates[state.activeThreadId];
  if (!bucket) {
    return;
  }
  bucket.scheduleInviteSentAt = new Date();
  const durSel = document.getElementById("scheduleModalDuration");
  if (durSel && durSel.selectedOptions[0]) {
    bucket.scheduleInviteDurationLabel = durSel.selectedOptions[0].textContent;
  } else {
    bucket.scheduleInviteDurationLabel = "30 minutes";
  }
  const noteRaw = el.scheduleModalMessage ? el.scheduleModalMessage.value.trim() : "";
  bucket.scheduleInviteNote = noteRaw || null;
}

function captureAndStoreScheduleInviteSelection() {
  const bucket = threadStates[state.activeThreadId];
  if (!bucket || !el.scheduleModalBackdrop) {
    return;
  }
  if (!bucket.scheduleInviteSelectionsByWeek) {
    bucket.scheduleInviteSelectionsByWeek = {};
  }
  const indices = [];
  el.scheduleModalBackdrop.querySelectorAll(".schedule-modal__g-slot").forEach((slot, i) => {
    if (slot.classList.contains("schedule-modal__g-slot--selected")) {
      indices.push(i);
    }
  });
  bucket.scheduleInviteSelectedSlotIndices = indices;
  bucket.scheduleInviteWeekStartMs = scheduleModalWeekStart.getTime();
  bucket.scheduleInviteSelectionsByWeek[String(bucket.scheduleInviteWeekStartMs)] = [...indices];
}

function restoreScheduleModalSlotSelection() {
  const bucket = threadStates[state.activeThreadId];
  const weekKey = String(scheduleModalWeekStart.getTime());
  const perWeek = bucket?.scheduleInviteSelectionsByWeek || {};
  const indices =
    perWeek[weekKey] ||
    (bucket?.scheduleInviteWeekStartMs === scheduleModalWeekStart.getTime()
      ? bucket?.scheduleInviteSelectedSlotIndices
      : null);
  if (!el.scheduleModalBackdrop) {
    return;
  }
  if (!indices || indices.length === 0) {
    updateScheduleModalOpeningCount();
    return;
  }
  const slots = el.scheduleModalBackdrop.querySelectorAll(".schedule-modal__g-slot");
  indices.forEach((i) => {
    const slot = slots[i];
    if (!slot || slot.classList.contains("schedule-modal__g-slot--busy")) {
      return;
    }
    slot.classList.add("schedule-modal__g-slot--selected");
    slot.setAttribute("aria-pressed", "true");
  });
  updateScheduleModalOpeningCount();
}

function syncScheduleModalLabels() {
  const profile = activeProfile();
  if (!profile) {
    return;
  }
  const titleEl = document.getElementById("scheduleModalTitle");
  const nameEl = document.getElementById("scheduleModalMessageToName");
  if (titleEl) {
    titleEl.textContent = `Schedule with ${profile.firstName}`;
  }
  if (nameEl) {
    nameEl.textContent = profile.firstName;
  }
}

function updateConvoListSelection() {
  document.querySelectorAll(".convo-list__items [data-thread-id]").forEach((li) => {
    const id = li.dataset.threadId;
    const active = id === state.activeThreadId;
    li.classList.toggle("convo-item--active", active);
    li.setAttribute("aria-selected", active ? "true" : "false");
    li.classList.remove("convo-item--muted");
  });
}

function setActiveThread(id) {
  if (!threadStates[id] || id === state.activeThreadId) {
    return;
  }
  persistActiveThread();
  closeCancelInterviewConfirmModal({ immediate: true });
  closeCandidateCancelInterviewModal({ immediate: true });
  state.activeThreadId = id;
  const next = threadStates[id];
  state.status = next.status;
  state.declineReason = next.declineReason;
  state.messages = next.messages;
  renderThread();
  renderCandidateThread();
  render();
}

function wireConvoListItems() {
  document.querySelectorAll(".convo-list__items [data-thread-id]").forEach((li) => {
    li.addEventListener("click", () => setActiveThread(li.dataset.threadId));
    li.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setActiveThread(li.dataset.threadId);
      }
    });
  });
}

const el = {
  recruiterApp: document.getElementById("recruiterApp"),
  candidateApp: document.getElementById("candidateApp"),
  roleRecruiter: document.getElementById("roleRecruiter"),
  roleCandidate: document.getElementById("roleCandidate"),
  statusChip: document.getElementById("statusChip"),
  statusTimestamp: document.getElementById("statusTimestamp"),
  statusBanner: document.getElementById("statusBanner"),
  statusChipCandidate: document.getElementById("statusChipCandidate"),
  statusTimestampCandidate: document.getElementById("statusTimestampCandidate"),
  statusBannerCandidate: document.getElementById("statusBannerCandidate"),
  actionBar: document.getElementById("actionBar"),
  actionBarCandidate: document.getElementById("actionBarCandidate"),
  thread: document.getElementById("thread"),
  threadCandidate: document.getElementById("threadCandidate"),
  threadCandidateLanding: document.getElementById("candidateLandingThread"),
  composerInput: document.getElementById("composerInput"),
  sendBtn: document.getElementById("sendBtn"),
  recruiterLockFooter: document.getElementById("recruiterLockFooter"),
  recruiterComposer: document.getElementById("recruiterComposer"),
  composerInputCandidate: document.getElementById("composerInputCandidate"),
  sendBtnCandidate: document.getElementById("sendBtnCandidate"),
  interestedTimelineSection: document.getElementById("interestedTimelineSection"),
  recruiterThreadDateLabel: document.getElementById("recruiterThreadDateLabel"),
  recruiterHeaderHotActions: document.getElementById("recruiterHeaderHotActions"),
  recruiterLockTitle: document.getElementById("recruiterLockTitle"),
  recruiterLockSub: document.getElementById("recruiterLockSub"),
  recruiterProtoToolbar: document.getElementById("recruiterProtoToolbar"),
  prototypeDock: document.getElementById("prototypeDock"),
  declineModalBackdrop: document.getElementById("declineModalBackdrop"),
  declineReason: document.getElementById("declineReason"),
  cancelDeclineBtn: document.getElementById("cancelDeclineBtn"),
  confirmDeclineBtn: document.getElementById("confirmDeclineBtn"),
  resumeModalBackdrop: document.getElementById("resumeModalBackdrop"),
  resumeModalCloseBtn: document.getElementById("resumeModalCloseBtn"),
  openResumeModalBtn: document.getElementById("openResumeModalBtn"),
  jobDescModalBackdrop: document.getElementById("jobDescModalBackdrop"),
  jobDescModalCloseBtn: document.getElementById("jobDescModalCloseBtn"),
  openJobDescModalBtn: document.getElementById("openJobDescModalBtn"),
  cancelInterviewConfirmBackdrop: document.getElementById("cancelInterviewConfirmBackdrop"),
  cancelInterviewConfirmCloseBtn: document.getElementById("cancelInterviewConfirmCloseBtn"),
  cancelInterviewConfirmKeepBtn: document.getElementById("cancelInterviewConfirmKeepBtn"),
  cancelInterviewConfirmYesBtn: document.getElementById("cancelInterviewConfirmYesBtn"),
  cancelInterviewConfirmTitle: document.getElementById("cancelInterviewConfirmTitle"),
  candidateCancelInterviewBackdrop: document.getElementById("candidateCancelInterviewBackdrop"),
  candidateCancelInterviewCloseBtn: document.getElementById("candidateCancelInterviewCloseBtn"),
  candidateCancelInterviewForm: document.getElementById("candidateCancelInterviewForm"),
  candidateCancelInterviewDate: document.getElementById("candidateCancelInterviewDate"),
  candidateCancelInterviewTime: document.getElementById("candidateCancelInterviewTime"),
  candidateCancelInterviewTz: document.getElementById("candidateCancelInterviewTz"),
  candidateCancelInterviewComments: document.getElementById("candidateCancelInterviewComments"),
  candidateCancelInterviewCommentsCount: document.getElementById("candidateCancelInterviewCommentsCount"),
  candidateCancelInterviewSubmitBtn: document.getElementById("candidateCancelInterviewSubmitBtn"),
  candidateCancelInterviewRescheduleBtn: document.getElementById("candidateCancelInterviewRescheduleBtn"),
  candidateScheduleInterviewBackdrop: document.getElementById("candidateScheduleInterviewBackdrop"),
  candidateScheduleInterviewCloseBtn: document.getElementById("candidateScheduleInterviewCloseBtn"),
  candidateScheduleInterviewContinueBtn: document.getElementById("candidateScheduleInterviewContinueBtn"),
  candidateScheduleInterviewTz: document.getElementById("candidateScheduleInterviewTz"),
  candidateScheduleInterviewDates: document.getElementById("candidateScheduleInterviewDates"),
  candidateScheduleInterviewDayHeading: document.getElementById("candidateScheduleInterviewDayHeading"),
  candidateScheduleInterviewSlots: document.getElementById("candidateScheduleInterviewSlots"),
  candidateScheduleInterviewEmpty: document.getElementById("candidateScheduleInterviewEmpty"),
  candidateScheduleInterviewSummary: document.getElementById("candidateScheduleInterviewSummary"),
  candidateScheduleInterviewSummaryDate: document.getElementById("candidateScheduleInterviewSummaryDate"),
  candidateScheduleInterviewSummaryTime: document.getElementById("candidateScheduleInterviewSummaryTime"),
  candidateScheduleInterviewSelectBlock: document.getElementById("candidateScheduleInterviewSelectBlock"),
  declineOpportunityModalBackdrop: document.getElementById("declineOpportunityModalBackdrop"),
  declineOpportunityModalCloseBtn: document.getElementById("declineOpportunityModalCloseBtn"),
  declineOpportunityForm: document.getElementById("declineOpportunityForm"),
  declineOpportunityComments: document.getElementById("declineOpportunityComments"),
  declineOpportunityCommentsCount: document.getElementById("declineOpportunityCommentsCount"),
  declineOpportunityCancelBtn: document.getElementById("declineOpportunityCancelBtn"),
  declineOpportunitySubmitBtn: document.getElementById("declineOpportunitySubmitBtn"),
  openPhoneDetailsBtn: document.getElementById("openPhoneDetailsBtn"),
  phoneDetailsModalBackdrop: document.getElementById("phoneDetailsModalBackdrop"),
  phoneDetailsModalCandidate: document.getElementById("phoneDetailsModalCandidate"),
  phoneDetailsModalList: document.getElementById("phoneDetailsModalList"),
  phoneDetailsModalCloseBtn: document.getElementById("phoneDetailsModalCloseBtn"),
  phoneDetailsModalDoneBtn: document.getElementById("phoneDetailsModalDoneBtn"),
  scheduleModalBackdrop: document.getElementById("scheduleModalBackdrop"),
  scheduleModalCloseBtn: document.getElementById("scheduleModalCloseBtn"),
  scheduleModalCancelBtn: document.getElementById("scheduleModalCancelBtn"),
  scheduleModalSendBtn: document.getElementById("scheduleModalSendBtn"),
  scheduleModalMessage: document.getElementById("scheduleModalMessage"),
  scheduleModalWeekPrevBtn: document.getElementById("scheduleModalWeekPrevBtn"),
  scheduleModalWeekNextBtn: document.getElementById("scheduleModalWeekNextBtn"),
  openScheduleModalInviteBtn: document.getElementById("openScheduleModalInviteBtn"),
  recruiterInterestedModule: document.getElementById("recruiterInterestedModule"),
  recruiterInterestedCopy: document.getElementById("recruiterInterestedCopy"),
  scheduleInterviewNudge: document.getElementById("scheduleInterviewNudge"),
  scheduleInterviewNudgeText: document.getElementById("scheduleInterviewNudgeText"),
  scheduleInterviewNudgeClose: document.getElementById("scheduleInterviewNudgeClose"),
  scheduleInterviewNudgeCta: document.getElementById("scheduleInterviewNudgeCta"),
  recruiterDeclinedRow: document.getElementById("recruiterDeclinedRow"),
  recruiterDeclinedCopy: document.getElementById("recruiterDeclinedCopy"),
  recruiterInterviewInviteSent: document.getElementById("recruiterInterviewInviteSent"),
  recruiterInterviewScheduledConfirmation: document.getElementById("recruiterInterviewScheduledConfirmation"),
  recruiterCandidateCanceledNotice: document.getElementById("recruiterCandidateCanceledNotice"),
  recruiterEditAvailabilityBtn: document.getElementById("recruiterEditAvailabilityBtn"),
  recruiterJoinInterviewLobbyBtn: document.getElementById("recruiterJoinInterviewLobbyBtn"),
  recruiterRescheduleInterviewBtn: document.getElementById("recruiterRescheduleInterviewBtn"),
  recruiterCancelInterviewBtn: document.getElementById("recruiterCancelInterviewBtn"),
  recruiterInterviewScheduledCanceled: document.getElementById("recruiterInterviewScheduledCanceled"),
  recruiterInterviewRescheduleRequest: document.getElementById("recruiterInterviewRescheduleRequest"),
  recruiterRescheduleRequestEditBtn: document.getElementById("recruiterRescheduleRequestEditBtn"),
  availabilityToast: document.getElementById("availabilityToast"),
  availabilityToastCloseBtn: document.getElementById("availabilityToastCloseBtn"),
};

let declineTriggerButton = null;
let resumeModalTrigger = null;
let resumeModalCloseTimer = null;
let jobDescModalTrigger = null;
let jobDescModalCloseTimer = null;
let phoneDetailsModalTrigger = null;
let scheduleModalTrigger = null;
let availabilityToastHideTimer = null;
let candidateScheduleInterviewTrigger = null;
let candidateScheduleInterviewCloseTimer = null;
let declineOpportunityModalTrigger = null;
let declineOpportunityModalCloseTimer = null;
let cancelInterviewConfirmModalTrigger = null;
let cancelInterviewConfirmModalCloseTimer = null;
let candidateCancelInterviewTrigger = null;
let candidateCancelInterviewCloseTimer = null;
/** Sunday of the week shown in the schedule modal (local date). */
let scheduleModalWeekStart = getStartOfCurrentWeekSunday();

const SCHEDULE_MODAL_SHORT_MONTH = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const SCHEDULE_MODAL_DAY_ABB = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const SCHEDULE_MODAL_TIME_LABELS = [
  "8:00 AM EST",
  "9:00 AM EST",
  "10:00 AM EST",
  "11:00 AM EST",
  "12:00 PM EST",
  "1:00 PM EST",
  "2:00 PM EST",
];

let candidateScheduleOfferedSlots = [];
let candidateScheduleByDate = new Map();
let candidateScheduleDateKeys = [];
let candidateScheduleActiveDateKey = null;
let candidateScheduleSelectedId = null;

function parseInviteDurationMinutes(label) {
  if (!label) {
    return 30;
  }
  const m = String(label).match(/(\d+)/);
  if (!m) {
    return 30;
  }
  const n = parseInt(m[1], 10);
  if (Number.isNaN(n)) {
    return 30;
  }
  /* Recruiter duration dropdown: 30 / 45 / 60 minutes */
  return Math.min(180, Math.max(30, n));
}

function parseRowStartMinutes(timeLabel) {
  if (!timeLabel) {
    return null;
  }
  const m = String(timeLabel).match(/^(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!m) {
    return null;
  }
  let h = parseInt(m[1], 10);
  const min = parseInt(m[2], 10);
  const ap = m[3].toUpperCase();
  if (ap === "PM" && h !== 12) {
    h += 12;
  }
  if (ap === "AM" && h === 12) {
    h = 0;
  }
  return h * 60 + min;
}

function tzAbbrevFromRowLabel(timeLabel) {
  const m = String(timeLabel || "")
    .trim()
    .match(/\s([A-Z]{2,5})$/i);
  return m ? m[1].toUpperCase() : "EST";
}

function dateKeyFromLocalDate(d) {
  const y = d.getFullYear();
  const mo = String(d.getMonth() + 1).padStart(2, "0");
  const da = String(d.getDate()).padStart(2, "0");
  return `${y}-${mo}-${da}`;
}

function buildOfferedSlotsFromBucket(bucket) {
  if (!bucket) {
    return [];
  }
  const byWeek = bucket.scheduleInviteSelectionsByWeek || {};
  const durationMin = parseInviteDurationMinutes(bucket.scheduleInviteDurationLabel);
  const out = [];

  const weekEntries = Object.entries(byWeek)
    .filter(([, indices]) => Array.isArray(indices) && indices.length > 0)
    .sort((a, b) => Number(a[0]) - Number(b[0]));

  for (const [weekKey, indices] of weekEntries) {
    const weekStartMs = Number(weekKey);
    if (Number.isNaN(weekStartMs)) {
      continue;
    }
    const weekStart = new Date(weekStartMs);
    const sortedIdx = [...indices].sort((a, b) => a - b);
    for (const slotIndex of sortedIdx) {
      const dayIdx = slotIndex % 7;
      const rowIdx = Math.floor(slotIndex / 7);
      const rowLabel = SCHEDULE_MODAL_TIME_LABELS[rowIdx];
      const baseMin = parseRowStartMinutes(rowLabel);
      if (baseMin == null) {
        continue;
      }
      const tzAbbrev = tzAbbrevFromRowLabel(rowLabel);
      const dayDate = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + dayIdx);
      const dateKey = dateKeyFromLocalDate(dayDate);
      const longDayHeading = new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      }).format(dayDate);
      const summaryDateLine = new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }).format(dayDate);
      const tf = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", hour12: true });

      const startTotalMin = baseMin;
      const endTotalMin = baseMin + durationMin;
      const startH = Math.floor(startTotalMin / 60);
      const startM = startTotalMin % 60;
      const endH = Math.floor(endTotalMin / 60);
      const endM = endTotalMin % 60;
      const startDt = new Date(dayDate.getFullYear(), dayDate.getMonth(), dayDate.getDate(), startH, startM, 0, 0);
      const endDt = new Date(dayDate.getFullYear(), dayDate.getMonth(), dayDate.getDate(), endH, endM, 0, 0);
      const rangeLabel = `${tf.format(startDt)} – ${tf.format(endDt)} ${tzAbbrev}`;
      const id = `${weekKey}-${slotIndex}`;
      out.push({
        id,
        dateKey,
        dayDate,
        longDayHeading,
        summaryDateLine,
        summaryTimeLine: rangeLabel,
        radioLabel: rangeLabel,
        sortKey: startDt.getTime(),
      });
    }
  }

  out.sort((a, b) => a.sortKey - b.sortKey);
  return out;
}

function candidateScheduleTimezoneSubtitle() {
  const sample = new Date();
  const optsLong = { hour: "numeric", timeZoneName: "long" };
  const optsShort = { hour: "numeric", timeZoneName: "shortGeneric" };
  const longName =
    new Intl.DateTimeFormat("en-US", optsLong).formatToParts(sample).find((p) => p.type === "timeZoneName")
      ?.value || "";
  const shortName =
    new Intl.DateTimeFormat("en-US", optsShort).formatToParts(sample).find((p) => p.type === "timeZoneName")
      ?.value || "";
  if (longName && shortName) {
    return `${longName} (${shortName})`;
  }
  return longName || shortName || "Local time";
}

function groupCandidateSlotsByDate(slots) {
  const map = new Map();
  for (const s of slots) {
    if (!map.has(s.dateKey)) {
      map.set(s.dateKey, []);
    }
    map.get(s.dateKey).push(s);
  }
  return map;
}

function renderCandidateScheduleInterviewDatePills() {
  if (!el.candidateScheduleInterviewDates) {
    return;
  }
  el.candidateScheduleInterviewDates.innerHTML = "";
  for (const key of candidateScheduleDateKeys) {
    const first = candidateScheduleByDate.get(key)[0];
    const d = first.dayDate;
    const dayAbb = SCHEDULE_MODAL_DAY_ABB[d.getDay()];
    const sm = SCHEDULE_MODAL_SHORT_MONTH[d.getMonth()];
    const num = String(d.getDate()).padStart(2, "0");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "candidate-schedule-interview__date-pill";
    btn.dataset.candidateScheduleDate = key;
    if (key === candidateScheduleActiveDateKey) {
      btn.classList.add("candidate-schedule-interview__date-pill--active");
    }
    btn.innerHTML = `<span class="candidate-schedule-interview__date-pill-day">${escapeHtml(dayAbb)}</span><span class="candidate-schedule-interview__date-pill-date">${escapeHtml(
      `${sm} ${num}`,
    )}</span>`;
    el.candidateScheduleInterviewDates.appendChild(btn);
  }
}

function renderCandidateScheduleInterviewSlotRadios() {
  if (!el.candidateScheduleInterviewSlots || !el.candidateScheduleInterviewDayHeading) {
    return;
  }
  el.candidateScheduleInterviewSlots.innerHTML = "";
  if (!candidateScheduleActiveDateKey) {
    el.candidateScheduleInterviewDayHeading.textContent = "";
    return;
  }
  const daySlots = candidateScheduleByDate.get(candidateScheduleActiveDateKey) || [];
  el.candidateScheduleInterviewDayHeading.textContent = daySlots[0]?.longDayHeading || "";

  for (const s of daySlots) {
    const row = document.createElement("label");
    row.className = "candidate-schedule-interview__slot";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "candidateScheduleSlot";
    input.value = s.id;
    input.className = "candidate-schedule-interview__slot-input";
    if (s.id === candidateScheduleSelectedId) {
      input.checked = true;
    }
    const span = document.createElement("span");
    span.className = "candidate-schedule-interview__slot-label";
    span.textContent = s.radioLabel;
    row.appendChild(input);
    row.appendChild(span);
    el.candidateScheduleInterviewSlots.appendChild(row);
  }
}

function syncCandidateScheduleInterviewSummary() {
  if (!el.candidateScheduleInterviewSummary) {
    return;
  }
  const slot = candidateScheduleOfferedSlots.find((s) => s.id === candidateScheduleSelectedId);
  if (!slot) {
    el.candidateScheduleInterviewSummary.classList.add("hidden");
    return;
  }
  el.candidateScheduleInterviewSummary.classList.remove("hidden");
  if (el.candidateScheduleInterviewSummaryDate) {
    el.candidateScheduleInterviewSummaryDate.textContent = slot.summaryDateLine;
  }
  if (el.candidateScheduleInterviewSummaryTime) {
    el.candidateScheduleInterviewSummaryTime.textContent = slot.summaryTimeLine;
  }
}

function setCandidateScheduleInterviewActiveDate(dateKey) {
  if (!candidateScheduleByDate.has(dateKey)) {
    return;
  }
  candidateScheduleActiveDateKey = dateKey;
  const daySlots = candidateScheduleByDate.get(dateKey) || [];
  if (!daySlots.some((s) => s.id === candidateScheduleSelectedId)) {
    candidateScheduleSelectedId = daySlots[0]?.id || null;
  }
  renderCandidateScheduleInterviewDatePills();
  renderCandidateScheduleInterviewSlotRadios();
  syncCandidateScheduleInterviewSummary();
}

function populateCandidateScheduleInterviewModal() {
  const bucket = threadStates[state.activeThreadId];
  candidateScheduleOfferedSlots = buildOfferedSlotsFromBucket(bucket);
  candidateScheduleByDate = groupCandidateSlotsByDate(candidateScheduleOfferedSlots);
  candidateScheduleDateKeys = [...candidateScheduleByDate.keys()].sort();

  if (el.candidateScheduleInterviewTz) {
    el.candidateScheduleInterviewTz.textContent = candidateScheduleTimezoneSubtitle();
  }

  const empty = candidateScheduleDateKeys.length === 0;
  if (el.candidateScheduleInterviewSelectBlock) {
    el.candidateScheduleInterviewSelectBlock.classList.toggle("hidden", empty);
  }
  if (el.candidateScheduleInterviewEmpty) {
    el.candidateScheduleInterviewEmpty.classList.toggle("hidden", !empty);
  }
  if (el.candidateScheduleInterviewSlots) {
    el.candidateScheduleInterviewSlots.classList.toggle("hidden", empty);
  }
  if (el.candidateScheduleInterviewDates) {
    el.candidateScheduleInterviewDates.closest(".candidate-schedule-interview__date-row")?.classList.toggle("hidden", empty);
  }
  if (el.candidateScheduleInterviewDayHeading) {
    el.candidateScheduleInterviewDayHeading.classList.toggle("hidden", empty);
  }
  if (el.candidateScheduleInterviewContinueBtn) {
    el.candidateScheduleInterviewContinueBtn.disabled = empty;
  }

  if (empty) {
    candidateScheduleActiveDateKey = null;
    candidateScheduleSelectedId = null;
    if (el.candidateScheduleInterviewDayHeading) {
      el.candidateScheduleInterviewDayHeading.textContent = "";
    }
    if (el.candidateScheduleInterviewSummary) {
      el.candidateScheduleInterviewSummary.classList.add("hidden");
    }
    return;
  }

  candidateScheduleActiveDateKey = candidateScheduleDateKeys[0];
  const firstSlots = candidateScheduleByDate.get(candidateScheduleActiveDateKey) || [];
  candidateScheduleSelectedId = firstSlots[0]?.id || null;
  renderCandidateScheduleInterviewDatePills();
  renderCandidateScheduleInterviewSlotRadios();
  syncCandidateScheduleInterviewSummary();
}

function openCandidateScheduleInterviewModal(triggerButton) {
  if (!el.candidateScheduleInterviewBackdrop) {
    return;
  }
  if (candidateScheduleInterviewCloseTimer != null) {
    window.clearTimeout(candidateScheduleInterviewCloseTimer);
    candidateScheduleInterviewCloseTimer = null;
  }
  candidateScheduleInterviewTrigger = triggerButton != null ? triggerButton : document.activeElement;
  if (state.role === "candidate" && el.candidateApp) {
    const rect = el.candidateApp.getBoundingClientRect();
    const topOffset = 66;
    const top = Math.round(rect.top + topOffset);
    const left = Math.round(rect.left);
    const width = Math.round(rect.width);
    const height = Math.max(0, Math.round(rect.height - topOffset));
    el.candidateScheduleInterviewBackdrop.classList.add("resume-modal-backdrop--candidate-framed");
    el.candidateScheduleInterviewBackdrop.style.setProperty("--resume-frame-top", `${top}px`);
    el.candidateScheduleInterviewBackdrop.style.setProperty("--resume-frame-left", `${left}px`);
    el.candidateScheduleInterviewBackdrop.style.setProperty("--resume-frame-width", `${width}px`);
    el.candidateScheduleInterviewBackdrop.style.setProperty("--resume-frame-height", `${height}px`);
  } else {
    el.candidateScheduleInterviewBackdrop.classList.remove("resume-modal-backdrop--candidate-framed");
    el.candidateScheduleInterviewBackdrop.style.removeProperty("--resume-frame-top");
    el.candidateScheduleInterviewBackdrop.style.removeProperty("--resume-frame-left");
    el.candidateScheduleInterviewBackdrop.style.removeProperty("--resume-frame-width");
    el.candidateScheduleInterviewBackdrop.style.removeProperty("--resume-frame-height");
  }
  populateCandidateScheduleInterviewModal();
  el.candidateScheduleInterviewBackdrop.classList.remove("hidden");
  window.requestAnimationFrame(() => {
    if (el.candidateScheduleInterviewBackdrop) {
      el.candidateScheduleInterviewBackdrop.classList.add("is-open");
    }
  });
  el.candidateScheduleInterviewBackdrop.setAttribute("aria-hidden", "false");
  document.addEventListener("keydown", trapCandidateScheduleInterviewKeyboard);
  if (el.candidateScheduleInterviewCloseBtn) {
    el.candidateScheduleInterviewCloseBtn.focus();
  }
}

function closeCandidateScheduleInterviewModal(options) {
  const immediate = Boolean(options && options.immediate);
  if (!el.candidateScheduleInterviewBackdrop) {
    return;
  }
  el.candidateScheduleInterviewBackdrop.classList.remove("is-open");
  el.candidateScheduleInterviewBackdrop.setAttribute("aria-hidden", "true");
  document.removeEventListener("keydown", trapCandidateScheduleInterviewKeyboard);
  if (candidateScheduleInterviewCloseTimer != null) {
    window.clearTimeout(candidateScheduleInterviewCloseTimer);
  }
  const finishHide = () => {
    if (el.candidateScheduleInterviewBackdrop && !el.candidateScheduleInterviewBackdrop.classList.contains("is-open")) {
      el.candidateScheduleInterviewBackdrop.classList.add("hidden");
      el.candidateScheduleInterviewBackdrop.classList.remove("resume-modal-backdrop--candidate-framed");
      el.candidateScheduleInterviewBackdrop.style.removeProperty("--resume-frame-top");
      el.candidateScheduleInterviewBackdrop.style.removeProperty("--resume-frame-left");
      el.candidateScheduleInterviewBackdrop.style.removeProperty("--resume-frame-width");
      el.candidateScheduleInterviewBackdrop.style.removeProperty("--resume-frame-height");
    }
    candidateScheduleInterviewCloseTimer = null;
  };
  if (immediate) {
    finishHide();
  } else {
    candidateScheduleInterviewCloseTimer = window.setTimeout(finishHide, 320);
  }
  const returnEl = candidateScheduleInterviewTrigger;
  candidateScheduleInterviewTrigger = null;
  if (returnEl && typeof returnEl.focus === "function") {
    returnEl.focus();
  }
}

function candidateScheduleInterviewFocusables() {
  const root = el.candidateScheduleInterviewBackdrop?.querySelector(".candidate-schedule-interview");
  if (!root) {
    return [];
  }
  return Array.from(root.querySelectorAll("button, [href], input, select, textarea")).filter(
    (node) => !node.disabled && node.getAttribute("type") !== "hidden",
  );
}

function trapCandidateScheduleInterviewKeyboard(event) {
  if (
    !el.candidateScheduleInterviewBackdrop ||
    el.candidateScheduleInterviewBackdrop.classList.contains("hidden")
  ) {
    return;
  }

  if (event.key === "Escape") {
    event.preventDefault();
    closeCandidateScheduleInterviewModal();
    return;
  }

  if (event.key !== "Tab") {
    return;
  }

  const focusables = candidateScheduleInterviewFocusables();
  if (focusables.length === 0) {
    return;
  }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function onCandidateScheduleInterviewContinue() {
  const bucket = threadStates[state.activeThreadId];
  if (!bucket) {
    return;
  }
  const slot = candidateScheduleOfferedSlots.find((s) => s.id === candidateScheduleSelectedId);
  if (!slot) {
    return;
  }

  const hadPriorSelection = Boolean(
    (bucket.candidateInviteSelectedDateLine && bucket.candidateInviteSelectedTimeLine) ||
      bucket.candidateInviteSelectedSlotLabel,
  );
  const rescheduleFromRecruiterPending = Boolean(bucket.interviewRescheduleByRecruiterAt);

  if (hadPriorSelection && !rescheduleFromRecruiterPending) {
    const dateDisp = candidateScheduledDisplayDateLine(bucket);
    const timeDisp = candidateScheduledDisplayTimeLine(bucket);
    const legacy = bucket.candidateInviteSelectedSlotLabel || "";
    const schedMsgAt = bucket.candidateInterviewScheduledCardSentAt || bucket.scheduleInviteSentAt;
    if (!bucket.candidateInterviewArchiveTimeline) {
      bucket.candidateInterviewArchiveTimeline = [];
    }
    bucket.candidateInterviewArchiveTimeline.push({
      kind: "prior_scheduled_canceled",
      scheduledCanceled: {
        displayDate: dateDisp,
        displayTime: timeDisp || "",
        legacyLine: legacy,
        msgAtMs: schedMsgAt ? new Date(schedMsgAt).getTime() : null,
      },
    });
    bucket.candidateScheduledConfirmationVariant = "new_time";
  } else {
    bucket.candidateScheduledConfirmationVariant = "standard";
  }

  if (rescheduleFromRecruiterPending) {
    if (!bucket.candidateInterviewArchiveTimeline) {
      bucket.candidateInterviewArchiveTimeline = [];
    }
    const p = activeProfile();
    if (p) {
      bucket.candidateInterviewArchiveTimeline.push({
        kind: "reschedule_used",
        fr: {
          jobTitle: p.jobCardTitle,
          jobCompany: p.jobCardCompany,
          locationShort: p.jobOpportunity?.locationShort || "",
          durationLabel: bucket.scheduleInviteDurationLabel || "30 minutes",
        },
      });
    }
  }
  bucket.interviewRescheduleByRecruiterAt = null;
  bucket.interviewCanceledByRecruiterAt = null;
  bucket.interviewCanceledByCandidateAt = null;
  bucket.canceledInterviewDisplayDateLine = null;
  bucket.canceledInterviewDisplayTimeLine = null;
  bucket.canceledInterviewCardMsgAt = null;

  bucket.candidateInviteSelectedDateLine = slot.summaryDateLine;
  bucket.candidateInviteSelectedTimeLine = slot.summaryTimeLine;
  bucket.candidateInviteSelectedSlotLabel = null;
  bucket.candidateInterviewScheduledCardSentAt = new Date();
  closeCandidateScheduleInterviewModal();
  render();
  scrollCandidateLandingToBottom();
}

function renderScheduleModalCalendarWeek() {
  const backdrop = el.scheduleModalBackdrop;
  if (!backdrop) {
    return;
  }
  const labelEl = document.getElementById("scheduleModalWeekLabel");
  const heads = backdrop.querySelectorAll(".schedule-modal__grid .schedule-modal__g-head");
  if (heads.length !== 7) {
    return;
  }

  const start = scheduleModalWeekStart;
  const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6);

  if (labelEl) {
    const sm = SCHEDULE_MODAL_SHORT_MONTH[start.getMonth()];
    const sd = start.getDate();
    const sy = start.getFullYear();
    const em = SCHEDULE_MODAL_SHORT_MONTH[end.getMonth()];
    const ed = end.getDate();
    const ey = end.getFullYear();
    if (sm === em && sy === ey) {
      labelEl.textContent = `Week of ${sm} ${sd} – ${ed}, ${sy}`;
    } else if (sy === ey) {
      labelEl.textContent = `Week of ${sm} ${sd} – ${em} ${ed}, ${sy}`;
    } else {
      labelEl.textContent = `Week of ${sm} ${sd}, ${sy} – ${em} ${ed}, ${ey}`;
    }
  }

  heads.forEach((cell, i) => {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const dn = SCHEDULE_MODAL_DAY_ABB[d.getDay()];
    const num = d.getDate();
    cell.innerHTML = `${dn}<br />${num}`;
  });
}

function shiftScheduleModalWeek(deltaWeeks) {
  // Persist current week picks before moving to a different week.
  captureAndStoreScheduleInviteSelection();
  scheduleModalWeekStart.setDate(scheduleModalWeekStart.getDate() + deltaWeeks * 7);
  renderScheduleModalCalendarWeek();
  resetScheduleModalAvailability();
  restoreScheduleModalSlotSelection();
}

function formatTime(date) {
  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

function formatDateLong(date) {
  return new Intl.DateTimeFormat(undefined, {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function formatDateShort(date) {
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
  }).format(date);
}

function syncConvoListDates() {
  const today = new Date();
  const base = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const byThread = {
    [THREAD_IDS.CINDY]: new Date(base),
    [THREAD_IDS.MARIA]: new Date(base.getFullYear(), base.getMonth(), base.getDate() - 1),
    [THREAD_IDS.JAMES]: new Date(base.getFullYear(), base.getMonth(), base.getDate() - 4),
  };

  document.querySelectorAll(".convo-list__items [data-thread-id]").forEach((li) => {
    const id = li.dataset.threadId;
    const d = byThread[id];
    if (!d) {
      return;
    }
    const dateEl = li.querySelector(".convo-item__date");
    if (dateEl) {
      dateEl.textContent = formatDateShort(d);
    }
  });
}

function updateStatus(nextStatus, reason) {
  state.status = nextStatus;
  if (reason) {
    state.declineReason = reason;
  }
  const now = new Date();
  const ts = `Last updated: ${formatTime(now)}`;
  if (el.statusTimestamp) {
    el.statusTimestamp.textContent = ts;
  }
  el.statusTimestampCandidate.textContent = ts;
}

function bannerText() {
  if (state.status === "Awaiting") {
    return "Candidate has not responded yet.";
  }
  if (state.status === "Interested") {
    return "Candidate is interested. Recruiter can schedule next steps.";
  }
  if (state.status === "Scheduled") {
    return "Interview has been scheduled.";
  }
  return `Candidate declined (${state.declineReason}). Recruiter composer is locked.`;
}

function bannerTextCandidate() {
  if (state.status === "Awaiting") {
    return "Reply below to confirm interest or decline.";
  }
  if (state.status === "Interested") {
    return "You expressed interest. The recruiter can message you next.";
  }
  if (state.status === "Scheduled") {
    return "Interview scheduled.";
  }
  return "This chat has ended. You can't message this recruiter.";
}

function controlsForRole() {
  if (state.role === "candidate" && state.status === "Awaiting") {
    return [
      { id: "interested", label: "Mark Interested", kind: "primary" },
      { id: "decline", label: "Decline", kind: "danger" },
    ];
  }
  return [];
}

function pushMessage(author, text) {
  state.messages.push({ author, text, sentAt: new Date() });
  renderThread();
  renderCandidateThread();
  persistActiveThread();
}

const THREAD_MSG_AVATAR_PATH =
  "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z";

function threadMessageAvatarHtml() {
  return `<div class="message-card__avatar message-card__avatar--photo" aria-hidden="true">
    <svg class="message-card__avatar-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path fill="#595959" d="${THREAD_MSG_AVATAR_PATH}" />
    </svg>
  </div>`;
}

function buildThreadMessageMarkup(author, senderLabel, timeLabel, text) {
  const isCandidate = author === "candidate";
  const nameClass = isCandidate ? "message-card__peer" : "message-card__you";
  const bodyHtml = escapeHtml(text).replace(/\n/g, "<br />");
  const bodySection = `<div class="message-card__body thread-dynamic-msg__body"><p class="thread-dynamic-msg__text">${bodyHtml}</p></div>`;
  return `<div class="message-thread-block thread-dynamic-msg" role="article">
  <div class="message-thread-block__inner">
    ${threadMessageAvatarHtml()}
    <div class="message-thread-block__content">
      <div class="message-card__sender">
        <span class="${nameClass}">${escapeHtml(senderLabel)}</span>
        <span class="message-card__dot" aria-hidden="true">•</span>
        <span class="message-card__time">${timeLabel}</span>
      </div>
      ${bodySection}
    </div>
  </div>
</div>`;
}

function buildThreadSkeletonMarkup() {
  return `<div class="message-thread-block thread-dynamic-msg thread-dynamic-msg--loading" aria-busy="true">
  <div class="message-thread-block__inner">
    ${threadMessageAvatarHtml()}
    <div class="message-thread-block__content message-thread-block__content--candidate-msg">
      <div class="thread-dynamic-msg__skeleton-bar skeleton"></div>
    </div>
  </div>
</div>`;
}

function appendThreadMessageFromMarkup(container, markup) {
  const tmp = document.createElement("div");
  tmp.innerHTML = markup.trim();
  const root = tmp.firstElementChild;
  if (root) {
    container.appendChild(root);
  }
}

function renderRecruiterPriorScheduledArchive() {
  const host = document.getElementById("recruiterInterviewPriorScheduledArchive");
  if (!host) {
    return;
  }
  host.innerHTML = "";
  if (state.status !== "Scheduled") {
    return;
  }
  const bucket = threadStates[state.activeThreadId];
  if (!bucket) {
    return;
  }
  const profile = activeProfile();
  if (!profile) {
    return;
  }
  for (const entry of bucket.candidateInterviewArchiveTimeline || []) {
    if (entry.kind === "prior_scheduled_canceled" && entry.scheduledCanceled) {
      appendThreadMessageFromMarkup(
        host,
        buildRecruiterArchivedScheduledCanceledMarkup(entry.scheduledCanceled, profile),
      );
    }
  }
}

function renderThread() {
  el.thread.innerHTML = "";
  const profile = activeProfile();
  const candidateName = profile ? profile.fullName : "Candidate";
  state.messages.forEach((msg) => {
    if (msg.author === "candidate" && isCandidateInterestMessage(msg.text)) {
      return;
    }
    if (msg.author === "candidate" && isProtoCandidateDeclineBubble(msg.text)) {
      return;
    }
    const label = msg.author === "recruiter" ? "You" : candidateName;
    appendThreadMessageFromMarkup(el.thread, buildThreadMessageMarkup(msg.author, label, formatTime(msg.sentAt), msg.text));
  });
  window.requestAnimationFrame(() => {
    if (!el.thread || el.thread.classList.contains("hidden")) {
      return;
    }
    el.thread.scrollTo({
      top: el.thread.scrollHeight,
      behavior: "smooth",
    });
  });
}

function escapeHtml(s) {
  const d = document.createElement("div");
  d.textContent = s;
  return d.innerHTML;
}

function buildJobDescModalNarrativeHtml(blocks) {
  if (!blocks || blocks.length === 0) {
    return "";
  }
  return blocks
    .map((b) => {
      if (b.type === "h") {
        return `<p class="job-desc-modal__copy job-desc-modal__copy--section-head">${escapeHtml(b.text)}</p>`;
      }
      return `<p class="job-desc-modal__copy">${escapeHtml(b.text)}</p>`;
    })
    .join("");
}

function isCandidateInterestMessage(text) {
  return (text || "").trim() === CANDIDATE_INTEREST_COPY;
}

function isProtoCandidateDeclineBubble(text) {
  return /^\s*I am declining at this time\./i.test(text || "");
}

function findLatestCandidateDeclineSentAt() {
  for (let i = state.messages.length - 1; i >= 0; i--) {
    const m = state.messages[i];
    if (m.author === "candidate" && isProtoCandidateDeclineBubble(m.text)) {
      return m.sentAt;
    }
  }
  return null;
}

/** Candidate conversation: same interested row pattern as recruiter timeline (Maria / post-confirm) */
function buildCandidateInterestedThreadCardMarkup(candidateFullName, timeLabel) {
  const t = timeLabel || formatTime(CANDIDATE_OUTREACH_SENT_AT);
  return `<div class="message-thread-block message-thread-block--candidate-msg" role="article">
  <div class="message-thread-block__inner">
    ${threadMessageAvatarHtml()}
    <div class="message-thread-block__content message-thread-block__content--candidate-msg">
      <div class="message-card__sender">
        <span class="message-card__peer">You</span>
        <span class="message-card__dot" aria-hidden="true">•</span>
        <span class="message-card__time">${escapeHtml(t)}</span>
      </div>
      <div class="candidate-confirmed-interest-card" role="status" aria-live="polite">
        <p class="candidate-confirmed-interest-card__title">
          <span class="candidate-confirmed-interest-card__check" aria-hidden="true">
            <svg width="12" height="10" viewBox="0 0 12 10" aria-hidden="true">
              <path
                d="M1 5l3.5 3.5L11 1"
                fill="none"
                stroke="#ffffff"
                stroke-width="1.75"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
          You confirmed interest
        </p>
        <p class="candidate-confirmed-interest-card__copy">
          Thank you for your interest in this position. If you like, you can also send the employer a personal message.
        </p>
      </div>
    </div>
  </div>
</div>`;
}

function buildCandidateInterviewInviteThreadMarkup(profile, bucket) {
  const duration = bucket?.scheduleInviteDurationLabel || "30 minutes";
  const selDate = bucket?.candidateInviteSelectedDateLine;
  const selTime = bucket?.candidateInviteSelectedTimeLine;
  const legacyLabel = bucket?.candidateInviteSelectedSlotLabel;
  const interviewTimeSelected = Boolean((selDate && selTime) || legacyLabel);
  const actionsHtml = interviewTimeSelected
    ? ""
    : `<div class="interview-invite-card__candidate-actions">
          <button type="button" class="candidate-job-card__btn candidate-job-card__btn--primary" id="candidateScheduleInterviewBtn" data-candidate-schedule-interview>
            Schedule interview
          </button>
        </div>`;

  const inviteSentAt = bucket?.scheduleInviteSentAt || CANDIDATE_OUTREACH_SENT_AT;

  return `<div class="message-thread-block thread-dynamic-msg" role="article">
  <div class="message-thread-block__inner">
    ${threadMessageAvatarHtml()}
    <div class="message-thread-block__content">
      <div class="message-card__sender">
        <span class="message-card__you">${escapeHtml(RECRUITER_CONTACT.fullName)}</span>
        <span class="message-card__dot" aria-hidden="true">•</span>
        <span class="message-card__time">${escapeHtml(formatTime(inviteSentAt))}</span>
      </div>
      <div class="interview-invite-card interview-invite-card--candidate" aria-label="Interview invitation">
        <div class="interview-invite-card__pill">
          <svg class="interview-invite-card__pill-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#2557a7" d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/>
          </svg>
          <span class="interview-invite-card__pill-text">Interview invitation</span>
        </div>
        <h3 class="interview-invite-card__title">${escapeHtml(profile.jobCardTitle)}</h3>
        <p class="interview-invite-card__company">${escapeHtml(profile.jobCardCompany)}</p>
        <p class="interview-invite-card__location">${escapeHtml(profile.jobOpportunity?.locationShort || "")}</p>
        <div class="interview-invite-card__rule"></div>
        <div class="interview-invite-card__meta">
          <div class="interview-invite-card__meta-row">
            <svg class="interview-invite-card__meta-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
            </svg>
            <span>Video interview on Indeed</span>
          </div>
          <div class="interview-invite-card__meta-row">
            <svg class="interview-invite-card__meta-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
            </svg>
            <span>${escapeHtml(duration)}</span>
          </div>
        </div>
        ${actionsHtml}
      </div>
    </div>
  </div>
</div>`;
}

function candidateScheduledDisplayDateLine(bucket) {
  const raw = bucket?.candidateInviteSelectedDateLine || "";
  if (!raw) {
    return "";
  }
  return raw.replace(/(\d{1,2}),/, (_, d) => {
    const n = parseInt(d, 10);
    const suf =
      n % 10 === 1 && n % 100 !== 11
        ? "st"
        : n % 10 === 2 && n % 100 !== 12
          ? "nd"
          : n % 10 === 3 && n % 100 !== 13
            ? "rd"
            : "th";
    return `${n}${suf},`;
  });
}

function candidateScheduledDisplayTimeLine(bucket) {
  const t = bucket?.candidateInviteSelectedTimeLine || "";
  if (!t) {
    return "";
  }
  return t
    .replace(/\s*[–—-]\s*/g, " to ")
    .replace(/\bAM\b/g, "am")
    .replace(/\bPM\b/g, "pm");
}

function buildCandidateInterviewScheduledConfirmationMarkup(profile, bucket) {
  const sentAt =
    bucket?.candidateInterviewScheduledCardSentAt || bucket?.scheduleInviteSentAt || CANDIDATE_OUTREACH_SENT_AT;
  const dateDisp = candidateScheduledDisplayDateLine(bucket);
  const timeDisp = candidateScheduledDisplayTimeLine(bucket);
  const legacy = bucket?.candidateInviteSelectedSlotLabel;
  const company = profile?.jobCardCompany || "the employer";
  const canceledAny = Boolean(bucket?.interviewCanceledByRecruiterAt || bucket?.interviewCanceledByCandidateAt);

  let calLinesHtml = "";
  if (dateDisp) {
    calLinesHtml += `<span class="interview-scheduled-card__cal-line">${escapeHtml(dateDisp)}</span>`;
  }
  if (timeDisp) {
    calLinesHtml += `<span class="interview-scheduled-card__cal-line">${escapeHtml(timeDisp)}</span>`;
  }
  if (!dateDisp && !timeDisp && legacy) {
    calLinesHtml += `<span class="interview-scheduled-card__cal-line">${escapeHtml(legacy)}</span>`;
  }

  const calBlock =
    calLinesHtml !== ""
      ? `<div class="interview-scheduled-card__meta-row interview-scheduled-card__meta-row--stack">
        <svg class="interview-scheduled-card__meta-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/>
        </svg>
        <span class="interview-scheduled-card__cal-lines">${calLinesHtml}</span>
      </div>`
      : "";

  if (canceledAny) {
    return `<div class="message-thread-block thread-dynamic-msg" role="article">
  <div class="message-thread-block__inner">
    ${threadMessageAvatarHtml()}
    <div class="message-thread-block__content">
      <div class="message-card__sender">
        <span class="message-card__you">${escapeHtml(RECRUITER_CONTACT.fullName)}</span>
        <span class="message-card__dot" aria-hidden="true">•</span>
        <span class="message-card__time">${escapeHtml(formatTime(sentAt))}</span>
      </div>
      <div class="interview-scheduled-card interview-scheduled-card--canceled" aria-label="Interview canceled">
        <div class="interview-scheduled-card__pill interview-scheduled-card__pill--canceled">
          <svg class="interview-scheduled-card__pill-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#b3261e" d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/>
          </svg>
          <span class="interview-scheduled-card__pill-text">Canceled</span>
        </div>
        <h3 class="interview-scheduled-card__title">Video interview with ${escapeHtml(company)}</h3>
        <div class="interview-scheduled-card__rule"></div>
        <div class="interview-scheduled-card__meta">
          <div class="interview-scheduled-card__meta-row">
            <svg class="interview-scheduled-card__meta-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
            </svg>
            <span>Video interview on Indeed</span>
          </div>
          ${calBlock}
        </div>
      </div>
    </div>
  </div>
</div>`;
  }

  const isNewTime = bucket?.candidateScheduledConfirmationVariant === "new_time";
  const pillLabel = isNewTime ? "New time Scheduled" : "Interview scheduled";
  const schedAria = isNewTime ? "New interview time scheduled" : "Interview scheduled";
  const newTimeClass = isNewTime ? " interview-scheduled-card--new-time" : "";

  return `<div class="message-thread-block thread-dynamic-msg" role="article">
  <div class="message-thread-block__inner">
    ${threadMessageAvatarHtml()}
    <div class="message-thread-block__content">
      <div class="message-card__sender">
        <span class="message-card__you">${escapeHtml(RECRUITER_CONTACT.fullName)}</span>
        <span class="message-card__dot" aria-hidden="true">•</span>
        <span class="message-card__time">${escapeHtml(formatTime(sentAt))}</span>
      </div>
      <div class="interview-scheduled-card${newTimeClass}" aria-label="${escapeHtml(schedAria)}">
        <div class="interview-scheduled-card__pill">
          <svg class="interview-scheduled-card__pill-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#137333" d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/>
          </svg>
          <span class="interview-scheduled-card__pill-text">${escapeHtml(pillLabel)}</span>
        </div>
        <h3 class="interview-scheduled-card__title">Video interview with ${escapeHtml(company)}</h3>
        <div class="interview-scheduled-card__rule"></div>
        <div class="interview-scheduled-card__meta">
          <div class="interview-scheduled-card__meta-row">
            <svg class="interview-scheduled-card__meta-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
            </svg>
            <span>Video interview on Indeed</span>
          </div>
          ${calBlock}
        </div>
        <div class="interview-scheduled-card__actions">
          <button type="button" class="interview-scheduled-card__btn interview-scheduled-card__btn--primary" id="candidateJoinInterviewLobbyBtn">
            Join interview lobby
          </button>
          <button type="button" class="interview-scheduled-card__btn interview-scheduled-card__btn--secondary" id="candidateRescheduleInterviewBtn">
            Reschedule interview
          </button>
          <button type="button" class="interview-scheduled-card__btn interview-scheduled-card__btn--link" id="candidateCancelInterviewBtn">
            Cancel interview
          </button>
        </div>
      </div>
    </div>
  </div>
</div>`;
}

function buildCandidateArchivedInterviewInviteMarkup(inv) {
  const sentAt =
    inv.msgAtMs != null ? new Date(inv.msgAtMs) : CANDIDATE_OUTREACH_SENT_AT;
  return `<div class="message-thread-block thread-dynamic-msg" role="article">
  <div class="message-thread-block__inner">
    ${threadMessageAvatarHtml()}
    <div class="message-thread-block__content">
      <div class="message-card__sender">
        <span class="message-card__you">${escapeHtml(RECRUITER_CONTACT.fullName)}</span>
        <span class="message-card__dot" aria-hidden="true">•</span>
        <span class="message-card__time">${escapeHtml(formatTime(sentAt))}</span>
      </div>
      <div class="interview-invite-card interview-invite-card--candidate" aria-label="Interview invitation">
        <div class="interview-invite-card__pill">
          <svg class="interview-invite-card__pill-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#2557a7" d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/>
          </svg>
          <span class="interview-invite-card__pill-text">Interview invitation</span>
        </div>
        <h3 class="interview-invite-card__title">${escapeHtml(inv.jobTitle)}</h3>
        <p class="interview-invite-card__company">${escapeHtml(inv.jobCompany)}</p>
        <p class="interview-invite-card__location">${escapeHtml(inv.locationShort)}</p>
        <div class="interview-invite-card__rule"></div>
        <div class="interview-invite-card__meta">
          <div class="interview-invite-card__meta-row">
            <svg class="interview-invite-card__meta-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
            </svg>
            <span>Video interview on Indeed</span>
          </div>
          <div class="interview-invite-card__meta-row">
            <svg class="interview-invite-card__meta-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
            </svg>
            <span>${escapeHtml(inv.durationLabel)}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`;
}

function buildCandidateArchivedScheduledCanceledMarkup(sched) {
  let calLinesHtml = "";
  if (sched.displayDate) {
    calLinesHtml += `<span class="interview-scheduled-card__cal-line">${escapeHtml(sched.displayDate)}</span>`;
  }
  if (sched.displayTime) {
    calLinesHtml += `<span class="interview-scheduled-card__cal-line">${escapeHtml(sched.displayTime)}</span>`;
  }
  if (!sched.displayDate && !sched.displayTime && sched.legacyLine) {
    calLinesHtml += `<span class="interview-scheduled-card__cal-line">${escapeHtml(sched.legacyLine)}</span>`;
  }
  const calBlock =
    calLinesHtml !== ""
      ? `<div class="interview-scheduled-card__meta-row interview-scheduled-card__meta-row--stack">
        <svg class="interview-scheduled-card__meta-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/>
        </svg>
        <span class="interview-scheduled-card__cal-lines">${calLinesHtml}</span>
      </div>`
      : "";
  const sentAt = sched.msgAtMs != null ? new Date(sched.msgAtMs) : CANDIDATE_OUTREACH_SENT_AT;
  return `<div class="message-thread-block thread-dynamic-msg" role="article">
  <div class="message-thread-block__inner">
    ${threadMessageAvatarHtml()}
    <div class="message-thread-block__content">
      <div class="message-card__sender">
        <span class="message-card__you">${escapeHtml(RECRUITER_CONTACT.fullName)}</span>
        <span class="message-card__dot" aria-hidden="true">•</span>
        <span class="message-card__time">${escapeHtml(formatTime(sentAt))}</span>
      </div>
      <div class="interview-scheduled-card interview-scheduled-card--rescheduled-prior" aria-label="Interview rescheduled">
        <div class="interview-scheduled-card__pill interview-scheduled-card__pill--rescheduled">
          <svg class="interview-scheduled-card__pill-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#5f6368" d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/>
          </svg>
          <span class="interview-scheduled-card__pill-text">Rescheduled</span>
        </div>
        <h3 class="interview-scheduled-card__title">Interview rescheduled</h3>
        <div class="interview-scheduled-card__rule"></div>
        <div class="interview-scheduled-card__meta">
          <div class="interview-scheduled-card__meta-row">
            <svg class="interview-scheduled-card__meta-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
            </svg>
            <span>Video interview on Indeed</span>
          </div>
          ${calBlock}
        </div>
      </div>
    </div>
  </div>
</div>`;
}

function buildRecruiterArchivedScheduledCanceledMarkup(sched, profile) {
  let calLinesHtml = "";
  if (sched.displayDate) {
    calLinesHtml += `<span class="interview-scheduled-card__cal-line">${escapeHtml(sched.displayDate)}</span>`;
  }
  if (sched.displayTime) {
    calLinesHtml += `<span class="interview-scheduled-card__cal-line">${escapeHtml(sched.displayTime)}</span>`;
  }
  if (!sched.displayDate && !sched.displayTime && sched.legacyLine) {
    calLinesHtml += `<span class="interview-scheduled-card__cal-line">${escapeHtml(sched.legacyLine)}</span>`;
  }
  const calBlock =
    calLinesHtml !== ""
      ? `<div class="interview-scheduled-card__meta-row interview-scheduled-card__meta-row--stack">
        <svg class="interview-scheduled-card__meta-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/>
        </svg>
        <span class="interview-scheduled-card__cal-lines">${calLinesHtml}</span>
      </div>`
      : "";
  const sentAt = sched.msgAtMs != null ? new Date(sched.msgAtMs) : CANDIDATE_OUTREACH_SENT_AT;
  const company = profile?.jobCardCompany || "the employer";
  return `<div class="message-thread-block thread-dynamic-msg" role="article">
  <div class="message-thread-block__inner">
    ${threadMessageAvatarHtml()}
    <div class="message-thread-block__content">
      <div class="message-card__sender">
        <span class="message-card__you">You</span>
        <span class="message-card__dot" aria-hidden="true">•</span>
        <span class="message-card__time">${escapeHtml(formatTime(sentAt))}</span>
      </div>
      <div class="interview-scheduled-card interview-scheduled-card--rescheduled-prior" aria-label="Interview rescheduled">
        <div class="interview-scheduled-card__pill interview-scheduled-card__pill--rescheduled">
          <svg class="interview-scheduled-card__pill-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#5f6368" d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/>
          </svg>
          <span class="interview-scheduled-card__pill-text">Rescheduled</span>
        </div>
        <h3 class="interview-scheduled-card__title">Video interview with ${escapeHtml(company)}</h3>
        <div class="interview-scheduled-card__rule"></div>
        <div class="interview-scheduled-card__meta">
          <div class="interview-scheduled-card__meta-row">
            <svg class="interview-scheduled-card__meta-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
            </svg>
            <span>Video interview on Indeed</span>
          </div>
          ${calBlock}
        </div>
      </div>
    </div>
  </div>
</div>`;
}

function buildCandidateRescheduleRequestCardInner(fr, includeActions) {
  const actionsHtml = includeActions
    ? `<div class="interview-reschedule-request-card__actions">
          <button type="button" class="candidate-job-card__btn candidate-job-card__btn--primary" data-candidate-schedule-interview>
            Schedule interview
          </button>
          <button type="button" class="candidate-job-card__btn candidate-job-card__btn--secondary" data-candidate-decline-invitation>
            Decline invitation
          </button>
        </div>`
    : "";
  return `<div class="interview-reschedule-request-card" aria-label="Reschedule request">
        <div class="interview-reschedule-request-card__pill">
          <svg class="interview-reschedule-request-card__pill-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#933b00" d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/>
          </svg>
          <span class="interview-reschedule-request-card__pill-text">Reschedule request</span>
        </div>
        <h3 class="interview-reschedule-request-card__title">${escapeHtml(fr.jobTitle)}</h3>
        <p class="interview-reschedule-request-card__company">${escapeHtml(fr.jobCompany)}</p>
        <p class="interview-reschedule-request-card__location">${escapeHtml(fr.locationShort)}</p>
        <div class="interview-reschedule-request-card__rule"></div>
        <div class="interview-reschedule-request-card__meta">
          <div class="interview-reschedule-request-card__meta-row">
            <svg class="interview-reschedule-request-card__meta-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
            </svg>
            <span>Video interview on Indeed</span>
          </div>
          <div class="interview-reschedule-request-card__meta-row">
            <svg class="interview-reschedule-request-card__meta-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
            </svg>
            <span>${escapeHtml(fr.durationLabel)}</span>
          </div>
        </div>
        ${actionsHtml}
      </div>`;
}

function buildCandidateRescheduleRequestFrozenMarkup(fr) {
  return `<div class="message-thread-block thread-dynamic-msg" role="article">
  <div class="message-thread-block__inner">
    ${threadMessageAvatarHtml()}
    <div class="message-thread-block__content">
      <div class="message-card__sender">
        <span class="message-card__you">${escapeHtml(RECRUITER_CONTACT.fullName)}</span>
      </div>
      ${buildCandidateRescheduleRequestCardInner(fr, false)}
    </div>
  </div>
</div>`;
}

function buildCandidateRescheduleRequestLiveMarkup(profile, bucket) {
  const fr = {
    jobTitle: profile.jobCardTitle,
    jobCompany: profile.jobCardCompany,
    locationShort: profile.jobOpportunity?.locationShort || "",
    durationLabel: bucket?.scheduleInviteDurationLabel || "30 minutes",
  };
  return `<div class="message-thread-block thread-dynamic-msg" role="article">
  <div class="message-thread-block__inner">
    ${threadMessageAvatarHtml()}
    <div class="message-thread-block__content">
      <div class="message-card__sender">
        <span class="message-card__you">${escapeHtml(RECRUITER_CONTACT.fullName)}</span>
      </div>
      ${buildCandidateRescheduleRequestCardInner(fr, true)}
    </div>
  </div>
</div>`;
}

function buildCandidateThreadDateDividerMarkup() {
  return `<div class="candidate-date-divider candidate-date-divider--thread" aria-hidden="true">
  <span class="candidate-date-divider__line"></span>
  <span class="candidate-date-divider__label">Today</span>
  <span class="candidate-date-divider__line"></span>
</div>`;
}

function buildCandidateDeclinedOpportunityNoticeMarkup(sentAt) {
  const t = sentAt ? formatTime(sentAt) : formatTime(CANDIDATE_OUTREACH_SENT_AT);
  return `<div class="message-thread-block message-thread-block--candidate-msg thread-dynamic-msg" role="article">
  <div class="message-thread-block__inner">
    ${threadMessageAvatarHtml()}
    <div class="message-thread-block__content message-thread-block__content--candidate-msg">
      <div class="message-card__sender">
        <span class="message-card__peer">You</span>
        <span class="message-card__dot" aria-hidden="true">•</span>
        <span class="message-card__time">${escapeHtml(t)}</span>
      </div>
      <div class="candidate-decline-notice" role="status" aria-live="polite">
        <div class="candidate-decline-notice__inner">
          <span class="candidate-decline-notice__icon" aria-hidden="true">
            <svg width="10" height="10" viewBox="0 0 24 24" focusable="false" aria-hidden="true">
              <path
                fill="currentColor"
                d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
              />
            </svg>
          </span>
          <div class="candidate-decline-notice__text">
            <p class="candidate-decline-notice__title">You declined the job opportunity</p>
            <p class="candidate-decline-notice__body">
              You've let the employer know you're not interested in this position at this time.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`;
}

function buildCandidateInterviewCanceledPromptMarkup(sentAt) {
  const t = sentAt
    ? formatTime(sentAt).replace(/\bAM\b/g, "am").replace(/\bPM\b/g, "pm")
    : formatTime(CANDIDATE_OUTREACH_SENT_AT).replace(/\bAM\b/g, "am").replace(/\bPM\b/g, "pm");
  return `<div class="message-thread-block message-thread-block--candidate-msg thread-dynamic-msg" role="article">
  <div class="message-thread-block__inner">
    ${threadMessageAvatarHtml()}
    <div class="message-thread-block__content message-thread-block__content--candidate-msg">
      <div class="message-card__sender">
        <span class="message-card__peer">You</span>
        <span class="message-card__dot" aria-hidden="true">•</span>
        <span class="message-card__time">${escapeHtml(t)}</span>
      </div>
      <div class="candidate-confirmed-interest-card candidate-confirmed-interest-card--canceled" role="status" aria-live="polite">
        <p class="candidate-confirmed-interest-card__title">
          <span class="candidate-confirmed-interest-card__check candidate-confirmed-interest-card__check--canceled" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#ffffff"
                d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm-3.29-7.71-1.42-1.42L12 13.17l-2.29-2.3-1.42 1.42L10.59 14.6l-2.3 2.29 1.42 1.42L12 16l2.29 2.31 1.42-1.42-2.3-2.29 2.3-2.31z"
              />
            </svg>
          </span>
          You canceled the interview
        </p>
        <p class="candidate-confirmed-interest-card__copy">
          If you're no longer interested in this job, let the employer know.
        </p>
      </div>
    </div>
  </div>
</div>`;
}

function buildCandidateChatEndedDividerMarkup() {
  return `<div class="candidate-chat-ended-divider" role="separator" aria-label="Chat ended">
  <span class="candidate-chat-ended-divider__line"></span>
  <span class="candidate-chat-ended-divider__label">Chat ended</span>
  <span class="candidate-chat-ended-divider__line"></span>
</div>`;
}

/** First outreach message + job card nested under the same block (matches recruiter static message layout). */
function buildCandidateOutreachWithJobBlockMarkup(profile) {
  const outreach = candidateOutreachBody(profile);
  const bodyHtml = escapeHtml(outreach).replace(/\n/g, "<br />");
  const { teaser, fullHtml } = buildCandidateJobTeaserFull(profile);

  return `<div class="message-thread-block thread-dynamic-msg" role="article">
  <div class="message-thread-block__inner">
    ${threadMessageAvatarHtml()}
    <div class="message-thread-block__content">
      <div class="message-card__sender">
        <span class="message-card__you">${escapeHtml(RECRUITER_CONTACT.fullName)}</span>
        <span class="message-card__dot" aria-hidden="true">•</span>
        <span class="message-card__time">${escapeHtml(formatTime(CANDIDATE_OUTREACH_SENT_AT))}</span>
      </div>
      <div class="message-card__body thread-dynamic-msg__body">
        <p class="thread-dynamic-msg__text">${bodyHtml}</p>
      </div>
      <section class="candidate-job-card candidate-job-card--nested-under-message" aria-labelledby="candidateThreadJobCardTitle">
        <h2 class="candidate-job-card__title" id="candidateThreadJobCardTitle">${escapeHtml(profile.jobCardTitle)}</h2>
        <p class="candidate-job-card__company" id="candidateThreadJobCardCompany">${escapeHtml(profile.jobCardCompany)}</p>
        <p class="candidate-job-card__location" id="candidateThreadJobCardLocation">${escapeHtml(profile.jobOpportunity?.locationShort || "")}</p>
        <div class="candidate-job-card__rule" role="presentation"></div>
        <div class="candidate-job-card__desc">
          <p class="candidate-job-card__teaser" id="candidateThreadJobCardTeaser">${escapeHtml(teaser)}</p>
          <div class="candidate-job-card__full hidden" id="candidateThreadJobCardFull">${fullHtml}</div>
          <button type="button" class="job-card__more" data-open-job-desc-modal>View full description</button>
        </div>
      </section>
    </div>
  </div>
</div>`;
}

function getCandidateThreadTarget() {
  if (state.role === "candidate" && el.threadCandidateLanding) {
    return el.threadCandidateLanding;
  }
  return el.threadCandidate;
}

function scrollCandidateLandingToBottom() {
  const landing = document.getElementById("candidateLanding");
  if (!landing || landing.classList.contains("hidden")) {
    return;
  }
  // Wait a frame so recently-rendered message nodes affect layout height.
  window.requestAnimationFrame(() => {
    landing.scrollTo({
      top: landing.scrollHeight,
      behavior: "smooth",
    });
  });
}

function smoothScrollToBottom(container) {
  if (!container || container.classList.contains("hidden")) {
    return;
  }
  window.requestAnimationFrame(() => {
    container.scrollTo({
      top: container.scrollHeight,
      behavior: "smooth",
    });
  });
}

function smoothScrollRecruiterViewToBottom() {
  const recruiterScroll = document.querySelector(".convo-main__scroll");
  if (!recruiterScroll || recruiterScroll.classList.contains("hidden")) {
    return;
  }
  window.requestAnimationFrame(() => {
    recruiterScroll.scrollTo({
      top: recruiterScroll.scrollHeight,
      behavior: "smooth",
    });
  });
}

function renderCandidateThread() {
  const target = getCandidateThreadTarget();
  if (!target) {
    return;
  }
  const isLandingThread = target === el.threadCandidateLanding;
  target.innerHTML = "";
  if (state.role === "candidate" && state.status === "Awaiting") {
    return;
  }
  if (!isLandingThread) {
    appendThreadMessageFromMarkup(target, buildCandidateThreadDateDividerMarkup());
  }
  const profile = activeProfile();
  const bucket = threadStates[state.activeThreadId];
  const outreach = candidateOutreachBody(profile);
  const showJobUnderOutreach =
    profile &&
    (state.status === "Interested" ||
      state.status === "Scheduled" ||
      state.status === "Declined");

  if (!isLandingThread) {
    if (showJobUnderOutreach) {
      appendThreadMessageFromMarkup(target, buildCandidateOutreachWithJobBlockMarkup(profile));
    } else {
      appendThreadMessageFromMarkup(
        target,
        buildThreadMessageMarkup(
          "recruiter",
          RECRUITER_CONTACT.fullName,
          formatTime(CANDIDATE_OUTREACH_SENT_AT),
          outreach,
        ),
      );
    }
  }

  const hasInterestInMessages = state.messages.some(
    (m) => m.author === "candidate" && isCandidateInterestMessage(m.text),
  );
  if (
    (state.status === "Interested" || state.status === "Scheduled") &&
    !hasInterestInMessages
  ) {
    appendThreadMessageFromMarkup(target, buildCandidateInterestedThreadCardMarkup());
  }

  const interviewTimeline = bucket.candidateInterviewArchiveTimeline || [];
  for (const entry of interviewTimeline) {
    if (entry.kind === "pair" && entry.invite) {
      appendThreadMessageFromMarkup(target, buildCandidateArchivedInterviewInviteMarkup(entry.invite));
      if (entry.scheduledCanceled) {
        appendThreadMessageFromMarkup(target, buildCandidateArchivedScheduledCanceledMarkup(entry.scheduledCanceled));
      }
    } else if (entry.kind === "reschedule_used" && entry.fr) {
      appendThreadMessageFromMarkup(target, buildCandidateRescheduleRequestFrozenMarkup(entry.fr));
    }
  }

  if (state.status === "Scheduled" && bucket?.scheduleInviteSentAt) {
    const reschedulePending = Boolean(bucket.interviewRescheduleByRecruiterAt);
    const interviewTimeSelected =
      (bucket.candidateInviteSelectedDateLine && bucket.candidateInviteSelectedTimeLine) ||
      bucket.candidateInviteSelectedSlotLabel;
    if (reschedulePending && !interviewTimeSelected) {
      for (const entry of interviewTimeline) {
        if (entry.kind === "prior_scheduled_canceled" && entry.scheduledCanceled) {
          appendThreadMessageFromMarkup(
            target,
            buildCandidateArchivedScheduledCanceledMarkup(entry.scheduledCanceled),
          );
        }
      }
      appendThreadMessageFromMarkup(target, buildCandidateRescheduleRequestLiveMarkup(profile, bucket));
    } else {
      appendThreadMessageFromMarkup(target, buildCandidateInterviewInviteThreadMarkup(profile, bucket));
      for (const entry of interviewTimeline) {
        if (entry.kind === "prior_scheduled_canceled" && entry.scheduledCanceled) {
          appendThreadMessageFromMarkup(
            target,
            buildCandidateArchivedScheduledCanceledMarkup(entry.scheduledCanceled),
          );
        }
      }
      if (interviewTimeSelected) {
        appendThreadMessageFromMarkup(target, buildCandidateInterviewScheduledConfirmationMarkup(profile, bucket));
        if (bucket.interviewCanceledByCandidateAt) {
          appendThreadMessageFromMarkup(
            target,
            buildCandidateInterviewCanceledPromptMarkup(bucket.interviewCanceledByCandidateAt),
          );
        }
      }
    }
  }

  state.messages.forEach((msg) => {
    if (msg.author === "candidate" && isCandidateInterestMessage(msg.text)) {
      return;
    }
    if (
      state.status === "Declined" &&
      msg.author === "candidate" &&
      isProtoCandidateDeclineBubble(msg.text)
    ) {
      return;
    }
    const label = msg.author === "recruiter" ? RECRUITER_CONTACT.fullName : "You";
    appendThreadMessageFromMarkup(
      target,
      buildThreadMessageMarkup(msg.author, label, formatTime(msg.sentAt), msg.text),
    );
  });

  if (state.role === "candidate" && state.status === "Declined") {
    appendThreadMessageFromMarkup(
      target,
      buildCandidateDeclinedOpportunityNoticeMarkup(findLatestCandidateDeclineSentAt()),
    );
    appendThreadMessageFromMarkup(target, buildCandidateChatEndedDividerMarkup());
  }

  target.scrollTop = target.scrollHeight;
  if (target === el.threadCandidateLanding) {
    scrollCandidateLandingToBottom();
  }
}

function markCandidateInterested() {
  updateStatus("Interested");
  const bucket = threadStates[state.activeThreadId];
  if (bucket) {
    bucket.scheduleNudgeDismissed = false;
  }
  render();
}

function renderActions(container) {
  container.innerHTML = "";
  controlsForRole().forEach((action) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = action.label;
    btn.dataset.action = action.id;
    if (action.kind) {
      btn.classList.add(action.kind);
    }
    btn.addEventListener("click", () => {
      withButtonFakeLoad(btn, () => {
        if (action.id === "interested") {
          markCandidateInterested();
          return;
        }
        if (action.id === "scheduled") {
          updateStatus("Scheduled");
          const bucket = threadStates[state.activeThreadId];
          if (bucket) {
            bucket.scheduleInviteSentAt = new Date();
            bucket.scheduleInviteDurationLabel = "30 minutes";
          }
        }
        if (action.id === "decline") {
          openDeclineModal(btn);
        }
        if (action.id !== "interested") {
          render();
        }
      });
    });
    container.appendChild(btn);
  });
}

function isComposerLocked() {
  return state.role === "recruiter" && state.status === "Declined";
}

function renderRecruiterComposer() {
  const locked = isComposerLocked();
  const awaiting = state.status === "Awaiting";
  const interestedOrScheduled = state.status === "Interested" || state.status === "Scheduled";

  if (el.recruiterLockFooter) {
    if (awaiting) {
      el.recruiterLockFooter.classList.remove("hidden");
      if (el.recruiterLockTitle) {
        el.recruiterLockTitle.textContent = `${activeProfile().fullName} has not responded yet.`;
      }
      if (el.recruiterLockSub) {
        el.recruiterLockSub.textContent =
          "You will be able to message them once they confirm their interest.";
        el.recruiterLockSub.classList.remove("hidden");
      }
    } else if (state.status === "Declined") {
      el.recruiterLockFooter.classList.remove("hidden");
      if (el.recruiterLockTitle) {
        el.recruiterLockTitle.textContent = `${activeProfile().fullName} is not interested.`;
      }
      if (el.recruiterLockSub) {
        el.recruiterLockSub.textContent = "You can contact this candidate again in 30 days.";
        el.recruiterLockSub.classList.remove("hidden");
      }
    } else {
      el.recruiterLockFooter.classList.add("hidden");
    }
  }

  if (el.recruiterComposer) {
    if (interestedOrScheduled && !locked) {
      el.recruiterComposer.classList.remove("hidden");
      el.composerInput.disabled = false;
      el.sendBtn.disabled = false;
      el.composerInput.placeholder = "Type your message here.";
    } else {
      el.recruiterComposer.classList.add("hidden");
      el.composerInput.disabled = true;
      el.sendBtn.disabled = true;
    }
  }

  if (el.recruiterThreadDateLabel) {
    el.recruiterThreadDateLabel.textContent =
      state.status === "Interested" || state.status === "Scheduled" ? formatDateLong(new Date()) : "Today";
  }

  if (el.recruiterHeaderHotActions) {
    const showHot = state.status === "Interested" || state.status === "Scheduled";
    el.recruiterHeaderHotActions.classList.toggle("hidden", !showHot);
    el.recruiterHeaderHotActions.setAttribute("aria-hidden", showHot ? "false" : "true");
  }

  if (el.interestedTimelineSection && el.recruiterInterestedModule && el.recruiterInterestedCopy) {
    const showInterested = state.status === "Interested" || state.status === "Scheduled";
    el.interestedTimelineSection.classList.toggle("hidden", !showInterested);
    el.recruiterInterestedModule.setAttribute("aria-hidden", showInterested ? "false" : "true");
    if (showInterested) {
      el.recruiterInterestedCopy.textContent = CANDIDATE_INTEREST_COPY;
    }
  }

  if (el.scheduleInterviewNudge && el.scheduleInterviewNudgeText) {
    const bucket = threadStates[state.activeThreadId];
    const dismissed = Boolean(bucket && bucket.scheduleNudgeDismissed);
    const showNudge = state.status === "Interested" && !dismissed;
    el.scheduleInterviewNudge.classList.toggle("hidden", !showNudge);
    el.scheduleInterviewNudge.setAttribute("aria-hidden", showNudge ? "false" : "true");
    if (showNudge) {
      const profile = activeProfile();
      const first = profile ? profile.firstName : "this candidate";
      el.scheduleInterviewNudgeText.textContent = `Schedule an interview to learn more about ${first}.`;
    }
  }

  if (el.recruiterDeclinedRow && el.recruiterDeclinedCopy) {
    const show = state.status === "Declined";
    el.recruiterDeclinedRow.classList.toggle("hidden", !show);
    el.recruiterDeclinedRow.setAttribute("aria-hidden", show ? "false" : "true");
    if (show) {
      el.recruiterDeclinedCopy.textContent = declinedCardCopy(activeProfile().fullName, state.declineReason);
    }
  }

  if (el.recruiterInterviewInviteSent) {
    const showInvite = state.status === "Scheduled";
    const bucket = threadStates[state.activeThreadId];
    const candidateTimeSelected = Boolean(
      bucket &&
        ((bucket.candidateInviteSelectedDateLine && bucket.candidateInviteSelectedTimeLine) ||
          bucket.candidateInviteSelectedSlotLabel),
    );
    const rescheduleFlow = Boolean(bucket?.interviewRescheduleByRecruiterAt);

    el.recruiterInterviewInviteSent.classList.toggle("hidden", !showInvite);
    el.recruiterInterviewInviteSent.setAttribute("aria-hidden", showInvite ? "false" : "true");

    if (el.recruiterEditAvailabilityBtn) {
      const hideEdit = Boolean(showInvite && (candidateTimeSelected || rescheduleFlow));
      el.recruiterEditAvailabilityBtn.classList.toggle("hidden", hideEdit);
      el.recruiterEditAvailabilityBtn.setAttribute("aria-hidden", hideEdit ? "true" : "false");
    }

    if (el.recruiterInterviewScheduledConfirmation) {
      const showConfirm = showInvite && candidateTimeSelected && !rescheduleFlow;
      el.recruiterInterviewScheduledConfirmation.classList.toggle("hidden", !showConfirm);
      el.recruiterInterviewScheduledConfirmation.setAttribute("aria-hidden", showConfirm ? "false" : "true");
    }
    if (el.recruiterCandidateCanceledNotice) {
      const showCandidateCanceled = showInvite && Boolean(bucket?.interviewCanceledByCandidateAt) && !rescheduleFlow;
      el.recruiterCandidateCanceledNotice.classList.toggle("hidden", !showCandidateCanceled);
      el.recruiterCandidateCanceledNotice.setAttribute("aria-hidden", showCandidateCanceled ? "false" : "true");
    }

    if (el.recruiterInterviewScheduledCanceled) {
      const showCanceled = showInvite && rescheduleFlow;
      el.recruiterInterviewScheduledCanceled.classList.toggle("hidden", !showCanceled);
      el.recruiterInterviewScheduledCanceled.setAttribute("aria-hidden", showCanceled ? "false" : "true");
    }

    if (el.recruiterInterviewRescheduleRequest) {
      const showRr = showInvite && rescheduleFlow;
      el.recruiterInterviewRescheduleRequest.classList.toggle("hidden", !showRr);
      el.recruiterInterviewRescheduleRequest.setAttribute("aria-hidden", showRr ? "false" : "true");
    }
  }
}

function renderCandidateComposer() {
  const locked = state.role === "candidate" && state.status === "Declined";
  el.composerInputCandidate.disabled = locked;
  el.sendBtnCandidate.disabled = locked;
  el.composerInputCandidate.placeholder = locked ? "Chat ended" : "Write a message…";
}

function renderRoleToggle() {
  const isRecruiter = state.role === "recruiter";
  if (el.roleRecruiter) {
    el.roleRecruiter.classList.toggle("active", isRecruiter);
  }
  if (el.roleCandidate) {
    el.roleCandidate.classList.toggle("active", !isRecruiter);
  }
}

function renderViews() {
  const isRecruiter = state.role === "recruiter";
  el.recruiterApp.classList.toggle("hidden", !isRecruiter);
  el.candidateApp.classList.toggle("hidden", isRecruiter);
  document.documentElement.classList.remove("proto-boot-candidate");
}

function renderStatus() {
  const chip = `Status: ${state.status}`;
  if (el.statusChip) {
    el.statusChip.textContent = chip;
  }
  el.statusChipCandidate.textContent = chip;
  if (el.statusBanner) {
    el.statusBanner.textContent = bannerText();
  }
  el.statusBannerCandidate.textContent = bannerTextCandidate();
}

function renderRecruiterScreenshotChrome() {
  if (state.role !== "recruiter") {
    return;
  }
  const awaiting = state.status === "Awaiting";
  if (el.recruiterProtoToolbar) {
    el.recruiterProtoToolbar.classList.toggle("hidden", awaiting);
    el.recruiterProtoToolbar.setAttribute("aria-hidden", awaiting ? "true" : "false");
  }
  if (el.statusBanner) {
    const hideForStatusCard =
      state.status === "Declined" || state.status === "Interested" || state.status === "Scheduled";
    el.statusBanner.classList.toggle("hidden", awaiting || hideForStatusCard);
  }
}

function renderCandidateViewMode() {
  if (state.role !== "candidate") {
    return;
  }
  const landing = document.getElementById("candidateLanding");
  const conv = document.getElementById("candidateConversation");
  const stickyComposer = document.getElementById("candidateStickyComposer");
  const landingThread = el.threadCandidateLanding;
  if (landing) {
    landing.classList.remove("hidden");
  }
  if (conv) {
    conv.classList.add("hidden");
  }
  if (stickyComposer) {
    const showComposer = state.status === "Interested" || state.status === "Scheduled";
    stickyComposer.classList.toggle("hidden", !showComposer);
  }
  if (landingThread) {
    const showThread = state.status === "Interested" || state.status === "Scheduled" || state.status === "Declined";
    landingThread.classList.toggle("hidden", !showThread);
  }
  const jobCardActions = document.getElementById("candidateJobCardActions");
  if (jobCardActions) {
    const hideJobActions = state.status !== "Awaiting";
    jobCardActions.classList.toggle("hidden", hideJobActions);
    jobCardActions.setAttribute("aria-hidden", hideJobActions ? "true" : "false");
  }
}

function render() {
  if (state.role !== "candidate") {
    closeCandidateScheduleInterviewModal({ immediate: true });
    closeDeclineOpportunityModal({ immediate: true });
    if (
      el.jobDescModalBackdrop &&
      el.jobDescModalBackdrop.classList.contains("job-desc-modal-backdrop--candidate-framed")
    ) {
      closeJobDescModal({ immediate: true });
    }
  }
  if (state.role !== "recruiter") {
    closeCancelInterviewConfirmModal({ immediate: true });
  }
  if (state.role !== "candidate") {
    closeCandidateCancelInterviewModal({ immediate: true });
  }
  applyThreadProfile();
  syncConvoListDates();
  renderViews();
  renderRoleToggle();
  renderStatus();
  renderCandidateViewMode();
  renderThread();
  renderRecruiterPriorScheduledArchive();
  renderCandidateThread();
  renderRecruiterScreenshotChrome();
  renderActions(el.actionBar);
  renderActions(el.actionBarCandidate);
  renderRecruiterComposer();
  renderCandidateComposer();
  updateConvoListSelection();
  persistActiveThread();
}

const BUTTON_FAKE_LOAD_MIN_MS = 250;
const BUTTON_FAKE_LOAD_MAX_MS = 400;

function randomButtonFakeLoadMs() {
  const range = BUTTON_FAKE_LOAD_MAX_MS - BUTTON_FAKE_LOAD_MIN_MS + 1;
  return BUTTON_FAKE_LOAD_MIN_MS + Math.floor(Math.random() * range);
}

function withButtonFakeLoad(buttonEl, action) {
  if (!buttonEl || typeof action !== "function") {
    return;
  }
  if (buttonEl.dataset.loading === "true") {
    return;
  }
  const wasDisabled = buttonEl.disabled;
  const lockedWidthPx = Math.ceil(buttonEl.getBoundingClientRect().width);
  const prevMinWidth = buttonEl.style.minWidth;
  const prevWidth = buttonEl.style.width;
  buttonEl.style.minWidth = `${lockedWidthPx}px`;
  buttonEl.style.width = `${lockedWidthPx}px`;
  buttonEl.dataset.loading = "true";
  buttonEl.classList.add("is-loading");
  buttonEl.disabled = true;
  window.setTimeout(() => {
    buttonEl.classList.remove("is-loading");
    delete buttonEl.dataset.loading;
    if (buttonEl.isConnected) {
      buttonEl.style.minWidth = prevMinWidth;
      buttonEl.style.width = prevWidth;
      buttonEl.disabled = wasDisabled;
    }
    action();
  }, randomButtonFakeLoadMs());
}

function withFakeSendDelay(author, text) {
  const target = state.role === "recruiter" ? el.thread : getCandidateThreadTarget();
  if (!target) {
    return;
  }
  const tmp = document.createElement("div");
  tmp.innerHTML = buildThreadSkeletonMarkup().trim();
  const skeleton = tmp.firstElementChild;
  skeleton.dataset.loading = "true";
  target.appendChild(skeleton);
  if (state.role === "recruiter") {
    smoothScrollRecruiterViewToBottom();
  } else {
    smoothScrollToBottom(target);
  }

  setTimeout(() => {
    skeleton.remove();
    pushMessage(author, text);
    if (state.role === "recruiter") {
      smoothScrollRecruiterViewToBottom();
    } else {
      smoothScrollToBottom(target);
    }
  }, 950);
}

function onSendRecruiter() {
  const text = el.composerInput.value.trim();
  if (!text || isComposerLocked()) {
    return;
  }
  if (state.status !== "Interested" && state.status !== "Scheduled") {
    return;
  }
  withFakeSendDelay("recruiter", text);
  el.composerInput.value = "";
}

function onSendCandidate() {
  const text = el.composerInputCandidate.value.trim();
  if (!text || state.status === "Declined") {
    return;
  }
  withFakeSendDelay("candidate", text);
  el.composerInputCandidate.value = "";
}

function setRole(role) {
  state.role = role;
  persistRole(role);
  render();
}

function openDeclineModal(triggerButton) {
  declineTriggerButton = triggerButton;
  el.declineReason.value = "";
  el.declineModalBackdrop.classList.remove("hidden");
  el.declineReason.focus();
  document.addEventListener("keydown", trapModalKeyboard);
}

function closeDeclineModal() {
  el.declineModalBackdrop.classList.add("hidden");
  document.removeEventListener("keydown", trapModalKeyboard);
  if (declineTriggerButton) {
    declineTriggerButton.focus();
  }
}

function resetDeclineOpportunityForm() {
  const form = el.declineOpportunityForm;
  if (form) {
    form.reset();
  }
  syncDeclineOpportunityCommentCount();
}

function syncDeclineOpportunityCommentCount() {
  const ta = el.declineOpportunityComments;
  const countEl = el.declineOpportunityCommentsCount;
  if (!ta || !countEl) {
    return;
  }
  const n = ta.value.length;
  countEl.textContent = `${n} / 500`;
}

function openDeclineOpportunityModal(triggerButton) {
  if (!el.declineOpportunityModalBackdrop) {
    return;
  }
  if (declineOpportunityModalCloseTimer != null) {
    window.clearTimeout(declineOpportunityModalCloseTimer);
    declineOpportunityModalCloseTimer = null;
  }
  declineOpportunityModalTrigger = triggerButton != null ? triggerButton : document.activeElement;
  resetDeclineOpportunityForm();
  if (state.role === "candidate" && el.candidateApp) {
    const rect = el.candidateApp.getBoundingClientRect();
    const topOffset = 66;
    const top = Math.round(rect.top + topOffset);
    const left = Math.round(rect.left);
    const width = Math.round(rect.width);
    const height = Math.max(0, Math.round(rect.height - topOffset));
    el.declineOpportunityModalBackdrop.classList.add("resume-modal-backdrop--candidate-framed");
    el.declineOpportunityModalBackdrop.style.setProperty("--resume-frame-top", `${top}px`);
    el.declineOpportunityModalBackdrop.style.setProperty("--resume-frame-left", `${left}px`);
    el.declineOpportunityModalBackdrop.style.setProperty("--resume-frame-width", `${width}px`);
    el.declineOpportunityModalBackdrop.style.setProperty("--resume-frame-height", `${height}px`);
  } else {
    el.declineOpportunityModalBackdrop.classList.remove("resume-modal-backdrop--candidate-framed");
    el.declineOpportunityModalBackdrop.style.removeProperty("--resume-frame-top");
    el.declineOpportunityModalBackdrop.style.removeProperty("--resume-frame-left");
    el.declineOpportunityModalBackdrop.style.removeProperty("--resume-frame-width");
    el.declineOpportunityModalBackdrop.style.removeProperty("--resume-frame-height");
  }
  el.declineOpportunityModalBackdrop.classList.remove("hidden");
  window.requestAnimationFrame(() => {
    if (el.declineOpportunityModalBackdrop) {
      el.declineOpportunityModalBackdrop.classList.add("is-open");
    }
  });
  el.declineOpportunityModalBackdrop.setAttribute("aria-hidden", "false");
  document.addEventListener("keydown", trapDeclineOpportunityModalKeyboard);
  const firstReason = el.declineOpportunityForm?.querySelector('input[name="declineOpportunityReason"]');
  if (el.declineOpportunityModalCloseBtn) {
    el.declineOpportunityModalCloseBtn.focus();
  } else if (firstReason) {
    firstReason.focus();
  }
}

function closeDeclineOpportunityModal(options) {
  const immediate = Boolean(options && options.immediate);
  if (!el.declineOpportunityModalBackdrop) {
    return;
  }
  el.declineOpportunityModalBackdrop.classList.remove("is-open");
  el.declineOpportunityModalBackdrop.setAttribute("aria-hidden", "true");
  document.removeEventListener("keydown", trapDeclineOpportunityModalKeyboard);
  if (declineOpportunityModalCloseTimer != null) {
    window.clearTimeout(declineOpportunityModalCloseTimer);
  }
  const finishHide = () => {
    if (
      el.declineOpportunityModalBackdrop &&
      !el.declineOpportunityModalBackdrop.classList.contains("is-open")
    ) {
      el.declineOpportunityModalBackdrop.classList.add("hidden");
      el.declineOpportunityModalBackdrop.classList.remove("resume-modal-backdrop--candidate-framed");
      el.declineOpportunityModalBackdrop.style.removeProperty("--resume-frame-top");
      el.declineOpportunityModalBackdrop.style.removeProperty("--resume-frame-left");
      el.declineOpportunityModalBackdrop.style.removeProperty("--resume-frame-width");
      el.declineOpportunityModalBackdrop.style.removeProperty("--resume-frame-height");
    }
    declineOpportunityModalCloseTimer = null;
  };
  if (immediate) {
    finishHide();
  } else {
    declineOpportunityModalCloseTimer = window.setTimeout(finishHide, 320);
  }
  const returnEl = declineOpportunityModalTrigger;
  declineOpportunityModalTrigger = null;
  if (returnEl && typeof returnEl.focus === "function") {
    returnEl.focus();
  }
}

function declineOpportunityModalFocusables() {
  const root = el.declineOpportunityModalBackdrop?.querySelector(".decline-opportunity-modal");
  if (!root) {
    return [];
  }
  return Array.from(root.querySelectorAll("button, [href], input, select, textarea")).filter(
    (node) => !node.disabled && node.getAttribute("type") !== "hidden",
  );
}

function trapDeclineOpportunityModalKeyboard(event) {
  if (
    !el.declineOpportunityModalBackdrop ||
    el.declineOpportunityModalBackdrop.classList.contains("hidden")
  ) {
    return;
  }

  if (event.key === "Escape") {
    event.preventDefault();
    closeDeclineOpportunityModal();
    return;
  }

  if (event.key !== "Tab") {
    return;
  }

  const focusables = declineOpportunityModalFocusables();
  if (focusables.length === 0) {
    return;
  }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function declineOpportunityFormIsValid() {
  const form = el.declineOpportunityForm;
  if (!form) {
    return false;
  }
  const selected = form.querySelector('input[name="declineOpportunityReason"]:checked');
  if (!selected) {
    const first = form.querySelector('input[name="declineOpportunityReason"]');
    if (first) {
      first.focus();
    }
    return false;
  }
  const comments = (el.declineOpportunityComments?.value || "").trim();
  if (selected.value === "other" && !comments) {
    el.declineOpportunityComments?.focus();
    return false;
  }
  return true;
}

function commitDeclineOpportunityFromForm() {
  const form = el.declineOpportunityForm;
  if (!form) {
    return;
  }
  const selected = form.querySelector('input[name="declineOpportunityReason"]:checked');
  if (!selected) {
    return;
  }
  const comments = (el.declineOpportunityComments?.value || "").trim();
  const label = selected.getAttribute("data-reason-label") || "";
  let reason = label;
  if (selected.value === "other") {
    reason = comments;
  } else if (comments) {
    reason = `${label} — ${comments}`;
  }
  updateStatus("Declined", reason);
  pushMessage("candidate", `I am declining at this time. Reason: ${reason}.`);
  closeDeclineOpportunityModal();
  render();
}

function trapModalKeyboard(event) {
  if (el.declineModalBackdrop.classList.contains("hidden")) {
    return;
  }

  if (event.key === "Escape") {
    event.preventDefault();
    closeDeclineModal();
    return;
  }

  if (event.key !== "Tab") {
    return;
  }

  const focusables = [
    el.declineReason,
    el.cancelDeclineBtn,
    el.confirmDeclineBtn,
  ].filter((node) => !node.disabled);
  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function openResumeModal(triggerButton) {
  if (!el.resumeModalBackdrop) {
    return;
  }
  if (resumeModalCloseTimer != null) {
    window.clearTimeout(resumeModalCloseTimer);
    resumeModalCloseTimer = null;
  }
  resumeModalTrigger = triggerButton != null ? triggerButton : document.activeElement;
  if (state.role === "candidate" && el.candidateApp) {
    const rect = el.candidateApp.getBoundingClientRect();
    const topOffset = 66;
    const top = Math.round(rect.top + topOffset);
    const left = Math.round(rect.left);
    const width = Math.round(rect.width);
    const height = Math.max(0, Math.round(rect.height - topOffset));
    el.resumeModalBackdrop.classList.add("resume-modal-backdrop--candidate-framed");
    el.resumeModalBackdrop.style.setProperty("--resume-frame-top", `${top}px`);
    el.resumeModalBackdrop.style.setProperty("--resume-frame-left", `${left}px`);
    el.resumeModalBackdrop.style.setProperty("--resume-frame-width", `${width}px`);
    el.resumeModalBackdrop.style.setProperty("--resume-frame-height", `${height}px`);
  } else {
    el.resumeModalBackdrop.classList.remove("resume-modal-backdrop--candidate-framed");
    el.resumeModalBackdrop.style.removeProperty("--resume-frame-top");
    el.resumeModalBackdrop.style.removeProperty("--resume-frame-left");
    el.resumeModalBackdrop.style.removeProperty("--resume-frame-width");
    el.resumeModalBackdrop.style.removeProperty("--resume-frame-height");
  }
  el.resumeModalBackdrop.classList.remove("hidden");
  window.requestAnimationFrame(() => {
    if (el.resumeModalBackdrop) {
      el.resumeModalBackdrop.classList.add("is-open");
    }
  });
  el.resumeModalBackdrop.setAttribute("aria-hidden", "false");
  el.resumeModalCloseBtn.focus();
  document.addEventListener("keydown", trapResumeModalKeyboard);
}

function closeResumeModal() {
  if (!el.resumeModalBackdrop) {
    return;
  }
  el.resumeModalBackdrop.classList.remove("is-open");
  el.resumeModalBackdrop.setAttribute("aria-hidden", "true");
  document.removeEventListener("keydown", trapResumeModalKeyboard);
  if (resumeModalCloseTimer != null) {
    window.clearTimeout(resumeModalCloseTimer);
  }
  resumeModalCloseTimer = window.setTimeout(() => {
    if (el.resumeModalBackdrop && !el.resumeModalBackdrop.classList.contains("is-open")) {
      el.resumeModalBackdrop.classList.add("hidden");
      el.resumeModalBackdrop.classList.remove("resume-modal-backdrop--candidate-framed");
      el.resumeModalBackdrop.style.removeProperty("--resume-frame-top");
      el.resumeModalBackdrop.style.removeProperty("--resume-frame-left");
      el.resumeModalBackdrop.style.removeProperty("--resume-frame-width");
      el.resumeModalBackdrop.style.removeProperty("--resume-frame-height");
    }
    resumeModalCloseTimer = null;
  }, 320);
  const returnEl = resumeModalTrigger || el.openResumeModalBtn;
  resumeModalTrigger = null;
  if (returnEl && typeof returnEl.focus === "function") {
    returnEl.focus();
  }
}

function trapResumeModalKeyboard(event) {
  if (!el.resumeModalBackdrop || el.resumeModalBackdrop.classList.contains("hidden")) {
    return;
  }

  if (event.key === "Escape") {
    event.preventDefault();
    closeResumeModal();
    return;
  }

  if (event.key !== "Tab") {
    return;
  }

  const focusables = [el.resumeModalCloseBtn].filter((node) => node && !node.disabled);
  if (focusables.length === 0) {
    return;
  }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function openJobDescModal() {
  if (!el.jobDescModalBackdrop) {
    return;
  }
  if (jobDescModalCloseTimer != null) {
    window.clearTimeout(jobDescModalCloseTimer);
    jobDescModalCloseTimer = null;
  }
  jobDescModalTrigger = document.activeElement;
  if (state.role === "candidate" && el.candidateApp) {
    const rect = el.candidateApp.getBoundingClientRect();
    const topOffset = 66;
    const top = Math.round(rect.top + topOffset);
    const left = Math.round(rect.left);
    const width = Math.round(rect.width);
    const height = Math.max(0, Math.round(rect.height - topOffset));
    el.jobDescModalBackdrop.classList.add("job-desc-modal-backdrop--candidate-framed");
    el.jobDescModalBackdrop.style.setProperty("--job-desc-frame-top", `${top}px`);
    el.jobDescModalBackdrop.style.setProperty("--job-desc-frame-left", `${left}px`);
    el.jobDescModalBackdrop.style.setProperty("--job-desc-frame-width", `${width}px`);
    el.jobDescModalBackdrop.style.setProperty("--job-desc-frame-height", `${height}px`);
  } else {
    el.jobDescModalBackdrop.classList.remove("job-desc-modal-backdrop--candidate-framed");
    el.jobDescModalBackdrop.style.removeProperty("--job-desc-frame-top");
    el.jobDescModalBackdrop.style.removeProperty("--job-desc-frame-left");
    el.jobDescModalBackdrop.style.removeProperty("--job-desc-frame-width");
    el.jobDescModalBackdrop.style.removeProperty("--job-desc-frame-height");
  }
  el.jobDescModalBackdrop.classList.remove("hidden");
  window.requestAnimationFrame(() => {
    if (el.jobDescModalBackdrop) {
      el.jobDescModalBackdrop.classList.add("is-open");
    }
  });
  el.jobDescModalBackdrop.setAttribute("aria-hidden", "false");
  el.jobDescModalCloseBtn.focus();
  document.addEventListener("keydown", trapJobDescModalKeyboard);
}

function closeJobDescModal(options) {
  const immediate = Boolean(options && options.immediate);
  if (!el.jobDescModalBackdrop) {
    return;
  }
  el.jobDescModalBackdrop.classList.remove("is-open");
  el.jobDescModalBackdrop.setAttribute("aria-hidden", "true");
  document.removeEventListener("keydown", trapJobDescModalKeyboard);
  if (jobDescModalCloseTimer != null) {
    window.clearTimeout(jobDescModalCloseTimer);
  }
  const finishHide = () => {
    if (el.jobDescModalBackdrop && !el.jobDescModalBackdrop.classList.contains("is-open")) {
      el.jobDescModalBackdrop.classList.add("hidden");
      el.jobDescModalBackdrop.classList.remove("job-desc-modal-backdrop--candidate-framed");
      el.jobDescModalBackdrop.style.removeProperty("--job-desc-frame-top");
      el.jobDescModalBackdrop.style.removeProperty("--job-desc-frame-left");
      el.jobDescModalBackdrop.style.removeProperty("--job-desc-frame-width");
      el.jobDescModalBackdrop.style.removeProperty("--job-desc-frame-height");
    }
    jobDescModalCloseTimer = null;
  };
  if (immediate) {
    finishHide();
  } else {
    jobDescModalCloseTimer = window.setTimeout(finishHide, 320);
  }
  const returnEl = jobDescModalTrigger || el.openJobDescModalBtn;
  jobDescModalTrigger = null;
  if (returnEl && typeof returnEl.focus === "function") {
    returnEl.focus();
  }
}

function trapJobDescModalKeyboard(event) {
  if (!el.jobDescModalBackdrop || el.jobDescModalBackdrop.classList.contains("hidden")) {
    return;
  }

  if (event.key === "Escape") {
    event.preventDefault();
    closeJobDescModal();
    return;
  }

  if (event.key !== "Tab") {
    return;
  }

  const focusables = [el.jobDescModalCloseBtn].filter((node) => node && !node.disabled);
  if (focusables.length === 0) {
    return;
  }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function syncCancelInterviewConfirmModalTitle() {
  const profile = activeProfile();
  if (el.cancelInterviewConfirmTitle && profile) {
    el.cancelInterviewConfirmTitle.textContent = `Cancel interview with ${profile.fullName}?`;
  }
}

function openCancelInterviewConfirmModal(triggerButton) {
  if (!el.cancelInterviewConfirmBackdrop) {
    return;
  }
  if (cancelInterviewConfirmModalCloseTimer != null) {
    window.clearTimeout(cancelInterviewConfirmModalCloseTimer);
    cancelInterviewConfirmModalCloseTimer = null;
  }
  cancelInterviewConfirmModalTrigger = triggerButton != null ? triggerButton : document.activeElement;
  syncCancelInterviewConfirmModalTitle();
  el.cancelInterviewConfirmBackdrop.classList.remove("hidden");
  window.requestAnimationFrame(() => {
    if (el.cancelInterviewConfirmBackdrop) {
      el.cancelInterviewConfirmBackdrop.classList.add("is-open");
    }
  });
  el.cancelInterviewConfirmBackdrop.setAttribute("aria-hidden", "false");
  if (el.cancelInterviewConfirmKeepBtn) {
    el.cancelInterviewConfirmKeepBtn.focus();
  }
  document.addEventListener("keydown", trapCancelInterviewConfirmModalKeyboard);
}

function closeCancelInterviewConfirmModal(options) {
  const immediate = Boolean(options && options.immediate);
  const returnFocus = !(options && options.returnFocus === false);
  if (!el.cancelInterviewConfirmBackdrop) {
    return;
  }
  el.cancelInterviewConfirmBackdrop.classList.remove("is-open");
  el.cancelInterviewConfirmBackdrop.setAttribute("aria-hidden", "true");
  document.removeEventListener("keydown", trapCancelInterviewConfirmModalKeyboard);
  if (cancelInterviewConfirmModalCloseTimer != null) {
    window.clearTimeout(cancelInterviewConfirmModalCloseTimer);
  }
  const finishHide = () => {
    if (
      el.cancelInterviewConfirmBackdrop &&
      !el.cancelInterviewConfirmBackdrop.classList.contains("is-open")
    ) {
      el.cancelInterviewConfirmBackdrop.classList.add("hidden");
    }
    cancelInterviewConfirmModalCloseTimer = null;
  };
  if (immediate) {
    finishHide();
  } else {
    cancelInterviewConfirmModalCloseTimer = window.setTimeout(finishHide, 320);
  }
  const returnEl = cancelInterviewConfirmModalTrigger || el.recruiterCancelInterviewBtn;
  cancelInterviewConfirmModalTrigger = null;
  if (returnFocus && returnEl && typeof returnEl.focus === "function") {
    returnEl.focus();
  }
}

function trapCancelInterviewConfirmModalKeyboard(event) {
  if (
    !el.cancelInterviewConfirmBackdrop ||
    el.cancelInterviewConfirmBackdrop.classList.contains("hidden")
  ) {
    return;
  }
  if (event.key === "Escape") {
    event.preventDefault();
    closeCancelInterviewConfirmModal();
    return;
  }
  if (event.key !== "Tab") {
    return;
  }
  const focusables = [
    el.cancelInterviewConfirmCloseBtn,
    el.cancelInterviewConfirmKeepBtn,
    el.cancelInterviewConfirmYesBtn,
  ].filter((node) => node && !node.disabled);
  if (focusables.length === 0) {
    return;
  }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function commitRecruiterInterviewCancelFromModal() {
  const bucket = threadStates[state.activeThreadId];
  if (!bucket || state.status !== "Scheduled") {
    return;
  }
  const interviewTimeSelected = Boolean(
    (bucket.candidateInviteSelectedDateLine && bucket.candidateInviteSelectedTimeLine) ||
      bucket.candidateInviteSelectedSlotLabel,
  );
  if (!interviewTimeSelected) {
    return;
  }
  bucket.interviewCanceledByRecruiterAt = new Date();
  closeCancelInterviewConfirmModal({ returnFocus: false });
  render();
  if (el.composerInput && typeof el.composerInput.focus === "function") {
    el.composerInput.focus();
  }
}

function resetCandidateCancelInterviewForm() {
  const form = el.candidateCancelInterviewForm;
  if (form) {
    form.reset();
  }
  syncCandidateCancelInterviewCommentCount();
}

function syncCandidateCancelInterviewCommentCount() {
  const ta = el.candidateCancelInterviewComments;
  const countEl = el.candidateCancelInterviewCommentsCount;
  if (!ta || !countEl) {
    return;
  }
  const n = ta.value.length;
  countEl.textContent = `${n} / 500`;
}

function populateCandidateCancelInterviewModal() {
  const bucket = threadStates[state.activeThreadId];
  if (!bucket) {
    return;
  }
  if (el.candidateCancelInterviewDate) {
    el.candidateCancelInterviewDate.textContent = bucket.candidateInviteSelectedDateLine || "—";
  }
  if (el.candidateCancelInterviewTime) {
    el.candidateCancelInterviewTime.textContent = bucket.candidateInviteSelectedTimeLine || bucket.candidateInviteSelectedSlotLabel || "—";
  }
  if (el.candidateCancelInterviewTz) {
    const tz = el.candidateScheduleInterviewTz?.textContent || "Central Daylight Time (CDT)";
    el.candidateCancelInterviewTz.textContent = tz;
  }
}

function openCandidateCancelInterviewModal(triggerButton) {
  if (!el.candidateCancelInterviewBackdrop) {
    return;
  }
  if (candidateCancelInterviewCloseTimer != null) {
    window.clearTimeout(candidateCancelInterviewCloseTimer);
    candidateCancelInterviewCloseTimer = null;
  }
  candidateCancelInterviewTrigger = triggerButton != null ? triggerButton : document.activeElement;
  resetCandidateCancelInterviewForm();
  if (state.role === "candidate" && el.candidateApp) {
    const rect = el.candidateApp.getBoundingClientRect();
    const topOffset = 66;
    const top = Math.round(rect.top + topOffset);
    const left = Math.round(rect.left);
    const width = Math.round(rect.width);
    const height = Math.max(0, Math.round(rect.height - topOffset));
    el.candidateCancelInterviewBackdrop.classList.add("resume-modal-backdrop--candidate-framed");
    el.candidateCancelInterviewBackdrop.style.setProperty("--resume-frame-top", `${top}px`);
    el.candidateCancelInterviewBackdrop.style.setProperty("--resume-frame-left", `${left}px`);
    el.candidateCancelInterviewBackdrop.style.setProperty("--resume-frame-width", `${width}px`);
    el.candidateCancelInterviewBackdrop.style.setProperty("--resume-frame-height", `${height}px`);
  } else {
    el.candidateCancelInterviewBackdrop.classList.remove("resume-modal-backdrop--candidate-framed");
    el.candidateCancelInterviewBackdrop.style.removeProperty("--resume-frame-top");
    el.candidateCancelInterviewBackdrop.style.removeProperty("--resume-frame-left");
    el.candidateCancelInterviewBackdrop.style.removeProperty("--resume-frame-width");
    el.candidateCancelInterviewBackdrop.style.removeProperty("--resume-frame-height");
  }
  populateCandidateCancelInterviewModal();
  el.candidateCancelInterviewBackdrop.classList.remove("hidden");
  window.requestAnimationFrame(() => {
    if (el.candidateCancelInterviewBackdrop) {
      el.candidateCancelInterviewBackdrop.classList.add("is-open");
    }
  });
  el.candidateCancelInterviewBackdrop.setAttribute("aria-hidden", "false");
  document.addEventListener("keydown", trapCandidateCancelInterviewKeyboard);
  if (el.candidateCancelInterviewCloseBtn) {
    el.candidateCancelInterviewCloseBtn.focus();
  }
}

function closeCandidateCancelInterviewModal(options) {
  const immediate = Boolean(options && options.immediate);
  if (!el.candidateCancelInterviewBackdrop) {
    return;
  }
  el.candidateCancelInterviewBackdrop.classList.remove("is-open");
  el.candidateCancelInterviewBackdrop.setAttribute("aria-hidden", "true");
  document.removeEventListener("keydown", trapCandidateCancelInterviewKeyboard);
  if (candidateCancelInterviewCloseTimer != null) {
    window.clearTimeout(candidateCancelInterviewCloseTimer);
  }
  const finishHide = () => {
    if (el.candidateCancelInterviewBackdrop && !el.candidateCancelInterviewBackdrop.classList.contains("is-open")) {
      el.candidateCancelInterviewBackdrop.classList.add("hidden");
      el.candidateCancelInterviewBackdrop.classList.remove("resume-modal-backdrop--candidate-framed");
      el.candidateCancelInterviewBackdrop.style.removeProperty("--resume-frame-top");
      el.candidateCancelInterviewBackdrop.style.removeProperty("--resume-frame-left");
      el.candidateCancelInterviewBackdrop.style.removeProperty("--resume-frame-width");
      el.candidateCancelInterviewBackdrop.style.removeProperty("--resume-frame-height");
    }
    candidateCancelInterviewCloseTimer = null;
  };
  if (immediate) {
    finishHide();
  } else {
    candidateCancelInterviewCloseTimer = window.setTimeout(finishHide, 320);
  }
  const returnEl = candidateCancelInterviewTrigger;
  candidateCancelInterviewTrigger = null;
  if (returnEl && typeof returnEl.focus === "function") {
    returnEl.focus();
  }
}

function candidateCancelInterviewFocusables() {
  const root = el.candidateCancelInterviewBackdrop?.querySelector(".candidate-cancel-interview");
  if (!root) {
    return [];
  }
  return Array.from(root.querySelectorAll("button, [href], input, select, textarea")).filter(
    (node) => !node.disabled && node.getAttribute("type") !== "hidden",
  );
}

function trapCandidateCancelInterviewKeyboard(event) {
  if (!el.candidateCancelInterviewBackdrop || el.candidateCancelInterviewBackdrop.classList.contains("hidden")) {
    return;
  }
  if (event.key === "Escape") {
    event.preventDefault();
    closeCandidateCancelInterviewModal();
    return;
  }
  if (event.key !== "Tab") {
    return;
  }
  const focusables = candidateCancelInterviewFocusables();
  if (focusables.length === 0) {
    return;
  }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function candidateCancelInterviewFormIsValid() {
  const form = el.candidateCancelInterviewForm;
  if (!form) {
    return false;
  }
  const selected = form.querySelector('input[name="candidateCancelInterviewReason"]:checked');
  if (!selected) {
    const first = form.querySelector('input[name="candidateCancelInterviewReason"]');
    if (first) {
      first.focus();
    }
    return false;
  }
  const comments = (el.candidateCancelInterviewComments?.value || "").trim();
  if (selected.value === "other" && !comments) {
    el.candidateCancelInterviewComments?.focus();
    return false;
  }
  return true;
}

function commitCandidateCancelInterviewFromForm() {
  const bucket = threadStates[state.activeThreadId];
  if (!bucket || state.role !== "candidate" || state.status !== "Scheduled") {
    return;
  }
  if (!candidateCancelInterviewFormIsValid()) {
    return;
  }
  bucket.interviewCanceledByCandidateAt = new Date();
  closeCandidateCancelInterviewModal({ immediate: true });
  render();
  scrollCandidateLandingToBottom();
}

function populatePhoneDetailsModal() {
  const list = el.phoneDetailsModalList;
  const nameEl = el.phoneDetailsModalCandidate;
  const profile = activeProfile();
  if (!list || !profile) {
    return;
  }
  if (nameEl) {
    nameEl.textContent = profile.fullName;
  }
  list.innerHTML = "";
  const phones = profile.phones || [];
  if (phones.length === 0) {
    const empty = document.createElement("p");
    empty.className = "phone-details-modal__empty";
    empty.textContent = "No phone numbers on file.";
    list.appendChild(empty);
    return;
  }
  phones.forEach(({ label, number }) => {
    const row = document.createElement("div");
    row.className = "phone-details-modal__row";
    const lab = document.createElement("span");
    lab.className = "phone-details-modal__label";
    lab.textContent = label;
    const link = document.createElement("a");
    link.className = "phone-details-modal__number";
    const digits = String(number).replace(/\D/g, "");
    link.href = digits ? `tel:${digits}` : "#";
    link.textContent = number;
    row.appendChild(lab);
    row.appendChild(link);
    list.appendChild(row);
  });
}

function openPhoneDetailsModal() {
  if (!el.phoneDetailsModalBackdrop) {
    return;
  }
  populatePhoneDetailsModal();
  phoneDetailsModalTrigger = document.activeElement;
  el.phoneDetailsModalBackdrop.classList.remove("hidden");
  el.phoneDetailsModalBackdrop.setAttribute("aria-hidden", "false");
  if (el.phoneDetailsModalCloseBtn) {
    el.phoneDetailsModalCloseBtn.focus();
  }
  document.addEventListener("keydown", trapPhoneDetailsModalKeyboard);
}

function closePhoneDetailsModal() {
  if (!el.phoneDetailsModalBackdrop) {
    return;
  }
  el.phoneDetailsModalBackdrop.classList.add("hidden");
  el.phoneDetailsModalBackdrop.setAttribute("aria-hidden", "true");
  document.removeEventListener("keydown", trapPhoneDetailsModalKeyboard);
  const returnEl = phoneDetailsModalTrigger || el.openPhoneDetailsBtn;
  phoneDetailsModalTrigger = null;
  if (returnEl && typeof returnEl.focus === "function") {
    returnEl.focus();
  }
}

function trapPhoneDetailsModalKeyboard(event) {
  if (!el.phoneDetailsModalBackdrop || el.phoneDetailsModalBackdrop.classList.contains("hidden")) {
    return;
  }

  if (event.key === "Escape") {
    event.preventDefault();
    closePhoneDetailsModal();
    return;
  }

  if (event.key !== "Tab") {
    return;
  }

  const numberLinks = el.phoneDetailsModalList
    ? Array.from(el.phoneDetailsModalList.querySelectorAll("a.phone-details-modal__number"))
    : [];
  const focusables = [
    el.phoneDetailsModalCloseBtn,
    ...numberLinks,
    el.phoneDetailsModalDoneBtn,
  ].filter((node) => node && !node.disabled);
  if (focusables.length === 0) {
    return;
  }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function scheduleModalFocusableElements() {
  const root = el.scheduleModalBackdrop?.querySelector(".schedule-modal");
  if (!root) {
    return [];
  }
  return Array.from(root.querySelectorAll("button, a[href], input, select, textarea")).filter(
    (node) => !node.disabled && node.getAttribute("type") !== "hidden",
  );
}

function updateScheduleModalOpeningCount() {
  const countEl = document.getElementById("scheduleModalOpeningCount");
  if (!countEl || !el.scheduleModalBackdrop) {
    return;
  }
  const bucket = threadStates[state.activeThreadId];
  if (!bucket) {
    countEl.textContent = "0";
    return;
  }
  if (!bucket.scheduleInviteSelectionsByWeek) {
    bucket.scheduleInviteSelectionsByWeek = {};
  }
  const currentWeekKey = String(scheduleModalWeekStart.getTime());
  const currentWeekIndices = [];
  el.scheduleModalBackdrop.querySelectorAll(".schedule-modal__g-slot").forEach((slot, i) => {
    if (slot.classList.contains("schedule-modal__g-slot--selected")) {
      currentWeekIndices.push(i);
    }
  });
  // Use the current UI state for the visible week, then sum across all weeks.
  const mergedByWeek = {
    ...bucket.scheduleInviteSelectionsByWeek,
    [currentWeekKey]: currentWeekIndices,
  };
  const total = Object.values(mergedByWeek).reduce((sum, indices) => {
    return sum + (Array.isArray(indices) ? indices.length : 0);
  }, 0);
  countEl.textContent = String(total);
}

function resetScheduleModalAvailability() {
  if (!el.scheduleModalBackdrop) {
    return;
  }
  el.scheduleModalBackdrop.querySelectorAll(".schedule-modal__g-slot").forEach((slot) => {
    slot.classList.remove("schedule-modal__g-slot--selected", "schedule-modal__g-slot--na");
    if (slot.classList.contains("schedule-modal__g-slot--busy")) {
      slot.removeAttribute("role");
      slot.removeAttribute("tabindex");
      slot.removeAttribute("aria-pressed");
      slot.setAttribute("aria-label", "Busy — from your linked calendar");
    } else {
      slot.setAttribute("role", "button");
      slot.setAttribute("aria-pressed", "false");
      slot.setAttribute("aria-label", "Select to offer this time slot");
    }
  });
  updateScheduleModalOpeningCount();
}

function toggleScheduleModalSlot(slot) {
  if (
    !slot.classList.contains("schedule-modal__g-slot") ||
    slot.classList.contains("schedule-modal__g-slot--busy") ||
    slot.classList.contains("schedule-modal__g-slot--na")
  ) {
    return;
  }
  slot.classList.toggle("schedule-modal__g-slot--selected");
  slot.setAttribute("aria-pressed", slot.classList.contains("schedule-modal__g-slot--selected") ? "true" : "false");
  updateScheduleModalOpeningCount();
}

function finalizeScheduleModalSlotsForSend() {
  if (!el.scheduleModalBackdrop) {
    return;
  }
  el.scheduleModalBackdrop.querySelectorAll(".schedule-modal__g-slot").forEach((slot) => {
    if (slot.classList.contains("schedule-modal__g-slot--busy")) {
      return;
    }
    if (slot.classList.contains("schedule-modal__g-slot--selected")) {
      return;
    }
    slot.classList.add("schedule-modal__g-slot--na");
    slot.removeAttribute("role");
    slot.removeAttribute("aria-pressed");
    slot.setAttribute("aria-label", "Not available");
  });
}

function openScheduleModal(options) {
  if (!el.scheduleModalBackdrop) {
    return;
  }
  const restoreSelection = Boolean(options && options.restoreSelection);
  syncScheduleModalLabels();
  const bucket = threadStates[state.activeThreadId];
  if (el.scheduleModalMessage) {
    el.scheduleModalMessage.value =
      restoreSelection && bucket?.scheduleInviteNote ? bucket.scheduleInviteNote : "";
  }
  if (restoreSelection) {
    if (bucket && bucket.scheduleInviteWeekStartMs != null) {
      scheduleModalWeekStart.setTime(bucket.scheduleInviteWeekStartMs);
    }
    const durSel = document.getElementById("scheduleModalDuration");
    if (durSel && bucket?.scheduleInviteDurationLabel) {
      const mins = parseInviteDurationMinutes(bucket.scheduleInviteDurationLabel);
      const allowed = new Set([30, 45, 60]);
      if (allowed.has(mins)) {
        durSel.value = String(mins);
      }
    }
  }
  renderScheduleModalCalendarWeek();
  resetScheduleModalAvailability();
  if (restoreSelection) {
    restoreScheduleModalSlotSelection();
  }
  scheduleModalTrigger = document.activeElement;
  el.scheduleModalBackdrop.classList.remove("hidden");
  el.scheduleModalBackdrop.setAttribute("aria-hidden", "false");
  document.addEventListener("keydown", trapScheduleModalKeyboard);
  if (el.scheduleModalCloseBtn) {
    el.scheduleModalCloseBtn.focus();
  }
}

function closeScheduleModal() {
  if (!el.scheduleModalBackdrop) {
    return;
  }
  el.scheduleModalBackdrop.classList.add("hidden");
  el.scheduleModalBackdrop.setAttribute("aria-hidden", "true");
  document.removeEventListener("keydown", trapScheduleModalKeyboard);
  const returnEl =
    scheduleModalTrigger ||
    el.openScheduleModalInviteBtn ||
    el.scheduleInterviewNudgeCta ||
    el.recruiterEditAvailabilityBtn ||
    el.recruiterRescheduleInterviewBtn ||
    el.recruiterRescheduleRequestEditBtn;
  scheduleModalTrigger = null;
  if (returnEl && typeof returnEl.focus === "function") {
    returnEl.focus();
  }
}

function trapScheduleModalKeyboard(event) {
  if (!el.scheduleModalBackdrop || el.scheduleModalBackdrop.classList.contains("hidden")) {
    return;
  }

  if (event.key === "Escape") {
    event.preventDefault();
    closeScheduleModal();
    return;
  }

  if (event.key !== "Tab") {
    return;
  }

  const focusables = scheduleModalFocusableElements();
  if (focusables.length === 0) {
    return;
  }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function hideAvailabilityUpdatedToast() {
  if (availabilityToastHideTimer != null) {
    window.clearTimeout(availabilityToastHideTimer);
    availabilityToastHideTimer = null;
  }
  if (el.availabilityToast) {
    el.availabilityToast.classList.add("hidden");
  }
}

function showAvailabilityUpdatedToast() {
  if (!el.availabilityToast) {
    return;
  }
  if (availabilityToastHideTimer != null) {
    window.clearTimeout(availabilityToastHideTimer);
    availabilityToastHideTimer = null;
  }
  el.availabilityToast.classList.remove("hidden");
  availabilityToastHideTimer = window.setTimeout(() => {
    availabilityToastHideTimer = null;
    hideAvailabilityUpdatedToast();
  }, 6000);
}

function onScheduleModalSendConfirm() {
  finalizeScheduleModalSlotsForSend();
  const bucket = threadStates[state.activeThreadId];
  const hadCandidatePick = Boolean(
    bucket &&
      ((bucket.candidateInviteSelectedDateLine && bucket.candidateInviteSelectedTimeLine) ||
        bucket.candidateInviteSelectedSlotLabel),
  );
  if (hadCandidatePick && bucket) {
    bucket.interviewCanceledByRecruiterAt = null;
    bucket.interviewCanceledByCandidateAt = null;
    const profileForArchive = activeProfile();
    const dateDisp = candidateScheduledDisplayDateLine(bucket);
    const timeDisp = candidateScheduledDisplayTimeLine(bucket);
    const legacy = bucket.candidateInviteSelectedSlotLabel;
    if (bucket.candidateInviteSelectedDateLine) {
      bucket.canceledInterviewDisplayDateLine = dateDisp;
      bucket.canceledInterviewDisplayTimeLine = timeDisp || "";
    } else if (legacy) {
      bucket.canceledInterviewDisplayDateLine = legacy;
      bucket.canceledInterviewDisplayTimeLine = "";
    } else {
      bucket.canceledInterviewDisplayDateLine = "";
      bucket.canceledInterviewDisplayTimeLine = timeDisp || "";
    }
    const schedMsgAt = bucket.candidateInterviewScheduledCardSentAt || bucket.scheduleInviteSentAt;
    bucket.canceledInterviewCardMsgAt = schedMsgAt;
    bucket.interviewRescheduleByRecruiterAt = new Date();
    if (!bucket.candidateInterviewArchiveTimeline) {
      bucket.candidateInterviewArchiveTimeline = [];
    }
    if (profileForArchive) {
      bucket.candidateInterviewArchiveTimeline.push({
        kind: "pair",
        invite: {
          jobTitle: profileForArchive.jobCardTitle,
          jobCompany: profileForArchive.jobCardCompany,
          locationShort: profileForArchive.jobOpportunity?.locationShort || "",
          durationLabel: bucket.scheduleInviteDurationLabel || "30 minutes",
          slotDateDisplay: dateDisp,
          slotTimeDisplay: timeDisp || "",
          legacyDisplay: legacy || "",
          msgAtMs: bucket.scheduleInviteSentAt ? new Date(bucket.scheduleInviteSentAt).getTime() : null,
        },
        scheduledCanceled: {
          displayDate: dateDisp,
          displayTime: timeDisp || "",
          legacyLine: legacy || "",
          msgAtMs: schedMsgAt ? new Date(schedMsgAt).getTime() : null,
        },
      });
    }
    bucket.candidateInviteSelectedDateLine = null;
    bucket.candidateInviteSelectedTimeLine = null;
    bucket.candidateInviteSelectedSlotLabel = null;
    bucket.candidateInterviewScheduledCardSentAt = null;
    bucket.candidateScheduledConfirmationVariant = null;
  }
  if (state.status === "Interested") {
    updateStatus("Scheduled");
  }
  recordScheduleInviteSentFromModal();
  captureAndStoreScheduleInviteSelection();
  closeScheduleModal();
  render();
  showAvailabilityUpdatedToast();
}

el.roleRecruiter.addEventListener("click", () => setRole("recruiter"));
el.roleCandidate.addEventListener("click", () => setRole("candidate"));

const candidateHeaderBackBtn = document.getElementById("candidateHeaderBackBtn");
if (candidateHeaderBackBtn) {
  candidateHeaderBackBtn.addEventListener("click", () => setRole("recruiter"));
}

el.sendBtn.addEventListener("click", () => {
  withButtonFakeLoad(el.sendBtn, onSendRecruiter);
});
el.composerInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    onSendRecruiter();
  }
});

el.sendBtnCandidate.addEventListener("click", () => {
  withButtonFakeLoad(el.sendBtnCandidate, onSendCandidate);
});
el.composerInputCandidate.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    onSendCandidate();
  }
});

if (el.openResumeModalBtn) {
  el.openResumeModalBtn.addEventListener("click", () => openResumeModal(el.openResumeModalBtn));
}

const candidateResumeLink = document.getElementById("candidateResumeLink");
if (candidateResumeLink) {
  candidateResumeLink.addEventListener("click", (e) => {
    e.preventDefault();
    openResumeModal(candidateResumeLink);
  });
}

if (el.candidateApp) {
  el.candidateApp.addEventListener("click", (e) => {
    if (e.target.closest("[data-open-job-desc-modal]")) {
      openJobDescModal();
      return;
    }
    const scheduleInviteBtn = e.target.closest("[data-candidate-schedule-interview]");
    if (scheduleInviteBtn) {
      withButtonFakeLoad(scheduleInviteBtn, () => openCandidateScheduleInterviewModal(scheduleInviteBtn));
      return;
    }
    const declineInviteBtn = e.target.closest("[data-candidate-decline-invitation]");
    if (declineInviteBtn) {
      withButtonFakeLoad(declineInviteBtn, () => openDeclineModal(declineInviteBtn));
      return;
    }
    const joinLobbyBtn = e.target.closest("#candidateJoinInterviewLobbyBtn");
    if (joinLobbyBtn) {
      withButtonFakeLoad(joinLobbyBtn, () => {});
      return;
    }
    const rescheduleInterviewBtn = e.target.closest("#candidateRescheduleInterviewBtn");
    if (rescheduleInterviewBtn) {
      withButtonFakeLoad(rescheduleInterviewBtn, () => openCandidateScheduleInterviewModal(rescheduleInterviewBtn));
      return;
    }
    const cancelInterviewBtn = e.target.closest("#candidateCancelInterviewBtn");
    if (cancelInterviewBtn) {
      withButtonFakeLoad(cancelInterviewBtn, () => openCandidateCancelInterviewModal(cancelInterviewBtn));
      return;
    }
  });
}

const candidateConfirmInterestBtn = document.getElementById("candidateConfirmInterestBtn");
if (candidateConfirmInterestBtn) {
  candidateConfirmInterestBtn.addEventListener("click", () => {
    withButtonFakeLoad(candidateConfirmInterestBtn, () => {
      if (state.role !== "candidate" || state.status !== "Awaiting") {
        return;
      }
      markCandidateInterested();
    });
  });
}

const candidateDeclineInterestBtn = document.getElementById("candidateDeclineInterestBtn");
if (candidateDeclineInterestBtn) {
  candidateDeclineInterestBtn.addEventListener("click", () => {
    withButtonFakeLoad(candidateDeclineInterestBtn, () => {
      if (state.role !== "candidate" || state.status !== "Awaiting") {
        return;
      }
      openDeclineOpportunityModal(candidateDeclineInterestBtn);
    });
  });
}
if (el.resumeModalCloseBtn) {
  el.resumeModalCloseBtn.addEventListener("click", closeResumeModal);
}
if (el.resumeModalBackdrop) {
  el.resumeModalBackdrop.addEventListener("click", (event) => {
    if (event.target === el.resumeModalBackdrop) {
      closeResumeModal();
    }
  });
}

if (el.openJobDescModalBtn) {
  el.openJobDescModalBtn.addEventListener("click", openJobDescModal);
}
if (el.jobDescModalCloseBtn) {
  el.jobDescModalCloseBtn.addEventListener("click", closeJobDescModal);
}
if (el.jobDescModalBackdrop) {
  el.jobDescModalBackdrop.addEventListener("click", (event) => {
    if (event.target === el.jobDescModalBackdrop) {
      closeJobDescModal();
    }
  });
}

if (el.candidateScheduleInterviewCloseBtn) {
  el.candidateScheduleInterviewCloseBtn.addEventListener("click", () => closeCandidateScheduleInterviewModal());
}
if (el.candidateScheduleInterviewContinueBtn) {
  el.candidateScheduleInterviewContinueBtn.addEventListener("click", () => {
    withButtonFakeLoad(el.candidateScheduleInterviewContinueBtn, onCandidateScheduleInterviewContinue);
  });
}
if (el.candidateCancelInterviewCloseBtn) {
  el.candidateCancelInterviewCloseBtn.addEventListener("click", () => closeCandidateCancelInterviewModal());
}
if (el.candidateCancelInterviewBackdrop) {
  el.candidateCancelInterviewBackdrop.addEventListener("click", (event) => {
    if (event.target === el.candidateCancelInterviewBackdrop) {
      closeCandidateCancelInterviewModal();
    }
  });
}
if (el.candidateCancelInterviewComments) {
  el.candidateCancelInterviewComments.addEventListener("input", syncCandidateCancelInterviewCommentCount);
}
if (el.candidateCancelInterviewForm) {
  el.candidateCancelInterviewForm.addEventListener("submit", (e) => {
    e.preventDefault();
    withButtonFakeLoad(el.candidateCancelInterviewSubmitBtn, commitCandidateCancelInterviewFromForm);
  });
}
if (el.candidateCancelInterviewRescheduleBtn) {
  el.candidateCancelInterviewRescheduleBtn.addEventListener("click", () => {
    withButtonFakeLoad(el.candidateCancelInterviewRescheduleBtn, () => {
      closeCandidateCancelInterviewModal({ immediate: true });
      openCandidateScheduleInterviewModal(el.candidateCancelInterviewRescheduleBtn);
    });
  });
}
if (el.declineOpportunityModalCloseBtn) {
  el.declineOpportunityModalCloseBtn.addEventListener("click", () => closeDeclineOpportunityModal());
}
if (el.declineOpportunityCancelBtn) {
  el.declineOpportunityCancelBtn.addEventListener("click", () => closeDeclineOpportunityModal());
}
if (el.declineOpportunityModalBackdrop) {
  el.declineOpportunityModalBackdrop.addEventListener("click", (event) => {
    if (event.target === el.declineOpportunityModalBackdrop) {
      closeDeclineOpportunityModal();
    }
  });
}
if (el.declineOpportunityForm) {
  el.declineOpportunityForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!declineOpportunityFormIsValid()) {
      return;
    }
    const submitBtn = el.declineOpportunitySubmitBtn;
    if (submitBtn) {
      withButtonFakeLoad(submitBtn, () => commitDeclineOpportunityFromForm());
    } else {
      commitDeclineOpportunityFromForm();
    }
  });
}
if (el.declineOpportunityComments) {
  el.declineOpportunityComments.addEventListener("input", syncDeclineOpportunityCommentCount);
}

if (el.candidateScheduleInterviewBackdrop) {
  el.candidateScheduleInterviewBackdrop.addEventListener("click", (e) => {
    const pill = e.target.closest(".candidate-schedule-interview__date-pill");
    if (pill && pill.dataset.candidateScheduleDate) {
      setCandidateScheduleInterviewActiveDate(pill.dataset.candidateScheduleDate);
      return;
    }
    if (e.target === el.candidateScheduleInterviewBackdrop) {
      closeCandidateScheduleInterviewModal();
    }
  });
  el.candidateScheduleInterviewBackdrop.addEventListener("change", (e) => {
    const t = e.target;
    if (t && t.getAttribute("name") === "candidateScheduleSlot" && t.type === "radio") {
      candidateScheduleSelectedId = t.value;
      syncCandidateScheduleInterviewSummary();
    }
  });
}

if (el.openPhoneDetailsBtn) {
  el.openPhoneDetailsBtn.addEventListener("click", openPhoneDetailsModal);
}
if (el.phoneDetailsModalCloseBtn) {
  el.phoneDetailsModalCloseBtn.addEventListener("click", closePhoneDetailsModal);
}
if (el.phoneDetailsModalDoneBtn) {
  el.phoneDetailsModalDoneBtn.addEventListener("click", closePhoneDetailsModal);
}
if (el.phoneDetailsModalBackdrop) {
  el.phoneDetailsModalBackdrop.addEventListener("click", (event) => {
    if (event.target === el.phoneDetailsModalBackdrop) {
      closePhoneDetailsModal();
    }
  });
}

if (el.scheduleModalBackdrop) {
  el.scheduleModalBackdrop.addEventListener("click", (event) => {
    const slot = event.target.closest(".schedule-modal__g-slot");
    if (!slot || !el.scheduleModalBackdrop.contains(slot)) {
      return;
    }
    toggleScheduleModalSlot(slot);
  });
}

if (el.scheduleModalWeekPrevBtn) {
  el.scheduleModalWeekPrevBtn.addEventListener("click", () => shiftScheduleModalWeek(-1));
}
if (el.scheduleModalWeekNextBtn) {
  el.scheduleModalWeekNextBtn.addEventListener("click", () => shiftScheduleModalWeek(1));
}

if (el.openScheduleModalInviteBtn) {
  el.openScheduleModalInviteBtn.addEventListener("click", () => {
    withButtonFakeLoad(el.openScheduleModalInviteBtn, openScheduleModal);
  });
}
if (el.recruiterEditAvailabilityBtn) {
  el.recruiterEditAvailabilityBtn.addEventListener("click", () => {
    withButtonFakeLoad(el.recruiterEditAvailabilityBtn, () => openScheduleModal({ restoreSelection: true }));
  });
}
if (el.recruiterJoinInterviewLobbyBtn) {
  el.recruiterJoinInterviewLobbyBtn.addEventListener("click", () => {
    withButtonFakeLoad(el.recruiterJoinInterviewLobbyBtn, () => {});
  });
}
if (el.recruiterRescheduleInterviewBtn) {
  el.recruiterRescheduleInterviewBtn.addEventListener("click", () => {
    withButtonFakeLoad(el.recruiterRescheduleInterviewBtn, () => openScheduleModal({ restoreSelection: true }));
  });
}
if (el.recruiterCancelInterviewBtn) {
  el.recruiterCancelInterviewBtn.addEventListener("click", () => {
    const bucket = threadStates[state.activeThreadId];
    if (!bucket || state.status !== "Scheduled") {
      return;
    }
    const interviewTimeSelected = Boolean(
      (bucket.candidateInviteSelectedDateLine && bucket.candidateInviteSelectedTimeLine) ||
        bucket.candidateInviteSelectedSlotLabel,
    );
    if (!interviewTimeSelected) {
      return;
    }
    openCancelInterviewConfirmModal(el.recruiterCancelInterviewBtn);
  });
}
if (el.cancelInterviewConfirmCloseBtn) {
  el.cancelInterviewConfirmCloseBtn.addEventListener("click", () => closeCancelInterviewConfirmModal());
}
if (el.cancelInterviewConfirmKeepBtn) {
  el.cancelInterviewConfirmKeepBtn.addEventListener("click", () => closeCancelInterviewConfirmModal());
}
if (el.cancelInterviewConfirmYesBtn) {
  el.cancelInterviewConfirmYesBtn.addEventListener("click", () => {
    withButtonFakeLoad(el.cancelInterviewConfirmYesBtn, commitRecruiterInterviewCancelFromModal);
  });
}
if (el.cancelInterviewConfirmBackdrop) {
  el.cancelInterviewConfirmBackdrop.addEventListener("click", (event) => {
    if (event.target === el.cancelInterviewConfirmBackdrop) {
      closeCancelInterviewConfirmModal();
    }
  });
}
if (el.recruiterRescheduleRequestEditBtn) {
  el.recruiterRescheduleRequestEditBtn.addEventListener("click", () => {
    withButtonFakeLoad(el.recruiterRescheduleRequestEditBtn, () => openScheduleModal({ restoreSelection: true }));
  });
}
if (el.scheduleModalCloseBtn) {
  el.scheduleModalCloseBtn.addEventListener("click", closeScheduleModal);
}
if (el.scheduleModalCancelBtn) {
  el.scheduleModalCancelBtn.addEventListener("click", closeScheduleModal);
}
if (el.scheduleModalSendBtn) {
  el.scheduleModalSendBtn.addEventListener("click", () => {
    withButtonFakeLoad(el.scheduleModalSendBtn, onScheduleModalSendConfirm);
  });
}
if (el.availabilityToastCloseBtn) {
  el.availabilityToastCloseBtn.addEventListener("click", hideAvailabilityUpdatedToast);
}
if (el.scheduleModalBackdrop) {
  el.scheduleModalBackdrop.addEventListener("click", (event) => {
    if (event.target === el.scheduleModalBackdrop) {
      closeScheduleModal();
    }
  });
}

if (el.scheduleInterviewNudgeClose) {
  el.scheduleInterviewNudgeClose.addEventListener("click", () => {
    const bucket = threadStates[state.activeThreadId];
    if (bucket) {
      bucket.scheduleNudgeDismissed = true;
    }
    render();
  });
}

if (el.scheduleInterviewNudgeCta) {
  el.scheduleInterviewNudgeCta.addEventListener("click", () => {
    if (state.status !== "Interested") {
      return;
    }
    withButtonFakeLoad(el.scheduleInterviewNudgeCta, openScheduleModal);
  });
}

el.cancelDeclineBtn.addEventListener("click", closeDeclineModal);
el.confirmDeclineBtn.addEventListener("click", () => {
  const reason = el.declineReason.value;
  if (!reason) {
    el.declineReason.focus();
    return;
  }
  updateStatus("Declined", reason);
  pushMessage("candidate", `I am declining at this time. Reason: ${reason}.`);
  closeDeclineModal();
  render();
});

const bootTime = new Date();
if (el.statusTimestamp) {
  el.statusTimestamp.textContent = `Last updated: ${formatTime(bootTime)}`;
}
el.statusTimestampCandidate.textContent = `Last updated: ${formatTime(bootTime)}`;

wireConvoListItems();
renderThread();
renderCandidateThread();
render();
renderScheduleModalCalendarWeek();
