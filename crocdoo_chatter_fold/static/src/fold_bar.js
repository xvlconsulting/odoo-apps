// Copyright 2026 Croc'doo (https://www.crocdoo.fr)
// License LGPL-3.0 or later (https://www.gnu.org/licenses/lgpl).

import { Component, onWillUnmount, proxy, t, useOnChange, useProps, xml } from "@odoo/owl";
import { user } from "@web/core/user";
import { useService } from "@web/core/utils/hooks";
import { foldStore, toggleChatter } from "@crocdoo_chatter_fold/fold_store";

/**
 * The labels live here because Odoo does not send the browser the JavaScript
 * translations of a module imported as a zip (Odoo Online).
 */
const LABELS = {
    en: {
        open: "Show the chatter",
        fold: "Hide the chatter",
        notes: "Notes",
        messages: "Messages",
        activities: "Activities",
    },
    fr: {
        open: "Afficher le chatter",
        fold: "Masquer le chatter",
        notes: "Notes",
        messages: "Messages",
        activities: "Activités",
    },
};

/** Outlines drawn for this module, on a 16 x 16 grid. */
const SHAPES = {
    notes: "M3 2.5h10v7.5l-3.5 3.5H3zM13 10H9.5v3.5M5.5 5.5h5M5.5 8h3",
    messages: "M2 3h12v8H7.5L4.5 13.5V11H2z",
    activities: "M8 2a6 6 0 1 0 0 12A6 6 0 1 0 8 2zM8 4.8V8l2.3 1.6",
};

/** Messages written by Odoo itself, not by people. */
const AUTOMATIC_TYPES = ["notification", "user_notification", "auto_comment", "tracking"];

let internalSubtypes;

/** Ids of the subtypes that make a message an internal note, read once per page. */
function readInternalSubtypes(orm) {
    internalSubtypes ||= orm
        .search("mail.message.subtype", [["internal", "=", true]])
        .then((ids) => new Set(ids))
        .catch((error) => {
            internalSubtypes = undefined;
            throw error;
        });
    return internalSubtypes;
}

export class ChatterFoldBar extends Component {
    static template = xml`
        <button type="button" class="o_croc_fold_bar btn d-print-none"
                t-att-aria-expanded="this.folded ? 'false' : 'true'"
                t-att-aria-label="this.description" t-att-title="this.action"
                t-on-click="(ev) => this.toggle(ev)">
            <svg class="o_croc_fold_arrow" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M10.5 3 5.5 8l5 5"/>
            </svg>
            <t t-if="this.folded">
                <span t-foreach="this.counters" t-as="counter" t-key="counter.name"
                      class="o_croc_fold_counter" t-att-data-counter="counter.name"
                      t-att-class="{ o_croc_fold_none: !counter.value }"
                      t-att-title="counter.label + ' (' + counter.value + ')'">
                    <svg viewBox="0 0 16 16" aria-hidden="true"><path t-att-d="counter.shape"/></svg>
                    <span class="o_croc_fold_label" t-out="counter.label"/>
                    <b t-out="counter.value"/>
                </span>
            </t>
        </button>`;
    props = useProps({ record: t.object() });

    setup() {
        this.orm = useService("orm");
        this.mailStore = this.env.services["mail.store"] && useService("mail.store");
        this.store = foldStore;
        this.count = proxy({ notes: 0, messages: 0 });
        this.request = 0;
        onWillUnmount(() => this.request++);
        // Counted once the chatter has loaded the record, then again when another
        // record is shown, when the chatter is folded and when a message arrives.
        useOnChange(
            () => {
                const { resModel, resId } = this.props.record;
                const thread = this.thread;
                const ready = !resId || Boolean(thread?.isLoaded);
                return [this.folded && ready, resModel, resId, thread?.newestPersistentMessage?.id];
            },
            (wanted, model, id) => {
                if (wanted) {
                    this.countMessages(model, id);
                }
            }
        );
    }

    get labels() {
        return user.lang?.startsWith("fr") ? LABELS.fr : LABELS.en;
    }

    get folded() {
        return !this.store.open[this.props.record.resModel];
    }

    get action() {
        return this.folded ? this.labels.open : this.labels.fold;
    }

    get description() {
        const details = this.counters.map(({ label, value }) => `${label} ${value}`);
        return this.folded ? `${this.action} - ${details.join(", ")}` : this.action;
    }

    /** The record as Discuss knows it; the chatter next to this bar keeps it up to date. */
    get thread() {
        const { resModel, resId } = this.props.record;
        const mailStore = this.mailStore;
        return mailStore && resId
            ? mailStore["mail.thread"].insert({ model: resModel, id: resId })
            : undefined;
    }

    get counters() {
        const values = {
            notes: this.count.notes,
            messages: this.count.messages,
            activities: this.thread?.activities.length || 0,
        };
        return Object.entries(values).map(([name, value]) => ({
            name,
            value,
            label: this.labels[name],
            shape: SHAPES[name],
        }));
    }

    /** One grouped query, split between notes and messages. */
    async countMessages(model, id) {
        const request = ++this.request;
        const total = { notes: 0, messages: 0 };
        if (id) {
            try {
                const [internal, groups] = await Promise.all([
                    readInternalSubtypes(this.orm),
                    this.orm.formattedReadGroup(
                        "mail.message",
                        [
                            ["model", "=", model],
                            ["res_id", "=", id],
                            ["message_type", "not in", AUTOMATIC_TYPES],
                        ],
                        ["subtype_id"],
                        ["__count"]
                    ),
                ]);
                for (const group of groups) {
                    const subtype = group.subtype_id && group.subtype_id[0];
                    total[internal.has(subtype) ? "notes" : "messages"] += group.__count;
                }
            } catch (error) {
                console.warn("crocdoo_chatter_fold: messages not counted", error);
            }
        }
        if (request === this.request) {
            Object.assign(this.count, total);
        }
    }

    toggle(ev) {
        const bar = ev.currentTarget;
        const opening = this.folded;
        toggleChatter(this.props.record.resModel);
        if (opening && !bar.closest(".o-aside")) {
            // Below the form, the chatter opens out of sight: go to it.
            setTimeout(() => bar.scrollIntoView({ block: "start", behavior: "smooth" }), 50);
        }
    }
}
