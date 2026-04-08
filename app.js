const state = {
  role: "recruiter",
  status: "Awaiting",
  declineReason: null,
  messages: [
    {
      author: "recruiter",
      text: "Hi Taylor, thanks for applying. Would you be open to a quick chat?",
      sentAt: new Date(),
    },
  ],
};

const el = {
  roleRecruiter: document.getElementById("roleRecruiter"),
  roleCandidate: document.getElementById("roleCandidate"),
  statusChip: document.getElementById("statusChip"),
  statusTimestamp: document.getElementById("statusTimestamp"),
  statusBanner: document.getElementById("statusBanner"),
  actionBar: document.getElementById("actionBar"),
  thread: document.getElementById("thread"),
  composerInput: document.getElementById("composerInput"),
  sendBtn: document.getElementById("sendBtn"),
  declineModalBackdrop: document.getElementById("declineModalBackdrop"),
  declineReason: document.getElementById("declineReason"),
  cancelDeclineBtn: document.getElementById("cancelDeclineBtn"),
  confirmDeclineBtn: document.getElementById("confirmDeclineBtn"),
};

let declineTriggerButton = null;

function formatTime(date) {
  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

function updateStatus(nextStatus, reason) {
  state.status = nextStatus;
  if (reason) {
    state.declineReason = reason;
  }
  const now = new Date();
  el.statusTimestamp.textContent = `Last updated: ${formatTime(now)}`;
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

function controlsForRole() {
  if (state.role === "candidate" && state.status === "Awaiting") {
    return [
      { id: "interested", label: "Mark Interested", kind: "primary" },
      { id: "decline", label: "Decline", kind: "danger" },
    ];
  }
  if (state.role === "recruiter" && state.status === "Interested") {
    return [{ id: "scheduled", label: "Set to Scheduled", kind: "primary" }];
  }
  return [];
}

function pushMessage(author, text) {
  state.messages.push({ author, text, sentAt: new Date() });
  renderThread();
}

function renderThread() {
  el.thread.innerHTML = "";
  state.messages.forEach((msg) => {
    const wrapper = document.createElement("div");
    wrapper.className = `message ${msg.author}`;
    wrapper.innerHTML = `
      <div>${msg.text}</div>
      <div class="meta">${msg.author} - ${formatTime(msg.sentAt)}</div>
    `;
    el.thread.appendChild(wrapper);
  });
  el.thread.scrollTop = el.thread.scrollHeight;
}

function renderActions() {
  el.actionBar.innerHTML = "";
  controlsForRole().forEach((action) => {
    const btn = document.createElement("button");
    btn.textContent = action.label;
    btn.dataset.action = action.id;
    if (action.kind) {
      btn.classList.add(action.kind);
    }
    btn.addEventListener("click", () => {
      if (action.id === "interested") {
        updateStatus("Interested");
        pushMessage("candidate", "I am interested. Happy to continue.");
      }
      if (action.id === "scheduled") {
        updateStatus("Scheduled");
        pushMessage("recruiter", "Great, I scheduled us for Thursday at 2 PM.");
      }
      if (action.id === "decline") {
        openDeclineModal(btn);
      }
      render();
    });
    el.actionBar.appendChild(btn);
  });
}

function isComposerLocked() {
  return state.role === "recruiter" && state.status === "Declined";
}

function renderComposer() {
  const locked = isComposerLocked();
  el.composerInput.disabled = locked;
  el.sendBtn.disabled = locked;
  el.composerInput.placeholder = locked
    ? "Composer is locked after candidate decline"
    : "Write a message...";
}

function renderRoleToggle() {
  el.roleRecruiter.classList.toggle("active", state.role === "recruiter");
  el.roleCandidate.classList.toggle("active", state.role === "candidate");
}

function renderStatus() {
  el.statusChip.textContent = `Status: ${state.status}`;
  el.statusBanner.textContent = bannerText();
}

function render() {
  renderRoleToggle();
  renderStatus();
  renderActions();
  renderComposer();
}

function withFakeSendDelay(author, text) {
  const skeleton = document.createElement("div");
  skeleton.className = `skeleton message ${author}`;
  skeleton.dataset.loading = "true";
  el.thread.appendChild(skeleton);
  el.thread.scrollTop = el.thread.scrollHeight;

  setTimeout(() => {
    skeleton.remove();
    pushMessage(author, text);
  }, 950);
}

function onSend() {
  const text = el.composerInput.value.trim();
  if (!text || isComposerLocked()) {
    return;
  }
  withFakeSendDelay(state.role, text);
  el.composerInput.value = "";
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

el.roleRecruiter.addEventListener("click", () => {
  state.role = "recruiter";
  render();
});

el.roleCandidate.addEventListener("click", () => {
  state.role = "candidate";
  render();
});

el.sendBtn.addEventListener("click", onSend);
el.composerInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    onSend();
  }
});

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

renderThread();
render();
