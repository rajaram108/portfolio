// ==========================================================================
// ADMIN SKILLS MANAGER — Universal Catalog, Icon Picker, Templates,
// Drag-and-Drop Reorder, Bulk Actions, Undo Delete & Display Settings
// ==========================================================================
import {
  SKILL_CATALOG,
  ALL_CATALOG_SKILLS,
  SKILL_TEMPLATES,
  DEFAULT_SKILLS_CONFIG,
  normalizeSkill,
  normalizeIconName,
  recommendIcons,
  getLucideSvg,
  sanitizeSvg,
  makeSkillId
} from '../shared/skills-catalog.js';

const RECENT_KEY = 'portfolio_recent_icons';
const FAV_KEY = 'portfolio_fav_icons';

const readStore = (k, fallback = []) => {
  try {
    const parsed = JSON.parse(localStorage.getItem(k) || 'null');
    return Array.isArray(parsed) ? parsed : fallback;
  } catch { return fallback; }
};
const writeStore = (k, val) => {
  try { localStorage.setItem(k, JSON.stringify(val)); } catch {}
};

const esc = v => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const camelToKebab = s => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

export function createSkillsManager({ getState, setDirty, showToast }) {
  const $ = id => document.getElementById(id);

  let activeType = 'all';
  let activeCategory = 'all';
  let searchQuery = '';
  let selectedIds = new Set();
  let editingSkillId = null;
  let editorIcon = 'sparkles';
  let editorCustomIcon = '';
  let iconFilter = 'all';
  let dragSrcId = null;
  let undoSnapshot = null;

  const ensureConfig = () => {
    const st = getState();
    if (!st.skillsConfig || typeof st.skillsConfig !== 'object') {
      st.skillsConfig = { ...DEFAULT_SKILLS_CONFIG };
    } else {
      st.skillsConfig = { ...DEFAULT_SKILLS_CONFIG, ...st.skillsConfig };
    }
    return st.skillsConfig;
  };

  const getSkills = () => {
    const st = getState();
    if (!Array.isArray(st.skills)) {
      st.skills = st.skills && typeof st.skills === 'object' ? Object.values(st.skills).filter(Boolean) : [];
    }
    st.skills = st.skills.filter(Boolean).map((sk, i) => normalizeSkill(sk, i)).sort((a, b) => a.order - b.order);
    return st.skills;
  };

  const reindex = skills => {
    skills.forEach((sk, i) => { sk.order = i; });
  };

  const renderIconHtml = (sk) => {
    try {
      if (sk?.customIcon) {
        if (sk.customIcon.startsWith('<svg')) return sk.customIcon;
        return `<img src="${esc(sk.customIcon)}" alt="">`;
      }
      return getLucideSvg(sk?.icon);
    } catch {
      return getLucideSvg('sparkles');
    }
  };

  const showUndoToast = (msg, snapshot) => {
    undoSnapshot = snapshot;
    const el = $('toast');
    if (!el) return;
    el.innerHTML = `${esc(msg)} <button type="button" class="toast-undo" id="toastUndoBtn">Undo</button>`;
    el.classList.remove('is-error');
    el.hidden = false;
    $('toastUndoBtn')?.addEventListener('click', () => {
      if (!undoSnapshot) return;
      getState().skills = undoSnapshot;
      undoSnapshot = null;
      render();
      setDirty();
      el.hidden = true;
      showToast('Deletion undone');
    });
    clearTimeout(showUndoToast._t);
    showUndoToast._t = setTimeout(() => { el.hidden = true; undoSnapshot = null; }, 5500);
  };

  // Populate category filter & datalist dynamically (catalog + user custom categories)
  const syncCategoryOptions = () => {
    const skills = getSkills();
    const cats = new Set(SKILL_CATALOG.map(c => c.category));
    skills.forEach(s => { if (s.category) cats.add(s.category); });
    const sorted = Array.from(cats).sort();

    const filterSel = $('skCategoryFilter');
    if (filterSel) {
      if (activeCategory !== 'all' && !cats.has(activeCategory)) activeCategory = 'all';
      filterSel.innerHTML = `<option value="all">All Categories</option>` +
        sorted.map(c => `<option value="${esc(c)}" ${activeCategory === c ? 'selected' : ''}>${esc(c)}</option>`).join('');
      filterSel.value = activeCategory;
    }
    const catSel = $('catalogCategoryFilter');
    if (catSel) {
      catSel.innerHTML = `<option value="all">All 22 Categories</option>` +
        SKILL_CATALOG.map(c => `<option value="${esc(c.category)}">${esc(c.category)} (${c.skills.length})</option>`).join('');
    }
    const dl = $('skCategoryDatalist');
    if (dl) dl.innerHTML = sorted.map(c => `<option value="${esc(c)}">`).join('');
  };

  const updateBulkBar = () => {
    const bar = $('skBulkBar');
    if (!bar) return;
    const n = selectedIds.size;
    bar.hidden = n === 0;
    const cnt = $('skBulkCount');
    if (cnt) cnt.textContent = `${n} selected`;
  };

  const render = () => {
    const listEl = $('skillsList');
    if (!listEl) return;
    const skills = getSkills();
    syncCategoryOptions();

    const q = searchQuery.toLowerCase();
    const filtered = skills.filter(sk => {
      if (activeType !== 'all' && sk.type !== activeType) return false;
      if (activeCategory !== 'all' && sk.category !== activeCategory) return false;
      if (q && !`${sk.title} ${sk.desc} ${sk.category} ${sk.subcategory}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const visCount = skills.filter(s => s.visible).length;
    const sum = $('skSummaryText');
    if (sum) sum.textContent = `${skills.length} total · ${visCount} visible on portfolio`;
    updateBulkBar();

    if (!filtered.length) {
      listEl.innerHTML = skills.length
        ? `<div class="empty-state">No matching skills under current filters (${skills.length} total saved). <button type="button" class="btn btn-outline btn-sm" id="skClearFiltersBtn" style="margin-left:0.5rem;">Clear Filters</button></div>`
        : `<div class="empty-state">No skills yet — click <strong>+ Add Skill</strong>, <strong>Browse Catalog</strong>, or <strong>Templates</strong>.</div>`;
      $('skClearFiltersBtn')?.addEventListener('click', resetFilters);
      return;
    }

    listEl.innerHTML = filtered.map(sk => `
      <div class="sk-row ${sk.visible ? '' : 'is-hidden-skill'}" draggable="true" data-id="${esc(sk.id)}">
        <span class="sk-drag" title="Drag to reorder" aria-label="Drag to reorder">&#8942;&#8942;</span>
        <input type="checkbox" class="sk-row-check" data-chk="${esc(sk.id)}" ${selectedIds.has(sk.id) ? 'checked' : ''} aria-label="Select ${esc(sk.title)}">
        <div class="sk-row-icon">${renderIconHtml(sk)}</div>
        <div class="sk-row-info">
          <div class="sk-row-title">
            <strong>${esc(sk.title)}</strong>
            ${sk.featured ? '<span class="sk-feat-badge">&#9733; Featured</span>' : ''}
            <span class="sk-cat-badge">${esc(sk.category)}</span>
          </div>
          ${sk.desc ? `<p>${esc(sk.desc)}</p>` : ''}
        </div>
        <div class="sk-row-actions">
          <button type="button" class="sk-act-btn ${sk.featured ? 'is-active' : ''}" data-act="feat" data-id="${esc(sk.id)}" title="Toggle featured" aria-label="Toggle featured">
            ${sk.featured ? '&#9733;' : '&#9734;'}
          </button>
          <button type="button" class="sk-act-btn ${sk.visible ? 'is-active' : ''}" data-act="vis" data-id="${esc(sk.id)}" title="${sk.visible ? 'Hide skill' : 'Show skill'}" aria-label="Toggle visibility">
            ${sk.visible
              ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'
              : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>'}
          </button>
          <button type="button" class="sk-act-btn" data-act="edit" data-id="${esc(sk.id)}" title="Edit" aria-label="Edit">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
          </button>
          <button type="button" class="sk-act-btn" data-act="dup" data-id="${esc(sk.id)}" title="Duplicate" aria-label="Duplicate">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          </button>
          <button type="button" class="sk-act-btn is-danger" data-act="del" data-id="${esc(sk.id)}" title="Delete" aria-label="Delete">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </div>
      </div>
    `).join('');

    // Wire checkboxes
    listEl.querySelectorAll('.sk-row-check').forEach(chk => {
      chk.addEventListener('change', () => {
        if (chk.checked) selectedIds.add(chk.dataset.chk);
        else selectedIds.delete(chk.dataset.chk);
        updateBulkBar();
      });
    });

    // Wire row action buttons
    listEl.querySelectorAll('[data-act]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const act = btn.dataset.act;
        const arr = getSkills();
        const idx = arr.findIndex(x => x.id === id);
        if (idx === -1) return;

        if (act === 'feat') { arr[idx].featured = !arr[idx].featured; arr[idx].updatedAt = Date.now(); render(); setDirty(); }
        else if (act === 'vis') { arr[idx].visible = !arr[idx].visible; arr[idx].updatedAt = Date.now(); render(); setDirty(); }
        else if (act === 'edit') { openEditor(arr[idx]); }
        else if (act === 'dup') {
          const copy = { ...structuredClone(arr[idx]), id: makeSkillId('sk'), title: `${arr[idx].title} (Copy)`, createdAt: Date.now(), updatedAt: Date.now() };
          arr.splice(idx + 1, 0, copy);
          reindex(arr);
          render();
          setDirty();
          showToast('Skill duplicated');
        } else if (act === 'del') {
          const snap = structuredClone(arr);
          const removed = arr.splice(idx, 1)[0];
          selectedIds.delete(id);
          reindex(arr);
          render();
          setDirty();
          showUndoToast(`Deleted "${removed.title}"`, snap);
        }
      });
    });

    // Wire drag-and-drop reorder
    listEl.querySelectorAll('.sk-row').forEach(row => {
      row.addEventListener('dragstart', e => {
        dragSrcId = row.dataset.id;
        row.classList.add('is-dragging');
        e.dataTransfer.effectAllowed = 'move';
      });
      row.addEventListener('dragend', () => {
        row.classList.remove('is-dragging');
        dragSrcId = null;
      });
      row.addEventListener('dragover', e => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
      });
      row.addEventListener('drop', e => {
        e.preventDefault();
        const targetId = row.dataset.id;
        if (!dragSrcId || dragSrcId === targetId) return;
        const arr = getSkills();
        const fromIdx = arr.findIndex(x => x.id === dragSrcId);
        const toIdx = arr.findIndex(x => x.id === targetId);
        if (fromIdx === -1 || toIdx === -1) return;
        const [moved] = arr.splice(fromIdx, 1);
        arr.splice(toIdx, 0, moved);
        reindex(arr);
        render();
        setDirty();
      });
    });
  };

  /* ------------------------------------------------------------------------
     SKILL ADD / EDIT MODAL
     ------------------------------------------------------------------------ */
  const updateEditorIconPreview = () => {
    const prev = $('skEditorIconPreview');
    const lbl = $('skEditorIconLabel');
    if (prev) {
      prev.innerHTML = editorCustomIcon
        ? (editorCustomIcon.startsWith('<svg') ? editorCustomIcon : `<img src="${esc(editorCustomIcon)}" alt="">`)
        : getLucideSvg(editorIcon);
    }
    if (lbl) lbl.textContent = editorCustomIcon ? 'Custom uploaded icon' : editorIcon;
  };

  const renderRecommendations = () => {
    const box = $('skIconRecs');
    if (!box) return;
    const recs = recommendIcons($('skTitle')?.value || '');
    box.innerHTML = recs.map(name => `
      <button type="button" class="sk-rec-chip" data-rec="${esc(name)}" title="Use ${esc(name)}">
        ${getLucideSvg(name)}
      </button>
    `).join('');
    box.querySelectorAll('[data-rec]').forEach(btn => {
      btn.addEventListener('click', () => {
        editorIcon = btn.dataset.rec;
        editorCustomIcon = '';
        updateEditorIconPreview();
        pushRecentIcon(editorIcon);
      });
    });
  };

  const openEditor = (skill = null) => {
    editingSkillId = skill ? skill.id : null;
    editorIcon = skill ? normalizeIconName(skill.icon) : 'sparkles';
    editorCustomIcon = skill?.customIcon || '';
    $('skModalTitle').textContent = skill ? 'Edit Skill' : 'Add Skill';
    $('skTitle').value = skill?.title || '';
    $('skType').value = skill?.type || 'professional';
    $('skDesc').value = skill?.desc || '';
    $('skCategory').value = skill?.category || 'Personal & Soft Skills';
    $('skSubcategory').value = skill?.subcategory || '';
    $('skVisible').checked = skill ? skill.visible !== false : true;
    $('skFeatured').checked = Boolean(skill?.featured);
    $('skProficiency').value = skill?.proficiency ?? '';
    $('skExperience').value = skill?.experience || '';
    $('skLink').value = skill?.link || '';
    updateEditorIconPreview();
    renderRecommendations();
    $('skillEditorModal').hidden = false;
    $('skTitle')?.focus();
  };

  const closeEditor = () => { $('skillEditorModal').hidden = true; };

  $('skTitle')?.addEventListener('input', renderRecommendations);
  $('skCloseEditorBtn')?.addEventListener('click', closeEditor);
  $('skCancelEditorBtn')?.addEventListener('click', closeEditor);
  $('skillEditorModal')?.addEventListener('click', e => { if (e.target.id === 'skillEditorModal') closeEditor(); });

  const resetFilters = () => {
    activeType = 'all';
    activeCategory = 'all';
    searchQuery = '';
    if ($('skSearchInput')) $('skSearchInput').value = '';
    if ($('skCategoryFilter')) $('skCategoryFilter').value = 'all';
    $('skTypePills')?.querySelectorAll('.sk-pill').forEach(p => p.classList.toggle('active', p.dataset.type === 'all'));
    render();
  };

  // Helper: reveal newly added skill if active filters would hide it
  const revealAfterAdd = (skill) => {
    if (
      (activeCategory !== 'all' && skill.category !== activeCategory) ||
      (activeType !== 'all' && skill.type !== activeType) ||
      (searchQuery && !`${skill.title} ${skill.desc} ${skill.category}`.toLowerCase().includes(searchQuery.toLowerCase()))
    ) {
      resetFilters();
    } else {
      render();
    }
  };

  $('skEditorForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const title = $('skTitle').value.trim();
    if (!title) return;
    const arr = getSkills();
    const now = Date.now();
    const profVal = $('skProficiency').value.trim();
    const payload = {
      title,
      type: $('skType').value,
      desc: $('skDesc').value.trim(),
      category: $('skCategory').value.trim() || 'Other',
      subcategory: $('skSubcategory').value.trim(),
      icon: editorIcon,
      customIcon: editorCustomIcon,
      visible: $('skVisible').checked,
      featured: $('skFeatured').checked,
      proficiency: profVal === '' ? '' : Math.max(0, Math.min(100, Number(profVal) || 0)),
      experience: $('skExperience').value.trim(),
      link: $('skLink').value.trim(),
      updatedAt: now
    };

    if (editingSkillId) {
      const idx = arr.findIndex(x => x.id === editingSkillId);
      if (idx !== -1) arr[idx] = { ...arr[idx], ...payload };
      closeEditor();
      render();
      showToast('Skill updated');
    } else {
      const created = normalizeSkill({ ...payload, id: makeSkillId('sk'), order: arr.length, createdAt: now }, arr.length);
      arr.push(created);
      closeEditor();
      revealAfterAdd(created);
      showToast(`Added "${created.title}"`);
    }
    setDirty();
  });

  /* ------------------------------------------------------------------------
     SEARCHABLE LUCIDE ICON PICKER (ALL 1,500+ ICONS + RECENT + FAV + UPLOAD)
     ------------------------------------------------------------------------ */
  const pushRecentIcon = name => {
    const clean = normalizeIconName(name);
    const list = [clean, ...readStore(RECENT_KEY).filter(x => x !== clean)].slice(0, 24);
    writeStore(RECENT_KEY, list);
  };

  const getAllLucideNames = () => {
    const iconsObj = window.lucide?.icons || {};
    return Object.keys(iconsObj).map(camelToKebab).sort();
  };

  const renderIconGrid = () => {
    const grid = $('iconGrid');
    if (!grid) return;
    const q = ($('iconSearchInput')?.value || '').trim().toLowerCase();
    const favs = new Set(readStore(FAV_KEY));
    const recents = readStore(RECENT_KEY);
    const recs = recommendIcons($('skTitle')?.value || '');

    let names = getAllLucideNames();
    if (iconFilter === 'recent') names = recents.filter(n => names.includes(n));
    else if (iconFilter === 'favorites') names = Array.from(favs);
    else if (iconFilter === 'recommended') names = recs;

    if (q) {
      const recSet = new Set(recommendIcons(q));
      names = names.filter(n => n.includes(q) || recSet.has(n));
    }

    const capped = names.slice(0, 180);
    if (!capped.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">No icons match "${esc(q || iconFilter)}".</div>`;
      return;
    }

    grid.innerHTML = capped.map(name => `
      <div class="icon-tile ${!editorCustomIcon && editorIcon === name ? 'selected' : ''}" role="button" tabindex="0" data-pick="${esc(name)}" title="${esc(name)}">
        <button type="button" class="icon-fav ${favs.has(name) ? 'is-fav' : ''}" data-fav="${esc(name)}" aria-label="Favorite ${esc(name)}">${favs.has(name) ? '&#9733;' : '&#9734;'}</button>
        ${getLucideSvg(name)}
        <span>${esc(name)}</span>
      </div>
    `).join('');

    grid.querySelectorAll('.icon-tile').forEach(tile => {
      const choose = () => {
        editorIcon = tile.dataset.pick;
        editorCustomIcon = '';
        pushRecentIcon(editorIcon);
        updateEditorIconPreview();
        $('iconPickerModal').hidden = true;
      };
      tile.addEventListener('click', e => {
        if (e.target.closest('[data-fav]')) return;
        choose();
      });
      tile.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(); }
      });
    });

    grid.querySelectorAll('[data-fav]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const name = btn.dataset.fav;
        const set = new Set(readStore(FAV_KEY));
        if (set.has(name)) set.delete(name); else set.add(name);
        writeStore(FAV_KEY, Array.from(set));
        renderIconGrid();
      });
    });
  };

  const openIconPicker = () => {
    $('iconPickerModal').hidden = false;
    renderIconGrid();
    $('iconSearchInput')?.focus();
  };

  $('skPickIconBtn')?.addEventListener('click', openIconPicker);
  $('skOpenIconPickerBtn')?.addEventListener('click', openIconPicker);
  $('closeIconPickerBtn')?.addEventListener('click', () => { $('iconPickerModal').hidden = true; });
  $('cancelIconPickerBtn')?.addEventListener('click', () => { $('iconPickerModal').hidden = true; });
  $('iconPickerModal')?.addEventListener('click', e => { if (e.target.id === 'iconPickerModal') $('iconPickerModal').hidden = true; });
  $('iconSearchInput')?.addEventListener('input', renderIconGrid);

  $('iconFilterPills')?.querySelectorAll('.sk-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      iconFilter = pill.dataset.icfilter;
      $('iconFilterPills').querySelectorAll('.sk-pill').forEach(p => p.classList.toggle('active', p === pill));
      renderIconGrid();
    });
  });

  // Custom SVG / PNG Upload with strict SVG sanitization
  $('customIconUpload')?.addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 200 * 1024) {
      showToast('Icon file must be under 200 KB', true);
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      if (file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg')) {
        const clean = sanitizeSvg(result);
        if (!clean) { showToast('Invalid or unsafe SVG file', true); return; }
        editorCustomIcon = clean;
      } else {
        editorCustomIcon = result;
      }
      updateEditorIconPreview();
      $('iconPickerModal').hidden = true;
      showToast('Custom icon attached');
    };
    if (file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg')) reader.readAsText(file);
    else reader.readAsDataURL(file);
    e.target.value = '';
  });

  /* ------------------------------------------------------------------------
     UNIVERSAL CATALOG BROWSER (22 Categories, Duplicate Prevention)
     ------------------------------------------------------------------------ */
  const renderCatalogGrid = () => {
    const grid = $('catalogGrid');
    if (!grid) return;
    const q = ($('catalogSearchInput')?.value || '').trim().toLowerCase();
    const cat = $('catalogCategoryFilter')?.value || 'all';
    const existing = new Set(getSkills().map(s => s.title.toLowerCase()));

    const items = ALL_CATALOG_SKILLS.filter(sk => {
      if (cat !== 'all' && sk.category !== cat) return false;
      if (q && !`${sk.title} ${sk.desc} ${sk.category}`.toLowerCase().includes(q)) return false;
      return true;
    });

    grid.innerHTML = items.map(sk => {
      const added = existing.has(sk.title.toLowerCase());
      return `
        <button type="button" class="catalog-item ${added ? 'is-added' : ''}" data-title="${esc(sk.title)}" ${added ? 'disabled' : ''}>
          <div class="sk-row-icon">${getLucideSvg(sk.icon)}</div>
          <div>
            <strong>${esc(sk.title)} ${added ? '✓' : ''}</strong>
            <span>${esc(sk.category)}</span>
          </div>
        </button>
      `;
    }).join('') || '<div class="empty-state">No matching catalog skills.</div>';

    grid.querySelectorAll('.catalog-item:not(.is-added)').forEach(btn => {
      btn.addEventListener('click', () => {
        const match = ALL_CATALOG_SKILLS.find(x => x.title === btn.dataset.title);
        if (!match) return;
        const arr = getSkills();
        const created = normalizeSkill({ ...match, id: makeSkillId('sk'), order: arr.length, visible: true }, arr.length);
        arr.push(created);
        revealAfterAdd(created);
        renderCatalogGrid();
        setDirty();
        showToast(`Added "${match.title}"`);
      });
    });
  };

  $('skOpenCatalogBtn')?.addEventListener('click', () => { syncCategoryOptions(); renderCatalogGrid(); $('catalogModal').hidden = false; });
  $('closeCatalogModalBtn')?.addEventListener('click', () => { $('catalogModal').hidden = true; });
  $('catalogModal')?.addEventListener('click', e => { if (e.target.id === 'catalogModal') $('catalogModal').hidden = true; });
  $('catalogSearchInput')?.addEventListener('input', renderCatalogGrid);
  $('catalogCategoryFilter')?.addEventListener('change', renderCatalogGrid);

  /* ------------------------------------------------------------------------
     TEMPLATES MODAL (22 Ready-Made Bundles, Multi-Select, No Duplicates)
     ------------------------------------------------------------------------ */
  const renderTemplates = () => {
    const grid = $('templatesGrid');
    if (!grid) return;
    grid.innerHTML = SKILL_TEMPLATES.map(t => `
      <label class="tpl-card">
        <div class="tpl-top"><strong>${esc(t.label)}</strong><input type="checkbox" value="${esc(t.id)}"></div>
        <span>${esc(t.desc)} (${t.titles.length} skills)</span>
      </label>
    `).join('');
    const updateBtn = () => {
      const n = grid.querySelectorAll('input:checked').length;
      $('importTemplatesBtn').disabled = n === 0;
      $('importTemplatesBtn').textContent = n ? `Import Selected (${n})` : 'Import Selected';
    };
    grid.querySelectorAll('input').forEach(cb => cb.addEventListener('change', () => {
      cb.closest('.tpl-card').classList.toggle('checked', cb.checked);
      updateBtn();
    }));
    updateBtn();
  };

  $('skOpenTemplatesBtn')?.addEventListener('click', () => { renderTemplates(); $('templatesModal').hidden = false; });
  $('closeTemplatesModalBtn')?.addEventListener('click', () => { $('templatesModal').hidden = true; });
  $('cancelTemplatesBtn')?.addEventListener('click', () => { $('templatesModal').hidden = true; });
  $('templatesModal')?.addEventListener('click', e => { if (e.target.id === 'templatesModal') $('templatesModal').hidden = true; });

  $('importTemplatesBtn')?.addEventListener('click', () => {
    const chosenIds = Array.from($('templatesGrid').querySelectorAll('input:checked')).map(cb => cb.value);
    const arr = getSkills();
    const existing = new Set(arr.map(s => s.title.toLowerCase()));
    let added = 0;

    chosenIds.forEach(tid => {
      const tpl = SKILL_TEMPLATES.find(t => t.id === tid);
      if (!tpl) return;
      tpl.titles.forEach(title => {
        if (existing.has(title.toLowerCase())) return;
        const master = ALL_CATALOG_SKILLS.find(s => s.title.toLowerCase() === title.toLowerCase());
        if (master) {
          arr.push(normalizeSkill({ ...master, id: makeSkillId('sk'), order: arr.length, visible: true }, arr.length));
          existing.add(title.toLowerCase());
          added++;
        }
      });
    });

    $('templatesModal').hidden = true;
    if (added > 0) { resetFilters(); setDirty(); showToast(`Imported ${added} new skill${added > 1 ? 's' : ''}`); }
    else { render(); showToast('All skills from selected templates are already added'); }
  });

  /* ------------------------------------------------------------------------
     DISPLAY SETTINGS MODAL
     ------------------------------------------------------------------------ */
  $('skOpenDisplayBtn')?.addEventListener('click', () => {
    const cfg = ensureConfig();
    $('cfgLayout').value = cfg.layout;
    $('cfgColsDesktop').value = cfg.colsDesktop;
    $('cfgColsTablet').value = cfg.colsTablet;
    $('cfgColsMobile').value = cfg.colsMobile;
    $('cfgShowProf').checked = !!cfg.showProficiency;
    $('cfgShowExp').checked = !!cfg.showExperience;
    $('cfgShowFeat').checked = cfg.showFeatured !== false;
    $('cfgCollapsible').checked = !!cfg.collapsibleCategories;
    $('displayModal').hidden = false;
  });
  $('closeDisplayModalBtn')?.addEventListener('click', () => { $('displayModal').hidden = true; });
  $('cancelDisplayBtn')?.addEventListener('click', () => { $('displayModal').hidden = true; });
  $('displayModal')?.addEventListener('click', e => { if (e.target.id === 'displayModal') $('displayModal').hidden = true; });

  $('applyDisplayBtn')?.addEventListener('click', () => {
    const cfg = ensureConfig();
    cfg.layout = $('cfgLayout').value;
    cfg.colsDesktop = Math.max(2, Math.min(8, Number($('cfgColsDesktop').value) || 6));
    cfg.colsTablet = Math.max(1, Math.min(5, Number($('cfgColsTablet').value) || 3));
    cfg.colsMobile = Math.max(1, Math.min(3, Number($('cfgColsMobile').value) || 2));
    cfg.showProficiency = $('cfgShowProf').checked;
    cfg.showExperience = $('cfgShowExp').checked;
    cfg.showFeatured = $('cfgShowFeat').checked;
    cfg.collapsibleCategories = $('cfgCollapsible').checked;
    $('displayModal').hidden = true;
    setDirty();
    showToast('Display settings updated — click Save All Changes to publish');
  });

  /* ------------------------------------------------------------------------
     TOOLBAR, FILTERS & BULK ACTIONS
     ------------------------------------------------------------------------ */
  $('addSkillBtn')?.addEventListener('click', () => openEditor(null));
  $('skSearchInput')?.addEventListener('input', e => { searchQuery = e.target.value; render(); });
  $('skCategoryFilter')?.addEventListener('change', e => { activeCategory = e.target.value; render(); });
  $('skTypePills')?.querySelectorAll('.sk-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      activeType = pill.dataset.type;
      $('skTypePills').querySelectorAll('.sk-pill').forEach(p => p.classList.toggle('active', p === pill));
      render();
    });
  });

  $('skBulkShowBtn')?.addEventListener('click', () => {
    getSkills().forEach(sk => { if (selectedIds.has(sk.id)) sk.visible = true; });
    selectedIds.clear(); render(); setDirty();
  });
  $('skBulkHideBtn')?.addEventListener('click', () => {
    getSkills().forEach(sk => { if (selectedIds.has(sk.id)) sk.visible = false; });
    selectedIds.clear(); render(); setDirty();
  });
  $('skBulkDeleteBtn')?.addEventListener('click', () => {
    const arr = getSkills();
    const snap = structuredClone(arr);
    const n = selectedIds.size;
    getState().skills = arr.filter(sk => !selectedIds.has(sk.id));
    selectedIds.clear();
    reindex(getState().skills);
    render();
    setDirty();
    showUndoToast(`Deleted ${n} skill${n > 1 ? 's' : ''}`, snap);
  });
  $('skBulkClearBtn')?.addEventListener('click', () => { selectedIds.clear(); render(); });

  // Re-render icons once deferred Lucide UMD finishes loading
  if (typeof window !== 'undefined' && !window.lucide?.icons) {
    let iconTries = 0;
    const waitLucide = () => {
      if (window.lucide?.icons) { render(); if (!$('iconPickerModal')?.hidden) renderIconGrid(); }
      else if (iconTries++ < 25) setTimeout(waitLucide, 120);
    };
    setTimeout(waitLucide, 100);
  }

  return { render };
}
