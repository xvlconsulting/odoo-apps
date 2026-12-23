// Copyright 2026 Croc'doo (https://www.crocdoo.fr)
// License LGPL-3.0 or later (https://www.gnu.org/licenses/lgpl).

// Discuss must register its chatter and its layout before we extend them.
import "@mail/chatter/web/form_compiler";
import "@mail/chatter/web/form_renderer";

import { registry } from "@web/core/registry";
import { patch } from "@web/core/utils/patch";
import { createElement } from "@web/core/utils/xml";
import { FormRenderer } from "@web/views/form/form_renderer";
import { useState } from "@odoo/owl";
import { ChatterFoldBar } from "@crocdoo_chatter_fold/fold_bar";
import { foldStore } from "@crocdoo_chatter_fold/fold_store";

/**
 * Wraps the compiler of the <chatter/> tag: whatever it produces, the bar comes
 * first in the container. The chatter itself is left untouched; the stylesheet
 * hides it when the bar says so.
 */
const compilers = registry.category("form_compilers");
const chatterCompiler = compilers.get("chatter_compiler");

compilers.add(
    "chatter_compiler",
    {
        ...chatterCompiler,
        fn() {
            const container = chatterCompiler.fn.apply(this, arguments);
            const bar = createElement("t");
            bar.setAttribute("t-component", "__comp__.ChatterFoldBar");
            bar.setAttribute("record", "__comp__.props.record");
            container.prepend(bar);
            return container;
        },
    },
    { force: true }
);

patch(FormRenderer.prototype, {
    setup() {
        super.setup(...arguments);
        this.ChatterFoldBar = ChatterFoldBar;
        this.chatterFoldStore = useState(foldStore);
    },

    /**
     * A folded chatter leaves no room to an attachment preview: Discuss is told
     * that the form has none, and picks the layout by itself.
     */
    mailLayout(hasAttachmentContainer) {
        const open = Boolean(this.chatterFoldStore.open[this.props.record.resModel]);
        return super.mailLayout(hasAttachmentContainer && open);
    },
});
