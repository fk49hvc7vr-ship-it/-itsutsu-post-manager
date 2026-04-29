const STORAGE_KEY = "itsutsuPostStocks";

const state = {
  posts: loadPosts(),
  currentEditId: null,
};

const els = {
  tabs: document.querySelectorAll(".tab-button"),
  views: {
    all: document.getElementById("view-all"),
    form: document.getElementById("view-form"),
    unposted: document.getElementById("view-unposted"),
    note: document.getElementById("view-note"),
  },
  lists: {
    all: document.getElementById("all-list"),
    unposted: document.getElementById("unposted-list"),
    note: document.getElementById("note-list"),
  },
  form: document.getElementById("post-form"),
  formTitle: document.getElementById("form-title"),
  cancelEdit: document.getElementById("cancel-edit"),
  fields: {
    id: document.getElementById("post-id"),
    type: document.getElementById("post-type"),
    body: document.getElementById("post-body"),
    imageMemo: document.getElementById("post-image-memo"),
    shelf: document.getElementById("post-shelf"),
    date: document.getElementById("post-date"),
    done: document.getElementById("post-done"),
    noteCandidate: document.getElementById("post-note-candidate"),
  },
  template: document.getElementById("post-card-template"),
};

init();

function init() {
  bindTabEvents();
  bindFormEvents();
  renderAll();
}

function bindTabEvents() {
  els.tabs.forEach((button) => {
    button.addEventListener("click", () => showView(button.dataset.view));
  });
}

function showView(viewName) {
  els.tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.view === viewName));
  Object.entries(els.views).forEach(([name, section]) => {
    section.classList.toggle("active", name === viewName);
  });
}

function bindFormEvents() {
  els.form.addEventListener("submit", (event) => {
    event.preventDefault();

    const post = {
      id: state.currentEditId ?? crypto.randomUUID(),
      type: els.fields.type.value,
      body: els.fields.body.value.trim(),
      imageMemo: els.fields.imageMemo.value.trim(),
      shelf: els.fields.shelf.value.trim(),
      plannedDate: els.fields.date.value,
      done: els.fields.done.checked,
      noteCandidate: els.fields.noteCandidate.checked,
      updatedAt: new Date().toISOString(),
    };

    if (!post.body) return;

    if (state.currentEditId) {
      state.posts = state.posts.map((p) => (p.id === state.currentEditId ? post : p));
    } else {
      state.posts.unshift(post);
    }

    saveAndRefresh();
    resetForm();
    showView("all");
  });

  els.cancelEdit.addEventListener("click", resetForm);
}

function loadPosts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveAndRefresh() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.posts));
  renderAll();
}

function renderAll() {
  renderList(els.lists.all, state.posts);
  renderList(els.lists.unposted, state.posts.filter((post) => !post.done));
  renderList(els.lists.note, state.posts.filter((post) => post.noteCandidate));
}

function renderList(container, posts) {
  container.innerHTML = "";

  if (posts.length === 0) {
    container.innerHTML = '<p class="empty">まだデータがありません。</p>';
    return;
  }

  posts.forEach((post) => container.appendChild(createCard(post)));
}

function createCard(post) {
  const node = els.template.content.cloneNode(true);
  node.querySelector(".type").textContent = post.type;

  const status = node.querySelector(".status");
  status.textContent = post.done ? "投稿済み" : "未投稿";
  status.classList.add(post.done ? "done" : "todo");

  node.querySelector(".body").textContent = post.body;

  const meta = node.querySelector(".meta");
  addMeta(meta, "画像メモ", post.imageMemo);
  addMeta(meta, "棚", post.shelf);
  addMeta(meta, "投稿予定日", post.plannedDate || "未設定");
  addMeta(meta, "note化候補", post.noteCandidate ? "あり" : "なし");

  node.querySelector(".edit").addEventListener("click", () => startEdit(post.id));
  node.querySelector(".toggle-done").textContent = post.done ? "未投稿に戻す" : "投稿済みにする";
  node.querySelector(".toggle-done").addEventListener("click", () => toggleDone(post.id));
  node.querySelector(".delete").addEventListener("click", () => deletePost(post.id));

  return node;
}

function addMeta(meta, label, value) {
  const li = document.createElement("li");
  li.textContent = `${label}: ${value || "-"}`;
  meta.appendChild(li);
}

function startEdit(postId) {
  const post = state.posts.find((p) => p.id === postId);
  if (!post) return;

  state.currentEditId = post.id;
  els.formTitle.textContent = "投稿を編集";
  els.cancelEdit.hidden = false;

  els.fields.id.value = post.id;
  els.fields.type.value = post.type;
  els.fields.body.value = post.body;
  els.fields.imageMemo.value = post.imageMemo;
  els.fields.shelf.value = post.shelf;
  els.fields.date.value = post.plannedDate || "";
  els.fields.done.checked = post.done;
  els.fields.noteCandidate.checked = post.noteCandidate;

  showView("form");
}

function toggleDone(postId) {
  state.posts = state.posts.map((p) => (p.id === postId ? { ...p, done: !p.done, updatedAt: new Date().toISOString() } : p));
  saveAndRefresh();
}

function deletePost(postId) {
  state.posts = state.posts.filter((p) => p.id !== postId);
  saveAndRefresh();

  if (state.currentEditId === postId) resetForm();
}

function resetForm() {
  state.currentEditId = null;
  els.form.reset();
  els.formTitle.textContent = "新規登録";
  els.cancelEdit.hidden = true;
}
