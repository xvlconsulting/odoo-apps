// Copyright 2026 Croc'doo (https://www.crocdoo.fr)
// License LGPL-3.0 or later (https://www.gnu.org/licenses/lgpl).

import { reactive } from "@odoo/owl";
import { user } from "@web/core/user";

/** Field of res.users.settings: comma-separated names of the models left open. */
const SETTING = "x_crocdoo_open_chatters";

/**
 * Odoo already sends the user settings with the session, so the state is known
 * before the first form is drawn: no request, no flicker.
 */
const initial = (user.settings?.[SETTING] || "").split(",").filter(Boolean);

export const foldStore = reactive({
    /** @type {Record<string, boolean>} model name -> chatter open */
    open: Object.fromEntries(initial.map((model) => [model, true])),
});

let queue = Promise.resolve();

/**
 * Folds or opens the chatter of a model. The screen changes at once; writes are
 * queued so that quick clicks reach the server in order. If the server refuses,
 * the choice still holds until the page is reloaded.
 *
 * @param {string} model
 */
export function toggleChatter(model) {
    foldStore.open[model] = !foldStore.open[model];
    const value = Object.keys(foldStore.open)
        .filter((name) => foldStore.open[name])
        .sort()
        .join(",");
    queue = queue
        .then(() => user.setUserSettings(SETTING, value))
        .catch((error) => console.warn("crocdoo_chatter_fold: choice not saved", error));
    return queue;
}
