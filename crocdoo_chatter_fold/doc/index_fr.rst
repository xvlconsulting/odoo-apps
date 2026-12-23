=====================
Croc'doo Chatter Fold
=====================

Nom technique : ``crocdoo_chatter_fold``. Version 20.0.1.0.0. Licence : LGPL-3.

La version anglaise de ce document est dans ``doc/index.rst``.

Présentation
============

Le module ajoute une flèche au chatter de tous les formulaires. Une fois le chatter replié, le formulaire occupe toute la largeur de l'écran, et une barre donne en direct le nombre de notes, de messages et d'activités prévues. Le chatter est replié par défaut. Le module fonctionne sur ordinateur, tablette et téléphone.

.. image:: images/folded_fr.png
   :alt: Chatter replié
   :width: 100%

.. image:: images/unfolded_fr.png
   :alt: Chatter déplié
   :width: 100%

Installation
============

**Odoo.sh ou serveur**

1. Copiez le dossier ``crocdoo_chatter_fold`` dans vos modules (ou dans votre dépôt Odoo.sh).
2. En mode développeur, ouvrez *Applications* et cliquez sur *Mettre à jour la liste des applications*.
3. Cherchez *Croc'doo Chatter Fold*, puis installez.

**Odoo Online**

1. Compressez le dossier ``crocdoo_chatter_fold`` en zip ; **important :** Odoo Online utilise des versions intermédiaires (saas-20.1 et suivantes). Dans ``__manifest__.py``, écrivez ``"version": "1.0.0"`` au lieu de ``"20.0.1.0.0"`` avant de compresser le dossier, sinon Odoo juge le module non installable. Odoo ajoute lui-même son préfixe de version.
2. En mode développeur, ouvrez *Applications > Importer un module*, choisissez le zip et confirmez.
3. Rechargez la page.

N'utilisez qu'une seule méthode par base : n'importez pas le zip si le module vient déjà du dossier des modules.

Utilisation
===========

- Cliquez n'importe où sur la barre pour ouvrir le chatter. Cliquez de nouveau sur la flèche pour le replier.
- Le choix est gardé par utilisateur et par type de document. Il suit l'utilisateur sur tous ses postes.
- Un compteur grisé signifie qu'il n'y a rien à lire. Les notifications automatiques ne sont pas comptées.
- Un message en cours d'écriture est conservé quand vous repliez le chatter, sauf sur les documents avec aperçu de pièce jointe, où la disposition change.
- L'aperçu de pièce jointe, par exemple sur les factures fournisseurs, se replie avec le chatter.

.. image:: images/bill_unfolded_fr.png
   :alt: Facture fournisseur, chatter déplié
   :width: 100%

.. image:: images/bill_folded_fr.png
   :alt: Facture fournisseur, chatter replié
   :width: 100%

Téléphones et tablettes
=======================

Sous le formulaire, la barre repliée reste en bas de l'écran : les compteurs sont visibles sans défiler. La zone tactile fait au moins 44 pixels de haut. Un appui ouvre le chatter et y mène directement. Le choix est commun avec l'ordinateur.

.. image:: images/mobile_fr.png
   :alt: Chatter replié et ouvert sur téléphone
   :width: 100%

Référence technique
===================

.. list-table::
   :header-rows: 1

   * - Fichier
     - Rôle
   * - ``data/user_settings_field.xml``
     - Crée le champ ``x_crocdoo_open_chatters`` sur ``res.users.settings``.
   * - ``static/src/fold_store.js``
     - État partagé. Lit le choix dans la session et l'enregistre avec ``user.setUserSettings``, dans l'ordre.
   * - ``static/src/fold_bar.js``
     - Composant Owl ``ChatterFoldBar`` : flèche, compteurs, libellés.
   * - ``static/src/form_view.js``
     - Ajoute la barre à l'entrée ``chatter_compiler`` du registre ``form_compilers`` et étend ``FormRenderer.mailLayout``.
   * - ``static/src/fold_bar.css``
     - Mise en page : colonne étroite à côté du formulaire, ou barre en bas de l'écran. Masque le chatter replié.

**Donnée enregistrée.** Le champ contient les modèles laissés ouverts, séparés par des virgules, par exemple ``crm.lead,res.partner``. Tout autre modèle est replié. Odoo envoie ce champ avec la session : le module ne fait aucune requête au démarrage.

**Compteurs.** Les messages sont comptés par une seule requête groupée (``formatted_read_group`` sur ``mail.message``, par ``subtype_id``) ; les sous-types internes donnent les notes. La requête est relancée quand un message arrive. Les activités viennent du magasin de données de Discussion. Les droits de l'utilisateur connecté s'appliquent, et le module ne lit pas le contenu des messages.

**Repli.** Le chatter reste chargé et la feuille de style le masque. Pour l'aperçu de pièce jointe, ``mailLayout`` reçoit l'information que le formulaire n'en a pas, et Discussion choisit lui-même la disposition.

**Réactivité.** ``proxy`` (Owl 3). **Icônes.** Tracés SVG dessinés pour le module.

**Compatibilité avec d'autres modules.** Le compilateur du chatter est enveloppé, pas remplacé, et son résultat n'est pas modifié : la barre est simplement placée avant. Les fenêtres de dialogue ne changent pas.

**Confidentialité.** Aucune requête externe, aucun cookie, aucune collecte de données.

Limites
=======

- Sur les documents avec aperçu de pièce jointe, le repli change la disposition : envoyez d'abord le message en cours.
- Un choix fait dans un onglet s'applique aux autres onglets ouverts après rechargement.
- Le module étend la vue formulaire standard : vérifiez-le après une mise à jour majeure d'Odoo.
- Testé sur Odoo 20.0 (Community et Enterprise) et saas-20.1 (Community).

Mise à jour et désinstallation
==============================

- Les versions pour Odoo 19.0 et 20.0 partagent le même nom technique et le même champ.
- Pour mettre à jour un module importé, importez le nouveau zip de la même façon.
- Pour désinstaller : *Applications > Croc'doo Chatter Fold > Désinstaller*. Le chatter redevient standard et les choix enregistrés sont supprimés.

Éditeur et contact
==================

Développé, publié et maintenu par **Croc'doo**, intégrateur Odoo en France et au Luxembourg, partenaire Odoo Silver.

- E-mail : hello@crocdoo.fr
- France : https://www.crocdoo.fr

  - Toulouse : 6 esplanade du Muretain, 31600 Muret, 05 54 54 52 00
  - Montpellier : 250 rue Maryam Mirzakhani, 34000 Montpellier, 04 65 84 48 04
  - Pau et Béarn : 05 54 54 00 71

- Luxembourg : https://www.crocdoo.lu (XVLC Consulting Sàrl-S, Pétange)

Licence : LGPL-3.
