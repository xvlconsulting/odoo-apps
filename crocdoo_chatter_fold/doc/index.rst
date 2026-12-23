=====================
Croc'doo Chatter Fold
=====================

Technical name: ``crocdoo_chatter_fold``. Version 20.0.1.0.0. License: LGPL-3.

The French version of this document is in ``doc/index_fr.rst``.

Overview
========

The module adds an arrow to the chatter of every form. When the chatter is folded, the form takes the full width of the screen, and a bar shows the number of notes, messages and planned activities, live. The chatter is folded by default. It works on computers, tablets and phones.

.. image:: https://apps.odoocdn.com/apps/assets/20.0/crocdoo_chatter_fold/folded.png
   :alt: Chatter folded
   :width: 100%

.. image:: https://apps.odoocdn.com/apps/assets/20.0/crocdoo_chatter_fold/unfolded.png
   :alt: Chatter unfolded
   :width: 100%

Installation
============

**Odoo.sh or on-premise**

1. Copy the folder ``crocdoo_chatter_fold`` into your addons (or your Odoo.sh repository).
2. In developer mode, open *Apps* and click *Update Apps List*.
3. Search for *Croc'doo Chatter Fold* and install it.

**Odoo Online**

1. Compress the folder ``crocdoo_chatter_fold`` as a zip; **important:** Odoo Online runs intermediate versions (saas-20.1 and later). In ``__manifest__.py``, write ``"version": "1.0.0"`` instead of ``"20.0.1.0.0"`` before zipping the folder, otherwise Odoo reports the module as not installable. Odoo adds its own version prefix.
2. In developer mode, open *Apps > Import Module*, choose the zip and confirm.
3. Reload the page.

Use one method only for a given database: do not import the zip if the module already comes from the addons.

Usage
=====

- Click anywhere on the bar to open the chatter. Click the arrow again to fold it.
- The choice is saved per user and per type of document. It follows the user on any device.
- A dimmed counter means there is nothing to read. Automatic notifications are not counted.
- A message being written is kept when you fold the chatter, except on records with an attachment preview, where the layout changes.
- The attachment preview, for example on vendor bills, folds with the chatter.

.. image:: https://apps.odoocdn.com/apps/assets/20.0/crocdoo_chatter_fold/bill_unfolded.png
   :alt: Vendor bill, chatter unfolded
   :width: 100%

.. image:: https://apps.odoocdn.com/apps/assets/20.0/crocdoo_chatter_fold/bill_folded.png
   :alt: Vendor bill, chatter folded
   :width: 100%

Phones and tablets
==================

Below the form, the folded bar stays at the bottom of the screen: the counters are visible without scrolling. The touch target is at least 44 pixels high. One tap opens the chatter and scrolls to it. The choice is shared with the computer.

.. image:: https://apps.odoocdn.com/apps/assets/20.0/crocdoo_chatter_fold/mobile.png
   :alt: Chatter folded and open on a phone
   :width: 100%

Technical reference
===================

.. list-table::
   :header-rows: 1

   * - File
     - Role
   * - ``data/user_settings_field.xml``
     - Creates the field ``x_crocdoo_open_chatters`` on ``res.users.settings``.
   * - ``static/src/fold_store.js``
     - Shared state. Reads the choice from the session and saves it with ``user.setUserSettings``, in order.
   * - ``static/src/fold_bar.js``
     - Owl component ``ChatterFoldBar``: arrow, counters, labels.
   * - ``static/src/form_view.js``
     - Adds the bar to the ``chatter_compiler`` entry of the ``form_compilers`` registry, and extends ``FormRenderer.mailLayout``.
   * - ``static/src/fold_bar.css``
     - Layout: narrow column beside the form, or bar at the bottom of the screen. Hides the folded chatter.

**Stored data.** The field holds the models left open, separated by commas, for example ``crm.lead,res.partner``. Any other model is folded. Odoo sends this field with the session, so the module makes no request at start-up.

**Counters.** Messages are counted by one grouped query (``formatted_read_group`` on ``mail.message``, by ``subtype_id``); internal subtypes make the notes. The query runs again when a message arrives. Activities come from the Discuss store. The access rights of the logged-in user apply, and the module does not read the content of messages.

**Folding.** The chatter stays mounted and is hidden by the stylesheet. For the attachment preview, ``mailLayout`` is told that the form has none, and Discuss picks the layout by itself.

**Reactivity.** ``proxy`` (Owl 3). **Icons.** SVG outlines drawn for the module.

**Compatibility with other modules.** The compiler of the chatter is wrapped, not replaced, and its result is not changed: the bar is simply placed before it. Dialogs are not changed.

**Privacy.** No external request, no cookie and no data collection.

Limits
======

- On records with an attachment preview, folding changes the layout: send or save the message being written first.
- A choice made in one tab applies to the other open tabs after a reload.
- The module extends the standard form view: check it after a major Odoo update.
- Tested on Odoo 20.0 (Community and Enterprise) and saas-20.1 (Community).

Upgrade and uninstall
=====================

- The versions for Odoo 19.0 and 20.0 share the same technical name and the same field.
- To update an imported module, import the new zip the same way.
- To uninstall: *Apps > Croc'doo Chatter Fold > Uninstall*. The standard chatter comes back and the saved choices are deleted.

Publisher and contact
=====================

Developed, published and maintained by **Croc'doo**, Odoo integrator in France and Luxembourg, Odoo Silver Partner.

- Email: hello@crocdoo.fr
- France: https://www.crocdoo.fr

  - Toulouse: 6 esplanade du Muretain, 31600 Muret, +33 5 54 54 52 00
  - Montpellier: 250 rue Maryam Mirzakhani, 34000 Montpellier, +33 4 65 84 48 04
  - Pau and Béarn: +33 5 54 54 00 71

- Luxembourg: https://www.crocdoo.lu (XVLC Consulting Sàrl-S, Pétange)

License: LGPL-3.
