# Copyright 2026 Croc'doo (https://www.crocdoo.fr)
# License LGPL-3.0 or later (https://www.gnu.org/licenses/lgpl).
{
    "name": "Croc'doo Chatter Fold",
    "summary": "Hide or show the chatter in one click, get full-width forms "
    "and keep live counters of notes, messages and activities",
    "version": "19.0.1.0.0",
    "category": "Productivity/Discuss",
    "author": "Croc'doo",
    "website": "https://www.crocdoo.fr",
    "license": "LGPL-3",
    "depends": ["mail"],
    "data": ["data/user_settings_field.xml"],
    "assets": {
        "web.assets_backend": [
            "crocdoo_chatter_fold/static/src/fold_store.js",
            "crocdoo_chatter_fold/static/src/fold_bar.js",
            "crocdoo_chatter_fold/static/src/fold_bar.css",
            "crocdoo_chatter_fold/static/src/form_view.js",
        ],
    },
    "images": [
        "static/description/banner.png",
        "static/description/main_screenshot.png",
    ],
}
