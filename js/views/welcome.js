// First open: do you want to sign in so your work is saved to your account?
import { state, saveSettings } from '../state.js';
import { h, icon, toast } from '../ui.js';
import { fbConfigured } from '../fbauth.js';
import { signInFlow } from '../signin.js';

export function needsWelcome() {
  return !(state.settings.welcomed || state.subjects.length || state.lessons.length || state.settings.onboarded);
}

export function openWelcome(onDone) {
  const dlg = h('dialog', { class: 'modal welcome', 'aria-label': 'Welcome to Lectern' });
  const body = h('div', { class: 'modal-body' });
  dlg.append(body);
  dlg.addEventListener('cancel', e => e.preventDefault());
  const finish = () => { dlg.close(); dlg.remove(); onDone?.(); };
  const pick = async ed => {
    await saveSettings({ edition: ed, welcomed: true, home: state.settings.home || 'planner' });
    window.dispatchEvent(new Event('lectern-edition'));
    step2();
  };
  const step2 = () => body.replaceChildren(
    h('h1', {}, 'Welcome to Lectern'),
    h('p', { class: 'muted' }, 'Plan your modules and lectures, keep your academic calendar and diary, make notes, tests and slides, and take attendance with student cards.'),
    h('h2', {}, 'Save your work to your account'),
    h('p', {}, 'Sign in with Google and your Lectern is saved to your account, so it’s the same on your laptop, phone and tablet, and nothing is lost if a device breaks.'),
    h('div', { class: 'stack' },
      h('button', { class: 'btn g-btn big', disabled: !fbConfigured() || !navigator.onLine, onclick: async e => {
        const b = e.currentTarget; b.disabled = true;
        try { const u = await signInFlow(); if (u) finish(); } catch (err) { toast(err.message, 'error'); } finally { b.disabled = false; }
      } }, 'Sign in with Google'),
      !fbConfigured() ? h('p', { class: 'muted small' }, 'Google sign-in isn’t switched on for this copy of Lectern yet. You can sign in later in Settings.') : !navigator.onLine ? h('p', { class: 'muted small' }, 'You’re offline. You can sign in later in Settings.') : null,
      h('button', { class: 'btn ghost', onclick: finish }, 'Not now: keep everything on this device')));
  pick('uni');
  document.body.append(dlg); dlg.showModal();
}
